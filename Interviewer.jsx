import React, { useEffect, useRef, useState } from "react";
import { AvatarRenderer } from "./.avatar-build/renderer";
import { mouthAt, isSpeakingAt } from "./.avatar-build/coarticulation";
import { AudioLines } from "lucide-react";

export default function Interviewer({ meter, mode, speaker }) {
  const mount = useRef(null),
    state = useRef(mode);
  state.current = mode;
  const [status, set] = useState("loading");
  const actor = speaker === "troy" ? "male" : "female";
  useEffect(() => {
    let renderer,
      disposed = false;
    const host = mount.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    set("loading");
    const frame = () => {
      const track = meter.timeline;
      const now = performance.now();
      let visemes = {},
        talk = false;
      if (track) {
        const { ctx, start, speed, segments, events } = track;
        const stamp = ctx.getOutputTimestamp?.();
        const time = stamp?.contextTime
          ? stamp.contextTime + (now - stamp.performanceTime) / 1000
          : ctx.currentTime - (ctx.outputLatency || 0);
        const ms = (time - start) * 1000 * speed;
        visemes = mouthAt(segments, ms);
        talk = isSpeakingAt(events, ms);
      } else if (state.current === "Speaking" && meter.current) {
        talk = true;
        const word = meter.word;
        const letter =
          word?.text[Math.floor(((now - word.at) * word.speed) / 65)] || "";
        const shape = /[bmp]/.test(letter)
          ? "PP"
          : /[fv]/.test(letter)
            ? "FF"
            : /[ouw]/.test(letter)
              ? "O"
              : /[ei]/.test(letter)
                ? "E"
                : "aa";
        visemes = { [shape]: meter.current * (word ? 0.65 : 0.5) };
      }
      // Add a small shift in posture during speech.
      if (renderer?.model && !reduced.matches) {
        const t = now / 1000;
        renderer.model.rotation.y = 0.026 * Math.sin(t * 0.85);
        renderer.model.rotation.x = (talk ? 0.012 : 0.005) * Math.sin(t * 3.1);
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
        if (!disposed) set("ready");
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
    <div className="portrait" data-state={status}>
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
        <i /> {actor === "male" ? "Troy" : "Hira"} · AI interviewer
      </span>
      <span className="status">{mode || "Ready"}</span>
    </div>
  );
}
