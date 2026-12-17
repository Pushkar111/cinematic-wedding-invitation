# Making the paper

## Asset pipeline

The production art uses three independently controlled systems. The location is a static original scenic plate with a camera push and separate lighting washes. The cranes and envelope are transparent objects. The thread, sun, petals, lanterns, light and rain are browser geometry. No 3D model, mesh rig, depth map or live physics simulation is implied.

The two bird silhouettes came from an original transparent 1024 × 1536 OpenAI image generation. We asked for opposite-facing folded cranes of equal size on separate rows with gilded floral printing. Select 1024 × 730 at y = 0 and 757. Preserve the transparent registration area. Export WebP at 640 pixels wide (quality 88) and 384 (82). Compare both sizes against white to catch edge contamination. The tip coordinates are approximately (98.8%, 56.7%) and (1.2%, 57.8%). Both container and inner bank must turn on those coordinates. Recalibrate CSS margins and the thread end when replacing them.

The wide lake plate is 1672 × 941. Its separately composed portrait companion retains the negative space, low horizon and flowers. Export the phone edition at 780 pixels wide (76) and wide at source width (84). The CSS uses the full composition at the cost of some stretching between ratios. The red foil envelope is another isolated image, 600 pixels wide (85). It is placed behind a separate interactive target. Finished assets live in public/flight. Raw generation sheets remain outside the repository. Avoid fetching artwork or fonts from an external service.

The returning window uses the three sample story paintings under public/artwork. The first one stays underneath the next two, so when the horizon descends the same two cups return before the proposal. Supply licensed square images with central subjects. Check masks at half progress as well as full.

Use TEST_URL=http://localhost:3000 node tests/social.mjs on the sample to render a 1200 × 630 sharing image. It includes the names and date. Do not run this against a private edition in a public checkout.

[Ten alternatives](v2-concepts.md) · [Selection and blocking](v2-storyboard.md) · [Research](v2-creative-research.md) · [Review](quality-audit.md)
