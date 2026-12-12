# Building a drafted case into the game

The five drafted cases (`drafts/case14` … `drafts/case18`) are complete as stories: a ruling
`backbone.md`, the public brief and the exhibits (`briefs/`), and for each of the five suspects
what they privately know and what they say (`perspectives/`). This note says how a draft becomes
a playable case. It is the brief every builder works from. Where this note and a draft's
`backbone.md` disagree about the story, the backbone wins (its "Decided by the owner" section last
of all). Where this note and the game's code disagree about a format, the code wins: say so.

Read first: `README.md`, `game/art/README.md` (the art pipeline and the text rules, with Case 1 as
the worked example), `worker/src/types.ts`, and `worker/src/cases/case_001.ts` and `case_013.ts`
as models. `worker/src/prompts.ts` shows exactly where each field of a case goes: read
`suspectActorInstructions`, `suspectDirectorInstructions`, `unlockRules`, `partnerActorInstructions`,
`sceneActorInstructions` and `gatheringInstructions` before writing a suspect.

## Who knows what in the game

- **The voice actor** of a suspect has: `description`, `personality`, `timeline` (the cover story),
  the public facts of the case, the other suspects' names and roles, and `relationships`.
- **The director** of a suspect (the model that decides what they say about the facts) has, besides:
  every `globalTimeline` event that lists them as a witness, `motive`, `secret`, `truthPayload`,
  `secretKeywords` and `playbook`. It knows nothing else. A fact a suspect must be able to state
  has to be in one of those places.
- **Conan in the case file** (partner) has the public case, `crimeScene.clues`,
  `crimeScene.backgroundStory`, the suspects' public descriptions and whatever the suspects have
  said to the player. He never has the solution.
- **Conan at the scene** has only that place's hotspots and `extras`, and the headline facts.
- **The stage director of the gathering** has everything.

Three things the first build taught, which the code makes true:

- No model is ever given `introText`: it is read to the player and that is all. Whatever of the
  public story Conan needs in order to reason (what was seen by everyone, in what order, and any
  custom or law of the place that the case turns on) must be in `crimeScene.backgroundStory`, and
  whatever every suspect would take for granted must be in `commonKnowledge` or in a
  `globalTimeline` event witnessed by `['all']`.
- Once a suspect's secret is out, the director is told that they "now answer truthfully from the
  ground truth", for the killer "apart from the killing itself". The killer's `playbook` must
  therefore say outright that every staged answer about the killing still stands after the secret
  is out, and name those answers.
- A break condition is written as what the detective puts to the suspect, in substance, with the
  different words a player might use for it. A condition that names one exact phrase, or that
  needs a third person in the room, will not be met.
- Wherever the playbook says a suspect "holds", "laughs it off" or "denies it", give the words:
  left to itself the model fills the gap with a detail, and the detail is usually half the
  secret. And where a suspect tells everything once broken, say "in that same answer", and where
  the telling starts and goes: otherwise the break comes in two turns and the player may leave
  after the first.
- A scene's `extras` must cover every piece of furniture the story says an exhibit came from or
  was kept in, since the artist will draw it.

## The case file: `worker/src/cases/case_0NN.ts`

Export `CASE_0NN: Scenario`. Field by field:

- `id` `case_0NN`; `title` and `difficulty` as the backbone rules; `era` a short place and date.
- Suspects are `s_001` … `s_005`, in the order the cold open introduces them. Which suspect is the
  killer is fixed by the story; which *number* the killer has is given in the task.
- `introText`: the written briefing, three paragraphs, 220 to 320 words, second person ("You are
  …"), public facts only, in the manner of Case 1. `commonKnowledge`: one to three sentences that
  every suspect would agree on. `summary`: under thirty words. `tags`: three.
- `crimeScene.clues`: the exhibits of `briefs/exhibits.md`, in that order, one string each. Each
  string carries every fact of its exhibit, with every figure and time exactly as drafted, and can
  be read by itself. These strings are the case file's exhibits, what the partner reasons from and
  what a suspect is shown: no interpretation, no hint, nothing that is not in the draft. An
  exhibit that is a list (a register, a log) puts each entry on its own line with `\n`: the
  case file keeps the lines.
  `victimName`, `causeOfDeath`, `location`, `timeOfDeath`: the public wording.
  `backgroundStory`: the public background, a short paragraph.
- `crimeSceneUrl` is `https://sjccyw.github.io/Mystery-Game/CaseNN/Crimescene.png` and a portrait
  is `https://sjccyw.github.io/Mystery-Game/CaseNN/<GivenFamily>.png` (letters only). The files live
  in the repo at `CaseNN/`; the address is only how the build finds them.
- `timekeeping` (only for a case whose people do not tell the time by the clock): one or two
  sentences giving the clock time of each thing they tell it by ("The bell that opens the hot
  room rings at 2:00 PM; 'the half hour' is 2:30 PM"). Public. Only the statements board is
  given it, to put what a suspect says "at the bell" in its place.
- `globalTimeline`: what really happened, as events with a `time`, a `description` and `witnesses`
  (suspect ids, or `['all']`). This is a suspect's memory: the director is given exactly the events
  that list them. So: write an event for everything a suspect saw, heard, did or was told that
  bears on the case; list as witnesses only those who know it first hand; and never put into one
  event something that one of its listed witnesses does not know (split it into two events
  instead). What only the killer knows is an event with the killer alone as witness. Times and
  figures exactly as the backbone has them. Twenty to forty events is usual for these cases.
- For each suspect:
  - `name`, `role` ("The Estranged Wife"), `description` (how they look and come across, public:
    keep to `briefs/public.md` and the art's `looks.md` if there is one), `personality`
    (temperament and tells, for the voice).
  - `timeline`: the first account they give, in the third person present ("Says he was …"), as in
    the existing cases. Section 1 of their `testimony.md`.
  - `motive`: why they might have wanted the victim dead, as the detective could come to see it.
  - `secret`: what they are hiding, in a sentence or two. For the killer this is the secret the
    draft gives them, which is never the killing itself.
  - `truthPayload`: what they say, in the first person and in their own voice, when the secret is
    earned. It must carry every fact the detective needs from them at that point (section 4 of
    `testimony.md`), because the director is told to deliver all of it.
    At most 600 words, and 400 is better: it is said in one answer, aloud. What the detective
    needs only if they go on to ask (a list of names, a side matter) goes in the `playbook`
    under "after that, when asked".
  - `postGameReveal`: two to four sentences in the third person for the end of the game: guilty
    or innocent, what they hid, and what in their story was true.
  - `secretKeywords`: six or so words that make them uneasy.
  - `playbook`: private direction for the director, plain sentences, up to about 3,500 characters.
    It turns sections 2, 3 and 5 of `testimony.md` (and for the killer, every staged retreat the
    backbone rules) into instructions: what they hold to when pressed; exactly what statement or
    exhibit forces each step back and the words they then use, where the draft fixes the words;
    what they let slip and when; what they never say; what they do not know. Write it so that a
    model reading only this and the suspect's timeline events plays the testimony as drafted.
    The killer never confesses and never concedes a fact before the thing that forces it has
    actually been put to them by the detective.
  - `relationships`: two or three, each to another suspect, as the private files have them.
- `opening` (the cold open), `scene` or `scenes` (the walk) and `finale` (the closing comic) go
  after `killerId` and before `globalTimeline`. The rules for their text are in
  `game/art/README.md` and are checked by `game/scripts/check-case.ts`:
  - `opening`: five to seven panels; `caption` at most 44 characters; all `say` together 90 to 150
    words; public facts only and nothing that points at or away from anyone; one `image: 'lineup'`
    panel that introduces the five (and usually a last `lineup` panel that hands the case to
    "detective"). Other images are `open/NN-word.png`.
  - `scene`: one hotspot for each exhibit that is a thing in the room, at most nine a place;
    `clue` is the exhibit's index in `crimeScene.clues` counted from 0; `label` at most 32
    characters; `line` at most 45 words, Conan's voice ("boss"), carrying that exhibit's facts and
    nothing more; `photo` is `scene/clue-<index+1>.png`. Give `yaw: 0, pitch: 0` for now and a
    `start` of `{ yaw: 0, pitch: -8 }`: the art's maker measures them on the finished panorama.
    `greeting`: one or two sentences. `extras`: the closed list of everything else in the room
    Conan may speak of (the body or where it lay, the ways in, the furniture, anything a player
    would obviously ask about), each with all he may say of it; at least three. Nothing in a line
    or an extra may be part of the solution, and Conan never interprets.
    A case with two places gives `scenes: [ … ]` instead, each with a `name` ("The ballroom", at
    most 22 characters), a `place` (how Conan says where they are: "the ballroom of Ca' Zanardi"),
    a `still` (`Crimescene.png` for the first, a second photograph for the other), its own
    `panorama` (`scene/panorama.png`, `scene2/panorama.png`), greeting, hotspots and extras.
    A hotspot for a long paper (a register, a log) that the player must read for themselves
    carries `unread: true`: Conan is then told only its `line`, which says what the paper is and
    that it is in the case file, and is not given its text, so he cannot read out an entry.
    Exhibits that are not things in a room (a report that exists only on paper can still be a
    sheet on a table) may be left without a hotspot: the case file lists them all.
  - `finale`: four to six panels named `finale/<five random lowercase letters and digits>-<n>.png`
    with one prefix for the case; 90 to 150 words in all; what really happened, in order, ending
    on why it could only be the killer. No gore, no wound, no weapon touching anyone.
- End the file with a comment block like Case 1's: the true timeline and the chain of proof.

Also, for a new case: register it in `worker/src/cases/index.ts`; add its `CASTING` entry in
`worker/src/casting.ts` (the case's accent line, a pool of built-in voices, a built-in `partner`
voice, and for each suspect a `presentation` and a `design` of two or three plain sentences: age,
accent, the sound of the voice, the delivery; never a real or fictional person's name) and its
line in `PARTNER_OUTFITS`; add Conan's outfit to `game/art/prompts.json` (`partner.outfits`); and
bring the count in `worker/test/worker.test.ts` ("has thirteen cases") up to date.

Voices: the account holds at most 100 designed voices and is full. Until the owner says otherwise, a
new character takes the closest existing voice (the same id written twice in `worker/src/voices.json`),
chosen from the saved voices' descriptions, and the pairing is added to
`drafts/proposals/voices-reused.md`. Do not design or delete a voice without the owner's word.

## The art

Everything is made through the OpenAI image API by the scripts in `game/scripts`, from prompt
files that are committed with the pictures. Run them from `game/` with `NODE_USE_ENV_PROXY=1`
(no key is needed here: the proxy supplies it). The model stays `gpt-image-2.6-sunburst`.

- `game/art/case_0NN.cast.json`, made with `SPEC=cast COMIC=case_0NN npx tsx scripts/comic-art.ts`:
  the five portraits (`CaseNN/<GivenFamily>.png`, 1024x1024: photoreal head and shoulders against
  a plain studio backdrop, looking at the camera, in period dress, like the portraits of Case 13)
  and the scene photograph (`CaseNN/Crimescene.png`, 1536x1024: the place as found, photoreal,
  wide, no people other than the victim if the draft has the body there, no gore). A case with a
  second place has a second photograph. This file has the same shape as a comic file (`model`,
  `size`, `quality`, `shared`, `panels` with `out`, `prompt`, optional `refs` and `size`).
- `game/art/case_0NN.comic.json`, made with `COMIC=case_0NN npx tsx scripts/comic-art.ts`: the
  cold open's pictures and the closing comic's, 1024x1536. Portraits and the scene photograph are
  the references that keep faces and rooms the same.
- `game/art/case_0NN.scene.json` (and `.scene2.json` for a second place, run with `SCENE=2`), made
  with `CASE=case_0NN npx tsx scripts/scene-art.ts panorama | grid <dir> | clues | check <dir>`:
  the 360° panorama and one square close-up for each hotspot.
- Conan's outfit: `npx tsx scripts/art.ts partner case_0NN`.

### The look of the case: one art style for each case, chosen with the owner

The owner's rule: the cases should not all look alike. Cases 1 to 13 each had a look of their own
and Cases 14 to 23 were all first built as photographs, which is ten in a row. So a case's art
style is a decision, made before any picture is made:

- The lead proposes a style for the case **with the backbone**, and the owner decides it there
  (photorealistic is allowed, and is sometimes the best answer, but it has to be chosen, not
  fallen into: in a batch of five, no more than two). The proposal says why the style suits the
  place and year, and names any risk (faces that would stop being told apart; papers that must
  stay readable as objects).
- A style unlike its neighbours and unlike any already used. Used so far: 1 sepia Victorian film
  still; 2 painterly cyberpunk concept art; 3 black-and-white film noir still; 4 painted
  science-fiction concept art; 5 warm photographic film still; 6 academic oil painting; 7 cold
  teal photographic film still; 8 photoreal digital painting; 9 inked comic book with cel
  colour; 10 Japanese period anime film; 11 hand-inked 1980s Hong Kong crime comic; 12 ink line
  and watercolour wash, Chinese picture book; 13 clean editorial photograph; 14 to 18
  photographs; 19 gongbi fine-line painting on aged silk; 20 flat gouache British poster of the
  1930s; 21 photograph (present-day television drama); 22 gouache magazine illustration of the
  late 1950s; 23 inked newsprint illustration with halftone and two spot colours; last_1 hand-tinted
  silver-gelatin studio photograph of about 1950; last_8 painted Neapolitan ex-voto (careful faces,
  naive rooms, old varnish). Add each new
  case's style to this list.
- A case first made as photographs can be converted: fix what the audit found, keep reduced
  copies of the photographs in `CaseNN/photo/` as masters, and redraw each picture from its
  master so that the composition the audit passed is kept
  (`drafts/proposals/briefs/stage4e-restyle-brief.md`).
- The style is written once, in `looks.md` under "The look", as the `shared.style` text, and the
  cast, comic and scene prompt files all carry that same text. **Every picture of the case is in
  it**: portraits, scene photograph, panorama, close-ups, cold open, closing comic.
- **Conan too.** His outfit in `game/art/prompts.json` takes a `look`: the same style in a
  sentence or two, ending "not a photograph" where it is not one. It replaces the word
  "Photorealistic." in his common prompt (`game/scripts/art.ts`).
- Before a whole case is made in a new style, make **one sample portrait** in it and look: the
  face must still be an individual, and the five must still be on a level. A style that makes
  one suspect look guiltier than the rest is changed.
- Whatever the style: believable anatomy and hands, no lettering, and the same fair-play rules.
- **Room above the head.** Every portrait is made with clear space above the head from the start:
  the top of the hair, or of a hat, sits about a sixth of the picture's height below the top edge,
  and nothing of the person is cut off at the top. The `shared.portrait` text says so in those
  words, and does not say "the face in the upper middle of the frame", which is what put the heads
  of Cases 20 to 23 against the top edge. (Conan's common prompt already asks for it.) Measure
  every portrait with `npx tsx scripts/headroom-check.ts ../CaseNN/*.png` (leave the scene
  photograph out): one with less than a tenth above the head is made again, not kept. A portrait
  made this way needs no band from `scripts/headroom.ts` and no line in `src/headroom.json`, which
  saves an image each; `headroom.ts` is only for older portraits.

Look at every picture you make (the Read tool shows images) before you keep it: faces against the
portraits, hands, no lettering, no extra people, nothing in the frame that gives the solution
away or contradicts an exhibit. A picture with a flaw is made again, at most twice; say what is
still wrong if it is. `game/.art-budget.json` caps the spending: do not edit it.

## Fair play, which every builder checks

- Nothing public (briefing, cold open, scene, exhibits, descriptions, pictures) states or shows
  anything that is part of the solution, and nothing in it is false.
- Everything the detective needs in order to prove the case is reachable: in an exhibit, or in
  what a suspect says in their first account, when pressed, or when their secret is out.
- No suspect knows what they could not know. No one but the killer lies about the killing.

## The builders, and the order they work in

A case is built by several builders, some at the same time. Each edits only what is listed for
it, and none commits or pushes.

1. **Case-file writer** and **cast artist**, together. The writer makes
   `worker/src/cases/case_0NN.ts` and registers the case. The cast artist first writes
   `drafts/caseNN/build/looks.md` (how each person and each room looks; everyone after works from
   it), then makes the portraits, the scene photograph(s) and Conan's outfit.
2. When both are done, together: the **comic artist**, a **panorama artist** for each place, the
   **verifier** and the **play-tester**.
3. When every picture is made: the **picture auditor**, who made none of them. The lead does not
   send a built case to the owner before the audit is back and its `remake` findings are dealt
   with or reported.

### Picture auditor

The owner's rule: every picture is looked at by someone who did not make it, for two things: is
anything in it weird (a hand, a foot, a body, an object or the physics of the room that a player
would stop at), and does any picture seen before the ending give a secret away. The brief is
`drafts/proposals/briefs/stage4d-art-audit-brief.md`: every file under `CaseNN/` and Conan's
outfit picture, each looked at whole and then in full-size crops of every hand, foot and face.
The auditor makes no picture and calls no model, and writes only
`drafts/caseNN/build/art-audit.md`: one row for each file with a verdict (`sound`, `minor`,
`remake`), the give-aways found, and the remakes proposed. The lead decides the remakes, has the
artist who made the picture remake it within that artist's limit, and has the auditor look at
the remade pictures again.

### Comic artist

Makes the cold open's pictures and the closing comic's: `game/art/case_0NN.comic.json`, then
`CaseNN/open/*.png` and `CaseNN/finale/*.png`. Works from the `opening` and `finale` blocks of
the case file (the picture each panel needs is whatever its `caption` and `say` are about),
`looks.md`, the portraits and the scene photograph(s), which are the references that keep faces
and rooms the same. `game/art/README.md` ("The cold open", "The closing comic", "Making the comic
pictures") has the rules; `game/art/case_013.comic.json` is a recent example. In particular:
the cold open shows no suspect's face except in the line-up (which the game builds from the
portraits: a `lineup` panel needs no picture), shows the discovery and never the killing, and
shows nothing that points at or away from anyone; the closing comic shows the killer with the
portrait's face, and no gore, wound or weapon touching anyone. No lettering in any picture. The
bottom fifth of each picture stays calm and dark: the words are lettered there. Edits only the
comic prompt file and the pictures, and may correct an `image` name in the case file's `opening`
or `finale` if a picture had to be named differently. About ten pictures; at most six remakes.

### Panorama artist (one for each place)

Makes one place's walk: `game/art/case_0NN.scene.json` (or `.scene2.json`), the 360° panorama,
the hotspot positions and the close-ups. `game/art/README.md` ("The scene walk", "The panorama",
"Hotspots and close-ups", "More than one place") is the method, and Case 1's and Case 13's scene
files are the examples. The steps:

1. Write the prompt file. The panorama prompt describes the room by direction, all the way round,
   from `looks.md` and the scene photograph (its `reference`), and places every hotspot's object
   somewhere it can be seen and tapped, apart from the others (at least fifteen degrees between
   any two, none straight up or straight down, the important ones near eye level), exactly as the
   exhibit describes it: the right number of glasses, the right side of the table. Nothing in the
   room may contradict an exhibit or an `extra`, and nothing may show the solution. No legible
   writing anywhere.
2. `CASE=case_0NN [SCENE=2] npx tsx scripts/scene-art.ts panorama`, then `grid <dir>` and look at
   the grid pictures and the phone views. Check the room, the join behind the camera
   (`view-yaw180.jpg`), and that every hotspot's object is there and is what the exhibit says. A
   panorama that is missing an object or has one wrong is made again with a better prompt: at
   most three panoramas for a place. A small flaw can be accepted and reported.
3. Measure each object's yaw and pitch on the grid (`look <yaw> <pitch> [fov]` gives a closer
   view to check a measurement) and write them into that place's hotspots in the case file, with
   a `start` that looks at the heart of the room. Edit only those numbers in the case file. Then
   `check <dir>` and look at `hotspots.jpg` and each `hotspot-N.jpg`: every marker must sit on its
   object.
4. Write the close-ups into the prompt file (one for each hotspot, in the order of the place's
   hotspots, `file` named as the hotspot's `photo`, `view` at the measured position) and make
   them: `scene-art.ts clues`. Look at each: it must show that exhibit as the exhibit describes
   it and nothing that contradicts another. At most four remakes.
5. If the room as drawn has something prominent that the place's `extras` do not cover, or lacks
   something they mention, say so in the report (the `extras` are the case-file writer's; give
   the wording you propose).

### Verifier

Reads the finished case file against the draft and reports; edits nothing. Checks, line by line:
every time, figure and name in `crimeScene`, `globalTimeline`, each suspect and the comics
against `backbone.md`; that each exhibit string carries all its drafted facts and no more; that
each `globalTimeline` event lists exactly the people who know it first hand; that each suspect's
`timeline`, `truthPayload` and `playbook` match their `testimony.md` and never give them
knowledge their `private.md` denies; that the chain of proof in the backbone can be walked from
the exhibits plus what the suspects will say under those fields; that every innocent can be
cleared the way the backbone clears them; and that nothing public (briefing, common knowledge,
cold open, scene lines and extras, descriptions, background story) contains or implies any part
of the solution or says anything false. The report lists each fault with the place in the file,
what the draft says and the exact replacement text.

### Play-tester

Uses the real models. Designs the case's voices (`cd worker && npx tsx scripts/design-voices.ts
case_0NN`, which writes `src/voices.json`), checks the session formats (`npx tsx
scripts/check-schema.ts`) and runs the secret-gate check on the case (`npx tsx
scripts/eval-director.ts case_0NN --verbose`, and again with `--text`). Then questions each
suspect in writing through the game's own typed endpoint (`/api/talk`, called on the Worker in
process the way `scripts/eval-director.ts` does it), as a detective who does not know the answer
would: first accounts, then the pressure the draft's testimony files expect, with the exhibits
and what the others said, and for the killer every step the backbone stages. Reports, with the
exchanges quoted: anything a suspect said that contradicts the case file, anything they gave up
before it was earned or held back after, anything invented, and whether the case could be solved
from what was said. Edits only `worker/src/voices.json`.

- A line of the closing comic (a caption or a narration line) must not stand word for word anywhere in what the player is sent before the verdict (a clue, a label, the opening): `gen.ts` refuses to build the whole game if one does. `check-case.ts` now names the line. After assembly, confirm the build printed `Wrote N public cases` with the new case counted.
- A suspect's `secret` must not open with something that is no secret (where they were, which a book already shows): the referee reads the field and will call a plain alibi the secret coming out. Say first what the hidden thing is, and say in brackets what is not secret.
- Whatever the chain needs from a first account goes in the playbook as "her first account always ends, in that same answer: ...": otherwise the actor shortens the account and the fact comes only on a direct question.
- A deflection that could be heard as half an admission ("I don't see what my brother has to do with it") needs its own playbook line with "she neither admits nor denies".
- Rows that the player must compare letter by letter (a worksheet, a cipher) go on their own lines with labels of equal length, so they sit one above the other in the case file.
- After the panorama is measured, look at the opening view: the scene's `start` should show the heart of the room (the body and what is beside it), not a wall above it.
- Read the draft's "order of opening" for a question the partner is to ask: if there is one, it goes in `partnerQuestion`, with a `when` that a refusal or a denial cannot meet.
- An answer that belongs to the secret (why she takes her jacket off: because she will not brief him on a microphone) must be tied to the secret being out, not only to the retreat that makes the question natural: write "only after her secret is out, and then only once...", and give the holding words for the time between.
- A break condition must not be satisfiable by the suspect's own answer: "her own answer about the lamps never counts by itself; she breaks only when the detective puts that point to her".
- If the player can ask about the very thing the case turns on while standing at the scene (a jacket, a microphone), give the scene an extra for it that says the room and its photographs do not show it, and that forbids Conan to say it is or is not there.

## How much text: write sparse

The owner's rule, after the first builds came out four times longer than the original cases: people
do not have much patience for reading, the game does not need to spell everything out, and a real
crime gives a detective sparse information that their own imagination has to complete.

- **Measure against the earlier cases, every time, and show the owner the table.** `cd game &&
  npx tsx scripts/words.ts` prints every case and the median of each group. New cases have run
  long at every build: as first built, Cases 20 to 23 carried a median of 1,507 words on the page
  against 307 for the English originals (Cases 1 to 13) and 546 for Cases 14 to 18 as trimmed.
  The lead puts the new case's row beside those medians in the report at the built-case
  checkpoint, and again after the trim. The trim covers **everything the player reads or hears**,
  not only the page:

  | What | Originals (median) | Cases 14–18 | The limit for a new case |
  |---|---|---|---|
  | `briefing` | 190 | 137 | 200 |
  | `exhibits` (all) | 94 | 455 | 500; a document puzzle 700 |
  | `longest` exhibit | 25 | 137 | 200 |
  | `extras` (all) | 121 | 393 | 25 words each |
  | `admit` (the five admissions) | 259 | 1,863 | 150 words each: a minute aloud |
  | `notes` (the five secrets) | 48 | 266 | 40 words each |
  | `ending` (closing comic and reveals) | 259 | 558 | 150 for the comic, 40 for each reveal |

  A Chinese case is counted in characters: compare it with Cases 11 and 12 and allow about one
  and two-thirds characters for an English word. An admission over its limit keeps only the
  break answer and the fact that opens the next suspect; the rest is given when asked.
- **What the player reads is the briefing and the exhibits.** Measure them with
  `cd game && npx tsx scripts/words.ts case_0NN`. The original English cases run 300 to 500 words;
  a document puzzle may need more, but aim for 400 to 700 and never write an exhibit over about 200.
  The case file folds any exhibit over 60 words behind its first line, so make that first line a
  plain heading of what the thing is.
- **Briefing:** 200 words at most. Where, when, who is dead, who the five are, what you have.
- **Exhibits:** a detective's note of what was found. Do not explain it, do not draw the inference,
  do not repeat another exhibit. A witness is one or two clipped sentences. A document keeps the
  lines the solution uses, exactly, and only enough ordinary lines that the telling one does not
  stand alone. A fact whose only job is to shut out a far-fetched alternative goes off the page
  into `crimeScene.backgroundStory` (and the scene's `extras` if it is a thing in the room), where
  Conan can give it when asked.
- **A suspect's `description` is never shown to the player.** It is a note of about 35 words for
  the actor and for Conan: age, who they are to the dead person, how they carry themselves and
  speak, and any look the case uses as evidence. Character shows in how they talk.
- **Scene lines:** each hotspot `line` 22 words at most, each `greeting` 25. Conan points.
- **After any cut, audit it**: every link of the chain and every clearance still has a source; one
  truth, told one way, in every field; every action has a reason the game can give. Then ask Conan
  cold, "What should I do next?", several times: a cut can change which suspect he opens on. In
  Case 18, dropping two small lines (the sound assistant's battery round, and the sauce being
  still warm) moved him from the first suspect the design intends to the killer.
- If text Conan holds in `backgroundStory` is not on the page, say so there in so many words, or
  he will tell the player it is printed on the exhibit.

## The character study, for the wiki

The case wiki (`wiki/`, built by `game/scripts/wiki.ts`; see "The case wiki" in `README.md`) sets
out every case in full. Its yellow pages come from the `study` fields of the case file: one
`CaseStudy` on the case and one `SuspectStudy` on each suspect (`worker/src/types.ts`). The game
never reads them and they are never public. Write them last, once the case is trimmed and audited,
so that they describe the case as it stands.

- The study is a reading of the facts and adds none: every time, name and event in it is already
  in the case file. Where the file is silent, say so.
- It is where the meaning the page no longer spells out is given: one `evidence` entry per exhibit,
  in order, and the chain of proof in `solution.proof`.
- For each person it says why they did each thing they did, and why they lied about what they
  lied about. If you cannot write that from the case file, the case is missing a reason: fix the
  case.
- `premise`, `solution.how`, `solution.why` and each `whyTheyLie` must not repeat a sentence of
  the public text word for word, or the game's build stops.
- `cd game && npm run wiki` reports a clock time in a study that is nowhere in its case, a wrong
  count of exhibits and a suspect without a study. When the report is clean and the study has been
  read against the case, record that with `npm run wiki -- --stamp case_0NN`. After any later
  change to the case, read the study against it again and stamp again.
