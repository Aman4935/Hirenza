import { parseVisemeModel } from "./.avatar-build/visemeModel";
import { VisemeDetector } from "./.avatar-build/visemeDetector";
import { buildSegments } from "./.avatar-build/coarticulation";
let weights;
const timelines = new WeakMap();
async function analyze(buffer, signal) {
  if (timelines.has(buffer)) return timelines.get(buffer);
  weights ??= fetch("/assets/interviewer/viseme-model.bin", {signal: AbortSignal.timeout(5000)})
    .then((r) => {
      if (!r.ok) throw Error("Model unavailable");
      return r.arrayBuffer();
    })
    .then(parseVisemeModel)
    .catch((e) => {
      weights = null;
      throw e;
    });
  const events = [];
  const detector = new VisemeDetector(
    await weights,
    buffer.sampleRate,
    0,
    (e) => events.push(e),
  );
  const samples = buffer.getChannelData(0);
  const step = Math.floor(buffer.sampleRate * 0.25);
  for (let i = 0; i < samples.length; i += step) {
    signal.throwIfAborted();
    detector.push(samples.subarray(i, i + step));
    await new Promise((r) => setTimeout(r, 0));
  }
  detector.flush();
  const timeline = { events, segments: buildSegments(events) };
  timelines.set(buffer, timeline);
  return timeline;
}
// One abortable operation per turn. The microphone is released before any upload.
function abortError() {
  return new DOMException("Stopped", "AbortError");
}
export function rms(analyser, samples) {
  analyser.getFloatTimeDomainData(samples);
  let sum = 0;
  for (const x of samples) sum += x * x;
  return Math.sqrt(sum / samples.length);
}
async function post(url, body, signal) {
  const headers = { "X-Hirenza": "1" };
  if (!(body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(body);
  }
  const limit = body instanceof FormData ? 35000 : 10000;
  const response = await fetch(url, { method: "POST", headers, body,
    signal: AbortSignal.any([signal, AbortSignal.timeout(limit)]) });
  if (!response.ok) {
    const failure = await response.json().catch(() => null);
    throw Error(
      typeof failure?.detail === "string"
        ? failure.detail
        : "Speech unavailable. Check your connection and resume.",
    );
  }
  return response;
}

export async function narrate({
  ctx,
  url,
  index,
  voice,
  speed,
  signal,
  meter,
  mode,
  cache,
}) {
  await ctx.resume();
  if (ctx.state !== "running") throw Error("Resume to enable sound.");
  async function prepare(part) {
    signal.throwIfAborted();
    const id = [url, index, voice, part].join(":");
    if (!cache.has(id)) {
      const r = await post(url + "/speech", { index, part, voice }, signal);
      const buffer = await ctx.decodeAudioData(await r.arrayBuffer());
      signal.throwIfAborted();
      cache.set(id, { buffer, count: Number(r.headers.get("X-Parts")) || 1 });
    }
    const clip = cache.get(id);
    await analyze(clip.buffer, signal).catch(() => null);
    signal.throwIfAborted();
    return clip;
  }
  mode("Preparing voice");
  let clip = await prepare(0);
  for (let part = 0; ; part++) {
    // Decode one clause ahead while the current clause plays.
    const next = part + 1 < clip.count
      ? prepare(part + 1).catch(error => ({ error }))
      : null;
    await play({ ctx, buffer: clip.buffer, speed, meter, signal, mode });
    if (!next) break;
    mode("Preparing voice");
    clip = await next;
    if (clip.error) throw clip.error;
  }
}

// One active narrator per tab. Release model memory on cancellation or idle.
let engine, idle;
function unload() {
  clearTimeout(idle);
  engine?.terminate();
  engine = null;
}
function synthesize(text, signal) {
  signal.throwIfAborted();
  clearTimeout(idle);
  return new Promise((resolve, reject) => {
    engine ??= new Worker("/assets/narrator.js");
    const timeout = setTimeout(() => fail(Error("Narration timed out")), window.speechSynthesis?.getVoices().length ? 15000 : 60000);
    function clear() {
      clearTimeout(timeout);
      signal.removeEventListener("abort", abort);
      engine.onmessage = engine.onerror = null;
    }
    function fail(error) {
      clear();
      unload();
      reject(error);
    }
    function abort() { fail(abortError()); }
    signal.addEventListener("abort", abort, {once:true});
    engine.onerror = () => fail(Error("Local voice unavailable"));
    engine.onmessage = ({data}) => {
      if (data.error || !data.length) return fail(Error("No speech"));
      clear();
      idle = setTimeout(unload, 120000);
      resolve(data);
    };
    engine.postMessage(text);
  });
}
// Favor sentence boundaries and avoid splitting technical names at a dot.
export function speechParts(prompt) {
  const words = prompt.replace(/\b(React|Node|Express)\.js\b/gi, "$1 J S")
    .replace(/\b(API|JWT|HTML|CSS|HTTP|AWS|AI|UI)\b/g, x => x.split("").join(" "))
    .trim().split(/\s+/);
  const parts = [];
  let line = "";
  for (const word of words) {
    if (line && (line.length + word.length >= 155 ||
        (line.length > 48 && /[.!?]$/.test(line)) ||
        (line.length > 100 && /[,;:]$/.test(line)))) {
      parts.push(line);
      line = "";
    }
    line += (line ? " " : "") + word;
  }
  if (line) parts.push(line);
  return parts;
}
let stock;
export async function backup({ prompt, ctx, signal, meter, mode, speed }) {
  await ctx.resume();
  if (ctx.state !== "running") throw Error("Sound blocked");
  if (!stock)
    stock = await (await fetch("/assets/voices.json", { signal })).json();
  if (!Object.hasOwn(stock, prompt)) {
    const parts = speechParts(prompt);
    async function generate(text) {
      const pcm = await synthesize(text, signal);
      signal.throwIfAborted();
      const buffer = ctx.createBuffer(1, pcm.length, 22050);
      buffer.copyToChannel(pcm, 0);
      await analyze(buffer, signal).catch(() => null);
      signal.throwIfAborted();
      return buffer;
    }
    let buffer = await generate(parts.shift());
    while (true) {
      const next = parts.length ? generate(parts.shift()).catch(error => ({error})) : null;
      await play({ctx, buffer, speed, meter, signal, mode});
      if (!next) return;
      mode("Preparing voice");
      buffer = await next;
      if (buffer.error) throw buffer.error;
    }
  }
  // Load weights during the greeting instead of blocking the first custom question.
  if (!engine && !navigator.connection?.saveData) {
    try {
      engine = new Worker("/assets/narrator.js");
      engine.postMessage(null);
      idle = setTimeout(unload, 180000);
    } catch { unload(); }
  }
  const bytes = Uint8Array.from(atob(stock[prompt]), (c) => c.charCodeAt(0));
  const buffer = await ctx.decodeAudioData(bytes.buffer);
  await play({ ctx, buffer, speed, meter, signal, mode });
}

async function play({ ctx, buffer, speed, meter, signal, mode }) {
  const timeline = await analyze(buffer, signal).catch(() => null);

  signal.throwIfAborted();
  return new Promise((resolve, reject) => {
    const player = ctx.createBufferSource(),
      analyser = ctx.createAnalyser();
    player.buffer = buffer;
    player.playbackRate.value = speed;
    analyser.fftSize = 1024;
    player.connect(analyser).connect(ctx.destination);
    const samples = new Float32Array(analyser.fftSize);
    const timer = setInterval(() => {
      meter.current = Math.min(1, rms(analyser, samples) * 7);
    }, 25);
    function dispose() {
      clearInterval(timer);
      meter.current = 0;
      meter.timeline = null;
      player.onended = null;
      player.disconnect();
      analyser.disconnect();
      signal.removeEventListener("abort", abort);
    }
    function abort() {
      player.stop();
      dispose();
      reject(abortError());
    }
    signal.addEventListener("abort", abort, { once: true });
    player.onended = () => {
      dispose();
      resolve();
    };
    const start = ctx.currentTime + 0.075;
    if (timeline) meter.timeline = { ...timeline, ctx, start, speed };
    player.start(start);
    mode("Speaking");
  });
}

export async function record({ ctx, url, index, signal, meter, mode, finish }) {
  await ctx.resume();
  if (ctx.state !== "running")
    throw Error("Resume to enable the microphone.");
  signal.throwIfAborted();
  mode("Opening mic");
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    },
    video: false,
  });
  let source, analyser;
  const release = () => {
    stream.getTracks().forEach((t) => t.stop());
    source?.disconnect();
    analyser?.disconnect();
    meter.current = 0;
  };
  let blob;
  try {
    signal.throwIfAborted();
    source = ctx.createMediaStreamSource(stream);
    analyser = ctx.createAnalyser();
    analyser.fftSize = 2048;
    source.connect(analyser);
    const samples = new Float32Array(analyser.fftSize);
    const type = [
      "audio/webm;codecs=opus",
      "audio/mp4",
      "audio/ogg;codecs=opus",
    ].find((t) => MediaRecorder.isTypeSupported(t));
    if (!type)
      throw Error("No supported recording format. Use a browser with audio recording support.");
    const recorder = new MediaRecorder(stream, {
      mimeType: type,
      audioBitsPerSecond: 64000,
    });
    blob = await new Promise((resolve, reject) => {
      let chunks = [],
        size = 0,
        last = 0,
        active = 0,
        closing = false;
      const start = performance.now();
      const sample = setInterval(() => {
        const volume = rms(analyser, samples),
          now = performance.now();
        meter.current = Math.min(1, volume * 6);
        if (volume > 0.011) {
          active += 50;
          last = now;
        }
        if (now - start > 180000 || size > 3200000) end();
        else if (active >= 250 && now - last > 2300) end();
        else if (active < 250 && now - start > 18000)
          end(Error("No speech detected. Check your microphone and retry."));
      }, 50);
      function abort() {
        end(abortError());
      }
      function end(error) {
        if (closing) return;
        closing = true;
        clearInterval(sample);
        finish.current = null;
        signal.removeEventListener("abort", abort);
        if (recorder.state !== "inactive") recorder.stop();
        release();
        if (error) reject(error);
        else if (active < 250)
          reject(Error("No clear speech detected. Try again."));
      }
      finish.current = () => end();
      signal.addEventListener("abort", abort, { once: true });
      recorder.ondataavailable = (e) => {
        chunks.push(e.data);
        size += e.data.size;
      };
      recorder.onstop = () => {
        end();
        resolve(new Blob(chunks, { type }));
      };
      recorder.onerror = () => end(Error("Recording interrupted. Try again."));
      try {
        recorder.start(500);
        mode("Listening");
      } catch (e) {
        end(e);
      }
    });
  } finally {
    release();
  }
  signal.throwIfAborted();
  mode("Transcribing");
  const form = new FormData();
  form.append("file", blob, "voice");
  const result = await post(url + "/transcript?index=" + index, form, signal);
  return (await result.json()).text;
}
