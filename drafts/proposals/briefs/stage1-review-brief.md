# Hostile review of a stage-1 proposal (setup and trick) for a Five Liars case

You are a hostile reviewer. A designer has proposed the setup and the trick for a new case of
**Five Liars**, a voice-first detective game (repo: /home/user/NoirAI). The lead author must decide
whether this candidate is good enough to be built into a full backbone (a minute-by-minute
timeline, five suspects, exhibits, a chain of proof). A flaw found now costs nothing; found later
it costs days. Your job is to break the candidate named in your task. You are not asked to be
fair to it. You are asked to be right: a flaw you report must be real, and you must say how sure
you are.

Read:
1. `/tmp/claude-0/s/245386682188/scratchpad/stage1-brief.md`: the brief the designer worked to,
   including the list of the eighteen existing cases, the banned stock devices, the engine's
   limits and the seven-point gate.
2. The proposal file named in your task: ONLY the candidate named, plus the designer's own
   "hostile reading" at the foot (so you do not repeat it; do test whether its fixes really hold).
3. For the standard to hold it to, the Truth / Trick / proofs sections (top ~50 lines) of
   `/home/user/NoirAI/drafts/case15/backbone.md` and `/home/user/NoirAI/drafts/case18/backbone.md`.

Attack on these lines, in this order, and spend most effort where the candidate is weakest:

1. **Second solutions.** Using only what the proposal says would be in evidence, build the best
   case you can against each of the four innocents in turn, an outsider, accident and suicide.
   For each: does the proposed evidence really close it, or only assert that it does? Could the
   killer's own story survive every proposed proof (what is the best lie left to them)?
2. **The mechanism, physically and in time.** Walk the timeline minute by minute. Distances,
   sight lines, sound, strength, how long each act takes, who must have passed whom. What had to
   go right by luck? What would the people nearby actually have noticed?
3. **Reasons.** For the killer at each step (deciding, preparing, killing, covering, the story
   told after) and for the victim and each innocent: would this person, knowing only what they
   knew then, do this? Was there a simpler, safer way to get what they wanted? Any step that
   happens because the plot needs it.
4. **The one fact.** Is it true (check on the web if it carries weight and you doubt it)? Is it
   really ordinary knowledge or fairly given? Would the people in the story have been fooled by
   it, when they live there and know the place better than the player? Would a police officer of
   that time and place have missed it?
5. **The player's side.** Is the obvious reading really tempting? Is there a shortcut by which a
   player names the killer without seeing the trick (a tell, a motive that stands out, a process
   of elimination that is too easy)? Is the "how" really one sentence? Is anything the player
   must know specialist knowledge?
6. **Stock and repeats.** Does it resemble a published mystery's trick you know of (name it), a
   banned device, or one of the eighteen? Would a seasoned mystery reader groan?
7. **The engine.** Anything the game cannot do (a sixth speaker, a witness who must stay wrong,
   evidence that points at one person by itself, a killer whose only secret is the crime).

Use web search where a fact carries weight. Then write your review to the file your task names
(create it; edit no other file; never commit or push), in this form:

- **Verdict** in one line: SOUND (build it), REPAIRABLE (build it only with the repairs below), or
  BROKEN (do not build; say why no repair is likely).
- **Fatal or serious flaws**, most serious first. For each: what it is, why it is real (the
  minute, the person, the exhibit), how sure you are, and the smallest repair that would close it
  without spoiling the trick, or "no repair found".
- **Lesser flaws**, briefly, same form.
- **What is strong** and must be kept, in three lines at most.
- **The decisions stage 2 (the backbone) must make** to keep it airtight: a short list.

600 to 1,200 words. Plain English. Your final message back should be the verdict line and the
two or three most serious flaws in a sentence each.
