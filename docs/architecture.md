# Architecture

Next.js App Router prerenders the invitation and a calendar route at build time. See the [server boundary](https://nextjs.org/docs/app/getting-started/server-and-client-components), [Next.js testing guide](https://nextjs.org/docs/app/guides/testing/playwright) and [iCalendar specification](https://www.rfc-editor.org/rfc/rfc5545). Versions are exact in package.json and transitive versions in package-lock.json. Node 24 is the CI runtime. TypeScript runs in strict mode. ESLint 9 keeps the Next plugin set compatible.

## Boundaries

- `src/config/wedding.ts` is the single public content model. It travels to the browser, including values compiled from public environment variables. An edit requires a rebuild. The server sets metadata, language, CSS theme variables and a noindex directive. Noindex does not provide privacy.
- `src/app/page.tsx` composes a semantic document. Arrival, story, family letter and sign-off use server markup. Native anchors support scrolling, back navigation and direct links. No intro gate intercepts input.
- Client components supply the event switcher, native dialogs, touch handling, calendar sharing, clock, music and reply form. Each owns its own state. When scripting is disabled, CSS shows every event, direct gallery links remain links and a noscript message explains how to reply. Timezone-aware displays use Intl. Calendar generation escapes reserved characters, folds at 75 UTF-8 octets and converts instants to UTC. IDs depend on the two names and stable event IDs.
- `src/motion/useMotion.ts` owns animation setup and teardown. [Motion rules](motion-system.md) cover enhancement boundaries. Bespoke CSS defines responsive layouts and interaction states. No CSS utility runtime or extra scroll engine is needed.
- Images are compressed WebP exports with intrinsic dimensions. A native picture element chooses one of three compositions. The narrow composition has two resolutions. Galleries and ceremony art are lazy, with optional low-priority warming near the programme. Static file responses cache for a day with background revalidation for a week. Change filenames for immediate asset updates.
- The form loads Zod on demand. It keeps a reply in memory until edited or the page is left. A configured service owns authentication, retention, validation, idempotency and rate limits. See [customization](content-customization.md). There is no database, analytics SDK, storage of guest details or embedded third-party map.

## Working limits

The invitation is intended for a root-domain deployment. Test any base-path or reverse-proxy changes with absolute asset paths and calendar downloads. Static rendering assumes the sample configuration is valid. Keep event IDs unique and end times later than start times. The tests exercise real downloads and browser interactions. Recorded clips are evidence, not an additional runtime asset. Source review and the capture workflow are in [skills-registry.md](skills-registry.md) and [quality-audit.md](quality-audit.md).
