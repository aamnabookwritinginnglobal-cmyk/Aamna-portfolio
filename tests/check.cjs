const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const url = process.env.TEST_URL || "http://127.0.0.1:3000";
  const expected = [
    "https://www.tercelae.com/about",
    "https://drhanidalati.com/",
    "https://www.prislogics.com/",
    "https://www.realestatebeyondlimits.com/",
    "https://www.vaanisworld.com/",
  ];
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  try {
    for (const route of ["", "web-development", "work"]) {
      await page.goto(url + "/" + route, { timeout: 90000 });
      const carousel = page.getByRole("region", { name: "website project" });
      const active = carousel.locator('[data-active="true"] a');
      assert.equal(await active.getAttribute("href"), expected[2]);
      assert.deepEqual(
        await carousel
          .locator(".preview")
          .evaluateAll((nodes) => nodes.map((node) => node.href)),
        expected,
      );
      await carousel.locator("img").evaluateAll(async (images) => {
        await Promise.all(
          images.map((image) => {
            image.loading = "eager";
            return image.decode();
          }),
        );
      });
      for (let step = 0; step < 5; step++)
        await carousel
          .getByRole("button", { name: "Next website project" })
          .click();
      assert.equal(await active.getAttribute("href"), expected[2]);
      await carousel.scrollIntoViewIfNeeded();
      await page.waitForTimeout(650);
      const box = await active.boundingBox();
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.mouse.move(
        box.x + box.width / 2 - 240,
        box.y + box.height / 2,
        { steps: 20 },
      );
      await page.mouse.up();
      assert.equal(context.pages().length, 1);
      assert.notEqual(await active.getAttribute("href"), expected[2]);
      await context.route("https://**/*", (route) =>
        route.fulfill({ status: 200, body: "External destination verified" }),
      );
      for (const href of expected) {
        const link = carousel.locator(`a[href="${href}"]`);
        await carousel
          .getByRole("button", {
            name:
              "Center " +
              (await link.getAttribute("aria-label")).replace("Preview ", ""),
            exact: true,
          })
          .click();
        await page.waitForTimeout(650);
        await link.click();
        const panel = page.locator(".project-window");
        await panel.waitFor();
        assert.equal(context.pages().length, 1);
        await panel.locator("img").evaluate((img) => img.decode());
        await panel.locator(".window-screen").focus();
        await page.keyboard.press("PageDown");
        assert.ok(
          await panel
            .locator(".preview-viewport")
            .evaluate((el) => el.scrollTop > 0),
          href,
        );
        const [popup] = await Promise.all([
          context.waitForEvent("page"),
          panel.locator(".window-screen").click(),
        ]);
        await popup.waitForLoadState("domcontentloaded");
        assert.equal(popup.url(), href);
        await popup.close();
        await page.keyboard.press("Escape");
        await panel.waitFor({ state: "detached" });
      }
      await context.unrouteAll();
    }
    await page.goto(url + "/process");
    assert.equal(await page.locator(".branded-intro").isVisible(), false);
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page.getByRole("button", { name: /Contact Let’s/ }).click();
    await page.locator(".collaboration").waitFor();
    await page.keyboard.press("Escape");
    await page.locator(".collaboration").waitFor({ state: "hidden" });
    const newTab = await browser.newContext({
      viewport: { width: 390, height: 844 },
    });
    const fresh = await newTab.newPage();
    await fresh.addInitScript(() => {
      const observer = new MutationObserver(() => {
        const intro = document.querySelector(".branded-intro[open]");
        if (!intro) return;
        observer.disconnect();
        intro.querySelector("button").click();
        window.skippedBrandIntro = !intro.open;
      });
      observer.observe(document, {
        subtree: true,
        attributes: true,
        attributeFilter: ["open"],
      });
    });
    await fresh.goto(url + "/services");
    await fresh.waitForFunction(() => window.skippedBrandIntro === true);
    await fresh.locator(".branded-intro").waitFor({ state: "hidden" });
    await fresh.reload();
    await fresh.getByRole("heading", { level: 1 }).waitFor();
    assert.equal(await fresh.locator(".branded-intro").isVisible(), false);
    await newTab.close();
    const reduced = await browser.newContext({ reducedMotion: "reduce" });
    const reducedPage = await reduced.newPage();
    await reducedPage.goto(url + "/work");
    await reducedPage.getByRole("heading", { level: 1 }).waitFor();
    assert.equal(
      await reducedPage.locator(".branded-intro").isVisible(),
      false,
    );
    await reduced.close();
    await page.setViewportSize({ width: 900, height: 812 });
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page.getByRole("link", { name: /Digital Marketing Explore/ }).click();
    await page.waitForURL("**/digital-marketing");
    await page.getByRole("button", { name: "Let’s Collaborate" }).click();
    await page.getByRole("button", { name: /Send Inquiry/ }).click();
    await page.getByText("Enter your full name.").waitFor();
    await page.keyboard.press("Escape");
    await page.locator(".collaboration").waitFor({ state: "hidden" });
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page.keyboard.press("Escape");
    await page.locator(".drawer").waitFor({ state: "hidden" });
    await page.setViewportSize({ width: 375, height: 812 });
    for (const route of [
      "",
      "about",
      "experience",
      "web-development",
      "digital-marketing",
      "technologies",
      "work",
      "services",
      "process",
    ]) {
      const response = await page.goto(url + "/" + route, { timeout: 90000 });
      assert.equal(response.status(), 200);
      const sizes = await page.evaluate(() => ({
        viewport: innerWidth,
        available: document.body.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      assert.equal(sizes.viewport, 375);
      assert.ok(sizes.content <= sizes.available, route + " overflows the page");
    }
    const reply = await page.request.post(url + "/api/contact", {
      data: {
        name: "Aamna Example",
        email: "test@example.com",
        phone: "invalid",
        services: ["Web Development"],
        message: "A valid project description.",
      },
    });
    assert.equal(reply.status(), 400);
    assert.deepEqual(errors, []);
    console.log("Portfolio browser checks passed");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
