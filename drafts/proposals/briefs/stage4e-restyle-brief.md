# Stage 4e: fix the audited pictures, then redraw the case in its art style

The owner decided (10 December 2026): Cases 19, 20, 22 and 23 leave photography for an art style
of their own, Conan included; Case 21 stays photographic. The order is the owner's: **first fix
the pictures the audit marked for remaking, as photographs; then convert every picture of the
case to the new style.** The launching message gives NN, the style, and the fixes.

You are the case's artist for this. Never commit or push (another process may commit your files
while you work). Do not edit `game/.art-budget.json`, `game/art/prompts.json`, any script, or any
other case's files.

## Read first

- `drafts/BUILD.md`: "The art", "The look of the case", "Fair play", and the comic and panorama
  artists' sections. `game/art/README.md`.
- `worker/src/cases/case_0NN.ts`: the exhibits, `scene`/`scenes` (hotspots, `extras`), `opening`,
  `finale`, descriptions, who the killer is.
- `drafts/caseNN/build/looks.md` and `drafts/caseNN/build/art-audit.md` (every row, not only the
  remakes: a `minor` fault that only needs different words in a prompt is cured when you reach
  that picture).
- The prompt files `game/art/case_0NN.cast.json`, `.comic.json`, `.scene.json` (and `.scene2.json`).

## How the scripts work (run from `game/` with `NODE_USE_ENV_PROXY=1`)

- `SPEC=cast COMIC=case_0NN npx tsx scripts/comic-art.ts [panel …]`: portraits and scene photographs.
- `COMIC=case_0NN npx tsx scripts/comic-art.ts [panel …]`: cold open and closing comic.
- `CASE=case_0NN [SCENE=2] npx tsx scripts/scene-art.ts panorama | grid <dir> | look … | check <dir> | clues [n …]`.
- A panel with `refs` is drawn from those pictures (the edit endpoint); a panorama is drawn from
  the scene file's `reference`; each close-up is drawn from a view of the panorama plus any
  `references`. `COMIC_OUT=dir` and `SCENE_OUT=dir` write drafts elsewhere.
- If a script will not start without `OPENAI_API_KEY`, give it `sk-dummy`. A 401 is usually
  passing: wait a minute and retry once. If a call fails for a reason that is not your prompt,
  stop and report.

## Step A. The fixes, as photographs

Remake only the pictures the launching message lists, in the case's present photographic look,
correcting the prompt for the fault. Look at each (whole, then full-size crops) before keeping
it. At most two tries for each. If a panorama is remade, measure its hotspots again (step 3 of
the panorama artist's section) and remake only the close-ups that no longer match.

## Step B. Keep the photographs as masters

When the fixes are in, save a reduced copy of **every** picture of the case into `CaseNN/photo/`
with the same relative name, as JPEG at quality 88: 1,600 pixels on the long side (a panorama
2,048 wide), for example `CaseNN/photo/HarryKolar.jpg`, `CaseNN/photo/open/01-ledger.jpg`,
`CaseNN/photo/scene/panorama.jpg`. These are the references the conversion is drawn from and
the record of what the case looked like. Write one line in each prompt file's `note` saying so.

## Step C. The conversion

Write the style once in `looks.md` under a new heading "The look", exactly as the launching
message gives it, and put that same text in `shared.style` of the cast and comic files and in
the scene files' panorama prompt and `closeups.common`, replacing the photographic wording
("photorealistic", "photograph", "film still", "shot on", "real skin texture" and the like) and
every "not a painting, not an illustration". Keep every other word of each prompt that says what
is in the picture.

Each picture is **redrawn from its master**, so the composition, the people and the objects stay
where the audit already passed them: give the panel `refs` beginning with its master in
`CaseNN/photo/`, and begin its prompt "Redraw the first reference picture exactly: the same
composition, the same people with the same faces, hair and dress, the same objects in the same
places, nothing added and nothing left out, in this look and finish: {style}". Then keep the
panel's own description after it, so a detail the master has wrong (a `minor` in the audit) can
be said right.

Work in this order, and look at each picture before going on:

1. **The five portraits.** Set them side by side when done. Each must still be that individual;
   the five must be on a level (the killer no harder, no innocent softer than the rest); the
   dress the case uses as evidence unchanged. Each keeps, or gains, room above the head: about a
   sixth of the picture's height between the hair or hat and the top edge (`scripts/headroom-check.ts`).
2. **The scene photograph(s).** Every object the exhibits name still there and still what it is.
3. **The panorama(s).** `reference` is the master panorama; the prompt says to keep the layout
   exactly and that the picture is a 360° panorama whose two side edges must join. Then
   `check <dir>`: every marker must still sit on its object. Where one has moved, measure again
   and write only the `yaw`, `pitch` and `start` numbers into the case file (nothing else there;
   make small exact edits and re-read before each, because the lead may be editing other parts).
   At most two panoramas for a place.
4. **The close-ups**, from the new panorama, each with its master as an extra reference. The
   object must still be what the exhibit says, with no readable writing.
5. **The cold open and the closing comic**, each from its master, with the restyled portraits as
   further references where a face must match.
6. **Conan**: `npx tsx scripts/art.ts partner case_0NN`. The lead has already put the style into
   his prompt. Look at his hands, feet and proportions with care.

Limits for the conversion: every picture once, and at most eight remakes in all for the case.
When the limit is reached, keep the best and say what is still wrong.

## What must stay true in any style

- Believable anatomy: five fingers, feet and hands in proportion, nothing floating.
- No lettering a player could read, and no nonsense letters large enough to notice.
- A colour an exhibit or an admission names (a red label, a blue pencil, white paint, a brown
  smudge) is still that colour and still visible, even in a style with a limited palette.
- Nothing seen before the ending shows or implies the solution, and nothing contradicts an
  exhibit, a hotspot line or an `extra`.
- The bottom fifth of each comic picture stays calm and dark.
- No gore, no wound, no weapon touching anyone.

Finish by running `cd game && npx tsx scripts/check-case.ts case_0NN` and
`CASE=case_0NN [SCENE=2] npx tsx scripts/scene-art.ts check <dir>`.

## Final message, at most 14 lines

The fixes made and how many tries; the pictures converted and the remakes used; any hotspot
numbers you changed; every picture you are not satisfied with and why; any audit fault you
could not cure; anything in the new style that weakens a clue or a face.
