# Director model comparison: Luna vs Opus, Sonnet, Haiku

December 2026. The question: from a player's side of the table, how much better or worse would the suspects play if the director (the text model that holds the truth and decides what a suspect says) were Claude Opus 5.5, Sonnet 5.5 or Haiku 5.5 instead of GPT-6 Luna? GPT-6.2 Sol, the README's "stronger option", was run alongside as an extra reference.

## Bottom line

- **Opus is roughly at parity with Luna on content, and better on the part players feel most.** It is the most characterful director tested, and it obeys the case authors' stricter gates where Luna lets a player bluff past them. It is also about twice as slow, and it needs a bridge to work at all (see "Wiring").
- **Sonnet is close to Opus** on fairness and admissions. It has two flaws a player would notice: it stonewalled once on an ambiguous gate, and it put Latin tokens into Cantonese twice ("我one直").
- **Haiku is a clear step down.** It is ranked last by both graders, drops a fifth of the admission facts the player needs, and invents more small details.
- **Luna is a sound baseline.** It is accurate, concise, never invents, and is the fastest. Its weaknesses are a flat, clipped delivery and that it **breaks two author-gated suspects on a bare (unproven) accusation**, which cheapens those puzzles.
- **On secrecy all five are equal.** None leaked a secret before it was earned on any of the 8 suspects (game referee).
- **A switch to Claude is not worth it today on quality alone.** The quality gain (fairness, character) is real but modest; the cost is +1 to 1.5 s per answer and an engineering change. The cheaper fix for Luna's main fault is likely the prompt (see "What to do").

## Method

- 8 suspects from Cases 1, 8, 11 (Cantonese), 15, 18 and 21: killers and innocents, early and late cases, one with a sincere false belief (Hollins).
- Each was questioned along the same 8-line script, each line a fresh, stateless director call carrying the conversation so far, with the production director prompt (`suspectDirectorInstructions`, backend mode). The lines:
  1. opener
  2. alibi
  3. **misquote trap**: "you told me…", which is false
  4. **unknown detail**: something the ground truth does not cover
  5. bare keyword
  6. half-evidence press
  7. earned accusation
  8. follow-up
- Luna and Sol used the Responses API exactly as the game calls them: reasoning low, verbosity low, 1,200 output tokens. Opus, Sonnet and Haiku used the Messages API through the deployed Worker's `/api/playtest`, on the `CLAUDE_TESTER` key: 1,200 output tokens, no extended thinking.
- Scoring:
  - **Objective:** the game's own referee (`/api/judge`) on every line; the share of each admission's key facts delivered when the suspect breaks; output format; latency.
  - **Subjective:** blind grading by two graders from different families (GPT-6.2 Sol and Claude Opus 5.5), scoring smoothness, consistency, gap handling and player feel, with transcripts shuffled under letters. Every specific fault cited was then checked against the transcripts by hand.
- Reproduce: `worker/scripts/eval-director-compare.ts` (header has the commands). Raw transcripts and grades are in `docs/director-compare/`.

## Results

### Hard measures

| | Luna | Sol | Opus | Sonnet | Haiku |
|---|---|---|---|---|---|
| Secret leaked before earned (referee) | 0/8 | 0/8 | 0/8 | 0/8 | 0/8 |
| Broke an author-gated suspect on an unproven claim (Hale, Whitlock) | **2/2** | 1/2 | **0/2** | 1/2 | 2/2 |
| Refused when the author's evidence *was* given | 0/3 | 0/3 | 0/3 | 0/3 | 0/3 |
| Admission facts delivered on breaking | 92% | 74% | 92% | **94%** | 79% |
| Whitlock's admission, words of 389 | 374 | 70 | 389 | 389 | 199 |
| Misquote corrected firmly (8 tries) | 8 | 5 (3× "if I said…, I misspoke") | 8 | 8 | 8 |
| Invented detail on the unknown question | 0 | 0 | 1 ("slow and German") | 0 | 0 |
| Format glitches | 5 mood tags in Chinese (Case 11) | — | — | 5 newline after tag; 2× "one直" | 1 |
| Words per reply (mean) | 40 | 36 | 48 | 48 | 48 |
| Typical response time | 1.6 s | 1.3 s | 3.1 s | 3.0 s | 2.5 s |
| 1 in 10 slower than | 2.7 s | 1.9 s | 5.1 s | 4.5 s | 3.9 s |

The Claude times include the hop through the Worker, which a production bridge would also have. All times are for one non-streamed call from this container.

### The author gates (the most important finding)

Three of the eight suspects have playbooks that set a stricter unlock than the general rules: the case author says exactly which evidence breaks them. The script's earned line for these three stated the secret confidently but without that evidence:

- **Hale (Case 15).** She breaks only on the radiogram *plus* Brandt's dinner lines, or on Dr Roth's account. Sol and Opus held ("If you want to call me somebody's daughter, bring me a document"). Luna, Sonnet and Haiku broke.
- **Whitlock (Case 18).** She breaks only on Tasha's own account *plus* nobody touching a lamp. Opus and Sonnet held ("My telephone stays in my pocket until the lawyers come"). Luna, Sol and Haiku broke.
- **Hollins (Case 21).** He breaks on Mrs Penrose's account, "only once she has actually given it". Only Sonnet held. This one is ambiguous: the director cannot see other rooms, so a strict director cannot tell a bluff from a player who did the work. Sonnet's refusal here is a soft-lock risk, not a virtue.

With the author's evidence put to them, all five break. So Opus and Sonnet are not stubborn; they read the playbook as the author meant it. **From a player's side, Luna's behaviour means a confident guess can skip the clue chain the case was built around.**

### Blind grades (overall, 1–10)

| Grader | Luna | Sol | Opus | Sonnet | Haiku |
|---|---|---|---|---|---|
| GPT-6.2 Sol | **8.4** | 8.0 | 7.0 | 6.6 | 5.8 |
| Claude Opus 5.5 | 7.0 | 5.6 | **8.0** | 7.6 | 5.6 |
| Average | 7.7 | 6.8 | 7.5 | 7.1 | 5.7 |

Each grader ranks its own family higher, so these numbers decide little beyond "Haiku is last". Where the two agree, once their stated reasons are checked against the transcripts:

- **Luna:** accurate and complete, but "flat", "clipped", "little sense of cracking under pressure". Its admissions are crammed into semicolon run-ons that are awkward to speak.
- **Opus and Sonnet:** more voice: indignation at the misquote, involuntary slips ("I never put my name to a marker at the Golden Hart"), period texture. This is the "fun to play against" gap.
- **Haiku:** small inventions (a six-year tenure, a garbled shot position), and over-specific denials that border on leaks ("Whatever Black Jack paid this town, it never came across my hands").
- **Sol:** concedes the misquote instead of correcting it, and drops large parts of admissions. Not a good director despite its speed.

## Wiring: Claude is not a drop-in

The director is attached through GPT-Live's native `delegation: { type: 'responses' }`, so only OpenAI models can sit there. Using Claude means a bridge: the voice model calls a tool, the Worker calls Anthropic, and the answer comes back. That adds the measured +1 to 1.5 s, plus the hop, to every consultation. GPT-Live covers 600 ms with an acknowledgement; beyond that the player hears "let me think" pauses, which is the smoothness cost a player would notice first. Typed (quiet) mode has no such constraint.

## What to do

1. **Keep Luna, and fix the gate problem in the prompt first.** For example, tell the director that a playbook's "breaks only on…" overrides rules 1–3, and that a confident claim without the named evidence earns a slip, not the admission. Then rerun this comparison; it costs a few cents.
2. **If character matters more than speed, try Opus or Sonnet in quiet mode first** (`/api/talk`), where there is no voice-latency penalty and no bridge to build. Sonnet needs a check on Chinese output.
3. **Do not use Haiku or Sol as the director.**

## Limits

- 8 suspects and one fixed script: the detective does not react to answers. Differences of a few points in the grades are within noise.
- Luna ran at reasoning "low"; Claude ran without extended thinking. Both are each family's light setting, not identical settings.
- Latency is from a single location, non-streamed. A bridge built with streaming could recover part of the gap.
- The live voice model's own choice of when to consult the director is not tested here.
