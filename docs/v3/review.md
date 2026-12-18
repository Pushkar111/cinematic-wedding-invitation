# Independent review · The Last Raindrop

- **Evidence.** Chromium on /v3-lab, 390 × 844 emulated touch hold, drag and release, 1280 × 768 mouse hold and drag. Both reached the invitation and replayed. Compared all six reference frames. I also inspected full WebGL at 360 × 780 with a controlled animation clock to keep the software renderer on that tier. This is visual evidence only.
- **Creative verdict.** The submerged camera crossing and the return of the same joined hands distinguish this from a wedding site. A guest could demonstrate the gesture to someone else in seconds. K1 and K6 closely match the reference compositions, down to the date spacing and the lantern above the hands. The studio-level moment is the cold rim yielding to the warm reflections at K3. The pink tree alone would be familiar wedding imagery.
- **Depth.** K2 and K3 hold up in full WebGL. The foreground lamps leaving the frame well before the tree in K4–5 sell the scale change. The couple and tree remain a painted plane. The matched silhouettes carry the emotional continuity.
- **Recheck.** Both live runs adapted to the light tier. The first version exposed a hard rectangle around the island on wide screens. The second desktop pass with WebGL disabled confirmed the new edge blend removes the rectangle. Soft doubled horizons remain at the outer edges near K4. Align the background shore to the island’s waterline throughout the bank.
- **Highest-value refinement.** At K3 the revised light tier casts a ruler-straight diagonal streak across the couple. Give it a shallow asymmetric S-curve and tint the water below it. This would carry the same physical idea onto more devices. Preserve the new reserved space for Replay.
- **Review archive.** [Hard edge during automatic fallback](critique/seam.jpg) · [Recheck with the straight waterline](critique/straight.jpg)

## Follow-up by the implementer

The review above records an intermediate build. These changes followed it.

1. The first transitions left a partial halo and kept the portal circular too long. Protecting the figures at the optical centre and moving the waterline over the camera made the instant of crossing legible. Compare [the optical study](keyframes/k3.jpg) with [the running renderer](stills/390-3.jpg).
2. The fallback now feathers its cached plate edges, aligns its horizon and draws a curved, tinted wave. [Revised crossing](stills/1280-light-3.jpg) · [Revised shore](stills/1280-light-4.jpg). It retains a softer edge and less distortion. Replay has a reserved position during the arrival.
3. The guest can now draw the water down, move it back up and choose when to let go. Tapping still crosses automatically. Two sentences from the sample memory carry the moment into the aisle.
4. That memory initially sat underneath the same darkening layer used for the lake. A recording exposed the problem. The final composition puts the words above the shading. [Before](critique/low-contrast.jpg) · [After](critique/corrected.jpg). The rendering budget now adapts separately for the lens and the foreground lights.

The reference agreement is a creative judgement. No guest study, creative approval or score is implied.
