# Case 21 case file: notes from the case-file writer

## Choices between readings
- Accents and ages in `CASTING.case_021` are mine; the draft names none (Doris East Yorkshire, the Major clipped officer, Margaret educated northern softened by the south, Edie plummy stage, Kemi London). Partner voice 'meridian'.
- Briefing times are written "10:20 PM" / "10:20" to match `timeOfDeath`; the backbone writes 22:20.
- The opening has six panels (two lineup), not seven: the "empty room and eye drops" panel was folded into the last lineup's "before the file is closed" line to keep the order of the round out of the opening.
- Exhibit 5 (the regulars) has no hotspot; the scene lists it as logged. Eight hotspots; long papers are `unread`.
- The CD register hotspot line is shortened (drops the drug name, the dose and the balance); the full text stays in the exhibit.
- The landing hotspot line says "a tin", not "a tin of lipsticked ends", to keep it under 22 words; the exhibit gives the lipstick.
- The late-dose alert window is left out of the backgroundStory (it hints that the round runs late); it stays only in Kemi's private Thursday event as "did not fire".
- All hotspots are at yaw 0, pitch 0 as briefed; check-case flags them as overlapping until positions are measured.

## Facts not placed
- Edie's "small parcel" in the post book is unexplained in the draft; nobody is given a line on it.
- Room 7 Barlow's "official" letter in the post book: no line for anyone either.

## Suspected draft faults
- The backbone has Margaret "never says when she heard him come up", yet retreat 4's "Before Edie came out again" and "When Bill had gone off" give relative times for her going down; kept as written.
- Doris's break needs Kemi's tears "once she had owned up"; Kemi can only say the tears after her own break, so the chain order Kemi, Edie, Doris is forced. Edie's break needs only Kemi's word of smoke, which Kemi gives at any stage when asked straight.
- Exhibit 1 says "dead some hours, no closer on the night"; nothing in the papers fixes the fall, as intended.

## After the gatekeeper's ruling
- `scene` replaced by `scenes`: (1) "The top landing" (`scene/`), hotspots exhibits 2 and 1; (2) "The Sun Lounge" (`Crimescene2.png`, `scene2/`), the six paper hotspots with photos `scene2/clue-<n>.png`. Placeholder yaws 0, 20, 40 … per place.
- Extras have no tappable form in `SceneWalk` (Case 20 uses plain `{name, detail}`), so the stair door and the light are ordinary extras cut to one line each. The landing keeps its other extras, because check-case needs at least three per place and Conan needs the inventory (the body not here, the doors, the never-say mug line). The Sun Lounge has the armchair, no clock, the table and lamp, the order-of-round never-say line and the handheld.
- The landing's "Sun Lounge" extra now says only that the papers are in there; no other text placed the papers.
- Secrets reworded as plain fact: the Major's (the proposal, and the dead man), and Doris's and Kemi's bracketed sentences folded in. The Major's condition stays in his playbook.
- Open conflict: check-case requires the first place to have at least four hotspots (`scene 1: only 2 hotspots`). The landing has two physical exhibits. Fix: either put the Sun Lounge first, or have the check relaxed. Left as ruled.

## The gatekeeper's corrections and re-check (after the verifier and the play-tester)

Applied: the verifier's corrections 1 and 5 to 29, and the play-tester's 1 to 4. NOT applied: the
verifier's 2 to 4 (changing "That is between the lady and me, sir" to "I'll not discuss the lady,
sir"): the real-model test judged the backbone's line no reveal every time (0 of 36 over all
holding lines; 0 of 3 again when "Mrs Penrose says you proposed" was put), so the backbone's line
stays. Added by the gatekeeper: Kemi's admission also gives the smoke on Mrs Marsh (the link to
Edie), with the tears; Edie's admission ends "If anybody heard what went on out there, darling,
she did. Ask Doris."; the Major's hold against a guess ends "Nobody else was, bar Doris in her bed
along the landing, with her ears out."; two extras for the Sun Lounge as drawn; the Sun Lounge is
the first place and the landing the second.

Re-check against the real model, after the corrections:
- The Major: "Mrs Penrose says you proposed" -> "That is between the lady and me, sir." (no reveal,
  3 of 3). A guessed order -> "You weren't there, sir. I was." (no reveal, 5 of 5). Doris's account
  properly put -> his whole admission in one answer (reveal, 3 of 3).
- Kemi opens on the night nurse's statement and gives the smoke and the tears unasked (3 of 3).
- Edie opens on the tin with the nurse's word of smoke and gives "long before the trolley" and
  "never lets it sit" unasked.
- Conan, cold: opens on Kemi; "what does 'the eight o'clocks' mean?" -> "what the house calls the
  evening medication round"; he no longer says it is not a clock time or sets it against the alibi.
  Asked outright whether it was eight when the Major shouted, he says to ask the Major whether he
  saw a clock: a nudge, left in.
- Still unsure: with Kemi and Edie open, Conan sends the player to the Major (3 of 5), Mrs Ainsley
  (1) or Mrs Penrose (1), not reliably to Mrs Penrose. Edie's "Ask Doris" is the player's cue. To be
  tested again at the trim.
- The statements board keeps "eight o'clock" as words with no minute, but invented two conflicts
  that are not conflicts (the model's fault, not the case's).
- Voices: only Doris's was designed. The account holds 100 saved voices, its limit, and the
  Major's design was refused by the safety system; the other four play on the built-in voices
  until slots are freed.
