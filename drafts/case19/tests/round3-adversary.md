# Case 19 「有冤报冤」, round 3: the adversary

What I read: `round2-adversary.md`, `round2-blind-solve.md`, `round2-repairs.md`, `round1-repairs.md` (skimmed), the backbone in full (including "Changes after round 2"; "History" only where cited), every file in `briefs/`, the six private files, the five testimonies, `stage3e-repair-brief.md`, and, for the engine, `BUILD.md` ("Who knows what") with `worker/src/prompts.ts` (`unlockRules` and the referee prompt). I did not open `round3-blind-solve.md`.

**Verdict: NOT CLEAN. 9 faults: 1 critical (a build trap; the fix is wording only), 1 medium, 7 low.**
By kind: engine and build 2; proof 1; contradictions 2; speech 2; shortcuts by false attribution 1 (ruled an accepted limit); missing builder fact 1.
There is no second solution and no dead end. The killer has an answer for every question in the file.

Every round 2 fault marked fixed is fixed in every file. The story, the gates and the clock now agree. The one serious thing left concerns the engine, not the story. The referee marks a secret "out" as soon as a suspect admits its substance. From then on the director answers from the ground truth, and is shown the whole `truthPayload` as "what was admitted". Ma's middle retreat admits word for word the secret his files give him. Fan's retreat 2 and first layer admit the first clause of his. Built as written, Ma's middle retreat (two exhibits, minute one) would open everything Ma knows, and the chain would collapse. Settle this by stating each secret field in the backbone (fault 1). With that and the minor corrections below, I would pass the case to the build without another round.

---

## Faults, most serious first

### 1. The secret fields as written make the middle retreats open everything (engine and build: CRITICAL if built from the files as they stand)

**Where.**
- for-ma l.25 ("His secret: He is the smuggling ring's man for his row"). Against it, the middle retreat in ma.testimony l.157 (「我是给人捎东西的，只捎我们黄字号……」), for-ma l.70 and backbone l.142.
- backbone l.130 (Fan, "Secret: he bought his essay; he pawned the jade…; he knew Ding at the well…"). Against it:
  - retreat 2 (backbone l.128; fan.t l.174 「是买的」);
  - the first layer (backbone l.131–132).
- The backbone's "What the engine needs" (l.328–337) says nothing on the `secret` field.

**Why it is real.**
1. `prompts.ts` has the referee set `secret_revealed` once "the suspect … admitted the substance of the secret". Ma's middle retreat admits exactly what his file calls his secret, so the referee flips it.
2. From then on the director is told three things:
   - he "no longer hides the secret";
   - he "now answer[s] truthfully from the ground truth, including what they saw and when";
   - and "What was admitted: [truthPayload]".
   Ma's truthPayload is his full account: 丁顺, the east eaves, 黄字二十三号, the stare and Fan's words.
3. So: He Qing plus the drummer gives the middle retreat. On the very next question Ma tells everything. Ding then opens on Ma's particulars, and Lei, Jiang and Fan's first layer are all skipped.
4. Fan is the same. Retreat 2, which needs only the scrap and is open at minute one, has him say 「是买的」. That is the first clause of his secret as written, and the referee may well flip it. If it does, the "truthful" director names Ding and the jade.
5. Fan's two layers are not something the engine has. It has one flag per suspect. Once Fan's flag is up, nothing holds his courier lie (「西边来的一个号军，黑灯瞎火，学生没看清」).

**Ruling on what the repair agent doubted (Fan's first-layer lie about the courier).**
- *Would an innocent tell it?* Yes. Naming Ding leads at once to "you knew him?", then to the jade. A false charge of theft carries the penalty of the crime alleged (诬告反坐), and there is his father too.
- *Does it stop once his secret is out?* As the files map the layers onto the engine, it does not. The rule is kept only if the first layer is a retreat (the secret still hidden) and the second layer is the secret.
- Ma is built the right way already: his middle retreat is a retreat in his playbook, and his secret is his full account. Only his secret field is worded wrongly.

**Smallest fix.** Wording only, no change to the story. Exact texts are under "Corrections", items 1 to 4.
- Fan's secret becomes his second layer.
- His first layer becomes retreat 3 in his playbook.
- Ma's secret becomes "the courier and what he saw and heard of him".
- Fan's dawn reasoning is a belief, never a `globalTimeline` event. Otherwise, once he is open, the "truthful" director could explain the count.

### 2. Nowhere does anything say that the corner fits the wrap (proof: MEDIUM)

**Where.**
- backbone l.33: "The scrap fits it: the tear, the fold and the rain-spots match *(Exhibits 1, 4)*".
- Exhibit 1 describes the corner: two fingers wide, torn on two sides, a fold on the third. It says nothing of rain-spots.
- Exhibit 4 says only "one corner torn away" (exhibits l.89; backbone l.241).
- No exhibit and no fact held for the partner says the two were put together and fit.

**Why it is real.**
- The scrap carries the second line of proof. It opens Fan's retreat 2 and, through it, Ma's middle retreat.
- At the gathering it is the one physical tie between the packet and 洪23.
- As things stand the player can only assert the fit, and the gathering director has nothing on paper to grant it.
- "Rain-spots" in the backbone is on no exhibit.

**Fix.** Add one sentence to Exhibit 4 in exhibits.md and the backbone, and correct backbone l.33 (Corrections 5 and 6).
- It does not point at one person. It points at the packet: at Fan, who is cleared on paper and is the intended false trail, and at whoever carried it.
- The backbone already allows the match "at any time" (l.289).

### 3. Ma's visit to Fan's curtain is told two ways (contradiction: low)

**Where.**
- fan.private l.23 puts it "some time that day", before the sealing (l.24), and has Fan "asked nothing".
- for-fan l.28 and l.84, fan.testimony l.201 (「初八封了门，他到我帘子跟前……」), ma.testimony l.225 and l.229 and ma.private l.23 all put it after the sealing, and Ma says 「他问东西怎么来，我嘴快，就说了。」

**Why it matters.** "The 8th at the curtain, after the sealing" is the gate content for Ma's full opening. A Fan model built from the private file could say it in a way that does not match. **Fix:** Correction 7.

### 4. Fan's slip 「他也押着？押在哪儿？」 contradicts what he knows (contradiction: low)

- **Where.** fan.testimony l.345.
- **Why.** public.md l.54 tells all five that 丁顺 is held, and fan.private l.64 says so ("He is held among the five, they say"). The slip reads as real ignorance.
- **Fix.** Correction 8.

### 5. 「恒裕当当了」 by ear (speech: low)

- **Where.** fan.testimony l.218; ding.testimony l.223. 当票 also appears in both.
- **Why.** A voice reading 当 as dāng, and the doubled 当当, blur the pawning, which is the motive.
- **Fix.** Correction 9: 恒裕当铺 where 当 doubles, and a row in the builders' table.

### 6. 您 in Ma's mouth (speech: low)

- **Where.** ma.testimony l.89 and l.293.
- **Why.** In 1843 您 belongs to Beijing speech. The round 2 repair removed the northern forms; these two remain.
- **Fix.** Correction 10.

### 7. The backbone gives Ding's fixed retreat lines only in English (builder: low)

- **Where.** backbone l.112–115.
- **Why.** for-ding and ding.testimony carry the Chinese, but the backbone is the ruling text and its "Fixed lines" section lacks them.
- **Fix.** Correction 11.

### 8. "He cannot read", before his break, is in Ding's testimony only (missing builder fact: low)

- **Where.** ding.testimony l.41 (「我不识字，号牌上写什么我看不懂。东边我从来没去过。」) and l.100–101 (「不识。」) give it at the first interview. The backbone (l.105) and for-ding put "that he cannot read" only after the secret is out.
- **Why.** The line is one of the player's pieces for the central idea (§3). It should be in the ruling text.
- **Fix.** Correction 12.

### 9. Fan's first-layer gate and Ding's gate can be passed by false attribution (shortcut: low; ruled an accepted limit)

**Where.**
- Fan's gate: Jiang's 「二十一」「二十二」 at his curtain, 「二十三」, stop.
- Ding's gate: Ma's 「雨大，走岔了」 or the east eaves.

**Why it is real.**
- Both contents are what a sharp player predicts. Guo's murmuring plus cells 21, 22 and 23 (Exhibits 1 and 5) give Jiang's count. "Lost in the rain" is the obvious excuse of a late man.
- A player who invents a witness ("the man next door heard…", "Ma says you told him…") can open Fan before Lei and Jiang, or open Ding as soon as "who" is had.

**Ruling.**
- Honest play cannot do it. Each route needs a statement falsely put in a named witness's mouth.
- A player bold enough to bluff it has already reasoned out the count, so the central idea stays his.
- The engine cannot check sources. No change; keep it in "Accepted limits".

---

## 1. Round 2 faults marked fixed: checked in every file

| R2 | State | Out of step |
|---|---|---|
| 1 Fan at minute one | Fixed. The source-named gate and its near misses are word for word in backbone l.131 and l.332, for-fan l.75–78, fan.t l.140–191 and fan.p l.90–92. The holding line agrees everywhere. | none in the story. The engine mapping is fault 1. |
| 2 Two slips; who before how | 「他后来的」 is gone everywhere (grep). Ding: 「没留意。打了水，巡绰老爷就上来了。」 in backbone l.102, for-ding l.103, ding.t l.25 and ding.p l.81. 「下着大雨，我没数步子」 is gated in all four. The backbone's "Shortcuts" (l.284) and "Accepted limits" (l.309) are honest. | none |
| 3 Cleared on paper | 「衣履俱乾」 is gone from Exhibit 3. Exhibit 8 has no cross-reference. Only Fan is cleared on paper (see §5). | none |
| 4 East eaves held for the partner | Cut. The partner holds only "did not mark it" (exhibits l.130; backbone l.165, l.244 and l.251). No "or the drummer's answer" anywhere (grep). | none |
| 5 Guessable gates | Named content (for Ma, the 8th at the curtain). Residual bluffing: fault 9. | none |
| 6 Seat from the roll or the neighbours | for-lu l.17 and lu.p l.20 now say "from talk". Exhibit 6 ends 「不知道他是哪一号的」. The partner holds the no-entry rule. | none |
| 7 「大半个点」 | 「一个多点」 everywhere; no 大半 left in speech. | none |
| 8 Pail refusal | 「打水的，谁不提个桶。别的我不说。」 in all four. | none (ma.p audit 4 is historical) |
| 9 Speech | 跑合的; 「那是大人们的事」; no 那天夜里, 昨儿, 啥, 咱, 掮客, 自个儿, 瞅, 一宿, 八成, 扛活 or 黑咕隆咚 in any speech (grep). | 您 ×2: fault 6 |
| 10 Nested 「」 | Lei uses 『』. | none |
| 11 Section 5 glosses | Each is cut to the trigger, the line and its gloss. Section 3 keeps director-facing trigger notes, which are allowed. | none |
| 12 Stale tables | Moved under "History", with a warning. | none |
| 13 Creak, then the stroke | Everywhere. | none |

**皇.** Searched in every file. It remains only in backbone l.56 (ground rules: a 皇字號 about the seventy-sixth row east, never named), l.315 (Liberties), l.346 (the builders' note on 黄 in speech), l.354 (the recogniser table: take 皇 as 黄) and the "Changes after round 2" table.
- The count checks: 皇 is the 80th character of the Classic, less four skipped, so row 76. 竹 at row 128 and 王 at row 124 also fit "four rows south".
- There is no 皇 in any exhibit, brief, private file or testimony, nor in anything voiced or held for the partner.
- **Ruling: no problem in play.** One flaw, which no player will meet: 敬避 for respect would avoid 皇 before any other character. The Liberties line owns the choice and gives its reason (the ear), which is enough.

## 2. Opening 范睿 early, and reaching 丁顺 cheaply

| Link | Honest at that point? | Way round? |
|---|---|---|
| Lei: Exhibit 3 with Exhibit 5 | Yes, from the start | none needed |
| Jiang: Lei's crib and the candle at 四更一点 | Yes, from Lei open. Guo (Ex. 5) already names the crib, and Lei's pre-break 「我看着的时候一直亮着」 gives a light after 三更五点, so a near miss is possible. Skipping Lei gains nothing. | trivial |
| Fan, first layer: Jiang's particulars with his tie to 黄 | Yes, only from Jiang | false attribution (fault 9); the referee (fault 1) |
| Ma, full: Fan's seat and the 8th at the curtain | Yes, only from Fan | the referee at the middle retreat (fault 1) |
| Ding: Ma's particulars with Exhibit 3 or 7 | Yes, only from Ma | false attribution (fault 9) |
| Fan, second layer: Ma's naming with 「怎么这么晚？……丁顺？」 | Yes, only from Ma. Fan's first layer already gives 「我说：『怎么这么晚？』」 (fan.t l.251), so only the name needs guessing; but Ma full is open by then anyway. | harmless |

**Nobody is impossible to open.**

**Rulings on what the repair agent doubted:**
- **The courier lie at Fan's first layer:** see fault 1. It is in character. It obeys the rule only once the first layer is a retreat.
- **「二十三……」 before Fan opens:** fair.
  - It fires only on Jiang's count (fan.t l.144; for-fan l.77), when the number is already the player's.
  - The generic rule ("close but not earned: one small slip") would produce something like it anyway, and this one is controlled.
  - To a theory, the register or the cell number he gives no catch, as written in all four files.
- **Ma's middle retreat shows 丁顺 as the carrier early:** it breaks no gate once fault 1 is fixed. Say plainly what it gives:
  - Exhibits 1, 3, 4, 6 and 7, plus the partner's whole-paper fact, plus one retreat (Ma's middle retreat, or Fan's retreat 2), give more than the carrier.
  - The corner tore in 洪23 at the killing, and only the courier held the packet then. So the carrier is the killer: "who" at about minute five. Jiang, Lei and Ma are cleared at the same moment.
  - How and why still need Jiang, Fan and Ma, and Ding still opens only on Ma's full account.
  - It is acceptable for Hard, as the lead author ruled. Without fault 1's fix it is fatal, because the same retreat flips Ma's secret.

## 3. The central idea: what the player holds, and when

To work out that 丁顺 counted 天、地、玄、黄 from the gate into the fourth east mouth, 洪, the player needs:

1. **The register (Ex. 2, from the start):** rows follow the Classic from the gate; 天、地、玄、荒 are avoided; the east rows run 黄、宇、宙、洪. The voiced modern reading even says 「天、地、玄、荒（荒年的荒）」, which puts 天地玄+huang in the player's ear.
2. **The Classic's opening, 「天地玄黄，宇宙洪荒」:** from the partner, on asking, at any time (exhibits l.127).
3. **「他不识字」:**
   - from Ding himself, at the first interview: ding.t l.41 「我不识字，号牌上写什么我看不懂。东边我从来没去过。」 and l.100–101 「不识。」 (fault 8: write it into the backbone);
   - from the partner: most soldiers cannot read;
   - confirmed by Fan's second layer (Ding has only the one line), which comes late and is not needed.
4. **The right number in the wrong row:**
   - 二十三 as the killer's count comes from Jiang (after Lei);
   - "the packet was for a gentleman of 黄" comes from Ma's middle retreat (minute one);
   - 黄字二十三号 itself comes from Fan's first layer (after Jiang);
   - Ma confirms "洪 is the fourth mouth from the gate" if a count is laid out to him.

**When.** Every piece is fairly available before the gathering. The deduction can be made as soon as Jiang has opened: Ma's "黄 gentleman", Jiang's 23, the register and the Classic. Fan's first layer only confirms it.

**Does anyone say it whole first?** No.
- Fan never counts (for-fan l.102).
- Ma confirms only what he sees, and adds 「我们这儿没天字号」 after he is fully open, which is a hint.
- Ding is silent.
- The partner's question after Jiang (owner-approved) asks; it does not answer.
- Two risks remain, both engine-side: Fan's "truthful" director after a flip (fault 1), and his dawn reasoning entering his events (Correction 4).

## 4. The final proof without a confession, and its attack

**As a player would say it.**
- 陆守臣's right fist held a corner torn from the packet seized from 范睿, already short a corner: tear to tear, fold to fold (Ex. 1, 3, 4, with fault 2's sentence).
- His own papers were whole (partner).
- He was alive and snoring at 四更二点 (Guo).
- The man who came in from the mouth whispered 二十一, 二十二, 二十三 and stopped at his curtain. Then came the choke and the creak, then 四更三点 struck, and the steps went out fast (Jiang; Guo).
- So the corner was torn by a living hand in 洪23 before 四更三点, from the packet on the killer's body.
- In that time the packet was in 丁顺's sash. 秦懋 gave it to him at 四更一点 (Ding, once open). He took it out of his sash at the well only after 四更三点 (Ma, fully open; the drummer).
- 马老三 stood under the lamp from 四更二点 (the drummer; He Qing; Ma) and had no packet until then. 范睿 was inside 黄 until after 四更三点 (He Qing) and held it only at the well.
- After the well: Fan's robe, then the patrol, already torn (Ex. 3). Fan was at the 提调's office all night. 雷有福 sat awake at the 洪 mouth from the patrol until dawn and saw nobody pass. So nobody could have carried the corner into the cell later.
- 丁顺 came out of the 洪 alley round 雷有福's stool as 四更三点 struck and took up a strange empty pail (Lei). He came into the lamp from under the east eaves, a west man, with a pail and mud on both kneecaps (Ma).
- He was looking for 黄字二十三号, 新建范家, his old master who had sworn the theft on him (Ma; Ding; Fan). Counting 天、地、玄、黄, he took the fourth mouth, which here is 洪 (Ex. 2).

**Attack.**
- "Someone else tore it": beaten by custody before and after the well.
- "Found him hanging": beaten by Guo and Jiang, and more simply by the fist. A dead man's fist does not tear a packet.
- "The fist grip is disputed": an accepted limit (backbone l.301).
- "Ding may never admit 四更一点": the courier delivered it from his sash (Ma), and Ma and Fan held it only after 四更三点. That is enough.
- **The corner carries everything it must**, once the fit is on paper (fault 2). Without that sentence the keystone is the player's assertion.

## 5. Who is cleared, by what, and when

- **On paper, only Fan.** He Qing (nobody in or out of 黄 from 四更二点 until a gentleman went out after 四更三点, while the killer was in 洪23 at the stroke) with the patrol report (a placard-less candidate behind the tower). It rests on the fair inference that He Qing's gentleman is Fan. ✓
- **Ma:** by his middle retreat on Ex. 6 and 7 (minute one): the first soldier, at the well throughout. ✓
- **Jiang and Lei:** in practice at the same moment as Ma, by the scrap with that retreat. The killer carried the packet, which came up the avenue in the courier's sash.
  - round2-repairs §3 says Jiang is cleared "after Lei opens", by Guo and his lit candle. That only shows the man from the mouth was not Jiang. Jiang next door needs to pass nobody's curtain.
  - The backbone's elimination (l.268) is right because it adds "Jiang never held the packet". No change is needed to the case files; only the repairs table overstates.
  - Lei is cleared again by Jiang's 「雷大哥嗓子粗」 once Jiang opens.
- **So:** one innocent is cleared on paper, and the other three on one early retreat. That is the accepted price of "who before how".

## 6. Mandarin by ear, register, script, clock

- **Pairs a listener could confuse:**
  - 黄 and 皇 / 荒 / 王: glossed (「黄颜色的黄」, 「荒年的荒」); 王 is west and Ma's line is the owner's. ✓
  - 洪 and 红 / 宏: Lei's 「洪水的洪」; no 红 row. ✓
  - 二十二 and 二十三: distinct. ✓
  - 监试 and 监视: the same sound, in the table. ✓
  - 丁 and 顶 in Ding's 「顶了营里一个兵的名」: harmless.
  - 宇 and 雨: register only.
  - 当 dāng / dàng: fault 5.
- **Names:** all are in the table. 秦懋's 懋 (mào) is rare; voices should be checked on it.
- **Period words:** right for Jiangxi in 1843 (号衣, 花名册, 讼师, 雇替, 当票, 银箱, 盘缠, 货郎, 出恭牌, 巡绰老爷, 号灯). 跑合的 is mildly northern but tolerable; 中人 would be neutral. 您: fault 6.
- **Register:** soldiers and Ding plain; Jiang and Fan 学生/大人, never classical. ✓
- **Script:**
  - No traditional character in any 「」 speech in the testimonies or briefs (checked by script).
  - Exhibits 1 to 3 and the theme are traditional with a simplified reading; Exhibits 5 to 7 are simplified.
  - The backbone is traditional, by its own rule. ✓
- **Clock** (five points to a watch): every time in every file was checked against 四更一点 ≈01:00, 二点 ≈01:24, 三点 ≈01:48, 四点 ≈02:12, 五点 ≈02:36 and 五更一点 ≈03:00.
  - Ma at the well 01:26–01:57 ("一个多点").
  - Ding gone from 01:24 to 01:53 ("一个多点").
  - The drummer's "after 二点" ≈01:26 and "soon after 三点" ≈01:53.
  - He Qing's gentleman ≈01:50.
  - The patrol at the 黄 mouth ≈01:52 (empty), at 洪 ≈01:53 (Lei asleep, then woken), at 竹 ≈01:55 (empty), at the well ≈01:57, back ≈02:10 before 四点.
  - Guo: in after 二点, out just after 三点.
  - Jiang: steps "soon after 二点" ≈01:29–01:32.
  - Lei asleep ≈01:10.
  - 「死已二三时辰」 at 卯正 gives death between 00:00 and 02:00 (≈01:35).
  - **No time differs between the timeline and any file.**

## 7. Builder trips

Faults 1, 2, 7 and 8 above. Besides:
- `exhibits.md` holds only what a player gets.
- `public.md` holds nothing a player should not get.
- The testimonies hold speech, triggers and glosses; the section 3 director notes are triggers.
- The partner's question is conditioned on Jiang's count. Conan does see what suspects have said, so the condition can be checked, and the case stands without it.

## 8. A second solution, once more

None.
- **Ma:** no motive. He knows 黄 and would not miscount. The packet reached him only from the courier after 四更三点, and the drummer saw him continuously.
- **Ma as the late soldier with Ding first:** the packet started with 秦懋, then went to Ding, so Ma would have to carry it to 洪 and back. That leaves no motive and no wrong-row error, and Ding's own account (the east man waiting under the lamp) defeats it.
- **Fan:** inside 黄 (He Qing).
- **Guo, the sleeper in 21, Jiang or Lei:** never held the packet. Lei also saw a stranger with a pail, and Jiang heard the whisper pass 21 and 22.
- **An outsider, an accident or a suicide:** the sealed gate, the level mark, the knee-marks and the scrap.

---

## Rulings proposed

- **Backbone:** state the engine's `secret` fields for Ma and Fan, and map Fan's two layers onto retreat 3 plus the secret (fault 1). Put the fit of the corner on Exhibit 4 (fault 2). Give the Chinese of Ding's retreats (fault 7) and his pre-break 「不识」 (fault 8). Keep fault 9 among the accepted limits.
- **for-fan, fan.private, fan.testimony:** the secret mapping, one line in for-fan (fault 1); Ma's visit after the sealing, with Fan asking (fault 3); the slip about Ding being held (fault 4); 恒裕当铺 (fault 5).
- **for-ma:** the secret mapping, one line (fault 1). **ma.testimony:** 您 (fault 6).
- **for-ding, ding.testimony:** 「不识」 before the break (fault 8); 恒裕当铺 (fault 5).
- **exhibits.md:** Exhibit 4's sentence (fault 2).
- **Would I pass it to the build?** Yes, once Corrections 1 to 12 are applied. None changes a fact of the story, a clearing, a break condition or the clock.

## Corrections, exactly

1. **backbone l.130.**
   - Old: `- **Secret:** he bought his essay; he pawned the jade and swore Ding stole it; he knew Ding at the well; he believes Ding meant to kill him. It opens in two layers: first what is his own, then what lies between him and Ding.`
   - New: `- **Secret** (the engine's `secret` field, and all of it): he knew the courier at the well, his family's old hand Ding, and said his name; he pawned the jade himself and swore Ding stole it; he is the only witness at the hearing on the 20th. (Not secret: the bought essay, his seat and Wei's rule, which he gives in his retreats.) The files call the two steps his first and second layers. For the engine the first layer is retreat 3, written in his playbook with its condition, what he keeps back, and "in that same answer"; the second layer is the secret, and its content is his truthPayload.`
2. **backbone l.337.**
   - After `Ma's playbook gives his middle retreat in words, with what he still keeps back. The voices read only the modern reading of Exhibits 1 to 3.`
   - Add a new paragraph: `**The `secret` fields.** The referee marks a secret out as soon as a suspect admits its substance; from then on the director answers from the ground truth and is shown the whole truthPayload as admitted. So no retreat may admit what the `secret` field says. Ma's `secret`: who the courier was and what he saw and heard of him (丁順 of 竹字號; late, out from under the east eaves, with a pail, mud on both kneecaps; the address with the family; Fan's 「怎麼這麼晚？……丁順？」). Not secret, and given in his middle retreat: that he carries for a ring into his own row, the password, and that a packet passed through his hand. Fan's `secret`: as written under Fan. Fan's reasoning at dawn is a belief, not a `globalTimeline` event; nothing in his events or playbook explains the count.`
3. **for-ma l.25.**
   - After `He had told the young gentleman that the runner met at the tower well.`
   - Add: `(For the engine his secret is the courier and what he saw and heard of him; that he carries for a ring is given in his middle retreat.)`
4. **for-fan l.21.**
   - After `He knows 丁顺 meant to kill him.`
   - Add: `(For the engine his secret is the second layer below; the first layer is his third retreat. His reasoning at dawn is a belief he never explains.)`
5. **exhibits.md l.89 and backbone l.241.**
   - Old: `The wrap is oiled paper, folded and tied with hemp thread, rain-spotted, with one corner torn away.`
   - New: `The wrap is oiled paper, folded and tied with hemp thread, rain-spotted, with one corner torn away. Laid against the corner from the dead man's right fist (Exhibit 1), the torn edges meet and the fold runs on across both.`
6. **backbone l.33.**
   - Old: `The scrap fits it: the tear, the fold and the rain-spots match *(Exhibits 1, 4)*.`
   - New: `The scrap fits it: the torn edges meet and the fold runs on *(Exhibits 1, 4)*.`
7. **fan.private l.23–24.** Delete l.23. After l.24 (the sealing) add: `- After the sealing that evening 马老三, our row's soldier, came to my curtain and said in a word that he was the ring's man. I asked how it would come; he said the runner met at the tower well. That was all; I gave him nothing.`
8. **fan.testimony l.345.**
   - Old: `- **Asked whether 丁顺 is held:** 「他也押着？押在哪儿？」, too quickly.`
   - New: `- **Asked about 丁顺 being held among the five:** 「押在哪儿？离学生远不远？」, too quickly.`
9. **By ear: 当.**
   - fan.testimony l.218: `是我自己拿去恒裕当当了` becomes `是我自己拿去恒裕当铺当了`.
   - ding.testimony l.223: `是少爷拿去恒裕当当了` becomes `是少爷拿去恒裕当铺当了`.
   - backbone builders' table, add after the 雇替 row: `| 当 dàng (pawn): 当了, 当票, 当铺, 恒裕当 | 当 dāng | Voices say dàng. |`
10. **ma.testimony.**
    - l.89: `您去问问那几个` becomes `大人去问问那几个`.
    - l.293: `谁干的，那是大人您的事。` becomes `谁干的，那是大人的事。`
11. **backbone l.112–115.**
    - l.112: old `2. *Before his secret is out: "The Yellow man brought it. I only came for water."*`, new `2. *Before his secret is out:* 「那包是黃字號那個號軍帶來的，我不知道。我就是來打水的。」`.
    - l.113: old `3. *"I carried it and got lost. I went into no alley."*`, new `3. *After his secret is out:* 「東西是我送的。雨大，走岔了，在東邊轉來轉去找井。哪條巷子我都沒進。」`.
    - l.114: old `4. *"Somebody else tore it, at the well or after."*`, new `4. 「那紙包過了好幾道手。角是誰扯的，你問他們去。」`.
    - l.115: old `5. *"I wandered in and found him already hanging."*`, new `5. 「……我是走錯了一條巷子。進去一摸，人已經吊在那兒了。我怕說不清，就出來了。」`.
    - Each keeps the rest of its line.
12. **"Cannot read", before the break.**
    - backbone l.102: after `He gives no stroke for it: he does not know what the drummer saw.` add `Asked whether he can read: 「不識。」 (It costs him nothing; most soldiers cannot.)`
    - for-ding l.103: after `and he does not offer a time.` add `Asked whether he can read: 「不识。」 (It costs him nothing; most soldiers cannot.)`
