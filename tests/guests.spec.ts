import { expect, test } from "@playwright/test";
import { wedding } from "../src/config/wedding";

test.use({ reducedMotion: "reduce" });

test("a direct ceremony link puts directions and section shortcuts in reach", async ({
  page,
}) => {
  const ceremony =
    wedding.events.find((event) => event.start === wedding.date) ??
    wedding.events[0];
  await page.goto("/details#" + ceremony.id);
  const navigation = page.getByRole("navigation", { name: "Wedding details" });
  await expect(
    navigation.getByRole("link", { name: "Back to flight" }),
  ).toHaveAttribute("href", "/");
  await expect(
    page
      .getByRole("article", { name: ceremony.title, exact: true })
      .getByRole("link"),
  ).toBeInViewport();
  await navigation.getByRole("link", { name: "RSVP" }).click();
  await expect(page.locator("#rsvp h2")).toBeInViewport();
  await expect(navigation).toBeInViewport();
  await navigation.getByRole("link", { name: "Schedule" }).click();
  await expect(page.locator("#events h2")).toBeInViewport();
});

test("calendar download includes each ceremony at its actual instant", async ({
  request,
}) => {
  const response = await request.get("/calendar.ics");
  expect(response.ok()).toBeTruthy();
  expect(response.headers()["content-type"]).toContain("text/calendar");
  expect(response.headers()["content-disposition"]).toContain("attachment");

  const calendar = await response.text();
  expect(calendar).toMatch(/^BEGIN:VCALENDAR\r\n[\s\S]+END:VCALENDAR\r\n$/);
  for (const line of calendar.split("\r\n")) {
    expect(Buffer.byteLength(line)).toBeLessThanOrEqual(75);
  }
  const entries = calendar
    .replaceAll("\r\n ", "")
    .split("BEGIN:VEVENT\r\n")
    .slice(1);
  expect(entries).toHaveLength(wedding.events.length);
  const ids = new Set<string>();
  for (const [index, event] of wedding.events.entries()) {
    const entry = entries[index];
    const id = entry.match(/^UID:(.+)$/m)?.[1];
    expect(id).toBeTruthy();
    ids.add(id!);
    for (const [field, instant] of [
      ["DTSTART", event.start],
      ["DTEND", event.end],
    ]) {
      const utc = entry.match(
        new RegExp(`^${field}:(\\d{8}T\\d{6}Z)$`, "m"),
      )?.[1];
      expect(utc).toBeDefined();
      const iso = utc!.replace(
        /(....)(..)(..)T(..)(..)(..)Z/,
        "$1-$2-$3T$4:$5:$6Z",
      );
      expect(Date.parse(iso)).toBe(Date.parse(instant));
    }
    const text = entry.replace(/\\([,;\\])/g, "$1");
    expect(text).toContain(event.title);
    expect(text).toContain(event.venue.name);
    expect(text).toContain(event.venue.mapUrl);
  }
  expect(ids.size).toBe(entries.length);
});

test("countdown crosses the wedding instant without going negative", async ({
  page,
}) => {
  const target = Date.parse(wedding.date);
  await page.clock.setFixedTime(new Date(target - 93_784_000));
  await page.goto("/details");
  const timer = page.getByRole("timer");
  await timer.scrollIntoViewIfNeeded();
  const format = new Intl.NumberFormat(wedding.language, {
    minimumIntegerDigits: 2,
  });
  await expect(timer).toContainText(
    [1, 2, 3, 4]
      .map(
        (v, i) => format.format(v) + ["Days", "Hours", "Minutes", "Seconds"][i],
      )
      .join(""),
  );
  await page.clock.setFixedTime(new Date(target + 1));
  await expect(timer).toHaveText("Our forever has begun.");
});

test("sharing without Web Share includes WhatsApp and manual copy when permission is denied", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperties(navigator, {
      share: { value: undefined },
      clipboard: { value: undefined },
    });
  });
  await page.goto("/details#rsvp");
  const open = page.getByRole("button", {
    name: "Share invitation",
    exact: true,
  });
  await open.focus();
  await open.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Share invitation" });
  const expected = wedding.share.url || new URL("/", page.url()).href;
  const field = dialog.getByLabel("Invitation link");
  await expect(field).toHaveValue(expected);
  await expect(
    dialog.getByRole("button", { name: "More options" }),
  ).toHaveCount(0);
  const whatsapp = new URL(
    (await dialog
      .getByRole("link", { name: "WhatsApp" })
      .getAttribute("href"))!,
  );
  expect(whatsapp.origin).toBe("https://wa.me");
  expect(whatsapp.searchParams.get("text")).toContain(expected);
  await dialog.getByRole("button", { name: "Copy link" }).click();
  await expect(dialog.getByRole("status")).toContainText("manually");
  await expect(field).toBeFocused();
  expect(
    await field.evaluate((input: HTMLInputElement) => [
      input.selectionStart,
      input.selectionEnd,
    ]),
  ).toEqual([0, expected.length]);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();
});

test("native share and successful clipboard write deliver the same invitation URL", async ({
  page,
}) => {
  const shared: ShareData[] = [];
  const copied: string[] = [];
  await page.exposeFunction("shareSpy", (data: ShareData) => shared.push(data));
  await page.exposeFunction("copySpy", (text: string) => copied.push(text));
  await page.addInitScript(() => {
    Object.defineProperties(navigator, {
      share: {
        value: (data: ShareData) => Reflect.get(window, "shareSpy")(data),
      },
      clipboard: {
        value: {
          writeText: (text: string) => Reflect.get(window, "copySpy")(text),
        },
      },
    });
  });
  await page.goto("/details");
  await page
    .getByRole("button", { name: "Share invitation", exact: true })
    .click();
  const dialog = page.getByRole("dialog", { name: "Share invitation" });
  await dialog.getByRole("button", { name: "More options" }).click();
  await dialog.getByRole("button", { name: "Copy link" }).click();
  await expect(dialog.getByRole("status")).toContainText("Link copied");
  const url = wedding.share.url || new URL("/", page.url()).href;
  expect(shared).toEqual([
    { title: wedding.share.title, text: wedding.share.description, url },
  ]);
  expect(copied).toEqual([url]);
});

test.describe("without scripting", () => {
  test.use({ javaScriptEnabled: false });
  test("guests can still find the schedule, maps, calendar and reply instructions", async ({
    page,
  }) => {
    await page.goto("/details");
    const cover = page.getByRole("heading", { level: 1 });
    await expect(cover).toContainText(wedding.bride);
    await expect(cover).toContainText(wedding.groom);
    const events = page.locator("#events");
    const links = await events
      .getByRole("link", { name: /directions/i })
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href")));
    for (const event of wedding.events) {
      await expect(
        events.getByRole("heading", { name: event.title, exact: true }),
      ).toBeVisible();
      expect(links).toContain(event.venue.mapUrl);
    }
    await expect(
      page.getByRole("link", { name: "Add to calendar" }),
    ).toHaveAttribute("href", "/calendar.ics");
    await expect(page.locator("#rsvp noscript p")).toBeVisible();
    await expect(page.locator("#rsvp form")).toBeHidden();
  });
});
