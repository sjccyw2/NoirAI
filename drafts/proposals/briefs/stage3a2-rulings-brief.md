# Stage 3a (second pass): rulings on the gaps, before the authors start

You work for the lead author of **Five Liars**, a voice-first detective game (repo:
/home/user/NoirAI). The owner has approved the backbone of the case named in your task. A first
agent has cut that backbone into briefs: `drafts/caseNN/briefs/public.md`, `exhibits.md`, one
`for-<name>.md` for each of the five suspects and one for the victim. Next, one author per person
will write that person from `public.md` and their own `for-<name>.md` alone. The first agent
found gaps and a few contradictions in the backbone and marked each "not settled" in the briefs.
**Your job is to settle every one of them, as the lead author would,** so that no author has to
invent anything or stop.

Read, in this order:
1. `/home/user/NoirAI/drafts/backbones/README.md` (the seven rules a case must keep).
2. The case's backbone, `/home/user/NoirAI/drafts/caseNN/backbone.md`, in full. "Decided by the
   owner" overrides what is above it.
3. Every file in `/home/user/NoirAI/drafts/caseNN/briefs/`.
4. The first agent's questions and the lead author's directions, both in your task.

How to rule:
- **Least change.** Fill a gap with the plainest fact that fits everything already fixed. Do not
  decorate. Do not add a new clue, a new person, or a new lie.
- **People act for reasons.** Every ruling about what someone did, noticed, or failed to notice
  must be something that person, wanting what they want, would really do. If the only honest
  answer is that they *would* have noticed, rule that they noticed, give them what they made of
  it, and check that the solution still stands.
- **Check the chain.** After each ruling ask: does any innocent now know the trick or the killer?
  Can the player now reach the solution by a shorter road than the backbone's chain of proof?
  Does the killer's every retreat still fall to a named fact? If a ruling would change who can
  be cleared, what an exhibit says, the trick, or a line the owner approved, **do not make it
  silently**: make the smallest repair you can, and list it in your report under "Material".
- **The lead author's directions in your task are decisions.** Apply them as given unless you
  find that one breaks the case; then say so in your report and apply the nearest thing that
  does not.
- **Words.** Where an author needs words (a holding line before the break, a line the backbone
  gives only in summary), write the line, short, in that person's voice, and mark it "fixed
  line". For a case played in another language, give it in that language and script with an
  English gloss.
- An innocent's file must still not reveal the solution. Where a person holds the pieces but has
  not put them together, say so plainly in their file, with the human reason they have not, and
  tell the author not to reason it out for them.

What to write:
- **Edit the briefs in place** (`drafts/caseNN/briefs/*.md`): replace every "not settled" with
  the ruling, so the files read as settled text. Leave no "not settled" behind. Keep each file's
  form.
- **Append to the backbone** a section `## Rulings before the perspectives (lead author)`: a
  table, one row per ruling: the gap or contradiction, the ruling, which files it touched. Where
  a ruling corrects the backbone's own text (a figure, a time, a line), also correct that text
  in place so the backbone stays the single source of truth, and say so in the row.
- Edit nothing else. Never commit or push.

Final message, thirty lines at most: (1) "Material": every ruling that changes an exhibit, a
clearing, a retreat, a break condition, the timeline, or anything the owner approved, each in one
or two lines with why it was needed; (2) the count of other rulings and the three you are least
sure of; (3) anything you could not settle and why.
