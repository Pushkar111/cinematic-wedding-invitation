# Living Cinema · A.1 screening

**Decision requested** — Does the journey from the last raindrop to a guest's place at the table earn a longer film? The prototype is paused for creative review. No Phase B scenes were built and there was no public deployment.

Run the production server with `npm ci`, `npm run build` and `npm start` on Node 24. Open http://localhost:3000/v3-lab. Hold and pull the bead down, then move back up without releasing. Release to travel. A tap or Enter also works. Try pausing as the fabric moves across the view. The header always links to the working sample details. Sound needs a separate gesture. The films have no audio track.

## What changed

The original controlled and wall-clock recordings were screened at the same 390 × 844 framing. The [old lens](review/ghost.jpg) revealed the last picture early and blended two registrations of the same people. The current lens only contains the lamp and lake. No couple or tree image enters the optical pass. The flame returns to the guest at the end. A direct comparison uses the original 780 × 1688 controlled source and the new one, each downsampled to 390 × 844, timed from the same press, pull and release. The Phase A end frame holds after 14.43 seconds. Neither film is retimed.

| Beat | Portrait study | Controlled film | Observation |
| --- | --- | --- | --- |
| Rain | [1](keyframes/1.jpg) | [1](film/1.jpg) | One flame, its reflection and a dark edge give the raindrop depth. The guest can still reach the invitation immediately. |
| Expansion | [2](keyframes/2.jpg) | [2](film/2.jpg) | Water sweeps past the flame. The camera reaches a second small light before the island enters frame. |
| Lake | [3](keyframes/3.jpg) | [3](film/3.jpg) | More of the tree passes over the viewer. The lights separate according to depth and the camera turns toward the shore. |
| Hands | [4](keyframes/4.jpg) | [4](film/4.jpg) · [5](film/5.jpg) | The figures lean in, the loose edge lifts and the embroidery covers the view. |
| Beyond the veil | [5](keyframes/5.jpg) | [6](film/6.jpg) | The cloth clears toward the right. A single cropped arch and passing lamp reveal a much longer hall. |
| Arrival | [6](keyframes/6.jpg) | [7](film/7.jpg) | The chai leaves space for the closing invitation. The type and replay are live controls or text. |

## Independent screenings and correction

1. [Mobile screening](critique1.md) found a gap at wrist height, visible row steps and a detached hem. Changed the upper body to a shear fixed to the wrist line, extended the lower overlap, carried wind from the shoulder and joined successive projected textile rows using their local slope. Compare [waist](review/first-waist.jpg) with [correction](review/linked.jpg) and [stair steps](review/first-cloth.jpg) with [correction](review/hem.jpg). The reflection now uses an inverted, banked frame with a graded onset.
2. [Second screening](critique2.md) found two stone arches standing on the table in landscape, an abrupt end to the veil and a bright optical crest. Compare the [two portals](review/second-arch.jpg) to [the cropped arch](review/reframed-arch.jpg). Moved the supports outside the table, extended the trailing hem with a width-dependent gust, softened the crest and surface rings and added a light between the wave and the shore. The tray and its contact shadow share the camera tilt.
3. Rechecked the production cut and the [actual live crossing](review/live-veil.jpg). At 14.659 and 14.661 seconds a dedicated [Canvas test](seam.json) inspected RGBA across four viewport sizes. Every sampled pixel after the cut was opaque and red-dominant. The mean absolute channel change was 0.32–0.42 on an 8-bit scale. No pixel's summed RGB difference exceeded 96. This tests the concealed set change only. It cannot establish fabric physics or the convincingness of motion.

## Browser evidence

- Live capture used a real Playwright touch sequence and wall time in headless Chromium with automatic quality. The 390 × 844 WebM was transcoded to H.264, 25 fps, 649 frames, 25.96 seconds. It stayed on the full tier. Capture cadence may repeat or omit displayed frames.
- Controlled film used the same application and captured each frame with a 30 Hz clock, 390 × 844 CSS pixels at DPR 2, 763 frames including the opening hold and replay, 25.43 seconds. The shot itself runs for 23 narrative seconds. The output rate is an encoding choice.
- Twelve stills per viewport cover the drop, hold, crossing, arrival, approach, body movement, hem, concealed cut, arch, settling camera, table and replay. See [320 × 568](stills/320-1.jpg), [390 × 844](stills/390-5.jpg), [844 × 390](stills/844-7.jpg), [1440 × 900](stills/1440-9.jpg) and [1280 × 768 forced Canvas](stills/1280-light-12.jpg). For comparable Phase A desktop frames use docs/v3/stills in the source archive.
- Lint, type checking and the production build passed. Playwright against production returned **77 passed, 7 skipped** across Chromium, WebKit and Firefox. Skips include the three configured-receiver tests, two Chromium-specific simulated GL loss checks on other engines and two Chromium-only V2 axe flows on other engines. The first run exposed a stopped PulseAudio service. Restored the local null sink, then reran the complete suite without modifying the audio test. No real response was submitted.
- The lab suite covers axe on both reduced-motion stills, keyboard focus, replay, interruption, preference change, two directions of pull, touch without GL, GL loss in Chromium, image failure and a no-JS exit. Manual checks included the held prompt, memory text and edge clearance. Results do not certify WCAG compliance or screen-reader behavior.

## Measured behavior

[Performance data](performance.json) came from one separate, unrecorded production trace on a two-CPU cloud allocation using Chromium 160.0.8195.19 with software WebGL allowed, a 390 × 844 emulated touchscreen, DPR 1 and local delivery. It used one touch hold followed by release. No other browser workload ran during the measurement.

| Quantity | Observation |
| --- | --- |
| Animation callbacks | 1,311 over 22.999 s, about 57 per second. Full tier. |
| Frame intervals | 16.7 ms median, 16.8 ms p95, two over 50 ms |
| Largest reported input event | 96 ms. The initial pointerdown was 72 ms. |
| Layout shift excluding recent input | 0 |
| Long tasks including startup | 3, longest 67 ms |
| Script duration / main task time | 5.11 s / 16.35 s. Includes software rendering overhead and waits. |
| JS heap at start and finish | 4.64 MB / 5.97 MB, without forced collection |
| Resource timing | 150,182 bytes JS, 55,940 bytes fonts, 1,628,788 bytes WebP |
| Trace raster tasks | 693, totaling 116 ms across threads |

The [earlier lab report](../v3/verification.md) measured 46.9 callbacks/s on a different workload and loaded 559,290 image bytes. The new image load is about 2.9 times larger. The eleven source images would occupy roughly 32.2 MiB as uncompressed RGBA, before canvas and GPU copies. All currently decode before the touch control appears, exceeding the guest-site opening-art budget. The 60 ms local paint observation does not predict time to first usable interaction over a mobile connection.

Callbacks are a pacing proxy. There is no evidence of sustained 60 displayed fps, field INP, isolated hardware GPU time, peak process memory, VRAM use or physical iPhone and Android performance. The room's guests remain static, the two people have a limited pose range, the cloth joins two projections and some stylization remains in smoke, light and water. Read [architecture](architecture.md) for asset and rendering limits.

## Repeat the checks

With the production server running on port 3000, Chromium, WebKit, Firefox and FFmpeg installed, run each recording separately. Set `RAIN_OUTPUT` for a persistent output directory. The default is test-results/rain.

```sh
npm run lint
npm run typecheck
TEST_URL=http://127.0.0.1:3000 npm test
node tests/rain-capture.mjs metrics
node tests/rain-capture.mjs live
node tests/rain-capture.mjs film
node tests/rain-capture.mjs stills
node tests/rain-capture.mjs seam
ffmpeg -i test-results/rain/live.webm -c:v libx264 -crf 17 -pix_fmt yuv420p -movflags +faststart phoenix-v31-live.mp4
bash tests/rain-compare.sh phoenix-v3.mp4 test-results/rain/phoenix-v31.mp4 phoenix-v31-comparison.mp4
```

The last command expects the Phase A controlled MP4 produced at the baseline tag. The paired review video includes the original frames on the left. The full trace stays outside the review package.
