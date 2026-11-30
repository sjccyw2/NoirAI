# Mary O'Connell workflow test

Mary uses the same continuous lip/jaw mesh, restrained speech gestures, fixed-width facial turn illusion, eyebrow movement, independent irises and blink animation as Arthur. Open `http://127.0.0.1:5173/?puppet=MaryOConnellV2` and press **Play sample line**.

## Assets and rebuild

- Original: `Case1/MaryO'Connell.jpeg` (preserved).
- Authored images, exact prompts and recipe: `assets/puppets/MaryOConnell-v2/`.
- Final portable package: `generated/MaryOConnell-v2/` (29 RGBA layers).
- Tool mode: built-in GPT Image. Seven separate images: neutral-player, closed-eyes, open-mouth, background, subject-alpha, sclera, skin-backing.
- The clean plate reuses the neutral master because Mary has no glasses. `hasGlasses: false` omits eyewear extraction.
- Only the AA mouth-interior plate is required. All five speech targets are fitted from neutral lip contours; the images do not swap at runtime.
- `closedLowerLid: "neutral"` retains the original lower-lid skin during closure. This avoids stretching the generated closed plate's low lash seam into long vertical lashes. Generated upper-lid skin still closes over the eyeball.
- The cap stays on the head; the clasped hands remain on the torso. The generated cutout has real alpha, refined against the neutral master for the final matte.

```powershell
.\.venv\Scripts\python.exe tools/portrait_puppet/build_layered.py --recipe assets/puppets/MaryOConnell-v2/recipe.json --output generated/MaryOConnell-v2
npm run puppet-viewer
```

The local sample uses Microsoft Zira Desktop, 16 kHz mono WAV with 93 viseme cues captured in the same synthesis pass. It is a demonstration voice, not a final Irish character performance. The short line is adapted from Mary's account in the supplied case script:

> Please, sir. I only went in to turn down the bed. Mister Blackwood was still breathing when I left. I thought he was asleep.

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File tools/portrait_puppet/build_speech.ps1 -OutputDirectory assets/puppets/MaryOConnell-v2/speech -Voice 'Microsoft Zira Desktop' -Text 'Please, sir. I only went in to turn down the bed. Mister Blackwood was still breathing when I left. I thought he was asleep.'
```

## Review

Neutral, full mouth opening, full blink and both speech-turn directions are captured in `docs/qa-mary/`. Facial plate registration errors are below 1.7 pixels on the 2048 working canvas. The generated master intentionally faces the player and differs from the original portrait. Head movement remains a small 2D illusion; it cannot reveal unseen sides of the face.

The package checks cover provenance and hashes, real alpha, all intermediate mouth-target blends without folded triangles, preserved lip thickness and limited horizontal stretch, and speech timing within the WAV duration. Browser checks cover Mary's label/assets, speech playback, pause, seek, head gestures and reset. Arthur's speech regression is also checked.

Final validation: 19 Python pipeline tests passed; 26 runtime unit tests passed; Mary and Arthur speech browser tests passed. Mary's browser test was rerun successfully after the lower-lid correction. TypeScript checking and the production build passed. The build retains the existing Vite chunk-size advisory. Visual review found the corrected closed lids free of the stretched lower lashes; neutral and open-mouth shapes, cap edges, and modest speech turns were also inspected.
