import { test, expect } from "@playwright/test";
test.use({ reducedMotion: "reduce" });
test("the two scaled birds stay on screen and clear of the programme", async ({
  page,
}) => {
  await page.goto("/");
  for (let i = 1; i <= 5; i++) {
    await page.locator(".advance").click();
    await expect(page.locator(".flight")).toHaveAttribute(
      "data-step",
      String(i),
    );
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [768, 1024],
      [1440, 900],
    ]) {
      await page.setViewportSize({ width, height });
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      const valid = await page.evaluate(() => {
        const times = Array.from(
          document.querySelectorAll(".route time"),
          (e) => e.getBoundingClientRect(),
        );
        return Array.from(document.querySelectorAll(".bird")).every((b) => {
          const { left, right, bottom, top } = b.getBoundingClientRect();
          return (
            left >= -1 &&
            right <= innerWidth + 1 &&
            top > 0 &&
            bottom < innerHeight &&
            (document.querySelector(".flight")?.getAttribute("data-step") !==
              "4" ||
              times.every(
                (t) =>
                  t.top >= bottom ||
                  t.bottom <= top ||
                  t.right <= left ||
                  t.left >= right,
              ))
          );
        });
      });
      expect.soft(valid, "Step " + i + " at " + width).toBeTruthy();
    }
  }
  await page.locator(".stamp").click();
  await expect(page.locator("#rsvp h2")).toBeInViewport();
});
test("enlarged text offers a readable linear route", async ({ page }) => {
  await page.goto("/");
  await page.addStyleTag({ content: "html{font-size:200%}" });
  await page.setViewportSize({ width: 320, height: 568 });
  await expect(page.locator(".flight")).toHaveAttribute("data-large", "");
  for (let i = 0; i <= 5; i++) {
    if (i) await page.locator(".advance").click();
    expect
      .soft(await page.evaluate(() => document.documentElement.scrollWidth))
      .toBe(320);
    await expect(page.locator(".advance")).toBeVisible();
  }
  await page.locator(".reply").click();
  await expect(page.locator("#rsvp h2")).toBeInViewport();
});
