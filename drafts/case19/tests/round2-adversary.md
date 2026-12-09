# Case 19 「有冤报冤」, round 2: the adversary

What I read: `backbone.md` (including "Decided by the owner", the rulings and "Changes after round 1"), every file in `briefs/`, all six private files and five testimonies, `tests/round1-adversary.md`, `round1-blind-solve.md`, `round1-repairs.md` and `stage3e-repair-brief.md`. I did not read `round2-blind-solve.md`.

**Verdict: NOT CLEAN. 13 faults: 1 critical, 1 high, 4 medium, 7 low.**
By kind: shortcuts and leaks 5; contradictions 4; persons acting without reason 1; speech and format 3. Second solutions 0. Dead ends 0. The killer: no open question.

There is still no second solution, and the final proof against Ding stands without a confession. The repair closed the round 1 breach through Ma. It opened the same breach one door over, through Fan. Fan's break condition names no source. A player who knows 天地玄黄 can put the breaking fact from the register, Guo's statement and the patrol report at minute one, and then open Ma fully and then Ding. Lei and Jiang are never needed (fault 1). Separately, Ding can be shown to have carried the packet into 洪23 before any secret opens (fault 2). That is fair only if fault 1 is fixed, and only once two early slips are cut.

---

## Faults, most serious first

### 1. Fan opens at minute one: his break condition names no source (shortcut: CRITICAL)

**Where.**
- backbone l.159: "Any wording that joins the count, **the fourth row or 天地玄黃**, and Fan's own row will do."
- for-fan l.71: "Any wording that joins the killer's count, his mistaking the row for 黄, and Fan's own row will do; the detective may give his own reasons."
- fan.testimony l.185 and fan.private l.90 say the same.
- None of the four names where the count must come from.
- backbone l.312 ("Fan opens only on the count (so Lei and Jiang first)") and l.308 rest on a gate that is not there.

**Why it is real.**
1. Every piece of the breaking fact is in hand at the start:
   - the cell number 二十三 is the dead man's own cell (Exhibit 1);
   - "he counted" is the round 1 blind solver's own inference from Guo's 「一路摸着号帘，嘴里念念有词」 (Exhibit 5);
   - the mistaken row comes from the register: 天、地、玄 are skipped, so the fourth east row is 洪 (Exhibit 2). The partner hands 「天地玄黄」 over on request, and Ma confirms 「老雷的洪字号是打龙门数第四个口子」 "at any stage";
   - Fan's tie to 黄 comes from Exhibit 3 with Exhibit 6.
2. So at minute one a player can say to Fan: "The killer counted 天地玄黄 to the fourth row and went to twenty-three. He thought it was 黄. You are of 黄. He came for you."
3. That is an honest theory, not a bluff. for-fan tells Fan's model to accept the detective's own reasons.
4. Fan's full account then opens Ma fully, and Ma's full account opens Ding.
5. This is round 1 fault 1 in a new place.
6. Fault 4 of round 1 (the register shows the trick) was declined on the ground that "without a count it proves nothing". That holds only if a count is required for something. At present nothing requires one.
7. The repair brief, rule 4: "Each break condition names the source the player must hold."

**Smallest fix (backbone Fan "What breaks it" and "What the engine needs"; for-fan; fan.testimony §3; fan.private §7; one wording everywhere).**
- Fan opens on **蒋惟谦's account once open**: a whisper counted 二十一, 二十二, 二十三 along the curtains and stopped at Lu's. Put together with the mistaken row and Fan's own tie to 黄 (Exhibit 3 or 6).
- Near misses, each answered 「二十三……」, a pause, 「那是洪字号，跟我有什么关系？」:
  - the detective's own theory of a count;
  - Guo's murmuring;
  - 天地玄黄 or "the fourth row" without Jiang's numbers.
- Strike "the fourth row or 天地玄黃" from backbone l.159.

### 2. Ding is shown to have carried the packet into 洪23 before any secret opens (shortcut: HIGH). Ruling asked in task 5b

**Where.**
- for-ma l.70 and ma.testimony l.157 (the middle retreat makes Ma the receiver);
- fan.testimony l.161 (Fan's retreat 2: 「一个号军拿来，我们号的号军接了」);
- Exhibits 1, 3, 4, 6 and 7, and the partner's "Lu's own papers are in whole oiled paper".

Two pre-break slips do the same with no retreat at all:
- **Ma:** 「他后来的。」 (ma.testimony l.295; for-ma l.64 "he came after Ma").
- **Ding:** 「四更三点敲过了。」 (ding.testimony l.25), which he gives when simply asked when he reached the well.

**Why it is real.**
- **The scrap.** It matches the wrap, so the packet was in 洪23 while Lu lived, after 四更二点 (Guo).
- **Fan** was in his row until after 四更三点 (He Qing). The soldier first at the well stood there throughout (the drummer, 「我每回往下看，他都在」).
- **The middle retreat** makes Ma the receiver, so the bringer is the other soldier at the well: 竹字号丁顺 (Exhibit 3). He carried it from 洪23 to the well.
- That is a proof of presence, not "suspicion of Ding as a carrier" (backbone l.306). round1-repairs §3 says "Ding no more than Ma". That is true of the bare exhibits only.
- **On paper alone the order of arrival is open.** 竹 is nearer the tower than 黄. The drummer's 秀才 follows the second soldier, which reads naturally as Fan behind his own row's man. So the late soldier could be Ma, whose mouth is nine metres from 洪.
- Each slip fixes the order at a first interview. Ding has no reason to give his arrival time: he does not know what the drummer saw. A cold, careful man says he did not notice (a person acting without reason).

**Ruling (5b).**
- **The middle-retreat route is earned.** It takes two exhibits, the scrap match and an elimination. For a Hard case it is fair, and it does not empty the turn: the gathering still needs *how* (Jiang's count) and *why* (Fan). But that holds only once fault 1 is fixed. Until then the early "who" leads straight to an early Fan.
- **The two slips are not earned.** Cut them.
- **The backbone should say honestly what the middle retreat gives.**

**Smallest fix.**
- **ma.testimony l.295; for-ma l.64.** Cut 「他后来的」 and keep 「西边的人提着桶跑这么老远打水，也是怪。」
- **ding.testimony l.25; ding.private §6; for-ding l.103.** To "when did you reach the well": 「没留意。打了水，巡绰老爷就上来了。」 The 「下着大雨，我没数步子」 line moves to when the gap is put to him, after Ma's middle retreat.
- **backbone l.306; round1-repairs §3.** "Ma's middle retreat with the scrap shows the other soldier at the well, Ding, carried the packet into 洪23. That is who, not how or why."

### 3. Three of the five are cleared on paper; the opening false trails die before the first interview (shortcut: MEDIUM)

**Where.**
- Exhibit 3: 「衣履俱乾」 clears Lei.
- Exhibit 5: 「从巷口进来……四更一点往后，没有人从里头往外走过我帘前」 clears Jiang.
- Exhibit 6 clears Fan.
- The backbone sets the start at "which of Lu's enemies?" (l.50, chain step 1).

**Why it is real.**
- The repair brief: "At most one or two of the five may be cleared on paper from the start."
- The round 1 blind solver had Jiang and Lei at 5% between them by the end of Step A. The repair table does not take this up, so it is a round 1 observation left open.

**Fix (owner's call).**
- Drop 「衣履俱乾」 from Exhibit 3 (backbone l.266; exhibits l.83 and its reading; Exhibit 8's "(Dry at the patrol: Exhibit 3)"; elimination l.294).
- Lei is then cleared by what is earned:
  - Jiang: 「不像……雷大哥嗓子粗」, and one man came from the mouth;
  - the scrap and custody: Lei never held the packet;
  - the count: the 洪 soldier does not miscount his own row.
- Lei's open account still gives the man going out north. Nothing in the chain uses Lei's dryness except the elimination line.

### 4. The drummer's "east eaves", held for the partner, is unsafe and serves no proof (shortcut: MEDIUM). Ruling asked in task 5a

**Where.**
- exhibits l.134 (the condition "only once 马老三 has told everything");
- backbone l.30, l.191, l.270, l.277, l.313;
- for-ding l.92 and l.103; ding.testimony l.35; ding.private l.83.

**If the partner gives it at the first question.**
- It does not open any secret: Ding's 「下雨天，哪边有屋檐走哪边」 holds against it alone.
- It gives no alley, no count, no address and no motive.
- But once the order of arrival is fixed (fault 2), "a west soldier came up the east side after 四更三点" marks Ding as the man who was on the east side at the killing. That is round 1's B6, a near paper naming.
- In practice the case does not fall. It loses its "who" early again.

**Ruling.**
- Ma's full account already carries the east eaves. Nothing in the proof needs the drummer to confirm it: Ding's 「打水」 falls to Ma's word with the register's wells.
- So it should live **behind Ma's full opening only**. Cut the drummer's answer from the partner's list.
- Give the partner, unconditionally: 「他打哪边上来的，我没留意，我看的是井边。」
- Delete "or the drummer's answer" from for-ding, ding.testimony and ding.private.
- Delete the corresponding clauses in the backbone.

### 5. Ma's full gate and Ding's gate can be passed on guessed content (shortcut: MEDIUM)

**Where.**
- for-ma l.72 (opens fully on "范睿 has told it, his seat 黄字二十三号, that Ma took the packet from the courier, and that the courier was 丁顺");
- for-ding l.118.

**Why it is real.** Every item of that content can be had without Fan opening:
- 黄23 follows from the count;
- Ma as receiver comes from his middle retreat;
- 丁顺 as courier comes by the elimination in fault 2.

A player who says "Fan has told us: 黄字二十三号, you took it from 丁顺" is asserting nothing false. In the same way, "Ma names you as the courier" is guessable.

**Fix (backbone "What the engine needs"; for-ma; for-ding).** The gate is checked against whether Fan (for Ma) or Ma (for Ding) has **actually opened in this play**, not against the words the player uses. Correct content from an unopened source gets the bare-claim line already written:
- Ma: 「他说啥是他的事。我去打水。」
- Ding: 「他说什么是他的事。我是来打水的。」

### 6. Fan's seat can be had from the roll called down the alley, or from his neighbours (contradiction; round 1 fault 3 only partly closed: MEDIUM)

**Where.**
- for-lu l.17: "He has their names from the roll called down the alley on the 8th."
- lu.private l.20 says the same, though l.18 has the roll at the gate.
- The backbone timeline puts the roll-call at the gate.
- backbone l.63: "nobody can learn a man's seat today except from the man himself or from his row's soldier."

**Why it is real.**
- If a roll was called down each alley, every candidate of 黄 heard 「范睿，二十三号」.
- He Qing sits at 黄字一号 and has already been questioned.
- A voice player will say "ask He Qing, or the man in 黄字二十二号, who his neighbour is", and the partner holds no answer.

**Fix.**
- for-lu and lu.private: Lu has his neighbours' names "from talk over the partitions and at the water round", not from a roll.
- Add to the partner's held facts (exhibits; backbone l.277): "Candidates may not be questioned or disturbed at their writing, by the 监临's order. He Qing saw the gentleman who went out only from behind, in the dark, and does not know who sits at twenty-three."

### 7. 「大半个点」 for a gap of more than a point (contradiction: low)

**Where.**
- backbone l.140: 「一百多步走了大半個點」;
- for-ding l.103 ("most of a point");
- ding.testimony l.27; ding.private l.81.

**Why it is real.** He left after 四更二点 (~01:24) and came to the well after 四更三点 (~01:53): about 29 minutes. That is more than a point, as ma.testimony l.40 says of Ma. A director reading 大半个点 can build a false timeline.

**Fix.** 「一个多点」 everywhere, asked only once Ma's middle retreat has fixed the order (fault 2).

### 8. Ma's middle retreat withholds "his pail", which Ma volunteered before (person without reason: low). Ruling asked in task 5e

**Where.**
- Before any opening, Ma says the 竹 soldier came with a pail (ma.testimony l.295).
- In the middle retreat he refuses to say whether "the man who brought it" had one (ma.testimony l.176–177; for-ma l.70; backbone l.168; ma.private l.89).

**Ruling (5e).**
- The pre-break pail is harmless. Ding's own first account says 「我提桶出来」, and Exhibits 3 and 7 have both soldiers drawing water.
- The refusal is what is wrong. It is incoherent, and it confirms that the courier was the 竹 soldier.

**Fix.** Drop "his pail" from the middle-retreat keep-back list in all four places. To "did he have a pail?": 「打水的，谁不提个桶。别的我不说。」

### 9. Speech (low)

- **掮客** (ma.testimony l.181; ding.testimony l.165). It is a late-Qing treaty-port word, unlikely from a Jiangxi soldier or hired man in 1843. Use 「跑合的」 or 「中人」.
- **「那天夜里」 for last night.** It appears in Ma's full opening (ma.testimony l.189) and Lei's break (lei.testimony l.143). Round 1 fixed one instance to 「昨儿夜里」. Make these 「昨儿夜里」 too.
- **Fan: 「那是你们考官的事」** (fan.testimony l.169), said to the 监试, who is an official of the outer curtain and not an examiner. A 监生 would not slip so. Use 「那是大人们的事」.
- **Northern colour** in Ma and Lei: 昨儿, 自个儿, 啥, 一宿, 瞅, 黑咕隆咚. It is tolerable as a soldier's colloquial Mandarin, and the backbone's spoken forms (今儿上午) use it too. Do not stack it.
- **Register.** No line is too literary for Ding, Lei or Ma. Fan and Jiang keep 学生/大人, and Fan is plain by design ("schooled, no scholar").
- **Script.**
  - All speech in the five testimonies and the briefs is simplified. Exhibits 1 to 3 and the theme are traditional, with a simplified modern reading. Exhibits 5 to 7 are simplified.
  - I found no mixing against the rule.
  - The backbone's traditional text is by its own rule.

### 10. Nested 「」 inside 「」 in Lei's testimony (format: low)

lei.testimony l.5, 28, 84, 120, 143 and 199 quote 「吊死鬼！」, the fixed line, 「有冤报冤」 and 「没睡」 with 「」 inside 「」. Every other file uses 『』 inside. A builder that parses lines by brackets will cut those answers short. Change the inner pairs to 『』.

### 11. Authoring glosses left in the testimonies (leak to the voice model: low)

Section 5 of every testimony glosses the slips with authoring notes: "True; … a careful listener asks/wonders/connects…". Examples:
- ding l.243–246;
- fan l.321, which also points out that "the soldiers off their posts were 马老三 and 丁顺";
- jiang l.222 and l.224;
- lei l.220–221; ma l.294–296.

The repair brief says testimonies are speech only. Move the glosses to the private files, or cut them to the trigger and the line.

### 12. Stale historical tables in the backbone now contradict the text (contradiction: low)

- "Repairs made from the stage-1 reviews", row "The matching 23 (2-C)": "Fan's seat withheld everywhere until Ma opens". Fan now opens before Ma.
- Row "Light dilemma": "mouth lamps out". They burned low.
- "Changes after the first backbone review": "The address first comes from Ma, after custody has named Ding, so the trick ends the chain", and "At dawn three men are equally muddy".

**Fix.** Mark each of these rows "superseded", as rulings 1 and 14 already are.

### 13. When the boards creaked (contradiction: low)

- Backbone proof 1 (l.28) and Ding's retreat 5 (l.143, for-ding l.111) say "the boards creaked as 四更三點 struck (Jiang)".
- Jiang himself (jiang.testimony l.131; jiang.private l.38–39) has the creak and the grunt first, and then 三点 struck.

**Fix.** Say "the boards creaked, and then 四更三点 struck" in the backbone and for-ding.

---

## 1. The round 1 faults marked fixed

| Round 1 | State now | Out of step |
|---|---|---|
| A1 Ma opens at minute one | Fixed for Ma in every file. **Reopened in a new form through Fan** (fault 1). | backbone l.159; for-fan l.71; fan.t l.185; fan.p l.90 |
| A2 Fan's motive, number and 「他不识字」 before his break | Fixed in for-fan, fan.t and fan.p. The 「二十三……」 slip is conditioned on the count everywhere. | none |
| A3 Seat from the roll, a search or the empty cell | Roll and search fixed (public, Exhibit 1, partner). **Neighbours and the in-alley roll left open** (fault 6). | for-lu l.17; lu.p l.20 |
| A4 Register shows the trick | Declined by the owner. Safe only once fault 1 is fixed. | none |
| A5 Holding line | Fixed in all four. | none |
| A6 「天字第一号嘛」 | Fixed in all four. | none |
| A7 / B10 Pail | Fixed. Its consequence, Ma's middle-retreat refusal, is fault 8. | ma.t l.177 |
| A8 Lei's man out of the alley | Fixed in all four. | none |
| A9 / B8 Patrol forms up | Fixed: public, backbone, for-ding, for-fan and Exhibit 6. Timeline checked (below). | none |
| A10 Exhibit 7 | Fixed. | none |
| A11 Rain | Fixed: lu, ding, lei, jiang. | none |
| A12 Ma's name | Fixed. | none |
| A13 Ma and Fan passed 洪 | Fixed. | none |
| A14 / B1 How Ding knew | Fixed by the family in the address. | none |
| A15 卯正 | Fixed (lei.t l.28 voices it). | none |
| A16 Exhibit 5 | Fixed. | none |
| A17 Speech | Fixed except two new 「那天夜里」 (fault 9). | ma.t l.189; lei.t l.143 |
| B5 Ma's slip gives the knees **and the order of arrival** | Knees fixed. **The order kept** (fault 2). | ma.t l.295; for-ma l.64 |
| B6 East eaves on paper | Off paper. Still with the partner (fault 4). | exhibits l.134 |
| B15 Author notes | "Pending" notes stripped. Section 5 glosses remain (fault 11). | all .t §5 |

## 2. Second solution; the killer from the papers or one secret

- **No second solution.**
  - *Ma as the killer.* On paper he is level with Ding (fault 2), with the 洪 mouth nine metres from his own and mud to the knee. In play he is closed by Ding's own account once open (the east man was waiting under the lamp; the packet in Ding's sash from 四更一点), by the drummer's continuity, and by the count (the 黄 soldier does not go to the fourth mouth).
  - *Guo*, who could step from cell 20, is out by the scrap and custody, and by Lei's man going out north with a pail.
  - *Lei* is out by dryness, *Jiang* by Guo, *Fan* by He Qing.
  - *An outsider, an accident or a suicide* is out by Exhibit 1 and the sealed gate.
- **From the papers alone:** not the killer, once the two slips of fault 2 are cut.
- **With zero secrets:** who, by Ma's middle retreat or Fan's retreat 2 with the scrap (fault 2).
- **With zero secrets, the whole case,** by fault 1 as it stands.

## 3. The order of opening

| Gate | Puts it honestly from the chain? | Way round? |
|---|---|---|
| Lei: patrol report with Guo | Yes, from the exhibits (the way in). | No need. |
| Jiang: Lei's crib and the 四更一点 light | Yes, only from Lei open. Lei's pre-break 「我看着的时候一直亮着」 gives the light without the crib, a near miss as written. | None. |
| **Fan: the count with his row** | Yes, from Jiang. | **Yes, without Jiang** (fault 1). |
| Ma fully: Fan's full account | Yes. | Guessable content (fault 5). |
| Ding: Ma's full naming with the record | Yes. | Guessable content (fault 5). |

- **Is anyone impossible to open?** No.
- **The proof against Ding without a confession stands:**
  - the scrap with custody, from Ding's own words: the packet in his sash from 四更一点 to the well;
  - Guo: Lu snoring at 四更二点, one man in, the same man out;
  - Jiang: the count;
  - Lei: out round the stool, north, with a pail;
  - Ma: the east eaves, the pail, the kneecaps, the words;
  - the register: the fourth east row is 洪;
  - the address, seat and family;
  - Fan: the oath and the 20th.
- No retreat confesses.

## 4. The clock re-checked

Five points to a watch.

| Time | Event |
|---|---|
| ~01:24 | Ma and Ding set off |
| ~01:25 | Ma passes 洪: Lei asleep (asleep since ~01:10) |
| ~01:27 | Ding at the gate end and the 洪 mouth |
| 01:29–01:48 | Count, killing, hang |
| ~01:49 | Out, Lei half woken |
| ~01:50 | Fan out of 黄 (He Qing: 「刚打过没多久」) |
| ~01:51 | Fan at 洪 |
| ~01:52 | Patrol leaves the gate |
| ~01:53 | Ding at the well (drummer: 「打过不多会儿」) |
| ~01:55 | Fan at the well |
| ~01:57 | Patrol at the well |
| ~02:00 | Back at the mouths |
| ~02:10 | Patrol's return, before 四更四点 ~02:12 |

- Everything adds up except 「大半个点」 (fault 7).
- Ma at the well from ~01:26 to ~01:57 is "一个多点", as written.

## 5. Rulings asked for

- **(a) The drummer's east eaves.** Unsafe as a conditioned partner fact. If given at the first question it opens no secret, but it puts "who" back on paper once the order of arrival is known. Cut it; it lives behind Ma's full opening only (fault 4).
- **(b) Ding as courier from the exhibits, Ma's middle retreat and the patrol report.**
  - It is fair for a Hard case, and the turn (how and why) survives, provided fault 1 is fixed.
  - The two pre-break slips that do the same without any retreat must be cut.
  - The backbone must stop calling it "suspicion, not proof" (fault 2).
- **(c) Ding's denial that 「新建范家」 made him think of the young master.** It does not need breaking.
  - The why stands on the family in the address, his six years and the summer's talk (his own pre-break slip 「少爷今年下场，家里说了一夏天」), his going to 黄23 off his errand, the killing without a word, and the stare.
  - The round 1 alternative (deliver to the cell, panic killing) dies on Jiang's choke in Lu's sleep, the victim's own rope, and the ghost-hang.
  - Keep it as an accepted limit.
- **(d) Ding's boyhood water-carrying.** No date strains.
  - Fan, 24, at his primer about 1825–27 puts Ding at about 23–25. Day-labour carries on to about 1837, then six hired years to 1843.
  - 新建 and 南昌 shared the city, as the files have it.
  - A mild strain: a man who heard a boy recite daily might catch more than the first line. It is harmless, since only 天地玄黄 drives the error. No change.
- **(e) Ma's pre-break pail.** Harmless; keep it. Fix instead the middle retreat's refusal of the pail (fault 8).

## 6. Mandarin

See fault 9 (掮客, 「那天夜里」, 考官, northern colour) and fault 10 (nested brackets). No word I checked is wrong for Jiangxi in 1843 apart from 掮客. 讼师, 雇替, 号衣, 当票, 银箱, 盘缠, 货郎, 巡绰老爷 and 提调处 are all right.

---

## Rulings proposed

**Backbone**
1. Fan opens only on Jiang's count, as reported by Jiang once open, with the mistaken row and Fan's tie to 黄. Strike "the fourth row or 天地玄黃" (l.159). Correct l.308 and l.312, and add this to "What the engine needs" (fault 1).
2. Rewrite "Shortcuts checked" l.306: Ma's middle retreat, with the scrap, proves Ding carried the packet into 洪23. That is who, before any secret (fault 2).
3. Gates are checked against actual openings, not content (fault 5).
4. Drop the drummer's east-eaves answer from Old Yan (l.191), Exhibit 7's note (l.270), the partner (l.277), proof 1 (l.30) and the shortcut (l.313) (fault 4).
5. Partner: candidates may not be questioned at their writing; He Qing does not know the seat (fault 6).
6. Owner's call: drop 「衣履俱乾」 from Exhibit 3 (fault 3).
7. 「一个多点」 (l.140); the creak before 三点 (l.28, l.143); mark the stale table rows superseded (faults 7, 12, 13).

**for-fan, fan.testimony, fan.private:** the source-named break condition and near misses (fault 1); 「大人们的事」 (fault 9).

**for-ma, ma.testimony, ma.private:** cut 「他后来的」 (fault 2); no pail refusal in the middle retreat (fault 8); 「昨儿夜里」 and 「跑合的」 (fault 9); the full gate checks Fan's actual opening (fault 5).

**for-ding, ding.testimony, ding.private:**
- arrival time: 「没留意」 (fault 2);
- 「一个多点」, asked only after the middle retreat (fault 7);
- strike "or the drummer's answer" (fault 4);
- 「跑合的」 (fault 9);
- the gate checks Ma's actual opening (fault 5).

**for-lu, lu.private:** names from talk, not a roll down the alley (fault 6).

**lei.testimony:** inner 『』; 「昨儿夜里」 (faults 9, 10).

**exhibits.md:**
- partner list: cut the east eaves, add 「他打哪边上来的，我没留意」;
- add the no-questioning line;
- owner's call on 「衣履俱乾」.

**All testimonies:** move the section 5 glosses to the privates (fault 11).

**round1-repairs.md §3:** "Ding no more than Ma" holds only for the bare exhibits.
