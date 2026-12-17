import { chromium } from "playwright";
import { writeFile } from "node:fs/promises";

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  await page.goto(process.env.TEST_URL || "http://localhost:3000");
  await page.locator(".advance:enabled").waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(850);
  const initial = await page.evaluate(() => {
    const resources = performance.getEntriesByType("resource");
    const weight = (r) => r.reduce((sum, e) => sum + e.encodedBodySize, 0);
    return {
      scripts: weight(resources.filter((e) => e.name.includes(".js"))),
      images: weight(resources.filter((e) => e.name.includes(".webp"))),
      fonts: weight(resources.filter((e) => e.name.includes(".woff2"))),
      bodyBytes: weight(resources),
    };
  });
  const moves = [];
  for (let i = 1; i <= 5; i++) {
    await page.evaluate(() => {
      const samples = [];
      let last;
      function frame(t) {
        if (last !== undefined && t > last) samples.push(t - last);
        last = t;
        if (document.querySelector(".flight").dataset.busy === "true")
          requestAnimationFrame(frame);
      }
      const observer = new MutationObserver(() => {
        if (document.querySelector(".flight").dataset.busy === "true") {
          observer.disconnect();
          requestAnimationFrame(frame);
        }
      });
      observer.observe(document.querySelector(".flight"), {
        attributes: true,
        attributeFilter: ["data-busy"],
      });
      window.samples = samples;
    });
    await page.locator(".advance").tap();
    await page.locator('.flight[data-step="' + i + '"]').waitFor();
    await page.waitForTimeout(200);
    moves.push(
      await page.evaluate(() => {
        const s = window.samples.sort((a, b) => a - b);
        return {
          tier: document.querySelector(".flight").dataset.tier,
          frames: s.length,
          median: s[Math.floor(s.length / 2)],
          p95: s[Math.floor(s.length * 0.95)],
          fps: (1000 * s.length) / s.reduce((a, b) => a + b, 0),
        };
      }),
    );
  }
  const result = {
    engine: browser.version(),
    conditions:
      "Local Chromium, 390 by 844 CSS pixels, touch, no video capture, no throttling. Frame callbacks only while in transit. Bytes exclude HTML.",
    initial,
    moves,
  };
  console.log(result);
  await writeFile(
    (process.env.CAPTURE_DIR || "docs/phoenix") + "/frames.json",
    JSON.stringify(result, null, 2) + "\n",
  );
} finally {
  await browser.close();
}
