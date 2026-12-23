const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const origin = process.env.TEST_URL || "http://localhost:3000";
    await page.goto(origin + "/experience");
    const main = page.locator("main>div").first();
    await main
      .locator("img")
      .evaluateAll((images) => Promise.all(images.map((i) => i.decode())));
    await page.evaluate(() => document.fonts.ready);
    for (const width of [
      1600, 1440, 1280, 1024, 960, 768, 600, 390, 375, 320,
    ]) {
      await page.setViewportSize({ width, height: 1000 });
      const metrics = await main.evaluate((el) => {
        const rects = (sel) =>
          Array.from(el.querySelectorAll(sel)).map((e) =>
            e.getBoundingClientRect(),
          );
        return {
          width: el.scrollWidth - el.clientWidth,
          overflow: Array.from(el.querySelectorAll("p,h1,h2,h3,article li,a,ol"))
            .filter((e) => e.scrollWidth > e.clientWidth + 2)
            .map((e) => e.innerText),
          cards: rects("article").map((r) => r.height),
          ctas: rects("article a").map((r) => r.y),
          steps: rects("ol li").length,
        };
      });
      console.log(width, metrics);
      if ([1600, 1024, 768, 390, 320].includes(width))
        await main.screenshot({
          path: "journey" + width + ".jpg",
          quality: 90,
        });
      assert.equal(metrics.width, 0);
      assert.deepEqual(metrics.overflow, []);
      assert.equal(metrics.steps, 4);
      assert.equal(metrics.cards[0], metrics.cards[1]);
      if (width > 960) {
        assert.equal(metrics.ctas[0], metrics.ctas[1]);
      }
    }
    await page.setViewportSize({ width: 1440, height: 960 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.locator("article").first().hover();
    await page.locator("ol li").last().focus();
    for (const path of ["/web-development", "/digital-marketing"]) {
      await page.locator("main a[href='" + path + "']").click();
      await page.waitForURL(origin + path);
      await page.goBack();
      await page.waitForURL(origin + "/experience");
    }
    assert.deepEqual(errors, []);
    console.log("Experience checks passed");
  } finally {
    await browser.close();
  }
})();

