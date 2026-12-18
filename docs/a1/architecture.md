# The Last Raindrop · Living Cinema

Phase A.1 is an isolated 23-second scene at `/v3-lab`. The existing guest book at `/details` and V2 at `/` have their original routes and sample configuration. For the prior experiment, create a separate worktree with `git worktree add --detach ../raindrop-a phoenix-v3-phase-a`. The tag and branch `baseline/phoenix-v3-phase-a` both point to 501fbfa. A.1 work is on `feat/phoenix-v3.1-living-cinema`. The project remains at the creative review gate.

## Production method

Start with the [treatment](treatment.md), the [source studies](research.md) and the six separate portrait studies in keyframes/. Each 1170 × 2532 study is a still composition assembled in Chromium from the new elements. The studies set the color, light, scale, place and action. The browser renders its own projection and live interface. The stills never play as animation frames.

All new photographic-style elements were created with OpenAI image generation for this experiment. The people and settings are fictional. No vendor footage, wedding photographs or personal data were used. Pick individual elements with compatible light, back views and a low eyeline, separate the foreground on alpha, inspect edges against both dusk and amber, then encode WebP at the sampling sizes below. Keep functional copy in the DOM. Art direction emphasizes dusk haze, warm practical light, dull brass, real folds and muted red.

| Source under public/v31 | Dimensions | Use and replacement contract |
| --- | --- | --- |
| lake.webp | 1550 × 872 | Empty lake with the far bank at 64.6% of height. Both projection systems share the same source. Keep the center free of people. |
| tree.webp | 1460 × 973 | Root, canopy and shore, projected behind the couple. Leave the far right open to the sky. |
| pair.webp | 704 × 1056 | Backlit bodies and joined hands. Match the wrist line around 51.5% height, necks and shoulder before reusing the rig. |
| bougainvillea.webp | 840 × 354 | Isolated branch with its support on the left, mirrored at some depths. |
| lamp.webp | 220 × 330 | Lantern with central suspension. Cord and light are drawn at runtime. |
| organza.webp | 768 × 768 | Embroidered long borders on opposite edges. The same weave is sampled in two different projections. |
| gate.webp | 970 × 970 | Open arch with a transparent interior. Keep the bases off screen. |
| court.webp | 1536 × 1024 | Distant guests, chandelier, walls and long table form the back plane. The people at dinner are part of this image. |
| tea.webp | 800 × 400 | Two kulhads, petals, tray and diya. Steam, contact shadow and fluctuating light are separate. |

Reuse the monsoon sky and diya from public/v3. Replacing any texture with mismatched geometry requires retuning its optical anchor. The film loads the eleven compressed images together so a slow request cannot interrupt a crossing. The poster and details link are available during decoding. This trades additional startup bytes for continuity. A decode failure offers the details link. The experiment has no video or remote font requirement.

## One director

- `direct.ts` coordinates the reversible hold and pull, time, steering, interruption, visibility, resize, reduced motion and cleanup. Only the first 3.9 seconds are directly scrubbable. Release, tap or keyboard input continues the journey. The pull can shorten elapsed playback. The guest can pause and resume, then replay from rest. The final image rests once time reaches 23. Audio stays opt-in and independent.
- `lake.ts` and `optics.ts` draw a refracting meniscus. A single WebGL triangle reads the storm and lake. The curvature and displacement fall away during acceleration. The flame and its reflection remain at one projected position. The opening never samples either the tree or the couple. There is no portrait to superimpose. A Canvas path and clip retain the gesture without GL.
- `stage.ts` projects horizontal offsets with distance, tracks past lights at different depths and banks at the waterline. The forward distance in stage units falls from 23 to about 2.6 along an eased exponential path. Sideways travel and a shift in the view axis let the tree enter from the edge. The camera changes height as it approaches the bank. The far horizon, near lamps, blossoms and couple occlude one another. A smaller inverted view of the current pose is displaced in strips. The wake, bob and reflected flame use a common water contact in `light.ts`.
- `silk.ts` fixes the joined hands and applies small independent upper-body shears, head pivots and hem sway. A sampled textile follows the shoulder. A gust pulls it out of frame. Its reverse angle is drawn as a close ruled surface, interpolating slope between consecutive rows. At 14.66 seconds the textile covers the change of set. The border clears to expose a cropped arch, near pendants and a second, deeper sightline. The table comes into view as the guest's eye drops. The flame returns between the cups.
- The story, credit, buttons, header and final words remain HTML. There are no React updates per frame. The observer, RAF queue, listeners, textures, GL program and vertex buffer have explicit lifetimes. A hidden document stops the visual timeline and resets the last timestamp. Context loss drops the GL pass without starting a new journey.

## Cost and fallbacks

Cap the full pass at 1.35 million pixels and DPR 2. Save-Data or slow callbacks reduce the budgets to 365,000 foreground pixels and 185,000 optical pixels during travel. The director checks the first ten callback intervals for an average over 35 ms. In balanced mode thirty averaging over 59 ms select the Canvas path. Canvas can also be selected directly on context loss or an unavailable GL implementation. The lower quality setting reduces mirror height, number of refraction and textile samples and airborne petals. Reduced motion provides a still beginning and a direct jump to the invitation. The ordinary HTML details link works with scripting disabled.

This is a hybrid optical and 2.5D production. Depth is real between projected elements. The people cannot be viewed from another angle. Body movement is a limited 2D rig, the fabric is authored rather than physically solved, the water is an optical approximation and the architecture has a fixed vanishing point. There is no simulated crowd or cloth collision. A full character model, volumetric reconstruction or generated video would require a different asset pipeline. No new runtime dependency was needed to test the guest's perspective.

## Reviewed guidance

Retained the project review checklist and relevant [Phase A skill reviews](../v3/skills.md) for image generation, critique and browser testing. Reviewed the actual MIT-licensed MengTo/Skills instructions from the project-scoped checkout at 30252786b11773f8249648198b13e3a5cdf2c408.

- [Project depth-mapped layers](https://github.com/MengTo/Skills/blob/30252786b11773f8249648198b13e3a5cdf2c408/agent-skills/3d/project-depth-mapped-layers/SKILL.md) informed the separation of silhouettes and background coverage behind moving objects.
- [Control camera lenses](https://github.com/MengTo/Skills/blob/30252786b11773f8249648198b13e3a5cdf2c408/agent-skills/3d/control-camera-lenses/SKILL.md) informed the distinction between camera travel and field of view.
- [3D harbour water](https://github.com/MengTo/Skills/blob/30252786b11773f8249648198b13e3a5cdf2c408/agent-skills/3d/3d-harbour-water/SKILL.md) informed surface response, reflections and emitter placement.

The example JavaScript was read as source. No third-party helper was executed or installed. The Next.js, React, TypeScript and Playwright dependencies are unchanged. Use the existing lockfile. No credentials or paid integrations are needed.
