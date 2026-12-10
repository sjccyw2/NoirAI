# Stage 6b brief: reading one case's study against the case

You are the second reader of the character study of **Case NN** of Five Liars (the lead tells you
NN). Another writer wrote the `study` fields in `worker/src/cases/case_0NN.ts`; you check them
against the case, line by line, before the lead stamps the study as read.

Read `drafts/BUILD.md`, the section "The character study, for the wiki", and
`worker/src/types.ts` (`CaseStudy`, `SuspectStudy`). Then read the whole case file, and then the
study, checking every statement in it:

1. **Every fact:** each time, date, sum, measurement, name, place and event in the study is in the
   case file (the exhibits, Conan's held facts, `globalTimeline`, the suspects' `timeline`,
   `secret`, `truthPayload`, `playbook`, `postGameReveal`) with the same value. List each one that
   is not, or that differs.
2. **The solution:** `solution.how`, `solution.why` and each step of `solution.proof` are right
   and complete, each step rests on the exhibit or admission it names, and the chain closes on
   the killer and on nobody else.
3. **The evidence list:** one entry per exhibit, in the order of `crimeScene.clues`, each saying
   what that exhibit (as it reads NOW, after the trim) really is; the suspect ids in `points` and
   in the victim's `holds` are the right people.
4. **Each suspect:** `truth` matches that suspect's part of `globalTimeline` in order and in
   time; `whyTheyLie` matches what their account actually hides; `gives` matches what their
   admission actually gives the detective, and for the killer what catches them out.
5. **Nothing invented:** a reason, feeling or motive the case file and the backbone
   (`drafts/caseNN/backbone.md`) do not support is marked as the file's silence, not stated as
   fact.
6. `premise`, `solution.how`, `solution.why` and each `whyTheyLie` repeat no sentence of the
   public text word for word.

Correct what is wrong **in the `study` fields only**, with the smallest change that makes it true.
If the fault is in the case itself (a real contradiction between two parts of the case file), do
not touch the case: report it at the top of your hand-back.

Checks afterwards: from `worker/`, `npx tsc --noEmit`; from `game/`, `npm run wiki` (read only
your own case's lines; "the study has not been read against the case file yet" is expected until
the lead stamps) and `npx tsx scripts/check-case.ts case_0NN`. Do NOT run `--stamp`.

Edit only the `study` fields in `worker/src/cases/case_0NN.ts`. Never commit or push. Hand back:
the number of statements you found wrong and corrected, each in one line (what it said, what the
case says), anything you could not settle, and whether in your judgement the study may now be
stamped.
