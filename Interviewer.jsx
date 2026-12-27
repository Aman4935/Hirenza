import React, { useEffect, useRef, useState } from "react";
import { AvatarRenderer } from "./.avatar-build/renderer";
import { mouthAt, isSpeakingAt } from "./.avatar-build/coarticulation";
import { AudioLines, ScanFace, ZoomOut } from "lucide-react";

export default function Interviewer({ meter, mode, speaker }) {
  const mount = useRef(null),
    state = useRef(mode);
  state.current = mode;
  const [status, set] = useState("loading");
  const [close, setClose] = useState(false);
  const actor = speaker === "troy" ? "male" : "female";
  useEffect(() => {
    let renderer,
      disposed = false;
    const host = mount.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    set("loading");
    let head, rest, energy = 0, previous = 0, lastFrame = 0, nodAt = -Infinity;
    const frame = () => {
      const track = meter.timeline;
      const now = performance.now();
      let visemes = {},
        talk = false;
      if (track) {
        const { ctx, start, speed, segments, events } = track;
        const stamp = ctx.getOutputTimestamp?.();
        // Follow the audio reaching the speakers, including Bluetooth latency.
        // A stale output timestamp after resume should never advance the mouth.
        const age = now - stamp?.performanceTime;
        const time = stamp?.contextTime && age >= 0 && age < 150
          ? Math.min(ctx.currentTime, stamp.contextTime + age / 1000)
          : ctx.currentTime - (ctx.outputLatency || 0);
        const frameLead = Math.min(32, Math.max(0, now - lastFrame));
        const ms = ((time - start) * 1000 + frameLead) * speed;
        visemes = mouthAt(segments, ms);
        talk = isSpeakingAt(events, ms);
      } else if (state.current === "Speaking" && meter.current) {
        talk = true;
        const word = meter.word;
        const letter = word?.text[Math.floor(((now - word.at) * word.speed) / 65)] || "";
        if (word && !letter.trim()) talk = false;
        const shape = /[bmp]/.test(letter)
          ? "PP"
          : /[fv]/.test(letter)
            ? "FF"
            : /[ouw]/.test(letter)
              ? "O"
              : /[ei]/.test(letter)
                ? "E"
                : "aa";
        if (talk) visemes = { [shape]: meter.current * (word ? 0.78 : 0.5) };
      }
      lastFrame = now;
      // Animate the neck joint relative to its bind pose. Keep the torso still.
      if (head) {
        head.rotation.copy(rest);
        if (!reduced.matches) {
          const t = now / 1000;
          const dt = Math.min(0.1, t - previous);
          previous = t;
          energy += ((talk ? meter.current : 0) - energy) * (1 - Math.exp(-8 * dt));
          if (state.current === "Listening" && meter.current > 0.12 && t - nodAt > 5.5)
            nodAt = t;
          const phase = Math.min(1, (t - nodAt) / 0.72);
          const nod = 0.055 * Math.sin(Math.PI * phase) ** 2;
          head.rotateX(nod + 0.009 * Math.sin(t * 1.6) + energy * 0.03);
          head.rotateY(0.018 * Math.sin(t * 0.74) + 0.009 * Math.sin(t * 1.39));
          head.rotateZ(0.012 * Math.sin(t * 0.89) - energy * 0.012);
        }
      }
      return {
        visemes,
        mode: talk
          ? "speaking"
          : state.current === "Preparing voice"
            ? "thinking"
            : "listening",
      };
    };
    function fail() {
      renderer?.dispose();
      renderer = null;
      if (!disposed) set("failed");
    }
    try {
      renderer = new AvatarRenderer(host, frame);
      renderer.load("/assets/interviewer/" + actor + ".glb").then(() => {
        if (disposed) return;
        head = renderer.model?.getObjectByName("Head");
        rest = head?.rotation.clone();
        set("ready");
      }, fail);
    } catch {
      fail();
    }
    return () => {
      disposed = true;
      renderer?.dispose();
      renderer = null;
    };
  }, [actor, meter]);
  return (
    <div className="portrait" data-state={status} data-close={close} data-mode={mode}>
      <div className="office" aria-hidden="true">
        <div />
        <div />
        <div />
      </div>
      <div className="character" ref={mount} aria-hidden="true" />
      {status !== "ready" && (
        <div className="standby">
          <AudioLines />
          {status === "loading" ? "Joining…" : "Audio only"}
        </div>
      )}
      <span className="onair">
        <i /> Saimaira<span className="host-title"> · AI interviewer</span>
      </span>
      {speaker && status === "ready" && (
        <button type="button" className="quiet framing" aria-label="Close-up view"
          aria-pressed={close} onClick={() => setClose(!close)}>
          {close ? <ZoomOut size={16} /> : <ScanFace size={16} />}
          {close ? "Wider view" : "Close-up"}
        </button>
      )}
      <span className="status">{mode || "Ready"}</span>
    </div>
  );
}
