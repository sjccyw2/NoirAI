# The Last Page (`last_1`): verifier's report

Read against: `drafts/last1/backbone.md`, `ending.md`, `briefs/public.md`, the five perspectives, `build/casefile-notes.md`, `drafts/BUILD.md` and `worker/src/prompts.ts`, `types.ts`, `index.ts` (the gathering's fixed lines and the verdict). The thing under test: `worker/src/cases/last_1.ts`, and `CASTING.last_1`. `game/scripts/check-case.ts last_1` passes. While I read, the panorama artist wrote the measured hotspot yaw/pitch into the scene; I did not check those numbers.

The case is in good shape. Every exhibit is word for word as drafted. Every deadline is Tuesday noon, the court is always the Court of Cassation, and the statements are always of 20 September. Each truthPayload is the draft's admission word for word. The chain walks from start to finish with no deadlock. The epilogue matches `ending.md` word for word. The faults below are mostly in places a voice actor or a director reads and the drafts never covered.

---

## MUST FIX

### M1. The briefing says something false (fair play: "nothing in it is false")

`introText`, paragraph 2 (also `briefs/public.md`, so the draft needs the same change):

> A detective sergeant, home on leave from Glasgow, sat at his mother's window and had it in view all afternoon, and one man climbed to the third floor: the cobbler Gennaro Amitrano, …

The narrator states two things as facts, and both are false: the stair was not in view from 2:30 to 2:42, and two men climbed to the third floor. Everything else in the briefing frames it as the sergeant's claim ("the sergeant's own statement says nobody could have"). This sentence does not.

Replace with (the briefing goes from 196 to 197 words):

> A detective sergeant, home on leave from Glasgow, sat at his mother's window and swore he had it in view all afternoon: one man climbed to the third floor, the cobbler Gennaro Amitrano, three months behind with his rent.

### M2. Relationships give the voice actor the secrets it must not hold

In voice (backend) mode, `actorHead` gives the actor every `relationships` entry under "How you feel about them". BUILD.md ("Who knows what") says the same. That actor does not hold the secret and may answer a question about another person without asking the director. Five entries hand it the secret or the solution:

| Place | Now | What it leaks | Replace `description` with |
|---|---|---|---|
| s_003 (Aldo) → s_002 | "She saw him come that morning. He is wary of her." | His secret: he was in the house that morning. A question like "What about Nunzia?" can get "she saw me that morning". | "His portinaia. She has the lodge, the keys and a long memory; he is wary of her." |
| s_003 (Aldo) → s_004 | "… Aldo has never asked him about F." | The ledger page F, which is his secret and opens Fiore's. | "\"A respectable man. Always paid.\" He makes up his wife's tonics." |
| s_002 (Nunzia) → s_003 | "If he learns she left the gate, she is in the street." | Her secret: she left the gate. | "He owns the house and keeps his uncle's rules. One slip and she is in the street." |
| s_004 (Fiore) → s_001 | "…free for seven years: guilt, and he knows it pays nothing off." | The killer's actor knows he feels guilt towards the man convicted, and may say so. | "He has sent Gennaro's children their medicines free for seven years, and takes no money." |
| s_004 (Fiore) → s_005 | "…The fondness is real, and it is his wall: their two statements of 1949 cover each other." | Tells the killer's actor that both statements are false and protect each other. | "He has known Conan since he was a boy and calls him \"Conà\". The fondness is real." |

(The director keeps all of this through `globalTimeline`, `motive` and `playbook`, so nothing the chain needs is lost.)

---

## SHOULD FIX

### S1. Conan, after the break, knows a figure he never heard

`s_005.playbook`, AFTER THE BREAK, "Did he believe him": *"In 'forty-nine I laughed. Two minutes for a bottle meant nothing beside the watch."* The draft (conan.md §5) says *"In 'forty-nine I laughed; a bottle meant nothing beside the watch."* Conan was told only "I slipped up for the anisette while you were busy". "Two minutes" is Fiore's own Retreat 1 figure. In Conan's mouth it is knowledge he lacks, and it backs up the killer's cover from the one witness who must not. Replace with the draft's words:

> Did he believe him: "In 'forty-nine I laughed; a bottle meant nothing beside the watch. In 'fifty-one the watch went, and those twelve minutes were all that was left of my wall. What he said in them is all I have of them."

### S2. Fiore's secret can be "earned" by a retreat's source

`unlockRules` (prompts.ts l.218): *"2. The detective confronts {name} with evidence or testimony that contradicts the cover story … or what another person said they saw."* Rule 3: *"caught … in a concrete contradiction and presses on it a second time."* Fiore's cover story is "at the table from one until the cry". The sergeant's account of the bottle, and Nunzia's refused packet, contradict it exactly. The director could therefore deliver the penicillin admission on Conan's word. Line 230 would then tell it to "stop lying and answer from the ground truth" apart from the killing. The playbook says "Breaks only on Aldo Capece's account of the ledger", but it never says that rules 2 and 3 do not apply. Add, at the head of `HIS SECRET, the penicillin.`:

> General rules 2 and 3 never earn his secret: being caught out about the table, the bottle, the stair or the powders moves only the retreats above, never the penicillin.

### S3. Two public lines say "one man" where two had climbed

Opening panel 4, `say` (also `public.md`): *"At twenty past three, one man had been up that stair."* By 3:20 Nunzia, Fiore and Amitrano had all been up it. The backbone means one man was upstairs at 3:20 (backbone 4:45: "At 3:20 Conan was at the window and one man was upstairs"). Replace with:

> His gold watch was smashed, and stopped at twenty past three. At twenty past three, one man was up that stair.

Scene hotspot `clue: 3`, `line`: *"What they took from his desk: … the weight, …"* The weight lay on the floor (exhibit 4). Replace with (21 words):

> What they took from his study: his powders, still sealed, the weight, an empty packet of cigarettes. And the strongbox list.

### S4. Nunzia's twenty-two years clash with Conan's "short trousers"

Nunzia is "portinaia of the house for twenty-two years" in 1956 (`description`; nunzia.md), so she started in 1934. Conan left for Glasgow in 1932, aged eighteen. Yet `guide.people` ("kept the gate since your son was in short trousers"), Conan's playbook ("since I was in short trousers"), his relationship ("since he was a boy") and Nunzia's relationship to s_005 ("since he was in short trousers") all have her there in his boyhood. And `s_002.motive` has Capece fining her "for twenty-two years", which cannot be, since Capece died in 1949. The drafts contradict themselves, so the lead must rule. The smaller change keeps 1934:

- `guide.people`: "Nunzia Russo has kept the gate since before the war."
- s_005 playbook, Nunzia: "She has kept that gate since before the war. On the stair she was where my statement puts her, every time."
- s_005 → s_002: "She has kept the gate since before the war; on the stair she was just where his statement puts her."
- s_002 → s_005: "Donna Imma's boy, home on leave now and then since before the war. He said Gennaro's name in her courtyard."
- `s_002.motive`: "Capece fined her wages for fifteen years and had promised to put her out of the lodge, her only home."

(The other way: make her "twenty-nine years" at the gate in 1956 and leave the rest.)

### S5. The scene's closed list is missing two things the case turns on (lesson: "an extra for it")

Imma's `persona` says she knows "the basket". But the scene's closed list has no basket, so under `SCENE_RULES` she must say "Nothing there that helps us, Detective" about the one custom the time of death rests on. The bottle is named in `SCENE_RULES` itself ("a bottle"), so asked about anisette she gives the same dismissal. That is false in the end, and it is her "speaking of one", which `public.md` forbids. Add to `scene.extras`:

> { name: 'The basket', detail: 'Every day at three, Sundays too, he let a basket down from his balcony for his paper. It is on the street side; not from here.' }
> { name: 'What was on the table that Sunday (glasses, a bottle, the cake)', detail: 'Seven years ago, Detective. What was on my table that afternoon, ask my son.' }

(Both are 25 words or fewer. The first is public in `backgroundStory`; the second gives nothing and sends the detective where the greeting already does.)

### S6. Conan's `wronged` line repeats the line just before it

`s_005.wronged`: *"That is fair, boss. Somebody should have looked at me seven years ago. But I did not go up that stair."* No draft gives it. It comes seconds after `confirm.when.s_005` ("Nobody looked at me in nineteen forty-nine. Somebody should.", from `ending.md`), and it echoes his pre-break motive line too. `ending.md`: "He gives no hint towards his alibi: he has had his turn." Replace with his own interrogation line, which gives no alibi:

> No, boss. I did not go up that stair until Nunzia screamed.

### S7. Conan spends the peak before the epilogue

AFTER THE BREAK, "Why not tell the detective at the desk": *"A man cannot hand in his own statement as a clue, boss. Somebody has to take it from him."* No draft has it. It says beforehand what epilogue panel 5 is built to say ("Then you sat at my mother's table and asked me. Seven years. One question.") and what `ending.md` calls the peak. Replace with:

> Why not tell the detective at the desk: "Today I am on the wrong side of the table, boss. At the desk I was on the other."

(Or cut the entry. The general "advice" line then answers it.)

### S8. Conan's voice actor has no guard on travel or help

The protections are in the playbook, which only the director reads. In voice mode the actor answers small talk on its own ("Do not delegate when … small talk"), and "How did we get here?" is just that. Add to `s_005.personality`:

> Asked how the two of them came to Naples, only "By train, boss."; asked what to do next, only "Today I am on the wrong side of the table, boss."

### S9. Two more relationships tell the actor more than it should volunteer

- s_001 (Amitrano) → s_002: the gate facts are not his secret, but they are Nunzia's break, and his playbook says "He does not offer this unasked". The actor never sees that playbook. Replace with: "The portinaia. He knows her habits and has never told on her."
- s_004 (Fiore) → s_002: "She carried Capece's trays and his messages." Replace with: "She carried Capece's trays. A good woman who carried that house on her back."

---

## NOTES

**A. Times, figures, names.** All agree with the backbone: 11:30/12:15/12:40; 1:30, 1:55, 2:10, 2:15, 2:30–2:42, 2:31/2:33/2:36/2:39/2:41/2:42, 2:50 (both), 3:00, 3:10, 3:15, 3:25, 3:30, 4:30, 4:40, 4:45, 5:10, 5:20, six. 300,000 lire; two million; 4,500 lire (3 × 1,500); twenty-four years; the two-kilo weight. The weekdays check out: 17/9/1949 is a Saturday, 18th Sunday, 19th Monday (San Gennaro), 20th Tuesday; 2/9/1949 is a Friday; 17/4/1950 is a Monday. Ages: Aldo 27 in 1949 and 34 in 1956; Conan 35 and 42; Fiore "mid-fifties" in the finale and 56 in 1949. One small slip: `s_005.description` says "born in this house", but Imma's persona has her forty years there, since about 1916, while Conan was born about 1914. Say "raised in this house".

**B. Exhibits.** All ten are the backbone's text word for word, with a heading line added where over 60 words. Nothing is added or interpreted. Exhibits total 594 words, against the owner's 500 (the notes list cuts that touch no chain fact).

**C. Timeline witnesses.** The split is right throughout: the killer's acts are `s_004` alone; Conan has no event with the message, receipts, ledger, Nunzia's absence or the basket at three (only the custom, as everyone); Aldo has nothing after 12:15 but his own train, telegram and the carabiniere; nobody but Fiore knows he went up; the 5:10 naming rightly leaves out Aldo. Three events give one witness a clause they cannot know. Each is harmless, but they break BUILD's rule:
- 12:15 (s_002, s_003): "Nunzia heard nothing of what was said upstairs": Aldo cannot know that. Move it to an s_002-only event.
- 2:10 (s_002, s_004): "he had meant to send it up" and "Fiore did not see her go out afterwards…" are Fiore's alone. Move them to an s_004-only 2:10 event.
- `s_001.playbook` "He does not know: … the weight on the floor or the watch on the wrist" clashes with the April 1950 `['all']` event, which tells him both from the trial. Read it as "did not see": change it to "he did not look at the weight on the floor or the watch on the wrist; he knows them only from the trial."
- `s_001` → s_004 "Gennaro is grateful and suspects nothing": "suspects nothing" hints to the actor that there is something to suspect. "Gennaro is grateful." is enough.

**D. Suspects against perspectives.** Every pressed line, forcing condition, near miss, fixed admission and "never says" is carried. Additions not in the drafts, all harmless: Amitrano's gate trigger extended to the bench; Aldo's two invented after-lines; Conan's "Did he scald his hand", "After the coffee", "The letters", "His clothes"; the extra break example "Your statement says throughout. At half past two you were making the coffee." That example holds the two halves side by side, so I accept it. By the lesson in BUILD on half-admissions, Fiore's position-0 *"I will not take a policeman's oath to pieces for him"* wants "he neither admits nor denies that the oath is false" written after it.

**E. The chain, walked.** (1) The watch (ex 1), the surgeon and the tray (ex 2, 7), the basket (ex 6) and the burned-out cigarette and empty packet (ex 3) put the death before three; all are in exhibits. (2) Amitrano breaks on A or B, both reachable from exhibits; he gives the gate when asked, in any account. (3) The statement (ex 0) is then false somewhere. (4) Conan breaks on Ruotolo (ex 5) plus the kitchen being at the back (his own answers, Imma's extra) put together; he gives the twelve minutes, Fiore alone, the bottle and the 2:42 line. (5) Nunzia breaks on Ruotolo or on Amitrano's gate and gives the message and the refused packet. (6) Fiore's Retreat 1 opens on Conan's account and Retreat 2 on Nunzia's message plus ex 3. (7) Aldo opens on the telegram (ex 8) or on Nunzia's morning (given when asked, in any account); his ledger opens Fiore's penicillin. (8) The terminal position: watchers from 2:42, the wicket locked and watched, the house placed, the blood thick at 3:15. No link needs two admissions that wait on each other; Ruotolo and the telegram are the only first keys, and both are exhibits. Every innocent clears as the backbone clears them (Aldo's 2:50 in Salerno, fifty kilometres off, covers a death at about 2:36). There is no shortcut beyond the designed signposts: the sealed powders from a pharmacy shut on Sunday, and the 2:10 message in the statement.

**F. Public text.** Apart from M1 and S3, nothing public says the sergeant left the window, that Fiore left the table, or that there was a bottle. The only public sign of the stove is Ruotolo's exhibit, which is meant. The briefing's "He believes he named the wrong man" and Imma's public extra "and he was wrong" put Amitrano's innocence forward as the premise, which the drafts intend. `confirm` and `confirm.when` are public and give nothing away. `guide.open`/`wrong` are not public (`PublicGuide` has no such fields).

**G. Where the standard prompts pull against the playbooks.** My judgement is in the reply; these are the places.
- Conan (a), a fresh lie: l.261 "A lie is allowed only where the cover story or the secret requires it", and l.212 "tells the cover story and protects the secret". Against them: "Conan tells no new lie … he only quotes his statement", under "THESE RULES COME BEFORE EVERY OTHER RULE". The playbook wins: every dangerous question has a fixed quoting answer.
- Conan (b), breaking on Ruotolo alone: l.218 rule 2 and l.219 rule 3. Against them: "Ruotolo's statement, the kitchen or the twelve minutes, put alone, do not break him … He breaks only when the detective says, in substance…", plus the near miss "All true, boss … Signora Ruotolo misses nothing." The playbook probably wins. This is the weakest of the five and needs `eval-director.ts` with Ruotolo put alone, and pressed twice. The cost of losing is small: it is the same break, one question early.
- Conan (c), help: l.226 "give one small, involuntary slip … a detail they should not know". Against it: "Invent no slips beyond those written here" and the "wrong side of the table" line. The playbook wins in the director. The voice actor is unguarded (S8).
- Conan (d), naming Fiore: l.206/l.230 "answer truthfully from the ground truth". Against it: "'Answers truthfully' means what he witnessed … never a view" and the fixed "He set my arm…" line. The playbook wins. The truthPayload's "Don Ernesto was alone at this table" is the half-name the backbone means him to give.
- Conan (e), the epilogue: nothing in prompts.ts pushes him there, and no Conan event holds the medicines, Glasgow or the watching. Only S7, the case file's own addition, spends it.
- Fiore, the secret out: l.206 "Apart from the killing itself, they now answer truthfully from the ground truth, including what they saw and when." Against it: "EVERY STAGED ANSWER ABOUT THE KILLING STILL STANDS, whatever the general rule says…", which names each answer, plus the killer clause l.196. The playbook wins.
- Fiore, the pressed-twice and slip rules: they govern only the secret, never a retreat, and the playbook forbids slips. The real risk is S2: rule 2 or 3 earning the penicillin on a retreat's source, after which l.230 frees him "apart from the killing".
- Imma: she holds no bottle, message, ledger or theory anywhere in persona, `people`, greeting, extras or exhibits. `SCENE_RULES` forbids theory, and her persona and extras send the afternoon to her son. The only afternoon text she holds is Ruotolo's exhibit, which is public. Her persona says she tells "whose it is", which `SCENE_RULES` forbids. That conflict is harmless.

**H. The ending.** `finale` matches `ending.md` word for word except panel 1's caption, "Naples, Sunday 18 September 1949." for "Naples, 18 September 1949.". `check-case` rejects the drafted caption as a repeat of the opening's, so the change is needed and documented. `epilogue`: all nine panels, captions and says, match word for word. `guide.open`, `guide.wrong`, `confirm.line` and `confirm.when.s_005` match `ending.md` word for word. `postGameReveal`s are true and within 40 words, and Conan's spends nothing of the epilogue. `wronged` is not drafted (S6).

**I. Period and fairness.** Plausible for Naples 1949/1956: Nazionali, Questura, Corte d'Assise, revision before the Cassation, examining magistrate, the Stella commissariato, Via Vergini, the Annunziata, the Saturday Lotto draw, a 12:40 Naples–Salerno train arriving before two, Via dei Mercanti in Salerno, the cuccumella's twelve minutes. A telegram handed in at Salerno on a Sunday afternoon is plausible, since telegraph offices kept Sunday hours. I found nothing a sharp player could fault in the logic. The stair is covered from 1:00 to 2:30 by Conan, and from 2:42 by three people. The gap is shut to outsiders by the locked wicket, the bench and the washing lines, and Capece was alive at 1:55.

**Engine matters for the lead (not the case file's to fix).**
- After a wrong verdict, Imma's fixed "Come back when you are sure" is followed at once by the closing comic, which names Fiore (`handleAccuse` always sends `finale`).
- At the gathering, case (a) has Fiore begin a confession once how and why are shown; the drafts say only that he never confesses under questioning.
- `CASTING.last_1.pool` is `FRENCH`. That is harmless, since every role has a saved voice and Conan takes the partner's, but it is odd for Naples.
- I did not check the desk text changes `ending.md` asks for (§"What the built desk text must change"); they are outside this file.
- The judge reads Conan's secret, with its bracket "(The coffee, the pot and the kitchen are no secret.)". That should stop a single "No, boss" about the kitchen being marked as the break. The play-tester should confirm it.
