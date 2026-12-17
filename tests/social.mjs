// Sample edition only. The output is public and includes names and date.
import { chromium } from "playwright";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: "reduce",
  });
  await page.goto(process.env.TEST_URL || "http://localhost:3100");
  await page.locator(".advance:enabled").waitFor();
  await page.addStyleTag({
    content: ".flight-head,.console {display:none}.caption .heading{top:21%}",
  });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "public/artwork/share.jpg", quality: 91 });
} finally {
  await browser.close();
}
