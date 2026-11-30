# Arthur: movement and speech preview

**Updated 17 September:** The whole-mouth patch renderer described in the original implementation notes below has been replaced by a continuously deforming mouth mesh. The audio workflow and rebuild commands still apply. See [the current implementation](ARTHUR_CONTINUOUS_MOUTH.md) for geometry, fixed textures, slow playback and current limitations.

Use **Play sample line** beneath the portrait to hear Arthur and see speech-driven mouth poses. Native audio controls support pause, seek and replay. **Neutral** stops and rewinds the audio, removes speech poses and restores the default player-facing expression. Selecting a different portrait stops playback. **Talk Test** remains a silent procedural test; it does not claim to match words.

The demo line is: “Please, believe me. I was in the library when the lights went out. Who opened the study door? I never saw his face.”

## What changed

Idle and talking now move the head and torso together with restrained sway, small nods during speech and occasional blinks. The irises hold a fixation, make short small shifts, and settle again; they no longer stay locked at one position throughout a performance. Neutral still restores direct eye contact with no movement.

Four new GPT Image plates supply open AH, spread EE, rounded OO and teeth-on-lip F/V shapes. Together with the closed neutral pose they produce five mouth poses. The open pose exposes a substantially larger cavity and includes adjacent jaw/cheek skin. Each patch is registered to the neutral landmarks, colour-adjusted at its outer boundary, and rendered through a common feathered mask. The package now contains 30 layers.

The local Windows voice supplies audio and SAPI viseme cues in the same synthesis pass. The output format is explicitly 16 kHz mono PCM to keep `AudioPosition` and WAV time consistent. The browser samples those cues using `HTMLAudioElement.currentTime`, with short transitions between poses. This handles pause and seek without a second clock drifting away from the recording. P/B/M and silence close the mouth; vowels and consonant groups select appropriate authored poses.

The mapping uses Microsoft's [System.Speech viseme IDs](https://learn.microsoft.com/en-us/dotnet/api/system.speech.synthesis.speechsynthesizer.visemereached?view=netframework-4.8.1). Several sounds share a pose: this is a five-pose lip-sync prototype, not a full anatomical model of every phoneme.

## Rebuild

The saved WAV and timing JSON work offline on every viewer platform. Recreating this particular synthetic sample requires Windows PowerShell and an installed US-English voice:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File tools/portrait_puppet/build_speech.ps1
.\.venv\Scripts\python.exe tools/portrait_puppet/build_layered.py --recipe assets/puppets/ArthurPendelton-v2/recipe.json --output generated/ArthurPendelton-v2
npm run puppet-viewer
```

Pass `-Text 'A different line.'` and optionally `-Voice 'Microsoft David Desktop'` to rebuild matching audio and timing. The synthesizer must be able to access the installed Windows voice engine. No speech service or API key is used. The runtime never synthesizes speech or sends text/audio to a server.

New source plates: `assets/puppets/ArthurPendelton-v2/mouth-{aa,ee,oo,fv}.png`. Prompt set and generation mode: `speech-prompts.json` in that folder. These were produced with the built-in GPT Image tool, using `neutral-player.png` as the edit target. The saved sample lives in its `speech/` subfolder and is copied into the generated package.

## Remaining limits

The Windows voice is a synthetic test voice, not a finished performance for Arthur. Five shared mouth poses give visible articulation but do not model tongue placement for every consonant. Brief crossfades can soften mouth detail, and extreme poses can still reveal lower-face texture differences. Head motion remains a small 2D movement rather than a reconstructed 3D head turn. Better eyelid/glasses matting from the earlier review remains separate work.

Replacing the demo with a recorded actor requires timings aligned to that exact recording; editing the transcript alone cannot create synchronization.

## Verification

15 Python tests, 20 TypeScript tests and 4 browser tests pass. TypeScript compilation and the production build pass; the existing approximately 518 kB bundle-size advisory remains. The speech browser case was rerun after moving the playback button beside the portrait controls. Tests cover audio duration/cue bounds, closed consonants, distinct vowel shapes, normalized pose blending, deterministic seek, paused articulation, replay, audio completion, neutral reset and stopping playback on package change.

Rendered evidence: [open vowel](qa-speech/speech-aa.png), [rounded vowel](qa-speech/speech-oo.png), [spread vowel](qa-speech/speech-ee.png), [audio-timed pose](qa-speech/speech-timed.png).
