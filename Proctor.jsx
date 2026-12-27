import React, { useState, useEffect } from "react";

export function useProctor(session, enabled, setSession) {
  const key = "hirenza-exits-" + session.id;
  const [count, setCount] = useState(session.tab_exits?.length || 0);
  const [blocked, setBlocked] = useState(false);
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    let alive = true, retry, timer, hidden = false;
    const events = new Set((session.tab_exits || []).map(e=>e.id));
    const pending = new Set();
    try {
      for (const id of JSON.parse(localStorage.getItem(key) || "[]"))
        if (/^[a-f0-9]{32}$/.test(id) && !events.has(id)) pending.add(id);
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
        const res = await fetch(url+"/tab-exit", {
          method:"POST", headers:{"X-Hirenza":"1","Content-Type":"application/json"},
          body:JSON.stringify({event_id:id}), keepalive:true, signal:AbortSignal.timeout(12000)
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
          retry = setTimeout(()=>pending.forEach(deliver),4000);
        }
      }
    }
    save();
    setCount(events.size+pending.size);
    pending.forEach(deliver);
    function visibility() {
      if (!document.hidden) { hidden=false; return; }
      if (hidden || events.size+pending.size>=2) return;
      hidden=true;
      const id=crypto.randomUUID().replaceAll("-","");
      pending.add(id);
      save();
      setCount(events.size+pending.size);
      deliver(id);
    }
    function restrict(e) {
      if (e.type==="keydown" && !((e.ctrlKey || e.metaKey) && ["c","v","x","insert"].includes(e.key.toLowerCase())) &&
          !(e.shiftKey && ["Insert","Delete","F10"].includes(e.key))) return;
      if (e.type==="beforeinput" && !/Paste|Drop|Cut|Drag/.test(e.inputType)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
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
  return {count,blocked,offline};
}

export function Monitoring({preview,connected,guard}) {
  const [status,setStatus]=useState("Starting face check…");
  const [attempt,retry]=useState(0);
  useEffect(()=>{
    if (!connected) return;
    let worker, timer, timeout, previous, streak=0, stopped=false;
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
      stop();
      setStatus("Face check unavailable");
    }
    function sample(){
      const video=preview.current;
      if (document.hidden || !video || video.readyState<2) {
        streak=0;
        timer=setTimeout(sample,1000);
        return;
      }
      try {
        ctx.drawImage(video,0,0,320,240);
        const pixels=ctx.getImageData(0,0,320,240).data;
        worker.postMessage(pixels,[pixels.buffer]);
        timeout=setTimeout(fail,12000);
      } catch { fail(); }
    }
    setStatus("Starting face check…");
    try {
      worker=new Worker("/assets/face-worker.js");
      timeout=setTimeout(fail,45000);
      worker.onerror=fail;
      worker.onmessage=({data})=>{
        if (stopped) return;
        clearTimeout(timeout);
        if (data==="error") return fail();
        if (data==="ready") return sample();
        streak=data===previous ? streak+1 : 1;
        previous=data;
        if (data===1) setStatus("One face visible");
        else if (streak>=4) setStatus(data===0 ? "No face detected. Center your face and check lighting." : "Multiple faces detected. Please sit alone.");
        else setStatus("Checking framing…");
        timer=setTimeout(sample,1100);
      };
    } catch { fail(); }
    return stop;
  },[connected,attempt]);
  const warning = /^(No face|Multiple faces|Face check unavailable)/.test(status);
  return <aside className="monitor" aria-live="polite">
    <div><b>Proctoring</b> · {connected ? warning ? <strong role="alert">Warning · {status}</strong> : status : "Camera disconnected"} · Video stays on this device
    {connected && status==="Face check unavailable" && <button type="button" onClick={()=>retry(n=>n+1)}>Retry face check</button>}</div>
    {guard.count>0 && <strong role="alert">Final warning · You left the interview tab. Leaving again ends this interview.</strong>}
    {guard.blocked && <strong role="alert">Clipboard, drag and drop, and right-click are disabled during the interview.</strong>}
    {guard.offline && <strong>Saving tab warning · Reconnecting…</strong>}
  </aside>;
}
