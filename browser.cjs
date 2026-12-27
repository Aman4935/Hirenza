const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: [
      "--enable-unsafe-swiftshader",
      "--use-fake-device-for-media-stream",
      "--use-fake-ui-for-media-stream",
    ],
  });
  try {
    for (const width of [1280, 375]) {
      const page = await browser.newPage({
        viewport: { width, height: 830 },
        reducedMotion: width === 375 ? "reduce" : "no-preference",
      });
      page.setDefaultTimeout(36000);
      const errors = [];
      page.on("pageerror", (e) => console.log(e.message));
      page.on("pageerror", (e) => errors.push(e.message));
    // The fake webcam has no face. Isolate this flow from the proctor tests.
    await page.route("**/vision-worker.js",r=>r.fulfill({contentType:"text/javascript",body:'onmessage=()=>postMessage({count:1});postMessage("ready");'}));
      await page.addInitScript(() => {
        localStorage.hirVoice = "device";
        window.SpeechRecognition = class {
          start() {
            window.captures = (window.captures || 0) + 1;
            this.onstart();
            setTimeout(() => this.stop(), 200);
          }
          abort() {}
          stop() {
            setTimeout(() => {
              if (!this.onresult) return;
              const result = [{ transcript: "I built a Python cache with Redis." }];
              result.isFinal = true;
              this.onresult({ resultIndex: 0, results: [result] });
              this.onend();
            }, 150);
          }
        };
        window.speechSynthesis.speak = (voice) => {
          window.spoken = voice.text;
          voice.onend();
        };
      });
      await page.goto("http://127.0.0.1:8000");
      const click = (name) =>
        page.getByRole("button", { name }).first().click();
      const name = "test" + Date.now();
      assert.equal(await page.locator("form").count(), 0);
      await click("Frontend");
      await click("Show coaching tip");
      await page.getByText(/debouncing/).waitFor();
      await click("Log in");
      await page.getByText("Welcome back").waitFor();
      await click("Sign up");
      await page.fill("[name=name]", name);
      await page.fill("[name=confirm]", "temporary_test_42");
      await page.fill("[name=password]", "temporary_test_42");
      await page
        .locator(
          ".portrait[data-state=ready] canvas,.portrait[data-state=failed]",
        )
        .first()
        .waitFor();
      console.log(
        width,
        (await page.locator("canvas").count()) ? "WebGL" : "fallback",
      );
      if (process.env.UI_SNAPSHOTS) await page.screenshot({path: "/tmp/home"+width+".jpg"});
      await click("Create account");
      await page.getByRole("button", { name: "Quick navigation" }).waitFor();
      await page.keyboard.press("Control+k");
      await page.getByRole("searchbox").fill("performance");
      await page.keyboard.press("Enter");
      await page.getByText("Practice activity").waitFor();
      await click("Quick navigation");
      await page
        .getByRole("dialog")
        .getByRole("button", { name: "Overview" })
        .click();
      await click("Check camera");
      await page.getByText(/Camera ready/).waitFor();
      await page.evaluate(
        () =>
          (window.preTrack = document
            .querySelector("dialog video")
            .srcObject.getVideoTracks()[0]),
      );
      await click("Close camera");
      await page.waitForFunction(() => window.preTrack.readyState === "ended");
      await click("Start new interview");
      assert.ok(await page.getByRole("button", {name:"Start interview"}).isDisabled());
      assert.equal(await page.locator("[name=narrate]").count(),0);
      await page.locator("input[type=file]").setInputFiles({
        name: "resume.txt",
        mimeType: "text/plain",
        buffer: Buffer.from(
          "Built QuotaLeaf in Python.\nImplemented Redis caching.",
        ),
      });
      await page.getByText(/Text extracted/).waitFor();
      await page.evaluate(() => {
        window.realCamera = navigator.mediaDevices.getUserMedia.bind(
          navigator.mediaDevices,
        );
        navigator.mediaDevices.getUserMedia = async () => {
          throw new Error("denied");
        };
      });
      await click("Start interview");
      await page.getByRole("alert").waitFor();
      assert.equal(await page.locator(".studio").count(), 0);
      await page.evaluate(() => {
        navigator.mediaDevices.getUserMedia = window.realCamera;
      });
      await click("Start interview");
      await page.getByText(/Time left/).waitFor();
      await page.getByText(/Hello, I’m Saimaira/).waitFor();
      await page.waitForFunction(() => window.spoken?.includes("introduce yourself"));
      assert.equal(await page.locator(".studio textarea").count(),0);
      assert.equal(await page.getByRole("button",{name:/Dictate|Start hands-free|Read aloud/}).count(),0);
      await page.getByText(/You mentioned Python/).waitFor();
      const total = 12;
      for (let i = 0; i < total; i++) {
        await page.getByText(new RegExp(i + 1 + " / " + total)).waitFor();
        await page.waitForFunction(
          () =>
            window.spoken?.endsWith(document.querySelector("section h2")?.innerText),
        );
        if (i === 0) {
          await page.locator(".portrait[data-state=ready],.portrait[data-state=failed]").first().waitFor();
          if (await page.locator(".portrait[data-state=ready]").count()) {
            const framing = page.getByRole("button", {name: "Close-up view"});
            await framing.click();
            assert.equal(await framing.getAttribute("aria-pressed"), "true");
            if (process.env.UI_SNAPSHOTS) await page.screenshot({path: "/tmp/room"+width+".jpg"});
            await framing.click();
          }
          await page.waitForFunction(
            () => document.querySelector("video")?.videoWidth > 0,
          );
          await page.evaluate(
            () =>
              (window.cam = document
                .querySelector("video")
                .srcObject.getVideoTracks()[0]),
          );
          await page.evaluate(() => window.cam.stop());
          await page.getByText("Reconnect camera").waitFor();
          assert.equal(await page.locator(".spoken-answer").isVisible(), false);
          await click("Reconnect camera");
          await page.locator(".spoken-answer").waitFor();
          if (await page.locator(".controls").getByText("Resume").count())
            await click("Resume");
        }
        if (i === 1) {
          await page.reload();
          await page
            .getByRole("button", { name: "Resume", exact: true })
            .click();
        }
        if (i === total / 2 - 1 || i === total - 1) {
          assert.equal(await page.getByRole("button",{name:"Skip",exact:true}).count(),0);
          const before = await page.evaluate(() => window.captures);
          const code = page.locator(".cm-content");
          await code.focus();
          await page.keyboard.type("function solve(a){return 42;}");
          await page.selectOption(".ide select", "JavaScript");
          assert.match(await code.innerText(), /return 42/);
          await page.getByLabel(/I agree to send/).check();
          await click("Run");
          await page.getByText(/0\/3 tests passed/).waitFor();
          assert.equal(await page.evaluate(() => window.captures),before);
        } else {
          await page.locator(".transcript").waitFor();
          assert.equal(await page.locator(".studio textarea").count(),0);
        }
        assert.ok(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        if (i === total/2 - 1 || i === total-1) await click("Submit code");
      }
      await page.getByText("Interview complete.").waitFor();
      assert.equal(await page.locator("article").count(), total);
      assert.equal(await page.getByText("Answer feedback").count(), total);
      assert.equal(await page.locator(".breakdown a").count(), total);
      assert.match(await page.locator("#answer-0").innerText(), /QuotaLeaf/);
      assert.match(await page.locator("#answer-2").innerText(), /Redis/);
      await click("Dashboard");
      if (width === 375) await click("Open navigation");
      await click("Sign out");
      await click("Log in");
      await page.fill("[name=name]", name);
      await page.fill("[name=password]", "temporary_test_42");
      await click("Sign in");
      await click("Report");
      await page.getByText("Interview complete.").waitFor();
      await click("Start drill");
      await page.getByText(/Last score/).waitFor();
      await page.getByText(/1 \/ 3/).waitFor();
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})();
