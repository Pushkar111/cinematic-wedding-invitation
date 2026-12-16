# Choreography

The gesture begins as a glint, becomes a short reflected line at the lotus, then traces a doorway. Once the couple reach the shore the pace slows. The letter and the form hold still.

|Beat and purpose|Trigger and timing|Rendering and phone treatment|When motion is off|
|---|---|---|---|
|The two names converge|First visit at the top, if ready within 2.2 s. GSAP power3.out, 1.05 s, 120 ms apart. Ampersand settles at +180 ms and date at +350 ms.|Transforms and opacity on entire words. Never split shaping clusters. Stack names on portrait displays.|Typeset resting frame immediately.|
|Reflection becomes ink|Power2.inOut over 1.35 s at arrival and as a chapter lotus crosses 90% of the viewport.|Short SVG stroke-dashoffset repaint. The same reflected stroke draws the story frames.|Complete strokes.|
|Distant lights|4.3 s ease-in-out CSS cycles with offsets. Playing sound uses a separate 800 ms level pattern.|Opacity and scale on 24 small glints and eight water strokes. Observer and visibility listeners suspend offscreen glints. Music starts only by button and pauses on hide.|Still highlights, audio remains manually operable.|
|Approach the shore|Open invitation follows a native anchor. ScrollTrigger follows the cover over one viewport with linear progress. Envelope flap responds for 350 ms.|The initial picture gently settles from 1.055 over four seconds. Its outer layer scales to 1.085, moving 16% with scroll, reduced to 9% on narrow screens. Title travels 18% in the opposite direction. No pinning or scroll cancellation.|Instant native anchor and normal document flow.|
|Memory windows|From arch top at 98% of viewport to center at 65%. 360 ms catch-up, power2.inOut for mask, linear for picture, power3.out for text.|Clip-path and short SVG repaints confined to the visible image. Image settles from 1.15 scale. Text travels 12px on phones and 44px otherwise.|Open arches, full contrast.|
|Turn to a new occasion|Selection replaces text immediately. A wipe takes 820 ms and type settles over 750 ms.|One clipped painting and transformed text, CSS cubic-bezier(.22,.71,.2,1). Mobile places art above information.|Instant replacement.|
|Memory album|Alternate prints relax from 1.13 scale with scroll. A 45px horizontal drag, key or button changes the image. Dialog and image arrive in 380 and 450 ms.|Transform and opacity. Touch-action keeps pinch zoom and vertical movement. Focus stays in native dialogs.|Still cuts and the same controls.|
|Return to still water|The closing image settles from 1.23 scale as the final section enters to the end of the page.|Only the contents of the circular aperture move.|Final tableau.|

## Lifecycle

The single GSAP context belongs to Controls. Load GSAP and ScrollTrigger only when motion is allowed. Guard pending imports against teardown and media changes. Revert the context on unmount and preference changes. Refresh after fonts resolve and when content height changes. Keep browser listeners and observers paired with cleanup. Never drive frame progress from React state. CSS owns the glints, envelope and discrete transitions. GSAP owns transforms on its own nodes. New scenes should use the shared timing values and the existing ease variable.

Use the menu to reduce motion at any point. The OS preference always wins. Smooth scrolling is enabled after a click so a direct hash link can settle immediately. It runs only with motion permitted. The painted environment needs no GPU canvas, perspective simulation, custom shaders, scroll smoothing or continuous rendering loop. Consult the linked skill registry before adding these costs.
