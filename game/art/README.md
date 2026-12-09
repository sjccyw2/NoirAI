# Giving a case its cold open, scene walk and closing comic

Case 1 is the worked example. Read these before starting on another case:

- `worker/src/cases/case_001.ts`: the `opening`, `scene` and `finale` blocks.
- `game/art/case_001.comic.json` and `game/art/case_001.scene.json`: the prompts its art was made from, and the notes on what went wrong along the way.

## What a case needs

For case N (`case_00N`, art folder `CaseN/`):

| Piece | Text, in `worker/src/cases/case_00N.ts` | Art |
|---|---|---|
| Cold open | `opening`: 5 to 7 panels, each `{ image, caption, say }` | `CaseN/open/*.png`, upright 1024x1536 |
| Scene walk | `scene`: panorama, start view, greeting, hotspots, extras | `CaseN/scene/panorama.png` (4096x2048) and one square close-up per hotspot |
| Closing comic | `finale.panels`: 4 to 6 panels, each `{ image, caption, say }` | `CaseN/finale/<prefix>-<n>.png`, upright 1024x1536 |

The prompts go in `game/art/case_00N.comic.json` and `game/art/case_00N.scene.json`, in the same shape as Case 1's. Put the three blocks after `killerId` and before `globalTimeline`, as Case 1 does. Change nothing else in the case file.

Write everything the player reads or hears in the case's language (`languageFor` in `worker/src/casting.ts`: Case 11 is Hong Kong Cantonese, Case 12 is Mandarin, the rest are English). Prompts for the image model are always in English.

## The cold open

It shows the world, the victim alive, the discovery and the five suspects. It never shows the murder.

- Use public facts only: `introText`, `summary`, the `crimeScene` fields and each suspect's name, role and description. Nothing from `secret`, `truthPayload`, `motive`, `timeline`, `postGameReveal` or `globalTimeline`.
- It must not point towards or away from anyone. Introduce all five suspects together, by role, in one breath.
- A panel whose `image` is `'lineup'` shows the five portraits and needs no art. Use it once to introduce the suspects and once at the end ("One of them did it.").
- `caption` is the few words lettered on the picture: at most 44 characters (20 in Chinese).
- `say` is what the narrator reads. Short sentences. Write numbers and times as they are spoken ("eighteen eighty-five", "a quarter to midnight"). The whole opening is 90 to 150 words (150 to 320 Chinese characters), about 45 seconds.
- End on a line that hands the case to the player, who is "detective".

## The scene walk

The player stands in the middle of the crime scene, looks around, and taps markers. Conan says one line per marker and the exhibit goes into the case file.

- One hotspot per exhibit, at most nine. `clue` is the index into `crimeScene.clues`. Each needs something to tap on in the room.
  - A physical exhibit is itself.
  - A report, a log or a witness's account needs a carrier that belongs in the room: a sheet of paper on the desk, a screen, a constable or guard at the door who tells Conan. Case 1 does this for the surgeon's report and the corridor guard.
  - A long paper the detective must read for themselves (a register, a log) gets `unread: true` on its hotspot: Conan says what it is and sends the detective to the case file, and its text is kept out of his instructions at the scene.
  - If a case has more than nine exhibits, or one has no sensible carrier, leave it without a hotspot. The case file lists it as logged for the detective.
- `line` is what Conan says, word for word. It carries that exhibit's facts, all of them, and nothing else: no theory, no hint at who. He is warm and quick and calls the detective "boss" (use the form of address the case's own language would). At most 45 words (110 Chinese characters).
- `label` is the marker's name: at most 32 characters (14 in Chinese). It must not give away more than a glance would ("Crumpled paper", not "IOU from the gaming club").
- `extras` is everything else in the room Conan may talk about, and all he may say about it. Cover whatever is prominent in the panorama: the body, the way in and out, windows, furniture. The scene is a closed list: anything not in the hotspots or extras is "nothing that helps us".
- No line or extra may contain solution text. Do not use `backgroundStory` word for word.
- `greeting` is one or two short sentences. `start` is where the player is looking on arrival: towards the body or the heart of the room.

### The panorama

`CASE=case_00N npx tsx scripts/scene-art.ts panorama` sends the prompt with the case's `Crimescene.png` as the reference, at 3840x1920, heals the left-right join and resizes to 4096x2048.

- Start from Case 1's panorama prompt and keep its wording about the projection ("full 360 x 180 degree equirectangular panorama", the edges joining, the camera at eye height in the middle of the room).
- Keep the model as `gpt-image-2.6-sunburst`. The `flare` model draws a wide-angle picture, not a true panorama.
- Name every exhibit in the prompt and say where it is. Spread them round the room, at least 10 degrees apart, between 65 degrees below the horizon and 30 above. Nothing important straight up, straight down or on the join behind the camera.
- Ask in so many words for bare wall and floor at the left and right edges of the image, or furniture ends up cut in half on the join behind the camera.
- Say what must not be there. If a clue says "the only glass", the prompt says no second glass, bottle or cup, and you check.
- Keep the look of the case's own scene photograph. Keep the body as that photograph has it, with no gore.

If one detail of an otherwise good panorama is wrong (a picture frame showing the wrong people, say), repaint only that detail instead of making a new panorama: the `guard` block in the scene JSON edits a crop and pastes it back through a feathered mask, and works for any detail, not only a guard. Case 2 uses it for a photograph.

Then look at it before going further:

```
CASE=case_00N SCENE_OUT=<draft folder> npx tsx scripts/scene-art.ts panorama
CASE=case_00N SCENE_OUT=<draft folder> npx tsx scripts/scene-art.ts grid <folder>
```

`grid` writes the panorama with a yaw and pitch line every 10 degrees (labelled every 30), four full-detail strips, and seven phone-sized views. `view-yaw180.jpg` shows the join. Check that the room is one continuous room, that straight things look straight in the phone views, that every exhibit is there once, and that nothing contradicts a clue. Make another take if not; three takes is usually enough. `look <yaw> <pitch> [fov] [file]` gives one phone view of any direction.

### Hotspots and close-ups

Read each exhibit's yaw and pitch off the grid strips: yaw 0 is the middle of the image and positive is to the right; pitch 0 is the horizon and positive is up. Put them in the case file, then:

```
CASE=case_00N npx tsx scripts/scene-art.ts check <folder>
```

It marks each hotspot on the panorama and writes a phone view centred on each one. Every circle should sit on its object. Adjust and repeat.

The close-ups are made from the panorama itself: each entry in `closeups.clues` has a `view` (yaw, pitch and a field of view of 25 to 45 degrees) that is cut out of the panorama and sent as the reference, so the photograph shows the same object in the same place. Name the file `clue-<clue index + 1>.png`. `scene-art.ts clues [n …]` makes them; `n` counts entries in the list.

### More than one place

A case can have more than one place to walk. Give `scenes: [ … ]` in place of `scene`: each entry
is a scene as above, plus a `name` for its key ("The ballroom"), a `place` as Conan would say it
("the ballroom of Ca' Zanardi") and, if it has a photograph of its own for the case file, a
`still`. Every exhibit belongs to one place; exhibit numbers run through the whole case. The
second place's art goes in `CaseN/scene2/` and its prompts in `art/case_00N.scene2.json`; run
`scene-art.ts` for it with `SCENE=2`. All places are open from the start, and at each Conan is
given that place's inventory and nothing from the others.

## The closing comic

It shows what really happened, in order, as the killer's `postGameReveal` and the `globalTimeline` tell it.

- 4 to 6 panels, 90 to 150 words in all. The last caption lands the point.
- The killer's face must be the face in their portrait. Send the portrait as a reference and say so in the prompt.
- Show the act without gore: the hand at the glass, the figure in the doorway, the moment before or after. The image model refuses graphic violence.
- Never ask for a wound, blood, a weapon touching a person, or a person sitting alone with a weapon in their hands, in any picture: the request is refused outright. A weapon lying on a shelf or held low at the side passes. Where an exhibit is a wound (powder burns, a bruise), put the marker on the body or the clothing and let Conan's line carry the detail.
- The file names must not be guessable, because the pictures are published with the site and only their names keep them from being looked up early: `finale/<five random lowercase letters and digits>-<n>.png`, one new prefix per case.

## Making the comic pictures

`COMIC=case_00N npx tsx scripts/comic-art.ts [panel …]` reads `game/art/case_00N.comic.json`. `COMIC_OUT=<folder>` writes drafts there instead of into the case's folder.

- `shared` holds pieces of prompt used by several panels: the look, the framing rules, the room, and one description per recurring person. A panel uses one as `{name}`.
- **Look.** Describe the look of the case's own `Crimescene.png` and portraits, and send `Crimescene.png` as a reference for it. Every case has its own look; do not copy Case 1's sepia.
- **Framing.** Copy Case 1's `frame` piece: upright 2:3, the subject in the middle, faces away from the edges, the bottom fifth calm and dark because the caption sits there, and no lettering of any kind in the picture.
- **People.** For a suspect, send their portrait and write "exactly the person in the reference portrait", then describe them. For the victim, use the scene photograph. For anyone who appears in more than one panel, make one panel first and use it as a reference for the others (`refs` may name another panel's file).
- At most four references per panel.
- `refs` are always read from the repository, so a draft made with `COMIC_OUT` cannot be used as a reference until it has been copied into the case's folder.

Look at every picture at full size before keeping it. Reject it if a face does not match its portrait, a hand is wrong, there is lettering, there is an extra person, the bottom fifth is busy, or it shows something that contradicts the case (a second glass, a weapon that was never there). A second or third take usually fixes it; if it does not, change the prompt.

## Checking

```
cd game
npx tsx scripts/check-case.ts case_00N
```

This checks the text and the files for one case: lengths, picture sizes, hotspot positions, the unguessable file names, and that no solution text has reached the opening or the scene. It needs no key and reads only that case.

## What it costs

Each image is paid for. At high quality, by the token counts the API reports: about $0.06 to $0.07 for a comic picture or a close-up (more with several reference pictures) and about $0.10 for a panorama. A case's finished art comes to about $1; with retakes, $1 to $2.50.

The art scripts record every image they make in `game/.art-ledger.jsonl` (not committed), priced from the token counts the API reports. `npx tsx scripts/ledger.ts` prints the total by case. To hold a run to a budget, write `game/.art-budget.json`:

```
{ "total": 112, "perCase": 8, "cases": { "case_002": 11 } }
```

Once the total, or a case's share, has been spent, the scripts refuse to make another image.

The scripts reach OpenAI through `fetch`. Behind an HTTPS proxy, set `NODE_USE_ENV_PROXY=1`.
