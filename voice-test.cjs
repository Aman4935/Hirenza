const { chromium } = require(process.cwd() + "/node_modules/playwright");
const assert = require("node:assert/strict");
const fs = require("fs");
const origin = "http://127.0.0.1:8000";
const path = require("node:path");
const os = require("node:os");
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "hirenza-"));
const audio = path.join(temp, "sample.wav");
// 1 second of tone and 4 seconds of silence, no physical microphone.
const wav = Buffer.alloc(44 + 48000 * 2 * 5);
wav.write("RIFF");
wav.writeUInt32LE(wav.length - 8, 4);
wav.write("WAVEfmt ", 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(1, 22);
wav.writeUInt32LE(48000, 24);
wav.writeUInt32LE(96000, 28);
wav.writeUInt16LE(2, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(wav.length - 44, 40);
for (let i = 0; i < 48000; i++)
  wav.writeInt16LE(
    Math.round(12000 * Math.sin((2 * Math.PI * i * 440) / 48000)),
    44 + i * 2,
  );
fs.writeFileSync(audio, wav);
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: [
      "--use-fake-device-for-media-stream",
      "--use-fake-ui-for-media-stream",
      "--use-file-for-fake-audio-capture=" + audio,
      "--enable-unsafe-swiftshader",
    ],
  });
  try {
    const p = await browser.newPage();
    p.setDefaultTimeout(150000);
    p.on("pageerror", (e) => console.log("Page error", e.message));
    p.on("response", (r) => console.log(r.status(), r.url().split("/").pop()));
    // The fake webcam has no face. Isolate this flow from the proctor tests.
    await p.route("**/vision-worker.js",r=>r.fulfill({contentType:"text/javascript",body:'onmessage=()=>postMessage({count:1});postMessage("ready");'}));
    await p.addInitScript(() => {
      const orig = navigator.mediaDevices.getUserMedia.bind(
        navigator.mediaDevices,
      );
      window.lines = [];
      window.trackLog = [];
      window.delays = [];
      navigator.mediaDevices.getUserMedia = async (cfg) => {
        if (cfg.audio) window.delays.push(performance.now()-window.speechEnded);
        const stream = await orig(cfg);
        if (cfg.audio) window.trackLog.push(stream.getAudioTracks()[0]);
        return stream;
      };
      const obs = new MutationObserver(() => {
        const m = document.querySelector(".status")?.textContent?.trim();
        if (m && m !== window.lines.at(-1)) {
          if (m.startsWith("Mic in") && window.lines.at(-1) === "Speaking")
            window.speechEnded = performance.now();
          window.lines.push(m);
        }
        if (
          m === "Speaking" &&
          window.trackLog.some((t) => t.readyState === "live")
        )
          window.overlap = true;
      });
      obs.observe(document, {
        subtree: true,
        childList: true,
        characterData: true,
      });
    });
    const visibility = hidden => p.evaluate(value => {
      Object.defineProperty(document,"hidden",{configurable:true,value});
      document.dispatchEvent(new Event("visibilitychange"));
    }, hidden);
    {
      await p.route("**/speech", (r) =>
        r.fulfill({ status: 503, json: { detail: "Use fallback" } }),
      );
      let missed = false;
      await p.route("**/transcript?*", (r) => {
        if (!missed) {
          missed = true;
          return r.fulfill({status:422,json:{detail:"No clear speech detected. Please try again."}});
        }
        assert.ok(r.request().postDataBuffer().length > 5000);
        return r.fulfill({
          json: {
            text: "I would test two concurrent requests for the same seat.",
          },
        });
      });
    }
    await p.goto(origin);
    const click = (name) => p.getByRole("button", { name }).first().click();
    await click("Get started");
    const user = { name: "voice" + Date.now(), password: "test-only-password" };
    for (const [k, v] of Object.entries(user))
      await p.fill("[name=" + k + "]", v);
    await p.fill("[name=confirm]", user.password);
    await click("Create account");
    await click("Start new interview");
    await p.locator("input[type=file]").setInputFiles({name:"qa.txt",mimeType:"text/plain",buffer:Buffer.from("Built a booking service using Python.")});
    await p.getByText(/Text extracted/).waitFor();
    await click("Start interview");
    assert.equal(await p.getByRole("button",{name:/Dictate|Start hands-free|Read aloud/}).count(),0);
    try {
      await p.waitForFunction(() =>
        document.querySelector(".status")?.textContent.includes("Speaking"),
      );
      await p.waitForFunction(
        () =>
          Number(
            document
              .querySelector(".soundbars")
              .style.getPropertyValue("--level"),
          ) > 0.02,
      );
      console.log("Playback and live level OK");
      await p.waitForFunction(() =>
        document.querySelector(".status")?.textContent.includes("Sending"),
      );
      assert.equal(await p.locator(".studio textarea").count(),0);
      console.log("review:", await p.locator(".transcript").innerText());
      await p.getByText(/1 \/ 10/).waitFor();
      await p.locator(".portrait[data-mode=Speaking]").waitFor();
      await visibility(true);
      await p.locator(".portrait[data-mode=Paused]").waitFor();
      await visibility(false);
      await p.locator(".portrait[data-mode=Speaking]").waitFor();
      await p.waitForFunction(() =>
        document.querySelector(".status")?.textContent.includes("Listening"),
      );
      await click("Pause");
      await p.waitForTimeout(300);
      assert.equal(await p.locator(".portrait").getAttribute("data-mode"), "Paused");
      const delays = await p.evaluate(() => window.delays);
      console.log("Delay in milliseconds", delays);
      assert.ok(delays.length === 3 && [delays[0],delays[2]].every(d => d >= 4900 && d < 6100));
      await p.waitForFunction(
        () =>
          window.trackLog.length >= 2 &&
          window.trackLog.every((t) => t.readyState === "ended"),
      );
      assert.ok(!(await p.evaluate(() => window.overlap)));
      console.log("Automatic advance, microphone release, pause OK");
    } finally {
      console.log(
        await p.evaluate(() => window.lines),
        await p.locator(".controls+p").innerText(),
      );
    }
  } finally {
    await browser.close();
    fs.rmSync(temp, { recursive: true });
  }
})();
