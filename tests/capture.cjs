const { chromium } = require("playwright");
const sharp = require("sharp");
const fs = require("node:fs");

process.env.PW_TEST_SCREENSHOT_NO_FONTS_READY = "1";
const sites = {
  tercelae: "https://www.tercelae.com/about",
  dalati: "https://drhanidalati.com/",
  prislogics: "https://www.prislogics.com/",
  beyond: "https://www.realestatebeyondlimits.com/",
  vaani: "https://www.vaanisworld.com/",
};

async function settlePage(page, id) {
  await page.waitForTimeout(2400);
  if (id === "beyond") {
    const dismiss = page
      .getByRole("button", { name: /close|dismiss/i })
      .first();
    if (await dismiss.isVisible()) await dismiss.click();
  }
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    if (document.fonts) await Promise.race([document.fonts.ready, wait(1900)]);
    const step = Math.max(300, Math.round(window.innerHeight * 0.78));
    for (
      let y = 0, attempt = 0;
      y < document.documentElement.scrollHeight && attempt < 100;
      y += step, attempt++
    ) {
      window.scrollTo({ top: y, behavior: "instant" });
      await wait(85);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    await Promise.race([
      Promise.allSettled(
        Array.from(document.images)
          .filter((img) => img.currentSrc)
          .map((img) => img.decode()),
      ),
      wait(2900),
    ]);
  });
  await page.waitForTimeout(1200);
}

async function capture(browser, id, url, mobile) {
  const page = await browser.newPage({
    viewport: mobile
      ? { width: 390, height: 740 }
      : { width: 1440, height: 900 },
    isMobile: mobile,
    hasTouch: mobile,
    deviceScaleFactor: 1,
  });
  try {
    const response = await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 50000,
    });
    if (!response?.ok()) throw Error("HTTP " + response?.status());
    await settlePage(page, id);
    const screenshot = await page.screenshot({
      fullPage: true,
      animations: "disabled",
      timeout: 25000,
    });
    const image = sharp(screenshot);
    const { width, height } = await image.metadata();
    const outputWidth = Math.min(
      mobile ? 390 : 1100,
      Math.floor((width * 16000) / height),
    );
    if (!width || !height || outputWidth < 240)
      throw Error("Page capture dimensions exceeded the single-image budget.");
    const path =
      "public/projects/" + id + (mobile ? "-mobile" : "") + "-full.webp";
    await image.resize(outputWidth).webp({ quality: 76 }).toFile(path);
    console.log(path, width + "x" + height, page.url());
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  fs.mkdirSync("public/projects", { recursive: true });
  try {
    const jobs = Object.entries(sites).flatMap(([id, url]) =>
      [false, true].map((mobile) => ({ id, url, mobile })),
    );
    const workers = Array.from({ length: 2 }, async () => {
      let job;
      while ((job = jobs.shift())) {
        try {
          await capture(browser, job.id, job.url, job.mobile);
        } catch (error) {
          process.exitCode = 1;
          console.error(job, error.message);
        }
      }
    });
    await Promise.all(workers);
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
