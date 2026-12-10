# Stage 5: the trim (one trimmer for each case)

The owner has reviewed the built cases and decided (10 December 2026):

> The proposed limits are good. The key here is to trim all the unnecessary details of the
> exhibits, since the player can bridge the gaps with their imagination. As long as the game
> logic is tight and impeccable, we can lower the resolution of the details in the exhibit.

So this is a cut in **resolution**, not a rewrite of the case. The truth, the trick, the chain,
the suspects and their secrets do not change. What changes is how much the player is made to
read and hear. The launching message gives NN.

You edit only `worker/src/cases/case_0NN.ts` and your report `drafts/caseNN/build/trim.md`. Never
commit or push. Do not touch `worker/src/prompts.ts`, `worker/src/types.ts`, any script, any
picture or any other case.

## Read first

`drafts/BUILD.md` ("Who knows what", "Fair play", "How much text: write sparse");
`drafts/caseNN/backbone.md` ("Decided by the owner", the solution chain, the elimination, "For
the builders"); the case file, all of it; `drafts/caseNN/build/casefile-notes.md`, `verify.md`
(some list sentences the trim can drop) and `playtest.md` (what the real models did, and what
was still unsure). `worker/src/cases/case_005.ts` shows the plainness of an original case.

## The limits (words; a Chinese case in characters, in brackets)

Measure with `cd game && npx tsx scripts/words.ts case_0NN` before and after.

| What | Limit |
|---|---|
| `introText` (briefing) | 200 (330) |
| all exhibits together | 500; a case that is a puzzle of documents 700 (830; 1,170) |
| any one exhibit | 200 (330) |
| each `extras` detail | 25 (42) |
| each hotspot `line` | 22 (37); each `greeting` 25 (42) |
| each `truthPayload` (admission) | 150 (250): a minute aloud |
| each `secret` | 40 (67) |
| the closing comic's `say` and `caption` together | 150 (250) |
| each `postGameReveal` | 40 (67) |

The limits are ceilings, not targets: where less will do, write less. A limit may be missed only
where meeting it would break the logic; say so, with the reason, in the report.

## The method

1. **Write the keep-list before cutting anything.** In `trim.md`, a table: every step of the
   solution chain, every innocent's clearance (and the outsider, the accident, the suicide), every
   suspect's break condition, and every fair false trail; beside each, the exact words in an
   exhibit, a hotspot line, an `extra` or a suspect's speech that it rests on today. Those words,
   or shorter words carrying the same fact, are what must survive. If a step rests on nothing you
   can point to, stop and report it: that is a hole, not a trim.
2. **Cut the exhibits to the keep-list.**
   - A log, register or call sheet keeps the rows the solution or a clearance uses, exactly as to
     their times and names, and only enough ordinary rows that the telling row does not stand
     alone (usually one or two either side). Drop the rest.
   - A witness is one or two clipped sentences: what they saw or heard and when. No scene-setting,
     no character, no explanation of how their job works.
   - A document keeps the lines the solution quotes, exactly, and one or two ordinary lines.
   - State what was found. Do not explain it, do not draw the inference, do not repeat another
     exhibit. A player can bridge a gap; leave the gap.
   - A fact whose only job is to shut out a far-fetched alternative leaves the page and goes into
     `crimeScene.backgroundStory`, where Conan can give it when asked (or into an `extra` if it is
     a thing in the room). Say there, in so many words, that it is not printed on any exhibit.
   - Keep the **number and order of the exhibits and the hotspots, and what each object is**: the
     pictures are made and each hotspot points at one. Keep each exhibit's first line a plain
     heading of what the thing is.
3. **Cut the admissions.** Each `truthPayload` keeps, in this order: the admission of the
   secret's substance in the suspect's own words (the referee marks the secret out only when it
   hears that), and, **within the first 400 characters**, the fact that opens the next suspect
   (Conan is shown only the first 1,200 characters of an answer; 500 until 10 December 2026). Everything else the old admission
   said moves into the `playbook` as answers given when asked, once the secret is out, in the
   suspect's words. Nothing the chain needs may be lost: it must still be said, either in the
   admission or as a written answer the detective can get by asking the obvious question.
4. **Shorten the secrets, the reveals and the extras.** A `secret` is printed in the player's
   notes when it comes out: one or two plain sentences of fact, no builders' notes, and the
   killer's never mentions the killing. Keep the substance the same as the backbone's, so that
   the gate does not move. An `extra` is what Conan may say of a thing: what it is and the one
   fact about it, no more.
5. **Then make everything else agree with what is left.** This is where trims go wrong:
   - A break condition that asks the detective to put an exhibit's entry must name an entry that
     is still printed. A holding line, retreat, timeline event or playbook answer must not quote
     or lean on an exhibit line you cut, and must not say a cut fact "is in the case file".
   - `commonKnowledge`, the opening, the hotspot lines, `partnerQuestion.when`, `timekeeping` and
     the `backgroundStory`'s list of what is and is not printed must all match the trimmed page.
   - One truth, told one way, in every field.
6. **Audit the cut.** Go down the keep-list again and write, beside each row, where its fact
   stands now. Then read the trimmed public text as a player who knows nothing: can each gap be
   bridged by a careful reader, and is there exactly one solution still?

## Checks and tests

- `cd worker && npx tsc --noEmit && npm test`; `NODE_USE_ENV_PROXY=1 OPENAI_API_KEY=sk-dummy npx
  tsx scripts/check-schema.ts`; `cd game && npx tsx scripts/check-case.ts case_0NN` and
  `npx tsx scripts/words.ts case_0NN`.
- With the real models, about 45 exchanges in all (the play-test runners named in the launching
  message; read each script before you run it; a 401 is usually passing, retry once):
  - Conan cold, "What should I do next?", three times, and once after each secret opens: whom he
    sends the player to, and that he does not hand over the trick.
  - Each suspect: the break condition put properly once (does the trimmed admission come out, is
    it judged a reveal by the referee three times in three, and where in it, by character count,
    the next link falls), and one near miss (must hold).
  - The killer: pressed three ways after the killer's own secret is out; never concedes the
    killing in questioning.
  - The gathering: the right charge with the full proof (the killer breaks), and the right charge
    with nothing but the trimmed papers (say what happens).
  When a test disagrees with your reading of the file, the test is right: fix the file and test
  that point again.

## The report, `drafts/caseNN/build/trim.md`

The keep-list with its "after" column; the length table before and after, beside the limits;
what was cut from each exhibit in a line; every fact moved off the page and where it went; every
limit missed and why; the tests with the telling exchanges quoted; what you are unsure of.

Final message, at most 14 lines: the before and after numbers; any limit missed; whether the
chain still closes and on what; who Conan sends the player to at each stage; anything a test
showed that you could not fix.
