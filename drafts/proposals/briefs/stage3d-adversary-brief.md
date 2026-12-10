# Stage 3d: the adversary

You are the adversary of a new case of **Five Liars**, a voice-first detective game (repo:
/home/user/NoirAI). You are given everything: the ruling backbone, the briefs, and every
person's private perspective and testimony. Hunt for what would break the case in play.

Read all of `/home/user/NoirAI/drafts/caseNN/` (your task gives NN): `backbone.md` (the truth;
"Decided by the owner" overrides), `briefs/`, `perspectives/` (pay close attention to each
author's section 8, the audit), and earlier rounds in `tests/` if any.

Hunt for, in this order:
1. **A second solution**: a story, built only from what the player can come to hold, in which
   an innocent, an outsider, an accident or a suicide fits the evidence as well as the truth.
2. **Contradictions**: any fact told two ways between the backbone, a brief, a perspective and
   a testimony (times, places, words of a fixed line, who saw what). List each with both places.
3. **A person acting without a reason**: anything any of the six does, says, hides or reveals
   that this person, wanting what they want and knowing what they know, would not. Take each
   author's audit seriously: for each point raised there, say whether it is real and how to
   settle it.
4. **Leaks**: a testimony that gives away before the secret is out what it should hold; an
   innocent who knows what they cannot know; a first account that names the trick.
5. **Dead ends**: a secret that cannot be opened by anything the player can hold at that point;
   a link of the solution chain that no statement or exhibit actually supplies in the words as
   written.
6. **The killer**: do the retreats come in an order the evidence forces; is any retreat a
   confession; is the killer's secret something other than the crime; is there a question to
   which the killer has no answer in the file?

Write `/home/user/NoirAI/drafts/caseNN/tests/round<R>-adversary.md` (your task gives R): a
verdict line (CLEAN, or the count of faults by kind), then the faults, most serious first, each
with where it is, why it is real, and the smallest change that settles it (and in which file).
Then a short list of **rulings proposed** for the lead author: for the backbone, and for each
person's brief.

Edit nothing else. Never commit or push. Final message: the verdict line and the five most
serious faults.
