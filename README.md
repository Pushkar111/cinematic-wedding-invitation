# The Last Raindrop · Phoenix V3.1

Phase A.1 is a 23-second creative experiment. Start the app as described below, then [open the lab](http://localhost:3000/v3-lab). Hold the drop, pull down and release. A tap or Enter also starts the film. Use the pause control or open Wedding details at any time. Replay returns to the rain. With reduced motion, the opening leads directly to the final still.

[Direction and alternatives](docs/a1/treatment.md) · [Camera and assets](docs/a1/architecture.md) · [Screening report](docs/a1/verification.md) · [Original Phase A](docs/v3/verification.md)

The root route still contains V2. The guest book lives at `/details`. The earlier lab is tagged `phoenix-v3-phase-a`. This branch stops at A.1 review.

## A crease between us · Phoenix V2

Drag either crane towards the other, or use **Bring them together**. When the beaks touch, a paper flower opens onto the lake. Follow the two birds from a rain-washed window to the evening lights. Pick a lantern for an event, or touch the seal to reply. **Wedding details** goes directly to the guest book at any time.

![The two paper cranes on the lake](docs/phoenix/arrival-1440.jpg)

[Phone](docs/phoenix/arrival-390.jpg) · [Flight and guest book recording](docs/phoenix/journey.webm) · [Before and after](docs/phoenix/comparison.jpg) · [Compare the films](docs/phoenix/comparison.mp4) · [Audit](docs/quality-audit.md)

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

No service keys or database are necessary. Use the top-right waveform button to play or pause music. The lower right control reduces motion. Direct links include `/details#events`, `/details#wedding`, `/details#gallery` and `/details#rsvp`.

## Verify

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install --with-deps chromium webkit firefox
npm test
```

Playwright starts the built app on port 3200. Set TEST_URL to test a running production server. The Firefox audio check needs a working sound sink, including on headless Linux. The tests use keyboard, pointer and browser API simulation. CI also builds with NEXT_PUBLIC_RSVP_ENDPOINT=/test-rsvp for a local, intercepted response test. That path is a test fixture, not a bundled server.

Run `npm run capture` against a production server on port 3000. It updates docs/phoenix. Run `node tests/performance.mjs` separately without capture. Use CAPTURE_DIR to write elsewhere. Capture the sample only. See [the audit](docs/quality-audit.md) for measurement conditions and limits.

## Personalize and host

Edit [the sample configuration](src/config/wedding.ts) and read [content customization](docs/content-customization.md) for language, dates, photographs, music, sharing and the optional JSON service. Keep personal data and secrets out of version control.

For an authorized Vercel release, import the private repository as Next.js, select Node 24, keep the default build and output settings, and set NEXT_PUBLIC_INVITATION_URL to the canonical HTTPS origin. Add NEXT_PUBLIC_RSVP_ENDPOINT only for an actual receiver. Rebuild after changing public values. On a protected preview verify maps, local event times and calendar import, an actual controlled RSVP, the sharing image and device-specific touch and audio behavior. Confirm host approval and intended guest access before distributing a link. A protected preview can prevent messaging services from fetching metadata.

## History and review

V1 is preserved on baseline/v1 at 2010cb45 and v1.0.0. Work continues on feat/project-phoenix-v2. To restore the supplied bundle with history use `git clone --branch feat/project-phoenix-v2 phoenix-v2.bundle cinematic-wedding-invitation`. The ZIP contains a checkout without .git.

[Design](DESIGN.md) · [Research](docs/v2-creative-research.md) · [Concepts](docs/v2-concepts.md) · [Storyboard](docs/v2-storyboard.md) · [Paper assets](docs/creative-direction.md) · [Motion](docs/motion-system.md) · [Architecture](docs/architecture.md) · [Skills](docs/v2-skills.md) · [Checklist](docs/checklist.md)

All supplied scene artwork was created with OpenAI image generation for this project and exported to WebP and JPEG. The score is a 44-second original synthesized instrumental with plucked notes and sustained tones, without third-party samples. The locally hosted Cormorant Garamond, Jost, Pinyon Script, Noto Serif Devanagari and Noto Serif Gujarati subsets came from Fontsource. Their respective license files are in [public/fonts](public/fonts). No external skill runners, tracking scripts or runtime font services are required.
