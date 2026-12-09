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
