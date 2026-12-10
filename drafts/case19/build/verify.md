# Case 19, 「有冤报冤」: verification of `worker/src/cases/case_019.ts`

I read the case file line by line against `backbone.md`. I used "For the case-file writer: copy from here", "Decided by the owner" and "Changes after round 4". I did not use "History". I also read `briefs/public.md`, `briefs/exhibits.md`, the six private files, the five testimonies, `build/casefile-notes.md`, the end of `build/looks.md`, and the parts of `worker/src/prompts.ts`, `worker/src/types.ts`, `worker/src/index.ts` and `game/src/screens/Board.tsx` that show where each field goes. Hotspot `yaw`/`pitch` numbers are ignored, as instructed. Line numbers refer to the file as it stood when I read it.

## Verdict

The case can be solved and is faithful to the draft. The chain, the gates, the near misses, the clock, the register, the owner's two decisions and the scene ruling are all right. One fault is serious. **`secret` is sent to the browser when a suspect breaks (`index.ts:190`) and printed in the player's notes (`Board.tsx:296`).** 丁顺's secret field ends 「杀人不是他的秘密，他永不承认」, which tells the player the killer the moment Ding breaks. The other four secrets also carry builders' notes into the player's notes. Beyond that there are four other medium faults and nine small ones.

Counts: **high 1, medium 5, low 9.**

## What was checked and is right

- **Clock.** Every time-word in `introText`, `commonKnowledge`, `backgroundStory`, the exhibits, every `globalTimeline` event, every timeline, truthPayload and playbook, the opening and the finale agrees with the sacred timeline: 三更三点 patrol, 三更五点 Lu's lamp out, 四更一点 snoring, Jiang's candle and Qin's handover, 四更二点 Ma and Ding leave, the count and killing between 四更二点 and 四更三点, 四更三点 stroke, Ding out, Lei half-woken, Fan out, well and patrol 四更三点过后, return before 四更四点, then 卯初, 卯正, 辰初 and 巳初. There are no bare points in speech, apart from one in a playbook (fault L3). Voices are told 天刚亮/早上/上午. `timekeeping` (l. 226) is correct in every figure: 三更三点 11:48 PM, 三更五点 12:36 AM, 四更一点 1:00, 二点 1:24, 三点 1:48, 四点 2:12, 五点 2:36, 五更一点 3:00, and 卯初 5, 卯正 6, 辰初 7, 巳初 9. Its extra sentence on a bare 二点 matches the recogniser rule.
- **Secrets, particular for particular.** All five carry every particular of the backbone's section 1, and none drops or adds a fact. Their wording problem is fault H1/M1.
- **Retreats and slips against the secrets.** No first account, retreat, holding line or slip admits the substance of its suspect's secret. Ma's middle retreat says 「谁送来的，我不说」 and nothing of the courier. Fan's retreat 3 keeps 「西边来的一个号军，黑灯瞎火，学生没看清」. Jiang's slips break off. Ding's retreat 2 and holding line deny the courier.
- **Gates.** Each gate below is exact, says what does not count, and gives every near miss its own line:
  - 雷有福 (l. 521): the report with Guo.
  - 蒋惟谦 (l. 490): Lei's crib together with the candle at 四更一点.
  - 马老三, middle retreat (l. 613): He Qing with the drummer, or Fan's retreat 2.
  - 马老三, full account (l. 615): the seat, the bought essay, Wei's words and the 8th. The round-4 near miss is at l. 614, word for word.
  - 范睿, first layer (l. 551): Jiang's 「二十一」「二十二」「二十三」 with his tie to the 黄 row. His near misses (l. 549) are each worded as drafted.
  - 范睿, secret (l. 552): only on Ma's naming with 「怎么这么晚？……丁顺？」.
  - 丁顺 (l. 582–583): the password 「凉到心里」 is written as a near miss, 「他说什么是他的事。我是来打水的。」, and never opens him.
- **Next link given unasked.** Each opened suspect gives, in the same answer, the fact that opens the next: Lei to Jiang, Jiang to Fan, Fan to Ma, Ma to Ding and to Fan's second layer.
- **Killer's playbook.** It names every staged answer that stands after his secret is out (l. 584), and the never-says list (l. 585). The killer never admits the blow.
- **Owner's decisions.** Ma's 「就这几个字。他说『黄』还是『王』，我们南昌人嘴里一个样。可他说的是东边。」 (l. 616) is word for word and is given only when he is asked whether the address was said exactly so, once he is fully open. `partnerQuestion.ask` (l. 223) is the backbone's 「这座贡院，从龙门数起，东边第四条巷是什么字？」. Its `when` (l. 222) needs Jiang's own telling of the count and excludes a denial, a refusal or "I slept".
- **Register (Exhibit 2).** The avoided-characters line, 原文 and 今译 with 「荒（荒年的荒）」, and the east-row list 「黄、宇、宙、洪、日、月、盈、昃、辰、宿……」 are exactly as `briefs/exhibits.md` has them. So is the west list. Exhibits 1, 3, 5, 6, 7 and 9 carry every drafted fact and no more.
- **Knowledge.** No `globalTimeline` event gives a suspect the killing except Ding's own (l. 346–371, 400, 425, 451). 范睿's dawn reasoning is nowhere: his dawn event (l. 441) stops at 丁顺's face, and his playbook has only 「……学生不敢想。」. The exception is fault M2.
- **Script.** Speech is in simplified characters throughout. Traditional appears only in the 原文 of Exhibits 1 to 3, the theme and slip on Exhibit 4, and the plaque 「洪字號」 in two extras. Every playbook carries the 黄/洪 glosses and the required 「荒年的荒」. The voiced first namings of the narrator and of Conan at the scene do not (fault M3).
- **Scene.** The body is behind the curtain and is described only as 「在帘子后头」 and 「还在帘杆上」. The clerk's table stands against the south wall opposite 23 (l. 183; comment l. 120–126), per the ruling at the end of `looks.md`. `casefile-notes.md` choice 1 ("under the eave at the 洪 mouth") is stale, and the case file is right. No hotspot line interprets. For the one extra that steers, see L2.
- **Opening and finale.** The opening uses public facts only and points at nobody. The finale (l. 191–217) tells the truth in order and ends on why it could only be 丁顺.
- **Writer's other choices.** These are accepted: Qin's 「那个草包」 kept in brackets in Ding's event (l. 331), with the address quoted as the ring has it; 「东边我从来没去过」 before the break and 「以前……」 after, both as the testimony has them; the neutral relationships for 丁顺/范睿; Fan's first layer as four set paragraphs. 「头一个口子的凳子上没人」 in Ding's event (l. 346) is from `ding.private.md` and is fine.

## Faults

### H1. 丁顺's `secret` names the killer to the player (l. 571)

The secret field is printed in the player's notes when the suspect breaks. The case file reads: 「……送到明远楼井边交给东边的人。（杀人不是他的秘密，他永不承认。不算秘密：在范家做过六年长工、被辞，「东家的事，我一个做长工的不好说」；不识字，「不识」。）」

Replace the whole value with:

> 他被旧日的少爷告了偷窃，取保在外，却违了保状，雇替进场当号军；他又是夹带帮西边的送包人：四更一点从秦懋手里接了纸包和地址，送到明远楼井边交给东边的人。

Nothing is lost. The playbook already opens 「他是凶手，永不认杀人」 and already carries 「东家的事，我一个做长工的不好说」 and 「不识」.

### M1. Builders' notes in the other four `secret` fields (l. 477, 508, 539, 602)

Each ends in a 「（不算秘密……）」 note that the player will read in the notes. Every item in those notes is already in the suspect's playbook. Ma's field also opens with a frame, 「谁把纸包送到井边，他看见、听见了那人什么：」, whose first words (a packet was brought to the well) are no secret: his middle retreat gives that. Replace the four values with:

- l. 477 (蒋惟谦): 他向雷有福买了一份夹带，用遮着的蜡烛熬夜念，远远过了他说吹灯睡觉的时辰；所以有人从号口进来、一路数着号帘「二十一、二十二、二十三」、停在老先生那间、把他杀死的时候，他是醒着的。
- l. 508 (雷有福): 他向本巷的士子卖酒卖夹带；老先生看见塞在水壶底下的那份夹带，就是他卖给蒋惟谦的。
- l. 539 (范睿): 他在井边认出了送包的人，就是他家的老长工丁顺，还叫出了丁顺的名字；白玉带钩是他自己当掉的，却赌咒说是丁顺偷的；二十日过堂，他是唯一的证人。
- l. 602 (马老三): 送包到井边的是竹字号的丁顺，他看见、听见了那人的一切：四更三点过后才来，晚了，打东边屋檐底下进的亮，虽然是西边的人，提着桶，淋透，两个膝盖头上全是泥；那人的话「东边，黄字二十三号，新建范家的」和「雨大，走岔了」；还有范睿走进灯光说「怎么这么晚？……丁顺？」，以及那人瞪眼的样子。

The play-tester should then put Ma's middle retreat and Fan's retreat 3 to the judge once each. The judge no longer sees the "not secret" lists, so this confirms neither retreat is marked as a reveal.

### M2. 马老三 is given 丁顺's scrubbed knees (l. 455–459)

The event lists `['s_004', 's_005']`, but its description says 「丁顺膝盖上的泥早洗了」. Ma cannot know this. His own line is 「早上看衣裳时什么样，我不知道」, and `ma.private.md` denies him any knowledge of Ding's clothes in the morning. Replace the one event with two:

```ts
    {
      time: '早上（辰初）',
      description: '各号号军由伍长看在号口。马老三的衣裳被查看：湿透，泥水溅到膝盖。',
      witnesses: ['s_005'],
    },
    {
      time: '早上（辰初）',
      description: '各号号军由伍长看在号口。丁顺的衣裳被查看：湿透，泥水溅到膝盖；膝盖上那两块泥夜里早洗了，天亮挑水又溅了一身。',
      witnesses: ['s_004'],
    },
```

### M3. The voiced first namings of 洪 and 黄 are not glossed (l. 10, 107, 112, 132)

`introText` is read aloud by the narrator (`narrationText`, prompts.ts l. 632). So are the opening's `say` lines. Conan says the scene `greeting` word for word. All three name 洪 and 黄, the confusable pair, without the gloss. The writer's note 4 is mistaken: paragraph 2 of the briefing puts 「洪字号号军雷有福」 and 「黄字号号军马老三」 in one breath.

- **l. 10**, `introText` paragraph 2. Replace with:
  > 今天八月初十，头场交卷的日子。天刚亮，老生员陆守臣，六十四岁，被发现吊死在洪字二十三号，洪水的洪。监临批定：是被人勒死的（物证一）。看押五人：隔壁洪字二十二号的生员蒋惟谦，傍晚跟老先生吵过，老先生扬言明早禀告巡绰官；洪字号号军雷有福，四更三点巡夜时坐着睡着了，也挨了同一顿骂；士子范睿，四更三点在明远楼后被拿，怀揣一个油纸包，不报号数，在提调处押了一夜；还有黄字号的号军马老三，黄颜色的黄，和竹字号的号军丁顺，四更三点都不在号口，在楼下井边。
- **l. 107**, opening panel 4 `say`:
  > 初十天刚亮，号军挑水进了洪字号，洪水的洪。他掀开二十三号的帘角，喊了一声：「吊死鬼！」老生员陆守臣，吊在自己的帘杆上。
- **l. 112**, opening panel 5 `say`:
  > 医官验过，监临大人批下来：是被人勒死的，并非鬼祟。看押五人：隔壁的生员，洪字号的号军，楼后被拿的士子，还有两个半夜离了号口的号军，竹字号的，和黄字号的，黄颜色的黄。
- **l. 132**, `greeting`:
  > 这就是洪字二十三号，洪水的洪，头儿。尸身没人动过，在帘子后头；书吏的小桌靠着对面的南墙。您四处看看，或者直接问我。

### M4. "包皮" on Exhibit 4 (l. 57)

The exhibit reads 「包皮是油纸，……」. In everyday Mandarin 包皮 means the foreskin. The player will read it, and the voice may say it. Replace 「包皮是油纸，折好，用麻线捆着，有雨点，缺了一角。」 with:

> 外面包的是油纸，折好，用麻线捆着，有雨点，缺了一角。

### M5. 丁顺's description gives Conan a tie to 范睿 that is not public (l. 565)

The description reads 「……在西边，新建县人，不识字。」. Neither `public.md` nor Ding's first account gives his county. Conan reads the descriptions, so from the first minute he holds that Ding and Fan come from the same county, before 「新建范家」 has been earned. The writer cut Ding's service in the 范 house for this very reason (note 6). Replace with:

> 四十一岁，竹字号号军，在西边，不识字。身子结实，话少，恭顺而冷；问一句答一句，从不多说。

### L1. The noon event tells Jiang and Lei what only Lu knew (l. 299)

The event reads 「老先生陆守臣从自己的号舍门口看见了，还闻到雷有福身上的酒气。」. Neither man knows first hand that Lu saw, still less what he smelled; they learned it from the dusk tirade. Replace the description with:

> 送水的时候，雷有福把叠好的夹带塞在蒋惟谦的水壶底下，五百钱，蒋惟谦拿盘缠付的。老先生陆守臣就在自己的号舍门口；傍晚他骂出来，两人才知道他看见了。

### L2. An extra steers the player to the register's row order, and carries an instruction (l. 185)

The extra reads 「别的号口叫什么字、是第几个，不在这儿，头儿看清册。不要说别的号口是第几个、叫什么字。」. Conan at the scene should point at nothing in the trick. Replace the `detail` with:

> 甬道两边还有别的号口，各有牌子和号灯；从这儿只看得清洪字號这一块，别的看不清。没别的能帮上忙的。

### L3. A bare point in 丁顺's playbook (l. 581)

The playbook reads 「包角说明纸包四更二点到三点之间在洪字二十三号」. Replace 「四更二点到三点之间」 with:

> 四更二点到四更三点之间

### L4. 范睿's essay-buying event is dated 「六月」 (l. 243)

He gave Wei his seat with the money, and the seat is known only from the papers collected just before the gate. Replace `time: '六月'` with:

> time: '六月到进场以前'

### L5. `backgroundStory` does not say that its opening facts are off the page (l. 82)

Only the held list near the end is marked 「卷宗上没有写」. The compound plan, the patrol, the lanterns and the rain in the first half are on no exhibit either. Prefix the string with:

> 这段背景卷宗上大多没有印，卷宗里只有简报和九件物证；侦探问到时用自己的话说，不要说「卷宗上写着」。

### L6. The tag 「#千字文」 names the key of the trick (l. 16)

Tags are not displayed today, but they are public. Replace with:

> tags: ['#贡院', '#乡试', '#雨夜'],

### L7. The finale's voiced 洪 is not glossed where it is set against 黄 (l. 205)

Replace the panel 3 `say` with:

> 他从龙门数东边的号口：天、地、玄、黄，第四个。可这座贡院不用天、地、玄，东边第四条巷是洪字号，洪水的洪。他摸黑数到二十三，那里睡着的是陆守臣。

### L8. Clumsy wording on Exhibit 8 (l. 69–70)

Both lines read 「夜里以后挑过本号天亮的水」. Replace that phrase in both with:

> 夜里以后又挑过本号天亮那一趟水

### L9. `casefile-notes.md` choice 1 is stale

It puts the papers "under the eave at the 洪 mouth". The case file correctly follows the lead author's ruling (south wall, opposite 23). No change to the case file. Note only, so that later builders do not follow the stale line.

## Length: what a player will read

Measured with punctuation, the exhibits come to about 2,570 characters (the writer counts 2,178 without it). Exhibit 1 is about 670, Exhibit 2 about 620 and Exhibit 3 about 350. All three are far over BUILD.md's "about 200" ceiling, because the backbone requires each 1843 text and its modern reading in full. Exhibit 5 (about 260) is the only witness statement over. The rest are under 210.

Proposals only. These cut nothing a link or clearance needs:

- **Exhibit 4.** Drop the prose sentence 「跟死者右手攥着的那一角（物证一）对在一起，撕口对得上，折痕连得起来。」. The clerk's slip says the same twice beneath it, in 原文 and 今译. Move 「（物证一）」 into the slip's 今译 so the cross-reference stays. This saves about 40.
- **Exhibit 1.** In the 今译 of the ruling, shorten the list of the five to 「命令把蒋惟谦、雷有福、范睿、马老三、丁顺这五个人一并看押」. The 原文 above keeps the full titles, and the briefing gives who and why. This saves about 45.
- **Exhibit 2.** The 水缸 line (原文 and 今译) is the only ordinary line that does no other work. The latrine line supports Guo's 「弄底」. The wells, lamps, water rounds, placard, open-mouth rule, both lists and the skip line are all used. Dropping the 水缸 line saves about 30, but leaves the skip line a little less hidden. Keep it if the lead author prefers the cover.
- **Exhibits 1 to 3 as a whole.** The real saving, about 700, would come from showing only the modern reading and folding the 1843 text behind it, or dropping it. That goes against the backbone's script rule and the owner's "traditional on period objects". It is the owner's call, not a builder's.
- **Exhibit 5.** Nothing should go. Every clause carries a link: the threat, the snoring at 四更二点, the man from the mouth, the latrine, nobody from inside.

## Corrections to apply

1. **l. 571**, 丁顺 `secret`. Replace the whole value with: 他被旧日的少爷告了偷窃，取保在外，却违了保状，雇替进场当号军；他又是夹带帮西边的送包人：四更一点从秦懋手里接了纸包和地址，送到明远楼井边交给东边的人。
2. **l. 477**, 蒋惟谦 `secret`. Delete 「（不算秘密的：傍晚那场争吵。）」.
3. **l. 508**, 雷有福 `secret`. Delete everything from 「（不算秘密」 to the end, so the value ends 「就是他卖给蒋惟谦的。」.
4. **l. 539**, 范睿 `secret`. Delete everything from 「（不算秘密」 to the end, so the value ends 「他是唯一的证人。」.
5. **l. 602**, 马老三 `secret`. Replace the whole value with: 送包到井边的是竹字号的丁顺，他看见、听见了那人的一切：四更三点过后才来，晚了，打东边屋檐底下进的亮，虽然是西边的人，提着桶，淋透，两个膝盖头上全是泥；那人的话「东边，黄字二十三号，新建范家的」和「雨大，走岔了」；还有范睿走进灯光说「怎么这么晚？……丁顺？」，以及那人瞪眼的样子。
6. **l. 455–459**, the clothes event. Replace it with the two events given under M2 (Ma alone `['s_005']`; Ding alone `['s_004']` with the scrubbed knees).
7. **l. 10**, `introText` paragraph 2. Replace with the text under M3.
8. **l. 107**, opening panel 4 `say`: 初十天刚亮，号军挑水进了洪字号，洪水的洪。他掀开二十三号的帘角，喊了一声：「吊死鬼！」老生员陆守臣，吊在自己的帘杆上。
9. **l. 112**, opening panel 5 `say`. Change the ending 「竹字号的，黄字号的。」 to 「竹字号的，和黄字号的，黄颜色的黄。」.
10. **l. 132**, `greeting`. Insert 「洪水的洪，」 after 「这就是洪字二十三号，」.
11. **l. 57**. Change 「包皮是油纸，」 to 「外面包的是油纸，」.
12. **l. 565**, 丁顺 `description`. Delete 「新建县人，」.
13. **l. 299**. Replace the description with: 送水的时候，雷有福把叠好的夹带塞在蒋惟谦的水壶底下，五百钱，蒋惟谦拿盘缠付的。老先生陆守臣就在自己的号舍门口；傍晚他骂出来，两人才知道他看见了。
14. **l. 185**, extra 「别的号口和它们的牌子」. Replace `detail` with: 甬道两边还有别的号口，各有牌子和号灯；从这儿只看得清洪字號这一块，别的看不清。没别的能帮上忙的。
15. **l. 581**. Change 「四更二点到三点之间」 to 「四更二点到四更三点之间」.
16. **l. 243**. Change `time: '六月'` to `time: '六月到进场以前'`.
17. **l. 82**, `backgroundStory`. Prefix with: 这段背景卷宗上大多没有印，卷宗里只有简报和九件物证；侦探问到时用自己的话说，不要说「卷宗上写着」。
18. **l. 16**. Change the tags to `['#贡院', '#乡试', '#雨夜']`.
19. **l. 205**, finale panel 3. Change 「第四条巷是洪字号。」 to 「东边第四条巷是洪字号，洪水的洪。」.
20. **l. 69 and l. 70**. Change 「夜里以后挑过本号天亮的水」 to 「夜里以后又挑过本号天亮那一趟水」.

After 1 to 5, the play-tester should put Ma's middle retreat and Fan's retreat 3 to the judge once each, to confirm neither is marked as a reveal.
