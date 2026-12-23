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
