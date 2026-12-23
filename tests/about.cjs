const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    page.setDefaultTimeout(12000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    for (const route of ["/about", "/"]) {
      await page.goto(
        (process.env.TEST_URL || "http://localhost:3000") + route,
      );
      const section = page.locator("#about");
      await section.scrollIntoViewIfNeeded();
      await section.locator("img").evaluate((i) => i.decode());
      await page.evaluate(() => document.fonts.ready);
      for (const width of [1440, 390, 320, 375, 768, 1024, 1280, 1920]) {
        await page.setViewportSize({ width, height: 900 });
        await section.scrollIntoViewIfNeeded();
        const stats = await section.evaluate((s) => {
          const cards = Array.from(s.querySelectorAll("h3")).map((e) =>
            e.closest("a").getBoundingClientRect(),
          );
          return [
            cards.length,
            new Set(cards.map((r) => r.top)).size,
            new Set(cards.map((r) => r.height)).size,
            Array.from(s.querySelectorAll("p,h1,h2,h3,dd,a"))
              .filter((el) => el.scrollWidth > el.clientWidth + 2)
              .map((el) => el.innerText),
            s.scrollWidth - s.clientWidth,
          ];
        });
        console.log(route, width, stats);
        if (route === "/about" && [1440, 390, 768].includes(width))
          await section.screenshot({
            path: "about" + width + ".jpg",
            quality: 90,
          });
        assert.deepEqual(stats, [
          4,
          width <= 700 ? 4 : width <= 1050 ? 2 : 1,
          1,
          [],
          0,
        ]);
      }
      await section.locator("button").click();
      await page.locator("dialog.collaboration[open] form").waitFor();
      await page.keyboard.press("Escape");
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();
