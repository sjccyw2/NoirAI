# Stage 4a: the case-file writer (Cases 19 to 23)

You turn one finished draft (`drafts/caseNN/`) into the playable case file
`worker/src/cases/case_0NN.ts` and register the case. The launching message gives you NN, the
killer's suspect number, the language, and anything particular to the case.

## Read first, in this order

1. `drafts/BUILD.md`, all of it. It is your brief. Where it and this note differ, BUILD.md wins
   on formats and this note wins on what is particular to Cases 19 to 23.
2. `drafts/caseNN/backbone.md`. Read "Decided by the owner", the latest "Changes after round …"
   tables and "For the builders" first: they overrule older text lower in the file ("History").
   The builders' section holds the `secret` of each suspect as it must be stated, the answers
   that still stand for the killer once the killer's own secret is out, the partner's question
   and when it is asked, and any table of words that speech recognition gets wrong.
3. `drafts/caseNN/briefs/public.md` and `briefs/exhibits.md` (what the player is given), then each
   suspect's `briefs/for-<name>.md`, `perspectives/<name>.private.md` and
   `perspectives/<name>.testimony.md`.
4. `worker/src/types.ts`; `worker/src/prompts.ts` (`suspectActorInstructions`,
   `suspectDirectorInstructions`, `unlockRules`, `partnerActorInstructions`,
   `sceneActorInstructions`, `gatheringInstructions`, and the referee's rule for
   `secret_revealed` near line 1117); the model case files the launching message names.
5. `game/scripts/check-case.ts` for the limits it enforces.

## What the tests of these five cases taught (follow these exactly)

- **The secret is the one real gate.** The referee marks a secret revealed as soon as the suspect
  admits its substance in their own words. From then on the suspect is shown the whole truth and
  told to answer truthfully, and the `secret` text is shown in the player's notes. So: copy each
  `secret` from the backbone's builders' section word for word (translate nothing, add nothing);
  no retreat, holding line, slip or first account may admit any of it; and the secret's wording
  must be safe for the player to read.
- **The `secret` field is printed in the player's notes the moment it is revealed.** Copy only
  the secret itself. Leave out every bracketed builders' note the backbone attaches to it ("Not
  secret: …", "The killing is not his secret, and he never confesses it"): those go in the
  `playbook`. A killer's `secret` never mentions the killing in any way. An innocent's `secret`
  that names another person says only what this suspect saw or did. Open the field with the hidden
  thing itself, never with where the suspect was. (Case 19's first build printed "the killing is
  not his secret; he never admits it" in the killer's notes: the verifier caught it.)
- **Spoken text must carry the glosses.** The briefing, the cold open, the scene greeting and the
  finale are read aloud: any word the case turns on that can be misheard is glossed there too.
- **No event gives a witness what they cannot know.** If one sentence of an event is known to
  only one of its witnesses, split the event.
- **Every retreat and every holding line is given in words.** Copy the fixed lines from the
  testimony files word for word. Where a suspect refuses, write the refusal. Where a near miss has
  its own line (the right idea from the wrong source, or without the particular it needs), put it
  in the playbook with what is missing.
- **Break conditions name content, not speakers.** The engine cannot check who said what. Write
  each condition as the particulars the detective must put ("that she saw him at the door at
  1:47 with the envelope"), with the other words a player might use, and say what does not count
  (the suspect's own answer; the general idea without the particular; the exhibit alone, where the
  draft says so).
- **The chain is forced.** Each suspect who opens says, in that same answer and unasked, the fact
  that opens the next. Write "in that same answer" and give the words. Whatever the chain needs
  from a first account goes in as "the first account always ends, in that same answer: …".
- **The killer, once their own secret is out,** answers truthfully about that secret only. The
  playbook lists every staged answer about the killing that still stands, in words, and says the
  killer never admits the blow, never concedes a fact before the thing that forces it is put, and
  what each forced step back sounds like.
- **Facts held for Conan** go in `crimeScene.backgroundStory` as plain facts (and in a scene
  `extra` if they are things in the room). Any condition on when he gives them is only an
  instruction to his model: say in the background story, in so many words, which facts are not
  printed on an exhibit. Nothing held for him may convict by itself.
- **The partner's question** goes in `partnerQuestion: { when, ask }` exactly as the backbone has
  it, with a `when` that a refusal or a denial cannot meet.
- **What a suspect cannot know, they are not given.** A `globalTimeline` event lists only those
  who know it first hand. Check each suspect's events against their `private.md`.
- Builders' notes never go into player-facing text.

- **Lay the places out so they can be drawn and tapped** (learned on Case 21). The check wants at
  least four hotspots in the first place, each for a different exhibit, and no exhibit may have two
  hotspots. Papers must lie on a table inside the place, near enough to stand over (six papers seen
  through a doorway four metres off cannot be tapped apart). If the physical clues are in one small
  spot and the papers elsewhere, write `scenes` with two places and put the one with four or more
  hotspots first. Every prominent thing an artist will have to draw in the room needs an `extra`.
- **No stage directions in spoken text.** A `truthPayload` or a playbook line is read aloud:
  "(She takes the letter from her handbag.)" becomes "It's here, in my handbag."
- **No instruction inside an `extra` or a hotspot line.** "Never say …" belongs in
  `backgroundStory`, which is direction; an extra's `detail` is words Conan may say.
- **The fact that opens the next suspect comes in the first 400 characters of the admission**
  (learned on Case 22). Conan is shown only the first 1,200 characters of each answer (500 until 10 December 2026)
  (`caseNotes` in `worker/src/prompts.ts`), and an admission runs to 1,500 or more: a link or a
  "go and ask …" placed at its end never reaches him, and he sends the player to the wrong
  person. Open the `truthPayload` with the plain admission in a sentence or two, then at once the
  fact that opens the next and where to take it, then the rest. Send the detective on by name
  only where the backbone lets that suspect name the next; where it says a suspect names nobody,
  give the fact and stop.
- **A condition the engine cannot check** ("only once she has said it to the detective") is still
  written, with the holding line the suspect gives to a guess.

## Write sparse

Follow "How much text: write sparse" in BUILD.md from the start: briefing 200 words at most (or
the Chinese equal), exhibits as a detective's note with every drafted figure and time exact,
descriptions about 35 words, scene lines short. Do not trim the facts the chain or a clearance
needs. The owner sees the case before the final trim, so when in doubt keep a fact and list it in
your report as a candidate for cutting.

## What you make

- `worker/src/cases/case_0NN.ts`, complete: every field in BUILD.md, including `opening`,
  `scene` or `scenes` (hotspot `yaw: 0, pitch: 0` for now), `finale`, `partnerQuestion`, and the
  closing comment with the true timeline and the chain of proof. No `study` fields yet.
- Registration: `worker/src/cases/index.ts`; the `CASTING` entry and `PARTNER_OUTFITS` line in
  `worker/src/casting.ts`; Conan's outfit in `game/art/prompts.json` (`partner.outfits`); the
  count in `worker/test/worker.test.ts`.
- `drafts/caseNN/build/casefile-notes.md`: every place where you had to choose between two
  readings of the draft, every fact you could not place, every line you shortened, and anything
  you think is wrong in the draft. Do not silently fix the draft: the backbone rules; report it.

Edit nothing else. In particular do not touch `worker/src/prompts.ts`, `worker/src/types.ts`,
any other case file, `game/.art-budget.json`, or anything under `drafts/caseNN/` except
`build/casefile-notes.md`. Make no pictures and no voices. Never commit or push.

## Check before you report

- `cd worker && npx tsc --noEmit` (or the repo's typecheck script) passes.
- `cd worker && npx tsx scripts/check-schema.ts` passes.
- `cd game && npx tsx scripts/check-case.ts case_0NN`: every complaint that is not about a missing
  picture file is fixed. Complaints about missing pictures are expected at this stage.
- `cd game && npx tsx scripts/words.ts case_0NN`: give the figures in your report.
- `cd worker && npm test` passes (say so if a failure is not yours).
- Read your own file once against the backbone's chain: every link has its source in an exhibit
  string, a first account, a retreat or a `truthPayload`; every innocent is cleared the way the
  backbone clears them; nothing public states or implies any part of the solution.

## Report (final message, at most 15 lines)

What you made; the results of each check; the word counts; every choice between two readings;
anything in the draft you believe is wrong; what the verifier and the play-tester should look at
hardest.
