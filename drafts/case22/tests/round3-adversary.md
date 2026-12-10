# Case 22, round 3: the adversary

Read: `tests/round2-adversary.md`, `round2-blind-solve.md`, `round2-repairs.md` (and `round1-repairs.md`, skimmed); `backbone.md` in full, with "Changes after round 1" and "Changes after round 2"; every file in `briefs/`; the six `*.private.md` and five `*.testimony.md`; the engine limits in `proposals/briefs/stage3e-repair-brief.md`. I did not open or search `tests/round3-blind-solve.md`.

**Verdict: NOT CLEAN, but close. 8 faults: 1 moderate, 7 low. No second solution. No serious fault.**
By kind: something a builder needs that is in no file, 1 (M1); contradictions, 4 (L1, L2, L3, L4); stale audit notes, 1 (L5); possible leaks a builder could trip on, 2 (L6, L7).

**Ruling:** pass the case to the build once the corrections in section 8 are applied. None of them changes an exhibit's text, a break condition, a retreat's order or the timeline. M1 adds one held line for Conan. L3 narrows the wording of an invented order. Neither needs another test round.

File abbreviations: bb = backbone; pub = `briefs/public.md`; exh = `briefs/exhibits.md`; f-x = `briefs/for-x.md`; x.p / x.t = `perspectives/x.private.md` / `x.testimony.md`. Line numbers are as the files stand now.

---

## 1. Round 2 faults: fixed in every file?

| Round 2 | State now | Out of step |
|---|---|---|
| S1 held facts eliminate (Dekker, Ruiz) | Fixed. Dekker's held line has no doorway and no minutes between 1:51 and 2:05 (exh 121; bb 180; f-lusk 155; lusk.p 136). Ruiz says "before two" (exh 120; bb 177; f-soto 61, 69; soto.p 97; soto.t 104, 216). Soto's pre-open "four minutes to two" is gone. | none |
| S2 way round to Lusk | Fixed. Nothing held puts him in the doorway. Both holding lines are in bb 168 and 204, f-lusk 53–54, lusk.p 136, lusk.t 129–133. | none (but see L1) |
| S3 the 4:30 line | Fixed in all four places (bb 125; f-echarte 113; echarte.p 141; echarte.t 189). | none |
| M1 mirror | Fixed (exh 93; bb 43, 179; f-echarte 46; echarte.p 53). | stale audit note echarte.p 161 (L5) |
| M2 napkin | Fixed (pazos.p 41). | stale audit note pazos.p 155 (L5) |
| M3 handkerchief | Fixed (bb 126; f-echarte 102; echarte.p 128; echarte.t 163–164). | none |
| M4 dress | Fixed. White jackets are in pub 20, bb 39, 43, 58–59, 78 and 320, f-soto 7, f-pazos 96, soto.p 5, pazos.p 5, kimbrough.p 107, and lorna.p/.t ("in his white jacket"). | stale audit note pazos.p 155 "in shirt-sleeves" (L5) |
| M5 trunk | Fixed (bb 156–157, 293; exh 106; f-lorna 45; lorna.p 113; lorna.t 70, 137). | the order's wording now clashes with exhibit 2 (L3) |
| M6 fear break and its twin | Holding lines in place. | see section 4 |
| L1 Kimbrough's count | Fixed (f-kimbrough 101; kimbrough.p 49). | none |
| L2 Celia and the envelope | Fixed (bb 134, 216; f-pazos 105; f-kimbrough 97; pazos.p 21; pazos.t 224; kimbrough.p 28). | none |
| L3, L4, L5, L7 | Fixed (pub 14, 17; the note is gone from lorna.t; so is the stage direction in lusk.t). | none |
| R7 Soto's pointer; the envelope only when asked; Lusk's answers split | Fixed. Soto: bb 145, 205; f-soto 59; soto.p 102; soto.t 5. Pazos: bb 138; f-pazos 145, 157; pazos.p 129, 146; pazos.t 87–91, 214. Lusk: bb 170–171; f-lusk 195–197; lusk.p 140–148; lusk.t 139, 193. | none |
| R8 link 6 | bb 48–53 and 121–123; f-echarte 106–108; echarte.t 191–198. | echarte.p 143 out of step (L2) |

**Stale audit notes, beyond the two the repair agent named** (lorna.p on 1:46; pazos.p on shirt-sleeves). All are in authors' audit sections, under a header that says they were settled. Ruling: L5.
- **lorna.p 145** (point 3): "step from her dressing room into the corridor at 1:46".
- **lorna.p 151** (point 9): "The 1:45 to 1:46 shoe change … at the count-room door".
- **lorna.p 153** (point 11): "two men at about 1:46 and silence at about 1:58". She now passes at about 1:47 and comes back at 1:57.
- **pazos.p 151** (point 1): the steel door "opens only from inside the cage".
- **pazos.p 155** (point 6): besides "shirt-sleeves", "he wiped the floor at 2:32" (the floor was wiped at 2:22).
- **echarte.p 152** (point 1): quotes a public sentence that no longer exists ("…the driver in the garage").
- **echarte.p 159** (point 8): "cable plus Lusk/Lorna" (Lorna no longer opens him).
- **echarte.p 161** (point 10): "checked his cuffs and lapels in the washroom mirror".
- **soto.p 126** (point 1): "a smoke on the back stair".
- **lusk.p 154** (point 1): "Ibarra's men took the doors only at 6:40".
- **lusk.p 158** (point 5): "I have him see nobody else, which may be false to the backbone". It is. See L1.
- **kimbrough.p, Audit 19 and 20**: "Every way in passes somebody … Chucho in the garage"; "the left hand may have paint on it" (the doctor says the left hand is clean).

---

## 2. Worst case for the held facts

Assume Conan gives every held fact (exh 104–125; bb 293) at the first minute. The player then holds the papers plus the following.

**Facts that place nobody.**
- The enamel was wet for hours, and the paint store was locked, so the towel's paint came from the band.
- The clocks run from one master.
- Only Kimbrough and Pazos have keys; the spring latch; the steel door.
- The laundry was shut and the service lift locked.
- Nobody knocks during the count.
- A croupier shows his hands.
- Dead fingers go slack.
- The trunk cannot be opened without her.
- **Kimbrough signs with his right.** This adds nothing the doctor's four marks and the clean left hand do not already prove: the hand was dressed by someone else. It places nobody, and it is not an arrow at anyone once the marks are printed.

**Facts that place people.**
- **Pazos:** at the window 1:30–2:18 (Celia, Brandon). **Cleared.**
- **Lorna:** in the garage 1:48–1:57 (Chucho), and a woman. **Cleared.**
- **Soto:** "Back through the pit door before two … hands, clean" (Ruiz). The washer left the basin at 1:58. To come back *through the pit door* he would go out to the gallery, through the plain door, along the passage, down the service stairs and through the pit door: about 50 seconds by the public walks, so before 1:59. **Stands.** (The backbone's own wording of this route is wrong: L4.)
- **Lusk:** sat down at 1:51, "gone when I looked up, about five past two", no minutes kept (Dekker). His first account is a lie (Ruiz's printed 1:49). **Stands.**
  - Note: he stands as the washer more easily than as the killer. Celia's printed raised voice at about 1:47 comes eight minutes before the booked call (1:55, exh 7). So a careful player infers a visitor was with Kimbrough at 1:47, while Lusk was at craps until 1:49.
  - To be the killer, Lusk needs a second entry after 1:51 and only about a minute in the room. That is improbable, not impossible, so he stands.
- **Echarte:** the bolted terrace makes his first account a lie. Héctor's 1:59 is not with Conan. **Stands.**

**The how.** The weight, the band out of the left pocket, the hand pressed shut by painted fingers, and the paint washed off upstairs at 1:54. It is a mechanism with no hand in it: any of three men in white jackets.

**The why.** The cable, the order, the chit, Haas's "till the board says otherwise" and Conan's death rule. Together these give a motive against the money leaving: a dead manager freezes the reserve under the president's signature. What is missing is Echarte's own stake, the house and the guarantee (behind his secret and Lusk's second answer). Soto shares the "keep Miami's money in Havana" motive, and Pazos has robbery.

**Verdict on the standard.** Met: three stand, and neither the how nor the why is complete. The repair agent's claim checks out against every held line. None places Soto, Lusk or Echarte between 1:50 and 1:59.

**Honest caveat (not a fault).** The held death rule, put with the 2:10 chit and the 4:30 exchange, makes Echarte the clear favourite under the worst case, even though he is not proved. The partner's question "who wanted him found?" points the same way. The why lacks only "his house", and "LOCAL OBLIGATIONS STAY LOCAL" invites the guess. If the lead wants more margin, the death rule could come only from Echarte once open: strike it from exh 116 and bb 293, and from bb 47 and 305 ("Conan, asked, or"). He already gives it ("It dies with him…"). I do not require this. The round 1 and round 2 rulings accepted the chit and 4:30 as motive.

---

## 3. The papers alone

What the papers give:
- A hand dressed by somebody else.
- Two hands: the band was later round the money.
- A washer in a white jacket (four men fit).
- A broken Pazos story.
- The cable motive.
- Soto relieved at 1:47 into the corridor, with no return printed.

**Does a sharp reader demote Soto because the planted band frames him so plainly?** Partly, yes, and by two routes:
1. Before the news, a Movement messenger would not leave his own band, his sister's work, in a dead American's hand under Batista's SIM.
2. More sharply, the **overcoat turned out in the office** shows someone hunting the band who did not know it was in the jacket. The man who dressed the hand found it in the jacket pocket. So the searcher, who reads as Soto, is probably not the dresser.

A careful reader therefore puts Soto at about 25–30%, not a clear first.

**Is that the intended first turn or a leak?** Intended, and acceptable:
- "It reads as a frame, and is one" is the premise (bb 24).
- A frame does not name the framer.
- The robbery reading survives as a coherent one-man story. Pazos kills through the steel door, dresses the hand to frame the Movement, washes upstairs, and is back at the cage for "Leave him" at 2:00 (the walk works). After the news, the same man undresses the hand and hides the body. The papers do not close this. That is what the backbone wants.

**Echarte on paper.** The cable, "Later, Fermín", asking for the spike at 2:09, "Have it counted" (which sends the cage in), and "minutes carry my signature". Nothing places him, and Héctor has him "about the bar". I put him at about 30% for a sharp reader, about level with Soto and Pazos, and at the edge of the standard. Casual readers and the sergeant still start with Soto.

No single printed fact points at Echarte alone. The chit is the strongest pointer, and it is motive, ruled on in round 1. The parallel blind solve will measure this better than I can. If it reads Echarte above 35%, the lever is the same as in section 2: take the death rule away from Conan.

---

## 4. The chain

1. **Pazos.**
   - Opens on the satchels (exh 5) with the call or buzzer (exh 7, 8), the car (exh 9), or the money (briefing, exh 4). All honest.
   - Soto's first account points there.
   - The envelope comes only when he is asked about the manager's night before one, the cage safe, or whether anything left the cage. The triggers are broad. Low risk: a player who asks "anything else you kept back?" gets nothing by the letter of f-pazos 157. *Optional:* add that question to the triggers. It is still an answer to a question.
2. **Lorna.**
   - Chucho (exh 9) with Pazos's envelope "toward the stage". Honest: the envelope goes to the singer and her trunk goes to his car.
   - Ways round: none. Chucho's held garage line gives only the garage; the trunk cannot be broken open.
3. **Soto.**
   - Lorna's sighting with the overcoat (exh 5) or Héctor (exh 8). Honest.
   - Ways round: none. Ruiz, the overcoat and Héctor are near misses.
4. **Lusk.**
   - Dekker (exh 9) with Soto's 1:53 man going up the stair. Honest, and a fear break; his breaking line says why.
   - **"Forty gentlemen" under a hard press from the papers.** Put to him: Ruiz 1:49, Dekker 1:51, and Dekker's "gone about five past two" (held), with Anselmo's doorway gentleman at 1:58: "you were upstairs the whole quarter-hour and the gentleman in the doorway was you." It survives. No paper names him, and "A gentleman. There were forty gentlemen upstairs" is true of a full card room.
   - The harder press is the papers' twin of the fear break: "the man at that basin had the dead man's band on his fingers (the towel), across from your table, at 1:54." The holding line "A man washed his hands…" holds by the gate. In character it is thinner than the backbone says (bb 168: "a man drying his hands is nothing to him"), because the detective has just told him the washer is the dresser. It is defensible: Lusk need not believe a detective's chemistry about a towel, and Soto's man came out of the room itself.
   - *Optional:* give his model the reason in one line in f-lusk 54 and lusk.t 133, for when the towel is explained: "Paint on a towel. You want me to swing for a towel? I was at Ralph's table with my back to the door."
   - But see L1: the "back to the door" line clashes with what he says once open.
5. **Echarte.**
   - Off the terrace on Lusk's sighting.
   - The secret opens on the cable with Lusk's midnight words, which take a second question to Lusk ("what passed between you and Echarte"). That question is natural once Lusk has named him.
   - Nobody is impossible to open.

The order is forced at four links. No single answer opens two locks.

---

## 5. Link 6, as a player says it at the gathering

"Don Fermín says he left Kimbrough alive at ten to two, counting. Look at the hand.
- The right palm is white with the band's paint. But the pencil he was counting with in that hand is clean, and so are the tally and every strap. The tally stops halfway down box 7, and the pencil is on the floor. So the band went into that hand after he stopped writing.
- By Don Fermín's own account he was still writing when Don Fermín left. So the band went in after the only man with paint on him had gone, unless Don Fermín put it there before he left.
- And it was pressed in: four painted fingertips on the backs of the fingers, where no man marks himself.
- Not Pazos's: Pazos lifted it out at 2:20 with two fingers, five minutes after the news, when nobody frames the Movement.
- Don Fermín's: at 1:54 he was scrubbing the band's enamel, with its red and black threads, off his fingers upstairs. He admits the basin, and the attendant saw nobody else at it. He knew where the band was. He told us himself: the left jacket pocket.
- He says Kimbrough flung it at him alive and he threw it on the table. The table is clean, and Pazos found the band in the dead hand.
- Nobody else came in: the door latches itself, Pazos was at the window, and the steel door was in view of the queue.

So he pressed the band into the hand of a man already struck down. He struck the blow."

**Attack.**
- **"Stopped writing" does not equal "was struck."** Unscripted, he could say he quarrelled and Kimbrough dropped his pencil while alive. But Echarte's own lie 3 is "counting" when he left. That turns the clean pencil against him: the band entered the hand after he says he left, and nobody else had wet paint or a way in before 2:20. The point holds against his scripted words.
- **The new retreat a sharp model might invent:** "I shoved his own rag back into his living fist: 'Keep your Movement, Walter.'" This would explain the palm, the marks, the clean table and the band in the hand at 2:20. His file forbids it ("never concedes … that he touched the dead hand"), so the model will not reach for it. If it did, it falls to Soto's thump at 1:50 before the latch at 1:53, while he was still in the room. That is the support turned proof. Acceptable, as the backbone says the three minutes are support.
- **Wording.** bb 49 says the marks show "a hand that could not close itself". The doctor says "the fingers not clenched … fixed half open", which supports this only by inference. Harmless.

**Each retreat against two facts.**
- 1b: towel threads + paint store. ✓
- 2: Anselmo's "nobody else" (one fact; a holding point by design). ✓
- 3: towel threads + his own admission of the basin. ✓
- 4: clean table + band in the dead hand at 2:20. ✓ **Except echarte.p 143**, which still has lie 4 beaten "by the marks on the backs of his fingers" (L2). echarte.t 196 also offers the marks as an "or".
- 5: any one pair. ✓
- 6: last line. ✓

**New invention against older files.** None found. "He knew where the band was … says so" is supplied by echarte.t 89–90 ("His jacket. The left.") and the slip at 262. Pazos's two fingertips (f-pazos 116), the four marks (exh 1), the clean table (exh 3) and the latch (exh 3, bb 68) all agree.

---

## 6. The three inventions

- **White house jackets cut like a dinner jacket, crest on the breast pocket.** Believable: Havana's big-casino dealers of the 1950s are commonly pictured in white jackets and black ties. Consistent in every file listed in section 1. Lorna's "Soto, in his white jacket" fits.
- **Ibarra's no-judge orders.** Believable in spirit: the rebels' first-day care with foreigners, and no court sitting. But the words "no hand on any foreigner's property" clash with exhibit 2: Ibarra's people went through a dead American's pockets (the wallet counted, the cable read). A player will ask why the pockets and not the trunk. **L3:** narrow it to locked luggage.
- **The attendant in the towel cupboard.** Believable. Consistent across exh 93, bb 43, 179, f-echarte 46 and echarte.p 53. **But it opens a question nobody has answered (M1):** a man standing behind a bent head sees the hair.

**Builder trips checked.**
- **Fixed lines.** Every fixed line in bb 189–205 is word for word in its files. Spot-checked: the order, the chit, the cable, 1:45, 4:30, Pazos's 2:45, Soto's pointer, Lusk's five lines, Lorna's two, and Echarte's 1a, the handkerchief, 4:30, the stair and the lavatory.
- **Times.** Lorna "about 1:47" / "thirteen minutes to two" (bb 228; lorna.t 131); Soto "1:53", "1:56" once open; Lusk "1:51 to about three minutes to two"; Echarte "eleven minutes to two" for 1:49; Pazos 2:09/2:10. All agree with the timeline and the ledger.
- **Gaps:** M1 and L7.

---

## 7. One more honest try at a second solution

- **Pazos alone** (kill, dress, wash, then undress after the news). Coherent on paper, which is intended. It dies once Celia and Brandon are asked: at the window throughout, and the washer was at the basin from 1:54 to 1:58.
- **Soto as killer, Echarte only "flung".** Soto has no paint: his hands were clean at the table before two (Ruiz), the staff towel is clean, and the office has no rag. The four marks need painted fingertips. He would also have taken his own band back. Dies.
- **Echarte "flung", Pazos dressing at 2:20.** The table is clean, so no wet band was thrown on it. Pazos has two marks, not four. Pazos went in after the news. Dies.
- **Lusk.** He cannot be the 1:47 visitor (craps until 1:49), and Anselmo's single washer is Echarte by Echarte's own admission. Dies.
- **Accident, suicide or outsider.** Closed as the backbone says.

**No second solution.**

---

## 8. Faults, most serious first, with exact corrections

### M1. Moderate (a fact a builder needs, in no file): the washer's hair and build
- **Where:** exh 93 and bb 179 (Anselmo: "the glass gave me the top of his head … saw his back, his jacket and his hands"). Against: f-lusk 157, lusk.p 51 and lusk.t 170. Lusk knows Echarte by "that grey head".
- **Why it is real:** "Grey or black? Big or small?" is the first thing a player asks of a man who stood four minutes behind a bent head.
  - Echarte is 61 and grey, Soto is 27, and Lusk is "a big man" (bb 161).
  - No file answers. An improvising Conan who says "grey" names Echarte from the papers. One who says "black" clears him falsely.
- **Correction (one held line, no exhibit change):**
  - **exh**, held list, after line 122 (Chucho), add: `- *Anselmo, asked about the man's hair, size or age:* "The lamps are over the mirror, in my eyes, and his head was down in the basin in its own shadow. Bent double over a basin, a man has no size. I would not swear to grey or black, young or old."`
  - **bb 179**, end of Anselmo's entry, add: `*Held, asked about the man's hair, size or age:* "The lamps are over the mirror, in my eyes, and his head was down in the basin in its own shadow. Bent double over a basin, a man has no size. I would not swear to grey or black, young or old."`
  - **bb 293**, after "Celia on Lusk's markers.", add: `Anselmo on the washer's hair and size (he will not swear).`
  - This keeps the worst case as it is: it places nobody.

### L1. Low (contradiction): Lusk with his back to the door, yet seeing "nobody else go in or out" while upstairs
- **Where:** his fixed holding line "I was at Ralph's table with my back to the door" (bb 168, 204; f-lusk 54; lusk.p 136; lusk.t 133). Against the once-open claim that he saw nobody else go in or out of the washroom "while he was upstairs".
- **Why it is real:** the second claim cannot be true of 1:51–1:57. The washer also came in by the attendants' door, which Lusk could never see. Only Anselmo's "nobody else" carries the proof, so the overclaim is not needed. A model asked "how could you see, with your back to the door?" has no answer.
- **Corrections:**
  - **bb 170:** "He saw nobody else go in or out of the washroom while he was upstairs, only the attendant at the door; he did not use it himself." becomes "While he stood in the doorway he saw nobody else come out of the washroom, only the attendant at the door; he did not use it himself."
  - **f-lusk 157:** "He saw nobody else go in or out of the washroom while he was upstairs, only the attendant at the door;" becomes "While he stood in the doorway he saw nobody else come out of the washroom, only the attendant at the door;"
  - **f-lusk 195:** "He saw nobody else go in or out of the washroom, only the attendant at the door." becomes "While he stood there he saw nobody else come out of the washroom, only the attendant at the door."
  - **lusk.p 53:** "Nobody else went in or out of the gentlemen's room while I was up there, only the attendant at the door." becomes "Nobody else came out of the gentlemen's room while I stood in that doorway, only the attendant at the door."
  - **lusk.p 144:** "Nobody else in or out of the gentlemen's room while I was up there, only the attendant." becomes "Nobody else out of the gentlemen's room while I stood in the doorway, only the attendant."
  - **lusk.t 139:** "Nobody else went in or out of there while I was up, only the attendant." becomes "Nobody else came out of there while I stood in the door, only the attendant."
  - **lusk.t 185:** "Nobody but the attendant at the door. I was looking at my cigarette and thanking God for Ralph Dekker, but I'd have seen." becomes "Not while I stood in the door; nobody but the attendant. At Ralph's table I had my back to it."

### L2. Low (contradiction with link 6): what beats Echarte's lie 4
- **Where:** echarte.p 143 ("When that is beaten by the marks on the backs of his fingers"); echarte.t 196 ("; or the four white marks…"). Against: bb 122, f-echarte 107–108 and round 2 R8 (clean table + band in the hand at 2:20).
- **Corrections:**
  - **echarte.p 143:** "When that is beaten by the marks on the backs of his fingers, and I learn for the first time that the band was in his hand:" becomes "When that is beaten by the clean table and the band found in his dead hand at twenty past two, and I learn for the first time that the band was in his hand:"
  - **echarte.t 196:** "; or the four white marks on the backs of the dead fingers, made by painted fingertips pressing the hand shut)" becomes "; the four white marks on the backs of the dead fingers, made by painted fingertips pressing the hand shut, put it beyond argument)"

### L3. Low (an invention that clashes with an exhibit): Ibarra's order against "any foreigner's property"
- **Where:** bb 157, exh 106 and bb 355. Against: exh 2 (a dead American's pockets searched). Also exh 5: Kimbrough's satchels and overcoat were looked at.
- **Corrections:**
  - **bb 157:** "no hand on any foreigner's property or luggage without a judge's paper" becomes "no foreigner's locked luggage to be opened without a judge's paper"
  - **exh 106:** "no hand on any foreigner's property or luggage without a judge's paper" becomes "no foreigner's locked luggage to be opened without a judge's paper"
  - **bb 355:** "Ibarra's orders against touching foreigners' luggage without a judge's paper" becomes "Ibarra's orders against opening foreigners' locked luggage without a judge's paper"
  - bb 293 ("forbid breaking a foreigner's luggage") already fits.

### L4. Low (wrong route in the worst-case text)
- **Where:** bb 321: "a man can be down the grand stair and at the pit by a minute to two, so Soto stands". Ruiz says "back through the pit door", which is entered from the corridor, not from the floor.
- **Correction, bb 321:** "the washer left at 1:58 and a man can be down the grand stair and at the pit by a minute to two, so Soto stands" becomes "the washer left at 1:58, and a man can go from the gallery by the plain door down the service stairs and out through the pit door in under a minute, before two, so Soto stands".

### L5. Low (stale audit notes in the private files)
- **Where:** the twelve places listed at the end of section 1.
- **Why it is real:** a builder of a suspect's model may read section 8 of the private file. Three of the notes state facts that are now false: shirt-sleeves; the 1:46 corridor; looking in the mirror.
- **Ruling:** strike the audit sections (`## 8. Audit` in five private files, `## Audit` in kimbrough.p) from the private files before they go to the builders. The rulings already live in the backbone and the repair tables. If they must stay, add to each header: "Where a point below states a fact, the text above and the backbone override it."

### L6. Low (a pre-open slip not listed as a shortcut)
- **Where:** echarte.t 261: "Then nothing leaves that vault before Friday." This hints at the lever before his secret.
- **Correction, bb 323:** `("A minute to two. I looked at the clock"; the plain door off the gallery)` becomes `("A minute to two. I looked at the clock"; the plain door off the gallery; "Then nothing leaves that vault before Friday")`

### L7. Low (a question with no answer): searching the balcony urn
- **Where:** echarte.t 105 volunteers that he went up "to the balcony over the street" at about three. Lusk has him with a handkerchief, and Echarte cannot produce it. bb 126 says the urn stays "unfound", but gives no answer if the detective has it searched.
- **Correction:**
  - **exh**, held list, after the new Anselmo line, add: `- *If the sand urn on the mezzanine balcony is searched:* sand, cigar ends and ash; nothing that can be read.`
  - **bb 126**, at the end, add: `(If the detective has the urn searched: sand, cigar ends and ash; nothing that can be read.)`

### Optional (not faults)
- f-pazos 157: add "or whether he has kept anything else back" to the envelope triggers.
- f-lusk 54 and lusk.t 133: for the papers' twin with the towel explained: "Paint on a towel. You want me to swing for a towel? I was at Ralph's table with my back to the door."
- Move the death rule from Conan to Echarte alone, if the blind solve puts Echarte above about 35% (section 2).

---

## Rulings proposed

- **Backbone:** apply M1, L1, L3, L4, L6 and L7 as above, and add a row to a `## Changes after round 3` table. No change to the exhibits' printed texts, the chain, the retreats or the timeline.
- **for-lusk / lusk files:** L1.
- **for-echarte:** none. **echarte files:** L2.
- **exhibits (held list only):** M1, L3, L7.
- **Private files:** L5.
- **for-pazos, for-soto, for-lorna, for-kimbrough and their files:** none required.
- **Pass to the build** once these are applied. No further round is needed unless the parallel blind solve finds the papers alone put Echarte above about 35%. In that case, apply the optional move of the death rule.
