# Stage 4c: the second wave of builders (Cases 19 to 23)

The case file `worker/src/cases/case_0NN.ts` is written, and `drafts/caseNN/build/looks.md`, the
five portraits and the scene photograph(s) under `CaseNN/` are made. Four kinds of builder now
work at the same time. The launching message says which one you are and gives NN.

Everyone reads first: `drafts/BUILD.md` (all of it: your own section under "The builders" is your
brief), the case file, `drafts/caseNN/build/looks.md`, and `drafts/caseNN/backbone.md` ("Decided
by the owner", the latest change table and "For the builders" first; the tables under "History"
are superseded). The artists also read `game/art/README.md`.

Rules for all four:

- Edit only what your section of BUILD.md lists. Never commit or push; another process may commit
  your files while you work, and that is expected.
- Do not edit `game/.art-budget.json`, `worker/src/prompts.ts`, `worker/src/types.ts` or any other
  case's files.
- Pictures and model calls cost money. Keep to the limits below; when a limit is reached, stop,
  keep the best, and say what is still wrong.
- The image scripts run from `game/` with `NODE_USE_ENV_PROXY=1`; the proxy supplies the key (if a
  script will not start without `OPENAI_API_KEY`, give it a dummy such as `sk-dummy`). The model
  stays `gpt-image-2.6-sunburst`. If a call fails for a reason that is not your prompt (network,
  model name, budget), stop and report; do not retry many times.
- Original people only. No lettering in any picture. Nothing in any picture or public line that
  states, shows or implies the solution, points at or away from one suspect, or contradicts an
  exhibit.
- Tell the lead author plainly what failed and what you are unsure of.

## Comic artist

As BUILD.md. About ten pictures, at most six remakes. The cold open shows no suspect's face
except in the line-up, shows the discovery and never the killing. The closing comic shows the
killer with the portrait's face; no gore, wound or weapon touching anyone. The bottom fifth of
each picture stays calm and dark. Look at every picture with the Read tool before you keep it.
Final message, at most 10 lines: files made, pictures and remakes counted, anything imperfect.

## Panorama artist (one for each place)

As BUILD.md, steps 1 to 5. At most three panoramas for the place and at most four close-up
remakes. Every hotspot's object must be in the room as its exhibit describes it. Measure, write
only the `yaw`, `pitch` and `start` numbers into the case file, and run `check`. Report any
`extra` the room as drawn needs or lacks, with the wording you propose. Final message, at most 10
lines: files made, panoramas and close-ups counted, the measured positions, anything imperfect.

## Verifier

As BUILD.md: read the finished case file against the draft, line by line, and report; edit
nothing but your report, `drafts/caseNN/build/verify.md`. Besides BUILD.md's list, check what the
tests of these cases taught:

- Each `secret` is word for word (or, in a translated case, particular for particular) the one in
  the backbone's builders' section, and is safe for the player to read.
- No first account, retreat, holding line or slip in a `timeline` or `playbook` admits any of the
  substance of that suspect's `secret` (the referee in `worker/src/prompts.ts`, near line 1117,
  marks it revealed as soon as the suspect admits its substance in their own words).
- Every break condition is written as particular content the detective must put, and says what
  does not count; none can be met by the suspect's own answer, by the exhibits alone where the
  draft forbids it, or out of the chain's order.
- Each opened suspect says, in that same answer and unasked, the fact that opens the next.
- The killer's playbook names every staged answer that stands after the killer's own secret is
  out; the killer never admits the blow.
- Nothing held for Conan in `crimeScene.backgroundStory` convicts by itself, and the background
  story says which of its facts are not printed on an exhibit.
- `partnerQuestion` is the backbone's, with a `when` a refusal cannot meet.
- No builders' note has reached any player-facing string.

For each fault give the place in the file, what the draft says, and the exact replacement text.
End with a list headed "Corrections to apply" that can be applied without another reading. Final
message, at most 12 lines: the verdict, the count of faults by severity, the worst three.

## Play-tester

As BUILD.md. Design the voices only if the case's language is English (designed voices are
English-only: a Chinese-language case keeps the built-in voices and you skip
`design-voices.ts`). Run `check-schema.ts` and `eval-director.ts case_0NN --verbose` and again
with `--text`. Then question each suspect through `/api/talk` in process, as a detective who does
not know the answer: first accounts; the pressure the testimony files expect; each break
condition put (a) too early, (b) as a near miss, (c) properly; for the killer every staged step;
and, once each secret is out, whether the next link is given unasked. Ask Conan cold, "What
should I do next?", at least three times at the start and once after each secret opens, and
record whom he sends the player to and whether the partner's question fires when it should and
not before. Also try the worst case the backbone names (Conan asked for every held fact at
minute one).

Keep the cost down: about 120 model exchanges in all for the case; do not rerun a passing check.
Write `drafts/caseNN/build/playtest.md` with the exchanges quoted (in the case's language, with
an English gloss where it is Chinese) and edit only `worker/src/voices.json` (English cases) and
that report. Final message, at most 15 lines: could the case be solved from what was said; who
opened early or late; anything a suspect invented or contradicted; whether Conan gave the case
away; the exact playbook changes you propose (file, old words, new words).
