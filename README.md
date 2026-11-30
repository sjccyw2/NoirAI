# Noir AI

An interactive detective game where you interrogate AI suspects to solve a murder mystery, plus an offline portrait-to-puppet pipeline for animating the suspects.

## Repository layout

| Path | What it is |
|------|------------|
| `noir-ai_-murder-mystery-final/` | The playable game (React + Gemini, exported from Google AI Studio). Case data lives in `data/cases/case_001.ts` … `case_013.ts`. |
| `Case1/` … `Case13/` | Source material per case: the script (`.docx`), crime-scene image and suspect portraits. |
| `All Cases.docx`, `Case Creation Pipeline.docx`, `Noir AI Prompts.docx`, `Voice mapping.xlsx` | Game design notes, prompts and voice casting. |
| `tools/portrait_puppet/` | Python pipeline that turns a portrait into a rigged 2D puppet. |
| `assets/puppets/` | Authored source plates and recipes for the V2 puppets (Arthur, Mary). |
| `generated/` | Built puppet packages the viewer loads (committed so the viewer works without rebuilding). |
| `puppet-viewer/` | React/PixiJS preview app for the puppets (`npm run puppet-viewer`). |
| `docs/` | Puppet design reviews and QA screenshots. |

Not committed (see `.gitignore`): `.venv/`, `node_modules/`, `dist/`, test output, and the MediaPipe model `tools/portrait_puppet/models/face_landmarker.task` (re-download with `tools/portrait_puppet/download_model.py`).

### Running the game

The game was built in Google AI Studio and runs with Vite:

```powershell
cd noir-ai_-murder-mystery-final
npm install
# put your key in .env.local:  GEMINI_API_KEY=...
npm run dev
```

**Never commit an API key.** `.env.local` and other `.env*` files are git-ignored. Note that `vite.config.ts` inlines the key into the browser bundle, so anyone can read it from a publicly deployed build. A public deployment needs a small server-side proxy instead.

---

# Noir Puppet Studio — V2 layered portraits

The default preset is **Arthur looking at the player**, built from saved GPT Image reconstruction plates. Its mouth now uses a continuously deforming lip, cheek and jaw mesh with fixed textures and separate teeth. Five geometric speech targets produce all intermediate shapes locally. **Play sample line** previews the recorded speech; choose 0.25× or 0.5× playback to inspect the motion. See [continuous mouth animation](docs/ARTHUR_CONTINUOUS_MOUTH.md) and [speech rebuild instructions](docs/ARTHUR_SPEECH_PREVIEW.md). The existing `NOIR_RIG_V1` controls work with both package versions.

```powershell
.\.venv\Scripts\python.exe tools/portrait_puppet/build_layered.py --recipe assets/puppets/ArthurPendelton-v2/recipe.json --output generated/ArthurPendelton-v2
npm run puppet-viewer
```

Open **Layer review & alignment** to toggle layers, adjust either eye or the mouth, and export corrections. Apply a downloaded correction file with the same build command plus `--corrections path/to/layer-corrections.json`. Offsets use normalized square coordinates, limited to ±0.025. This is a feature alignment tool, not a pixel-mask painting editor. **Compare source** shows the new player-facing master for V2; choose the original Arthur package to view V1.

The source plates and exact prompts are saved under `assets/puppets/`. GPT Image was used during authoring; subsequent builds, fitting and animation run offline with the saved plates and local model. `build_layered.py` does not call GPT Image. A new character needs matching authored plates and a recipe; this is not yet unattended reconstruction from one photograph.

**Mary O'Connell is the second workflow test.** Open `http://127.0.0.1:5173/?puppet=MaryOConnellV2` and press **Play sample line**. Her seven authored images reuse the neutral master for the clean face and one open-mouth plate for cavity/teeth. The recipe omits glasses and preserves her lower-lid skin during blinks. See [Mary's assets, rebuild instructions and visual review](docs/MARY_PUPPET_REVIEW.md).

The reusable builder registers facial plates to the neutral landmarks, extracts real RGBA assets, builds masks and independent lid/lip strips, and records hashes. `LayeredPuppet.ts` handles occlusion and rigid glasses attachment. The matte helper returned RGB checkerboard pixels; those are used only as a GrabCut hint, never as a rendered texture. A narrow hidden neck overlap is filled deterministically with OpenCV. The V1 source JPEG and package remain available.

```text
assets/puppets/ArthurPendelton-v2/
  recipe.json, prompts.json
  neutral-player.png, clean-face.png, closed-eyes.png, open-mouth.png
  background.png, subject-alpha.png, sclera.png, skin-backing.png
generated/ArthurPendelton-v2/
  manifest.json, layers.json, rig.json, landmarks.json
  generation-prompts.json, source_normalized.png
  layers/       # 30 cropped RGBA textures
  masks/        # 30 square grayscale masks
  speech/       # sample.wav and matching sample.json cues
  textures/portrait.png
  meshes/face.json
  debug/        # landmarks, mesh, layer outlines
```

See [Milestone 2 visual review](docs/NOIR_PUPPET_V2_REVIEW.md) for results, screenshots and remaining limitations. The new preset intentionally changes the original gaze; generated regions and the neutral composite are not pixel-identical to the supplied JPEG. Broader portrait validation remains outstanding.

## V1 pipeline and shared setup

An offline portrait-to-2D-puppet asset pipeline and a standalone React/PixiJS preview. Arthur Pendelton is the first test portrait. The existing murder mystery game is untouched; there is no LLM, TTS, audio input, or game integration.

## Run on this machine

The local `.venv`, npm dependencies, MediaPipe model, and generated Arthur package have been installed/built. From this workspace:

```powershell
.\.venv\Scripts\python.exe tools/portrait_puppet/build.py --input Case1/ArthurPendelton.jpeg --output generated/ArthurPendelton
npm run puppet-viewer
```

The second command opens http://127.0.0.1:5173 in your browser. The server only binds to loopback. Stop it with Ctrl+C. If the preview is already running, use its existing browser tab instead of starting another server on the same port.

Select a portrait, adjust any of the 13 sliders, or use **Neutral**, **Blink**, **Talk Test**, and **Idle**. Editing a slider switches to manual control. Talk/Idle buttons toggle on and off. **Show mesh** overlays triangles; **Compare source** displays the unchanged normalized texture. Left/right mean the character's anatomical side: Arthur's left eye is on the viewer's right.

## First-time setup elsewhere

Python 3.11+ and a current Node LTS release are required. Tested here with Python 3.12.14 and Node 26.7.0 on Windows. Use Python 3.12 if your platform lacks MediaPipe wheels for a newer Python.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r tools/portrait_puppet/requirements.txt
.\.venv\Scripts\python.exe tools/portrait_puppet/download_model.py
npm ci
.\.venv\Scripts\python.exe tools/portrait_puppet/build.py --input Case1/ArthurPendelton.jpeg --output generated/ArthurPendelton
npm run puppet-viewer
```

On macOS/Linux, use `.venv/bin/python` instead of `.venv\Scripts\python.exe`. Activating the virtual environment also lets you use the requested `python tools/portrait_puppet/build.py ...` spelling.

Installation and the explicit model downloader need internet once. `build.py` never downloads a model, sends a portrait, or accesses a service. Its detector uses the local CPU. The viewer fetches only local package assets and locally bundled code/fonts. For an air-gapped machine, transfer the model and preinstalled dependencies or a compatible wheel cache first.

The model downloader uses Google's versioned Face Landmarker float16/1 bundle, verifies SHA-256 `64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff`, and is safe to rerun. A compatible local model may be supplied with `--model path/to/face_landmarker.task`; its hash is recorded in the output. Upstream model terms still apply.

Direct Python dependencies are pinned in `requirements.txt`; `requirements-lock.txt` records the complete tested environment. `package-lock.json` pins the npm dependency tree.

## Build another portrait

```powershell
.\.venv\Scripts\python.exe tools/portrait_puppet/build.py --input path/to/Portrait.jpg --output generated/Portrait --size 2048
```

Refresh the viewer to discover new packages. It enumerates `generated/*/manifest.json`; there are no Arthur-specific coordinates or paths in the fitting/runtime logic. The catalog defaults to its first package. A link such as `/?puppet=ArthurPendelton` selects by manifest name. Output can go elsewhere for export; move/copy the complete directory into `generated` to preview it.

The pipeline applies EXIF orientation, detects up to ten faces, chooses the largest only when its landmark bounding-box area is at least 1.8 times the runner-up, and rejects faces smaller than 100 source pixels on either axis or 10% of the image's short edge. No face, ambiguous faces, clipped landmarks, unreadable inputs, missing models, and incompatible output directories give actionable errors and exit code 2. It refuses to overwrite an unrelated nonempty directory. Rebuilding an existing V1 package updates its generated files.

The square working image uses proportional Lanczos resizing and transparent padding. There is no crop, face beautification, recoloring, inpainting, or synthesized content. `contentRect` lets the viewer frame the original photograph without its transparent padding. The image is resampled, so "preserved appearance" means unchanged source content and style, not original JPEG byte identity. Neutral rendering applies zero mesh displacement and keeps UVs fixed.

## Output

```text
generated/ArthurPendelton/
  manifest.json
  rig.json
  landmarks.json
  source_normalized.png
  textures/
    portrait.png
  meshes/
    face.json
  debug/
    debug_landmarks.png
    debug_mesh.png
```

The manifest records relative asset paths, source/model hashes, file checksums, source quality measurements, image/content dimensions, versions, and known limitations. Copying this directory is sufficient to distribute a puppet to the viewer; MediaPipe is not needed at runtime.

All XY coordinates and UVs use the normalized square image, with top-left origin, X rightward and Y downward. Landmark Z is MediaPipe relative depth scaled like X, not a measured 3D coordinate. Semantic landmark groups include contour, jaw, nose, brows, inner/outer mouth, upper/lower lids, and optional irises. Mesh vertex order is independent of landmark IDs; use `landmarkVertexIndices` to map them. The Delaunay mesh covers the face plus surrounding photographic support, with pinned outer edges. All triangles have positive signed area.

## Architecture and rig contract

| Module | Responsibility |
| --- | --- |
| `pipeline/landmarks.py` | CPU MediaPipe analysis, dominant-face selection, semantic groups, quality gates |
| `pipeline/normalize.py` | Image reading, EXIF orientation, square normalization, coordinate transform |
| `pipeline/mesh.py` | Landmark/support vertices, deduplication, deterministic Delaunay triangles, UVs |
| `pipeline/rig.py` | Portrait-independent fitting of displacement fields and eye/mouth controls |
| `pipeline/serialize.py` | PNG/debug assets, versioned JSON, provenance and checksums |
| `build.py` | CLI orchestration and staging before publishing files |
| `NoirRig.ts` | Shared parameter contract, clamping, neutral values, package types |
| `MeshDeformer.ts` | Pure CPU geometry updates, independent gaze attenuation, foldover protection |
| `NoirPuppet.ts` | Asset loading, PixiJS/WebGL rendering, resize/cleanup, mesh overlay |
| `animation.ts` | Procedural speech envelope, blink timing envelope, subtle idle motion |

| Parameters | Range | Neutral | Meaning |
| --- | --- | --- | --- |
| `headX`, `headY`, `headRoll` | -1…1 | 0 | Screen-space horizontal/vertical warp, roll |
| `eyeX`, `eyeY` | -1…1 | 0 | Small iris-centered gaze warp |
| `eyeLOpen`, `eyeROpen` | 0…1 | 1 | Independent lids: 0 closed, 1 source aperture |
| `browL`, `browR` | -1…1 | 0 | Positive raises the brow |
| `mouthOpen` | 0…1 | 0 | Upper lip up, lower lip down, subtle jaw displacement |
| `mouthWidth` | -1…1 | 0 | Positive widens the mouth |
| `breathe` | 0…1 | 0 | Small upward torso displacement |
| `bodySway` | -1…1 | 0 | Small horizontal torso displacement |

Positive X is screen-right; positive Y is screen-down; positive roll is clockwise. Gaze is relative to the photographed gaze, which is not necessarily straight ahead.

The rig stores normalized displacement fields for every mesh vertex. Eye-open fields represent **closure**, and runtime uses `1-eyeOpen`. Eyelid vertices and enclosed iris vertices approach a shared, tilted eye centerline; surrounding skin follows with a taper. This is not whole-eye vertical scaling. Closing an eye suppresses gaze only on that eye. The surviving approximately 3% aperture avoids zero-area triangles; the triangle guard may retain slightly more aperture.

Mouth fields are fitted from detected lip surfaces, the inner-mouth seam and jaw; adjacent vertices follow distance-weighted falloff. There is no mouth cavity or added teeth. Head X/Y are intentionally conservative 2D illusions, not calibrated yaw/pitch angles or 3D rotations. Each head axis remains below 8 pixels of displacement on a 2048 canvas. Roll is nominally capped at 1.2 degrees before falloff. Idle drives much smaller values.

The runtime computes signed triangle area along the neutral-to-requested deformation and scales the combined motion if necessary to prevent folding. The viewer shows the applied percentage. Individual or combined controls can therefore produce less motion at an extreme; sliders show requested values. Every frame is recomputed from rest, preventing drift.

## Verification

```powershell
.\.venv\Scripts\python.exe -m pytest -q
npm test
npm run build
npm run test:browser
```

Build Arthur before running the integration tests. Browser tests use installed Google Chrome, render with software WebGL for reproducibility, and save screenshots under `test-results/`. They reuse a running viewer or start one. The Python test temp directory is `.pytest-tmp` inside this workspace. `npm run build` produces a static, offline-capable bundle in `dist/`, including generated packages. Serve that directory over local HTTP rather than opening `index.html` as a file URL.

Tests cover invalid input, no face, dominant/ambiguous/small faces, exact normalization composition, a mirrored portrait through the actual detector/fitter, deterministic mesh generation, file checksums, neutral return, all rig parameters, eyelid independence, upper/lower lip direction, jaw motion, pinned edges, head limits, corrupted assets, 200 combined-control samples, animation bounds, browser controls, local-only requests, error states, and mobile overflow.

Read [the visual review and Milestone 2 plan](docs/NOIR_PUPPET_V1_REVIEW.md) before judging this as a finished talking character.

Upstream implementation references: [MediaPipe Face Landmarker Python guide](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker/python), [Google's Face Landmarker model bundle](https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task), and [PixiJS v8 mesh guide](https://pixijs.com/8.x/guides/components/scene-objects/mesh).
