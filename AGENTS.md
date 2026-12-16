# The Night Crossing

Build a personal, illustrated invitation. The guest must be able to find the ceremony, get directions and respond even if they skip every scene. Preserve the spacious night sky, warm points of light and single lake setting. Judge stills and motion on a phone first. Read DESIGN.md and docs/creative-direction.md for art changes.

- Keep all sample details in src/config/wedding.ts. Read docs/content-customization.md before replacing content. No private wedding data, tokens, guest records or actual guest screenshots in Git.
- Use strict TypeScript, App Router server markup and small client components. See docs/architecture.md. Keep CSS in src/styles and animation orchestration in src/motion. Keep native scroll and meaningful URLs. Use Prettier.
- See docs/motion-system.md for timing. Animate whole words, never split Indic clusters. Revert GSAP contexts, disconnect observers and remove listeners. Preserve static text, interruption, OS and in-page reduced motion and explicit audio consent.
- Target WCAG 2.2 AA, 44px controls, visible focus and labeled dialogs. Give gestures a button equivalent. Keep all events readable without JS. Never confirm an unacknowledged reply.
- Budgets in KiB transferred: initial JS 165 plus 50 for motion, critical fonts 60, phone painting 215, wide painting 360. Aim for LCP ≤2.5s, INP ≤200ms, CLS ≤0.1, mobile Lighthouse performance ≥90 and accessibility ≥95.
- Run npm run lint, npm run typecheck, npm run build and npm test. Use npm run capture against a local production server for visual changes. Check direct links, 320px through 1920px, reduced motion, no JS and interaction failures. See docs/quality-audit.md.
- Done means the build, applicable checks and review pass, the diff is scoped and docs describe changes and remaining limits. Consult docs/skills-registry.md only for the relevant phase.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
