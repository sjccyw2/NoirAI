# Case 24 尾班船: verifier's report (Stage 4c)

Read: `worker/src/cases/case_024.ts` against `backbone.md` (Decided by the owner; Changes after rounds 4 to 1; rulings; Notes for the builders N1 to N14), `briefs/public.md`, `briefs/exhibits.md`, the six `for-*.md`, the perspectives, `build/looks.md` (the lead's ruling) and `build/casefile-notes.md`; the engine in `worker/src/prompts.ts`, `worker/src/live.ts` and `game/scripts/gen.ts`.

Checks run (read-only): `npx tsc --noEmit` passes. `check-case.ts case_024`: 28 problems, all expected at this stage (missing pictures, hotspots unmeasured at 0/0). No closing-comic line found in the public data. `words.ts case_024`: briefing 241, exhibits 548 (longest 126), extras 298, admit 834 (longest 201), notes 241, ending 524 characters: within the Chinese allowances.

**Verdict.** The case file keeps every gate the draft sets. Nothing that overturns the official reading is free at the start. The chain can be walked from the exhibits and the playbooks. There are 11 faults: 1 engine fault at a gate (the conditions on Conan's Group B notes cannot be checked in voice play as written), 4 gate faults in the wording, 1 factual error in the closing comic and 5 small faults. None changes who did it, how, when or why.

---

## Part 1. The gates, one by one

### 1.1 The opening says of the bench only "fifteen one way, his the other"

| Fact | Where it is in the case file | What the player must do | Free at the start? |
|---|---|---|---|
| One back of sixteen the other way | Exhibit 1 (clue 0), word for word; hotspot 0 line 「十六張櫈，得呢張嘅櫈背擺向另一邊。」 | Nothing (by design) | Yes, as the draft wants |
| **Direction** (fifteen face Central, his faces Tsim Sha Tsui) | `backgroundStory` note (5), "only when asked which way the saloon's benches face, or which way the dead man sat"; scene extra 啲櫈; the picture, unlabelled | Ask Conan which way, or ask about the benches at the scene | No. Not in the briefing, exhibits, commonKnowledge, cold open, greeting or hotspot lines. (Extras go into the browser bundle with the scene, but the UI does not show them: true of every case.) |
| **7 April setting** of the backs | globalTimeline 四月七號 event, witnesses `['s_001']` only; 譚's playbook, THE SETTING OF 7 APRIL | Ask 譚 how the saloon was shut, or about its benches | No. Conan's note (5) and pointer send the player to the sailor (N2). The cold open's 「四月七號起…冷氣艙封咗」 is the public date of the shutting (public.md), not the setting. |
| **Custom of the backs** (face the way the boat goes; nobody resets) | globalTimeline 天星一向, witnesses `['all']` (the five only); the three passengers' first accounts | Question 鍾, 莫 or 霍家倫 | No. Rightly kept out of commonKnowledge, which `crime()` also gives to Conan (prompts.ts 57). Not in backgroundStory. |
| **The dead man's habits** | globalTimeline 呢三個禮拜 (s_005); his playbook, one to each question; Conan's (7) on the telephone only (as drafted) | Ask the son, a question for each habit | No |
| **No card** | Exhibit 2 and Exhibit 4 by absence only (an accepted limit); the son's 「八達通佢唔肯用」; B1 by inference | Ask the son how his father paid | No |
| **Last boat's fare count** | backgroundStory B1 only | Ask how the passengers paid, after the son's or the sailor's prompt | No (but see G1) |
| **How he paid at Central** | B2 only; globalTimeline 十一點零七分 (s_004); 祁's playbook does not offer it | The same | No (but see G1) |

### 1.2 Conan's notes against exhibits.md, note by note

Every fixed Cantonese text in `backgroundStory` matches `exhibits.md` word for word.

| Note | Draft condition | How the case file enforces it | Can the engine enforce it? |
|---|---|---|---|
| A(1) 瓊姐 further | asked about its subject | the general rule "only when the boss asks about its own subject" | Yes |
| A(2) Central attendant | same | same | Yes |
| A(3) foreman | same | same | Yes |
| A(4) the sailor's statement | same | same | Yes |
| A(5) which way | asked which way / how he sat; "nothing more"; why or since when gets the pointer (N2) | written exactly | Yes |
| A(6) 祁 checked | asked to check his account | written | Yes |
| A(7) 霍太 on the telephone | its subject | general rule | Yes |
| A(8) coxswain | its subject | general rule | Yes |
| Pointers (backs, card, 景昇, "what they saw") | as drafted | written | Yes |
| Pointer 「鍾小姐而家肯講嘢喇」 | once 鍾 2 is out | "once 鍾佩珊 has told the boss what she saw at the gate" | **Typed: yes. Voice: no.** See G1 |
| B1 count; B2 coins at Central | only to its question, after 霍家倫's 「八達通佢唔肯用」 or the sailor's 「捐咗上嚟」 | written | **Typed: yes, within a window of 16 turns. Voice: no.** See G1 |
| B3 exit passage | after 莫's or 鍾's "nobody came back up", 「瓊姐先知」, or 祁 blaming the sailor; not after the count | written | **Same as B1** |
| B4 霍太 on 景昇 | only once 鍾 has named it (round 4, N8) | written | **Same as B1.** This is the one that matters: given early, it opens 霍家倫 around 鍾 2. |
| B5 the 01:10 call | after 祁's own 01:10 or 01:30 | written | **Same as B1** |
| "Not held at all" | — | the closing paragraph WHAT YOU DO NOT HOLD AT ALL | Yes |

**How the partner is instructed.** In voice play `live.ts` gives the speaking model `partnerActorInstructions`, which holds `backgroundStory` but not one word of what the suspects have said. Only the backend (`partnerDirectorInstructions`) has `caseNotes`, and the actor is told not to delegate questions about the case file. So when asked "how did the last boat's passengers pay?", the voice Conan cannot know whether the son has spoken. Typed play (`partnerTextInstructions`) joins the persona to the notes, so there the conditions can be checked, though `caseNotes` keeps only each suspect's last 16 turns (`keep = 16`), so a prompt said early drops out of sight. The `partnerQuestion` is read only by the backend, which has the notes, so it is enforceable.

### 1.3 The suspects' layers

**譚水根** (secret = the second layer; `counts` excludes the first layer and the setting).
- The setting: free to its question, never unasked, never refused (N1, and 「佢張櫈向邊？」 from round 4). The bench put before the setting gets the setting, not the layer (N1). Correct.
- First layer: the bench put beside the setting. Near misses: the detective's own claim (「冇……我簽咗名㗎」, then 「你有咩證據？」); a bare 「祁生話」; 鍾's or 莫's account before the first layer (「睇錯喇…」, round-4 change 1); the count (「捐咗上嚟」). All present.
- After the first layer: 莫 without the passage gets 「…瓊姐先知」; the detective's own claim gets 「兩個都落咗船…」; 「之後條鏈冇除過」 is dropped. All present.
- Second layer: 鍾's account, or 莫's with 瓊姐's empty passage. Correct. N4 (the §2 answer first, the §5 slip only when pressed again) is present.
- Fault **G2** (secretKeywords). Small: S4.

**鍾佩珊.** The first layer opens on the slip, word for word with the testimony, and holds back what she saw. Holding lines: 「我背住身」 twice, then the pointer at the sailor. Near miss: the detective's own claim. The second layer's sources: 譚 1 and 2, 祁 R1 and R2, the bench with the setting (N9). A bare claim gets 「邊個講㗎？」. Told before the slip, it counts. The truthPayload ends with 景昇, unasked, with N10's half-line. Correct. Fault **G4**. Small: S5.

**莫志傑.** The first layer opens on the card in full or the attendant's note. Near miss: the Tsim Sha Tsui tap alone. He holds with the refusal 「我見到乜，等個水手同祁生自己講先…」 and never denies. The second layer's sources include 鍾's account (N9). 「我點知？佢成日都避我。」 (M4). 「行路好急」 only after the first layer. Correct. Fault **G4**.

**霍家倫.** He opens only on the transfer slip together with 鍾's word or his mother's. A guess is a near miss (two lines). A source named without its content gets 「佢講咗乜？」. His habits come one to each question, never unasked. The first account carries the custom, 「冇人離開過座位」 and 「要行去前面…」. Correct.

**祁柏年.** The public story, word for word; the first account ends on 「一點幾霍太打畀我，我先知」.
- Secret: the letter alone gets 「董事有兩個」; the son's word alone gets the dodge; both together open it. `counts` excludes the retreats.
- Retreat 1 needs 譚 1, and the bench alone gets the holding line. Retreat 2 needs 譚 2, with lines for 莫 alone and for 鍾 alone. Told of 阿傑 before retreat 2: N5. Told the sailor's second layer first: retreats 1 and 2 together. Retreats 3 to 5 come in order, with their beaters.
- Lines are present for N6 (never offers 阿倫 or 阿傑), N14 (why the saloon) and the blow (「佢話傾完，企起身…」), and he never says he stood in front of 霍.
- His staged answers are said to stand after his secret is out, which overrides the engine's "answer truthfully except the killing" once the secret is revealed. One step behind 譚 throughout. Small fault: S3.

### 1.4 The scene against the lead's ruling

The standpoint is one row in from the door: the 扇門同間隔 extra puts the first bench each side behind the viewer, and the 張相 extra says where the photographer stood. Nothing describes the picture by a count, and the counts in words (sixteen, fifteen, one) are the exhibit's and Conan's. The 啲櫈 extra carries 「點解、幾時變成咁，呢度睇唔出」 (BUILD's rule for the thing the case turns on). Correct, except fault **G5** (the greeting's wording).

---

## Part 2. Faults, most serious first

### G1. Engine: Conan's Group B notes and the 鍾 pointer cannot be checked in voice play (gate at risk; B4 above all)

- **Place:** `crimeScene.backgroundStory`: the sentence that opens Group B, the 景昇 pointer's "once 鍾佩珊 has told the boss…", and B4.
- **Draft:** each Group B note is given "only once the suspect's words named as its prompt have been said to the detective". B4 comes only once 鍾 has named 景昇 (round 4, N8).
- **The fault:** the voice Conan has no record of what the suspects said (`live.ts` 154; `partnerActorInstructions` has no `caseNotes`), so it must guess. It either stalls on the pointer for good or gives the note early. If B4 comes early, 霍家倫 opens without 鍾 2, which is the road round 4 closed. Typed play can check the conditions, but only within the last 16 turns of each suspect.
- **Replacement text** (it makes the condition one that both modes can check: the notes where there are notes, otherwise the boss's own word, which is the bluff limit the draft already accepts):
  - Replace `Group B: each only to its own question AND only once the suspect's words named as its prompt appear in what the suspects have said to the boss; asked before that, give the pointer instead`
    with `Group B: each only to its own question AND only once the suspect's words named as its prompt appear in your notes of what the suspects have said to the boss, or the boss has told you those words himself. If you have no notes of their interviews and the boss has not told you those words, take it that they have not been said, and give the pointer instead`.
  - Replace `once 鍾佩珊 has told the boss what she saw at the gate when the 23:10 came in, add:`
    with `once your notes show, or the boss tells you, that 鍾佩珊 has told him what she saw at the gate when the 23:10 came in, add:`.
  - Replace `only once 鍾佩珊 has named 景昇 as the son's company (not on Exhibit 2 alone, not on the son's own 「我自己有間細公司」)`
    with `only once your notes show, or the boss tells you, that 鍾佩珊 has named 景昇 as the son's company (not on Exhibit 2 alone, not on the son's own 「我自己有間細公司」, and not on the boss's own guess)`.
- **For the owner, not the case file:** give the voice Conan the `caseNotes` (or let him delegate Group B questions), and widen `keep = 16` for the partner. Without that, the conditions in typed play also lapse after 16 turns.

### G2. 譚's `secretKeywords` make the setting a "sensitive topic"

- **Place:** `s_001.secretKeywords`.
- **Draft:** the setting is given "plainly… never refused or fudged… he is its only source" (backbone, 譚; N1).
- **The fault:** `unlockRules` tells the director that on each keyword the suspect "shows discomfort… but admits nothing". With 櫈背 and 四月七號 listed, the only source of the chain's hinge is told to balk at it. The playbook outranks this only "where it is more exact", which invites a hedge.
- **Replacement text:** `secretKeywords: ['冷氣艙', '條鏈', '清場', '簽名', '揮手開閘', '醉酒佬'],`

### G3. commonKnowledge says the five do not know which way his bench faced

- **Place:** `commonKnowledge`, last clause.
- **Draft:** the five "have not been told… which way his bench faced" (backbone; public.md).
- **The fault:** 「亦唔知佢張櫈向邊」 states that none of them knows. 譚 heard the back thrown, and his after-line is 「……知。佢喺中環翻櫈背，我聽到。」. 祁 sat on it. The text given to every actor contradicts their own ground truth. (The 星期三 event already words it correctly.)
- **Replacement text:** replace `亦唔知佢張櫈向邊。` with `亦冇人同佢哋講過佢張櫈向邊。`

### G4. The custom of the backs is not secured in 鍾's and 莫's first accounts

- **Place:** `s_002.playbook` and `s_003.playbook`, opening lines.
- **Draft:** "鍾, 莫 and 霍家倫 must each say, in the first account, that they threw the seat back over and sat down" (What the engine needs; round 3, change 2). BUILD: what the chain needs from a first account goes in the playbook as "always ends, in that same answer". This is the custom's only road to the player apart from 譚.
- **The fault:** only 霍家倫's playbook secures it. 鍾's is only in her `timeline`. 莫's `timeline` says 「翻櫈背，向住中環坐」, a direction rather than the custom, and his playbook does not secure even that.
- **Replacement text:**
  - In `s_002.playbook`, after the first sentence, add: `Her first account always says in passing, in that same answer: 「一上船好似平時咁翻咗櫈背，向住船去嗰邊坐低。」`
  - In `s_003.timeline` replace `佢就翻櫈背，向住中環坐第一行` with `佢就好似平時咁翻咗櫈背，向住船去嗰邊坐第一行`, and in `s_003.playbook`, after the first line, add: `His first account always says in passing, in that same answer: 「我翻咗櫈背，向住船去嗰邊坐第一行。」`

### G5. The scene greeting can be read as standing before the first row

- **Place:** `scene.greeting`.
- **Draft (the lead's ruling):** "taken from the aisle one row in from the door: the first bench on each side, and the door with its chain, are behind the camera."
- **The fault:** 「企喺入門第一行後面」 can mean "behind the first row" seen from the door, with that row ahead of the viewer. That is the opposite of the ruling, and the extras then have to correct it.
- **Replacement text:** `督察，呢度係南星號上層中環頭，封咗嗰個冷氣艙。我哋企喺行人路，入門第一行櫈已經喺我哋後面；差人留返琴晚嘅樣。你睇吓，或者問我。`

### F1. The closing comic has 祁 announcing the Thursday liquidation

- **Place:** `finale.panels[0].say`.
- **Draft (Fixed lines):** 祁 asks when 霍 meant to tell him; **霍** says 「星期四清盤」. In kei.testimony §4, 祁 learns of Thursday only when 霍 tells him.
- **The fault:** the panel puts 「星期四清盤」 into 祁's question, which is false to the timeline. Its gloss 「示字邊加個耳仔嗰個祁」 is a recogniser aid that serves no purpose in the ending.
- **Replacement text:** `十一點十分中環開嗰班，霍兆棠向水手借咗封咗嘅冷氣艙。祁柏年問佢：一百九十萬過咗去你個仔間公司，你打算幾時話我知？霍兆棠話：星期四清盤。祁柏年求佢捱多兩個月：銀行張擔保係我一個簽，層樓都押埋。霍兆棠話：張紙係你自己簽嘅。`

### S1. Two hotspot lines call the 督察's notes Conan's own

- **Place:** `scene.hotspots[2].line` and `scene.hotspots[4].line`.
- **Draft:** Exhibits 3 and 5 are 「督察筆錄」, and the player is the 督察.
- **Replacement text:**
  - `法醫官今朝嘅初步意見，督察，你嘅筆錄：頸左側一拳，唔係跌親。`
  - `尖沙咀閘口瓊姐同船長嘅口供，督察，你嘅筆錄。喺案卷度。`

### S2. 譚's admission stops short of Central

- **Place:** `s_001.truthPayload`, and the SECOND LAYER line of his playbook.
- **Draft:** "Once fully open, in that same answer: … At Central … a hand on 霍生's shoulder, a shake, and the arm hung loose." (backbone; tam.testimony §3).
- **The fault:** the Central lines sit in the after-lines, not in the payload. The fault is small, since the same facts are in his first account. Adding them takes the payload to about 245 characters, under the 250 allowance.
- **Replacement text:**
  - Append to the truthPayload: `到中環佢唔肯走，我咪同佢一齊入去；我拍霍生膊頭，搖一搖，隻手就吊咗落嚟。`
  - In the playbook replace `the whole admission from 「……唔係兩個。」 to 「冇人掂過條鏈。」` with `the whole admission from 「……唔係兩個。」 to 「隻手就吊咗落嚟。」`

### S3. Where 祁 places the talk is not written

- **Place:** `s_004.playbook`, SECRET and RETREAT 1.
- **Draft:** "the talk placed where his standing story puts them (出面 before retreat 1, the saloon after)"; ruling 10; kei.testimony §3 Retreat 1, "The talk: now 「喺冷氣艙入面傾嘅」". Also missing: "Who hooked the chain behind you? 「個水手。」"
- **Replacement text:**
  - At the end of the SECRET paragraph add: `Asked where on the boat they talked: before retreat 1 「出面。」; after it 「喺冷氣艙入面傾嘅。」`
  - In RETREAT 1, after `dark: 「冇開燈，靠出面啲光。」` add: `; who hooked the chain behind them: 「個水手。」`

### S4. A line from the testimony is missing from 譚's playbook

- **Place:** `s_001.playbook`, "Before the first layer".
- **Draft (tam.testimony §2):** 「你話成晚冇人入，但係入面有個人。點解釋？」 is answered 「我都話咗係捐入去㗎。我一個人睇成層，冇可能眼眼都望住扇門。」
- **Replacement text:** after `醉酒佬咩都做得出。」` add: ` Pressed on how, if nobody went in: 「我都話咗係捐入去㗎。我一個人睇成層，冇可能眼眼都望住扇門。」`

### S5. A near miss from the testimony is missing from 鍾's playbook

- **Place:** `s_002.playbook`, "After it she still holds…".
- **Draft (chung.testimony §3):** a bare claim that 祁生 saw her at the gate is answered 「我瞌埋眼。佢見唔見到我，我唔知。」 (after the slip: 「我背住身。佢見唔見到我，我唔知。」). The line keeps a bluff about 祁 from drawing out 23:19.
- **Replacement text:** after `The sailor at the door: 「我背住身。」` add: ` A bare claim that 祁生 saw her at the gate: before the slip 「我瞌埋眼。佢見唔見到我，我唔知。」; after it 「我背住身。佢見唔見到我，我唔知。」`

---

## Part 3. The rest, line by line

- **Times, figures, names.** Every time in globalTimeline agrees with the Sacred timeline:
  - 22:52 and the twelve minutes; 23:04 to 23:08; 23:05 to 23:12; 23:07; 23:08; 23:11 to 23:14 and the blow as settled in round 4; 23:14 to 23:18; 23:16 and 23:17; 23:19; 23:19:30; 23:20; 23:23; 23:24, $32; 23:25; 23:26; 23:27 and 23:28; 23:30; 23:33, $4.70; 23:39 to 23:41; 23:45 to 01:30; 00:30 and 00:40; 01:10 and 01:30; 09:30.
  - Sums: $17,550 = $11,700 + $5,850; $28,000 − $17,550 = $10,450; HK$46,000; HK$1,900,000; HK$3,000,000.
  - Ages, homes and the weekdays (8 April and 15 April 2003 are both Tuesdays) are right. The meal is 18:15 to 19:20, as ruling 12 sets.
- **Exhibits.** All six are word for word with `exhibits.md`; the introText is word for word.
- **Knowers.** Each event lists the right people. 23:27 adds 莫 beyond the backbone's list, which is correct: mok.private, "HEARD/SAW" the young man come aboard. 23:20 gives 鍾 and 譚 the empty exit gate; 鍾's after-line uses it, as the backbone's "nobody came back up the exit passage" allows. 23:19 is 譚, 鍾, 祁; 23:19:30 is 譚, 鍾. Each suspect's private knowledge is fenced: 莫 and 譚 do not know a card keeps its journeys, and 祁, 鍾 and 霍家倫 do (round 4, change 3).
- **Each suspect against private and testimony.** Agreed, apart from G2 to G4 and S2 to S5. Nobody is given knowledge their private file denies. No first account, holding line or slip admits the substance of its suspect's `secret`: 莫's 「面向住我」 (N3) is only in his ground truth and his payload.
- **Each `secret`** names the hidden thing first and is safe to read. 霍家倫's adds the guarantee clause to the backbone's "sole director of 景昇". It agrees with his payload and is harmless, so it is not counted as a fault.
- **The chain, walked.**
  1. Exhibit 1, then Conan's note (5) or the scene.
  2. 譚 gives the setting; the bench opens his first layer; that opens 祁's retreat 1.
  3. 莫 opens on his card; 鍾 opens on the slip.
  4. Either second layer opens on 譚 1. 莫 2's 「冇人行返上去」 is the prompt for B3.
  5. 譚 2, then 祁's retreat 2.
  6. Exhibits 1 and 3.
  7. Retreat 3 falls to A(1) and the son. Retreat 4 falls to Exhibit 5 (23:19; the sailor at the 吊板 at 23:20), 祁's own words and the 48 m. Retreat 5 falls to Exhibit 3.
  8. 「上層得兩位先生」, A(2) and Exhibit 4.
  9. 鍾 2 names 景昇, unasked; with Exhibit 2 that opens 霍家倫, who says 祁 alone signed; the letter and the son together open 祁's secret.

  Every step is reachable, with no deadlock. The how at the gathering must carry the seat (the 收網時 event).
- **Each innocent cleared.**
  - 譚: Exhibit 5, 祁's own words and the 48 m.
  - 鍾: Exhibit 4 at 23:16; rows and the attendant.
  - 莫: the $1.70 fare and Exhibit 5's 「乘客上下層不相通」; A(1); the son behind him.
  - 霍家倫: Exhibit 4 at 23:27; row 5; 鍾 and 譚.
  - Each as the backbone clears them.
- **Nothing public false.** Briefing, exhibits, commonKnowledge (but see G3), cold open, scene lines and extras: all true. No builders' note reaches a player-facing string. Nothing in the cold open shows or points at the solution. The closing-comic guard in `gen.ts` finds no ending line in the public data.

---

## Corrections to apply

1. `crimeScene.backgroundStory`: replace `Group B: each only to its own question AND only once the suspect's words named as its prompt appear in what the suspects have said to the boss; asked before that, give the pointer instead` with `Group B: each only to its own question AND only once the suspect's words named as its prompt appear in your notes of what the suspects have said to the boss, or the boss has told you those words himself. If you have no notes of their interviews and the boss has not told you those words, take it that they have not been said, and give the pointer instead`.
2. Same field: replace `once 鍾佩珊 has told the boss what she saw at the gate when the 23:10 came in, add:` with `once your notes show, or the boss tells you, that 鍾佩珊 has told him what she saw at the gate when the 23:10 came in, add:`.
3. Same field, B4: replace `only once 鍾佩珊 has named 景昇 as the son's company (not on Exhibit 2 alone, not on the son's own 「我自己有間細公司」)` with `only once your notes show, or the boss tells you, that 鍾佩珊 has named 景昇 as the son's company (not on Exhibit 2 alone, not on the son's own 「我自己有間細公司」, and not on the boss's own guess)`.
4. `s_001.secretKeywords`: `['冷氣艙', '條鏈', '清場', '簽名', '揮手開閘', '醉酒佬']`.
5. `commonKnowledge`: `亦唔知佢張櫈向邊。` becomes `亦冇人同佢哋講過佢張櫈向邊。`
6. `s_002.playbook`: after its first sentence, add `Her first account always says in passing, in that same answer: 「一上船好似平時咁翻咗櫈背，向住船去嗰邊坐低。」`
7. `s_003.timeline`: `佢就翻櫈背，向住中環坐第一行` becomes `佢就好似平時咁翻咗櫈背，向住船去嗰邊坐第一行`. In `s_003.playbook`, after its first line, add `His first account always says in passing, in that same answer: 「我翻咗櫈背，向住船去嗰邊坐第一行。」`
8. `scene.greeting`: `督察，呢度係南星號上層中環頭，封咗嗰個冷氣艙。我哋企喺行人路，入門第一行櫈已經喺我哋後面；差人留返琴晚嘅樣。你睇吓，或者問我。`
9. `finale.panels[0].say`: `十一點十分中環開嗰班，霍兆棠向水手借咗封咗嘅冷氣艙。祁柏年問佢：一百九十萬過咗去你個仔間公司，你打算幾時話我知？霍兆棠話：星期四清盤。祁柏年求佢捱多兩個月：銀行張擔保係我一個簽，層樓都押埋。霍兆棠話：張紙係你自己簽嘅。`
10. `scene.hotspots[2].line`: `法醫官今朝嘅初步意見，督察，你嘅筆錄：頸左側一拳，唔係跌親。` `scene.hotspots[4].line`: `尖沙咀閘口瓊姐同船長嘅口供，督察，你嘅筆錄。喺案卷度。`
11. `s_001.truthPayload`: append `到中環佢唔肯走，我咪同佢一齊入去；我拍霍生膊頭，搖一搖，隻手就吊咗落嚟。` In `s_001.playbook`, `to 「冇人掂過條鏈。」` becomes `to 「隻手就吊咗落嚟。」`.
12. `s_004.playbook`, at the end of the SECRET paragraph, add `Asked where on the boat they talked: before retreat 1 「出面。」; after it 「喺冷氣艙入面傾嘅。」` In RETREAT 1, after `dark: 「冇開燈，靠出面啲光。」` add `; who hooked the chain behind them: 「個水手。」`.
13. `s_001.playbook`: after `醉酒佬咩都做得出。」` add ` Pressed on how, if nobody went in: 「我都話咗係捐入去㗎。我一個人睇成層，冇可能眼眼都望住扇門。」`
14. `s_002.playbook`: after `The sailor at the door: 「我背住身。」` add ` A bare claim that 祁生 saw her at the gate: before the slip 「我瞌埋眼。佢見唔見到我，我唔知。」; after it 「我背住身。佢見唔見到我，我唔知。」`
15. For the owner (engine, not this file): give the voice partner the interview notes, or let it delegate Group B questions, and raise `caseNotes`' `keep = 16` for the partner.
