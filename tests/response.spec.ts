import { expect, test } from "@playwright/test";
import { wedding } from "../src/config/wedding";

test.use({ reducedMotion: "reduce" });

const { endpoint, maxGuests } = wedding.rsvp;
const guest = "માયા";
const message = "आप दोनों को बधाई!";

test("the first invalid RSVP field receives focus and explains the problem", async ({
  page,
}) => {
  await page.goto("/details#rsvp");
  const form = page.locator("#rsvp");
  const submit = form.getByRole("button", { name: /Prepare reply|Send RSVP/ });
  await submit.click();
  const attending = form.getByRole("radio", { name: "Joyfully attending" });
  const name = form.getByRole("textbox", { name: /Your name/ });
  await expect(attending).toBeFocused();
  await expect(attending).toHaveAccessibleDescription(/choose a response/i);
  await attending.check();
  await name.fill("   ");
  await submit.click();
  await expect(name).toBeFocused();
  await expect(name).toHaveAccessibleDescription(/enter your name/i);
  await expect(form.getByRole("heading", { level: 3 })).toHaveCount(0);
});

test("private draft survives an edit, switches from attending to declining and never submits", async ({
  page,
}) => {
  test.skip(
    Boolean(endpoint),
    "Requires the default invitation without a delivery URL",
  );
  const posts: string[] = [];
  await page.route("**/*", async (route) => {
    if (route.request().method() !== "POST") return route.continue();
    posts.push(route.request().url());
    await route.abort();
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: undefined });
  });
  await page.goto("/details#rsvp");
  const section = page.locator("#rsvp");
  const name = section.getByRole("textbox", { name: /Your name/ });
  const note = section.getByRole("textbox", { name: /note for the couple/i });
  const size = section.getByRole("combobox", { name: /Party size/ });
  const submit = section.getByRole("button", { name: "Prepare reply" });
  const draft = section.getByRole("textbox", { name: "Prepared reply" });
  const yes = section.getByRole("radio", { name: "Joyfully attending" });
  await yes.check();
  if (maxGuests > 1) await size.selectOption("2");
  await name.fill(guest);
  await note.fill(message);
  await submit.click();
  await expect(
    section.getByRole("heading", { name: "Your reply is ready" }),
  ).toBeFocused();
  await expect(section.getByText(/hasn’t been sent/)).toBeVisible();
  await expect(draft).toHaveValue(maxGuests > 1 ? /2 of us/ : /on my own/);
  expect(await draft.inputValue()).toContain(guest);
  expect(await draft.inputValue()).toContain(message);
  await section.getByRole("button", { name: "Copy reply" }).click();
  await expect(section.getByRole("status")).toContainText(
    "copy the selected text",
  );
  await expect(draft).toBeFocused();
  await section.getByRole("button", { name: "Edit reply" }).click();
  await expect(yes).toBeFocused();
  await expect(name).toHaveValue(guest);
  await expect(note).toHaveValue(message);
  if (maxGuests > 1) await expect(size).toHaveValue("2");
  await section.getByRole("radio", { name: "Unable to attend" }).check();
  await expect(size).toHaveCount(0);
  await submit.click();
  await expect(draft).toHaveValue(/won’t be able to attend/);
  expect(await draft.inputValue()).not.toContain("2 of us");
  expect(posts).toEqual([]);
});

// Set NEXT_PUBLIC_RSVP_ENDPOINT=/test-rsvp during both build and test.
test("delivery needs confirmation and failed attempts preserve the draft", async ({
  page,
}) => {
  test.skip(!endpoint, "Requires a build with RSVP delivery configured");
  const sent: unknown[] = [];
  await page.route("**/*", async (route) => {
    const request = route.request();
    if (request.method() !== "POST") return route.continue();
    sent.push(request.postDataJSON());
    // No responses are forwarded to a real backend.
    if (sent.length === 1) return route.fulfill({ status: 503 });
    return route.fulfill({ json: { ok: sent.length > 2 } });
  });
  await page.goto("/details#rsvp");
  const section = page.locator("#rsvp");
  const name = section.getByRole("textbox", { name: /Your name/ });
  const note = section.getByRole("textbox", { name: /note for the couple/i });
  const submit = section.getByRole("button", { name: "Send RSVP" });
  const confirmation = section.getByText(/Your RSVP has been received/);
  await section.getByRole("radio", { name: "Unable to attend" }).check();
  await name.fill(guest);
  await note.fill(message);
  for (const count of [1, 2]) {
    await submit.click();
    await expect.poll(() => sent.length).toBe(count);
    await expect(section.getByRole("status")).toContainText(
      "couldn’t confirm delivery",
    );
    await expect(confirmation).toHaveCount(0);
    await expect(name).toHaveValue(guest);
    await expect(note).toHaveValue(message);
  }
  await submit.click();
  await expect(confirmation).toBeVisible();
  await expect(submit).toBeHidden();
  expect(sent).toHaveLength(3);
  for (const reply of sent)
    expect(reply).toEqual({
      name: guest,
      attendance: "no",
      guests: 0,
      note: message,
    });
});
