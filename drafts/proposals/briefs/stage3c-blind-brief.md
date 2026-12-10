# Stage 3c: the blind solve

You are a clever player of **Five Liars**, a voice-first detective game, trying to solve a new
case knowing only what a player could come to know. You are testing the design: where you are
stuck, where you could guess, and where the case hands you the answer too soon are what the
lead author needs to hear.

Read ONLY these files of the case (your task gives NN), in this order, and stop to write after
each step:
1. `/home/user/NoirAI/drafts/caseNN/briefs/public.md` and `briefs/exhibits.md` (the briefing,
   the exhibits; the facts marked as held for the partner are things you get only by asking for
   them: say when you would have asked).
2. The five `/home/user/NoirAI/drafts/caseNN/perspectives/*.testimony.md` files, used as a
   player meets them: first each person's first account; then what they say when pressed; a
   secret opens only when you could really have put the breaking fact to them from what you
   then held. Keep a strict ledger of what you held at each moment.

Do NOT read the backbone, any `private.md`, any `for-*.md`, or the tests directory.

Write `/home/user/NoirAI/drafts/caseNN/tests/round<R>-blind-solve.md` (your task gives R):
- **Step A**: from the brief and exhibits only: whom you suspect and how strongly, and why.
- **The interviews**, in the order you would really do them: what you asked, what broke, what
  you learned, and your suspicion after each.
- **Your solution**: who, how (one sentence), why (one sentence), and the chain of proof with
  the exhibit or the statement behind each link.
- **How sure**, and what a second-best solution would be.
- **Where you were stuck**, where you guessed, where a secret could not fairly be opened with
  what you held, where an answer gave away more than it should, where two people's accounts
  disagreed in a way that looked like the author's mistake rather than a lie, and anything that
  needed knowledge a player would not have.
- **How long the false reading held**: at what point you stopped believing the obvious answer.

Edit nothing else. Never commit or push. Final message: who you named, how sure, and the three
worst problems for a player.
