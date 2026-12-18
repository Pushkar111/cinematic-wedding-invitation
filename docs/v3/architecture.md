# The Last Raindrop · how the shot works

## Runtime

The V3 experiment lives in `src/app/v3-lab` with its own stylesheet. The server renders the names, date, heading, poster and details link. The client attaches a projection to the main element and reuses Music. The Next layout, V2 flight, original guest pages, music file, configuration, calendar and response path have no V3 dependency. No additional production package, analytics call, permission prompt or secret.

One contact clock in `src/motion/rain/direct.ts` governs the entire shot. A pointer captures the surface. Time fills the lens up to 1.35 seconds while the rain clock slows to zero. A vertical drag adds up to 2.55 reversible seconds. Touch release, Enter or a tap carries that position to 12 seconds. Horizontal input eases into the look direction. Cancellation unwinds. Pause and document hiding suspend the frame loop. The clock discards hidden time. Replay resets the view. The native header always leads out.

A passive viewer can reach details before the first texture is ready. Missing images leave a message and a working exit. Reduced motion goes directly between the two still compositions. Input and font rendering stay native, including the pull cue and date. The story excerpt uses the first two sentences of the fictional first memory. The English control copy, text length and viewpoint are specific to this Phase A study.

## Asset pipeline

Four original ImageGen art plates, converted to sRGB WebP with Sharp. The sample figures are imagined silhouettes. No likenesses, external artwork, supplied personal images or literal event arrangements. The six source-of-truth JPG studies under keyframes stay out of the runtime. They were composed in a separate optical sketch before the route was written. See [the storyboard](storyboard.md).

| Asset under public/v3 | Size in pixels | Encoded bytes | Purpose                                                                       |
| --------------------- | -------------- | ------------: | ----------------------------------------------------------------------------- |
| rain.webp             | 863 × 1822     |        142254 | Macro drop, silver skin, rain, foreground flowers and lake                    |
| sky.webp              | 1300 × 732     |         22312 | Continuation beyond the portrait negative                                     |
| island.webp           | 1672 × 941     |        356318 | Matching tree, lamps, lovers and water projected through the evolving surface |
| diya.webp             | 512 × 341      |         38406 | One isolated brass lamp with alpha for repeated camera-space projection       |

The original drop is framed in view-height units at (0, .465) with horizontal origin at centre. The projection of the joined hands registers near (.516, .702) in the destination plate. Replacement art needs matching landmarks. Texture edge falloff extends the sky, with a separate camera transform for the water. The physical lighting and skin are art-directed approximations. The lake uses a perspective-dependent wave phase and an analytic meniscus. It does not simulate fluids. The couple and tree remain a single scenic plane. Perspective comes from near lights, viewpoint, horizon, changing scale and optical refraction.

## Decision and alternatives

- **WebGL with Canvas 2D.** One full-screen triangle, three clamped texture samplers, no readback, shadow maps, multisampling or intermediate render targets. `optics.ts` bends the incoming image and shades a curved interface. The shot stops calculating the outer lens past 3.75 seconds. `light.ts` projects 30 staggered lamps according to remaining distance, drawing rippled reflections and flame light. Their changing spacing distinguishes forward travel from a digital zoom. The overlays share the same bank, heading and progress. React updates no frame state.
- **Balanced.** Switch when mean frame spacing exceeds 35 ms over the first ten frames of a sample. Limit optical area to 185k pixels and overlays to 365k. The full pass caps at 1.35M pixels and 2× device scale. The last still restores detail. Compact rendering skips the strip reflections. The browser keeps lettering at native resolution.
- **Light.** If a balanced sample exceeds 59 ms over 30 frames, the GL context is lost, the browser signals data saving, or shader setup fails, use `makeLake`. Two cached feathered plates, a curved cool-tinted wave and clipped projection share the camera and lamps. This costs fine refraction. It preserves scrubbing and replay. Saving data reduces rendering work but currently uses the same four images. All active listeners are aborted on unmount. The observer and frame loop are cancelled and allocated GL resources deleted.
- **Still.** No camera or rain animation when motion is reduced. The scene also has a direct HTML escape with scripting disabled.

A baked clip gives predictable images but requires a reliable seek path under the finger and an alternate crop for wide displays. The included film is evidence only. The tested interactive projection keeps the brush of the lens reversible. Full 3D geometry could support arbitrary camera rotation and separate physical lantern shadows but would require a detailed, rigged environment to match the flowering canopy. The approved scope needs one guided shot. Native projection and a single frame owner avoid introducing a second scheduler, an asset loader, additional licenses or a physics engine. See the [source review](skills.md) for the evaluated tools. No claim of benchmarks for unbuilt rendering alternatives.

## Reproduce

Use Node 22.13 or later and the lockfile. From the repository root run `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build` and `npm run start`. Visit `http://localhost:3000/v3-lab`. Deploy only with separate authorization. This experiment requires no public deployment, database or change to V2 route selection.

On a machine with the Playwright browsers and their OS prerequisites, use `TEST_URL=http://localhost:3000 npm test`. For lab-only checks append `-- tests/rain.spec.ts`. With the production server running, invoke `node tests/rain-capture.mjs` with one mode. Run measurements alone. Output defaults to `test-results/rain`, configurable with `RAIN_OUTPUT`.

| Mode      | Evidence                                                                                                       |
| --------- | -------------------------------------------------------------------------------------------------------------- |
| `stills`  | Fixed-clock browser frames at five sizes including deliberately disabled WebGL                                 |
| `film`    | The production DOM and rendered layers sampled on a 30 Hz clock, encoded via local FFmpeg for close inspection |
| `live`    | Playwright's real-time WebM capture with an emulated touch gesture and adaptive rendering                      |
| `metrics` | Chromium timeline trace and JSON summary without recording or mocked time                                      |

Both captures leave music off. Keep traces local because URLs and host data may be present. Do not infer handset performance from either video.
