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
  what a suspect is shown: no interpretation, no hint, nothing that is not in the draft.
  `victimName`, `causeOfDeath`, `location`, `timeOfDeath`: the public wording.
  `backgroundStory`: the public background, a short paragraph.
- `crimeSceneUrl` is `https://sjccyw.github.io/Mystery-Game/CaseNN/Crimescene.png` and a portrait
  is `https://sjccyw.github.io/Mystery-Game/CaseNN/<GivenFamily>.png` (letters only). The files live
  in the repo at `CaseNN/`; the address is only how the build finds them.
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
