# Project Phoenix

## V3.1 · Living Cinema

Keep the Phase A.1 prototype on `feat/phoenix-v3.1-living-cinema` at `/v3-lab`. The 23-second experiment supersedes the Phase A duration only for this lab. Phase A is recoverable at `phoenix-v3-phase-a`. Read [the treatment](docs/a1/treatment.md), [renderer and asset contracts](docs/a1/architecture.md) and [screening evidence](docs/a1/verification.md). Preserve the reversible drop, the hidden cut under the silk, the immediate exit and V2. Check `node tests/rain-capture.mjs seam` on production before recapturing. Stop for creative review. Phase B and public deployment require explicit approval.

## V3.0 · Creative Singularity

Follow the [V3 master specification](docs/PHOENIX_V3_MASTER.md) in full. Its “Begin now” directive takes effect only when the user explicitly activates **Pursue Goal** for V3. Until then, keep V3 on hold.

After activation, preserve V1 and V2 and work on `feat/phoenix-v3-creative-singularity`. Follow §§3–17 for the audit, research, three concepts, at least six individual portrait keyframes, storyboard and browser validation. Build only the 10–15 second interactive prototype at `/v3-lab` with access to V2’s wedding details. Deliver all Phase A evidence in §18, stop and request creative approval. Begin Phase B only after explicit user approval of the direction.

## V2 · A crease between us

Build a single interactive flight with a separate guest book. The guest must be able to find the ceremony, get directions and respond even if they skip every scene. Keep both cranes in view, pivot at their beaks, and give each new beat a physical cause. Judge stills and motion on a phone first. Read DESIGN.md and docs/creative-direction.md for art changes.

- Keep all sample details in src/config/wedding.ts. Read docs/content-customization.md before replacing content. No private wedding data, tokens, guest records or actual guest screenshots in Git.
- Use strict TypeScript, App Router server markup and small client components. See docs/architecture.md. Keep CSS in src/styles and animation orchestration in src/motion. Keep native scroll and meaningful URLs. Use Prettier.
- See docs/motion-system.md for timing. Animate whole words, never split Indic clusters. Give useFlight sole ownership of travel. Keep frame writes in paint.ts. Cancel frames, disconnect observers and remove listeners. Preserve static text, interruption, OS and in-page reduced motion and explicit audio consent.
- Target WCAG 2.2 AA, 44px controls, visible focus and labeled dialogs. Give gestures a button equivalent. Keep all events readable without JS. Never confirm an unacknowledged reply.
- Budgets in KiB transferred: initial JS including motion 165, critical Latin fonts 60, opening art 215 phone or 400 wide, memory paintings 150 each. Aim for LCP ≤2.5s, INP ≤200ms, CLS ≤0.1, mobile Lighthouse performance ≥90 and accessibility ≥95.
- Run npm run lint, npm run typecheck, npm run build and npm test. Use npm run capture against a local production server for visual changes. Check direct links, 320px through 1920px, reduced motion, no JS and interaction failures. See docs/quality-audit.md.
- Done means the build, applicable checks and review pass, the diff is scoped and docs describe changes and remaining limits. Consult docs/v2-skills.md for the relevant phase. Run node tests/performance.mjs on a quiet production server.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
