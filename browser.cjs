const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    for (const width of [1280, 375]) {
      const page = await browser.newPage({
        viewport: { width, height: 830 },
        reducedMotion: width === 375 ? "reduce" : "no-preference",
      });
      page.setDefaultTimeout(8000);
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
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
      await click("Start interview");
      for (let i = 0; i < 5; i++) {
        await page.getByText(new RegExp(i + 1 + " / 5")).waitFor();
        if (i === 1) {
          await page.reload();
          await click("Resume");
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
