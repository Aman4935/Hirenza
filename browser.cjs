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
      page.setDefaultTimeout(16000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.addInitScript(() => {
        window.SpeechRecognition = class {
          start() {}
          abort() {}
          stop() {
            setTimeout(() => {
              const result = [{ transcript: "final spoken words" }];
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
      await page.fill("[name=name]", name);
      await page.fill("[name=password]", "temporary_test_42");
      await page.locator("canvas,.face").first().waitFor();
      console.log(
        width,
        (await page.locator("canvas").count()) ? "WebGL" : "fallback",
      );
      await click("Create account");
      await page
        .locator("input[type=file]")
        .setInputFiles({
          name: "resume.txt",
          mimeType: "text/plain",
          buffer: Buffer.from(
            "Built QuotaLeaf in Python.\nImplemented Redis caching.",
          ),
        });
      await page.getByText(/Text extracted/).waitFor();
      await click("Start interview");
      for (let i = 0; i < 5; i++) {
        await page.getByText(new RegExp(i + 1 + " / 5")).waitFor();
        await page.waitForFunction(
          () =>
            window.spoken === document.querySelector("section h2")?.innerText,
        );
        if (i === 0) {
          await click("Preview my camera");
          await page.waitForFunction(
            () => document.querySelector("video")?.videoWidth > 0,
          );
          await page.evaluate(
            () =>
              (window.cam = document
                .querySelector("video")
                .srcObject.getVideoTracks()[0]),
          );
          await click("Turn camera off");
          await page.waitForFunction(() => window.cam.readyState === "ended");
          await click("Read aloud");
          assert.equal(
            await page.evaluate(() => window.spoken),
            await page.locator("h2").innerText(),
          );
          await click("Dictate");
          await click("Stop audio");
          await page.waitForFunction(
            () =>
              document.querySelector("textarea").value === "final spoken words",
          );
        }
        if (i === 1) {
          await page.reload();
          await page.getByRole("button", { name: "Resume", exact: true }).click();
        }
        await page.fill("textarea", "A <b>test</b> answer");
        assert.ok(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        await click(i === 4 ? "Finish" : "Submit answer");
      }
      await page.getByText("Interview complete.").waitFor();
      assert.equal(await page.locator("article").count(), 5);
      assert.equal(await page.getByText("Answer feedback").count(), 5);
      assert.equal(await page.locator(".breakdown a").count(), 5);
      assert.match(await page.locator("#answer-0").innerText(), /QuotaLeaf/);
      assert.match(await page.locator("#answer-2").innerText(), /Redis/);
      await click("Sign out");
      await click("Already registered");
      await page.fill("[name=name]", name);
      await page.fill("[name=password]", "temporary_test_42");
      await click("Sign in");
      await click("Report");
      await page.getByText("Interview complete.").waitFor();
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})();
