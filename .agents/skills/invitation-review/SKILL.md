---
name: invitation-review
description: Review the invitation after changing artwork, names, schedule, language, motion, or RSVP. Use before delivering a personalized edition.
---

# Review an edition

1. Read docs/content-customization.md and confirm the public fields, time zone, calendar instant and venue match the intended edition. Check every directions destination, the date in social previews and the reply deadline separately.
2. Run npm run lint, npm run typecheck, npm run build and npm test. For a supplied endpoint, intercept POSTs and verify the unacknowledged, retry and confirmed states. Never send a real RSVP during automation.
3. Start the build. Use npm run capture on the sample. For a private edition use a noncommitted CAPTURE_DIR and synthetic data. The automated passes assume the sample event and album counts. Adapt the selectors to that edition.
4. Read the opening at 320, 375, 390, 430, 768, 1440 and 1920 CSS pixels. Check the monogram, longest names, diacritics, stroke weight, sky contrast, lantern overlap and CTA clearance. Rotate a short phone. Check a tentative pull, two-beak contact, window return, reverse flight, lantern clearances, seal and RSVP. Open /details#events directly. Confirm all maps work with scripting off.
5. Try live reduced motion, blocked audio, keyboard-only dialogs, photo swipes and native share cancellation. Test the actual in-app browser if available. Check map focus, 200% type, and both the RSVP link and the seal.
6. Compare Lighthouse mobile and the frame samples to docs/quality-audit.md. Record changed evidence, emulation limits and guest impact. Remove personal information from screenshots, logs, calendar output and metadata before staging any evidence.
