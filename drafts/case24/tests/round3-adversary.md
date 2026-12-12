# Case 24 尾班船: adversary, round 3

**Verdict: SMALL FIXES. No second solution. No hard dead end and no ring of gates. 14 faults: 3 gates that open to a bare guess (and 4 more that a bluff naming a source opens, an engine limit), 6 contradictions (facts told two ways), 2 soft dead ends, 1 side road around the bench, 1 act with a reason the person cannot have, 1 leak. None needs a redesign. None of the nine open points is reopened.**

I read `backbone.md` all through, including the rulings, "Changes after round 1" and "Changes after round 2". I read `briefs/` (not the two SVG briefs), all eleven files in `perspectives/`, and the round-1 and round-2 files in `tests/`. I also re-checked how the engine judges a secret (`worker/src/prompts.ts`, `unlockRules`). Rule 1 earns a secret when "the detective states the substance of the secret specifically". Rule 2 earns it on "what another person said they saw", and nothing checks that the person said it. The suspect's director never sees other suspects' conversations. Where a playbook gives no near miss, a bare guess opens the gate.

---

## 1. The chain from a cold start, in five orders

### The gates and their keys

| Gate | Key | Depends on |
|---|---|---|
| 譚's setting of 7 April | Any question about how the saloon was shut or its benches. Conan points there. | nothing |
| 譚 1 (the favour) | The bench (Ex. 1) put with the setting | the setting |
| 祁 retreat 1 | Told of 譚 1 | 譚 1 |
| 莫 1 | Ex. 4 or Ex. 5 | nothing |
| 鍾 1 | Ex. 6 | nothing |
| 莫 2 / 鍾 2 | Their first layer, plus a source that the two sat in the saloon: 譚 1, 祁 retreat 1, or the bench with the setting | first layer; the setting |
| Group B: the count | A question about fares, after 霍家倫's 「八達通佢唔肯用」 or 譚's 「捐咗上嚟」 | 霍家倫's habit, or Group A's three-at-the-gate against four aboard |
| Group B: 區's exit passage | A question about the passage, after 莫's or 鍾's "nobody came back up", the count's pier theory, or 祁 blaming the sailor | see F5 |
| 譚 2 | 譚 1, plus 鍾 2's account, or 莫 2's account with 區's passage | 譚 1; 鍾 2, or 莫 2 with Group B |
| 祁 retreat 2 | Told of 譚 2 (also gives retreat 1) | 譚 2 |
| 霍家倫 | Ex. 2's slip plus 鍾's word that 景昇 is his | 鍾 2, then a question about 景昇 |
| 祁's secret | Ex. 2's letter plus 霍家倫's word | 霍家倫 |

**Rings: none.** Every chain bottoms out in an exhibit or in 譚's setting, and the setting needs only a question.

### Walks

1. **Start with 莫.**
   - Ex. 4 opens 莫 1. His refusal 「等個水手同祁生自己講先」 points to 譚 and 祁.
   - 祁 holds on everything: 「邊個講㗎」, 「張櫈之前點擺…我點知」.
   - 譚's first account gives nothing until he is asked about the saloon. A player holding Ex. 1 asks "why does his bench face Tsim Sha Tsui?", which is a question "about its benches", so the setting comes. The bench put back with the setting opens 譚 1.
   - From there: 祁 retreat 1; back to 莫 with the source, 莫 2.
   - 莫 2 alone does **not** open 譚 2: it needs 區's empty passage (Group B). **Soft dead end (F4).** 譚's line to 莫's account, 「睇錯喇。我行過去睇下條鏈扣好未啫…」, answers 鍾's account, not 莫's, and points nowhere. A player who has 莫's "nobody went back up" has no reason to go and ask Conan about 區's climb.
   - The road reopens through 鍾 (Ex. 6, then the source, then 鍾 2), and the player must go to 鍾 anyway for the motive. **Reachable.**
2. **Start with 譚.** The setting, 譚 1, 祁 retreat 1, then 鍾 1 and 鍾 2, then 譚 2 and 祁 retreat 2. 鍾 2, then 景昇, 霍家倫, 祁's secret. **Clean.** This is the designed road.
3. **Start with 鍾.**
   - Ex. 6 opens 鍾 1. Her third holding line, 「個水手簽咗名話清咗場…」, sends the player to 譚, and on as in walk 2.
   - If the player told her the saloon before the slip, it still counts. **Clean.**
4. **Start with 霍家倫.**
   - His first account gives nothing. Asked about his father, he gives the habit, no card, the glasses and the telephone.
   - That unlocks the Group B count, whose pier-office theory unlocks 區's passage. That is a road around the bench (F5).
   - A guess at 景昇 gets the written near miss.
   - He cannot open until 鍾 2. The player has to come back, and Conan's pointer for 景昇 names 鍾. **Reachable**, with the caveat in F6.
5. **Start with 祁.**
   - Public story. The letter gets 「董事有兩個」 and the bench gets 「我點知」. Nothing moves, and nothing is lost.
   - **Clean**, unless the player simply guesses the guarantee (F3).

### Gated partner notes a reasonable player would not think to ask for

- **區's empty exit passage on 莫's road** (F4). The question that unlocks it ("could anyone have come back up the exit passage?") is one the player has no reason to put to Conan after 莫 has just said so himself. And before the prompt, the pointer 「瓊姐嗰度，你想知啲乜？」, followed only by Group A, reads like "there is nothing more", which discourages asking again later.
- **The count.** It is only support, and its prompt ("did anyone pay coins?") is natural once 霍家倫 says his father never used a card. No fault.
- **The 01:10 call.** Harmless, because 祁 says it himself in his first account.

---

## 2. Gates against a guess

| Gate | Bare guess | Written near miss? | Bluff naming a source |
|---|---|---|---|
| 譚 1 | 「你開咗冷氣艙畀霍生同祁生」 | **No.** Only "祁生 has told us" has a line. **F1** | Opens |
| 譚 2 | 「淨係祁生一個落船，你望過入面」 | **No.** 「睇錯喇」 answers an account, not a guess. **F2** | Opens |
| 祁 retreats 1 and 2 | 「你哋入咗個艙」 | Yes: 「邊個講㗎？」 | "根叔認咗開艙畀你哋" opens (engine) |
| 祁's secret | 「九七年擔保係你一個簽，押埋層樓」 | **No.** Lines only for the letter alone and the son alone. **F3** | Opens |
| 鍾 1, 莫 1 | Their keys are on the page | n/a | n/a |
| 鍾 2, 莫 2 | "You saw 祁 come down alone" | Yes, both | A bluff that says what the sailor owned opens it |
| 霍家倫 | 「景昇係咪你間公司」 | Yes | "鍾小姐話景昇係你嘅": the near miss covers a claim "with nothing she said in it", not this. **Easiest bluff in the case**, because the guess behind it is the most obvious one |

The holding lines are good where they exist. The gaps are the three missing near misses (F1 to F3). The four bluffable gates cannot be closed in a playbook, because the director has no view of other conversations. I count them, propose no fix, and flag them for the lead (rulings).

---

## 3. Does the opening now lie?

No.
- **The briefing and `introText`** report the sailor and 祁 as saying things, and state the police belief as a belief. "Three passengers", "nobody saw him come back aboard": true.
- **Exhibit 4, 祁's lines.** 23:07 Central upper deck, 23:24 Tsim Sha Tsui shop $32.00, 23:33 bus $4.70. These agree with:
  - the timeline (23:24 cigarettes; 23:31/23:33 bus);
  - for-kei (23:24 on his card; 23:33 bus on his card);
  - kei.private §2 and §6;
  - kei.testimony (「十一點半幾。你哋睇過我張八達通」);
  - Group A's 23:26 call.
  
  "In Kowloon while the last boat crossed" rests on the bus at 23:33, and that is true. The card would also hold his 18:00 crossing, and the other cards hold earlier rides. The exhibit lists the night's lines only. That is selective, not false.
- **Group A, the coxswain.** 「之後每一更，條鏈都冇除過」 is false in fact (譚 unhooked it at 23:08), but it is reported as the coxswain's own belief, which he honestly holds. Acceptable.
- **One literal falsehood on the page: Exhibit 5,** 「無船員上過上層」. 譚 is a crewman, and he was on the upper deck all night. It is meant as "no other crewman". C3.

---

## 4. Faults, most serious first

### F1. 譚's first layer opens to a bare guess (guessable gate)
**Where.**
- backbone, 譚 ("Before the first layer": lines only for three fares and four heads, and for 「霍生」 at the glass);
- for-tam "Holding lines before the first layer";
- tam.testimony §3 "Near misses, before the bench" (only "祁生 has told us…").

**Why it is real.**
- "The sailor let them into the chained saloon" is the first idea any player has on reading the briefing.
- Under engine rule 1 it is a specific claim of what he did, and nothing in his playbook answers it.
- If it opens, the favour is out without the bench. That opens 祁 retreat 1, which is itself a source for 鍾 2 and 莫 2. The bench stops being the turning point, which is what rounds 1 and 2 were built to prevent. Round 2 closed exactly this for 鍾 and 莫 and missed 譚.

**Least repair.** One near miss, in the backbone (譚 and the engine notes), for-tam and tam.testimony §3:
- The detective's own claim that he let them in, with no bench and setting behind it: 「冇。兩頭冷氣艙成晚都扣住條鏈，我簽咗名㗎。」
- Asked again: 「你有咩證據？」 (He gives no setting here; the setting still comes only to a question about the saloon.)

### F2. 譚's second layer opens to a bare guess (guessable gate)
**Where.** The same three files, "Holding lines after that" and the second-layer trigger.

**Why it is real.**
- After 譚 1, the claim "only 祁 came off, and you looked in" is the obvious next guess. 莫's first layer (he waited where the passage comes down and then went aboard to look) points straight at it.
- 譚's only written line, 「睇錯喇。我行過去睇下條鏈扣好未啫，入面冇人」, presumes a witness. To a bare claim, the director falls back on engine rule 1.

**Least repair.** One near miss in the same files. To the detective's own claim, with no 鍾 or 莫 account behind it: 「兩個都落咗船。之後佢點返入去，我真係唔知。」

### F3. 祁's secret opens to a bare guess (guessable gate)
**Where.** for-kei "What breaks it"; kei.testimony §2 and §3, "The secret". There are lines for the letter alone and the son's word alone, and none for the detective's own claim.

**Why it is real.**
- Exhibit 2's letter (「由董事私人擔保及其自住物業第二按揭」), his own 「黃埔。九七年買嘅，而家負資產」 and his deflection 「有限公司嚟㗎」 together make the guarantee an easy guess.
- The playbook's "only both together" may hold the director, or it may not. Round 2 found the same doubt worth closing for 鍾 and 莫.
- The cost is lower than F1: it skips 鍾 and 霍家倫 for the motive only.

**Least repair.** One line in for-kei and kei.testimony. To the detective's own claim with neither the letter nor the son behind it: 「邊個講㗎？」. With the letter only: 「董事有兩個。」 (as now).

### F4. 莫's road to 譚 2 stalls (soft dead end)
**Where.**
- tam.testimony §3: the line after the first layer, 「個後生女 / 拍玻璃嗰個話淨係一個人落船：睇錯喇。我行過去睇下條鏈扣好未啫…」;
- for-tam, second layer;
- exhibits.md, Group B pre-prompt pointer 「瓊姐嗰度，你想知啲乜？」.

**Why it is real.**
- 莫's account alone does not open 譚 2; it needs 區's empty passage as well.
- 譚's answer to 莫's account is the line written for 鍾's. 莫 never saw 譚 walk to the door, so 「我行過去睇下條鏈」 does not answer him, and it gives the player no reason to think of 區.
- Nothing on this road prompts the passage question.
- Not a hard dead end: the 鍾 road is open, and the player must visit 鍾 for the motive anyway.

**Least repair.** In for-tam and tam.testimony §3, give 譚 a separate line, after his first layer, for 莫's account alone: 「佢喺下面巴士站，點知冇人由出口行返上嚟？瓊姐先知。」 It is self-serving, true to his hope, and points at the one note that closes it.

### F5. The son's habit leads to the count, and the count to 區's passage, so 祁's concourse story breaks before the bench (side road; repairer's point 1)
**Where.** backbone "Held back for the partner", Group B; exhibits.md Group B. The passage note's prompts include "the pier office's view in the count".

**Why it is real.** This needs no gate ignored. Every step follows from the one before:
- 霍家倫's habit (asked about his father, at minute one) unlocks the count.
- The count's own text carries the pier theory, 「趁瓊姐未上嚟，由出口通道行返上船」.
- That theory is listed as a prompt for 區's passage note: she shut the exit gate on an empty passage at 23:20.
- Put that beside Exhibit 5 (berthed 23:19, 區 at the gate 23:20) and 祁's own 「喺大堂分開…十一點二十分左右」: 霍 could not have reached the concourse and come back up. 祁's story fails, and the lead's direction A1 (祁 must not be the first suspect) is undone from the opening interviews.
- Nobody moves on it and the how still needs the seat, so the case does not break. But the doubt the repairer said would come only to "a reader who takes gated notes as given" actually comes through a legitimate chain.

**Least repair.** In backbone and exhibits.md, Group B, drop "the pier office's view in the count" from the passage note's prompts. The passage then waits on 莫 2 or 鍾 2 (after the bench) or on 祁's retreat 4, which are the uses it serves. Leave the count's own pier theory as it is: on its own it is the official reading.

### F6. The only road to the motive runs through one re-asked question to 鍾 (soft dead end; repairer's point 3)
**Where.** for-chung "After that, when asked"; chung.testimony §4; exhibits.md pointer for 景昇.

**Why it is real.**
- 霍家倫 opens only on 鍾's word, and 祁's secret only on his. So the motive runs through one person.
- Before 鍾 2, every question about the firm gets 「公司嘅數，我唔方便講」 (asked about 景昇 from her first account onward). A player refused twice may not re-ask her once 鍾 2 is out, and Conan's pointer sends them back to the same door without saying it has opened.
- A second road does exist, but not in the interviews. At the gathering the why is judged "in substance", and it can be inferred from Exhibit 2 and 祁's negative-equity flat. That is a guess, not a road.

**Least repair.** One line in exhibits.md (the 景昇 pointer): once 鍾 has given her second layer, Conan, asked about 景昇, says 「鍾小姐而家肯講嘢喇，再問佢。」 No new fact. (If the lead wants a true second road, let 霍家倫 also open on the slip together with 祁's own 「阿倫嘅」 once 祁's secret is out. That is circular, so I do not recommend it.)

### F7. 莫 cites his card before the break, though he does not know a card keeps its journeys (contradiction)
**Where.** mok.testimony §2: 「十一點廿四分入閘，十一點廿五分上船。張八達通有㗎。」 Against this:
- backbone "Paying" (「莫…does not know that a card keeps its journeys」);
- for-mok;
- mok.private §2 「I didn't think what a card remembers」;
- mok.testimony §4 「我點知張卡記住晒去過邊」;
- mok.testimony §5 calls the 23:24 time "from the card".

**Why it is real.**
- A man who knows his card holds 23:24 Tsim Sha Tsui upper deck knows it holds 23:08 Central lower deck. He would never then tell the "friend in Tsim Sha Tsui" lie.
- An LLM handed both lines will reconcile them by having him know, and then the cover makes no sense.

**Least repair.**
- mok.testimony §2: cut 「張八達通有㗎」; he knows the time from his phone (mok.private §2 "where I looked at my phone").
- §5: "(True, from his phone…)".
- mok.private §2: cut "or where the card says so".

### F8. 鍾 "does not remember" the debt to 莫 (contradiction)
**Where.**
- chung.testimony §4 after the slip: 「我唔記得實數，唔想亂講。」
- Against it: chung.private §5 「I know exactly how much he's owed」; mok.private §5 「she knows to the dollar」; for-chung "cannot leave a figure wrong".

**Least repair.** chung.testimony §4: 「四萬六千。單據喺公司，你攞嚟我一條條對俾你。」 (Before the slip, 「實數我唔喺度講」 stays.)

### F9. Exhibit 5: 「無船員上過上層」 (literal falsehood on the page)
**Where.** Exhibit 5, in both the backbone and exhibits.md. 譚 is a crewman, on the upper deck all night.

**Least repair.** 「除上層水手外，無船員上過上層」 (+5 characters; 815 against the limit of 830).

### F10. The sailor's call at 23:19 is told two ways (fixed line)
**Where.**
- Fixed lines: 「霍生！埋岸喇！霍生！」 said once (the name twice in it).
- for-tam and tam.testimony: the line once, "called twice" meaning the name twice.
- backbone 鍾 and for-chung "Second layer": 「霍生！埋岸喇！」 twice.
- chung.testimony §3: 「霍生！埋岸喇！霍生！」叫咗兩次, which makes four 霍生.

**Least repair.** chung.testimony §3 and for-chung: 「對住封咗嗰個艙叫：『霍生！埋岸喇！霍生！』，敲吓塊玻璃…」 (drop 「叫咗兩次」). backbone 鍾 "Once fully open": quote the fixed line whole.

### F11. 祁's stated reason for giving the posture rests on knowledge he lacks (reason he cannot have)
**Where.**
- backbone retreat 2 and for-kei: "He gives the posture, the chain and where the sailor stood because the sailor saw all three and has now talked."
- Against it, backbone "He does not know: … what the sailor did after he left", and for-kei the same. kei.private §8.10 raises it and it is not settled.

**Why it is real.**
- 祁 never saw 譚 go to the glass, so he cannot know the sailor saw the posture.
- The act is still right. That posture is how he left the body, how it was found, and the only posture that needs nobody to have moved him afterwards. Only the stated reason is wrong.

**Least repair.** In backbone retreat 2 and for-kei, replace the reason: "He gives the chain and where the sailor stood because the sailor saw both; he gives the posture because it is how 霍 will have been found, and any other would need someone to have moved him."

### F12. 譚's signed story is told two ways
**Where.**
- Fixed text (backbone, for-tam, tam.private §6): 「…尾班船未開，有個客拍個艙塊玻璃；我望過，入面角落頭有個人瞓著咗，實係趁我唔覺捐咗入去嘅醉酒佬。我由得佢瞓到中環先叫醒佢。…」
- tam.testimony §1 drops 「我望過」 and rewords two clauses. Yet §2 then relies on 「佢拍玻璃嗰陣我望過」.
- tam.private §8.3 (whether the moved look is intended) is unsettled.

**Least repair.** In tam.testimony §1, use the signed text verbatim inside his first account. Mark tam.private §8.3 "Settled: intended crack; 莫's 「佢望都冇望」 is its opposite."

### F13. 譚's setting line is marked "True" though its last clause is his lie (contradiction inside a file)
**Where.**
- tam.testimony §2 and §5: 「…之後條鏈冇除過。」 "(True…)".
- tam.private §6 files it under "Freely, because it… is true", in a section that also says "not unasked".

**Why it matters.** He unhooked it himself at 23:08. A builder who reads "true" will let him repeat the clause after the first layer, where it now contradicts his own admission.

**Least repair.** tam.testimony §5: "(True except the last clause, which is part of his lie and falls with the first layer.)" After the first layer he does not repeat 「冇除過」. Fix tam.private §6's heading to "When asked".

### F14. 莫's slip 「佢行路好急㗎嗰個人」 before the break (leak, small)
**Where.** mok.testimony §5.

**Why it is real.** Said while he still claims to have been in Tsim Sha Tsui visiting a friend, it is a pointer to 祁 coming down the passage fast. It is minor, since he also walked behind 祁 to the pier, but it feeds the guess F2 rewards.

**Least repair.** Keep it only after the first layer (move it under "After the first layer").

---

## 5. Second solution: none

What the player can come to hold rules out each alternative:
- **譚, in his minute at Tsim Sha Tsui.** The coxswain's 23:19, 祁's own sight of him at the 吊板, 區 at 23:20, the 48 m and the chain, 鍾's eyes, and 祁's own posture line.
- **譚 and 莫 at Central.** The posture at 23:25 (莫) is the same as at 23:40.
- **莫 earlier, at Central, before boarding.** 霍 asked for the saloon himself (譚 1) and talked with 祁 for nine minutes (祁's secret).
- **鍾.** The boarding gate was shut until 23:20 (Ex. 5), and from then she was in 區's sight.
- **霍家倫.** Card at 23:27, row 5, and nobody passed 莫.
- **An outsider.** Two fares at Central, no way between the decks, no crewman came up.
- **A fall.** Knuckle marks, and the body was posed.

The only escape is 祁's retreat 2 claim that 霍 was alive and sulking. The bruise against the frame and the folded glasses, put beside 祁's own posture line, close it.

## 6. Contradictions: list of facts told two ways

1. 莫's knowledge of what a card records (F7).
2. 鍾's knowledge of the debt (F8).
3. Exhibit 5's "no crew on the upper deck" against 譚 (F9).
4. The words and count of the 23:19 call (F10).
5. 譚's signed story, fixed text against first account (F12).
6. 譚's setting line, "true" against its own last clause (F13).

Not counted, noted:
- The foreman note "found the third in the saloon with the sailor" (Group A) against ruling 11 and both testimonies ("stood at the door until the foreman came"). Change 「喺個艙入面」 to 「喺個艙門口」 in exhibits.md.
- for-chung's "too much brandy", which she has no source for (chung.private §8.6); for-chung should say "too much to drink".

Everything else checked agrees:
- every time in the timeline against every file;
- Exhibit 4 against kei.private, for-kei and kei.testimony;
- 祁's 01:10 and 01:30 calls;
- the rows and metres;
- the facing of the benches in every mention;
- the fall;
- the Group A and Group B wording, backbone against exhibits.md;
- public.md against the backbone ground rules.

## 7. The repairer's three unrepaired points

1. **Doubting "parted in the concourse" from Group B.** Real, and reachable without ignoring the gating (F5). Repair as F5.
2. **The card's absence on Exhibit 2.** Real but mild. A coin purse and no card means only "he paid coins" until the count. It is honest and cannot be hidden without a false exhibit. Accept as declared.
3. **The case needs 鍾 for the motive.** True. There is no second road in the interviews, and a gathering-stage inference from Exhibit 2 is the only fallback. The risk is a player not re-asking her about 景昇 (F6). Repair as F6. Handling 鍾 badly otherwise costs nothing permanent: a saloon told early counts, and her layers stay open.

## 8. The killer

- **Order.** The retreats come in the order the evidence forces. Retreats 1 and 2 follow 譚 one step behind; the shortcut "told 譚 2 first" is written. Retreat 3 needs 莫 named after retreat 2; a player who never names 莫 never sees retreats 3 to 5. That is no loss, because the gathering beats retreat 2 directly.
- **No confession.** No retreat confesses.
- **His secret is not the crime.** It is the guarantee.
- **Unanswered questions.** None that matter. Small: "four minutes between the passage and the shop?" Give him 「排隊。」 if wanted. And "why talk in a closed room?" before retreat 1: 「霍生唔鍾意喺人前傾錢。」, after retreat 1 only.

## 9. Audits still open in the authors' §8

Real ones are F11 (kei §8.10) and F12 (tam §8.3); the rest are settled by the text as it stands:
- tam §8.8 to §8.12;
- kei §8.4 to §8.9;
- chung §8.2 to §8.6, §8.8 to §8.13;
- mok §8.1 to §8.3, §8.5 to §8.14;
- kalun §8;
- fok §8.

None needs a new fact. Fok §8.5 (how he meant to leave a chained room) can stand: the chain is on hooks outside a sliding door, and a man inside can slide the door and lift it.

---

## 10. Rulings proposed for the lead author

**Backbone**
- 譚: near misses for the detective's own claim at each layer (F1, F2); the engine notes say so.
- Group B: drop the count's pier theory as a prompt for 區's passage note (F5).
- Exhibit 5: 「除上層水手外，無船員上過上層」 (F9).
- Retreat 2: the reason for the posture (F11).
- 鍾 "Once fully open": the 23:19 call quoted whole (F10).
- **Engine (for the owner, not this case alone):** bluffs that name a source open 鍾 2, 莫 2, 祁's retreats and 霍家倫, because the suspect's director cannot see what others said. Either accept and declare this under "Accepted limits", or let the director see the player's conversations with the named source.

**exhibits.md:** F5; F6 (Conan's re-pointer to 鍾 after her second layer); F9; the foreman's 「艙門口」.

**for-tam:** F1, F2 near misses; F4, the line for 莫's account alone.

**for-kei:** F3 near miss; F11 reason.

**for-chung:** F10; "too much to drink".

**for-mok:** none.

**for-kalun, for-fok:** none.

**Perspectives**
- tam.testimony §1 (F12), §3 (F1, F2, F4), §5 (F13).
- tam.private §6 heading (F13), §8.3 settled (F12).
- kei.testimony §3, the secret (F3).
- chung.testimony §3 (F10), §4 (F8).
- mok.testimony §2 and §5 (F7, F14).
- mok.private §2 (F7).
- kei.private §8.10 settled (F11).
