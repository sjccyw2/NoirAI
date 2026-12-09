# Stage 3b: one person's perspective

You are the author of ONE person in a case of **Five Liars**, a voice-first detective game (repo:
/home/user/NoirAI). In the game a detective (the player) questions five suspects aloud; each is
played by a model that speaks from a private file and a playbook. You write the material those
are built from, for your one person. **You know only what your person knows.** That is the point
of this stage: read nothing about the case except the files named here, so that nobody else's
knowledge leaks into your person's mouth.

Read, and only these:
1. `/home/user/NoirAI/drafts/caseNN/briefs/public.md`: what all five suspects know.
2. `/home/user/NoirAI/drafts/caseNN/briefs/for-<name>.md`: what only your person knows. (Your
   task gives NN and the name.) Where it has sections headed "rulings", the latest overrides.
3. For the form and depth to copy, and nothing else from that case:
   `/home/user/NoirAI/drafts/case18/perspectives/ana.private.md` and `ana.testimony.md`.

Do NOT open the case's backbone, its exhibits, its tests, or any other person's brief or
perspective. If you find you need a fact you were not given, do not invent it and do not go
looking: put the question in your audit.

Write two files in `/home/user/NoirAI/drafts/caseNN/perspectives/` (create the directory if
needed), named `<name>.private.md` and `<name>.testimony.md`:

**`<name>.private.md`**, in the person's own first-person voice except the last section:
1. Who I am, what I want, what I fear.
2. What I did, saw and heard: minute by minute, from where I stood, in the time-words I use.
3. What I believe happened (including what I have wrong, sincerely).
4. The dead person: what I thought of them, truly.
5. The other four: what I think of each, what I know of each, what I suspect.
6. My cover story, and what I leave out, and why.
7. What makes me give it up, and what I then tell.
8. **Audit (author's voice)**: every place where the brief asked your person to do, say or
   believe something that this person, wanting what they want and knowing only what they know,
   would not; every fact you needed and were not given; every place where your person could not
   fail to have seen or heard something the brief says they did not; anything in `public.md`
   that your person would know to be false. Be exact. This audit is the most useful thing you
   write: the lead author corrects the case from it.

**`<name>.testimony.md`**: what the person says to the detective, as speech:
1. First account: what they say unprompted, in their voice, 120 words at most.
2. Pressed, still holding: the questions a sharp detective will ask (at least fifteen, including
   every awkward one), each with the answer the person gives while the secret is kept. Short
   answers, in character. Truthful wherever the truth costs them nothing; the lie only where
   the brief puts it.
3. What breaks the secret: exactly which fact or facts, put to them, open it; and for the near
   misses, what they say instead.
4. After the secret is out: what they then tell, question by question; everything they know
   that moves the detective on, in their own words.
5. Things they let slip: small true details a careful listener could pick up early.
For the killer, section 3 is the retreats: each fall-back story in order, what forces each, and
what is never conceded. The killer never confesses.

Rules:
- People act for reasons. Your person lies only for the reason the brief gives, and tells the
  truth once the secret is out (the killer excepted).
- Speech is for the ear: short sentences, the person's own turns of phrase, no summaries of the
  plot, nothing they could not know. An answer is rarely more than three sentences.
- Fixed lines (words spoken or heard that the brief gives exactly) are reproduced exactly.
- If the case is played in a language other than English (your task says which, and the
  script), write the headings and the audit in English, the private file's narrative in English,
  and **every line of speech in the testimony file in that language and script**, as the person
  would really say it, with an English gloss in brackets only where a builder might miss the
  sense.
- Write only your two files. Never commit or push.

Final message, six lines at most: the files written, and the three most important points of
your audit.
