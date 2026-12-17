# Personalize a copy

Start in [wedding.ts](../src/config/wedding.ts). The names Anaya and Kabir, monogram, families, story, travel arrangements, date, deadline and ceremonies are samples. Real places illustrate map integration. There is no booking or affiliation. All paintings, including the figures, are artistic placeholders. No guest list or couple photographs are included.

## Content and date

1. Replace `bride`, `groom`, the two monogram glyphs, `families`, `message` and `city`. The flight, family letter and finale render whole names. Long names trigger a smaller title size. Inspect the two longest names at 320px and 200% zoom. Use the short names the hosts want on the cover.
2. Set the ceremony start in `vows`, including the local UTC offset. Use the same value for `date` and that event's `start`. The date on the flight comes from the configured instant. Every event prints its own local time in the guest book. Use an IANA zone such as Asia/Kolkata for `timeZone`. The countdown uses an instant, the programme uses local time and the calendar file contains UTC instants. For regions with daylight saving time verify each date's offset separately.
3. Keep at least one event. Duplicate or remove entries, select art, change colors and use unique stable IDs. The default itinerary starts with Mehendi. Add Haldi only if the hosts want it. The following event shape illustrates the fields. Replace the placeholder link and venue together.

```ts
{
  id: "haldi",
  title: "Haldi",
  start: "2028-02-18T09:00:00+05:30",
  end: "2028-02-18T10:30:00+05:30",
  venue: {
    name: "Family courtyard",
    address: "Udaipur, Rajasthan",
    mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Udaipur"
  },
  dress: "Marigold yellow",
  description: "",
  art: painting("lotus", "Oil lamps and lotuses on the lake"),
  color: "#663917"
}
```

4. Keep start and end on the same local day for the current display. Check contrast against ivory and gold before changing a background. An empty dress string suppresses the dress line. Check each maps destination with the hosts, including boat departures or accessible transport for any island location.
5. Set `rsvp.deadline` to the words guests should see and set `maxGuests` to a positive integer including the respondent. Replace the separate social fields `share.title`, `description` and `image`. Set the final absolute URL via `NEXT_PUBLIC_INVITATION_URL` at build time. Without it the share action uses the current origin root, and the development social image base defaults to localhost. Never send a private Cloud preview to guests.

## Stories, photographs and languages

Use the `story` array for the sequence of short passages and the `gallery` array for images. Supply unique, root-relative image URLs and individual alt text. For instance, a licensed photograph can use `{src: "/images/by-the-lake.webp", alt: "A walk by the lake at dawn"}`. Place the optimized file under public/images. Keep important details inside the central square. The album viewer preserves the full picture. An empty gallery array hides the chapter. The tests assume the sample album contains at least two images and music is enabled.

See [the flight asset guide](creative-direction.md) before changing the paper art. The first three memories have custom cues based on rain, walking and returning to the window. For a different narrative adjust the action labels in Flight.tsx. Up to four events receive individual lights. Longer programmes link directly to the complete list. Use a 1200 × 630 share image. Rename replaced files so caches see updates.

Set `language` to en, gu or hi. This sets document language, main chapter headings, introductory actions, dress and directions labels, dates and number formatting. Supply the actual names, memories, ceremony names and prose in that language. For example, use “અનાયા” and “કબીર” or “अनाया” and “कबीर”. Locally hosted fonts cover Gujarati and Devanagari. Do not apply letter splitting. Several flight prompts, guest-book navigation, utility messages, RSVP, calendar descriptions and sharing controls include English strings. Translate those in the corresponding components for a fully localized edition. No automated translation or live language switch is implied.

Set `music` to the path of an approved audio track or an empty string to remove the player. Motion follows the device by default. Set `motion` to reduced for a quiet initial view. Legacy theme colors live beside the date. Phoenix overrides the art palette in flight.css and details.css. The variable names and additional display tokens are in [base.css](../src/styles/base.css).

## RSVP service contract

Leave `NEXT_PUBLIC_RSVP_ENDPOINT` unset to prepare an editable message. Guests must send it themselves. The page never claims delivery. No address book lookup or storage is required. For direct delivery configure a same-origin path or a trusted HTTPS endpoint that permits the invitation origin. Public variables can be read by everyone who can open the page. Keep secrets in the receiving service.

The browser sends a JSON POST. A decline has zero guests. A sample attendance response follows.

```json
{
  "name": "Sample guest",
  "attendance": "yes",
  "guests": 2,
  "note": "Vegetarian meals, please."
}
```

Validate again on the server. Accept only yes or no, require a name of 1 to 80 characters, limit notes to 500 characters and apply the guest cap. Confirm only after recording the response. Return 204 or a successful JSON response containing `{"ok":true}`. Redirects, network failures, unconfirmed bodies and a 15-second timeout leave the draft available. The receiver should handle retries without double-counting. Verify receipt using a test record before sending invitations.

Keep real private content in an access-controlled project outside the sample repository. Files in public, generated HTML and public environment values are accessible to anyone who can load a deployment. Exclude personal photographs, guest details, credentials, private messages and real response screenshots from Git. The captures in this project use the fictional sample only.
