import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
for (const n of [1, 2, 3]) {
  await page.goto(new URL("./index.html?" + n, import.meta.url).href);
  await page.evaluate(() => document.fonts.ready);
  await page.locator("button").click();
  for (const [i, time] of [100, 1050, 1300].entries()) {
    await page.waitForTimeout(time);
    await page.screenshot({
      path: "docs/phoenix/study-" + n + "-" + i + ".jpg",
      quality: 85,
    });
  }
}
await browser.close();
