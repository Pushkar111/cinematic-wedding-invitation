# Render reviews before final revision

These independent agent observations refer to drafts at different points in production. See [the audit](quality-audit.md) for fixes, results and outstanding risks.

### Experimental creative direction · first review

- Reviewed actual Chromium renders at 320×568, 390×844 and 1440×900, including inward drag, intermediate turns, five stops and the separate details page. This is a design judgment, no audience study.
- **Distinctive.** Guests cause the meeting. Two paper beaks touching inside the sun, the lake staying put as dusk takes over, and the return of the same two cups have a human logic. That meeting is my bet for what guests remember a week later. The wide opening especially works as a still to send. Keep the simple button as an alternative to the gesture.
- **Predictable middle.** The second identical medallion flip starts to feel like a slideshow. Hold the two birds together for the proposal and let their shared movement reveal that image. Keep the first quiet line about the rain. It earns more attention than another effect.
- **Mobile needs another pass.** At 320 and 390 the jade bird disappears almost entirely past the left edge in the story. When the guest is asked to follow two birds, both must stay in frame at rest. At Celebrations the red bird runs into Sangeet, and the thread cuts across the wedding time. Set resting positions using the visible bird bounds, perch both above the lanterns and retract those loops while dates are visible.
- **Material mismatch.** The lake and the gold-flecked wings feel made for one another. The flat orange envelope, outlined heart and dangling loops could belong to a stock icon set. Bring the same paper grain and fold shadows to the envelope. End the threads at the seal or let them disappear.
- **Destination.** The familiar list on the details page is a plus for returning guests. Keep the direct shortcut. On the final frame, replay gets stronger placement than the response link. Make the letter itself open the RSVP, with replay secondary. A still of the moment of contact would also carry the premise into a message preview.

**Second look at 375×767 after the art change.** The embroidered scarlet envelope and closer beaks now resolve the material mismatch beautifully. The closed seal still begs to be tapped. The jade bird remains clipped during the first story beat, and the jade thread still crosses the wedding time. After scrolling through the details page, all the circular event pictures and gallery tiles appeared. The repeated imagery feels like a useful connection to the flight.

## Phoenix V2 · Independent cinematic motion review

- **Evidence.** Playwright Chromium at 390 × 844, including a manual pointer drag to beak contact, all five forward beats, mid-transition captures and /details. Reduced motion at 320 × 568. The second pass confirmed both cranes now remain visible, the event times are clear, and the embossed envelope feels part of the set.
- **Originality and recall.** I would remember bringing two metallic paper cranes together over the lake a week later. Their threads and the opening dial make the gesture feel authored. The practical guest page is more conventional, which serves quick visits well.
- **Shareability.** The opening through the first bloom would make an excellent short clip. Keep the title barely visible until the beaks touch so a screenshot of that moment still identifies the couple. The details page offers straightforward sharing.
- **Predictability.** Two identical coin flips weaken the middle. At ~820 ms the image becomes a sliver over an empty teal disc and the oversized petals take over. Keep the first flip. On “A quiet yes” let the next painting appear through an expanding circular mask, with the birds moving closer.
- **Coherence.** Rain still falls an hour after the text says it stopped. Make it recede as the chai comes into focus. The vow image of hands in bridal attire feels like stock wedding imagery against the café proposal. A returned view of the same two cups with hands touching would be more personal.
- **Finale.** “Open our letter” lands on a conspicuously sealed envelope. Let the seal link to RSVP and change the previous prompt to “A note for you”, or animate the letter rising out of the flap. RSVP deserves greater prominence than replay.
- **Mobile.** The 320 px layout retained readable hierarchy and direct access to details. One ambiguity remains with the play symbol under system reduced motion. Hide it or explain the system setting if users cannot enable motion. During the long bloom, fade the old drag prompt so the disabled control stops asking for input.

## Independent review · Principal graphics engineer

I opened the invitation in Chromium, brought the birds together by touch or mouse and advanced through all five scenes at 320 × 568, 390 × 844, 844 × 390 and 1440 × 900. I inspected the encounter and painting flips in motion, then repeated the journey with motion reduced after the graphics revision.

**One week later** I would remember bringing the paper cranes beak to beak over the lake. The matched gold edges, taut threads and change of light turn the gesture into part of the story. That gives this invitation its own identity. The scene worth sharing is a short capture from first touch through the rainy chai window. A still of the painted palace alone could come from many Udaipur invitations.

**Originality and coherence.** The tea anecdote is the strongest writing. The next two round paintings and identical flips become predictable. The sunset couple and ornate hands look like generic bridal illustrations and the latter already suggests a wedding rather than the proposal in the text. A second glance at the same window, with a ring beside the cups, would complete the visual sentence. Avoid more particles. At the midpoint of a flip the painting is a hairline against a blank teal disk. A fleeting reflection from the first meeting could carry that cut.

**Craft and mobile.** Portrait feels deliberately composed down to 320 px. In the first pass the green crane went almost entirely out of frame, the red crane covered an event time, and angular threads detached from their anchors. The revised pivots, soft loops, centered pair on the map and richly textured sealed envelope resolve those issues in the retest. The letter now looks tappable. Give it the same RSVP destination as the text or change the preceding action to acknowledge delivery.

**Remaining landscape issue at retest.** At 844 × 390 the cranes disappear after the opener but loose thread ends intersect the chai caption. A tree obscures the beginning of the closing message. Hide the threads and empty dial along with the cranes and protect the closing copy with a light paper wash. Check the result on a physical phone before making device-level claims.

## Mobile guest review

I opened the live invitation in Playwright Chromium with mobile touch emulation. At 390 × 844 I dragged the jade crane toward the center, saw the beaks touch, advanced through all five scenes and reached the RSVP form. I repeated by tap at 320 × 568 and 844 × 390 landscape with reduced motion. All three paths worked, with no horizontal page overflow. These are emulated viewports.

**Would I remember and share it?** Yes. A week later I would describe this as “the invitation where you bring two paper cranes together over the lake.” That gesture makes me part of the story. The painted shore, sun, thread and precisely meeting beaks work together. The opening fits the smallest screen, shows who, when and where, and makes a strong portrait screenshot. The persistent Wedding details shortcut and tap alternative make this usable for a busy guest.

**Where does it feel familiar?** The next three scenes repeat the same picture flip, caption position and prompt. The chai anecdote sounds human. The glossy pictures and symmetrical proposal close-up feel more like stock illustration, especially when the words promise a return to the same window. Reprise that first window with the two cups and a proposal detail in the last memory. A flat bright red envelope against the fine-grained landscape feels like a separate icon set. Give it the paper texture and gilding of the cranes.

**Fix before sharing**

1. At 390 px and 320 px the jade bird is almost completely clipped during the memories. Its partner crosses Sangeet’s time. Align each scaled bird’s transform origin with its actual beak, then park both clear of event links. The final pair should sit symmetrically above the letter.
2. The bright trailing loops cross lower event names and times and, in landscape, the memory paragraph and closing message. Fade the thread as the dotted route appears, keeping just one line system. Suppress trails wherever landscape also hides the birds. Pull the landscape monogram clear of the branch.
3. The last prominent button invites a replay where I expect to reply. Put RSVP in that familiar thumb position, demote replay to a small link and retain Back. The pause icon looks like an autoplay control. Give it visible feedback such as “Motion off” on tap.

The strongest visual investment is already on screen. Preserve the arrival and remove interference around the guest’s next decision.

## Performance engineer review · Phoenix draft

Exercised the development app on localhost port 3100 in Chromium at 390 × 844. Dragged jade to the centre and used Advance to reach all five poses. Reviewed the separate touch recording, browser screenshots and guest book. These are desktop emulation observations for this revision.

- The opening reads as a paper toy made for two people. The second bird answering the first finger is the week-later memory and the moment I'd share. Wedding details stays immediately available. Keep that quiet escape.
- The first iris feels earned by contact. Two matching turns after it become predictable. Let the second scene linger on the sunset and use a different arc into the hands. The generic outline heart and flat envelope look like stock vector art next to the painted paper. A fine printed family mark or a thread closing over the seal would link them. The press of a finger could finish the fold.
- At 390px jade leaves the frame in the memories, the ribbon crosses Wedding time and poppy crowds Sangeet. Fix bird transform origins at their beaks, then lower ribbon contrast and keep both birds between rows on the map. The time and link need priority over depth. The fixed header and ordinary details route make the phone journey practical.
- With no recording in this pass, median interval was 17 ms for each transition. Mean rates were 59, 60, 57, 42 and 54 fps. The event transition peaked at a 67 ms p95 interval and switched to tier C. No main-thread long tasks were observed during these moves. Under competing browsers and video capture, movement degraded severely. Benchmark the production app separately. A tier change should first remove blur and simplify moving SVG strokes. Avoid an abrupt disappearance of the iris mid-turn.
- Initial phone image requests included 134 KiB for scenery and birds plus 238 KiB for the hidden chai and sunset paintings. Request chai on first pointer or keyboard intent and sunset when chai is in view. Four fonts transferred about 93 KiB, including 23 KiB for preloaded italic. Keep the initial font budget for the opening lettering.
- The direct link and birds are shareable, but the old wedding boat in the share image sets the wrong expectation. Use the moment of two beaks touching over the dial.

## Phoenix V2 accessibility review

Chromium against localhost:3100, phone viewport 390 × 844. Dragged the left bird to center, advanced through the three memories, celebrations and letter, then viewed /details including schedule, story, gallery and response. Repeated via Enter at 320 × 568 with reduced motion, then stressed with a 200% root text size. This review records the build as observed.

- **What lasts** Two folded birds that guests bring together give this a real identity. The quiet detail of ordering more chai after the rain stopped, then returning to those same cups, is the week-later memory. I would forward the opening. Names, date, place and an invitation to play are visible without an intro lock. The server-rendered itinerary is the link I would save for the day itself.
- **What feels familiar** After the opening, three circular views in the same position feel like slides. The flat red envelope and heart read as generic vector art against the finely worked paper birds and landscape. Reuse their gold pattern and paper grain, and let the folded letter or the cups provide the final reveal. Preserve the guest book’s quieter layout and obvious directions. The saturated sample gallery could be any couple’s until personal images arrive.
- **Phone readability** At 390px, the red bird touches Sangeet’s time, the jade bird appears as a cut-off fragment on the left through much of the story, and threads slice through the Wedding label and time. Keep birds in bounds and retreat behind the dial at Celebrations. Fade decorative paths near text. At 320px, the small date is a strain. A 200% root text simulation produces collisions across header, copy, picture and buttons. Switch this state to a vertically flowing layout with room to scroll and adequately sized controls.
- **Keyboard and screen readers** Enter works with conspicuous focus and the entire journey has a single-button alternative to drag. After the final advance, Tab goes from Fly again to motion, bypassing RSVP earlier in DOM order. Move focus to a programmatically focusable heading when interactive scenes arrive so Tab reaches the newly revealed events or RSVP first. Give the first action an accessible description of the birds, which are hidden from assistive technology. Axe flagged the missing H1 on the first two memories. Preserve a single accessible invitation H1 and keep only active scene headings exposed.
- **Motion** OS reduce stops movement correctly but leaves a play affordance that cannot change the effective state. In this case remove the toggle or state clearly that system motion settings are in force. Keep native scrolling and direct access to details.
