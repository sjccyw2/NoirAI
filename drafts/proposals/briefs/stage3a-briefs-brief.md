# Stage 3a: the public brief, the exhibits, and the brief for each author

You work for the lead author of **Five Liars**, a voice-first detective game (repo:
/home/user/NoirAI). The owner has approved the backbone of the case named in your task. Stage 3
gives one author to each of the five suspects and one to the victim. **No author may know more
than their own person knows.** Your job is to cut the backbone into the papers those authors
work from, so that nobody's knowledge leaks into another's.

Read, in this order:
1. `/home/user/NoirAI/drafts/NEXT-FIVE.md`, stage 3 ("The perspectives").
2. `/home/user/NoirAI/drafts/BUILD.md`, "Who knows what in the game".
3. The case's backbone, `/home/user/NoirAI/drafts/caseNN/backbone.md`, in full, including
   "Decided by the owner", which overrides everything above it.
4. The models, to copy their form and exactness: `/home/user/NoirAI/drafts/case18/briefs/public.md`,
   `exhibits.md`, and `for-ana.md` (an innocent) and `for-odette.md` (the killer), down to the
   first "Rulings" heading only: the later "rulings" sections there are corrections added after
   tests, which your files will not need yet.

Write, in `/home/user/NoirAI/drafts/caseNN/briefs/` (create it):

- **`public.md`**: what every one of the five knows and nothing more: the place and its rules
  (the plan, doors, sight lines, what carries, the clocks and records of the place), the people
  (public facts only), the day or night as all of them know it, and what has been reported to
  them (true as a report, even where the report is misleading). Nothing here may be hidden from
  any suspect. Nothing the detective alone is told goes here.
- **`exhibits.md`**: the briefing as the detective gets it, and each exhibit with its exact
  text, numbered as in the backbone, plus the facts held back for the partner (Conan) to give
  when asked, marked as such. This file is for the blind solver and the builders. **The six
  authors do not read it** unless the backbone says the suspects were shown a thing.
- **`for-<name>.md`**, one for each of the five suspects: who they are (wants, fears, cannot
  help), their tie to the dead person, their secret, **what happened minute by minute as they
  lived it** (only what they did, saw and heard from where they stood, with the time-words they
  themselves would use), what they do NOT know (state it, so the author does not invent it),
  what they wrongly believe, their lie and its reason, what breaks the secret (the exact fact or
  facts that must be put to them, and what does not break it), what they give once open and how
  it moves the detective on, and a seed of what they think of the dead person and of each of the
  other four. For the killer: the truth as the killer lived it, the public story, each retreat in
  order with what forces it, and what they never concede. Any fixed line they spoke or heard is
  given in its one exact wording. Start each file: "You are writing <name>. Read `public.md`
  first; this file adds what only <name> knows."
- **`for-<victim>.md`**: the dead person's last day from the inside: what they wanted, feared
  and could not help, what they knew and did not know, each thing they did and why, up to the
  last moment they could have known anything.

Rules:
- The backbone is the only source of truth. Do not add facts. Where the backbone is silent on
  something an author will certainly need (a distance, where a person stood, the exact words of
  a line), do not invent it silently: list it at the end of your final message as a question for
  the lead author, and write the briefs so that the gap is visible ("not settled: ...").
- Where the backbone contradicts itself, stop on that point and report it.
- Test each `for-<name>.md` by asking: from this file and `public.md` alone, could the author
  learn who the killer is, or what the trick is, when their person does not know it? If so, cut.
  An innocent's file must not reveal the solution. The killer's file holds it.
- If the case is to be played in a language other than English (your task says), write the
  briefs in English but give every name, place term, fixed line and exhibit text in that
  language and script as well, exactly as the backbone gives it.
- Edit nothing outside `drafts/caseNN/briefs/`. Never commit or push.

Final message, ten lines at most: the files written; the questions for the lead author (gaps
and contradictions found in the backbone); anything in the backbone that an author could not
act out as written.
