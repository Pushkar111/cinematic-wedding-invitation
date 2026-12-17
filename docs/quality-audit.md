# Phoenix review

Application and test revision 677cff4. Same sample configuration as the launch edition at 2010cb45. All captures use simulated guest actions with no external submissions.

[Side-by-side recording](phoenix/comparison.mp4) · [Mobile comparison](phoenix/comparison.jpg) · [Desktop comparison](phoenix/desktop-comparison.jpg) · [Original journey](evidence/journey.webm) · [New journey](phoenix/journey.webm) · [First edition audit](v1-audit.md)

## What changed for a guest

| Moment      | V1                                | V2                                                                                                                                             |
| ----------- | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Opening     | Night boat, click to leave        | Two independent folded cranes on a shared dial                                                                                                 |
| First touch | Scrolls to an arch                | The second crane answers the first. The contact point becomes the opening through which both appear to travel.                                 |
| Story       | Three vertically repeated layouts | A single aperture, changing light, a sunset that recedes into the original café window and then the proposal                                   |
| Schedule    | Switch four tabs one at a time    | See four local times on one lantern trail, then open the corresponding map and address. The full schedule is always available from the corner. |
| Finale      | Swan roundel after a form         | The reunited pair carries a sealed letter. The seal and RSVP both open the response.                                                           |

The main recording follows a real emulated touch drag, the five stops, RSVP, gallery, schedule and invitation tools at 390 × 844. The standalone side-by-side MP4 runs at actual speed. V1 holds on its last frame when the shorter journey ends. The still sheet aligns corresponding moments independent of time. The sample countdown naturally changes between runs.

## Review and revision

Six independent agent reviews used rendered browser frames. [Draft observations](v2-reviews.md) refer to successive drafts. No guest study or external awards jury was involved.

1. **Gesture and composition.** The contact prototype missed at the tips. The first production version met correctly but when both scaled down, the jade bird left the phone screen. The graphics and phone reviewers isolated the mismatch. Moved both transform origins to measured beak coordinates, redrew the thread loops, and replaced a flat vector heart envelope with a separately cut gilded envelope. Retested 320 and 390. See [first contact](phoenix/contact.jpg) and [finale](phoenix/finale.jpg).
2. **Narrative and reply.** The creative and motion reviews found successive edge-on flips exposed an empty disc. The walk now rises through the previous image and the first window returns before the hands. Rain eases off, daylight changes with the memory, names hold until contact and the letter itself links to the reply. Replay moves below RSVP. See [walk](phoenix/transition-2.jpg) and [return](phoenix/transition-3.jpg).
3. **Clarity and cost.** The accessibility review exposed short-landscape interference, focus order, system-motion ambiguity and clipping under enlarged text. Added a linear large-type layout, programmatic heading focus at the map and letter, a persistent accessible title, explicit system state and the short-screen two-column view. Deferred hidden imagery until interaction. The first extra geometry test caught the tablet and desktop birds reaching the time bounds even after the phone fix. Constrained their size by height as well as width. All three engines passed the rerun.

## Verified on this machine

- npm run lint, npm run typecheck and npm run build passed. The build generated static pages for the film, guest book and calendar. GitHub CI configuration is included. No remote CI run is claimed.
- Default production server, Chromium, WebKit and Firefox. **61 passed, 5 skipped, 0 failed**. Three skips require the optional endpoint and two avoid running the same axe analysis more than once. A second configured build with NEXT_PUBLIC_RSVP_ENDPOINT=/test-rsvp ran the response suite across the same engines. **6 passed, 3 skipped**. The three skips are draft-only cases tested on the default build. Intercepted 503, unacknowledged and confirmed POST responses. No real server or guest contact.
- Exercised tentative and committed pulls, keyboard travel, replay, system change during motion, older hashes, image failure, blocked audio and retry, native and fallback sharing, calendar instants, ordered event links, gallery focus and drag, response recovery, 200% root text and the script-free route. Captured openings at [320](phoenix/arrival-320.jpg), [375](phoenix/arrival-375.jpg), [390](phoenix/arrival-390.jpg), [430](phoenix/arrival-430.jpg), [768](phoenix/arrival-768.jpg), [1440](phoenix/arrival-1440.jpg) and [1920](phoenix/arrival-1920.jpg). Also exercised short landscape at 844 × 390.
- Axe reported zero violations under the selected WCAG A and AA rules for each of six poses, /details and its two dialogs. Review images manually for contrast over textured backgrounds. Automated checks cannot certify WCAG compliance.
- [Lighthouse 13.8 mobile summary](phoenix/lighthouse.json). One simulated mobile navigation to / on loopback, simulated 4× CPU slowdown. Performance 100 and accessibility 100. LCP 1.36 s, FCP 0.91 s, CLS 0, TBT 68 ms. The recorded interaction durations of 16–64 ms are samples and do not establish field INP.
- [Unrecorded run](phoenix/frames.json). Initial encoded payload excluding HTML was 346 KiB, including 151 KiB scripts, 134 KiB images, 55 KiB fonts. The five transition averages were 56.5, 55.6, 57.8, 59.5 and 58.4 frame callbacks per second. The last used tier C. [Recorded run](phoenix/journey.json) averaged 57.3 callbacks/s in transitions, median 16.7 ms. These are animation callback intervals, not proof that every frame was presented. The shared machine slowed substantially with multiple competing review browsers. Reproduce frame tests separately.

## Internal judgement and limits

Using the original rubric, our provisional assessment is **90/100**. The paired action makes the opening legible and recognizable (originality 14/15). The return through the cups helps the second half earn its place, though a repeating circular window remains (motion 18/20, story 9/10). Paper and typography cohere better than the original placeholders for the couple (craft 13/15). Touch and keyboard both work, with fewer layers on short landscape (mobile 13/15). The local timings and checks are strong, with real hardware and assistive technology still untested (performance 9/10, accessibility 9/10). Clear runtime and guest boundaries support iteration (architecture 5/5). This falls below the aspirational 95. A real couple's material, guest feedback and physical-device checks would matter more than another decorative pass.

WebKit on Linux is not a physical iPhone. No physical Android, WhatsApp browser, VoiceOver, TalkBack, field INP, measured peak GPU memory, actual calendar import or third-party delivery is certified. Audio is opt-in and silent in the recordings. The finished film uses cutouts and transformations with illustrated memories, without 3D simulation. The timetables and gallery are sample material. Some utility prompts are English. For a multilingual edition, proof the real copy on the intended handsets.
