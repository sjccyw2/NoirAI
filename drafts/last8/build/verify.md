# Mine (`last_8`): verifier's report

Read against, in order of authority: `build/rulings.md`, `ending.md`, `briefs/public.md`, `backbone.md`, the five perspectives, `build/looks.md` ("As painted"), `build/casefile-notes.md`. Also read: `drafts/BUILD.md`, the stage 4c brief, `drafts/last1/build/verify.md`, and in `worker/src/`: `prompts.ts` (actor, director, unlock rules, judge, scene, gathering), `types.ts`, `gather.ts`, `CASTING.last_8`. Under test: `worker/src/cases/last_8.ts`. I changed nothing but this file.

Runs:
- `cd worker && npx tsc --noEmit`: clean. `npx vitest run`: 2 files, 95 tests passed.
- `cd game && npx tsx scripts/check-case.ts last_8`: "all checks passed" (one note: exhibits 6 to 9 have no hotspot, as intended).
- `npx tsx scripts/words.ts last_8`: briefing 196, exhibits 635 (document puzzle, limit 700), longest 150, extras 282 (longest 25), admit 636 (longest 150), notes 172, ending 363, all 2,611. Every hotspot line is 22 words or fewer, the greeting 23, every secret and reveal 40 or fewer.

The case is in good shape. Every exhibit is public.md's text, with the one documented reordering in exhibit 0. The closing comic matches ending.md word for word except the documented "behind him" cut in panel 5. All nine epilogue panels match word for word. `guide.open`, `guide.wrong`, `confirm`, `confirm.when.s_005`, Conan's `wronged` and Lo Russo's `confession` are ending.md's and lorusso.md's exact words. The chain walks from start to finish with no deadlock, and no second solution survives the public facts. The faults are in three places: one timeline event that tells two witnesses more than they know, a few of Lo Russo's fixed answers that contradict one another at the same position, and one public line that the case's own timeline makes false.

---

## MUST FIX

### M1. A timeline event tells Lo Russo that Rino had guests (B: an event gives a witness what he must not know)

`globalTimeline`, "The morning", l.612, witnesses `['s_001', 's_002', 's_004']`:

> "... The inspector had the host's booking calendar, empty from Thursday, and did not knock at the holiday flats. ... About nine Rino's guests went out to see the miracle, with his number in their phones."

Lo Russo spent the morning in his study. He cannot know that Rino had guests, or that the inspector did not knock at the holiday flats. lorusso.md says that he does not know "That Amato came in at 6:50", and his own "He does not know" list (l.834) says the same. With this event in his director's memory, his "I took him for one of Amato's guests" no longer has to be a lie. A model can now strengthen it: "Amato had guests this morning; they went out at nine. Ask him which one I saw." That puts a sighting he never made into play, and it hands the player Rino's secret from the killer's mouth, before the fob. BUILD's rule: "never put into one event something that one of its listed witnesses does not know (split it into two events instead)". Assunta saw the guests at the gate at 6:50, but not at nine.

Fix: split the event in two.
- "The morning", witnesses `['s_001', 's_002', 's_004']`: "The police took statements in the courtyard. Assunta: in her basso until the shouting; she keeps the spare and brought it up at 7:44. Rino: reached the house at twenty to eight, heard the man call and telephoned at 7:42; he lives at Capodimonte. The police searched Donna Imma's flat, the courtyard and the lane under the grilles: no key, no ring, no weapon. They did not search the other flats. The fob log was printed at 11:20, after the statements were taken."
- A new event, "The morning", witnesses `['s_002']`: "The inspector had the host's booking calendar, empty from Thursday, and did not knock at the holiday flats. About nine Rino's guests went out to see the miracle, with his number in their phones."

### M2. Lo Russo concedes the 6:12 hand before Retreat 2, and Retreat 2 then contradicts him (D: two fixed answers at war)

l.820, RETREAT 3, near misses:

> "The administrator's hand at 6:12 put before Retreat 2 has been given: "Then Ettore came in with his own ring at a quarter past six. I was in my bed.""

Then l.819, Retreat 2's fixed words: "Ettore left me his ring on Friday." The holding line also breaks his own "WHAT HE NEVER SAYS" (l.824): "Before Retreat 3, anything only a man in that kitchen could know: that Ettore ... came in at 6:12".

This order of play is the likely one. Fob 01 at 6:12 is the first line of the log, "(administrator)" is printed beside it, and Greco's note says the coat was damp. Most players will put "Ettore came in at 6:12" to him long before Rino's break gives them the office. The director then holds an answer that agrees Ettore had his ring at 6:15. When Retreat 2 is forced, its fixed "left me his ring on Friday" contradicts that answer in the same conversation. A model will then either drop "Friday" or bridge the gap with an invention, for example "he gave it to me this morning at the gate", which l.832 forbids. Either way the Retreat 3 lever is spent or bent before it is earned.

Fix, l.820: replace that sentence with:

> The administrator's hand at 6:12 put before Retreat 2 has been given: "The log gives a number, Detective, not a hand. Whose hand was on it at a quarter past six, I cannot tell you. I was in my bed."

### M3. Once his secret is out, Retreat 2's ring story has no answer for the obvious question, and one fixed line contradicts the secret (D)

The version-A admission (l.804, l.822) says: "Ettore was to put the new ones up this morning, while the old woman was at the cathedral. I would not go." Retreat 2's fixed words (l.819) say: "Ettore left me his ring on Friday." Between them they raise the next question at once: "If Ettore left you his ring on Friday, how was he to open her door this morning?" No fixed answer covers it. The question is the substance of Retreat 3 without the 6:12 entry, so it does not force the retreat, and the director must improvise. The natural improvisations are "he had another copy", "she leaves it open" or "I was to let him in". The first two make a fourth key or an open door, which breaks the three-key proof the case ends on. The third gives Retreat 3 early.

At the same position, two fixed lines contradict the secret:
- "Did he know Ettore was in her flat: "No."" (l.819), against "Ettore was to put the new ones up this morning".
- "When I used it I did not know where he was." (l.819).

Fix, l.819, in "Then, from position 2, when asked": replace `Did he know Ettore was in her flat: "No."` with:

> Did he know Ettore was in her flat: (his secret hidden) "No." (his secret out) "I knew he meant to be. I would not go, and I did not go to look." If Ettore left him the ring on Friday, how was Ettore to open her door this morning (at any position before Retreat 3, and whether or not his secret is out): "That was Ettore's arrangement, Detective, not mine. I did not ask him how he meant to open her door." He names no other key, no other copy and no open door; only the 6:12 entry with Ettore's own hand on it forces Retreat 3.

---

## SHOULD FIX

### S1. The coat: the police took it at 7:55, but four places put it on Conan at 8:10 and 8:40, one of them public (C; fair play: "nothing public is false")

Ruling Conan 4: "The coat was taken by the police at 7:55." The 7:55 event (l.588) says the same: "The police took the raincoat ...". Against that:
- Imma's hook hotspot `line` (l.143), public: "When I came home, my son had Don Ettore's raincoat on." She came home at 8:40.
- `guide.persona` (l.57): "when she came home her son ... was standing in it in Don Ettore's raincoat."
- 8:40 event (l.606): "looked at the man in the coat and said: "Conà.""
- Lo Russo's 8:10 event (l.600): "He said it because the coat was on the man's back for every policeman to see". This also contradicts his own 7:55 event, so his director now holds both versions.

A player can ask Conan when the coat was taken (his 7:55 event gives five to eight) and then hear his mother say she saw him in it.

Fix:
- l.143: "The hook in my hall. My son was found in Don Ettore's raincoat, they tell me. The inspector's note says the rest." (21 words)
- l.57: "...and when she came home her son, gone from this kitchen ten years to the day, was standing in it; the police had found him in Don Ettore's raincoat."
- l.606: "Donna Imma, fetched from the cathedral at half past eight, looked at the man they were holding and said: "Conà." ..."
- l.600: "He said it because every policeman had seen the coat on the man's back at a quarter to eight, and the only two people who knew it had hung on the hook at half past six were himself and the administrator."

### S2. Lo Russo's `truthPayload` is version A, which says "I would not go", but version B has to be delivered after Retreat 3 (D: both versions of the admission)

`truthPayload` (l.804) ends "...while the old woman was at the cathedral. I would not go. That is my secret...". This field is used in three places. `unlockRules` tells the director "The admission must carry every fact in this text". Once the secret is out, the voice actor reads it as "What you have admitted". The gathering director reads it as "How they put it". If his secret breaks after Retreat 3, the playbook rightly asks for version B ("You know I was there"). The general rule then pulls toward "I would not go", and from then on the actor holds a payload that denies he was in the kitchen, after he has said he was. The safe fix is a neutral core that both versions contain. The playbook already gives each version whole.

Fix, l.804 `truthPayload` (131 words):

> Then you have seen my signature, page after page. Very well. The certificates are false. Not one injection and not one steel tie went into these walls, and I signed every stage of it, and the declaration that the costs were fair. Of the 1.4 million I was paid 280,000 euro; the rest was not mine to count. In 2022 I glued three glass tell-tales across the old woman's crack and dated them. By the winter all three had cracked. So I cut three new ones myself, to size. The glass cracked because the wall is still moving. Ettore was to put the new ones up this morning, while the old woman was at the cathedral. That is my secret, and it is enough to finish me.

### S3. Retreat 3: the "other way out" line contradicts the forcing condition at position 2 (D)

l.820: "It is forced as soon as the 6:12 entry is put with the administrator's own hand on it." The same paragraph also says: "The detective offers the other way out ("so Ettore gave you the ring at the door at 6:12?"): he never takes it. Before Retreat 3: "On Friday, Detective. I said so."" The offer itself puts Ettore's hand on the 6:12 entry, so at position 2 the two sentences give opposite instructions.

Fix: replace the offer sentence with:

> The detective offers the other way out ("so Ettore gave you the ring at the door at 6:12?"): he never takes it. Put after Retreat 2 has been given, that question puts Ettore's own hand on the 6:12 entry and forces Retreat 3: he goes straight to "Very well. I was with him." Put before Retreat 2: "The log gives a number, Detective, not a hand. I was in my bed."

### S4. After Retreat 3 (version A), his near miss on the glass contradicts "We were reading the cracks" (D)

l.822, (a) alone: "Then someone has been at her wall, Detective. Signora Esposito is seventy-one, and that kitchen is dark. I would want to read the glass myself before I put my name to anything." At position 3 his account is that he spent 6:15 to 6:40 in that kitchen "reading the cracks".

Fix: after that holding line, add:

> After Retreat 3, before his secret is out: "I was reading the cracks, Detective, not the resin. I put my name to nothing in that kitchen this morning."

### S5. "When did he last see Ettore alive" is not moved by his retreats (D)

l.814, position 0: "This week. At the meeting on Thursday, and on the stair." After Retreat 2 he says Ettore gave him the ring "Friday evening, at my door". After Retreat 3 he says he left him alive at twenty to seven. Nothing tells the director which answer stands where.

Fix, append to Retreat 2's "Then, from position 2" list: `When did he last see Ettore alive: "Friday evening, at my door, for a minute."`. Append to Retreat 3's "Then, from position 3" list: `When did he last see Ettore alive: "At twenty to seven, in her kitchen. Alive."`

### S6. "He never uses the words lock, locked, key, turn" forbids his own fixed denials (D)

l.826: "He never uses the words lock, locked, key, turn or two turns of his own hand on that door, in any position ...; the one exception is his confession at the gathering." His fixed lines include "I did not lock it; why would I?" (Retreat 3), "I did not turn it" (terminal) and "I can tell you I did not". A literal model drops the denial from Retreat 3. Fix:

> ... in any position, before or after his secret is out, except in the fixed denials written here ("I did not lock it", "I did not turn it", "I can tell you I did not"); beyond those, the one exception is his confession at the gathering.

### S7. The three innocents carry no "general rules never earn it" sentence (D)

`unlockRules` rule 2 ("evidence or testimony that contradicts the cover story ... or what another person said they saw") is met by each innocent's designed near misses:
- Assunta: the baker's old woman alone contradicts "in her basso until the shouting".
- Rino: "Assunta says you held the gate", put without the log.
- Lucia: "fob 07, lost 2024" alone contradicts "never set foot in his office".

The playbooks give holding lines but never say the rule does not apply. Lo Russo's and Conan's do say so. The casefile notes name this risk. The cost is an early break, not a blocked chain, but the play-test should not have to find it. Add, at the head of each WHAT BREAKS section:
- Assunta (l.671): "General rules 2 and 3 never earn her secret: the baker's woman, the cup, the key or her face at her door, put alone, get the holding lines below however often they are pressed."
- Rino (l.720): "General rules 2 and 3 never earn his secret: Assunta's word, the guests, the station or the fob without the time get the holding lines below however often they are pressed."
- Lucia (l.768): "General rules 2 and 3 never earn her secret: fob 07, 'lost in 2024', the missing binder or 'somebody in the office', put alone, get the holding lines below however often they are pressed."

### S8. Conan may say "Lo Russo" in the case, which the epilogue's fourth line forbids (B, E)

In the epilogue he still cannot say the name ("with the... with the surveyor"), and ending.md makes that the evidence that the fourth line stands. In the case nothing stops him saying it. His actor's prompt lists "Carmine Lo Russo, The Surveyor" among the five, and his playbook rules on naming cover only "a name as the killer". If he says "Lo Russo" freely, the epilogue contradicts the case. If a model ever hesitates over that name and no other, the hesitation gives the answer away. His fixed lines already avoid every surname. Make it a rule:
- Playbook, add to "THESE RULES COME BEFORE EVERY OTHER RULE": "- He speaks of the others by what they are to him: Assunta by her name, and otherwise 'the young man with the key', 'the lady on the second floor', 'the surveyor', 'the administrator', 'the inspector'. He says no surname and no other first name, of anyone, and never stops or stumbles over a name."
- `personality` (l.852), add: "He calls the others Assunta, the young man with the key, the second floor and the surveyor; never by a surname."

### S9. Assunta's director knows Rino's guests, but her playbook says she does not, and she has no line for the gate after her break (B, D)

The 6:50 event (l.473, witnesses s_001, s_002): "Rino came in at the gate with fob 09, the two guests and their cases, and held the gate for Assunta". Her "She does not know" list (l.681): "Rino's guests or his lie to the police". After her break the player will ask her about the gate, since route B rests on it, and the playbook has no answer for it. Fix:
- l.681: replace "Rino's guests or his lie to the police" with "who Rino's two people with suitcases were, or his lie to the police".
- AFTER HER SECRET IS OUT, add: `Did she come in with Rino at ten to seven: "Behind him and two people with suitcases. He held the gate for me. I went straight up the stair."`

### S10. Epilogue panel 3 contradicts this morning's full cup (E: "Does the epilogue say anything the case contradicts?")

Epilogue panel 3 (l.250, ending.md word for word): "The one morning in my life that cup was full, I drank it." The case has a second full morning, this one: exhibit 5's "a cup of coffee, full and cold", and Conan's "It was full one morning before, in all my life. Only one." A player who has just heard both will notice. This is ending.md's text, so it is the lead's decision. The smallest fix keeps the beat:

> The one other morning in my life that cup was full, I drank it.

(The caption "The one full morning." can stay, or become "The other full morning.")

---

## NOTES

1. **The briefing presupposes a locking-in.** l.18: "How he got in, and who locked the door on him, the inspector cannot yet say." (Exhibit 0 says the same: "nor who locked the door on him".) Nobody locked the door on Conan: it was locked before he stood inside it. In exhibit 0 it is Greco's own framing and fits her case. In the briefing it is the narrator's voice, though limited to "the inspector cannot yet say". It is acceptable as the case's trick. If the lead wants it strictly true: "How he got in, and who locked that door, the inspector cannot yet say."
2. **Exhibit 0's reordered sentence reads oddly aloud:** "He gives the name Conan Christie: on 19 September 2016 reported missing from this address." Moving the date back to the end needs words after the year, so that the epilogue's caption "September 2016." is not a substring: "reported missing from this address on 19 September 2016, ten years ago today." (+4 words; the exhibit goes to 154.)
3. **No model reads `backgroundStory` in a last case.** It goes only into the partner's prompts, and there is no partner. So "nothing to or from Lo Russo since March" cannot reach the player. That is harmless: the chain does not use it, and Lo Russo keeps his fixed answer for it. "(not printed on an exhibit)" is moot.
4. **The gathering guard is now in the engine.** casefile-notes ("Rulings 'Conan 8'") says the open beat may pick Conan. `prompts.ts` l.1046 to l.1055 now adds "(never Conan Christie, who says nothing until he is spoken to)" for any `lastOf` case. Ruling Conan 8 is met; the note is out of date.
5. **Rino's relationship to Lo Russo** (l.734), "Third floor, two turns on every lock, never says good morning first.", is rino.md's. It gives a second voice actor the double-lock line, which the writer deliberately left out of Lo Russo's personality so that only Lucia carries it. It is a public house fact and helps the player, so it is no fairness fault. If the lead wants Lucia's to be the only source: "Third floor. Correct, careful, never says good morning first."
6. **Conan's playbook names epilogue beats he cannot yet have.** It lists "which line he would strike" (l.874, l.884) and quotes the desk's "I find I like it this way" (l.888). The seventh line ("Strike one.") appears only the morning after the case. These are deflection triggers and give no content. Still, a forbidden phrase quoted word for word can prime a model. "Which line he would strike" can go without loss.
7. **Conan: "no time earlier than twenty to eight"** (l.870) against his own fixed "In the front pew from six" (l.880, l.882). The intent is clearly his own times. To make it literal: "he gives no time of his own earlier than twenty to eight".
8. **Imma: "Those little glass things have been there since the scaffolding."** (l.159). The third is dated 2.06.2023, after the four months of scaffolding in 2022. It is a mother's approximation and drafted, so it can stay.
9. **"Sideboard" (Lucia, l.782) and "dresser" (the extra, looks.md as painted).** The same photograph (departure 9). Harmless. "Dresser" would make them one word.
10. **The ring's "office key"** (commonKnowledge, Imma's extra) sits beside "The office door opens only to the administrator's fob and the owners' councillor's." A player may ask whether the office could be opened unlogged with the key. Only the ring holds that key, so no alternative opens. No change needed.
11. **Lo Russo's `counts`:** "glued the tell-tales in 2022". The exhibit dates them 2022 and 2023 (ruling public 2). Suggest "glued the tell-tales in 2022 and 2023".
12. **Echoes, not repeats.** check-case passes. The epilogue's "As always." and "In the morning." occur inside Imma's lock hotspot ("as always:") and `guide.wrong` ("in the morning"), which are fragments. Imma's extra "read things before you drink them" sets up epilogue panel 3 and the desk letter, as designed.
13. **Descriptions run 53 to 76 words**, against BUILD's "about 35" (documented). Conan's is 76. None is shown to the player.
14. **`SCENE_RULES` against Imma's persona.** The rules forbid saying "whose a thing is". Her persona says she "says what a thing is and whose it is". It is harmless, as in last_1.
15. **Exhibit 2's header,** "after the statements were taken", is true of the three courtyard statements. Lucia was asked about her morning at 1:10, after the log. Nobody will mind.
16. **Assunta's "Rino with suitcases" at 6:55** (plural), when he was crossing for the second case. It is drafted, and she is seeing them in the yard. No change.

---

## Checked and found sound

- **The chain, walked from public material only.** (1) Band 6:41 (ex 1), fob 01 at the office at 6:52 (ex 2), the ring holds a key to the door (ex 3). (2) Rino breaks on fob 09 at 6:50 against his statement (ex 2, 8). He gives Assunta in at the gate and up the stair, Assunta white at her door, and the geometra out of the office with a box file. (3) Assunta opens on route A (ex 9 with her portrait's housecoat and keys, plus ex 5's full cup or ex 3/7's spare) or on route B (Rino's account). She gives the coat on the hook at 6:30, the hammer, two turns at 6:50 on a dead man in empty rooms, and the relock. (4) Conan breaks on the finding resting on her account, on the door locked from the landing with no key, or on the hammer gone. (5) Lucia breaks on ex 2's Friday line tied to her floor (her first account says "second floor of number 9"). She gives the signatures and the memorandum. (6) Lo Russo: Retreat 1 on Assunta, Retreat 2 on Rino plus 6:52, Retreat 3 on 6:12 with Ettore's own hand (the damp coat in ex 0, rain to 6:20 in ex 0). His secret opens on ex 4 or Imma's hotspot together with Lucia. (7) The three keys. There is no circular dependency: the only first keys are ex 2 (Rino, Lucia) and ex 9 (Assunta, route A).
- **No second solution.** Between 6:31 and 6:50 the only entries are 6:12 and 6:50, and no gate was opened from a flat. Lucia was at the ovens, Rino outside until 6:50 (car park 6:36), Assunta at the counter from 6:37 to about 6:45 and through the gate at 6:50, Imma's key at the cathedral. At 6:41 the house held only Lo Russo and the victim, and between 6:41 and 6:50 the only key in the house was on the ring he concedes holding at 6:52. Even if Assunta's word on the 6:50 lock were doubted, the blow still has only one person present. The wet coat ties fob 01 at 6:12 to Ettore, because only one entry came before the rain stopped.
- **Every innocent can be cleared,** Conan included, without proving how he came: the flat was empty and locked at 6:50, no key was found anywhere, and the hammer went out of the flat.
- **Admissions.** Each `truthPayload` is its perspective's admission word for word (Assunta 150, Rino 146, Lucia 132, Lo Russo 140 / version B 145 in the playbook, Conan 68). Each carries every fact the chain needs from it, and each "in that same answer" runs from its first words to its last.
- **`secret` and `counts`.** Each `secret` opens on the hidden thing. Each `counts` lists the harmless truths: Assunta's spare at 7:44, Rino's "number nine", Lucia's "lost in 2024", Lo Russo's whereabouts (explicitly not his secret, so no retreat can be scored as it), and for Conan every refusal and every thing he saw, word for word from conan.md. Read as the judge reads them (l.1374), none of Conan's holding lines can be scored as his secret.
- **Conan's protections.** No field his director or actor reads says how he came. The 7:25 event drops "in every century" (ruling 5), and the 'all' events and "Before 2016" give no how. His rules come "BEFORE EVERY OTHER RULE" and shut the general rules on lies, slips, earning and "answer from the ground truth". He has fixed lines for help, names, the surveyor, the epilogue topics and the refusal pair. He holds the fobs, ring, works and meeting "from the inspector" (ruling 4), and "When I lived here, one, boss. Always." (ruling 7).
- **Lo Russo's structure.** The order rule matches ruling 10. Retreat 1 says "From the third floor" (ruling 1). Retreat 3's condition is ruling 4's. "When the inspector has her paper" answers every request to look (ruling 7). The 6:55 wheels are his own event (ruling 3). Every staged answer is named as standing after his secret, the terminal line comes only after Retreat 3, and he never admits the blow, the lock or where the hammer is.
- **Timeline witnesses,** apart from M1: nobody but Lo Russo knows who was in the kitchen or what was said there. Assunta's 6:30 event does not name the back. The 6:55 sightings are split three ways. The cup's drinker is Assunta's alone. Lucia has nothing between 5:10 and 13:10 but the courtyard's version, and "did not see who the baker served".
- **Times, names, numbers.** 19 September 2026 is a Saturday (Thursday 17th, Monday 21st). The ages hold: Conan 42, 32 in 2016, which matches the photograph and the epilogue. Forty years plus nine makes "fifty years" of the spare. Fobs 01, 07, 09, and the floors, keys and turns (Imma one; Lo Russo two; Assunta relocks two; Rino turns two at 7:44) all agree across exhibits, events, playbooks, comic and epilogue. The sequence 6:12, 6:15 to 6:38, 6:20, 6:30, 6:36, 6:37, 6:38, 6:41, 6:46, 6:47, 6:50 to 6:54, 6:51, 6:52, 6:55, 7:00, 7:25, 7:40, 7:42, 7:44, 7:55, 8:10, 8:30/8:40, 11:20 and 13:10 runs the same everywhere.
- **The room.** The hotspots, yaw/pitch, start and close-up files are exactly "The room as painted". The two painted extras (the photograph, the niche) are present. Every exhibit-bearing object has a hotspot or an extra. The clock is an extra (ruling Conan 3).
- **Public text.** Apart from S1 and note 1, nothing public is false or states one person's claim as fact. Lo Russo's sighting appears only as his statement, and the robbery only as Greco's belief. Nothing in the briefing, cold open, exhibits, hotspots, extras, greeting or Imma's `people` says where Assunta was, who drinks the cup, what the glass was for, or how Conan came.
- **Ending.** Finale and epilogue are checked word for word by script against ending.md's tables. The only difference is panel 5's documented "behind him". The `wronged` lines are the secret-kept versions for Assunta and Rino (documented), Lucia's single line, and Conan's ending.md line. All `postGameReveal`s are true and within 40 words.
- **Style.** No em or en dashes. British spellings throughout (centre, grey, licence, car park, rubbish). Every limit is kept (see the runs above).

---

## Corrections to apply

1. M1: split "The morning" (l.610 to l.614) into the two events given in M1.
2. M2: l.820, replace the "administrator's hand at 6:12 put before Retreat 2" sentence with M2's text.
3. M3: l.819, replace `Did he know Ettore was in her flat: "No."` with M3's text.
4. S1: l.143, l.57, l.606 and l.600 as given in S1.
5. S2: l.804, replace `truthPayload` with S2's neutral text.
6. S3: l.820, replace the "other way out" sentence with S3's text.
7. S4: l.822, add the after-Retreat-3 line after the (a)-alone holding line.
8. S5: add the two "When did he last see Ettore alive" lines to the position-2 and position-3 lists.
9. S6: l.826, replace with S6's sentence.
10. S7: add the three "General rules 2 and 3 never earn" sentences.
11. S8: add the names rule to Conan's playbook and to his `personality`.
12. S9: l.681 and Assunta's AFTER list, as given.
13. S10 (lead's decision, ending.md too): epilogue panel 3, "The one other morning in my life that cup was full, I drank it."
14. Notes 2, 6, 7, 11 at the lead's choice.
