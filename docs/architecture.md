# Phoenix application

Next.js App Router, React, strict TypeScript, local CSS, Zod and a single requestAnimationFrame transport. The production build pre-renders /, /details and /calendar.ics. There is no guest database in this project.

- src/config/wedding.ts is public sample content. The two editions share this file byte for byte. The film uses the story order, the instant, city, names, music and event links. The guest book uses the same source for all itinerary data.
- src/components/Flight.tsx owns the interactive stage and accessible controls. Paper.tsx contains separate art layers. Music.tsx handles consent, failures and hidden-tab pauses.
- src/motion/useFlight.ts owns the state machine, capability tiers, pointer capture, preference changes, old hashes and cleanup. paint.ts maps a continuous position to the world. An index on the browser history entry carries a resting pose for back navigation when retained. No guest content is stored.
- src/app/details/page.tsx builds all event entries with stable IDs. The clock, tools, gallery and Response progressively enhance it. It loads independently from the initial flight. Links disable route prefetching so a guest can choose when to download it.
- src/lib/calendar.ts builds the multi-event ICS. Calendar, maps, readable schedule, letter, memories and gallery file links remain ordinary HTML. Without JS guests get reply instructions. Zod and the optional receiving service handle the interactive form. See [customization](content-customization.md).
- Playwright in tests covers both routes. The social, capture and performance scripts write sample evidence. Never run a capture using guest records. CI includes a separate intercepted configuration for server acknowledgement.

## Rendering choices

A pointer can stop on a fraction of a second and move backwards. A short numeric evaluator gives both direct manipulation and deterministic reduced poses without a second playhead. Removed the old GSAP trigger network. Three/Fiber, Theatre, Rive, Lottie, Lenis, custom fragment shaders and video were evaluated in [the revision registry](v2-skills.md). The camera never needs the back of the paper. A bounded set of clipped images and vectors supplies the depth cues without model or video decoding, shader compilation, GPU targets or a global scroll owner. There is no WebGL context to recover.

For maintenance start with [the review checklist](../.agents/skills/invitation-review/SKILL.md). The V1 route, files and recordings are preserved at baseline/v1.
