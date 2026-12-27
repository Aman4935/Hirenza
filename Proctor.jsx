import React, { useState, useEffect, useRef } from "react";

export const reasons = {
  tab: "Left the interview tab",
  phone: "Mobile phone detected",
  away: "Looking away from the screen",
  missing: "No face detected",
  multiple: "Multiple faces detected",
  clipboard: "Clipboard attempt",
  menu: "Right-click or context menu",
  drag: "Drag and drop attempt"
};

export function useProctor(session, enabled, setSession) {
  const key = "hirenza-exits-" + session.id;
  const [count, setCount] = useState(session.tab_exits?.length || 0);
  const notify = useRef(null);
  const [reason,setReason] = useState(session.tab_exits?.at(-1)?.kind || "tab");
  const [blocked, setBlocked] = useState(false);
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    let alive = true, retry, timer, hidden = false;
    const events = new Set((session.tab_exits || []).map(e=>e.id));
    const pending = new Map();
    try {
      for (const entry of JSON.parse(localStorage.getItem(key) || "[]")) {
        const [id,kind] = typeof entry==="string" ? [entry,"tab"] : entry;
        if (/^[a-f0-9]{32}$/.test(id) && !events.has(id) && Object.hasOwn(reasons,kind)) {
          pending.set(id,kind);
          setReason(kind);
        }
      }
    } catch {}
    function save() {
      try {
        if (pending.size) localStorage.setItem(key, JSON.stringify([...pending]));
        else localStorage.removeItem(key);
      } catch {}
    }
    const url = "/api/interviews/" + session.id;
    async function deliver(id) {
      try {
        const res = await fetch(url+"/warning", {
          method:"POST", headers:{"X-Hirenza":"1","Content-Type":"application/json"},
          body:JSON.stringify({event_id:id,kind:pending.get(id)}), keepalive:true, signal:AbortSignal.timeout(12000)
        });
        if (!res.ok) throw Error();
        const result = await res.json();
        if (result.closed) {
          const final = await fetch(url);
          if (!final.ok) throw Error();
          const data = await final.json();
          if (alive) setSession(data);
        }
        events.add(id);
        pending.delete(id);
        save();
        if (alive) {
          setCount(n=>Math.max(n,result.count));
          if (!pending.size) setOffline(false);
        }
      } catch {
        if (alive) {
          setOffline(true);
          clearTimeout(retry);
          retry = setTimeout(()=>[...pending.keys()].forEach(deliver),4000);
        }
      }
    }
    save();
    setCount(events.size+pending.size);
    [...pending.keys()].forEach(deliver);
    notify.current=kind=>{
      if (!alive || events.size+pending.size>=3) return;
      const id=crypto.randomUUID().replaceAll("-","");
      pending.set(id,kind);
      setReason(kind);
      save();
      setCount(n=>Math.max(n,events.size+pending.size));
      deliver(id);
    };
    function visibility() {
      if (!document.hidden) { hidden=false; return; }
      if (hidden) return;
      hidden=true;
      notify.current("tab");
    }
    let lastAction="", lastTime=-Infinity;
    function restrict(e) {
      if (e.type==="keydown" && !((e.ctrlKey || e.metaKey) && ["c","v","x","insert"].includes(e.key.toLowerCase())) &&
          !(e.shiftKey && ["Insert","Delete","F10"].includes(e.key))) return;
      if (e.type==="beforeinput" && !/Paste|Drop|Cut|Drag/.test(e.inputType)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      // One action can fire keydown, clipboard and beforeinput in succession.
      if (e.type==="dragover" || e.repeat) return;
      const action=e.type==="contextmenu" || e.key==="F10" ? "menu" :
        /drag|drop/i.test(e.type+" "+(e.inputType||"")) ? "drag" : "clipboard";
      const now=performance.now();
      if (action===lastAction && now-lastTime<500) return;
      lastTime=now;
      lastAction=action;
      notify.current(action);
      setBlocked(true);
      clearTimeout(timer);
      timer=setTimeout(()=>setBlocked(false),4000);
    }
    const types=["copy","cut","paste","contextmenu","dragstart","dragover","drop","beforeinput","keydown"];
    types.forEach(type=>window.addEventListener(type,restrict,true));
    document.addEventListener("visibilitychange",visibility);
    visibility();
    return ()=>{
      alive=false;
      clearTimeout(timer);
      clearTimeout(retry);
      types.forEach(type=>window.removeEventListener(type,restrict,true));
      document.removeEventListener("visibilitychange",visibility);
    };
  },[key,enabled]);
  return {count,blocked,offline,notify,reason};
}

export function Monitoring({preview,connected,guard}) {
  const [status,setStatus]=useState("Starting face check…");
  const [limited,setLimited]=useState(false);
  const [attempt,retry]=useState(0);
  useEffect(()=>{
    if (!connected) return;
    let worker, timer, timeout, previous, flagged=0, streak=0, stopped=false;
    const canvas=document.createElement("canvas");
    canvas.width=320;
    canvas.height=240;
    const ctx=canvas.getContext("2d",{willReadFrequently:true});
    const stop=()=>{
      stopped=true;
      clearTimeout(timer);
      clearTimeout(timeout);
      worker?.terminate();
    };
    function fail(){
      if (!limited && !stopped) {
        stop();
        setLimited(true);
        return;
      }
      stop();
      setStatus("Face check unavailable");
    }
    function sample(){
      const video=preview.current;
      if (document.hidden || !video || video.readyState<2) {
        flagged=streak=0;
        timer=setTimeout(sample,1000);
        return;
      }
      try {
        const ratio=Math.min(320/video.videoWidth,240/video.videoHeight);
        const width=video.videoWidth*ratio, height=video.videoHeight*ratio;
        ctx.clearRect(0,0,320,240);
        ctx.drawImage(video,(320-width)/2,(240-height)/2,width,height);
        const pixels=ctx.getImageData(0,0,320,240).data;
        worker.postMessage(pixels,[pixels.buffer]);
        timeout=setTimeout(fail,12000);
      } catch { fail(); }
    }
    setStatus("Starting face check…");
    try {
      worker=new Worker(limited ? "/assets/face-worker.js" : "/assets/vision-worker.js");
      timeout=setTimeout(fail,65000);
      worker.onerror=fail;
      worker.onmessage=({data})=>{
        if (stopped) return;
        clearTimeout(timeout);
        if (data==="error") return fail();
        if (data==="ready") return sample();
        if(document.hidden) { flagged=streak=0; return sample(); }
        const {count,phone,away}=typeof data==="number" ? {count:data} : data;
        const kind=phone ? "phone" : count===0 ? "missing" : count>1 ? "multiple" : away ? "away" : null;
        streak=kind===previous ? streak+1 : 1;
        previous=kind;
        if(!kind){
          flagged=0;
          setStatus(limited ? "One face visible" : "Face, attention and phone checks active");
        } else {
          const threshold=kind==="phone" ? 3 : kind==="multiple" ? 4 : 6;
          // Each complete window earns one warning, even without a clear frame.
          // Alternating flags cannot suppress warnings indefinitely.
          flagged++;
          if(streak>=threshold || flagged>=6) {
            flagged=streak=0;
            guard.notify.current?.(kind);
          }
          setStatus(reasons[kind]+". "+({
            missing:"Center your face and check lighting.",multiple:"Please sit alone.",
            away:"Please face the screen.",phone:"Move your phone out of view."
          })[kind]);
        }
        timer=setTimeout(sample,1100);
      };
    } catch { fail(); }
    return stop;
  },[connected,attempt,limited]);
  const warning = /^(No face|Multiple faces|Looking away|Mobile phone|Face check unavailable)/.test(status);
  return <aside className="monitor" aria-live="polite">
    <div><b>Proctoring</b> · {connected ? warning ? <strong role="alert">Camera check · {status}</strong> : status : "Camera disconnected"} · Video stays on this device
    {connected && status==="Face check unavailable" && <button type="button" onClick={()=>retry(n=>n+1)}>Retry face check</button>}</div>
    {limited && <strong>Phone and attention checks unavailable. <button type="button" onClick={()=>setLimited(false)}>Retry AI checks</button></strong>}
    {guard.count>0 && <strong role="alert">Warning {guard.count} of 3 · {reasons[guard.reason]}. {guard.count===2 ? "The next warning ends this interview." : "Ongoing violations count again. Warning 3 ends the interview."}</strong>}
    {guard.blocked && <strong role="alert">Clipboard, drag and drop, and right-click are disabled during the interview.</strong>}
    {guard.offline && <strong>Saving warning · Reconnecting…</strong>}
  </aside>;
}
