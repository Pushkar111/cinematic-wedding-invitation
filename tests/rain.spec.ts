import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const lab = "/v3-lab";
const check = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual(
    [],
  );
};
test("reduced motion uses two stills with replay, keyboard and an immediate exit", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(lab);
  const stage = page.locator("main"),
    button = page.locator(".rain-touch");
  await expect(stage).toHaveAttribute("data-tier", "still");
  await check(page);
  await button.press("Enter");
  await expect(stage).toHaveAttribute("data-scene", "end");
  const replay = page.getByRole("button", { name: "Replay" });
  await expect(replay).toBeFocused();
  await check(page);
  await replay.press("Space");
  await expect(button).toBeFocused();
  await page.getByRole("link", { name: "Wedding details" }).click();
  await expect(page.locator("#events")).toBeAttached();
});

test("hold, scrub, release, pause and interrupt", async ({ page }) => {
  await page.goto(lab);
  const stage = page.locator("main");
  await expect(page.locator(".rain-touch")).toBeVisible();
  await page.mouse.move(195, 390);
  await page.mouse.down();
  await expect(stage).toHaveAttribute("data-scene", "held");
  await page.mouse.move(210, 720);
  await expect(page.locator(".rain-prompt")).toHaveCSS("opacity", "0");
  await page.mouse.move(195, 390);
  await expect(page.locator(".rain-prompt")).toHaveCSS("opacity", "1");
  await page.mouse.up();
  await expect(stage).toHaveAttribute("data-scene", "crossing");
  await page.locator(".still-rain").click();
  await expect(stage).toHaveAttribute("data-paused", "");
  await page.locator(".still-rain").click();
  await expect(stage).not.toHaveAttribute("data-paused", "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.getByRole("button", { name: "Replay" })).toBeVisible();
});

test("no GL, no motion preference and a full crossing on touch", async ({
  browser,
}) => {
  test.setTimeout(55000);
  const page = await browser.newPage({
    viewport: { width: 375, height: 812 },
    hasTouch: true,
  });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (type: string, ...args: unknown[]) {
        return type === "webgl"
          ? null
          : Reflect.apply(original, this, [type, ...args]);
      },
    });
  });
  await page.goto(new URL(lab, test.info().project.use.baseURL).href);
  await expect(page.locator("main")).toHaveAttribute("data-tier", "light");
  await expect(page.locator(".rain-touch")).toBeVisible();
  await page.touchscreen.tap(188, 382);
  await expect(page.locator("main")).toHaveAttribute("data-scene", "crossing");
  await expect(page.locator(".again")).toBeVisible({ timeout: 42000 });
  await page.locator(".again").tap();
  await expect(page.locator("main")).toHaveAttribute("data-scene", "waiting");
  await page.close();
});

test("image failure preserves details", async ({ page }) => {
  await page.route("**/v3/diya.webp", (r) => r.abort());
  await page.goto(lab);
  await expect(page.getByRole("status")).toContainText("unavailable");
  await expect(page.locator(".rain-touch")).toBeHidden();
  await expect(page.locator("header a")).toHaveAttribute("href", "/details");
});

test("the guest can skip the film without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto(lab);
  await page.locator(".rain-direct").click();
  await expect(page.locator("#events")).toBeAttached();
  await page.close();
});

test("lens loss keeps the same crossing, with working exit and sound controls", async ({
  page,
  browserName,
}) => {
  test.skip(
    browserName !== "chromium",
    "Uses Chromium's simulated context loss.",
  );
  await page.goto(lab);
  await page.locator(".rain-touch").waitFor();
  const stage = page.locator("main");
  await expect(page.getByRole("button", { name: "Play music" })).toBeVisible();
  await page.locator(".rain-touch").press("Enter");
  await expect(stage).toHaveAttribute("data-scene", "crossing");
  const lost = await page.evaluate(() => {
    const surface = document.querySelector("canvas");
    const ext = surface
      ?.getContext("webgl")
      ?.getExtension("WEBGL_lose_context");
    if (!ext) return false;
    ext.loseContext();
    return true;
  });
  test.skip(!lost, "No GL context exposed in this browser.");
  await expect(stage).toHaveAttribute("data-tier", "light");
  await expect(page.locator(".rain-memory")).toHaveCSS("opacity", "1", {
    timeout: 10000,
  });
  await expect(page.locator(".rain-memory")).toHaveCSS("z-index", "3");
  await page.locator("header a").click();
  await expect(page.locator("#events")).toBeAttached();
});
