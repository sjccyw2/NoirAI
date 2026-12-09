# Case 19, 「有冤报冤」: case-file notes

Built from `drafts/proposals/briefs/stage4a-casefile-brief.md` and the backbone's builders' section.
Files touched: `worker/src/cases/case_019.ts` (new), `worker/src/cases/index.ts`, `worker/src/casting.ts`
(case_019 entry and PARTNER_OUTFITS), `game/art/prompts.json` (`partner.outfits.case_019`),
`worker/test/worker.test.ts` (nineteen cases).

## Checks

- `npx tsc --noEmit` (worker): passes (it first needed `npm ci`; worker had no node_modules).
- `npx vitest run`: 57 passed.
- check-schema: 344/344.
- check-case: fails only on (a) hotspot overlap, because every hotspot sits at the brief's yaw 0 / pitch 0
  placeholder; (b) the missing pictures under `Case19/`; (c) the missing `game/art/case_019.comic.json` and
  `case_019.scene.json`, which belong to the art builders.
- Sizes (characters): briefing (introText) 304; opening narration 308; spoken 243; exhibits 2178 in total,
  the longest 594; file total 2482. Largest inline instructions: 丁顺 10333 (limit 12000); 范睿 9574. Finale 311.

## The `secret` fields

The backbone's section 1 is already in Chinese; I kept its wording and every quoted phrase, and changed only
what turned a note into a speaking sentence. Side by side:

| Suspect | Backbone (builders' section 1) | case_019.ts |
|---|---|---|
| 蒋惟谦 | bought a crib from 雷有福, sat up reading it by a shaded candle long past the hour he says he slept; awake when a man came in counting 二十一、二十二、二十三, stopped at the old man's, and killed him. Not secret: the quarrel. | 他向雷有福买了一份夹带，用遮着的蜡烛熬夜念，远远过了他说吹灯睡觉的时辰；所以有人从号口进来、一路数着号帘「二十一、二十二、二十三」、停在老先生那间、把他杀死的时候，他是醒着的。（不算秘密的：傍晚那场争吵。） |
| 雷有福 | sells wine and cribs to his own alley; sold 蒋惟谦 the crib the old man saw under the water pot. Not secret: the gourd is his own, 「自己喝，不卖」; 「就闭了一下眼」. | 他向本巷的士子卖酒卖夹带；老先生看见塞在水壶底下的那份夹带，就是他卖给蒋惟谦的。（不算秘密、没破以前就认的：酒葫芦是他自己的……「自己喝，不卖」；他「就闭了一下眼」。……） |
| 范睿 | knew the courier, his family's old hand 丁顺, and said his name; pawned the jade himself and swore 丁顺 stole it; the only witness at the hearing on the 20th. Not secret: essay, seat, Wei's rule, Ma at his curtain on the 8th. | 他在井边认出了送包的人，就是他家的老长工丁顺，还叫出了丁顺的名字；白玉带钩是他自己当掉的，却赌咒说是丁顺偷的；二十日过堂，他是唯一的证人。（不算秘密……「以前家里的一个长工，早辞了」。） |
| 丁顺 | charged with theft by his old young master, out on surety, broke it to come in as a hired substitute; the ring's west courier, took packet and address from 秦懋 at 四更一点 and handed it over at the tower well. The killing is not his secret. | 他被旧日的少爷告了偷窃，取保在外，却违了保状，雇替进场当号军；他又是夹带帮西边的送包人：四更一点从秦懋手里接了纸包和地址，送到明远楼井边交给东边的人。（杀人不是他的秘密，他永不承认。……） |
| 马老三 | who brought the packet and what he saw and heard: 丁顺 of 竹字号, late after 四更三点, from under the east eaves, pail, soaked, mud on both kneecaps; 「东边，黄字二十三号，新建范家的」, 「雨大，走岔了」; 范睿's 「怎么这么晚？……丁顺？」 and the stare. Not secret: the middle retreat. | 谁把纸包送到井边，他看见、听见了那人什么：竹字号的丁顺，四更三点过后才来……两个膝盖头上全是泥；那人的话「东边，黄字二十三号，新建范家的」和「雨大，走岔了」；还有范睿走进灯光说「怎么这么晚？……丁顺？」，以及那人瞪眼的样子。（不算秘密、他半截招认时就给的：……「井水凉不凉？」「凉到心里。」……） |

## Choices between two readings

1. **Where the papers are.** The register, patrol report, packet and three statements are on a clerk's small
   table under the eave at the 洪 mouth; the packet is said to have been brought from the 提调's office.
   This is a liberty, following Case 16's precedent, so that the scene can show them. Only the packet has a
   hotspot of its own among the off-cell papers. The statements (Exhibits 5 to 7) and the clothes (Exhibit 8)
   have no hotspot; they are named in an extra at the table.
2. **Hotspots at yaw 0 / pitch 0**, as the brief says, until the scene builder places them. This makes the
   check-case overlap FAILs.
3. **Exhibits 1 to 3 and the slip on 4** each appear twice (原文 in traditional characters, then 今译), as
   the backbone requires. That is why the exhibits total 2178 characters. It is the first place to cut if
   a cut is wanted.
4. **The briefing read aloud does not gloss 黄/洪**, because it never names either row by sound in a way
   that could be confused. Every spoken first naming in lines and playbooks glosses them.
5. **Ding's 「东边我从来没去过」** is kept as his lie before the break. After the secret he says 「以前……」
   (he had never been east before that night), as the standing answers require.
6. **Relationships for 丁顺 and 范睿 are neutral** (旧仆 / 旧主, "不愿多提"), because the actor head shows
   relationships to everyone and must not leak the jade or the charge. For the same reason the public
   descriptions leave out Ding's service in the 范 house, so the partner is not handed it.
7. **Times in events use drum terms**; the morning hours are written as 「天刚亮（卯初）」 and so on, with the
   spoken words the clock gives.
8. **Fan's first layer** (retreat 3) is written as four set paragraphs that he gives "in the same answer,
   word for word"; what he still keeps back (the name, the jade, the hearing) follows in the playbook.
9. **Qin's 「那个草包」** stays in Ding's event in brackets, marked as never said by him, so the director
   knows it and never repeats it.
10. **Fan's dawn event** holds only the talk of 洪字二十三号 and his thinking of 丁顺's face. His reasoning is
    in neither his events nor his playbook; the playbook carries only 「……学生不敢想。」 and that he never counts.

## Lines shortened

- introText trimmed from 418 to 304 characters (the drum clock gloss kept).
- No spoken line exceeded 110 characters. No line needed shortening apart from the introText.
- The outfit prompt lost a hem detail that contradicted its waist-up frame.

## Facts not placed

- Old Yan the drummer, Dr. Chai, 孙德胜 and 何庆 are not suspects. Their accounts reach the player only
  through Exhibits 5 to 7 and the backgroundStory.
- `drafts/case19/build/looks.md` appeared after the descriptions were written. I checked the five
  descriptions against it afterwards and found nothing that conflicts. The descriptions are spoken
  character sketches and carry none of its visual detail.

## Things I believe may be wrong or weak in the draft

- **Who before how.** Ma's middle retreat, which takes only two exhibits, puts Ding at the well late. With the scrap, that
  points at Ding early. The backbone accepts this for a Hard case. The play-tester should see whether it
  makes the rest feel like confirmation.
- **Ding's inline instructions are 10333 characters**, the closest of any suspect to the 12000 limit. Any
  later addition to his playbook risks the test.
- **The partner question's trigger** ("Jiang himself has told the count") relies on the referee judging
  that a denial or "I slept" does not count. This is worth testing.
- **The 黄/洪 sound.** Recognition depends on every speaker glossing 黄 and 洪 at first naming. One slip by
  a voice, especially Ma's verbatim 「他说『黄』还是『王』……」 line, could muddle the clue.
- **Fan's second-layer gate** needs Ma's full account *with* Fan's own words at the well. A player who only
  guesses the name gets the holding line. That is correct, but it could stall a player.

## Corrections after the verifier and the play-tester

All twenty items under "Corrections to apply" in `verify.md` are applied as written, matched on the text:

- **Secrets (1–5).** 丁顺's value no longer mentions the killing. The other four lost their 「（不算秘密……）」 brackets, and 马老三's was reworded as given. Everything those brackets told the director is already in each playbook, checked one by one:
  - 蒋惟谦: the quarrel answers.
  - 雷有福: 「自己喝，不卖」 and 「就闭了一下眼」.
  - 范睿: the seat, the essay, Wei's rule, the 8th, and 「以前家里的一个长工，早辞了」.
  - 丁顺: 「他是凶手，永不认杀人」, 「东家的事，我一个做长工的不好说」 and 「不识」.
  - 马老三: the middle retreat (more than a point, the ring, the password, the packet passed on).
  So no playbook line needed adding.
- **Events (6, 13).** The clothes event is split into one for 马老三 and one for 丁顺, and only 丁顺's event mentions the scrubbed knees. The noon event no longer gives 陆守臣's sight or smell to the other two.
- **Glosses (7–10, 19).** The introText paragraph 2, opening panels 4 and 5, the greeting and finale panel 3 now gloss 洪/黄. The greeting was edited as it now stands; the coordinator's 「在帘子后头；书吏的小桌靠着对面的南墙」 is kept.
- **Wording (11, 12, 14–18, 20).**
  - 「包皮」 became 「外面包的是油纸」.
  - 「新建县人」 was cut from 丁顺's description.
  - The steering extra is replaced.
  - The bare point was fixed to 「四更二点到四更三点之间」.
  - 范睿's pawn and essay event is dated 「六月到进场以前」.
  - The backgroundStory got its preface.
  - The tags are now #贡院 #乡试 #雨夜.
  - Exhibit 8 reads 「又挑过本号天亮那一趟水」.
- **Play-tester (a).** 蒋惟谦's timeline now adds 「四更的鼓一声也没听见」. Checked against `perspectives/jiang.testimony.md`: his first account answers the drum question with 「睡着了，大人，没听见。」 and admits nothing, so the draft agrees.
- **Play-tester (b).** 丁顺's password line now has two answers. With 马老三's words put to him: 「他说什么是他的事。我是来打水的。」 On the bare password with nobody named: 「什么凉不凉的。我是来打水的。」
- **Untouched:** the hotspot numbers, the image and photo names, and the two extras the coordinator corrected.
- **Choice 1 above is stale** (verifier L9). The papers lie on the clerk's small table against the south wall opposite 洪23, not under the eave at the mouth.

**Checks after the edits:**
- tsc passes.
- `npm test`: 57 passed.
- check-case case_019: all checks passed.
- words: briefing 314, exhibits 2186 (longest 594), file 2500, opening 318, spoken 253.

**Not done:**
- check-schema: 0/344, every request 401 "missing authorization". The OpenAI key is no longer reaching requests from this session; earlier in this session the same script passed 344/344.
- For the same reason I could not put 马老三's middle retreat or 范睿's retreat 3 to `/api/judge`, and could not run `eval-director.ts case_019`.
- These three must be run once the key works again.

## Lead author's re-check after the corrections (real models)

- `check-schema.ts` 344/344; `eval-director.ts case_019` (voice mode) 20/20 with the reworded secrets.
- 范睿's retreat 3, put to the referee: not marked as a reveal (right).
- **马老三's middle retreat was marked as a reveal** against the verifier's rewording of his secret (2 of 6 runs), which would have printed 丁顺's name in the player's notes and opened 马老三 early. His `secret` now opens 「他始终不肯说出的那个送包人，是竹字号的丁顺。」: with that wording the middle retreat (in which he says 「谁送来的我不说」) was marked as a reveal 0 times in 10, and his full account 10 times in 10. The backbone's wording of the secret is unchanged in substance.
- Lesson for Cases 20 to 23: where a suspect has a staged half-admission before his secret, word the `secret` as the thing he still refuses to say, and put the half-admission to the referee several times before the case is called built.
