# The Night Crossing

A mobile wedding invitation set on Lake Pichola. A tiny thread of gold leads from the names in the sky to a series of arched illustrations. Guests can open the story, skip to the celebrations, jump between chapters, add all events to a calendar, get directions, view the album and prepare a reply.

![The illustrated sample invitation](docs/evidence/arrival-1440.jpg)

[Phone view](docs/evidence/arrival-390.jpg) · [Recorded journey](docs/evidence/journey.webm) · [Quality report](docs/quality-audit.md)

This edition features **fictional samples**. The paintings and original instrumental are included. No real couple or event booking is represented. **The default RSVP prepares an unsent message.** Guests copy or share it themselves. A configured receiver can acknowledge submissions.

## Run locally

Use Node 24 with npm. From the repository root run

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production run, stop the development server, then use

```sh
npm run build
npm start
```

No service keys or database are necessary. Use the top-right waveform button to play or pause music. Use the menu for chapter navigation and the motion setting. Direct links include `/#events`, `/#invitation` and `/#rsvp`.

## Verify

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install --with-deps chromium webkit firefox
npm test
```

Playwright starts the built app on port 3200. Set TEST_URL to test a running production server. The Firefox audio check needs a working sound sink, including on headless Linux. The tests use keyboard, pointer and browser API simulation. CI also builds with NEXT_PUBLIC_RSVP_ENDPOINT=/test-rsvp for a local, intercepted response test. That path is a test fixture, not a bundled server.

Run `npm run capture` against a production server on port 3000. It updates docs/evidence. Use CAPTURE_DIR to write elsewhere. Capture the sample only. See [the audit](docs/quality-audit.md) for measurement conditions and limits.

## Personalize and host

Edit [the sample configuration](src/config/wedding.ts) and read [content customization](docs/content-customization.md) for language, dates, photographs, music, sharing and the optional JSON service. Keep personal data and secrets out of version control.

For an authorized Vercel release, import the private repository as Next.js, select Node 24, keep the default build and output settings, and set NEXT_PUBLIC_INVITATION_URL to the canonical HTTPS origin. Add NEXT_PUBLIC_RSVP_ENDPOINT only for an actual receiver. Rebuild after changing public values. On a protected preview verify maps, local event times and calendar import, an actual controlled RSVP, the sharing image and device-specific touch and audio behavior. Confirm host approval and intended guest access before distributing a link. A protected preview can prevent messaging services from fetching metadata.

## Private GitHub handoff

The source is a local Git repository on main. If working from the supplied bundle, restore history first. The source ZIP has no Git metadata.

```sh
git clone cinematic-wedding-invitation.bundle cinematic-wedding-invitation
cd cinematic-wedding-invitation
git remote remove origin
```

From the local repository with no remote, sign into GitHub CLI on a computer where you can create private repositories. Check the displayed account before creating the repository.

```sh
gh auth login --hostname github.com --web
gh api user --jq .login
gh repo create cinematic-wedding-invitation --private --source=. --remote=origin --push
gh repo view --json url,visibility
```

## Studio notes

[Design](DESIGN.md) · [Research](docs/research.md) · [Creative selection](docs/creative-direction.md) · [Motion](docs/motion-system.md) · [Architecture](docs/architecture.md) · [Skills](docs/skills-registry.md) · [Checklist](docs/checklist.md)

All supplied scene artwork was created with OpenAI image generation for this project and exported to WebP and JPEG. The score is a 44-second original synthesized instrumental with plucked notes and sustained tones, without third-party samples. The locally hosted Cormorant Garamond, Jost, Pinyon Script, Noto Serif Devanagari and Noto Serif Gujarati subsets came from Fontsource. Their respective license files are in [public/fonts](public/fonts). GSAP is subject to its [standard license](https://gsap.com/standard-license/). No external skill runners, tracking scripts or runtime font services are required.
