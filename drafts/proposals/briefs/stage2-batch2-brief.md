# Stage 2, second batch (Cases 24–28): what is different this time

Read `stage2-backbone-brief.md` first. It stands, with the changes below. Where the two disagree,
this file wins.

## 1. There was no stage 1

The owner chose the five from the lead author's own sketches in
`/home/user/NoirAI/drafts/proposals/next-five-24-28.md`. No designer developed them and no hostile
reviewer attacked them. So items 6 and 7 of the reading list become: **read your case's section of
that file** (and its opening tables), and **do stage 1's work yourself before you build**:

1. **Check the facts.** Everything the sketch marks "not checked", and every fact the trick or a
   proof rests on, is checked on the web, with the link given under "Liberties". If the one fact
   the trick rests on is false or cannot be established, do not paper over it: find the nearest
   true fact of the same place that gives the same shape, say plainly what you changed, and build
   on that. If nothing will do, stop and report.
2. **Attack the trick** against the seven-point gate in `stage1-brief.md` ("What makes a trick
   good enough") and the banned devices listed there, as a hostile reviewer would, before you
   write the timeline. Repair what the attack finds.
3. **Keep what the owner chose**: the setting, the date, the language, the shape and the one
   fact. Everything else in the sketch (who the people are, the motive, the weapon, the proofs)
   is a starting point and may change if you can do better. Say what you changed.

The section "Repairs made from the stage-1 reviews" is therefore titled **"What changed from the
lead author's sketch, and why"**, and includes the facts you checked and what you found.

## 2. Twenty-five cases exist, not eighteen

`stage1-brief.md` tables Cases 1 to 18. Cases 19 to 23 and the two grey files (`last_1`, `last_8`)
are tabled at the top of `next-five-24-28.md`. Keep clear of all of them, and of the other four
cases of this batch, whose sketches are in the same file.

## 3. Language and script (owner's decision)

- The backbone is written in English, as Case 19's is, with every name, place, term of the
  setting, fixed line, "how" and "why" sentence and exhibit text given in the case's language,
  exactly as the player will read or hear it.
- **Cantonese cases (24, 26, 28): traditional characters, colloquial Hong Kong Cantonese** for
  everything spoken (as `worker/src/cases/case_011.ts`); a document of the period is written the
  way such a document was really written (police statements and official papers in written
  Chinese or English, as the place and year had them).
- **Mandarin cases (25, 27): simplified characters** (as `worker/src/cases/case_019.ts`).
- The model for a Chinese backbone is `/home/user/NoirAI/drafts/case19/backbone.md`. It is very
  long: read from the top to the end of "Trick", then the sub-section "Words the recogniser will
  mishear", then "Decided by the owner". Do not read the rest.
- **The game is played by voice.** Add a section **"Words the recogniser will mishear"**: a table
  of the names and terms the case turns on, what a speech recogniser is likely to hear instead,
  and the rule for each. Choose names that are easy to say and hard to confuse with one another;
  where the case turns on two words that sound alike, have the speakers gloss them the first time,
  as Case 19 does (「黄字号，黄颜色的黄」).
- **The detective and the partner.** Say who the player is in this case (the office that gives
  them the right to question five people, as Case 19's 监试道员). Conan Christie is the partner in
  every case and speaks the case's language; he is never given the solution.

## 4. Names

No person in your case, on stage or off, may take the full name, the surname or the given name of
a suspect or a victim of any other case. The Chinese names already used: 喪彪, 羅森, 阿強, 陳Sir,
Rose, 明仔 (Case 11); 林老先生, 林伟, 云峰, 王总, 劉媽, 陈教授 (Case 12); 陆守臣, 蒋惟谦, 雷有福,
范睿, 丁顺, 马老三, and off stage 柴 (Case 19). Also avoid Chen, Li, Cho and Yuan from the English
cases. Check with `grep -rn "<name>" /home/user/NoirAI/worker/src/cases/ /home/user/NoirAI/drafts/`.

Five designers are working at once, so each case draws its **surnames** only from its own pool
(you need not use them all, and a person may be known by a nickname or a title):

| Case | Surnames |
|---|---|
| 24 | 區、鍾、譚、霍、岑、戴、莫、甘、祁、符 |
| 25 | 金、郝、冯、邵、贾、耿、魏、祝、白、曲 |
| 26 | the clan is 鄺 (an invented village: do not use a real clan or a real village); others 駱、冼、溫、巫、伍 |
| 27 | 沈、顾、钱、俞、忻、奚、倪、屠、殷、茅、包 |
| 28 | 甄、梅、司徒、阮、趙、關、朱 |

Give every person a given name unlike the others in your own cast, and avoid the commonest given
names (偉、強、明、華、國、芳、麗、英), since four other casts are being named today. List the names
you checked.

## 5. The look

Add a section **"The look"**: your proposal for the case's art style, under the rules of
`drafts/BUILD.md`, "The look of the case" (read that sub-section; it lists every style already
used). One paragraph: the style, why it suits the place and year, and its risks. Make no picture.
The lead author will not let more than two of the five be photographs, so name a second choice.

## 6. Length

The backbones of Cases 19 to 23 grew to three times the models' length under repair, and the
cases built from them ran long. Write the first delivery at 300 to 450 lines. Exhibits are a
detective's notes, short: the built case may carry at most about 500 words of exhibits in all
(a document puzzle 700), with no exhibit over 200. For a Chinese case allow one and two-thirds
characters to an English word. Design the evidence to fit that.

## 7. Your final message

Fifteen lines at most: whether the one fact held and what you found on the web; what you changed
from the sketch and why; the two or three weakest points left; the open points for the owner,
each with your recommendation; the look you propose.
