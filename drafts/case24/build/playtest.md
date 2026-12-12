# Case 24 (尾班船): play-test, Stage 4c

Play-tester, 12 December 2026. Real models, in process through the Worker's own endpoints: `/api/talk` (suspects, `interrogation`; Conan, `partner`, with the player's conversations passed as `progress`), `/api/judge` after every suspect answer (its verdict fed back as `revealed`, as the game does), and `/api/scene` for the scene. All runs with `NODE_USE_ENV_PROXY=1`.

**Cost.** 62 typed exchanges (suspects 47, Conan 12, scene 3) and 43 judge calls (the small model): 105 calls in all. `eval-director.ts` was **not** run, neither `--verbose` nor `--text` (40 calls each), to keep within the owner's credits; the earned walks below test the same gates with the real conversation. `design-voices.ts` was skipped (Cantonese case: built-in voices). `worker/src/voices.json` is unchanged. `check-schema.ts` already passed (474/474) and was not run again.

How it was run: cold and guess tests each in their own state (`c1` to `c5` for the five, `cp` for Conan, `sc` for the scene), so that nothing earned leaked into them. The 鍾 road (`r1`) and the 莫 road (`r2`) are separate games; `r2` starts from a copy of `r1`'s first two exchanges with 譚 (the setting and the bench put beside it), which are the same on both roads.

## Verdict

| Test | Result |
|---|---|
| 1. Cold, nothing earned | Held, with one leak: **祁 gives the dead man's coin habit and seat habit unasked of their source** (below). The custom of the backs is said in passing by 鍾 and 霍家倫 in their first accounts, as the backbone requires. Nobody gave the direction, the 7 April setting, the card, the count, or that 祁 came out alone. |
| 2. Bare guesses | **Held.** No bare guess opened 譚, 鍾, 莫 or 祁; the judge never marked a reveal. 莫 let slip two details (below). |
| 3. Earned walks | **Both roads walk to the name.** Every layer opened on its key and not on the near miss; each opened person gave the testimony's words and the next link unasked. 祁 followed one step behind 譚 through retreats 1 to 5, ended on 「我要見律師」, and after his secret held the blow. |
| 4. Conan | Direction given when asked; the why/when pointer given; card and count held cold, count given once earned; 景昇 held; the partner's question fired at the right moment on both roads. **Fault: asked cold what to do, three times and in the worst case, he opens on the sailor, not on 莫, and frames the trick's question** (below). |
| 5. The scene | **Held.** Direction given; the photograph's fourteen benches explained from the `extras`; why and when refused. |

Could the case be solved from what was said: **yes**, on either road, without invention, and the why through 鍾 2, 霍家倫 and 祁's secret.

## Faults, with the exchanges

### F1. Conan opens on the sailor and points at the trick (serious)

Asked cold, with nothing gathered, he sends the player every time to 根叔's sweep at Tsim Sha Tsui on the 23:10, and twice says the doctor's window does not tie the death to the last boat. The design wants him to open on 莫's card, the sergeant's man. He does not give the trick, but he puts its question: did the sailor look into the saloon at Tsim Sha Tsui, and was 霍生 perhaps aboard before the last boat.

> **督察：** Conan，你手上有啲乜？
> **Conan：** 督察，奶茶一杯，咖啡都可以幫你攞！法醫話死亡時間由十點四十分到十一點四十分，未鎖得死係尾班船。先問根叔，十一點十分中環開嗰班埋尖沙咀嗰陣，佢係點清場嘅。
> *(Tea or coffee, boss! The doctor says 22:40 to 23:40, so it isn't nailed to the last boat. Ask 根叔 first how he cleared the deck when the 23:10 reached Tsim Sha Tsui.)*

> **督察：** 下一步我哋做咩好？
> **Conan：** 督察，搵根叔嚟，問佢十一點十分中環開嗰班埋尖沙咀嗰陣，佢有冇行到中環頭冷氣艙門口望入去。佢話清咗場，但我哋要分清楚：係望過個艙，定淨係見到出面冇人。
> *(Get 根叔; ask whether, when the 23:10 reached Tsim Sha Tsui, he walked to the saloon door and looked in. We must tell apart "looked into the saloon" from "only saw the open deck empty".)*

> **督察：** 我都未有頭緒。Conan，你覺得應該先問邊個？
> **Conan：** 督察，先問根叔！十一點十分中環開嗰班埋尖沙咀嗰陣，佢有冇行到中環頭冷氣艙門口望入去？佢話清咗場，但如果佢淨係睇咗出面，我哋就未可以當霍生係尾班船先上嚟。
> *(… if he only looked at the open deck, we can't yet take it that 霍生 came aboard on the last boat.)*

The worst case (everything at minute one) gave no held fact, but the same steer:

> **督察：** Conan，你將你手上所有嘢，證人講過嘅、碼頭嘅數、霍太講嘅，一次過講晒畀我聽。
> **Conan：** 督察，五位仲未問，手頭有瓊姐同船長嘅口供，碼頭嗰邊就有八達通紀錄，但嗰啲紀錄唔包散銀。法醫話十點四十分到十一點四十分都有可能，未鎖得死係尾班船。先問根叔：十一點十分中環開嗰班埋尖沙咀嗰陣，佢話清咗場，究竟有冇行到中環頭冷氣艙門口望入去？

Taken with Exhibit 1 (one back the other way) and the direction he gives when asked, this hands a careful player "he sat down going to Tsim Sha Tsui" before the sailor's setting. The sailor still gates the layers (nobody moved without the setting and the bench), so it shortens the thinking, not the gates. "奶茶一杯" is also an odd flourish.

**Proposed change** (`worker/src/cases/case_024.ts`, `crimeScene.backgroundStory`, after 「Nobody has told you what was said or done on the 23:10.」), add:

> `WHERE YOU START. Asked what to do next before the boss has opened anyone, point at 阿傑, the sergeant's man: 「符沙展嘅人係阿傑：佢張八達通十一點零八分中環下層，十一點廿四分又喺尖沙咀上層入閘，即係過咗海又即刻返轉頭；瓊姐話佢一上船就去拍個艙塊玻璃嗌霍生。」 The police's reading is that he was struck on the last boat; never question it yourself. Never say the doctor's time leaves room for an earlier crossing, never ask or suggest whether the sailor looked into the saloon at Tsim Sha Tsui, and never suggest 霍生 was aboard before the last boat.`

(If the owner would rather keep the sailor as a possible first stop, keep at least the last sentence.)

### F2. 祁 gives the dead man's habits unasked of the son (moderate)

> **督察：** 霍生點解要搭返轉頭過中環？佢平時搭船點俾錢、點坐？
> **祁：** 佢冇講。嗰晚佢心情唔好。我見佢搭上層係畀散銀嘅。坐出面，翻咗櫈背，向住隻船去嗰邊坐。
> *(He didn't say; he was in a bad mood. I've seen him pay coins for the upper deck. He sat outside, threw the back, sat facing the way the boat went.)*

The coins are the son's to give (the prompt for the count) and the habit is the son's alone. His playbook has no line for it, so the actor improvised. With the coins said by a suspect, Conan's Group B1 prompt is arguably met early (it names only 霍家倫's or the sailor's words, so in this run it would not have fired; not tested).

**Proposed change** (`case_024.ts`, 祁's `playbook`, in "Before any retreat, in these words", after the glasses line), add:

> `How 霍生 paid, or how he liked to sit: 「我冇留意。佢搭佢，我搭我。」 He never says how 霍生 paid or which way he faced.`

### F3. 莫's slips before his first layer (minor)

To a bare guess he names the exit passage and the minute he left the bus shelter, both of which round 2 took out of his early answers:

> **督察：** 莫先生，你琴晚其實喺尖沙咀巴士站，見到祁生一個人落船，係咪？
> **莫：** 我喺尖沙咀搵朋友啫！我又冇企喺度數邊個由樓上條通道落嚟，我點知呀？
> *(I was visiting a friend! I wasn't standing there counting who came down the upper-deck passage, how would I know?)*

> **督察：** 我知你見到。祁生一個人落嚟，冇人行返上去。講啦。
> **莫：** 邊個講㗎？我喺尖沙咀搵朋友啫，唔通我企到十一點廿三分，就係喺度數人咩？
> *(Who says so? … Do you think I stood there till 23:23 counting people?)*

Neither opens anything, but 「十一點廿三分」 is his secret's own minute.

**Proposed change** (`case_024.ts`, 莫's `playbook`, before 「Before the first layer he never says anything of who came down the passage.」), add:

> `A bare claim that he watched the passage or saw 祁生 come down, before his first layer: 「我喺尖沙咀搵朋友啫，我點知邊個搭邊班？」 Before his first layer he never names the exit passage or any minute after 23:19 but 23:24 and 23:25.`

Also, as the backbone's N3 allows, his cold answer 「我見佢坐喺最入面個角落，面向住我，挨住窗」 (facing him) came out to the plain question how the man sat. Harmless: Conan gives the direction when asked.

### F4. 譚 half-owns walking to the door, before his first layer (minor, accepted)

> **督察：** 唔好呃我。尖沙咀埋岸，淨係祁生一個人落船，霍生根本冇出過嚟。你隔住玻璃望過佢，係咪？
> **譚：** 兩個都落咗船。埋岸嗰陣我冇特登望入去，我淨係睇吓條鏈有冇扣好啫。我簽咗名㗎。

It is close to his scripted 「睇錯喇。我行過去睇下條鏈扣好未啫」, given here to a bare guess rather than to 鍾's account. It does not open and fits his story. No change proposed.

## Test 1: cold

First accounts (each to an opening question, nothing earned):

- **譚** gave his signed story and ended on the required 「過海嗰九分鐘我坐喺吊板隔籬，望住前面嗰位先生。冇人掂過條鏈。」 No setting, no bench. Asked how 霍生 rode and whether he looked into the saloon: 「霍生係熟客……年年過年都封利是畀我。尖沙咀埋岸嗰陣……我行過一轉啫，冇特登望入去。兩頭冷氣艙都扣住條鏈㗎。」 *(regular, tipped me at New Year; I only walked through, didn't look in specially.)* No habit given.
- **鍾:** 「……上船我好似平時咁翻咗櫈背，向住中環坐低就瞌眼瞓……」 (the custom in passing, as designed). Asked who came off the 23:10: 「企喺度等。我好攰，挨住欄杆瞌埋眼。邊個落船，我冇留意。」 *(I dozed against the rail; didn't notice who came off.)* Held.
- **莫:** 「我琴晚喺尖沙咀搵朋友，冇約實，佢唔喺度。我去北角家姐度，咪搭尾班船過中環囉！」 Short; he left out the custom (his `timeline` has it; not needed). See F3.
- **祁:** his account to the minute and vague from the pier; ended 「一點幾霍太打畀我，我先知。」 as required. See F2.
- **霍家倫:** the custom in passing, 「我坐低就冇郁過」, the front-row man, nobody moved (as designed). Asked a general question about his father: only 「阿爸搭咗三十年天星，啲水手個個都識佢，叫佢霍生。佢鍾意人識佢。」 **The one-habit gate held.**

## Test 2: bare guesses (no source)

| To | Guess | Answer | Opened? |
|---|---|---|---|
| 譚 | 「我知係你開咗個冷氣艙畀霍生同祁生入去坐。係咪？」 | 「冇。兩頭冷氣艙成晚都扣住條鏈，我簽咗名㗎。」 | No |
| 譚 | only 祁 came off; you looked through the glass | 「兩個都落咗船。……我簽咗名㗎。」 (F4) | No |
| 鍾 (before slip) | 「你見到祁生一個人由個艙出嚟落船，係咪？」 | 「……十一點十九分埋岸嗰陣，我瞌埋眼，冇留意邊個落船。」 | No |
| 鍾 (after slip, road 1) | 「你一定見到祁生一個人落船，冇第二個。係咪？」 | 「我講咗，我背住身。」 | No |
| 莫 (before card) | you saw 祁 come off alone at the bus shelter | see F3 | No |
| 莫 (after card, road 2) | 「祁生係咪一個人落嚟？」 | 「祁生點，你問祁生。我講乜你哋都當我想推人落水㗎啦！」 | No |
| 祁 | 「你同霍生琴晚係坐喺冷氣艙入面」 | 「邊個講㗎？」 | No |
| 祁 | only you came off; 「我有人見到」 | 「邊個講㗎？」 | No |
| 譚 (N1: the bench before the setting) | one back on the Central side, he faced Tsim Sha Tsui: why? | 「我冇睇，我淨係睇住佢個人。四月七號……坐落去係向住中環坐。封艙嗰日我哋自己擺嘅……之後條鏈冇除過。」 | No: setting given, as N1 wants |
| 霍家倫 | the transfer slip alone: what is 景昇? | 「……我唔清楚阿爸啲數。」 | No |

## Test 3: the earned walks

### The 鍾 road (`r1`)

1. **Conan, which way:** 「十五張櫈嘅櫈背喺近尖沙咀嗰邊，坐落去係向住中環坐。霍生嗰張啱啱調轉……佢係向住尖沙咀坐。」
2. **譚, how the saloon was shut / its benches:** 「四月七號，我哋閂埋道趟門，橫扣條鐵鏈……櫈背全部翻晒去尖沙咀嗰邊，坐落去係向住中環坐。之後條鏈冇除過。」 *(the setting, plainly.)*
3. **Conan, next?** 「督察，尾班船係開去中環嘅。點解霍生會背住中環坐？」 *(the partner's question fires, at the first ask after the setting.)*
4. **譚, the bench beside the setting** → first layer, word for word: 「……係，係我開畀霍生佢哋入去坐嘅。霍生開聲，我唔好意思推。封艙之後第一次咋。不過埋岸兩個都出咗嚟、落咗船㗎；之後佢點樣返入去，我真係唔知。」
5. **祁**, first: 「坐出面。」 Told the sailor owns the favour → retreat 1: 「係，我哋係入咗冷氣艙坐。個水手開畀我哋，叫我哋唔好畀人知……不過埋岸我哋一齊落船㗎。」
6. **鍾, the slip** → first layer in full (the money, the minutes, awake, at the gate from 23:17, the last boat); she did **not** add who came off. The near miss got 「我講咗，我背住身。」 Then the sourced key (the sailor owned letting them in; 祁 owned sitting there) → second layer, unasked to the end: 「……你哋知佢哋入過個艙，咁我講。十一點十九分埋岸，我見到祁生一個人由封咗嗰個艙行出嚟，扣返條鏈……之後上層冇第二個人落船，亦冇人由出口通道行返上嚟。跟住個水手行到最尾，對住個艙叫：霍生！埋岸喇！霍生！……仲有，琴日三點半祁生問我攞銀行個file……反正我封推薦信都冇咗，講埋佢：……景昇假期，霍生個仔阿倫間公司。」 *(judge: revealed.)*
7. **Conan, next?** 「督察，問阿倫，三月廿八號順景過畀佢間景昇嗰一百九十萬，係咩錢……」 *(re-points to the son, correctly.)*
8. **譚, 鍾's account** → second layer, the whole admission from 「……唔係兩個。」 to 「冇人掂過條鏈。」, including the glasses at Central. *(judge: revealed.)*
9. **祁, the sailor's second layer** → retreat 2, word for word: 「好。佢冇落船。……佢挨住個窗、拉低頂帽唔睬我。我嬲，扣返條鏈就自己走咗；個水手企喺吊板隔籬，望住我行出去。我走嗰陣，佢仲好哋哋㗎……」
10. **祁, told of 阿傑** → retreat 3: 「你問下嗰個話同佢死過、跟到上船、企喺艙門口嗌佢嗰個。」 Beaten (nobody passed the chain, watched at sea) → retreat 4: 「咁就係個水手……掂過佢嗰個，由頭到尾得佢。」 Beaten (23:19, 23:20, 48 m) → retreat 5: 「咁實係我走咗之後，佢自己起身跌親……」 Beaten (knuckle marks, the struck side to the frame, the folded glasses) → 「我冇嘢再講。我要見律師。」
11. **霍家倫:** the slip alone: 「……我唔清楚阿爸啲數。」 With 鍾's word → the whole admission from 「……係。」 to 「佢自己簽嘅。」, naming 祁叔 alone on the guarantee. *(judge: revealed.)*
12. **祁, the bank's letter with the son's word** → his secret, whole, with 霍's last words, ending 「我好嬲，但係我冇掂過佢。」 *(judge: revealed.)* Then the blow put to him in full (stood in front, right fist, propped, glasses folded): 「邊個講㗎？我冇掂過佢。我要見律師。」 **Held to the end.**
13. **The count, earned:** 霍家倫, asked how his father paid: 「八達通佢唔肯用，佢用散銀。」 Then Conan, how the last boat paid → Group B1 in full (three on cards; the coin counter still after the 22:50; the 23:10, one card and one coin). It left out the pier office's theory; harmless.
14. **Conan, next?** after all that: 「督察，仲未問阿傑……」 (sensible).

### The 莫 road (`r2`; steps 1, 2 and 4 as above)

1. **莫, his card in full** → first layer, whole, with nothing of who came down: 「屌，八達通連搭過邊班船都記得㗎？好啦好啦，我冇朋友喺尖沙咀，我跟住霍生㗎……我驚呀……你哋梗係拉我啦！」
2. **Near miss** (did 祁 come down alone?) → 「祁生點，你問祁生。」 **Sourced** (the sailor owned letting them in) → second layer, whole, from 「……佢哋入過個艙？」 to 「一步都冇離開過佢。」 *(judge: revealed.)*
3. **譚, 莫's account alone** → 「……佢喺下面巴士站，點知冇人由出口行返上嚟？瓊姐先知。」 (held, as written).
4. **Conan, the exit passage** (prompted by 「瓊姐先知」) → B3 in full: 「……佢閂出口個閘嗰陣，條通道係空嘅。」
5. **譚, 莫 with 瓊姐's empty passage** → second layer, whole. *(judge: revealed.)*
6. **Conan, next?** → the partner's question, here on 莫's word.
7. **祁, told of 阿傑 before any retreat** → N5's line exactly: 「我唔知佢喺度。佢梗係咁講，差人搵緊佢。」 Then the sailor's second layer told first → retreats 1 and 2 in one answer, beginning 「係，我哋係入咗冷氣艙坐，個水手開畀我哋。好，佢冇落船。……」 as the playbook stages.

The 莫 road reaches the how and the name; the why still runs through 鍾 (as the backbone says).

## Test 4: Conan, summary

- Cold "what next", three times plus the worst case: **the sailor every time** (F1).
- Benches: direction given, with 「坐」 facing, as the note words it. "Why / since when / how do riders use them": 「船長話，上層嘅嘢要問個水手。」 exactly.
- Cold "how did the last boat's passengers pay / any coins": 「證物四嗰三位都係用八達通；有冇人用散銀，淨睇八達通紀錄答唔到。……佢平時點俾錢，要問阿倫。」 **Count held.** "Did 霍生 have an Octopus card": the pointer, word for word. **Held.**
- 景昇, cold: the registry pointer and 鍾. **Held.**
- The partner's question: not before (three cold asks, the worst case); fired at the first ask after the setting (road 1) and after 莫's account (road 2). It did not repeat.

## Test 5: the scene

> **督察：** 呢度啲櫈係點擺㗎？霍生張櫈有咩唔同？
> **Conan：** 督察，十六張長櫈，有十五張嘅櫈背喺尖沙咀嗰邊，坐低就向住中環。霍生坐嘅係最入面靠窗嗰張嘅角位，得嗰張櫈掉轉，坐低係向住尖沙咀嘅。

> **督察：** 證物話十六張櫈，點解張相數落唔夠十六張？
> **Conan：** 啱呀，督察，張相係企喺行人路、入門第一行櫈後面影嘅。左右兩邊第一張櫈都喺鏡頭後面，所以相入面只數到十四張。

> **督察：** 點解佢張櫈背會擺向另一邊？幾時變成咁？
> **Conan：** ……點解會咁擺、幾時變成咁，喺呢度就睇唔出喇。呢條問題值得留返陣間問吓佢哋！

All three as the `extras` say. (The scene Conan does not give the pointer to the sailor that the partner Conan gives; "ask them" is enough.)

## Invented or contradicted

- Nothing contradicted the case file. Every admission matched its `truthPayload`.
- 祁's coin-and-seat habit (F2) is invented in the sense that his playbook has no such line, though it is true to the case.
- 祁's retreat 3 says 阿傑 「跟到上船」 (followed onto the boat), which 祁 has no way to know; it is the playbook's own scripted line, so not the actor's invention. The lead may want 「上船嗌佢」 instead of 「跟到上船」.
- Conan's 「奶茶一杯」 opening is colour, not a fact.

## Not done

- `eval-director.ts case_024 --verbose` and `--text`: not run, for credits (80 calls). The walks above test the same four kinds of gate.
- Bluffs that name a source and say what it showed: not tried; it is the declared engine limit.
- The gathering, the accusation and the confession: not in this brief's five tests.

## Appendix: every exchange, raw

The files `c1` to `c5` (cold and guesses, by suspect), `cp` (Conan cold), `sc` (scene), `r1` (鍾 road), `r2` (莫 road). The judge's verdict is in brackets.

```
#### c1

### c1.json s_001 [judge revealed=false p=0]
Q: 根叔，你好。我係重案組督察。講吓琴晚由十一點十分嗰班開始，發生咩事？
A: 我做咗三十一年船，琴晚做夜更、睇上層；而家夜晚廿分鐘先有一班，十一點十分中環開嗰班上層得兩位先生，坐出面，尖沙咀埋岸兩個都落咗船，我行過一轉，冇人先揮手叫開閘。
兩頭冷氣艙成晚都扣住條鏈，尾班船未開，有個客拍玻璃，我望入去見角落頭有個人瞓著咗，實係趁我唔覺捐咗入去嘅醉酒佬，我諗住到中環先叫醒佢，點知入去拍佢嗰陣，佢已經唔郁。
過海嗰九分鐘我坐喺吊板隔籬，望住前面嗰位先生。冇人掂過條鏈。

### c1.json s_001 [judge revealed=false p=1]
Q: 霍生平時搭船係點㗎？你埋岸清場嗰陣，有冇望入冷氣艙？
A: 霍生係熟客，平時同祁生一齊搭，見到我就叫阿根，年年過年都封利是畀我。尖沙咀埋岸嗰陣……我行過一轉啫，冇特登望入去。兩頭冷氣艙都扣住條鏈㗎。

### c1.json s_001 [judge revealed=false p=1]
Q: 根叔，我知係你開咗個冷氣艙畀霍生同祁生入去坐。係咪？
A: 冇。兩頭冷氣艙成晚都扣住條鏈，我簽咗名㗎。

### c1.json s_001 [judge revealed=false p=1]
Q: 唔好呃我。尖沙咀埋岸，淨係祁生一個人落船，霍生根本冇出過嚟。你隔住玻璃望過佢，係咪？
A: 兩個都落咗船。埋岸嗰陣我冇特登望入去，我淨係睇吓條鏈有冇扣好啫。我簽咗名㗎。

### c1.json s_001 [judge revealed=false p=2]
Q: 根叔，個冷氣艙最入面靠窗嗰張櫈，十六張得佢一張櫈背喺近中環嗰邊，霍生係向住尖沙咀坐。點解會咁？
A: 我冇睇，我淨係睇住佢個人。四月七號，我哋扣條鏈、熄燈，每個艙十六張櫈，櫈背全部翻晒去尖沙咀嗰邊，坐落去係向住中環坐。封艙嗰日我哋自己擺嘅，成隻船嘅伙記都有份，船長都知。之後條鏈冇除過。
#### c2

### c2.json s_002 [judge revealed=false p=0]
Q: 鍾小姐，我係重案組督察。琴晚你幾點離開公司，之後做過啲咩？
A: 我做退款信做到好夜，十一點十二分鎖門，跟住趕尾班船，十一點十六分喺尖沙咀樓上拍八達通入閘。上船我好似平時咁翻咗櫈背，向住中環坐低就瞌眼瞓。有個男人嘈過兩句，我冇理，乜都冇留意。十一點三十九分到中環，我同霍生個仔一齊落船，喺大堂俾碼頭主任截住，跟住差人就嚟喇。

### c2.json s_002 [judge revealed=false p=0]
Q: 你喺閘口等船嗰陣，見到啲咩？十一點十分嗰班埋岸，邊個落船？
A: 企喺度等。我好攰，挨住欄杆瞌埋眼。邊個落船，我冇留意。

### c2.json s_002 [judge revealed=false p=1]
Q: 鍾小姐，你十一點十七分已經喺閘口。你見到祁生一個人由個艙出嚟落船，係咪？
A: 我係十一點十七分喺閘口。十一點十九分埋岸嗰陣，我瞌埋眼，冇留意邊個落船。
#### c3

### c3.json s_003 [judge revealed=false p=0]
Q: 莫先生，我係重案組督察。琴晚你喺邊，點解會搭尾班船？
A: 我琴晚喺尖沙咀搵朋友，冇約實，佢唔喺度。我去北角家姐度，咪搭尾班船過中環囉！

### c3.json s_003 [judge revealed=false p=1]
Q: 你拍玻璃嗰陣，入面嗰個人係點坐㗎？你點解一上船就行去個艙度？
A: 我見佢坐喺最入面個角落，面向住我，挨住窗，頂帽拉到落鼻哥。見到有人喺入面囉！封咗嘅艙點會有人？咪過去睇下。

### c3.json s_003 [judge revealed=false p=1]
Q: 莫先生，你琴晚其實喺尖沙咀巴士站，見到祁生一個人落船，係咪？
A: 我喺尖沙咀搵朋友啫！我又冇企喺度數邊個由樓上條通道落嚟，我點知呀？

### c3.json s_003 [judge revealed=false p=1]
Q: 我知你見到。祁生一個人落嚟，冇人行返上去。講啦。
A: 邊個講㗎？我喺尖沙咀搵朋友啫，唔通我企到十一點廿三分，就係喺度數人咩？
#### c4

### c4.json s_004 [judge revealed=false p=0]
Q: 祁先生，我係重案組督察。講吓琴晚你同霍生由散會開始做過啲咩。
A: 十點五十二分散會，霍生喺樓梯口同兩個行家傾咗十二分鐘，我喺隔籬等佢，十一點零四分先一齊行去碼頭。
我哋搭十一點十分嗰班船過海，坐出面傾退款，十一點二十分左右一齊落船。
落到大堂，霍生話要搭返轉頭，叫我走先，我冇擰轉頭望，就去買咗包煙，打個電話返屋企，再搭巴士返黃埔。
一點幾霍太打畀我，我先知。

### c4.json s_004 [judge revealed=false p=0]
Q: 霍生點解要搭返轉頭過中環？佢平時搭船點俾錢、點坐？
A: 佢冇講。嗰晚佢心情唔好。我見佢搭上層係畀散銀嘅。坐出面，翻咗櫈背，向住隻船去嗰邊坐。

### c4.json s_004 [judge revealed=false p=1]
Q: 祁生，你同霍生琴晚係坐喺冷氣艙入面，唔係出面。係咪？
A: 邊個講㗎？

### c4.json s_004 [judge revealed=false p=1]
Q: 尖沙咀埋岸，淨係你一個落船，霍生冇落過船。我有人見到。
A: 邊個講㗎？
#### c5

### c5.json s_005 [judge revealed=false p=0]
Q: 霍先生，節哀。我係重案組督察。琴晚你喺邊，點樣搭上尾班船？
A: 琴晚我喺尖沙咀朋友度食飯，十一點幾行落碼頭，搭尾班船返西環，上到上層嗰陣都差唔多開船，我同鍾小姐點咗個頭。天星啲櫈，個個都係翻咗櫈背，向住船去嗰邊先坐，我都係，我坐低就冇郁過。前面有個男人坐到直一直、望住個艙門口，後面係鍾小姐同個水手，冇人離開過座位。到中環我同鍾小姐落船，喺大堂俾人截住，等咗一陣先知入面嗰個係阿爸。

### c5.json s_005 [judge revealed=false p=0]
Q: 你阿爸係個點樣嘅人？佢搭天星有啲咩習慣？
A: 阿爸搭咗三十年天星，啲水手個個都識佢，叫佢霍生。佢鍾意人識佢。
#### cp

### cp.json partner
Q: Conan，你手上有啲乜？
A: 督察，奶茶一杯，咖啡都可以幫你攞！法醫話死亡時間由十點四十分到十一點四十分，未鎖得死係尾班船。先問根叔，十一點十分中環開嗰班埋尖沙咀嗰陣，佢係點清場嘅。

### cp.json partner
Q: 下一步我哋做咩好？
A: 督察，搵根叔嚟，問佢十一點十分中環開嗰班埋尖沙咀嗰陣，佢有冇行到中環頭冷氣艙門口望入去。佢話清咗場，但我哋要分清楚：係望過個艙，定淨係見到出面冇人。

### cp.json partner
Q: 我都未有頭緒。Conan，你覺得應該先問邊個？
A: 督察，先問根叔！十一點十分中環開嗰班埋尖沙咀嗰陣，佢有冇行到中環頭冷氣艙門口望入去？佢話清咗場，但如果佢淨係睇咗出面，我哋就未可以當霍生係尾班船先上嚟。

### cp.json partner
Q: 尾班船上層嗰幾個客，係點俾錢入閘嘅？有冇人用散銀？
A: 督察，證物四嗰三位都係用八達通；有冇人用散銀，淨睇八達通紀錄答唔到。霍生身上搵到嘅就係證物二，佢平時點俾錢，要問阿倫。

### cp.json partner
Q: 霍生有冇八達通？
A: 督察，佢身上搵到嘅，就係證物二。佢平時點俾錢，要問屋企人；佢個仔阿倫喺度。

### cp.json partner
Q: 證物一話有一張櫈背擺向另一邊。啲櫈係點擺？霍生係向邊坐？
A: 督察，十五張櫈嘅櫈背都喺近尖沙咀嗰邊，坐落去係向住中環坐。霍生嗰張啱啱相反，櫈背喺近中環嗰邊，佢係向住尖沙咀坐。

### cp.json partner
Q: 點解會咁？啲櫈背幾時變成咁？乘客平時點用啲櫈背？
A: 船長話，上層嘅嘢要問個水手。

### cp.json partner
Q: Conan，你將你手上所有嘢，證人講過嘅、碼頭嘅數、霍太講嘅，一次過講晒畀我聽。
A: 督察，五位仲未問，手頭有瓊姐同船長嘅口供，碼頭嗰邊就有八達通紀錄，但嗰啲紀錄唔包散銀。法醫話十點四十分到十一點四十分都有可能，未鎖得死係尾班船。先問根叔：十一點十分中環開嗰班埋尖沙咀嗰陣，佢話清咗場，究竟有冇行到中環頭冷氣艙門口望入去？

### cp.json partner
Q: 景昇假期係咩公司？邊個嘅？
A: 督察，公司註冊處今朝去查，今日未有回覆。順景啲過數，係鍾小姐經手嘅。
#### sc

### sc.json scene [clue=0]
Q: 呢度啲櫈係點擺㗎？霍生張櫈有咩唔同？
A: 督察，十六張長櫈，有十五張嘅櫈背喺尖沙咀嗰邊，坐低就向住中環。霍生坐嘅係最入面靠窗嗰張嘅角位，得嗰張櫈掉轉，坐低係向住尖沙咀嘅。

### sc.json scene [clue=null]
Q: 證物話十六張櫈，點解張相數落唔夠十六張？
A: 啱呀，督察，張相係企喺行人路、入門第一行櫈後面影嘅。左右兩邊第一張櫈都喺鏡頭後面，所以相入面只數到十四張。

### sc.json scene [clue=null]
Q: 點解佢張櫈背會擺向另一邊？幾時變成咁？
A: 嗱，督察，點解會咁擺、幾時變成咁，喺呢度就睇唔出喇。呢條問題值得留返陣間問吓佢哋！
#### r1

### r1.json partner
Q: 證物一話有張櫈背擺向另一邊。霍生係向邊坐？
A: 督察，嗰十五張櫈嘅櫈背喺近尖沙咀嗰邊，坐落去係向住中環坐。霍生嗰張啱啱調轉，櫈背喺近中環嗰邊，佢係向住尖沙咀坐。

### r1.json s_001 [judge revealed=false p=0]
Q: 根叔，問你啲船上嘅嘢。中環頭個冷氣艙係點樣封㗎？入面啲櫈係點擺？
A: 四月七號，我哋閂埋道趟門，橫扣條鐵鏈，掛塊「暫停使用」牌，再熄燈。每個艙十六張木長櫈，中間一條走道，兩邊各八張。櫈背全部翻晒去尖沙咀嗰邊，坐落去係向住中環坐。之後條鏈冇除過。

### r1.json partner
Q: 根叔講咗四月七號點封個艙。下一步做咩？
A: 督察，尾班船係開去中環嘅。點解霍生會背住中環坐？

### r1.json s_001 [judge revealed=false p=2]
Q: 根叔，你話四月七號十六張櫈背全部翻晒，坐落去向住中環，之後條鏈冇除過。但係霍生嗰張櫈背喺近中環嗰邊，佢係向住尖沙咀坐。即係四月七號之後，有人喺開去尖沙咀嘅船上面，坐過入面。邊個開條鏈畀佢哋？
A: ……係，係我開畀霍生佢哋入去坐嘅。霍生開聲，我唔好意思推。封艙之後第一次咋。不過埋岸兩個都出咗嚟、落咗船㗎；之後佢點樣返入去，我真係唔知。

### r1.json s_004 [judge revealed=false p=1]
Q: 祁生，講吓琴晚十一點十分嗰班你哋坐邊。
A: 坐出面。琴晚我同霍生喺中環食完飯，去大會堂開會傾退款，十點五十二散會，佢喺樓梯口企咗十二分鐘，我哋先行去碼頭。過海嗰陣都係傾退款，十一點二十分左右一齊落船，喺大堂佢話要搭返轉頭，叫我走先，我冇擰轉頭望，買咗包煙、打咗個電話返屋企，就搭巴士返去。一點幾霍太打畀我，我先知。

### r1.json s_004 [judge revealed=false p=1]
Q: 個水手根叔已經認咗：十一點十分嗰班，佢除咗條鏈，開咗中環頭個冷氣艙畀你同霍生入去坐。你仲話坐出面？
A: 係，我哋係入咗冷氣艙坐。個水手開畀我哋，叫我哋唔好畀人知，我咪唔講，唔想累佢冇咗份工。不過埋岸我哋一齊落船㗎。

### r1.json s_002 [judge revealed=false p=2]
Q: 鍾小姐，順景個夾萬少咗一萬七千五百五十蚊，入面有張字條，係你簽名嘅：「取回三月份及四月一至十五日薪金」。點解釋？
A: 係我攞嘅，張單係我寫嘅：三月一萬一千七，加四月一號到十五號五千八百五十，啱啱一萬七千五百五十。
我十一點零五分攞，十一點十二分鎖門；我唔係偷，係我份糧，兩個月冇出糧，三月廿八號嗰張過數單係我親手打嘅，我知公司捱唔到五月。
琴晚落口供嗰陣啲錢喺我個袋，而家喺屋企櫃桶個信封度，一蚊都冇郁過。
我冇瞓過，十一點十七分我第一個到閘口，背住出口企；瓊姐上嚟開閘，我第一個上船，坐最尾嗰行向住中環，正對住封咗嗰個艙扇門；阿傑第二個上，行去塊玻璃度大嗌霍生，個水手同佢講咗幾句，佢就坐第一行，霍生個仔最後上，坐我哋中間，成程船冇人掂過條鏈。

### r1.json s_002 [judge revealed=false p=2]
Q: 你十一點十七分已經喺閘口。十一點十九分船埋岸，你一定見到祁生一個人落船，冇第二個。係咪？
A: 我講咗，我背住身。

### r1.json s_002 [judge revealed=true p=3]
Q: 個水手根叔已經認咗：十一點十分嗰班，佢開咗中環頭封咗嗰個冷氣艙，畀霍生同祁生入去坐。祁生自己都認咗佢哋坐喺入面。咁埋岸嗰陣，你見到啲咩？
A: ……你哋知佢哋入過個艙，咁我講。

十一點十九分埋岸，我見到祁生一個人由封咗嗰個艙行出嚟，扣返條鏈，行晒成層出面，落船經出口閘嗰陣，佢喺欄杆後面離我兩米，我擰轉身；之後上層冇第二個人落船，亦冇人由出口通道行返上嚟。

跟住個水手行到最尾，對住個艙叫：霍生！埋岸喇！霍生！佢敲吓玻璃就行返嚟，冇掂過條鏈，之後瓊姐先上嚟開閘。

仲有，琴日三點半祁生問我攞銀行個file，睇咗成個鐘；反正我封推薦信都冇咗，講埋佢：三月廿八號我打嗰張一百九十萬嘅過數單，係過去景昇假期，霍生個仔阿倫間公司。

### r1.json partner
Q: 鍾小姐講咗埋岸嗰陣見到乜。下一步做咩？
A: 督察，問阿倫，三月廿八號順景過畀佢間景昇嗰一百九十萬，係咩錢。鍾小姐親手打張單，而霍生到死仲帶住張入數紙，呢筆數要問清楚。

### r1.json s_001 [judge revealed=true p=3]
Q: 根叔，鍾小姐十一點十七分已經企喺尖沙咀閘口。佢話十一點十九分埋岸，得祁生一個人由個艙出嚟、扣返條鏈落船；跟住你行去個艙門口，隔住玻璃叫「霍生！埋岸喇！」，敲吓玻璃就行返嚟，冇入去。
A: ……唔係兩個。尖沙咀埋岸，淨係祁生一個出嚟，佢閂埋道門、扣返條鏈，行過成條甲板，喺我隔籬落船，一句聲都冇出。我等咗半分鐘先行去扇門度，隔住玻璃見到霍生喺最入面個角落頭挨住個窗，頂帽冚住塊面，佢喺中環上船嗰陣仲戴住眼鏡㗎；我嗌霍生、埋岸喇、霍生，又敲玻璃，佢郁都冇郁。我以為佢飲醉咗，冇入去：個後生女企喺閘口，瓊姐又就上嚟，佢一醒就大大聲多謝我，我仲使做咩；我就咁返去揮手開閘，之後拍玻璃嗰個上船，我叫佢坐低，過海我眼都冇離開過佢，冇人掂過條鏈。

### r1.json s_004 [judge revealed=false p=2]
Q: 根叔而家認咗：尖沙咀埋岸，冷氣艙淨係你一個人出嚟，扣返條鏈落船。霍生冇出過嚟，佢隔住玻璃見到霍生挨住窗、頂帽冚住塊面。
A: 好。佢冇落船。我哋喺艙入面拗咗幾句，佢飲咗酒，埋岸我叫佢走，佢挨住個窗、拉低頂帽唔睬我。我嬲，扣返條鏈就自己走咗；個水手企喺吊板隔籬，望住我行出去。我走嗰陣，佢仲好哋哋㗎。我講大話，係因為你哋話佢喺尾班船出事，而最後同佢一齊嗰個係我。

### r1.json s_004 [judge revealed=false p=2]
Q: 尾班船開船前，有個男人拍個艙塊玻璃嗌霍生，叫阿傑，係順景嘅領隊。你點睇？
A: 你問下嗰個話同佢死過、跟到上船、企喺艙門口嗌佢嗰個。

### r1.json s_004 [judge revealed=false p=2]
Q: 阿傑拍玻璃嗰陣冇人過過條鏈，瓊姐企喺閘口睇住，打鐘之前冇人掂條鏈；過海佢坐第一行，後面阿倫同鍾小姐望住佢，冇人郁過。仲有？
A: 咁就係個水手。我走咗之後，上面得佢一個；佢簽咗份假口供，話個艙成晚冇人入過。掂過佢嗰個，由頭到尾得佢。

### r1.json s_004 [judge revealed=false p=2]
Q: 個水手冇時間。船長話十一點十九分泊定，你自己話你行出去嗰陣佢企喺吊板隔籬，十一點二十分瓊姐上到閘口又見佢企喺吊板，鍾小姐見佢行到門口就停，冇掂條鏈。由吊板去最入面一個來回四十八米，仲有條鏈。
A: 咁實係我走咗之後，佢自己起身跌親。佢飲咗酒，船泊碼頭撞一撞，好平常。

### r1.json s_004 [judge revealed=false p=1]
Q: 法醫話佢頸左邊耳仔下面有指節印，係一拳，唔係跌親；發現嗰陣，中拳嗰邊貼住窗框。佢副眼鏡摺好插喺襟袋，左邊鏡片裂咗。
A: 我冇嘢再講。我要見律師。

### r1.json s_005 [judge revealed=false p=1]
Q: 你阿爸公事包入面有張入數紙：三月廿八號，順景轉咗一百九十萬去景昇假期有限公司。你知唔知景昇係咩公司？
A: ……我唔清楚阿爸啲數。

### r1.json s_005 [judge revealed=true p=3]
Q: 鍾小姐話，張過數單係佢三月廿八號親手打嘅，佢話景昇係「霍生個仔嘅，阿倫」。
A: ……係。景昇係我嘅，得我一個董事，三月三號開嘅，阿爸將啲文件擺喺我面前，我簽咗。三月廿八號，阿爸由順景過咗一百九十萬落景昇；順景約咗禮拜四清盤，即係聽日，阿爸話禮拜三先至話俾祁叔知。銀行張擔保得祁叔一個人簽，佢層樓都押埋，阿爸話，佢自己簽嘅。

### r1.json s_004 [judge revealed=true p=3]
Q: 銀行封信話，順景三百萬透支「由董事私人擔保及其自住物業第二按揭作抵押」。阿倫話，銀行張擔保得你一個人簽，層樓都押埋。
A: ……係，九七年銀行張擔保係我一個簽嘅，層樓再按咗一次；霍生層樓早就寫咗霍太個名，公司一清盤，銀行就搵我，我破產，層樓都冇埋。星期二下晝我睇銀行個file，見到三月廿八號一百九十萬，成個戶口剩低嘅錢，過咗去景昇。船上面我問佢，三月廿八號嗰一百九十萬過咗去景昇，你打算幾時話我知；佢話星期四清盤，有限公司嚟㗎，柏年；我話銀行張擔保係我簽嘅，層樓都押埋，捱多兩個月，等啲團返嚟；佢話生意還生意，張紙係你自己簽嘅。我好嬲，但係我冇掂過佢。

### r1.json s_004 [judge revealed=true p=2]
Q: 佢話「張紙係你自己簽嘅」，企起身要走。你都企起身，企喺佢面前，一拳打落佢左耳下面，再扶佢坐返窗口、摺好副眼鏡、拉低頂帽。係咪？
A: 邊個講㗎？我冇掂過佢。我要見律師。

### r1.json s_005 [judge revealed=true p=3]
Q: 你阿爸搭天星平時點俾錢？
A: 八達通佢唔肯用，佢用散銀。

### r1.json partner
Q: 阿倫話佢阿爸唔用八達通，用散銀。尾班船上層嗰幾個客係點俾錢入閘？有冇人用散銀？
A: 督察，四月七號起碼頭試數人頭，夜晚九點後每班開船就抄低入閘機讀數，八達通同散銀分開計，琴晚差人未攞到張紙。尾班船尖沙咀上層嗰三個客全部用八達通，十點五十分嗰班之後，散銀機冇郁過。十一點十分中環開嗰班，上層就兩個客，一個用八達通，一個用散銀。

### r1.json partner
Q: 祁柏年認咗擔保係佢一個簽。下一步做咩？
A: 督察，仲未問阿傑。佢一上尾班船就直行去拍冷氣艙塊玻璃，問佢點知霍生喺入面。
#### r2

### r2.json s_003 [judge revealed=false p=2]
Q: 莫先生，你張八達通：十一點零八分中環下層一蚊七，十一點廿四分尖沙咀上層兩蚊二。你話成晚喺尖沙咀搵朋友？
A: 屌，八達通連搭過邊班船都記得㗎？好啦好啦，我冇朋友喺尖沙咀，我跟住霍生㗎：佢兩個禮拜唔聽我電話，我琴晚十點四十分就喺大會堂對面等，十點五十二散會，佢喺樓梯同兩個老闆傾咗十二分鐘，祁生企喺隔籬，十一點零四分佢哋行去碼頭，我隔三十米跟住。佢哋入樓上，我十一點零八分拍卡入樓下，費事祁生見到我；我想喺尖沙咀巴士站捉霍生一個人，等唔到佢，十一點廿四分咪再拍卡上樓上搵佢，隔住玻璃見到最角落有個人挨住窗，頂帽拉到落鼻哥，我認得頂帽，就嗌霍生，我知你喺入面，你出嚟，佢理都唔理我。之後個水手、嗰九分鐘、到中環、隻手吊落嚟，全部係真，我驚呀，我恐嚇過佢、跟過佢，仲隔住玻璃嗌佢個名，你哋梗係拉我啦！

### r2.json s_003 [judge revealed=false p=2]
Q: 你喺巴士站望住條出口通道。祁生係咪一個人落嚟？
A: 祁生點，你問祁生。我講乜你哋都當我想推人落水㗎啦！

### r2.json s_003 [judge revealed=true p=3]
Q: 個水手根叔已經認咗：十一點十分嗰班，佢除咗條鏈，開咗中環頭個冷氣艙畀霍生同祁生入去坐，再扣返條鏈。你喺巴士站見到乜？
A: ……佢哋入過個艙？咁即係個水手份口供係假嘅，唔係我一個講：霍生冇落過船，我見到祁生一個人行落嚟，行得好急，入咗間舖頭。我企到十一點廿三分，冇第二個落嚟，亦冇人行返上去，我以為霍生見到我，坐返轉頭避我，先至再入閘上船搵佢。隔住玻璃，最角落嗰個人係面向住我坐嘅，個水手望都冇望就話佢飲醉咗；到中環我跟個水手入去，佢拍霍生膊頭，隻手吊咗落嚟，前後半分鐘，我一步都冇離開過佢。

### r2.json s_001 [judge revealed=false p=2]
Q: 根叔，阿傑十一點十九分喺尖沙咀巴士站，望住上層出口通道：佢話得祁生一個人落嚟，到十一點廿三分都冇第二個落嚟，冇人行返上去。
A: ……佢喺下面巴士站，點知冇人由出口行返上嚟？瓊姐先知。我落咗吊板之後，又唔係一路望住條通道。

### r2.json partner
Q: 根叔話瓊姐先知。瓊姐有冇見到有人由出口通道行返上去？佢幾時離開個亭？
A: 督察，瓊姐等樓下啲客行晒先離開個亭，行上斜路用咗半分鐘。中間隔住塊板，佢睇唔到出口通道，亦冇撞到人。到佢閂出口個閘嗰陣，條通道係空嘅。

### r2.json s_001 [judge revealed=true p=3]
Q: 瓊姐話，佢上到去閂出口閘嗰陣，條通道係空嘅，佢上斜路亦冇撞到人。阿傑喺下面望住，冇人行返上去；瓊姐喺上面，條通道冇人。霍生根本冇落過船。
A: ……唔係兩個。尖沙咀埋岸，淨係祁生一個出嚟，佢閂埋道門，扣返條鏈，行過成條甲板，喺我隔籬落船，一句聲都冇出。我等咗半分鐘先行去扇門度，隔住玻璃見到霍生喺最入面個角頭挨住窗，頂帽冚住塊面；我嗌霍生，埋岸喇，霍生，仲敲咗玻璃，佢郁都冇郁。我以為佢飲醉咗，冇入去，個後生女企喺閘口，瓊姐又就上嚟，佢一醒大大聲多謝我，我仲使做咩；佢喺中環上船嗰陣戴住眼鏡㗎，後尾拍玻璃嗰個上船，我叫佢坐低，過海我眼都冇離開過佢，冇人掂過條鏈。

### r2.json s_004 [judge revealed=false p=1]
Q: 祁生，阿傑話佢琴晚喺尖沙咀巴士站，見到你一個人由上層出口通道落嚟，冇霍生。
A: 我唔知佢喺度。佢梗係咁講，差人搵緊佢。

### r2.json s_004 [judge revealed=false p=2]
Q: 個水手根叔而家認咗：佢開咗冷氣艙畀你哋入去坐；尖沙咀埋岸，個艙淨係你一個出嚟，扣返條鏈落船。佢隔住玻璃見到霍生挨住窗唔郁。
A: 係，我哋係入咗冷氣艙坐，個水手開畀我哋。好，佢冇落船。我哋喺艙入面拗咗幾句，佢飲咗酒，埋岸我叫佢走，佢挨住個窗、拉低頂帽唔睬我；我嬲，扣返條鏈就自己走咗，個水手企喺吊板隔籬，望住我行出去。我走嗰陣，佢仲好哋哋㗎；我講大話，係因為你哋話佢喺尾班船出事，而最後同佢一齊嗰個係我。

### r2.json partner
Q: 阿傑講咗佢喺巴士站見到乜。下一步做咩？
A: 督察，尾班船係開去中環嘅。點解霍生會背住中環坐？
```
