# Stage 4d: the picture audit (one auditor for each case)

The owner asked for this: before a built case goes to the owner, an auditor who did not make the
pictures looks at every one of them for two things. The launching message gives NN.

1. **Is anything in the picture weird?** A player will see it on a phone and stop believing the
   picture.
2. **Does any picture the player sees before the ending give a secret away?**

You make no pictures and you change no file except your report,
`drafts/caseNN/build/art-audit.md`. Never commit or push. Do not call any image or language model:
the audit is your own eyes, with the Read tool.

## What to read first

- `worker/src/cases/case_0NN.ts`: who the killer is (`killerId`), each suspect's `secret` and
  `truthPayload`, the exhibits (`crimeScene.clues`), `scene`/`scenes` (hotspots and `extras`),
  `opening`, `finale`, and each suspect's `description`.
- `drafts/caseNN/build/looks.md`: how each person and place was meant to look.
- `drafts/caseNN/backbone.md`, the solution and "For the builders" only, so that you know what a
  give-away would be.

## The pictures

Every picture file under `CaseNN/` (portraits, `Crimescene*.png`, `scene/` and `scene2/` with the
panoramas and close-ups, `open/`, `finale/`) and Conan's outfit picture
`game/public/art/partner/case_0NN.webp`. List them with `find` and audit every one; your report
has one row for each file.

The files are large. Do not Read the originals. With ImageMagick make copies in
`/tmp/claude-0/s/245386682188/scratchpad/auditNN/`:

- each picture at about 1,400 pixels on its long side, and Read it;
- then **crops at full resolution** of every hand, every foot, every face, every place two people or
  a person and an object touch, and anything you doubted in the small copy. A hand that looks
  right at 1,400 pixels is often wrong at full size: always crop hands;
- a panorama (4096 by 2048) in four overlapping crops across its width, plus the whole at 2,000
  pixels. The stretched top and bottom of a panorama are how the format works and are not a fault;
  the two side edges must join.

## What counts as weird

Look for each of these, in every picture, and say "none" only after looking:

- **Bodies:** the number of fingers; fused, boneless or over-long fingers; two left hands; a hand
  with no arm or an arm with no owner; a wrist, elbow, knee or neck bent a way it cannot bend; feet
  or shoes of the wrong size or pointing the wrong way; a head too large or small for its body;
  eyes that look in different directions; teeth; ears; hair that grows into a hat or a collar; a
  face that melts in the background crowd.
- **Things in people's hands:** a held thing that floats, passes through the fingers or is
  gripped by nothing; a telephone cord that goes nowhere; a cup with no handle where one was
  gripped; spectacles with a missing arm.
- **Physics and space:** things that float or lean without support; a shadow or reflection that
  disagrees with the light or shows something that is not there; a chair or table with the wrong
  number of legs or legs that do not reach the floor; a door that could not open; stairs that go
  nowhere; a perspective that bends; objects melted into each other; liquid that does not lie
  level.
- **Repeats:** the same face twice in one picture; a person or object doubled.
- **Lettering:** any writing a player could read, and any made-up letters large enough to notice
  as nonsense (the rule for these cases is no readable lettering at all).
- **Period and place:** something that could not be in that year or place.
- **Room above the head:** run `cd game && npx tsx scripts/headroom-check.ts ../CaseNN/<each portrait>.png`
  and give its figures. A portrait whose hair or hat is within a tenth of the picture's height of
  the top edge, or is cut off by it, is a finding: it is made again, not patched with a band.
- **The same person, the same room:** does each suspect in the closing comic look like their
  portrait; does the victim keep one look; does the room in the panorama match the scene
  photograph and the close-ups match the objects in the panorama.
- **Against the case file:** anything drawn that contradicts an exhibit, a hotspot line or an
  `extra` (a lamp on that the exhibit says is off, a key on the wrong side of a door, a clock
  showing a time).
- **Taste:** gore, a wound, a weapon touching anyone, or the body where the case says it is not
  shown.

## What counts as giving a secret away

The pictures a player sees **before the ending** are the portraits, the scene photographs, the
panoramas, the close-ups, the cold open (`open/`) and Conan's outfit picture. In those, report:

- anything that shows or implies who did it, how, when or why;
- anything that shows the substance of any suspect's `secret`;
- a portrait that makes the killer look guiltier, harder or shiftier than the other four, or one
  innocent look so harmless that the five are not on a level;
- a suspect's recognisable face or dress in the cold open (only the line-up may show them);
- an object in a room that the solution turns on, drawn so that it stands out more than the
  exhibit's words do, or an object that should not yet be there;
- anything that clears a suspect or sends suspicion to one that the written case does not.

The closing comic (`finale/`) is shown after the case is solved and is meant to show the killer:
there, report only weirdness, taste, and a wrong face.

## The report

`drafts/caseNN/build/art-audit.md`:

1. A table, one row for each file: file, what it shows in six words, **verdict** (`sound`,
   `minor`, `remake`), and the fault in one plain sentence saying where in the picture to look.
   `remake` means a player would notice it or it gives something away; `minor` means it is there
   but most players would not see it.
2. "Secrets": every give-away found, or a plain statement that there is none, with what you
   checked.
3. "Remakes proposed", worst first: for each, what to change in the prompt in one sentence.
4. How many pictures, how many crops you looked at, and anything you could not judge.

Be strict and be honest: do not pass a picture you did not crop, and do not invent a fault to
have something to report. Final message, at most 10 lines: the counts by verdict, the worst
three faults, and whether any picture gives a secret away.
