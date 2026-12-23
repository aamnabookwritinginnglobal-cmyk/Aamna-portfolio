const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = process.env.TEST_URL || "http://127.0.0.1:3000";
const titles = [
  "Tercelae",
  "Dr. Hani Dalati",
  "Prislogics",
  "Real Estate Beyond Limits",
  "Vaani’s World",
];

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const mobile of [false, true]) {
      const context = await browser.newContext({
        viewport: mobile
          ? { width: 390, height: 844 }
          : { width: 1440, height: 900 },
        isMobile: mobile,
        hasTouch: mobile,
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto(base + (mobile ? "/work" : "/"), {
        waitUntil: "networkidle",
      });
      const carousel = page.getByRole("region", {
        name: "website project",
        exact: true,
      });
      assert.match(
        await carousel.getByRole("status").innerText(),
        /Prislogics/,
      );
      for (const title of titles) {
        await carousel
          .getByRole("button", { name: "Center " + title, exact: true })
          .click();
        await carousel.getByRole("status").getByText(title).waitFor();
        const viewport = carousel.locator(
          '[data-active="true"] .preview-viewport',
        );
        const link = carousel.locator('[data-active="true"] .preview');
        await viewport.scrollIntoViewIfNeeded();
        await viewport.locator("img").evaluate((image) => image.decode());
        assert.equal(
          await viewport
            .locator("img")
            .evaluate((image) =>
              image.currentSrc.includes("-mobile-full.webp"),
            ),
          mobile,
        );
        await viewport.scrollIntoViewIfNeeded();
        assert.equal(await viewport.evaluate((node) => node.scrollTop), 0);
        assert.ok(
          await viewport.evaluate(
            (node) => node.scrollHeight > node.clientHeight * 2,
          ),
          title + " capture should contain multiple screens",
        );
        if (mobile) {
          const cdp = await context.newCDPSession(page);
          const box = await viewport.boundingBox();
          const x = Math.round(box.x + box.width / 2),
            start = Math.round(box.y + box.height * 0.75);
          await cdp.send("Input.dispatchTouchEvent", {
            type: "touchStart",
            touchPoints: [{ x, y: start }],
          });
          for (let y = start - 6; y >= start - 78; y -= 6)
            await cdp.send("Input.dispatchTouchEvent", {
              type: "touchMove",
              touchPoints: [{ x, y }],
            });
          await cdp.send("Input.dispatchTouchEvent", {
            type: "touchEnd",
            touchPoints: [],
          });
          await cdp.detach();
        } else {
          await viewport.hover();
          await page.mouse.wheel(9, 220);
        }
        await page.waitForFunction(
          () =>
            document.querySelector('[data-active="true"] .preview-viewport')
              ?.scrollTop > 10,
        );
        assert.match(
          await carousel.getByRole("status").innerText(),
          new RegExp(title.replace(/[.]/g, "\\.")),
        );
        assert.equal(context.pages().length, 1);
        await page.waitForFunction(
          () =>
            !document.querySelector(
              '[data-active="true"] .preview[data-scrolling="true"]',
            ),
        );
        await context.route("https://**/*", (route) =>
          route.fulfill({ status: 200, body: "Destination test" }),
        );
        const href = await link.getAttribute("href");
        const [popup] = await Promise.all([
          context.waitForEvent("page"),
          mobile ? link.tap() : link.press("Enter"),
        ]);
        await popup.waitForLoadState("domcontentloaded");
        assert.equal(popup.url(), href);
        await popup.close();
        await context.unrouteAll();
      }
      const footer = page.locator(".site-footer");
      const hierarchy = await footer
        .locator(
          ".footer-identity,.footer-expertise,.footer-collaboration,.footer-details,.footer-end",
        )
        .evaluateAll((elements) =>
          elements.map((element) => element.className),
        );
      assert.deepEqual(hierarchy, [
        "footer-identity",
        "footer-expertise",
        "footer-collaboration",
        "footer-details",
        "footer-end",
      ]);
      assert.equal(
        await footer.locator(".footer-expertise article").count(),
        4,
      );
      const top = footer.getByRole("button", { name: "Back to top" });
      await top.scrollIntoViewIfNeeded();
      await top.press("Enter");
      assert.equal(await page.evaluate(() => window.scrollY), 0);
      const intro = mobile
        ? page.locator(".page-intro").first()
        : page.locator(".hero");
      assert.ok(
        await intro.evaluate(
          (element) =>
            element.getBoundingClientRect().height >= window.innerHeight,
        ),
      );
      assert.deepEqual(errors, []);
      console.log(
        mobile ? "Mobile" : "Desktop",
        "all five previews scroll and open their matching sites",
      );
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
