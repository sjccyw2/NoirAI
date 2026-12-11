# The Last Page: case-file notes

What the case-file writer settled that no draft did, every departure from a draft and why, and the word count against BUILD.md.

## Words (`cd game && npx tsx scripts/words.ts last_1`)

| measure | last_1 | BUILD.md limit | originals median | cases 14-18 median |
|---|---|---|---|---|
| briefing | 196 | 200 | 190 | 137 |
| exhibits | 594 | 500 (700 for a document puzzle) | 94 | 455 |
| longest exhibit | 85 | 200 | 25 | 137 |
| file | 790 | | | |
| opening | 177 | says 90-150 (check-case) | | |
| spoken | 128 | | | |
| extras | 210 (11 extras) | 25 each | 121 | 393 |
| admit | 661 | 150 each | 259 | 1,863 |
| longAdmit | 145 | 150 | | 266 |
| notes | 203 | 40 each | 48 | 558 |
| ending | 375 | 150 comic + 40 per reveal | 259 | |
| all | 2,544 | | | |

Per exhibit: 1: 82, 2: 57, 3: 40, 4: 78, 5: 44, 6: 85, 7: 49, 8: 81, 9: 35, 10: 43. Opening says 143 words; finale says 150, captions under 44 characters; 60 timeline events.

Exhibits stay at 594: over 500, under the 700 ceiling. The backbone's ten exhibits carry exact lines the chain of proof needs (the 2:42 line, the sealed powders, the laundress's 2:50, the ledger, the telegram's hour), and the lead asked for them exact. Cuts that would touch no chain fact, if the owner wants 500 (about 62 words):
- Ex 7: "not in the war, not with a fever".
- Ex 8: "The boy left the paper at 3:15; she would not wake him for a paper." and "A telegram came at 4:30, and that she had to take up."
- Ex 6: the scalded-hand clause.
- Ex 2: "with a broken balance staff".
- Ex 5: "drinking on credit and saying what he would say to Capece".

Every secret is 40 words or under except Conan's (44): it keeps the judge's bracket "(The coffee, the pot and the kitchen are no secret.)", which stops the judge marking him broken on a fact he gives freely. Every postGameReveal is 40 words or under.

## Decisions no draft settled

- Suspect names and roles as the lead ruled: s_001 Gennaro Amitrano (The Cobbler), s_002 Nunzia Russo (The Portinaia), s_003 Aldo Capece (The Nephew), s_004 Dr Ernesto Fiore (killer), s_005 Conan Christie (The Sergeant).
- globalTimeline is split by first-hand witnesses. Imma is never a witness id. ['all'] only where all five know it.
- The naming at 5:10 is witnessed by s_001, s_002, s_004, s_005, not Aldo: he was in Salerno until the telegram and learned it from a carabiniere about 11 PM. The backbone marks it "all"; the backbone's own section 1 puts Aldo away, so the split follows section 1.
- The coffee custom is known only to s_004 and s_005 (the two who drank it at the table).
- Scene: one place, "Donna Imma's table", the dining room of the Esposito flat. Six hotspots on exhibits 1, 2, 4, 6, 9, 10 (indices 0, 1, 3, 5, 8, 9), each yaw 0 pitch 0 per the lead, start {yaw: 0, pitch: -8}, photos scene/clue-N.png. The artist places them.
- Prefixes: finale 'lsx4v', epilogue '64crn'.
- Gate trigger for Amitrano extended to "or what he saw from the wine-shop bench": the backbone says he gives the gate facts if asked about the gate or the wine shop, and the perspective only named the gate.
- Phrasing invented for Aldo where the perspective gave the fact but no words: "It was in the drawer, and the drawer was locked. Nobody asked for the key." (why the ledger was not in the inventory) and "Held by a discounter at Porta Capuana, due on the thirtieth. The estate paid it in October. Nobody asked." (the bill).
- Conan's playbook adds a fifth protection beyond the Risks sentences (which are carried word for word): he never says why he carries a cup, that he has watched the detective, what "are you sure?" means to him, that the silence was a second mistake, the Amitrano children's medicines, or that Glasgow wants him back; asked how he came, only "By train, boss." All of that is the epilogue's.
- Fiore's "ask the man who had the stair in view" is the sworn statement; asked to name, "I name nobody, Detective. I have not the right."
- Casting: Naples 1956 accent for all; Conan `same: 'partner'`; Imma as `host`. Voices reused from saved ones (see drafts/proposals/voices-reused.md): s_001 Case 5 s_004, s_002 Case 16 s_002, s_003 Case 16 s_003, s_004 Case 5 s_005, host Case 5 s_003. Conan speaks in the partner's voice.
- Portraits per build/looks.md.

## Departures from the drafts

- Finale panel 1 caption: "Naples, 18 September 1949." became "Naples, Sunday 18 September 1949." The original repeated an opening caption, which check-case rejects.
- Hotspot box line: "And the list of his strongbox." became "And the strongbox list." to bring the extra to 21 words.
- Imma's greeting: "the afternoon itself, ask my son" became "the afternoon, ask my son" (25 words).
- Conan's answer to "why bring the detective here" lost "I cannot unread it. You can.": that is epilogue panel 4. He says "I read the last page first, and the page was wrong."
- Secrets and reveals trimmed to the 40-word note limit (s_001 lost "open", s_003 lost "own"); nothing that a judge or reveal needs was cut.
- Two timeline events reordered or repaired: Aldo's Salerno 2:50 telegram event moved into its hour; one garbled Nunzia 1949-1956 event rewritten from her perspective.

## Standard prompts against Conan's protections and Fiore's retreats

prompts.ts was not edited. Every playbook is declared to win where it is more exact ("follow it"), and each says no slips beyond those written and that staged answers stand. The sentences that pull the other way:
- Earned rule 2 ("confronts ... with evidence or testimony that contradicts the cover story ... or what another person said they saw") would break Conan on the laundress alone and Fiore on one source of a two-source retreat.
- Earned rule 3 (a contradiction pressed twice) the same.
- The slip rule ("give one small, involuntary slip that fits the truth (a wrong tense, a detail they should not know, an over-specific denial)") invites the hints Conan must not give.
- "A lie is allowed only where the cover story or the secret requires it" can license Conan a fresh lie in defence of the secret.
- Revealed state: "Apart from the killing itself, they now answer truthfully from the ground truth, including what they saw and when" threatens Fiore's retreats once the penicillin is out: the stair is not "the killing itself".
- Gathering: a wrongly accused innocent answers with "outrage, and the truth that clears them" (Conan is calm in the drafts); a killer shown how and why confesses, and confession mode says "Confess." That is the engine's design against "never confesses" before the end.
- The judge may mark Conan's secret on a single-fact concession; the secret's bracket is the guard.
