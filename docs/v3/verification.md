# Phase A screening report

The release candidate is a single experiment at `/v3-lab`. V1 remains at `v1.0.0`, V2 at `v2.0.0` and the V2 paths remain available. Only the experimental branch contains the lab. All illustrated people and event data are samples. The full invitation is outside this approval gate.

## What to try

1. Touch the drop and hold it. Move down slowly, then lift the finger back toward the starting point while maintaining contact. The lens passes over the shore and returns. Release. A short tap or keyboard activation also works.
2. Watch the hands through the change of scale. The lamp bowls pass first, the tree follows and the invitation settles under the lanterns. Choose Replay to return to the opening.
3. Open Wedding details at any point. The V2 guest layer is still responsible for events, directions, calendar, sharing and replies. No reply endpoint is configured. Music requires explicit activation.

## Comparison

| Beat       | Art study              | Browser               | Finding                                                                                     |
| ---------- | ---------------------- | --------------------- | ------------------------------------------------------------------------------------------- |
| Suspension | [K1](keyframes/k1.jpg) | [1](stills/390-1.jpg) | Same central framing and upper credit. The live top bar adds a pause button.                |
| Contact    | [K2](keyframes/k2.jpg) | [2](stills/390-2.jpg) | The secondary beads and amber rim remain. A short pull cue explains the new gesture.        |
| Crossing   | [K3](keyframes/k3.jpg) | [3](stills/390-3.jpg) | The figures remain joined above the cool optical seam. Its height depends on the pull.      |
| Discovery  | [K4](keyframes/k4.jpg) | [4](stills/390-4.jpg) | Same spirit of an aisle of light. The running shot carries two lines from the first memory. |
| Approach   | [K5](keyframes/k5.jpg) | [5](stills/390-5.jpg) | Near lamps spread and leave first. The camera passes under the tree.                        |
| Invitation | [K6](keyframes/k6.jpg) | [6](stills/390-6.jpg) | Lantern, figures and date register. Replay has dedicated space.                             |

The [review](review.md) records problems across iterations. The production captures are Chromium screenshots with emulated input, sampled at fixed narrative times, including 320 × 568, 390 × 844, 844 × 390, 1440 × 900 and a forced 1280 × 768 Canvas fallback. The phone-sized WebM recording used wall time and automatic quality. The 780 × 1688 MP4 uses real browser frames on a controlled clock to examine fine detail. Neither recording substantiates a frame rate.

## Engineering checks

- Production build, lint and TypeScript passed. The server returned HTTP 200 on the environment network interface for the lab, the original root and details.
- Playwright ran 84 cases across Chromium, Firefox and WebKit. **77 passed, 7 skipped, 0 failed.** The three delivery cases require a configured RSVP build. The V2 full-flight axe suite and V3 simulated context loss are Chromium-specific, each skipped on the other two engines. V3 reduced-motion checks ran axe on opening and arrival in all three engines using the WCAG 2 A/AA, 2.1 AA and 2.2 AA tags. No violations were reported for those rules. This is a partial audit.
- The test suite covers direct details, replay, scrubbing and return, pausing, changing motion preference, keyboard, touch without GL, image failure and JavaScript disabled. A Chromium lens-loss test verified that the same crossing continues with a readable memory and usable details. The first touch check started before the image decode had exposed the button. The first no-script locator could not find text inside the fallback. The corrected checks wait for the button and use the direct link respectively.
- Firmware, mobile browser toolbars, external messaging apps, assistive technologies, user studies and physical phones remain outside this lab. Verify those before any guest release. Deployment and Phase B require separate approval.

## What was measured

A 390 × 844 Chromium 160 viewport at device scale 1, with touch emulation on Linux, software graphics and two available CPU cores. Production server on the same host. Browser Performance and Tracing domains ran without recording. The later text contrast fix changes the caption's stacking order. The results below are from the optical-budget pass immediately before that fix.

| Observation                         | Earlier run | Adaptive optical budget |
| ----------------------------------- | ----------: | ----------------------: |
| Mean animation callbacks per second |        27.4 |                    46.9 |
| Median interval                     |     33.3 ms |                 16.7 ms |
| 95th percentile interval            |     66.7 ms |                 49.9 ms |
| Intervals longer than 50 ms         |          36 |                      10 |
| Largest observed event duration     |      168 ms |                  136 ms |
| Layout shift score                  |           0 |                       0 |

[Early observation](critique/early-performance.json) · [Adaptive observation](performance.json). Workload and host contention can vary. Both crossed from full to balanced. The adaptive renderer limits the lens area further than the foreground. Frame callbacks are a proxy for pacing. A sustained 60 fps was not established.

- 566 samples over 12.05 s. JS execution was approximately 122 ms. The renderer main task counter advanced by 12.03 s, including work and waits in the software graphics pipeline. 583 raster tasks totaled 73 ms. The trace recorded 12 long tasks with a maximum of 150 ms including startup. No isolated hardware GPU time, system-wide utilization percentage or reliable VRAM metric was available.
- JS heap readings at contact and arrival were 3.99 and 4.95 MB. These are point samples without forced collection. They exclude native buffers. Four decoded RGBA source plates alone would occupy about 16.3 MiB at full size.
- Resource Timing reported 147,864 JS bytes, 55,940 font bytes and 559,290 WebP bytes. The two opening textures together use 164,566 bytes. The scene also decodes the island and lamp before showing the touch control. The immediate details route is independent. The cold local paint observation of 100 ms is not a mobile network benchmark. Event timings are individual observations. No field INP, physical-device FPS or Lighthouse certification is claimed.
