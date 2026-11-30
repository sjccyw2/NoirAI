# Arthur / NOIR_PUPPET_V1 visual review

The pipeline and standalone viewer work on the supplied ArthurPendelton.jpeg. This is a geometry prototype; the neutral photograph looks intact, but it is not yet a photorealistic talking portrait.

Verification completed on 16 September 2026: **11 Python tests, 12 TypeScript rig/runtime tests, and 2 browser tests passed**; the TypeScript check and Vite production build passed. Vite reports an advisory warning for the roughly 506 kB main JavaScript chunk. There were no browser JavaScript errors or external HTTP requests in the browser suite.

Saved browser evidence: [neutral](qa/viewer-neutral.png), [mouth open](qa/viewer-mouth.png), [blink](qa/viewer-blink.png), [mesh](qa/viewer-mesh.png), and [mobile](qa/viewer-mobile.png).

## What was inspected

- Actual MediaPipe landmark and mesh debug images.
- Browser rendering at neutral, full mouth opening, full independent/bilateral blinks, procedural talk, idle, mesh overlay, source comparison, and a narrow mobile layout.
- 478 landmarks, 1,520 mesh vertices, 2,910 triangles, and a 2048 × 2048 normalized texture.
- An unchanged texture and zero deformation at neutral. A browser screenshot returned byte-for-byte to its baseline after exercising the controls.
- The browser showed about 60 FPS in this session. This is a local observation, not a cross-device performance guarantee.

## What still looks bad

1. **The fully open mouth looks stretched and streaked.** Arthur's nearly closed mouth has no pixels for a newly exposed interior. The upper/lower lip and jaw geometry separate correctly, but stretching the original dark seam and highlights gives an artificial, sometimes tooth-like pattern. No teeth, cavity, or replacement pixels are synthesized. Talk Test is a geometric pulse, not lip synchronization.
2. **Held blinks look pinched rather than like real eyelids.** Upper/lower lids converge, but iris/sclera pixels compress into a line instead of being covered by newly exposed lid skin. A quick blink hides some of this; holding the sliders at zero makes it conspicuous. A small nonzero aperture avoids collapsed triangles.
3. **Glasses deform with the skin.** Arthur's glasses are part of the same photograph. Blinks and brow motion can bend the lens rims and smear the area around the eyes. This is the most obvious reason this portrait needs a separate glasses layer.
4. **Gaze has a limited range.** The irises can move slightly, but the photographed sclera stretches with them. Large gaze shifts would need recovered whites and independent masked iris layers. The controls preserve the original gaze at zero.
5. **Head motion is a shallow warp.** It cannot reveal an ear, far cheek, hair edge, or hidden neck. Background near the silhouette and hair/clothing may follow a little. The deliberately small range makes this less distracting, but it is not a real head rotation.
6. **Extreme combined controls can be reduced.** Mesh protection scales motion to avoid triangle inversions. Its percentage is visible. This prevents tearing but can soften an expression while other controls are active.

Idle is the most successful presentation of this milestone because its motion is restrained. Mouth opening and a sustained closed-eye pose remain technical demonstrations.

## Milestone 2 proposal: separate layers and hidden pixels

Keep the `NOIR_RIG_V1` parameter API. Extend the puppet asset schema to carry layered textures, masks, attachment transforms, occlusion order, and region-specific geometry.

1. **Separate the visible components.** Extract background, torso/neck, face, front/back hair, each eye/sclera, each iris/pupil, upper/lower lids, brows, lips, mouth interior, and glasses. Add a lightweight mask/landmark correction view; retain automatic suggestions but make difficult edges reviewable. Arthur's lenses and thin wire rims need special attention.
2. **Reconstruct hidden regions offline.** Recover clean face under glasses/hair, skin behind movable brows and lids, complete sclera behind each iris, a conservative mouth interior, and background behind the head silhouette. Use constrained inpainting or manual touch-up per mask, with before/after comparison. Generated pixels should be labeled in provenance and confined to regions newly revealed by animation. Preserve the original neutral composite exactly.
3. **Render proper occlusion.** Move irises within sclera masks; slide lids over eyes; keep glasses attached to head motion without facial warping. Put a masked dark mouth cavity behind independently deformable lips. Teeth/tongue can be optional authored layers after the cavity works. Layer hair above/below the face with only a few pixels of parallax.
4. **Fit each region separately.** Keep head/torso motion modest, use eyelid arcs rather than compressing iris pixels, and apply mouth/jaw controls to their own meshes. Protect each mesh from inversions without scaling unrelated face regions.
5. **Set measurable acceptance checks.** Neutral composite matches the source; no iris leaks through a fully closed lid; gaze stays within sclera masks; glasses keep their shape during blinks and brow motion; opening the mouth exposes a clean interior; silhouette motion reveals reconstructed background without holes. Repeat on Arthur plus at least three portraits with different eye shapes, facial hair, and eyewear.

Audio, TTS, language models, and game integration can remain separate until the layered puppet quality is acceptable.
