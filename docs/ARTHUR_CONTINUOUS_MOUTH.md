# Arthur: continuous mouth animation

The current Arthur package animates a lip, cheek and jaw mesh. The former whole-mouth snapshot renderer is no longer used by this package. No video or intermediate images are generated during playback.

Click **Play sample line**. Use **Playback** beneath the portrait to select **0.25×**, **0.5×** or **1×**. **Show mesh** displays the moving triangles. The mouth-open and mouth-width sliders also drive the same geometry. Neutral stops the recording and restores the rest geometry.

## How it works

The offline builder fits 512 vertices and 896 triangles around the mouth. Smooth contours match anatomical positions along the upper and lower lips. Each strip uses the triangle diagonal that stays stable across the targets. The five speech shapes are coordinate targets; runtime interpolation produces all the positions between them.

Targets derive from the neutral lips: opening moves the inner and outer lip edges together, preserving lip thickness. Most travel is in the lower lip, with a small upper-lip lift. Width varies only slightly for EE and OO; the corners stay at their resting height. This replaces both the polar-ray correspondence and the runtime horizontal multiplier, which had squeezed the lips into a pointed shape.

Cheeks and lips use the original neutral texture with matching, fixed UV coordinates and opacity. The oral cavity and teeth are fitted from the existing AA plate to the new, smaller opening. Upper teeth stay attached to the head; lower teeth follow the jaw, behind the animated lip aperture. A second mesh moves the lower face and chin, with jaw displacement capped at 8 pixels on the 2048 working canvas.

Speech weights come from the same recorded audio timings as before. Nonoverlapping eased transition windows anticipate the next sound and preserve short closed-lip consonants. Duplicate timestamps are collapsed deterministically. Position, velocity and acceleration settle smoothly at the ends of transition windows. The audio playback clock still controls articulation, including when paused, seeking or playing slowly.

Speech also drives a restrained performance: uneven head-turn holds, light nods and asymmetric brow accents. These gestures use the audio clock, so pausing, seeking and slow playback preserve the performance. Brows move independently by only a few pixels. Idle breathing and gaze continue separately.

The speaking preset uses half the earlier turn and nod amplitude, with turns taking roughly 1.6–2 seconds. Brow accents are softer and rise over 0.7–0.8 seconds, settling over 1.3–1.4 seconds. Roll, breathing and body sway are also reduced and slowed during speech; mouth timing is unchanged.

Head turns use one WebGL warp on the assembled head. The outline's width stays fixed while the centerline shifts gently, expanding one side and compressing the other. The displacement and its slope taper to zero at the sides, with a vertical fade near the forehead and neck. Eyes, spectacles, lips and their masks pass through the same warp, so articulation remains aligned. Whole-head horizontal scaling and shear have been removed; small rigid nods and roll remain. This is a limited 2D perspective illusion, not reconstruction of unseen facial angles. Neutral bypasses the filter entirely.

Turn review: [left](qa-face-turn/face-turn--1.png), [right](qa-face-turn/face-turn-1.png), [narrow window](qa-face-turn/face-turn-narrow.png). These use the full manual turn range; speech uses smaller turns. Implementation: `puppet-viewer/src/renderer/FaceTurn.ts`.

Source plates remain in `assets/puppets/ArthurPendelton-v2/`. This revision used those existing plates; it made no new image-generation calls. The builder extracts the mouth assets and saves geometry in `generated/ArthurPendelton-v2/layers.json` under `mouthMesh`. The runtime implementation is `puppet-viewer/src/renderer/MouthMesh.ts` and the offline fitter is `tools/portrait_puppet/pipeline/mouth_mesh.py`.

## Validation and limits

Browser rendering checks use software WebGL; these checks do not establish a real-time frame-rate guarantee. The earlier full regression passed 23 runtime tests and all 5 browser tests. After the contour correction, all 3 mesh tests, all 17 Python tests, the browser mouth test and the production build passed. Partial, fully open, EE and rounded poses were captured for visual review; the live preview was also refreshed and checked.

Checks cover fixed UVs, 101 distinct intermediate positions, all pairs of mouth shapes plus randomized mixtures, positive triangle areas, jaw attachment and continuity across speech boundaries. Browser checks cover intermediate renders, wireframe, slow playback, pause/seek, reset and portrait switching. The builder rejects target contours that fold during its interpolation checks.

This fixes the discrete-pose animation mechanism. It remains a 2D photographic rig: cheek texture can stretch, teeth extraction is approximate, and there is no articulated tongue. The lip contour retains the original portrait's slight asymmetry. The demo voice remains synthetic.

Rendered comparison: [quarter open](qa-mouth-mesh/mesh-mouth-0.25.png), [half open](qa-mouth-mesh/mesh-mouth-0.5.png), [three quarters](qa-mouth-mesh/mesh-mouth-0.75.png), [fully open](qa-mouth-mesh/mesh-mouth-1.png), [wireframe](qa-mouth-mesh/mesh-mouth-wire.png).

Rebuild with the existing `build_layered.py` command from the README. The saved recording and local runtime still work offline.
