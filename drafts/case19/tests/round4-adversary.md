# Case 19 「有冤报冤」, round 4: the adversary (closing check)

What I read: `round3-adversary.md`, `round3-repairs.md` (with the lead author's correction at its end), the backbone in full (including "Changes after round 3" and "Decided by the owner"), every file in `briefs/`, the six private files and the five testimonies, `stage3e-repair-brief.md`, and `worker/src/prompts.ts` (`unlockRules`, the director's account, the referee). I did not open `round4-blind-solve.md`.

**Verdict: NOT CLEAN. 7 faults: 0 critical, 2 medium, 4 low, 1 nit.** By kind: gate opened by a round 3 change 1; builder trap (the backbone contradicts itself) 1; contradictions 2; staged answers missing from the ruling text 1; recogniser 1; nit 1.
There is no second solution and no dead end. The killer has an answer for every question. Every round 3 change is in every file it touches, with the two exceptions below (fault 2; fault 4). **Pass to the build**, with the corrections at the end. None changes a fact, a clearing, a time or the order of the chain.

---

## Faults, most serious first

### 1. Ma's middle retreat now hands over Ding's password answer, which is "Ding's own words at the well" (gate: MEDIUM)

**Where.** ma.testimony l.157: the middle retreat now says 「暗号是魏掌柜早先交代的：一个问『井水凉不凉？』，一个答『凉到心里。』」 (round 3, so as not to say "the other side answers"). Against it are Ding's gate and its near misses: backbone l.104 and l.338, for-ding l.121–125, ding.testimony l.121–128 and ding.private l.97. None of these mentions the password.

**Why it is real.**
- 「凉到心里」 is Ding's own word at the well, and it is now on the table at about minute three: Exhibits 3 and 4 open Fan's retreat 2, and that opens Ma's middle retreat.
- Ding's gate asks for Ma's naming "carrying something Ma gives only once fully open: Ding's own words at the well". A strict director sees that the password is not among Ma's full-account particulars. A loose one hears "his own words at the well".
- The generic unlock rule 1 in `prompts.ts` makes this worse. A detective who says "you are the ring's west courier; you answered 『凉到心里』 to the 黄 soldier at the well" is stating the substance of the secret specifically. The playbook wins only if it names this case.
- If Ding opens here, he gives 黄字二十三号, 新建范家 and the jade charge by minute five. Lei, Jiang, Fan's retreat 3 and Ma's full account are all skipped.
- This is not the accepted false-attribution limit. That limit rests on "a bluffer has already reasoned out the count", and here the content comes free from a retreat.

**Smallest fix.** Name the password as a near miss in Ding's playbook: Corrections 1 to 3. Keep Ma's wording, which is right for his secret.

### 2. The backbone still says Ma's 黄/王 line is cut, and his section lacks it (builder trap: MEDIUM)

**Where.** backbone l.361 ("黄 and 洪 in speech") still says: "Ma's line that 黄 and 王 sound alike in Nanchang is cut (lead author, round 3) … which nobody voices." Ma's section (l.144, "After it, freely") does not carry the line. The backbone contradicts itself, because l.407 ("Decided by the owner") and the round 3 changes table, row 4, say the line is restored. The backbone also says of itself that "where a later file disagrees with this one, this one wins".

**Check of the restoration.** It is word for word in three places, each after Ma has told everything:
- for-ma l.83: 「他说『黄』还是『王』，我们南昌人嘴里一个样。可他说的是东边。」
- ma.private l.97: the same words.
- ma.testimony l.252–254: the same words, opening with 「就这几个字。」 and answering "exactly?".

The only drift is "freely" in for-ma against an answer to a question in the testimony. The testimony wins, and that is harmless.

**Can it still send a player to the west 王 row?** No, not where it stands. It is said only once Ma is fully open. By then the player holds the dead man in 洪23, Fan's own 黄23 and Jiang's count, and the line closes on 「可他说的是东边」. At worst it costs one sentence of curiosity.

**Fix.** Corrections 4 and 5.

### 3. Ding says 「东边我从来没去过」 after retreat 3 has put him on the east side (contradiction: low)

- **Where.** ding.testimony l.211 (after the secret is out): 「…东边我从来没去过。」 This is the same stage as retreat 3 (l.136, 「在东边转来转去找井」). backbone l.105 and for-ding l.131 also say "Freely: … that he has never been east". ding.private l.101 has it right: "I've never been east before".
- **Why.** Both lines are post-secret and come in the same conversation. The player catches a contradiction that the file does not intend, and the generic rule 3 ("caught in a concrete contradiction and presses on it") then works against the staged answers.
- **Fix.** Corrections 6 and 7. The pre-break line ding.t l.41 can stay: there it is his cover.

### 4. 魏掌柜 "not volunteered", against two retreats that volunteer him (contradiction: low)

- **Where.**
  - for-ma l.33: "Once open he names 魏掌柜 if asked who runs the ring; he does not volunteer it." Against it, the middle retreat's fixed line (backbone l.180; ma.t l.157; for-ma l.73) names Wei twice, unasked.
  - for-fan l.31: the same sentence. Against it, retreat 3, item 2 (for-fan l.89; fan.t l.202) names Wei unasked.
- **Why.** A builder writing the playbook gets two orders that cannot both be obeyed. The fixed lines must win.
- **Fix.** Corrections 8 and 9.

### 5. What Ding must never say, even once his secret is out, is not in the backbone's staged list (staged answers: low)

- **Where.** backbone l.106–109 lists three staged answers. for-ding l.82–84 ("What he must never say") adds:
  - the count in any form;
  - the pail left at the 洪 mouth;
  - the sleeping soldier and the two lights;
  - that he scrubbed his knees.

  for-ding l.133–138 repeats only the backbone's three.
- **Why.** Once his secret is out, the director "answers truthfully from the ground truth, including what they saw and when". The killer clause covers facts that "directly prove" the killing. Washing his knees at his mouth at about 02:00, or knowing the Classic's line, are not obviously that, and the ground truth holds both.
- **Fix.** Correction 10: one bullet in each file.

### 6. 范睿 heard as 犯罪 (recogniser: low)

- In a murder interrogation, fàn ruì is easily transcribed as 犯罪 (fàn zuì). The table (backbone l.382) has only 饭瑞 and 范瑞.
- **Fix.** Correction 11.

### 7. Nit

- ding.private l.49: "through the whole of 五更". This is narrative, not speech, and the brief wins. No change needed.

---

## 1. Round 3 changes, checked in every file

| R3 change | State |
|---|---|
| Secret fields (bb l.346–356) | Stated for all five. Mirrored in for-lei l.25, for-jiang l.25, for-fan l.23, for-ma l.28 and for-ding l.118. The wording agrees everywhere. |
| Ma's middle retreat: password as Wei's, 「谁送来的，我不说」, 「他说什么，我不说。别问我。」 | Present in bb l.142 (shorter, no contradiction), for-ma l.73, ma.t l.157–186 and ma.p l.91. See fault 1. |
| Fan: first layer becomes retreat 3; the courier lie stops at the secret | bb l.129–133 and l.335–337; for-fan l.79–98; fan.t l.193–215 and l.242 ("until the second layer"); fan.p l.94–96. The gate is word for word in all four. |
| Fan's dawn reasoning is a belief | bb l.123 and l.356; for-fan l.44 and l.47–49; fan.p §3. His events end with 「二十三」 and Ding's face. (Builder: keep for-fan l.49's reasoning out of the playbook. The playbook carries only 「……学生不敢想」 and "never counts".) |
| Exhibit 4: fit | ex l.89–93 = bb l.242, with period slip and modern reading; bb l.33 and l.362 follow. "Rain-spots" as proof is gone. |
| Exhibit 8: dawn water | ex l.110 = bb l.247. for-ma l.50, ma.t l.257, ma.p l.97, for-ding l.69–70 and ding.p l.53 agree. The note explaining it is in the backbone only. |
| Ding's retreat 2 with 「就是跟我一起打水那个」 | Word for word in bb l.112 (traditional), for-ding l.108, ding.t l.113 and ding.p l.105. bb l.102 and l.361 describe it. It agrees with his pre-break l.47 (「黄字号的号军，黄颜色的黄，也在打水」), and it admits nothing of the courier. |
| Fan's visit from Ma after the sealing; 「押在哪儿？离学生远不远？」; 恒裕当铺; no 您; 雇替 line; 五更一点 | All in place (grep: no 恒裕当当, 您, 咱, 啥, 他也押着). |
| Glosses of 黄 and 洪 | Each suspect glosses both rows at first naming (Ma l.7; Lei l.5 and l.24; Jiang l.7 and l.72; Ding l.7 and l.47; Fan l.7 and l.119). The partner glosses too (ex l.124). |
| Clock | Every bracketed time in briefs and private files matches the timeline: 01:24 out, 01:27–01:32 count, 01:32–01:48 killing and hang, 01:48 stroke, 01:49 out, 01:50–01:51 Fan, 01:52 patrol leaves, 01:53 Ding and Lei woken, 01:55 Fan, 01:57 lantern, 02:00 back, 02:10 return. No time differs. |
| Script | No traditional character in any 「」 speech in briefs or perspectives (checked by script). Period texts and the clerk's slip are traditional, with a simplified reading. Exhibits 5 to 7 are simplified. |
| exhibits.md, public.md | Hold only what the player, or every model, gets. The partner's glossing rule is an instruction to the partner, which belongs there. |
| Testimonies | Speech, triggers and glosses only. |

## 2. The secrets as now stated

| Suspect | Safe to show the player? | Anything that trips the referee before the gate? | Answers that must stand after the secret is out |
|---|---|---|---|
| 雷有福 | Yes | No. 「自己喝，不卖」 and 「就闭了一下眼」 are outside the field; 「灭了我才敢……」 and 「我还以为是……夜里那个……」 break off. | None needed. |
| 蒋惟谦 | Yes | No. His three slips break off. | He gives the order of the rows only if asked; he never reasons about the count. |
| 范睿 | Yes | No. Retreats 2 and 3 (「是买的」, the seat, Wei, Ma at the curtain on the 8th) are outside the field, and the referee judges only the latest exchange. | 「……学生不敢想」; 「他不识字」 and the one line only when asked; never counts, never names the fourth row, never says 「他是来找我的」. His dawn reasoning must stay out of his events and playbook (bb l.356). Retreat 3's gate is unchanged, and his courier lie stops at the secret in all four files. |
| 马老三 | Yes | No. The middle retreat gives the ring, the password and the packet, never who brought it. 「一个西边的号军，也打水」 and the pail slip tie nobody to the packet. | 「哪号都有个二十三」; 「往下我可数不来」; the knees only when asked; he does not reason it out. |
| 丁顺 | Yes | No. Retreat 2 and the holding line deny the courier; 「营里派我来的」 denies the substitute. | 「新建姓范的多了。我没往少爷身上想。」; retreats 3 to 6 word for word; 「我不识字。号怎么排，我不知道。」 and the silent 「……我不识字」 to 天地玄黄; never the count, the 洪 alley, the pail left there, the sleeper, the lights, or scrubbing his knees (fault 5); never confesses. |

## 3. A second solution, and ways round the chain

- **Ma as the killer, with Ding first at the well.** On paper the order of arrival is open, and the 竹 mouth is nearer the well. But the drummer saw one soldier continuously from 四更二点 and no second until after 四更三点. So the first soldier was never at the well with a packet before the killing.
  - Fan's own 「怎么这么晚？……丁顺？」 and Ding's 「雨大，走岔了」 put the lateness on Ding.
  - Ma has no motive, and as the 黄 soldier he cannot miscount.
  - Lei's man went north, out of 洪, with a pail at 四更三点, while the drummer had a soldier at the well.
- **Qin as the killer.** Qin is a reader with no motive. He would have to pass Ding's stool out of 竹 and get the packet back to Ding on the east side after 01:49.
- **A corner planted later.** Lei sat awake at the 洪 mouth from 01:53 to dawn; Fan was held at the office; the fist was opened at dawn.
- **An outsider, an accident or a suicide.** Defeated as before.
- **Ways round the chain.**
  - "Who" at minute three is accepted.
  - Fault 1 is the one new way round.
  - Exhibit 4's sentence points at the packet, and so at Fan (cleared on paper by He Qing), Ma and Ding alike: at no one man alone. It opens nothing that Exhibits 1 and 3 did not.
  - Ding's new retreat-2 words name only Ma, whom the scrap and He Qing already clear.

## 4. By ear

- **Rows in lines that matter.**
  - Glossed: Fan's seat (glossed again), Jiang's row order, Lei's 黄.
  - Settled by context: Ma's 「老雷的洪字号」, Ding's retreat 2 (now disambiguated), Fan's 「洪字号死了人」, the patrol's 「黄字号的／竹字号的，打水」.
  - The address 「东边，黄字二十三号，新建范家的」, said by Ma and Ding, is unglossed, but the speaker has glossed 黄 earlier and the family settles it.
- **Remaining risk: the player's own 黄字二十三号 heard as 洪字二十三号** when he puts Fan's retreat 3 to Ma. That is the dead man's cell, so the gate content is garbled. The recogniser rule (take the context; otherwise ask 「黄颜色的黄，还是洪水的洪？」) covers it. Builders should test exactly this sentence.
- **Pairs.**
  - 范睿 and 犯罪: fault 6.
  - 黄 and 王: Ma's line is deliberate (owner's decision).
  - 宇 and 雨; 皇: harmless.
  - 一个多点 may be heard as "more than an hour". That does no harm.

---

## Rulings proposed

- **Backbone:** Corrections 1, 4, 5, 7, 10 and 11.
- **for-ding and ding.testimony:** Corrections 2, 3, 6, 7 and 10.
- **for-ma:** Correction 8. **for-fan:** Correction 9.
- **Nothing else changes.** Ma's middle retreat keeps its password; the Gan line stays where it is.
- **Pass to the build** once these are applied; no further round is needed.

## Corrections, exactly

1. **backbone l.104** (Ding, "What breaks it").
   - After `The report alone: 「打水。」`
   - Insert: ` The password, 「井水涼不涼？」「涼到心裡。」 (Ma's middle retreat gives both halves; it is not one of his full-account particulars), with or without a claim that Ma names him: 「他說什麼是他的事。我是來打水的。」`
   - **And backbone l.338**, after `Holding line: 「他說什麼是他的事。我是來打水的。」`, add: ` The password from Ma's middle retreat does not count as Ma's particulars.`
2. **for-ding l.125.** After the bullet ending `「他说什么是他的事。我是来打水的。」`, add a bullet: `- The password, 「井水凉不凉？」「凉到心里。」, from 马老三's middle retreat, with or without "马老三 names you": 「他说什么是他的事。我是来打水的。」 Ma gives it before he is fully open; it is not one of his particulars.`
3. **ding.testimony l.125.** After the bullet `- A bare claim that "Ma has told us everything", …`, add: `- The password put to him (「井水凉不凉？」「凉到心里。」, from 马老三's middle retreat), with or without "Ma names you": 「他说什么是他的事。我是来打水的。」`
4. **backbone l.144** (Ma).
   - After `After it, freely: 「我們這兒沒天字號——天字第一號，說說罷了。」`
   - Insert: ` And, by the owner's decision, said only here: 「他說『黃』還是『王』，我們南昌人嘴裡一個樣。可他說的是東邊。」`
5. **backbone l.361.**
   - Old: `Ma's line that 黄 and 王 sound alike in Nanchang is cut (lead author, round 3): it sent players to a west row for nothing. The Gan likeness stays only in Ding's own reasoning (ground rules, "Language"; Ding, 四更一點), which nobody voices.`
   - New: `Ma's line that 黄 and 王 sound alike in Nanchang (the owner's decision; see "Decided by the owner") is said only once he has told everything, and ends 「可他说的是东边」. Nobody else voices the likeness, which otherwise lives only in Ding's own reasoning (ground rules, "Language"; Ding, 四更一點).`
6. **ding.testimony l.211.**
   - Old: `在自己这边打水。东边我从来没去过。」`
   - New: `在自己这边打水。东边我以前从来没去过。」`
7. **backbone l.105 and for-ding l.131.**
   - Old: `that he has never been east`
   - New: `that he had never been east before that night`
8. **for-ma l.33.**
   - Old: `Once open he names 魏掌柜 if asked who runs the ring; he does not volunteer it.`
   - New: `Before his middle retreat he denies knowing any 魏掌柜 (「外头的人，我一个看号的上哪儿认识去。」); his middle retreat names him.`
9. **for-fan l.31.**
   - Old: `Once open he names 魏掌柜 if asked who sold it; he does not volunteer it.`
   - New: `He names 魏掌柜 in his retreat 3 (first layer), not before.`
10. **Ding's lines after the secret.**
    - **backbone, after l.109**, add a bullet: `  - What he never says, even with his secret out: the count in any form, the 洪 alley, the pail left at its mouth, the soldier asleep there, the two lights, and that he scrubbed his knees at his mouth (Ma's kneecaps draw only 「下雨天，到處是泥。」).`
    - **for-ding, after l.138**, add: `- Everything under "What he must never say" stands after the secret too: the count, the 洪 alley and the pail left there, the sleeper, the lights, and the scrubbing of his knees.`
11. **backbone l.382.**
    - Old: `| 范睿 | 饭瑞, 范瑞 | |`
    - New: `| 范睿 | 饭瑞, 范瑞, 犯罪 | Take 犯罪 as 范睿 when a person is meant. |`
