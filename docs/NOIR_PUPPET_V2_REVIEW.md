# Arthur / Milestone 2 layered puppet review

Arthur's default pose looks at the player. Eight plates were authored with built-in GPT Image, then registered and converted locally into a `NOIR_PUPPET_V2` package. Generation prompts, source plates and hashes are retained. The original reference and V1 package remain available. The runtime has no AI-service dependency.

## Implemented

- 25 actual RGBA layers with individual masks and landmark-derived placement.
- Independent iris motion clipped to each ocular aperture; reconstructed whites behind the irises.
- Upper/lower lid meshes using generated closed-eye skin. At full closure, the ocular aperture disappears completely.
- Independent lips and a masked, reconstructed mouth interior. Mouth width remains a rig control.
- Rigid glasses attached to the head, separate brows, and modest hair parallax.
- Head translation limited to 6 horizontal / 5 vertical pixels at 2048 resolution; roll is 0.9 degrees. Torso sway and breathing are separate.
- Reconstructed background extending beyond the original silhouette, a jaw-shaped head boundary and a narrow inpainted neck overlap.
- Layer toggles, source comparison, mesh inspection and exportable eye/mouth translation corrections.
- Existing controls, procedural Blink/Talk/Idle and V1 package compatibility.

The build produced 478 landmarks, 1,521 support-mesh vertices, 2,912 support triangles and 25 layers. V2 renders feature strips and layered sprites; the support mesh is retained for common package/debug compatibility rather than used as the V2 face surface.

## Validation

Verified on 16 September 2026: **14 Python tests, 16 TypeScript tests and 3 browser tests passed**. TypeScript compilation and the production build passed. Vite reports a bundle-size advisory for the approximately 513 kB main JavaScript chunk. The in-app preview reported 60 FPS during neutral review; the software-WebGL test browser was slower, so this is not a cross-device performance guarantee.

Python checks validate package hashes, genuine alpha, plate registration and nonfolding lid/lip interpolation. TypeScript checks cover closure, mouth aperture and head attachment. Browser checks exercise all controls, independent eyes, procedural modes, package switching, correction export, mobile layout and local-only asset requests.

The V2 browser test proves that hiding the iris layers while both lids are fully closed leaves the canvas byte-identical. Resetting the rig returns the canvas exactly to its own neutral baseline. This does **not** claim pixel equality between the reconstructed neutral composite and the source plate.

Evidence: [neutral](qa-v2/v2-neutral.png), [closed eyes](qa-v2/v2-closed.png), [gaze](qa-v2/v2-gaze.png), [mouth](qa-v2/v2-mouth.png), [head shift](qa-v2/v2-head.png).

## Visual limitations and unfinished acceptance work

1. The generated player-facing master is a reinterpretation of Arthur. Fine skin, hair and glasses details differ from the supplied photograph. Layer registration introduces additional small differences. Exact neutral-source equivalence from the earlier proposal is not met.
2. A held blink exposes texture changes and fine rim/lash artifacts around the spectacles. It is better as a short blink than as a prolonged closed-eye pose. Thin wire-rim extraction still benefits from manual pixel cleanup.
3. The mouth reveals an interior instead of stretching a dark seam, but it has one authored open pose. Intermediate lip texture blends can soften detail; it has no phoneme/viseme set or audio synchronization. The jaw does not yet have a dedicated deforming surface.
4. Hair separation is approximate. Tiny flyaway, cheek/ear and neck matte seams can remain at maximum combined motion. The puppet supports small 2D shifts, not head turns or newly revealed side anatomy.
5. The correction UI translates eye/mouth groups. It does not paint masks or edit individual contour landmarks.
6. Arthur is the only fully reconstructed V2 fixture. The earlier proposal's three additional varied portraits have not been authored or validated; automatic fitting across facial hair, eyewear and different eye shapes remains unproven.

The useful next quality step is precise eyelid/glasses mask cleanup and a small authored mouth-pose set, followed by the additional portrait fixtures. The layered Arthur implementation is usable now, while those broader production acceptance checks remain open.
