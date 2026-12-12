# Case 24 尾班船: adversary, round 4

**Verdict: SMALL FIXES. No second solution. No ring and no hard dead end. 6 faults to fix before the build: 1 gate told two ways, which blocks the designed road to 譚's second layer; 1 stall on the likeliest bench question; 3 facts told two ways in files that feed a playbook; 1 leak of a held line. 14 notes for the builders. None of the nine open points is reopened. Bluffs that name a source are an engine limit and are not counted.**

I read all of `backbone.md`, including the rulings and "Changes after round 1 / 2 / 3"; `briefs/` (not the two SVG briefs); all eleven files in `perspectives/`; and in `tests/` the round-3 adversary report, the round-3 repairs and the round-3 blind solve. Line numbers are as the files stand today.

---

## 1. The bench from a cold start

On the page after round 3: Exhibit 1 says that fifteen backs stand one way and his stands the other. Nothing on the page says which way, how riders use the backs, or how the saloon was left.

**The walk, for a player who does not know the answer:**

1. **The oddity.** Exhibit 1: one back of sixteen stands the other way. The natural question goes to Conan: "which way?" Group A gives the direction (exhibits.md 122–123): fifteen face Central, and he faced Tsim Sha Tsui.
2. **The custom.** It comes from the first accounts of 鍾 (chung.testimony 7: 「好似平時咁翻咗櫈背，向住船去嗰邊坐低」) and 霍家倫 (kalun.testimony 7: 「人人都係翻咗櫈背、向住船去嗰邊先坐」). 莫's first account shows the act only (mok.testimony 7). Two clear sources are enough. "Nobody resets them" is not voiced by anyone in play, and the proof does not need it, because the chain does that work.
3. **The setting.** It comes from 譚 alone, when he is asked how the saloon was shut or about its benches. What sends the player to him:
   - Conan's pointer (exhibits.md 132), but only to "how the backs were left / which way they were set";
   - the coxswain's Group A note (chained on 7 April);
   - the holding lines of 鍾 and 莫, which both name the sailor.

   **The stall is here.** At 譚 the question a player is most likely to ask after Exhibit 1 is "which way did his bench face?". tam.testimony 96–97 answers it with 「我冇睇。」 and no setting (fault 2). Fixed, the step is natural.
4. **The habit** (霍家倫, asked how his father sat) adds weight and is not needed.
5. **Putting it together.** With the setting and Exhibit 1, the direction can even be inferred without Conan: the fifteen are as set, facing Central, so the odd one faces Tsim Sha Tsui. With the custom, somebody sat there on a boat bound for Tsim Sha Tsui since 7 April, and the sailor signed that nobody did. Put to 譚, that is his first layer.

**The order is natural:** oddity → which way → how was it left → the sailor → the bench put back to him.

**Where the direction or the custom is still stated where it was meant to go:**
- public.md, exhibits.md, the introText and the Exhibits: clean.
- One slip before the break gives the direction: 莫's 「面向住我」 at mok.testimony 212 (note N3). It does no harm, since Conan gives the direction to anyone who asks.
- The custom is in every for-*.md, which is meant (`commonKnowledge`).

## 2. Dead ends and rings, five orders

**The gates:**

| Gate | Key |
|---|---|
| 譚's setting | A question |
| 譚 1 | The bench with the setting |
| 祁 R1 | 譚 1 |
| 莫 1 | Exhibit 4 or 5 |
| 鍾 1 | Exhibit 6 |
| 莫 2, 鍾 2 | Their first layer, plus a saloon source (譚 1, 祁 R1, or the bench with the setting) |
| 譚 2 | 譚 1, plus 鍾 2's account, or 莫 2's with 區's passage (Group B, prompted by 莫 2 or by 譚's 「瓊姐先知」) |
| 祁 R2 | 譚 2 |
| 霍家倫 | Exhibit 2's slip, plus 鍾 2 or 霍太 (Group B, prompted by his own 「我自己有間細公司」) |
| 祁's secret | The letter plus 霍家倫 |

**Rings: none.** Every chain bottoms out in an exhibit or in a question.

**The walks:**

- **Start with 祁.** His public story stands. The letter gets 「董事有兩個」 and the bench gets 「我點知」. Nothing is lost. Clean.
- **Start with 譚.** Signed story. Asked about the benches: the setting (once fault 2 is fixed). Then 譚 1, 祁 R1, 鍾 1 and 鍾 2. **Then 譚 2 on 鍾's account is blocked**, because for-tam 99, tam.testimony 151 and tam.private 135 give 「睇錯喇」 to 鍾's account *after* the first layer (fault 1). The player must go round by 莫 2 with 區's passage. **Soft dead end on the designed road.** Repaired, it is clean.
- **Start with 莫.**
  - Exhibit 4 opens 莫 1, and his refusal points at the sailor.
  - At 譚, the benches question gives the setting (fault 2), then 譚 1, then 莫 2.
  - 莫 2 to 譚 gets 「瓊姐先知」, which prompts 區's note, and that opens 譚 2.
  - Clean.
- **Start with 鍾.** Exhibit 6 opens 鍾 1, and her third line points at the sailor. Then as in the walk starting with 譚. It hits fault 1 at 譚 2.
- **Start with 霍家倫.**
  - The first account gives the custom and 「我自己有間細公司」.
  - Conan, asked the firm's name, gives 霍太's 景昇. With Exhibit 2 that opens 霍家倫, and with the letter it opens 祁's secret.
  - So the whole why is out before any bench (see §5).
  - The how then runs as in the walk starting with 譚. No dead end.

## 3. The near misses

| Gate | Near miss | Holds against a guess? | Blocks an honest player? |
|---|---|---|---|
| 譚 1 | 「冇。兩頭冷氣艙成晚都扣住條鏈，我簽咗名㗎。」 / 「你有咩證據？」 | Yes | No. But the bench put **without** the setting has no written line (N1). |
| 譚 2 | 「兩個都落咗船。之後佢點返入去，我真係唔知。」 | Yes | No. The block on the 鍾 road is fault 1, not the near miss. |
| 祁's secret | 「邊個講㗎？」 (neither letter nor son) | Yes | No |
| 鍾 2 | 「我講咗，我背住身。」 | Yes | Only by wording. 鍾 2's list of sources does not include 莫's or 譚's later words, though each implies the saloon (N9). |
| 莫 2 | 「祁生點，你問祁生。」 | Yes | Only by wording. 莫 2's list does not include 鍾's account (which has the sailor calling 「霍生」 at the closed saloon), 譚 2 or 祁 R2 (N9). |
| 霍家倫 | 「我自己有間細公司，就係咁多。」 | Yes | No |

---

## MUST FIX BEFORE THE BUILD

### M1. 鍾's account after 譚's first layer gets the holding line, and is also his second key (gate told two ways)

**Where:**
- for-tam.md 99: 「After the first layer: to 鍾小姐's account, the same line.」
- tam.testimony.md 151, under "Holding lines after that";
- tam.private.md 135: 「…while I still hold: 睇錯喇」, which follows "I give the favour and keep the deck".

**Against:**
- backbone 125: 「睇錯喇」 only "while the first layer stands";
- backbone 278 (order of opening);
- for-tam 94–97 and tam.testimony 158: 鍾's account, with the bench, opens the second layer, "in either order".

**Why it is real:** The director gets two answers to one input at one stage. Taking the holding line blocks the designed road (setting → 譚 1 → 鍾 2 → 譚 2), and the case then rests on the player finding 區's Group B note by way of 莫. This was introduced by the round-3 repair of F4.

**Replacements:**
- **for-tam.md 99.** Replace the whole bullet with:
  `- **After the first layer:** to 阿傑's account alone, without 瓊姐's empty passage: 「佢喺下面巴士站，點知冇人由出口行返上嚟？瓊姐先知。」 (self-serving, and it points at the one note that closes it). 鍾小姐's account, after the first layer, opens the second layer (above). To the detective's own claim that only 祁生 came off, or that he looked in, with no account behind it: 「兩個都落咗船。之後佢點返入去，我真係唔知。」`
- **tam.testimony.md 151.** Delete the line `- **個後生女話淨係一個人落船，佢見到你去叫：** 「睇錯喇。我行過去睇下條鏈扣好未啫，入面冇人。」`. The same line stays at 118–119, before the bench.
- **tam.private.md 135.** Replace `The young woman's or the shouting man's account, while I still hold: 「睇錯喇。我行過去睇下條鏈扣好未啫，入面冇人。」` with:
  `Before I've owned the favour, the young woman's or the shouting man's account: 「睇錯喇。我行過去睇下條鏈扣好未啫，入面冇人。」 After it, the shouting man's alone, without 瓊姐: 「佢喺下面巴士站，點知冇人由出口行返上嚟？瓊姐先知。」 The young woman's, after it, opens the rest (below).`

### M2. 「佢張櫈向邊？」 gets 「我冇睇」: a fudge on the bench question most players will ask (stall)

**Where:** tam.testimony.md 96–97.

**Against:**
- backbone 119 and 369: the setting is given "whenever asked how the saloon was shut or about its benches … never refused or fudged";
- for-tam 113.

**Why it is real:**
- It is the first thing a player holding Exhibit 1 asks the sailor.
- The scripted line answers it and gives no setting.
- 譚 is the only source of the setting, so a player who gets 「我冇睇」 has nowhere else to go for it.

**Replacement** (tam.testimony.md 96–97):
```
**佢張櫈向邊？** (a question about its benches: he gives the setting)
「我冇睇，我淨係睇住佢個人。入面啲櫈，四月七號封艙嗰日我哋擺好晒：十六張櫈背全部翻晒去尖沙咀嗰邊，坐落去係向住中環坐。之後條鏈冇除過。」
(Once his first layer is out he drops 「之後條鏈冇除過」.)
```

### M3. That a card keeps its journeys is in public.md as everyone's knowledge, but 莫 does not know it (fact told two ways)

**Where:** public.md 20: "A card holds its last ten uses, with time, place and sum, so a fare shows the deck." That file is "what every one of the five suspects knows", and it becomes each suspect's `commonKnowledge`.

**Against:**
- backbone 69 ("莫 … does not know that a card keeps its journeys");
- for-mok 45;
- mok.private 42;
- mok.testimony 185 (「我點知張卡記住晒去過邊」).

**Why it is real:** 莫's director would hold both. A 莫 who knows his card shows Central 23:08 would never tell the friend-in-Tsim-Sha-Tsui lie, and an LLM will reconcile the two by making him know.

**Replacement** (public.md 20):
`- **Paying.** At each deck's entrance stand coin turnstiles (exact fare) and Octopus (八達通) turnstiles; a card's fare shows the deck. (Whether a rider knows that a card also keeps its last ten uses, with time and place, which the police can read, is in each person's own file.)`

for-kei and for-chung need nothing: their perspectives already show that each knows it (kei.testimony 72, chung.testimony 18).

### M4. 莫's slip gives, at any time, why he thought 霍 was aboard, which is held for his second layer (leak; a leftover of round 2)

**Where:** mok.testimony.md 216: 「佢搭返轉頭咪避我囉。」, "any time".

**Against:**
- backbone 145, 148 and 371 (what must not come early: "for 莫, why he thought 霍 was aboard");
- for-mok 85 ("why he thought 霍生 was aboard waits for the second layer");
- backbone, "Changes after round 2" row 8 ("no 'rode back to dodge me'").

**Why it is real:**
- Before his first layer, it puts 莫 at Tsim Sha Tsui waiting for 霍.
- After his first layer, it says 霍 never came down, which is the second layer without its key.

**Replacement** (mok.testimony.md 216):
`- **On the debt, before his second layer:** if the detective asks why 霍生 would ride back to Central: 「我點知？佢成日都避我。」 (Why he thought 霍生 rode back to dodge him waits for the second layer.)`

### M5. 霍家倫's private file gives all four habits in one breath (told two ways; undoes round 3 #4)

**Where:** kalun.private.md 58: 「阿爸搭咗三十年天星，次次都要翻咗櫈背…八達通佢唔肯用。冇咗副眼鏡…部電話佢呢排成晚熄機，避阿傑。」

**Against:**
- backbone 158 and 370;
- for-kalun 129–136;
- kalun.private 84;
- kalun.testimony 74–87 (one habit to each question).

**Why it is real:** The builder lifts quoted lines from the private file into the playbook, and this one is the round-2 single answer that round 3 split.

**Replacement** (kalun.private.md 58): replace from `He had his habits and I can give them in my sleep:` to the end of the quoted line with:
`He had his habits and I can give them in my sleep, but only one to each question that asks for it; asked about him in general, only this: 「阿爸搭咗三十年天星，啲水手個個都識佢，叫佢霍生。佢鍾意人識佢。」`

### M6. The sailor's call at 23:19 is said "twice" with the whole line quoted (fixed line told two ways; a leftover of round 3 F10)

**Where:**
- for-chung.md 45: "called at the closed saloon, twice, exactly: 「霍生！埋岸喇！霍生！」";
- chung.private.md 44: "called at the closed saloon, twice: 「霍生！埋岸喇！霍生！」".

**Against:**
- backbone 177 and 139 (the line once);
- chung.testimony 171 (once).

**Why it is real:** In the same two files, "shouted, twice: 「霍生！我知你喺入面！你出嚟！」" (for-chung 47, chung.private 47) means the whole line twice. A director reading both will give 譚's line twice, which makes four 霍生.

**Replacements:**
- for-chung.md 45: change `called at the closed saloon, twice, exactly:` to `called at the closed saloon, once, exactly (the name twice in the one call):`.
- chung.private.md 44: change `called at the closed saloon, twice:` to `called at the closed saloon, once (the name twice in the one call):`.

---

## NOTES FOR THE BUILDERS

**N1. 譚, the bench put without the setting.** If the player brings Exhibit 1 to 譚 before asking about the saloon, the setting is due (it is a question about its benches), but no line is written for it.
- In his playbook, have him give the setting first, plainly. The first layer then opens the next time the bench is put to him beside it.
- Never treat it as a near miss that withholds the setting.

**N2. Conan's note on the direction** (exhibits.md 122–123) ends "Nothing more: not how they came to be so, and not when."
- Asked next "why" or "since when", he should give the pointer at 132 (「船長話，上層嘅嘢要問個水手。」).
- Say so in `backgroundStory`, so that the bench step never stops at Conan.

**N3. 莫's slip 「佢個頭挨住窗，面向住我」 before the break** (mok.testimony 212). The backbone (151) and for-mok (102) put "he was facing him" in the second layer.
- Harmless, since Conan gives the direction when asked.
- Either drop the second sentence of the slip or accept it. Do not let it carry 「冇人落嚟」.

**N4. 譚 has two answers to "why didn't you wake the sleeper"** (tam.testimony 66–67, the boat about to sail; and §5 at 234, the young woman and 瓊姐). The §5 line is a slip: use it only when pressed again, after the §2 answer.

**N5. 祁 has two scripted answers to overlapping inputs:**
- "told of 阿傑 before retreat 2": 「我唔知佢喺度。佢做過乜，你問佢。」 (for-kei 106; kei.testimony 152–153);
- "阿傑's account alone": 「佢梗係咁講，差人搵緊佢。」 (for-kei 96; kei.testimony 178–179). 莫's account necessarily tells him that 莫 was there.

For 莫's account before retreat 2, use both in one answer: 「我唔知佢喺度。佢梗係咁講，差人搵緊佢。」

**N6. The 祁 retreat 3 gate.** Before retreat 2 he does not point at 莫, though the police story would welcome it. The reason (kei.private 97: "a man who leads is a man with something to steer") is written for 阿倫 only. Put the same sentence under 阿傑 in his playbook.

**N7. exhibits.md 156** lists "whose 景昇 is (… or 霍太 through the partner, Group B …)" under "Not held by the partner at all". It is held, in Group B (149–150; backbone 261).
- In `backgroundStory`, keep 霍太's note.
- Read the line as "beyond 霍太's note".

**N8. The second road to the motive (霍太) brings the whole why to the opening:**
- the son's first account;
- one question to Conan;
- Exhibit 2, which opens 霍家倫;
- the letter, which opens 祁's secret: the bank file on Tuesday afternoon, the plea on the 23:10, 「張紙係你自己簽嘅」.

What that does and does not do:
- It contradicts nobody's reason for silence. 霍家倫 holds against a guess, not against his mother's word. 鍾's reason is the reference. 祁 still puts the talk outside.
- It does not open the how: the gathering still needs the seat.
- It does make 祁 the motive suspect within minutes, which works against the round-2 aim that he look cleared at the opening.

Accepted as built. If the lead wants it later, the note could also wait on 鍾 1. That is the lead's call, not a fault.

**N9. 鍾 2 and 莫 2: the sources that count.** These also show that the two sat in the saloon, and the playbooks should count them:
- 譚 2 (it implies 譚 1);
- 祁 R2;
- for 莫, 鍾's account: the sailor calling 「霍生」 at the closed saloon.

Otherwise an honest player who cites the later, stronger source gets 「邊個講㗎？」.

**N10. 鍾 gives 景昇 unasked at the end of her second layer.** Give her the half-line reason in her playbook: 「反正我封推薦信都冇咗，講埋佢。」 Otherwise she acts against her own reason for keeping the firm's business.

**N11. "Called twice", unquoted** (for-tam 102, tam.private 141, backbone 126, chung.testimony 240 「叫兩聲」), means the name twice in one call. Keep the fixed line once.

**N12. for-tam 71: "the partner says 「近中間」".** "Partner" here is 祁, not Conan. 祁's line is kei.testimony 30. It is consistent with 譚's 「第幾行我冇為意」.

**N13. fok.private §8.12.** The audit says the bench's earlier facing was "the last sitter's setting from before then". It was the crews' setting of 7 April. The file has no playbook; ignore that audit point.

**N14. Unwritten answers the killer will be asked,** which the director may fill in. Keep them inside his story:
- Before retreat 1, why the two would want privacy for "refunds": he does not need it, because they sat outside.
- After retreat 1, why 霍 asked for the saloon: 「霍生唔鍾意喺人面前傾公司嘢。」 This is true, and he may say it.

## Facts told two ways (all found)

| Fact | Place A | Place B | Settled by |
|---|---|---|---|
| 譚 to 鍾's account after layer 1 | for-tam 99; tam.testimony 151; tam.private 135 | backbone 125, 278; for-tam 94–97; tam.testimony 158 | M1 |
| Setting given to any bench question | backbone 119, 369; for-tam 113 | tam.testimony 96–97 | M2 |
| Does 莫 know a card keeps its journeys? | public.md 20 | backbone 69; for-mok 45; mok.private 42; mok.testimony 185 | M3 |
| Why 莫 thought 霍 aboard: when given | mok.testimony 216 | backbone 148, 371; for-mok 85 | M4 |
| 霍家倫's habits: one per question | kalun.private 58 | backbone 158, 370; for-kalun 129–136; kalun.testimony 74–87 | M5 |
| 23:19 call: once | for-chung 45; chung.private 44 | backbone 177, 139; chung.testimony 171 | M6 |
| 霍 facing 莫: when given | mok.testimony 212 | backbone 151; for-mok 102 | N3 |
| Why 譚 did not wake him | tam.testimony 66–67 | tam.testimony 234 | N4 |
| 祁 to 莫's account before R2 | for-kei 96; kei.testimony 179 | for-kei 106; kei.testimony 153 | N5 |
| 景昇 and the partner | exhibits.md 156 | exhibits.md 149–150; backbone 261 | N7 |
| Earlier facing of 霍's bench | fok.private 113 | backbone 62, 119 | N13 |

Everything else agrees:
- exhibits.md and the backbone's six exhibits are word for word the same;
- public.md agrees with the backbone's ground rules (apart from M3);
- the for-*.md files agree with their perspectives on every time, row, fixed line and opening condition.

## The hunt as ordered

1. **A second solution.** None.
   - The bruised side was against the frame, and the man was posed (Exhibits 1, 3). By 祁's own retreat 2, and by 譚 and 莫, he was posed before 23:19.
   - The sailor's minute is bounded (Exhibit 5, 區, 祁's own words). 鍾 watched him.
   - At sea on the last boat, three passengers and the sailor saw nobody move. At Central, 譚 and 莫 watched each other, and the posed side could not be struck there.
   - Not a fall (knuckle marks), not a suicide, not an outsider (two at the Central gate; no way between the decks).
2. **Contradictions.** See the table above.
3. **A person acting without a reason.** 鍾's unasked 景昇 (N10), and 祁's restraint on 莫 before retreat 2 (N6). Both are cheap. Of the audit points left open in the authors' §8:
   - tam §4: real, and settled by M2;
   - kalun §1: the geometry stands;
   - chung §10: the sailor saw her awake; it opens nothing;
   - mok §3: the near miss stands.

   None breaks play.
4. **Leaks.** M4, and N3 (harmless). The first accounts name no trick.
5. **Dead ends.** M1 (soft, on the designed road) and M2 (a stall at the sailor). No hard dead end: every link has a source reachable without the answer.
6. **The killer.** His retreats come in an order the evidence forces: the sailor one step ahead at each stage. None of them is a confession. The guarantee is a secret other than the crime. His conduct is accounted for end to end:
   - He copies the sailor because 霍太 gave him the sailor's story at 01:10.
   - He yields retreat 1 when the sailor owns the favour, which he saw.
   - He yields retreat 2 when the sailor owns one man coming out, which he also saw. He gives the posture because it is how 霍 was found.
   - He blames 莫, then the sailor, then a fall, each only once told, and each matches what he can know.
   - He has an answer in the file for the glasses, the chain, the lie, the bus stop and why he did not tell the sailor.

## Rulings proposed

- **for-tam / tam.testimony / tam.private:** M1 and M2; N1 and N4.
- **public.md:** M3.
- **mok.testimony:** M4; N3.
- **kalun.private:** M5.
- **for-chung / chung.private:** M6; N10.
- **for-kei / kei.testimony / kei.private:** N5, N6, N14.
- **exhibits.md / `backgroundStory`:** N2, N7.
- **Engine and playbooks:** N9.
- **Backbone:** nothing needs changing. N8 is for the lead to know, not to change.
