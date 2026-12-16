import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { wedding } from "../src/config/wedding";
test("direct links settle on the requested chapter after motion initializes", async ({
  page,
}) => {
  await page.goto("/#story");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("#story h2")).toBeInViewport();
  await expect(page.locator(".framed path").first()).toHaveCSS(
    "stroke-dashoffset",
    "0px",
  );
  await expect(page.locator("#story h2")).toBeInViewport();
});
test("opening, live motion changes, navigation and every event", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("audio")).toHaveJSProperty("paused", true);
  await page.getByRole("link", { name: "Open invitation" }).click();
  await expect(page.locator("#story h2")).toBeInViewport();
  await page.getByLabel("Open menu").click();
  await page.getByLabel("Reduce motion").check();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduced");
  await page.getByRole("link", { name: "Celebrations" }).click();
  await expect(page.locator("#events h2")).toBeInViewport();
  for (const item of wedding.events) {
    await page.getByRole("button", { name: item.title, exact: true }).click();
    const selected = page.locator("#events article:visible");
    await expect(selected).toHaveCount(1);
    await expect(selected).toContainText(item.venue.address);
    await expect(selected.getByRole("link")).toHaveAttribute(
      "href",
      item.venue.mapUrl,
    );
  }
  await page.getByLabel("Open menu").click();
  await page.getByLabel("Reduce motion").uncheck();
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".lake")).toHaveCSS("transform", "none");
  expect(errors).toEqual([]);
});
test("keyboard and drag change gallery views, Escape restores focus", async ({
  page,
}) => {
  await page.goto("/#gallery");
  const first = page.locator(".prints a").first();
  await first.click();
  const dialog = page.getByRole("dialog", { name: "Wedding gallery" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("img")).toHaveAttribute(
    "alt",
    wedding.gallery[1].alt,
  );
  const bounds = (await dialog.locator(".slide").boundingBox())!;
  await page.mouse.move(bounds.x + 95, bounds.y + 60);
  await page.mouse.down();
  await page.mouse.move(bounds.x + 200, bounds.y + 60, { steps: 6 });
  await page.mouse.up();
  await expect(dialog.getByRole("img")).toHaveAttribute(
    "alt",
    wedding.gallery[0].alt,
  );
  await dialog.getByLabel("Previous image").click();
  await expect(dialog.getByRole("img")).toHaveAttribute(
    "alt",
    wedding.gallery.at(-1)!.alt,
  );
  await page.keyboard.press("Escape");
  await expect(first).toBeFocused();
});
test("short landscape, phone and desktop layouts keep controls in reach", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const [width, height] of [
    [320, 568],
    [375, 667],
    [390, 844],
    [430, 932],
    [768, 1024],
    [844, 390],
    [1440, 900],
    [1920, 1080],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    for (const link of [".open", ".skip", ".switches"]) {
      await expect(page.locator(link)).toBeInViewport({ ratio: 0.97 });
    }
  }
});
test("skip bypasses the story while GSAP loads", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Skip intro" }).click();
  await expect(page.locator("#events h2")).toBeInViewport();
  await expect(page).toHaveURL(/#events$/);
});
test("blocked audio recovers without autoplay", async ({ page }) => {
  await page.route("**/*.mp3", (r) => r.abort());
  await page.goto("/");
  await page.getByLabel("Play music").click();
  await expect(page.locator(".audio-error")).toBeVisible();
  await page.locator(".audio-error").click();
  await page.unroute("**/*.mp3");
  await page.getByLabel("Play music").click();
  await expect(page.getByLabel("Pause music")).toBeVisible();
  await expect
    .poll(() =>
      page
        .locator("audio")
        .evaluate((el) => (el as HTMLAudioElement).currentTime),
    )
    .toBeGreaterThan(0.1);
  await page.getByLabel("Pause music").click();
  await expect(page.locator("audio")).toHaveJSProperty("paused", true);
});
test("axe checks the document and open guest dialogs", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "chromium",
    "Automated rules run once per build",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const control of [
    "",
    ".switches button:last-child",
    ".prints a:first-child",
    ".guest-share",
  ]) {
    if (control) await page.locator(control).click();
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect
      .soft(violations.map((v) => [v.id, ...v.nodes.map((n) => n.target)]))
      .toEqual([]);
    if (control) await page.keyboard.press("Escape");
  }
});
