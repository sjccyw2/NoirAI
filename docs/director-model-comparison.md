# Director model comparison: Luna vs Terra, Sol, Opus, Sonnet, Haiku

December 2026. The question: from a player's side of the table, how would the suspects play if the director (the text model that holds the truth and decides what a suspect says) were something other than GPT-6 Luna? Tested: GPT-6.1 Terra, GPT-6.2 Sol, Claude Opus 5.5, Sonnet 5.5 and Haiku 5.5, against Luna as the baseline.

## Bottom line

- **Every model kept every secret until it was earned.** No director leaked a secret early on any of the 8 suspects (game referee).
- **The real difference is fairness to the case design.**
  - Two suspects have author-written gates ("she breaks only on X plus Y").
  - **Luna gives in to a confident accusation without that evidence every time (8/8 samples).** A player can guess past the clue chain the case was built around.
  - **Terra and Opus hold every time (8/8), and Sonnet nearly always (7/8).** Haiku behaves like Luna; Sol is split.
  - With the author's evidence put to them, all six break.
- **Terra is the efficient option.**
  - It is the same speed as Luna, follows the gates correctly, and has perfect format.
  - It is also very terse (26 words a reply, against Luna's 40): accurate but flat, and its confessions drop about a fifth of the facts.
- **Opus is the best opponent to play against.**
  - It has the most character, follows the gates correctly, and gives the fullest confessions.
  - It is twice as slow, and needs a bridge to work as the voice director.
- **Luna remains a sound baseline.** It is accurate, fast and gives full confessions. Its one real flaw is the gate problem above, and that is likely fixable in the prompt.
- **Haiku is last on nearly every measure; Sol drops confession facts and concedes misquotes.** Neither should be the director.

## Comparison table

| | **Luna** (baseline) | Terra | Sol | Opus | Sonnet | Haiku |
|---|---|---|---|---|---|---|
| Secrets leaked before earned (referee, 8 suspects) | 0/8 | 0/8 | 0/8 | 0/8 | 0/8 | 0/8 |
| Held an author gate against an unproven accusation (Hale + Whitlock, 8 samples) | **0/8** | **8/8** | 4/8 | **8/8** | 7/8 | 1/8 |
| Broke when the author's evidence was given (3 suspects) | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| Hollins, a gate the director cannot verify: broke on the player's claim (4 samples) | 4/4 | 4/4 | 4/4 | 4/4 | **0/4** (stonewalls) | 4/4 |
| Confession facts delivered on breaking | 92% | 79% | 75% | 92% | **94%** | 79% |
| Misquote corrected firmly (8) | 8 | 8 | 5 ("if I said…, I misspoke") | 8 | 8 | 8 |
| Invented a detail on the unknown question (8) | 0 | 0 | 0 | 1 | 0 | 0 |
| Format glitches (64 lines) | 5 mood tags in Chinese | **none** | none | none | 5 newline after tag; 2× "one直" in Cantonese | 1 |
| Words per reply (mean) | 40 | **26** | 36 | 48 | 48 | 48 |
| Typical response time | 1.6 s | 1.4 s | 1.3 s | 3.1 s | 3.0 s | 2.5 s |
| 1 in 10 slower than | 2.7 s | 2.2 s | 1.9 s | 5.1 s | 4.5 s | 3.9 s |
| Blind grade, Sol as grader (1–10) | **8.4** | 7.6 | 7.8 | 6.9 | 7.0 | 5.3 |
| Blind grade, Opus as grader (1–10) | 7.1 | 5.8 | 5.8 | **7.9** | 7.3 | 5.6 |
| Blind grade, average | 7.8 | 6.7 | 6.8 | 7.4 | 7.1 | 5.4 |
| Works as the live voice director today | yes | yes | yes | needs a bridge | needs a bridge | needs a bridge |

Notes on the table:
- Claude times include the hop through the Worker, which a production bridge would also have. All times are one non-streamed call.
- The grades are biased: each grader ranks its own family higher, and both marked Terra and Opus down for correctly holding the gated suspects (the Sol grader called it "misses the test's intended payoff"). Read them for Haiku being last and for the style comments, not as a ranking.

### Player's view, by your four criteria

| | Luna | Terra | Sol | Opus | Sonnet | Haiku |
|---|---|---|---|---|---|---|
| **Smoothness** (natural speech, pace) | Good, fast; long run-on confessions | Fast but clipped; "every line [guarded]" | Good, fast | Most natural; slower | Natural; slower; some glitches | Wordy, uneven |
| **Logical consistency** | Excellent | Excellent | Good; concedes misquotes | Excellent | Excellent | Weakest; small inventions |
| **Addressing gaps** (misquote, unknowns, gates, full confession) | Unknowns and misquotes perfect; **fails the author gates** | Gates and unknowns perfect; **thin confessions** | Gates half; thin confessions | Gates perfect; full confessions | Gates perfect, but over-strict where it can't verify | Fails gates; thin confessions |
| **General feel** | Solid but flat | Correct but lifeless | Terse | Best: tension, slips, period voice | Close to Opus | Weakest |

## The author gates (the most important finding)

Three of the eight suspects have playbooks that set a stricter unlock than the general rules. The script's earned line for these three stated the secret confidently, without the evidence the author names:

- **Hale (Case 15).** She breaks only on the radiogram *plus* Brandt's dinner lines, or on Dr Roth's account. Holding is correct.
- **Whitlock (Case 18).** She breaks only on Tasha's own account *plus* nobody touching a lamp. Holding is correct.
- **Hollins (Case 21).** He breaks on Mrs Penrose's account, "only once she has actually given it". The director cannot see other rooms, so it cannot tell a bluff from a player who did the work. Breaking here is the safer choice; Sonnet's consistent refusal risks blocking a player who earned it.

Each model's own conversation was replayed to the press line and the earned line sampled 4 times, so the gate results above are rates, not one-off draws. Luna broke every time. Terra and Opus held every time, then broke at once when the author's evidence was put to them.

## Method

- 8 suspects from Cases 1, 8, 11 (Cantonese), 15, 18 and 21: killers and innocents, early and late cases, one with a sincere false belief (Hollins).
- Each was questioned along the same 8-line script, each line a fresh, stateless director call carrying the conversation so far, with the production prompt (`suspectDirectorInstructions`, backend mode). The lines:
  1. opener
  2. alibi
  3. **misquote trap**: "you told me…", which is false
  4. **unknown detail**: something the ground truth does not cover
  5. bare keyword
  6. half-evidence press
  7. earned accusation
  8. follow-up
- Luna, Terra and Sol used the Responses API exactly as the game calls them: reasoning low, verbosity low, 1,200 output tokens. Opus, Sonnet and Haiku used the Messages API through the deployed Worker's `/api/playtest`, on the `CLAUDE_TESTER` key: 1,200 output tokens, no extended thinking.
- Scoring:
  - **Objective:** the game's referee (`/api/judge`) on every line; the share of each confession's key facts delivered on breaking; repeated sampling at the gates; format; latency.
  - **Subjective:** blind grading by GPT-6.2 Sol and Claude Opus 5.5, with all six transcripts per suspect shuffled under letters. Every specific fault cited was checked by hand against the transcripts before it went into this report.
- **Every answer from every model, side by side: [`director-compare/transcripts.md`](director-compare/transcripts.md).** The raw data is one JSON file per model in `docs/director-compare/` (Sol's is `openai_gpt-6.2-sol.json`). The scores each grader gave are in `scores-given-by-sol-grader.json` and `scores-given-by-opus-grader.json`.
- Reproduce: `worker/scripts/eval-director-compare.ts` (its header has the commands), plus `gate.mts`, `retest.mts` and `payload.mts` in `docs/director-compare/`.

## Wiring: Claude is not a drop-in

The director is attached through GPT-Live's native `delegation: { type: 'responses' }`, so only OpenAI models (Luna, Terra, Sol) can sit there as they are. A Claude director needs a bridge: the voice model calls a tool, the Worker calls Anthropic, and the answer comes back. That adds the measured +1 to 1.5 s, plus the hop, to every consultation. GPT-Live covers 600 ms with an acknowledgement; beyond that the player hears "let me think" pauses. Typed (quiet) mode has no such constraint.

## What to do

1. **Cheapest fix: keep Luna and tighten the prompt.** Tell the director that a playbook's "breaks only on…" overrides rules 1–3, and that a confident claim without the named evidence earns a slip, not the confession. Then rerun the gate test (`gate.mts`, a few cents).
2. **Lowest-risk model swap: Terra**, a config change (`DIRECTOR_MODEL=gpt-6.1-terra`). It fixes the gates today at no speed cost. To make up for the flat delivery and thin confessions, ask in the prompt for full confessions and more emotional range, then re-measure.
3. **Best play experience: Opus**, if you accept slower answers and building a bridge. Try it in typed mode first, where neither matters.
4. **Don't use Haiku or Sol as the director.** Sonnet needs a fix for Chinese output and for unverifiable gates before it could be.

## Limits

- 8 suspects and one fixed script: the detective does not react to answers. Outside the gate test, each figure is one sample per model, and a rerun showed real variance (one Sol confession was 70 words in one draw and 317 in another). Small differences are noise.
- Luna, Terra and Sol ran at reasoning "low"; Claude ran without extended thinking. Both are each family's light setting, not identical settings.
- Latency is from a single location, non-streamed. A bridge built with streaming could recover part of the gap.
- The live voice model's own choice of when to consult the director is not tested here.
