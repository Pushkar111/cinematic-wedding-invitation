import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { wedding } from "../src/config/wedding";

const details = (page: Page) =>
  page.getByRole("link", { name: "Wedding details" }).first();
const motion = (page: Page) =>
  page.getByRole("button", { name: "Reduce motion" });
const step = (page: Page, value: number) =>
  expect(page.locator(".flight")).toHaveAttribute("data-step", String(value), {
    timeout: 9000,
  });

async function enter(page: Page) {
  await page.goto("/");
  await expect(page.locator(".advance")).toBeEnabled();
  await step(page, 0);
}

test("a shared story link from the first edition still opens at the memories", async ({
  page,
}) => {
  await page.goto("/#story");
  await expect(page).toHaveURL(/\/details#story$/);
  await expect(page.locator("#story h2")).toBeInViewport();
});

test("changing the device motion preference during flight settles on one readable pose", async ({
  page,
}) => {
  await enter(page);
  const stage = page.locator(".flight");
  await page.locator(".advance").click();
  await expect(stage).toHaveAttribute("data-busy", "true");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(motion(page)).toHaveAttribute("aria-pressed", "true");
  await expect(stage).toHaveAttribute("data-busy", "false");
  await step(page, 1);
  await expect(page.getByText(wedding.story[0].memory)).toBeInViewport();
  await page.locator(".rewind").click();
  await step(page, 0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(motion(page)).toHaveAttribute("aria-pressed", "false");
});

test("drawing a bird inward starts one flight and the guest can retrace it", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await enter(page);
  await expect(page.locator(".bird")).toHaveCount(2);
  await expect(page.locator("audio")).toHaveJSProperty("paused", true);
  const bird = (await page.locator(".bird").first().boundingBox())!;
  const y = bird.y + bird.height / 2;
  const start = bird.x + bird.width / 2;
  await page.mouse.move(start, y);
  // A tentative pull should move both birds without committing a scene.
  const mate = page.locator(".bird").last();
  const before = (await mate.boundingBox())!;
  await page.mouse.down();
  await page.mouse.move(start + 12, y, { steps: 4 });
  await expect
    .poll(async () => (await mate.boundingBox())!.x)
    .not.toBeCloseTo(before.x, 0);
  await page.mouse.up();
  await expect(page.locator(".flight")).toHaveAttribute("data-busy", "false");
  await step(page, 0);
  await page.mouse.move(start, y);
  await page.mouse.down();
  await page.mouse.move(page.viewportSize()!.width / 2, y, { steps: 22 });
  await page.mouse.up();
  await step(page, 1);
  await motion(page).click();
  await expect(motion(page)).toHaveAttribute("aria-pressed", "true");
  await page.locator(".rewind").click();
  await step(page, 0);
  await motion(page).click();
  await expect(motion(page)).toHaveAttribute("aria-pressed", "false");
  expect(errors).toEqual([]);
});

test("a failed painting still leaves a direct route to the schedule", async ({
  page,
}) => {
  await page.route("**/flight/*.webp", (route) => route.abort());
  await enter(page);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    wedding.bride,
  );
  await details(page).click();
  await page.getByRole("link", { name: "Schedule" }).click();
  await expect(page.locator("#events h2")).toBeInViewport();
});

test("keyboard reaches every memory, the event links, finale, replay and RSVP", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await enter(page);
  const next = page.locator(".advance");
  const eventsStep = wedding.story.length + 1;
  for (let i = 1; i <= eventsStep; i++) {
    await next.press("Enter");
    await step(page, i);
    const memory = wedding.story[i - 1];
    if (memory) {
      await expect(
        page.getByRole("heading", { name: memory.title }),
      ).toBeInViewport();
      await expect(page.getByText(memory.memory)).toBeInViewport();
    }
  }
  const links = page.locator(".waypoints a");
  await expect(links).toHaveCount(wedding.events.length);
  for (const item of wedding.events) {
    const link = page.locator(`.waypoints a[href="/details#${item.id}"]`);
    await expect(link).toBeVisible();
  }
  await next.press("Space");
  await step(page, eventsStep + 1);
  const reply = page.locator('a[href="/details#rsvp"]');
  await expect(reply).toBeInViewport();
  await next.press("Enter");
  await step(page, 0);
  for (let i = 1; i <= eventsStep + 1; i++) {
    await next.click();
    await step(page, i);
  }
  await reply.click();
  await expect(page).toHaveURL(/\/details#rsvp$/);
  await expect(page.locator("#rsvp h2")).toBeInViewport();
});

test("waypoints land on the corresponding event and the full schedule remains readable", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await enter(page);
  for (let i = 1; i <= wedding.story.length + 1; i++) {
    await page.locator(".advance").click();
    await step(page, i);
  }
  const chosen = wedding.events.at(-1)!;
  await page.locator(`.waypoints a[href="/details#${chosen.id}"]`).click();
  await expect(page.locator(`#${chosen.id} h3`)).toBeInViewport();
  for (const item of wedding.events) {
    const event = page.locator(`#events #${item.id}`);
    await expect(event).toBeVisible();
    await expect(event).toContainText(item.venue.address);
    await expect(event.getByRole("link")).toHaveAttribute(
      "href",
      item.venue.mapUrl,
    );
    await expect(event.locator("time").first()).toHaveAttribute(
      "datetime",
      item.start,
    );
    await expect(event.locator("time").last()).toHaveAttribute(
      "datetime",
      item.end,
    );
  }
});

test.describe("guest access without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("opening bypass leads directly to the family letter and event list", async ({
    page,
  }) => {
    await page.goto("/");
    await details(page).click();
    await expect(page).toHaveURL(/\/details$/);
    await expect(page.locator("#invitation")).toContainText(wedding.message);
    await expect(page.locator("#events article")).toHaveCount(
      wedding.events.length,
    );
  });
});

test("keyboard and drag change gallery views, Escape restores focus", async ({
  page,
}) => {
  await page.goto("/details#gallery");
  await page.locator("#rsvp fieldset:enabled").waitFor({ state: "attached" });
  const first = page.locator(".prints a").first();
  await first.focus();
  await first.press("Enter");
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

test("portrait and short landscape layouts keep the flight controls in reach", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await enter(page);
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
    for (const control of [
      page.locator(".advance"),
      page.locator(".sound"),
      motion(page),
      details(page),
    ]) {
      await expect(control).toBeInViewport({ ratio: 0.97 });
    }
  }
});

test("blocked audio recovers without autoplay", async ({ page }) => {
  await page.route("**/*.mp3", (r) => r.abort());
  await enter(page);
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

test("axe checks each flight pose, details and both open dialogs", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "chromium",
    "Automated rules run once per build",
  );
  test.setTimeout(60000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await enter(page);
  async function audit(label: string) {
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect
      .soft(
        violations.map((v) => [v.id, ...v.nodes.map((n) => n.target)]),
        label,
      )
      .toEqual([]);
  }
  await audit("Opening");
  for (let i = 1; i <= wedding.story.length + 2; i++) {
    await page.locator(".advance").click();
    await step(page, i);
    await audit("Flight step " + i);
  }
  await details(page).click();
  await expect(page.locator("#invitation")).toBeVisible();
  await audit("Details");
  for (const control of [".prints a:first-child", ".guest-share"]) {
    await page.locator(control).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await audit(control);
    await page.keyboard.press("Escape");
  }
});
