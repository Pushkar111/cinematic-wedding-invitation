import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";

const url = process.env.TEST_URL || "http://localhost:3000";
const directory = process.env.CAPTURE_DIR || "docs/phoenix";
const viewports = [
  [320, 568],
  [375, 667],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1440, 900],
  [1920, 1080],
];
const size = { width: 390, height: 844 };

async function shot(page, name) {
  await page.screenshot({ path: directory + "/" + name + ".jpg", quality: 93 });
}

async function open(page) {
  await page.goto(url);
  await page.locator(".flight[data-step='0'] .advance:enabled").waitFor();
  await page.evaluate(() => document.fonts.ready);
}

// Chromium's touch API only exposes tap. Dispatch a single moving fingertip
// through the browser to exercise pointer capture and touch-action together.
async function drawTogether(page) {
  const cdp = await page.context().newCDPSession(page);
  const bird = await page.locator(".bird").first().boundingBox();
  const x = bird.x + bird.width / 2,
    y = bird.y + bird.height / 2;
  async function finger(type, t) {
    await cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints:
        type === "touchEnd"
          ? []
          : [
              {
                id: 1,
                x: x + (size.width / 2 - x) * t,
                y,
                radiusX: 5,
                radiusY: 5,
              },
            ],
    });
  }
  await finger("touchStart", 0);
  for (let i = 1; i <= 30; i++) {
    await finger("touchMove", i / 30);
    if (i === 13) await shot(page, "gesture");
    await page.waitForTimeout(16);
  }
  await shot(page, "contact");
  await finger("touchEnd", 1);
  await cdp.detach();
}

async function measureFlight(page) {
  await page.evaluate(() => {
    const frames = [];
    const moving = [];
    const stage = document.querySelector(".flight");
    const interactions = [];
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.interactionId) interactions.push(entry.duration);
      }
    });
    observer.observe({ type: "event", durationThreshold: 16 });
    let last, handle;
    function sample(t) {
      if (last !== undefined && t > last) {
        frames.push(t - last);
        if (stage.dataset.busy === "true") moving.push(t - last);
      }
      last = t;
      handle = requestAnimationFrame(sample);
    }
    handle = requestAnimationFrame(sample);
    function summarize(values) {
      values.sort((a, b) => a - b);
      return {
        frames: values.length,
        medianMs: values[Math.floor(values.length / 2)],
        p95Ms: values[Math.floor(values.length * 0.95)],
        meanFps: (1000 * values.length) / values.reduce((sum, v) => sum + v, 0),
      };
    }
    window.flightStats = () => {
      cancelAnimationFrame(handle);
      observer.disconnect();
      return {
        sample:
          "Chromium at 390 × 844 while recording, from first touch to the final pose, including pauses",
        ...summarize(frames),
        transitionsOnly: summarize(moving),
        finalTier: stage.dataset.tier,
        eventTimingsMs: interactions,
      };
    };
  });
}

async function record(page) {
  await open(page);
  await page.waitForTimeout(450);
  await shot(page, "entrance");
  await page.waitForTimeout(1550);
  await measureFlight(page);
  await drawTogether(page);
  const scenes = Array.from(
    { length: await page.locator(".memory-copy").count() },
    (_, i) => "memory-" + (i + 1),
  );
  scenes.push("celebrations", "finale");
  for (const [index, scene] of scenes.entries()) {
    if (index) await page.locator(".advance").tap();
    await page.waitForTimeout(index ? 690 : 520);
    await shot(page, "transition-" + (index + 1));
    await page
      .locator(`.flight[data-step="${index + 1}"]`)
      .waitFor({ timeout: 10000 });
    await page.waitForTimeout(350);
    await shot(page, scene);
    await page.waitForTimeout(1750);
  }
  const stats = await page.evaluate(() => window.flightStats());
  await writeFile(
    directory + "/journey.json",
    JSON.stringify(stats, null, 2) + "\n",
  );
  await page.locator('a[href="/details#rsvp"]').tap();
  await page.locator("#rsvp fieldset:enabled").waitFor();
  await page.waitForTimeout(850);
  await shot(page, "rsvp");
  await page.getByRole("radio", { name: "Joyfully attending" }).tap();
  await page.waitForTimeout(900);
  // The recording makes no submission and contains no guest data.
  async function chapter(id) {
    await page.locator(`.book-nav a[href="#${id}"]`).tap();
    await page.waitForTimeout(900);
    await shot(page, id);
    await page.waitForTimeout(550);
  }
  await chapter("gallery");
  await page.locator(".prints a").first().tap();
  await page.waitForTimeout(1000);
  await page.getByLabel("Previous image").tap();
  await page.waitForTimeout(950);
  await shot(page, "viewer");
  await page.getByLabel("Close gallery").tap();
  await chapter("story");
  await chapter("events");
  await page
    .locator("#events article")
    .last()
    .evaluate((node) => node.scrollIntoView({ behavior: "smooth" }));
  await page.waitForTimeout(1200);
  await shot(page, "reception");
  await page.waitForTimeout(800);
  await page
    .locator("#invitation")
    .evaluate((node) => node.scrollIntoView({ behavior: "smooth" }));
  await page.waitForTimeout(1300);
  await shot(page, "invitation");
  await page.waitForTimeout(1200);
}

await mkdir(directory, { recursive: true });
const browser = await chromium.launch();
try {
  for (const [width, height] of viewports) {
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile: width < 1000,
      hasTouch: width < 1000,
    });
    await open(page);
    await page.waitForTimeout(2100);
    await shot(page, "arrival-" + width);
    await page.close();
  }
  const context = await browser.newContext({
    viewport: size,
    isMobile: true,
    hasTouch: true,
    recordVideo: { dir: "test-results/recordings", size },
  });
  const page = await context.newPage();
  try {
    await record(page);
  } finally {
    await context.close();
  }
  await page.video().saveAs(directory + "/journey.webm");
} finally {
  await browser.close();
}
