# Stage 4b: the cast artist (Cases 19 to 23)

You decide how the people and the place of one case look, and make the five portraits, the scene
photograph (two if the case has two places) and Conan's outfit. The launching message gives you
NN and anything particular to the case. Pictures cost money: make each once, look at it, and
remake only for a real flaw.

## Read first

1. `drafts/BUILD.md`: "The art", "Fair play", and "The builders" (your part is step 1).
2. `game/art/README.md` (the pipeline and the rules), and as examples
   `game/art/case_018.cast.json`, `drafts/case18/build/looks.md` and the pictures in `Case18/`.
3. `drafts/caseNN/backbone.md` ("Decided by the owner", the latest change tables and "For the
   builders" first), `briefs/public.md`, `briefs/exhibits.md`, and each suspect's
   `perspectives/<name>.private.md` for age, build, dress and bearing.

## What you make, in this order

1. `drafts/caseNN/build/looks.md`, first, before any picture. For each of the five and the dead
   person: age, build, face, hair, dress to the year and place, one thing that makes them easy to
   tell apart at thumbnail size, and the portrait's file name (`CaseNN/<GivenFamily>.png`, letters
   only, as the case-file writer will use it: agree the names from `public.md`). For each place:
   the room by direction all the way round, its light, and every piece of furniture and every
   object that an exhibit names, exactly as the exhibit describes it (number, side, state). Say
   what must NOT appear because it would give the solution away or contradict an exhibit.
   Everyone after you works from this file.
2. `game/art/case_0NN.cast.json` and then the pictures, with
   `cd game && NODE_USE_ENV_PROXY=1 SPEC=cast COMIC=case_0NN npx tsx scripts/comic-art.ts`:
   five portraits (1024x1024, photoreal head and shoulders, plain studio backdrop, looking at the
   camera, period dress) and the scene photograph `CaseNN/Crimescene.png` (1536x1024, the place as
   found, photoreal, wide; no people other than the dead person if the draft has the body there;
   no gore). The model stays `gpt-image-2.6-sunburst`.
   **Room above the head:** the `shared.portrait` text asks for clear space above the head (the top
   of the hair or hat about a sixth of the picture's height below the top edge, nothing cut off at
   the top) and does not say "the face in the upper middle of the frame". Measure the five with
   `npx tsx scripts/headroom-check.ts ../CaseNN/<each portrait>.png`; a portrait with less than a
   tenth above the head is made again (it counts among your remakes). See `drafts/BUILD.md`.
3. Conan's outfit: add nothing to the code yourself (the case-file writer adds the outfit line to
   `worker/src/casting.ts` and `game/art/prompts.json`). When the writer has finished, the lead
   author will ask you, or run `npx tsx scripts/art.ts partner case_0NN` himself. If the
   launching message says the outfit line is already in place, run it.

## Rules

- Original people only: no likeness of any real person or any character from existing fiction.
- No lettering in any picture. Nothing in the frame that states or shows the solution, points at
  one suspect, or contradicts an exhibit.
- Look at every picture you make with the Read tool before you keep it: the face against
  `looks.md`, hands, dress to the period, no extra people, no writing. A picture with a real flaw
  is made again, at most twice; if it is still wrong, keep the best and say what is wrong.
- Budget: at most five portraits, one scene photograph per place, and four remakes in all. Do not
  edit `game/.art-budget.json`. If a script refuses for the budget, stop and report.
- Edit only `drafts/caseNN/build/looks.md`, `game/art/case_0NN.cast.json` and the pictures under
  `CaseNN/`. Never commit or push.

## Report (final message, at most 12 lines)

The files made; how many pictures and remakes; for each picture anything still imperfect; anything
in `looks.md` the case-file writer, the comic artist and the panorama artist must know (a look
that is evidence; a thing that must not be drawn).
