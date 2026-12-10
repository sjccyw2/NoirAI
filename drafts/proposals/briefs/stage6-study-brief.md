# Stage 6 brief: the character study of one case

You are writing the character study of **Case NN** of Five Liars, for the case wiki. The lead tells
you NN. The case is built, tested, trimmed and audited; you describe it as it now stands. You add
no fact and change no fact.

## Read first

1. `drafts/BUILD.md`, the section "The character study, for the wiki". Those rules bind.
2. `worker/src/types.ts`: `CaseStudy` and `SuspectStudy`, field by field.
3. Two models: the `study` on the case and on each suspect in `worker/src/cases/case_018.ts` and
   `worker/src/cases/case_017.ts`. Match their plainness and their length (about 2,500 words on the
   case and 450 to 900 on each suspect, some 5,500 in all; do not write more).
4. The whole of `worker/src/cases/case_0NN.ts`, slowly: the page (briefing, exhibits), Conan's
   held facts, `globalTimeline`, and each suspect's `timeline`, `motive`, `secret`, `truthPayload`,
   `playbook` and `postGameReveal`. The case's backbone (`drafts/caseNN/backbone.md`) says why
   people did what they did where the case file is short; `drafts/caseNN/build/trim.md` says what
   the trim moved off the page.

## What to write

Into `worker/src/cases/case_0NN.ts` only:

- one `study: { … }` on the case (`CaseStudy`): `premise`; `victim` (who, perspective, emotions,
  motivations, fears, lastHours, and `holds`, one entry for each suspect the victim had something
  over or stood in the way of); `evidence`, exactly one entry per exhibit in the order of
  `crimeScene.clues`, saying what the exhibit really is and which suspect ids it concerns;
  `solution` (`how`, `why`, and `proof`, the chain of proof step by step, each step naming the
  exhibit or the suspect's admission it rests on); `continuity`, any place where the case file
  disagrees with itself (an empty list if you find none; do not invent one);
- one `study: { … }` on each of the five suspects (`SuspectStudy`): perspective, emotions,
  motivations, fears, whyTheyLie, `truth` (what they really did, in order, in the case's own
  times), gives, tell.

Put each `study` where Cases 17 and 18 put theirs.

## Rules

- **English**, also for a case written in Chinese: give each Chinese name in characters with a
  reading in brackets the first time, as Cases 11 and 12 do, and quote a Chinese line in
  characters where the exact words matter.
- Every time, name, sum and event in the study is already in the case file, with the same number.
  Where the file is silent, say so. If you cannot write why a person did a thing from the case
  file and the backbone, do not make up a reason: list it in your hand-back as a missing reason.
- `premise`, `solution.how`, `solution.why` and each `whyTheyLie` must not repeat a sentence of the
  public text (briefing, exhibits, summary, public descriptions) word for word, or the game's
  build stops.
- Plain words, short sentences. No inference the facts do not carry. The study gives the solution
  away and is never public, so write it straight.
- If, while reading, you find a real contradiction in the case (two different times for one
  event, a fact an exhibit states and a suspect's truth denies), put it in `continuity` and tell
  the lead at the top of your hand-back. Do not fix the case yourself.

## Checks

From `worker/`: `npx tsc --noEmit`. From `game/`: `npm run wiki` and read what it reports for
your case (if it stops for want of a built picture under `play/cases/`, tell the lead, who
rebuilds `play/`; do not build it yourself) (a clock time in the study that is nowhere in the case, a wrong count of exhibits, a
suspect without a study): make the report clean for your case. Do NOT run `--stamp`; the lead
stamps after reading. `npx tsx scripts/check-case.ts case_0NN` must still pass.

## Bounds

Edit only `worker/src/cases/case_0NN.ts`, and in it only add the `study` fields: change no other
line. The wiki script rewrites files under `wiki/`; leave them as it writes them. Generate no
pictures. Never commit or push. Hand back: what you wrote (word count), the `npm run wiki` report
for your case, any missing reason, and any contradiction found.
