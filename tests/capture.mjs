import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";

const url = process.env.TEST_URL || "http://localhost:3000";
const directory = process.env.CAPTURE_DIR || "docs/evidence";
const viewports = [
  [320, 568],
  [375, 667],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1440, 900],
  [1920, 1080],
];
await mkdir(directory, { recursive: true });
const browser = await chromium.launch();
async function shot(page, name) {
  await page.screenshot({ path: directory + "/" + name + ".jpg", quality: 93 });
}
try {
  for (const [width, height] of viewports) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1700);
    await shot(page, "arrival-" + width);
    await page.close();
  }
  const size = { width: 390, height: 844 };
  const context = await browser.newContext({
    viewport: size,
    isMobile: true,
    hasTouch: true,
    recordVideo: { dir: "test-results/recordings", size },
  });
  const page = await context.newPage();
  await page.goto(url);
  await page.waitForTimeout(280);
  await shot(page, "entrance");
  await page.waitForTimeout(1630);
  await page.evaluate(() => {
    window.framesSample = [];
    window.interactions = [];
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        if (entry.interactionId) window.interactions.push(entry.duration);
    }).observe({ type: "event", durationThreshold: 16, buffered: true });
  });
  await page.locator(".open").tap();
  await page.waitForTimeout(280);
  await shot(page, "crossing");
  await page.waitForTimeout(1300);
  await shot(page, "story");
  async function travel(selector, ms) {
    await page.evaluate(
      ({ selector, ms }) =>
        new Promise((resolve) => {
          const y = window.scrollY;
          const end = Math.min(
            document.querySelector(selector).getBoundingClientRect().top + y,
            document.documentElement.scrollHeight - innerHeight,
          );
          let start, last;
          function frame(t) {
            start ??= t;
            if (last) window.framesSample.push(t - last);
            last = t;
            const progress = Math.min(1, (t - start) / ms);
            window.scrollTo({
              top: y + (end - y) * (0.5 - 0.5 * Math.cos(Math.PI * progress)),
              behavior: "instant",
            });
            if (progress < 1) requestAnimationFrame(frame);
            else resolve();
          }
          requestAnimationFrame(frame);
        }),
      { selector, ms },
    );
    await page.waitForTimeout(700);
  }
  await travel("#events", 5850);
  await shot(page, "celebrations");
  for (const option of (await page.locator(".event-pick button").all()).slice(
    1,
  )) {
    await option.tap();
    await page.waitForTimeout(1300);
    if ((await option.innerText()) === "Wedding") await shot(page, "wedding");
  }
  await travel("#invitation", 1900);
  await shot(page, "invitation");
  await travel("#gallery", 2000);
  await shot(page, "gallery");
  await page.locator(".prints a").first().tap();
  await page.waitForTimeout(950);
  await page.getByLabel("Previous image").tap();
  await page.waitForTimeout(950);
  await shot(page, "viewer");
  await page.getByLabel("Close gallery").tap();
  await travel("#rsvp", 1800);
  await shot(page, "rsvp");
  await travel("#finale", 1800);
  await page.waitForTimeout(1400);
  await shot(page, "finale");
  const stats = await page.evaluate(() => {
    const values = window.framesSample.sort((a, b) => a - b);
    return {
      frames: values.length,
      medianMs: values[Math.floor(values.length / 2)],
      p95Ms: values[Math.floor(values.length * 0.95)],
      meanFps: (1000 * values.length) / values.reduce((a, b) => a + b, 0),
      eventTimingsMs: window.interactions,
    };
  });
  await writeFile(
    directory + "/journey.json",
    JSON.stringify(stats, null, 2) + "\n",
  );
  await context.close();
  await page.video().saveAs(directory + "/journey.webm");
} finally {
  await browser.close();
}
