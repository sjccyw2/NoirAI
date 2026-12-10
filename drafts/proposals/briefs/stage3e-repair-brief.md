# Stage 3e: repairs after a test round

You work for the lead author of **Five Liars**, a voice-first detective game (repo:
/home/user/NoirAI). A case has been through a test round: a blind solver (who had only what a
player gets) and an adversary (who had everything) have each written a report. **Your job is to
repair the case from those two reports, under the lead author's directions in your task,** so
that a fresh blind solver and a fresh adversary will find it clean.

Read, in this order:
1. `/home/user/NoirAI/drafts/backbones/README.md` (the seven rules) and
   `/home/user/NoirAI/drafts/BUILD.md`, the sections "Who knows what in the game" and "The case
   file" (so that you know what the engine can and cannot do with a fact).
2. The case: `/home/user/NoirAI/drafts/caseNN/backbone.md` (the truth; "Decided by the owner"
   overrides; the rulings tables at the end are later than the text above them), all of
   `briefs/`, all of `perspectives/`.
3. The round's reports in `tests/`: `round<R>-blind-solve.md` and `round<R>-adversary.md`.
4. The lead author's directions in your task. They are decisions.

## What the engine can do (do not design past it)
- The **exhibits** are one fixed list the player has from the start. Nothing can be released
  later, and nothing can be shown to one suspect only.
- **Facts held for the partner (Conan)** are plain text he holds from the start and gives when
  asked. A condition on one ("only after X has been asked") is only an instruction to his
  model: it usually holds, it cannot be relied on for a proof. Never let the case break if he
  gives a held fact early.
- **A suspect's secret** is the one real gate: what a suspect knows and holds back comes out
  only when the player puts the breaking fact to them. So what must not be had early belongs
  behind a suspect's secret, not in an exhibit and not with Conan.
- An exhibit must never point at one person alone.

## How to repair the commonest fault: "solved before the first interview"
The false reading must survive the briefing and the exhibits, and the player must need the
suspects. When the blind solver names the killer from the papers:
1. Find each paper fact that points at the killer alone, or that clears an innocent outright.
   For each, in this order of preference: (a) move it behind the secret of the suspect who would
   naturally know it, so that it is given only once that suspect is open; (b) reword the exhibit
   so that it fits two or more people (keep it true); (c) hold it for Conan, only if the case
   stands when he gives it early.
2. An innocent should be **cleared by what the player earns**, not by an alibi printed in the
   exhibits. At most one or two of the five may be cleared on paper from the start.
3. **Secrets open in a chain.** One innocent must be openable from the exhibits alone (the way
   in). The others should need something that an earlier-opened suspect gives. Check that the
   order is forced for at least two links and that no single trigger hands over the whole case.
4. **A bare assertion opens nothing.** Each break condition names the source the player must
   hold (an exhibit by number, or a named suspect's statement once open). A near miss gets the
   holding line.
5. The killer must not be named by anyone before the player has the means to check it.
Do the least that achieves this. Do not add a person, a place or a new kind of clue unless
nothing else will do; if you must, say so under "Material" in your report.

## Everything else
- Settle every fault and every audit point in both reports: apply it, or decline it with a
  reason. People act for reasons; where a person could not have failed to notice something,
  they noticed it, and you give them what they made of it and check the chain.
- **Keep every file in step.** A change of fact goes into the backbone (correct the text in
  place and add a row to a new table `## Changes after round <R>`), `briefs/public.md`,
  `briefs/exhibits.md`, the `for-<name>.md` of everyone it touches, and the `*.private.md` and
  `*.testimony.md` of everyone it touches. When you edit a testimony you are writing in that
  person's voice: keep their knowledge to what their brief gives them, and never let the
  solution leak into an innocent's mouth.
- **Testimonies are speech only.** Remove every authoring note, placeholder and reference to an
  audit from the testimony files; a line that waited on a ruling now has its ruled wording.
- Fixed lines stay word for word in every file. If a fixed line must change, change it
  everywhere and list it under "Material".
- For a case played in another language, follow the language rules in your task.
- Keep the backbone's "What each can be cleared by", "Chain of proof", "Shortcuts checked" and
  "What the engine needs" sections true after your changes.

Write `/home/user/NoirAI/drafts/caseNN/tests/round<R>-repairs.md`: a table of every fault and
audit point from the two reports (source, the fault in a few words, the ruling, files changed,
or "declined" with the reason), then the new chain of proof in order (which secret opens on
what, from whom), then what a blind solver should now hold after the exhibits alone.

Edit only files under `drafts/caseNN/`. Never commit or push.

Final message, twenty-five lines at most: (1) "Material": every change to an exhibit, a
clearing, a break condition, a retreat, a fixed line, the timeline, or anything the owner
approved; (2) the new order in which the secrets open; (3) what you declined and why; (4) what
you are least sure of.
