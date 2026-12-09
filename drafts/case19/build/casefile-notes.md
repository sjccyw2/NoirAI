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
