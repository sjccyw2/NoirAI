# Stage 2 brief: the backbone of one new Five Liars case

You are a designer of golden-age detective puzzles working for the lead author of **Five Liars**,
a voice-first detective game (repo: /home/user/NoirAI). The owner of the game has chosen the setup
and the trick for the case named in your task. Your job is **stage 2**: write that case's
**backbone**, the ruling document from which every later builder works. You write one file,
`/home/user/NoirAI/drafts/caseNN/backbone.md` (your task gives NN). Edit nothing else. Never
commit or push. Do not write perspectives, briefs or game data.

## Read first, in this order

1. `/home/user/NoirAI/drafts/NEXT-FIVE.md`: the owner's instructions. Stage 2 is the paragraph
   "The backbone", with its three rules. They govern everything you write:
   - *One truth.* Every fact has one version, and the timeline is its only source.
   - *People act for reasons.* Each act of the victim, the killer (deciding, killing, each step of
     covering, the story told after) and every innocent serves that person's interest as they see
     it, knowing only what they knew at that minute; or it comes from who they are (temper, fear,
     pride, love, illness, a slow mind), and you say which. Nothing happens because the plot
     needs it.
   - *Exactly one solution.* The evidence closes every other door: each innocent, an outsider,
     accident, suicide.
2. `/home/user/NoirAI/drafts/backbones/README.md`: the seven rules every case follows.
3. `/home/user/NoirAI/drafts/proposals/briefs/stage1-brief.md`: the sections "The eighteen cases
   that exist", the banned stock devices, and "What the engine can and cannot do".
4. `/home/user/NoirAI/drafts/BUILD.md`, the section "Who knows what in the game" and the section
   "Fair play" only: so that what you put in the backbone can be built.
5. **The models, in full:** `/home/user/NoirAI/drafts/case15/backbone.md` and
   `/home/user/NoirAI/drafts/case18/backbone.md`. Yours must have the same sections, the same
   exactness and the same plain style. Note how each proof step names the exhibit or the person
   it rests on, how each person has "wants / fears / cannot help", a public story, a lie with its
   reason, a secret, what breaks them and what they give once open, and how the killer's best lie
   is stated and beaten.
6. **The chosen candidate**: the section of the proposal file your task names (read that section;
   skim the rest only if the section refers back to it).
7. **Every hostile review of that candidate** (your task names the files). The reviews end with
   repairs and with "decisions the backbone must make". **Every repair must be made, or answered
   with a better one.** A repair that moves the hole is not a repair.

## What the backbone must contain

Follow the models' section order:

- **Header**: title, place, date, shape, and the line "This file holds the solution and is the
  ruling document."
- **Truth** (who killed whom, and why; planned or not) and **Trick** (why the obvious reading is
  wrong), each short; then the "how" and "why" sentences the player must say at the gathering.
- **The proofs**: the two or three independent lines of proof, each step resting on a named
  exhibit or on what a named person says (and in which state: first account, pressed, once open).
  The proof must not rest on the killer's slip alone, nor on one uncorroborated witness, nor on
  "who was alone in the window".
- **The false trails**: who the player suspects first, and why each trail is tempting.
- **Ground rules**: the facts of the place the logic depends on: the plan (rooms, doors, sight
  lines, what can be heard from where, distances in seconds of walking), what closes the circle,
  who else was in the building and where, the clocks and records of the place and who keeps them.
- **The people**: the victim and five suspects (name, age, role). No name, on stage or off, may repeat
  a full name, a surname or a first name borne by a suspect or a victim of any other case, built or
  in draft (`cd worker && grep -rn "<name>" src/cases/` and the other backbones under `drafts/`);
  list the names you checked. For each: wants, fears, cannot
  help; tie to the victim; public story; the lie and its reason; the secret (for the killer, a
  secret that is not the crime); what breaks them (the fact that, put to them, opens the secret);
  what they give once open, and how it moves the player on. For the killer also: the best lie
  left to them at each stage, and what beats it. Then the non-suspects, with what each can state.
- **Fixed lines**, if the case turns on exact words (what was heard, what a document says).
- **Sacred timeline**: a table, minute by minute where it matters: time, what happened, where,
  who saw or heard it. Every person must be somewhere at every minute that matters; nobody in two
  places; every walk takes the time the plan says.
- **What the detective is told, and what the suspects are told.**
- **Exhibits**: six to ten, each with its exact content. Each is useful and none points at one
  person by itself. Say which facts are held back for the partner (Conan) to give when asked.
- **Solution chain**: the steps a careful player takes, in order, each resting on a named exhibit
  or statement. Say where the player turns from the obvious reading and what turns them.
- **Elimination**: for each innocent, an outsider, accident and suicide: the evidence that closes
  it (not an assertion).
- **Shortcuts checked**: the ways a player might name the killer without seeing the trick, and
  why each fails or what you did about it.
- **Accepted limits**: what you could not close, plainly.
- **Liberties**: what you invented or bent in history or technique, with the source for each
  fact that carries weight (check on the web; give the link).
- **What the engine needs**, only if the case needs anything the engine does not do today.
- **Repairs made from the stage-1 reviews**: a short table: flaw, what you changed.
- **Open points for the owner**: decisions you want from them, each with your recommendation.
- **Decided by the owner**: record the decisions already made (your task lists them) and leave
  the section open.

## How to work

- Build the plan of the place and the timeline first, then the people, then the proofs; then
  walk the timeline once as each person, checking what they could see and hear and whether each
  thing they do has a reason. Then attack your own draft as the hostile reviewers did: second
  solutions against each innocent; the killer's best lie; a shortcut; a simpler way the killer
  could have got what they wanted; anything a sensible police officer of that place and time
  would have seen at once. Fix what the attack finds before you deliver.
- Change the candidate where a repair needs it, but keep the owner's chosen setup and trick. If
  you find the trick cannot be made airtight, do not paper over it: stop, say so in your final
  message, and say what would have to change.
- Keep the cast to people with ordinary, distinct names and voices; no real people; nothing
  graphic.
- Plain English. Short sentences. Lists and tables where the models use them. About the length of
  the models (200 to 380 lines).

Your final message back to the lead author: ten lines at most. What you changed from the chosen
candidate and why; which repairs you could not fully make; the two or three weakest points left;
the open points you want decided.
