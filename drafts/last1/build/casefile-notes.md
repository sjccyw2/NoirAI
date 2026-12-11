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

## Second pass (verifier's and play-tester's fixes)

Applied from verify.md: M1 (briefing: "swore he had it in view"; also in public.md), M2 (five relationship lines), S1, S2 (rules 2 and 3 never earn Fiore's secret), S3 (opening panel 4 and the box line; also in public.md), S5 (the basket, what was on the table, and the lead's "Who made the coffee"; also in public.md), S6 (`wronged`: "No, boss. I did not go up that stair until Nunzia screamed."), S7, S8, S9, notes A ("raised in this house"), C (12:15 and 2:10 events split so each witness holds only what they know; Amitrano's "did not look at the weight or the watch; knows them from the trial"; "Gennaro is grateful.") and D (Fiore's oath line now says he neither admits nor denies it).

S4, the other way: Nunzia has kept the gate twenty-nine years in 1956, since 1927. Her description now says twenty-nine; her motive's "fined her wages for twenty-two years" (1927 to 1949) stays, as do "short trousers" and "since he was a boy". Her age allows it: fifty-eight in 1956, she came to the lodge at twenty-nine. Conan, born about 1914, was thirteen in 1927, still in short trousers by the custom of the time.

Basket extra: the verifier's wording was 26 words; "It is on the street side" became "That is the street side" (25).

Applied from playtest.md:
- B1: Conan's `secret` is now 40 words, with no bracket. The referee's guard is in `counts`: only his admission that "throughout" is false, that the stair was out of view 2:30 to 2:42, that Don Ernesto sat alone, or Don Ernesto's 2:42 words count; the coffee, half past two, the stove, the kitchen, the twelve minutes, the kitchen window and "cannot see the stair from the kitchen" never count by themselves, and quoting the statement is a refusal. The playbook's BEFORE THE BREAK now opens with the bare "did you leave the table?" guard.
- `counts` elsewhere. The old brackets in Amitrano's and Nunzia's secrets were referee notes the player would now read after the verdict, so they moved into `counts`. Amitrano: only "went in" or "took his note" counts; the climb, the knock and the gate do not. The risk there is real: his free "I went up, knocked, came down" sits next to the secret. Nunzia: only being out of the house or the message's words count; the 2:10 knock and the morning do not. Her knock is in the sergeant's statement and she says it freely. Aldo's bracket ("Salerno that afternoon is true") was dropped and given no `counts`: nothing he says freely is near his secret. Fiore needs none: his staged answers are all denials.
- B2: Conan's break says "every sentence of it in order and in these words, however long it runs", with Don Ernesto's words in the first person and complete, never "he said he had", never "upstairs". Nunzia's and Aldo's breaks say "in these words, however long it runs".
- B3: the three-turn rule kept; under Retreat 1, "How he came by the bottle: 'Up to my own flat and down.'" and he never says which way he fetched it.
- W1: Retreat 2 is forced by the packet on the desk together with either half of Nunzia's account, in one statement or over several turns; both halves without the desk, or any one part, do not.
- W3: "Ask me what I saw, boss. The rest can wait."
- W4: the second refusal, "Still the wrong side, boss. Ask me what I saw.", then the two in turn.

Exhibits trimmed from 594 to 503 words. Cut: Ex 1 "to the third floor" (twice), "again", "own"; Ex 2 "With it, the deposition of", "with a broken balance staff", "because he would not pay"; Ex 4 "one of"; Ex 5 "drinking on credit and saying what he would say to Capece"; Ex 6 "Taken by", "Nobody asked me in 'forty-nine." (Imma's hotspot line still says it), "at him"; Ex 7 "not in the war, not with a fever" and the boy's call (Amitrano and Nunzia still tell it as their own); Ex 8 the paper at 3:15 and the telegram at 4:30; Ex 10 "on the evidence of the watchmaker" became "on the watchmaker's evidence". Ciro's "the packet" became "the cigarettes" so it cannot be read as the powders. The scalded hand stays: Conan's near miss ("All true, boss. I scalded my hand...") answers it.

The eight-step chain, re-walked against the trimmed exhibits: (1) the watch broken since 2 September (2), the meal and the tray at 1:55 (3, 8), the basket that had not missed in twenty years (7), the burned-out cigarette (4); (2) Amitrano on the bench from two to ten past three (5), no note and the rent book (4); (3) the statement's stair, nobody between 1:55 and 3:15 but the 2:10 message (1); (4) Ruotolo's stove, "a good ten minutes" (6); (5) Ruotolo's portinaia in the lane at ten to three, shawl, from the Vergini (6); (6) the sealed powders on the desk (4), the shop shut on Sundays (backgroundStory), the 2:10 message (1); (7) the telegram's "think again" and "Back Tuesday" (9), A to V and Esposito's note (4); (8) the terminal position, with "Nobody climbed in from the lane" (6) and Aldo's 2:50 (9). Every fact is still on the page, and every line a break quotes from an exhibit is unchanged.

Words now: briefing 197, exhibits 503 (longest 77), file 700, extras 291 (each 25 or fewer), admissions 661 (longest 145), notes 175 (each 40 or fewer), reveals each 40 or fewer, scene lines 22 or fewer, greeting 25, finale says 150, opening says 142. The epilogue's says are 325: check-case gives the epilogue no length limit, and it is ending.md word for word, so it is left alone.

The `study` fields: none written. `game/scripts/wiki.ts` builds its pages from `CASES` only, and `LAST_CASES` is not in it, so a last case's study would never be shown or checked.
