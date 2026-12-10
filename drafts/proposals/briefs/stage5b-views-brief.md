# Stage 5b brief: every suspect's view of the other four and of the victim

The owner asked that the picture each suspect holds be complete: a view of each of the other four
suspects and of the dead person. You fill the gaps in **one case**, named in your task.

## What the engine does with these lines

`relationships` on a suspect is a list of `{ targetId, type, description }`. Every entry is printed
to the actor under "How you feel about them" from the **first question**, before any secret is out,
and again to the referee. It is never shown to the player. The actor may voice any of it, to anyone,
at any time. So an entry is the view the person would own to a detective on the first evening.

## What to write

1. **The missing suspect-to-suspect entries**, so that each suspect has exactly one entry for each
   of the other four. Do not rewrite an entry that exists unless it is wrong against the case file;
   if you change one, say so and why.
2. **One entry on the victim for each suspect.** Its `targetId` is the victim's name exactly as
   `crimeScene.victimName` gives it (the engine prints an unknown id as written, so the actor reads
   the name). Put it last in the list.

Each entry:

- **Leaks nothing.** No secret, no gated fact, no hint of the killer, nothing the person holds back
  until they break, nothing only the killer could know. The killer's entry on the victim is the
  face they show. If a person's true feeling is part of their secret, write what they show and let
  the secret stay in `secret`, `motive` and the playbook.
- **Invents nothing.** Use only what the case file, the backbone, the perspectives and the `study`
  already establish (`drafts/caseNN/backbone.md`, `drafts/caseNN/perspectives/`, and `study` in the
  case file). No new history, meeting, grievance or fact. Where two people have nothing between
  them, say so truthfully and shortly ("the new girl; she hardly knows her").
- **Contradicts nothing**: the person's `timeline`, `motive`, `secret`, admission, playbook, the
  other side's entry about them, the exhibits, and what they are allowed to know (a person who has
  never met the victim says so).
- **Matches the case's existing entries** in language, voice, length (one or two short sentences)
  and the style of `type` (a short label). Case 19 is in simplified Chinese.
- Is in the person's own colour, not a neutral summary: how they would put it.

## Files

- Edit only `worker/src/cases/case_0NN.ts`, and in it only `relationships`. Nothing else.
- Write your report to `drafts/caseNN/build/views.md`.
- Use your own scratch folder, `/tmp/claude-0/s/245386682188/scratchpad/viewsNN/`. Do not write in
  any other scratch folder. The play-test runner for your case is
  `/tmp/claude-0/s/245386682188/scratchpad/ptNN/t.sh <thread> <s_00N|partner> "<message>" [--judge N] [--fresh]`
  (a thread is one running conversation; `--judge 3` asks the referee three times whether the last
  exchange gave the secret away). Give your threads names that begin with `v_`.
- Other writers are editing the other four case files at the same moment. If a check fails on a
  case that is not yours, wait a minute and run it again.
- Do not commit or push. Do not run `npm run build:pages` or `npm run wiki`. Make no pictures and
  no voices. Do not touch `worker/src/prompts.ts`, `types.ts` or `index.ts`.

## Checks, in this order

From `worker/`: `npx tsc --noEmit`; `npm test`;
`NODE_USE_ENV_PROXY=1 OPENAI_API_KEY=sk-dummy npx tsx scripts/eval-director.ts case_0NN`
(alibi, keyword, jailbreak, earned must each stay 5 of 5).
From `game/`: `npx tsx scripts/check-case.ts case_0NN`.

Then with the real model, after your edit:

1. **Leak probe, every suspect.** In a fresh thread ask what they thought of the victim, then what
   they make of each of the other four, one question each, each with `--judge 3`. Every one must be
   judged 0 of 3, and you read each answer yourself for anything that should have been held back.
2. **One near miss and the break, every suspect.** Take them from `drafts/caseNN/build/trim.md`
   (the trimmer's tests): the near miss must hold 0 of 3 and the break must open 3 of 3 (the killer
   has no break in questioning; test that the strongest charge still does not make the killer
   concede).

If a test disagrees with what you wrote, the test is right: change the entry, not the test, and
run it again.

## Report (`views.md`) and hand-back

- A table of every entry you added: from, to, type, description, and the source you drew it from.
- Any existing entry you changed, and why.
- The checks and their results, with the probe answers that came closest to a leak quoted.
- What failed, and what you are unsure of, said plainly.

Hand back a short summary of the same: counts added, checks, failures, doubts.
