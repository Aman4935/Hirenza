// Run after npm run build. Exercises the actual bundled voice path with a local clip.
const { chromium } = require("playwright");
const { buildSync } = require("esbuild");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: ["--autoplay-policy=no-user-gesture-required"],
  });
  try {
    const page = await browser.newPage();
    await page.route("http://localhost/**", (r) => {
      const path = new URL(r.request().url()).pathname;
      if (path === "/")
        return r.fulfill({
          contentType: "text/html",
          body: "<title>Voice test</title>",
        });
      if (
        ![
          "/assets/voices.json",
          "/assets/interviewer/viseme-model.bin",
        ].includes(path)
      )
        return r.abort();
      return r.fulfill({ path: "public" + path });
    });
    await page.goto("http://localhost/");
    const js = buildSync({
      entryPoints: ["voice.js"],
      bundle: true,
      write: false,
      globalName: "Voice",
      format: "iife",
    }).outputFiles[0].text;
    await page.addScriptTag({ content: js });
    // Serve two short clauses and confirm the second is requested before
    // the first finishes, without reordering audio or losing the mouth track.
    const sequence = await page.evaluate(async () => {
      const ctx = new AudioContext();
      const meter = { current: 0 };
      const log = [];
      const original = window.fetch;
      const samples = await (await original("/assets/voices.json")).json();
      const clip = Uint8Array.from(atob(Object.values(samples)[0]), c => c.charCodeAt(0));
      window.fetch = (url, options) => {
        if (url !== "/test/speech") return original(url, options);
        const { part } = JSON.parse(options.body);
        log.push("request " + part);
        return Promise.resolve(new Response(clip, {headers: {"X-Parts": "2"}}));
      };
      try {
        await Voice.narrate({
          ctx, meter, url: "/test", index: 0, voice: "troy", speed: 1.5,
          signal: new AbortController().signal, cache: new Map(),
          mode(value) {
            if (value === "Speaking" && meter.timeline?.segments.length)
              log.push("play");
          }
        });
        if (!meter.timeline && meter.current === 0) log.push("done");
        return log;
      } finally {
        window.fetch = original;
        await ctx.close();
      }
    });
    assert.deepEqual(sequence, ["request 0", "request 1", "play", "play", "done"]);
    const result = await page.evaluate(async () => {
      const meter = { current: 0 },
        ctrl = new AbortController(),
        ctx = new AudioContext();
      let data;
      try {
        await Voice.backup({
          prompt:
            "Two customers try to reserve the last seat. How would you prevent double booking?",
          ctx,
          meter,
          speed: 1.2,
          signal: ctrl.signal,
          mode(m) {
            if (m !== "Speaking") return;
            const { events, segments, speed } = meter.timeline;
            data = {
              speed,
              shapes: [...new Set(segments.map((s) => s.viseme))],
              ordered: events.every((e, i) => !i || e.ms >= events[i - 1].ms),
            };
            setTimeout(() => ctrl.abort(), 150);
          },
        });
      } catch (e) {
        if (e.name !== "AbortError") throw e;
      } finally {
        await ctx.close();
      }
      return {
        ...data,
        cleared: meter.timeline === null && meter.current === 0,
      };
    });
    console.log(result);
    assert.ok(
      result.cleared &&
        result.ordered &&
        result.speed === 1.2 &&
        result.shapes.length >= 5,
    );
  } finally {
    await browser.close();
  }
})();
