# Review of The Night Crossing

The reviewed application revision is `3d0e20d`. All checks use fictional sample data. The production page and the downloadable calendar were prerendered. Lint, strict type checking and the production build passed with Node 24.22.3. A runtime dependency audit reported zero known vulnerabilities on this installation. The CI workflow is configured and its YAML was parsed locally. GitHub Actions has not run.

## What was seen

[320 × 568](evidence/arrival-320.jpg) · [375 × 667](evidence/arrival-375.jpg) · [390 × 844](evidence/arrival-390.jpg) · [430 × 932](evidence/arrival-430.jpg) · [768 × 1024](evidence/arrival-768.jpg) · [1440 × 900](evidence/arrival-1440.jpg) · [1920 × 1080](evidence/arrival-1920.jpg)

The [30-second journey](evidence/journey.webm) starts with the opening and scrolls through the closing swans. It includes the four occasion choices and gallery navigation. Chromium recorded a 390 × 844 touch-emulated viewport with the player off. Scripted scroll progress was used to make the capture reproducible. The site itself uses native scrolling.

[Entrance](evidence/entrance.jpg) · [Crossing](evidence/crossing.jpg) · [First memory](evidence/story.jpg) · [Mehendi](evidence/celebrations.jpg) · [Ceremony](evidence/wedding.jpg) · [Letter](evidence/invitation.jpg) · [Album](evidence/gallery.jpg) · [Viewer](evidence/viewer.jpg) · [Reply](evidence/rsvp.jpg) · [Finale](evidence/finale.jpg)

## Iterations

1. An independent design pass found an ambiguous handwritten ampersand, light points crossing letters, and figures stretched across the tablet canvas. The revision uses an italic serif ampersand, confines light to the outer sky, introduces a dedicated square painting and keeps the skip control inside a short landscape viewport.
2. A chapter review found that switching events could wipe an unloaded image. Alternate images now warm near the schedule unless data saving is requested. The wipe begins after image load. The ceremony map, time and venue are repeated in the letter. The album now has its own four images. The first arch uses a drawn SVG line, and a new roundel spacing rule protects the closing illustration.
3. The first production audit found low contrast in partially revealed text and a monogram whose accessible name differed from its initials. Text now retains at least 76% opacity during the name entrance and 80% during story reveals. The monogram link gets its name from the actual letters plus a visually hidden destination. A second pass removed a premature scroll on direct links and gave the finale a full screen. The recording verified the updated frames.
4. When a media request failed, Firefox and WebKit could keep the audio element in a playing state. Explicit error handling and reloading the failed track restored one-tap retry. The browser test checks that playback time advances.

## Functional and accessibility evidence

[Browser results](evidence/browser-results.txt) show **40 passed, 5 skipped, zero failures** on the default production build. Playwright 1.66 exercised Chromium, WebKit and Firefox on Linux. The three endpoint-only tests were inapplicable to the unconfigured build. They passed against an intercepted POST in a separately configured production run. That run exposed the two audio failures fixed above. The other two skips reflect running the axe scan once in Chromium. The default edition sends no form data. No external invitation was sent and no real RSVP server was contacted.

- Calendar tests validate each event's UTC instant, ID uniqueness, UTF-8 lines and directions. The clock crosses the wedding instant without going negative. Copy denial and native share paths were tested with browser API substitutes.
- Motion preference changes, skip, direct entry, every event, keyboard gallery controls, horizontal drag, dialog escape and focus return, blocked audio, mobile overflow and short landscape controls passed. Disabled scripting exposes the facts, all maps, calendar and instructions. RSVP checks cover focus on the first error, party changes, an unsent draft, input preservation and confirmed responses.
- The axe WCAG rules selected in [journey.spec.ts](../tests/journey.spec.ts) reported no violations on the main document, menu, album dialog or sharing sheet with reduced motion. The full-motion Lighthouse accessibility score was 100. The [Hindi](evidence/typography-hi.jpg) and [Gujarati](evidence/typography-gu.jpg) browser typesetting studies substituted the corresponding names, date and cover copy at 320px. Both remained within the viewport. These are layout probes, not full translations. The reply tests also entered both scripts.
- Local Linux WebKit used separately extracted Debian libraries, and Firefox had a local PulseAudio null sink. Playback time and state were checked. Listening on physical speakers, device screen-reader review, real iOS Safari, Android hardware and messaging webviews remain unverified. Automated scores do not establish WCAG conformance.

## Performance

[Raw mobile Lighthouse report](evidence/lighthouse.json) from Lighthouse 13.8.0, production localhost, simulated mobile throttling, 412 × 823 at DPR 1.75. One final run scored **94 performance and 100 accessibility**. Results vary by machine, cache state and connectivity.

|Measurement|Target|Observed|
|---|---|---|
|Largest contentful paint|≤2.5 s|0.92 s. Lighthouse selected “Anaya”, so the number does not measure completion of the full lake painting.|
|Layout shift|≤0.1|0.000|
|Interaction to next paint|≤200 ms|No field data. Recorded event entries for scripted actions ranged from 32 to 56 ms.|
|Frame cadence|Near 60 Hz|805 measured requestAnimationFrame intervals in scripted travel. Mean 60.0 Hz, median and p95 about 16.7 ms.|
|Total blocking time|Investigate above 200 ms|278 ms. The longest simulated task was about 506 ms in a framework chunk.|
|Initial JS plus optional motion|165 + 50 KiB|About 152 + 45 KiB including transfer overhead|
|Critical Latin fonts|60 KiB|About 56 KiB. Including the closing script face, about 94 KiB.|
|Hero image|215 KiB phone, 360 KiB wide|203 KiB tall, 86 KiB small, 247 KiB square, 345 KiB wide|
|Additional media|180 KiB per illustration, 500 KiB opt-in audio|Largest chapter WebP about 156 KiB. MP3 about 432 KiB, absent from the initial trace.|

[Frame and event samples](evidence/journey.json) describe the automated local browser. They cannot certify display throughput or real guest INP. The browser's lazy-load lookahead fetched four additional pictures during the lab run, bringing image transfers to about 715 KiB. Lighthouse flags image sizing, cache duration and unused framework code. Smaller variants of the secondary paintings and profiling hydration on a low-end phone are the best remaining opportunities. Before using real images, rerun the audit with the final asset sizes and host.

Reproduce against a running production server with `npm run capture` and `npx lighthouse@13.8.0 http://localhost:3000 --only-categories=performance,accessibility --output=json --output-path=mobile.json --chrome-flags="--headless"`.

## Internal assessment

This is a studio judgment on the sample, not an award or third-party certification. The internal score is **93/100** against the requested 95. The largest remaining uncertainties involve real guest devices and the personal story.

|Criterion|Points|Rationale|
|---|---:|---|
|Creative originality|14/15|The glint becomes a drawn arch and the boat returns as a pair of swans. The venue and night palette are familiar wedding subjects.|
|Cinematic motion|18/20|Readable choreography, reversible scroll and a deliberate quiet letter. The handoff between programme and letter could carry more of the lake motif.|
|Artistic craftsmanship|15/15|The three separately composed skies, consistent still-life paintings, calligraphic details and matched album give the sample a coherent visual vocabulary.|
|Emotional storytelling|9/10|Chai and the same window return in the proposal. The real couple's voice remains to be supplied.|
|Mobile experience|14/15|The entire workflow works at narrow widths with independent touch targets. In-app browser hardware still needs review.|
|Performance|9/10|The lab targets for LCP, CLS and score were met. Main-thread blocking and field INP remain open.|
|Accessibility|9/10|Three-engine keyboard and no-script checks plus automated audits. A manual assistive-technology pass remains.|
|Code architecture|5/5|One typed content model, separable guest interactions, scoped animation cleanup and executable release checks.|
