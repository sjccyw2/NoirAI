# Case 23, round 3: the adversary

**Verdict: NOT CLEAN, but only minor faults remain. 13 faults: 0 second solutions; 0 paper shortcuts; 0 dead ends or impossible gates; 4 medium (one paper tell, three engine/referee risks); 9 low (files out of step, one missing statement line, two optional strengthenings).** None changes the truth, a time, a gate or the closer. **I would pass the case to the build once the corrections in section 9 are applied.** They are written so they can be applied without another round.

Read: round 2 adversary, blind-solve and repairs; round 1 repairs (skimmed); the backbone, including `## Changes after round 2`; all of `briefs/`; all eleven perspective files; `stage3e-repair-brief.md`; `worker/src/prompts.ts` (the referee, lines 1104–1121, and `unlockRules`, lines 168–203). `tests/round3-blind-solve.md` was not opened, and the tests directory was not searched.

Line numbers are those of each file read on its own.

---

## 1. Round 2 faults: are they fixed in every file?

| R2 | Fixed? | Out of step |
|---|---|---|
| 1 copy desk clears three | Yes: exhibits l.127, backbone l.49, l.182, l.272, l.318, for-fallon l.69, fallon testimony l.24, l.104, fallon private §9.1 | backbone l.181 still gives Haley as "from about 12:14"; Haley's statement says "about a quarter past" (fault L8) |
| 2 sale + inventory card | Yes, in backbone l.144, for-danaher l.93, danaher testimony l.131–132, danaher private l.149 | — |
| 3 early "Who turned the key?" | Yes in substance everywhere | The early line is quoted two ways: testimony l.52 "I know nothing about his key. Ask the man who went in after me."; backbone l.132, for-kolar l.104, kolar private l.122 and §9.3 l.160 have only "I know nothing about his key" (fault L2) |
| 4 retreat 2 "Before the quarter" | Yes, in all four Kolar files | — |
| 5 "Ruth's story" in the break | Yes: wheelock testimony l.141, for-wheelock l.82, private l.124 | — |
| 6 Kolar's '62 slip | Yes: for-ruth l.80, ruth testimony l.149–150, private §9.3 | — |
| 7 take 1's carbon | Yes: exhibits l.11 (spike), backbone l.90, l.106, for-brice l.30, l.45, brice private l.31, l.44 | — |
| 8 Mae's book | Yes: exhibits l.82, l.84, l.132 | — |
| 9 card pocketed twice | Yes: backbone l.100–101, l.238; for-brice l.29; brice private l.29–30; danaher private l.39; ruth private l.31; ruth testimony l.188 | — |
| 10 which door | Yes: ruth testimony l.16 and l.188 now agree ("came round that corner from it") | — |
| 11 Kerrigan shows Ruth | Yes, backbone l.89 | — |
| 12 "before Mae could lift it" | Yes, for-danaher l.36, backbone l.141 | — |
| 13–15 | Yes | — |
| 16 Wheelock "a little before" | Yes, private l.90 | — |
| 17 the 1:15 release | Yes, in exhibits (Mae l.83, Kerrigan l.132), public l.58, backbone l.89, l.267, every brief and private | — |
| 18 the climb | Yes: "I took it faster than a man of my age should; I was blown at the top", testimony l.182 | — |
| 19 no window | Yes, public l.12, backbone l.79, exhibits l.11 | — |
| 20 Fallon's envelope | Yes, exhibits l.11 | — |
| 21 timeline order | Yes | — |
| A§6 lamp as colour | Yes, backbone l.43 | — |

**The minute 12:13 to 12:18, file by file.** The backbone (l.30, l.40, l.131, l.247, l.313), for-kolar, kolar private (l.126) and for-brice agree: shut lower door 12:13¼, opened 12:13½ on "There's no price, Harry", key unturned then. **Out of step:** `wheelock.private.md` l.37 (no time on the opening), **l.129** ("The bottom of the stair at 12:13¼: … I opened it … the key … not turned"), **l.138** ("Key and basket at 12:13¼") and l.152 ("at the bottom 12:13¼"); and `for-wheelock.md` l.37, where the whole stair foot, the opening and the key sit under "12:13¼" (fault L1). Everything else in the minute is in step: Danaher, Wheelock, Brice and Kolar all have the ring at about 12:14¼, the blow at 12:14½, the ring-back at 12:15, Kolar on the stair 12:15½–12:17, Mae head down 12:16–12:18, Kolar at her desk 12:18, Benny at the door 12:18.

Smaller leftovers: `ruth.private.md` l.105 (fault L3), `danaher.private.md` l.54 (fault L4).

---

## 2. The papers alone

**Against Kolar.**
- Mae has him down the stair at 12:04½ with no time up.
- His envelope was out 12:18 to 12:24. It holds file 62-114 (Calder, May 1962), cheques to "R. & K.", "a Carlton Hotel card with terms in ink" and a carbon of "Mr Brice's editorial, the one killed at the replate".
- Take 2, stamped 12:14, says the 1962 papers "will go tonight where they belong". He says Brice gave him those papers to keep them *from* Sloane's people. It is a clash of reason, not of minute; his holding line answers it.
- He says he sat on the stair from about ten past. Mae has Wheelock down that stair at 12:13 and up at 12:14, which strains his story without breaking it.
- The 12:21 "friend at the Ledger" falls inside his envelope minutes. "K" in R. & K. is a guess.

**For Kolar.**
- A reason for having the papers.
- Nothing on paper puts him in the office after ten past, or says when he came up. Mae says she did not see him come in.
- The carbon cannot be told as take 1 or take 2, and the other carbons are on the spike, unread.

**Is "ten past" uncontradicted on paper?** Yes. No exhibit puts him in the room after 12:10, or on the stair at any minute. Take 2 quoting the memo is consistent with Brice getting the memo after Kolar left. The only paper strain is Wheelock passing a man who says he sat there, and it needs Wheelock's own word ("Nobody. It's a narrow flight", his free holding line) to become retreat 1. That is a pairing the player earns at interview 2 or 3, which is by design (backbone l.129).

**Mae's gap.** It is believable in itself: a secretary taking down a ward-by-ward count, head down. But it **looks like the author's hand.** Her statement and the backbone (l.82) say the Lakeview rings "every half hour", yet the pad carries exactly one Lakeview call, in exactly the two minutes Kolar came up. A careful reader will notice (fault M1). The cure is to put the earlier half-hourly calls on the pad. That also shows, at 11:46, that a man going down is logged even while she is on the line.

**Fallon on paper.** He stays alive.
- The desk has him along at about 12:11 and back "some minutes later; I didn't time it". Haley has him at the typewriter only "about a quarter past".
- He could have struck just after take 2 went down (12:14) and been at the typewriter by about 12:15½. That fits "about a quarter past". It is thin, but a reader cannot rule it out.
- His memo is on the dead man's desk.

**Wheelock on paper.** Possible only inside Mae's rounded minute (down 12:13, up 12:14, after take 2 at 12:14). Thin, but standing.

**Danaher and Ruth.** Cleared by a careful reader, as allowed.

**Rough standing after the papers:** Kolar 45–50%, Fallon about 20%, Wheelock about 15–20%, Danaher under 10%, Ruth under 5%. That is at the top edge of the owner's "about 45%", and within it. The blind solver will measure it.

---

## 3. The chain

| Link | Breaking content honest at that point? | Way round? | Impossible? | Stall |
|---|---|---|---|---|
| **Fallon**: copy desk's bow-tie sightings + memo | Yes; both exhibits; public says "A bow tie" | None needed (the way in) | No | Low |
| **Wheelock**: book's 12:09 A.W. box + Fallon's account of Leon's aside | Yes: Fallon gives the aside in his break answer, in its place (testimony l.105) | None. Fallon alone and the book alone both hold | No | Low |
| **Ruth**: Wheelock's "Ruth Abernathy's story" + her galley | Yes: it is in Wheelock's break answer (testimony l.141); the galley is in Exhibit 5 and in Dolan's statement | Kolar's slip is covered ("Harry would know about '62…") | No | Medium. The player must tie "the old paving file … Ruth's story" to "CONTRACTS (R.A.) … hold". The galley's first line does not say paving. "Paving contracts" and Sloane's "special prosecutor for City Hall contracts" carry it. Acceptable at medium-hard |
| **Danaher**: Wheelock's opened account (sale or call) + Ruth's opened card sighting | Yes: Ruth's break ends "took Russ to mean he would carry my papers to Sloane's people", which invites "why Sloane's people?", and that question brings the card | Sale + inventory card is covered ("Who says it's mine?") | No | Medium-low: the player must ask Ruth one follow-up question |
| **Kolar's 12:21 call**: Carlton call sheet + Danaher's opened sight of him in the study | Yes: Danaher gives the study when asked "where did Kolar go?" (testimony l.201–202) | None. Engine limit: rule 2 of `unlockRules` ("a record that … points at the secret") may tempt the model on the call sheet alone. The playbook's "Either alone" line overrides; this is accepted | No | Low |

**The repair agent's doubt: Danaher's holding on "who came up the stair?".**

Ruling: **it holds, but strengthen the reason with one line (L7).**

The weakness:
- Naming Kolar would look like help to Danaher. Kerrigan suspects Sloane's people, and Grady's bagman coming up white from Brice's end is a gift.
- Kolar told Kerrigan at 1:05 that he had Brice's papers, so "Kolar came up with a folder" is no secret in itself.

What makes an innocent man keep it back:
- He has half-suspected since 12:45 that the crack was the blow.
- He believes, and his private says so (l.102), that the folder may be the file he bought, with his card in it.
- Any word that ties that folder to Brice makes the police open it and find his card in his own hand, under GRADY RE-ELECTED, which ends him and shames Sloane.
- Saying he watched the door says what he was waiting for, and so tells of the call.

That is strong enough in 1965, for a man protecting his candidate who has not let himself set the minutes side by side. But the testimony gives only the "watching a door" half. Add the card fear to his "Why didn't you tell me before?" answer and to for-danaher's lie.

His lines are evasions, not flat lies that would trap him ("Men came and went. I was on the telephone"), and that is right. **Does he stop once his secret is out?** Yes. His break answer gives Kolar at 12:17 with the folder; the study, the minutes and "nobody else" come to the next questions (testimony l.141, l.201–205).

---

## 4. The engine's referee, suspect by suspect

The referee (`judgeInstructions`) marks the secret revealed when the suspect "admitted the substance of the secret" in their own words in this exchange. It is shown the `secret` and the `truthPayload` text. Once revealed, `unlockRules` tells the actor "they now answer truthfully from the ground truth, including what they saw and when" (for the killer, "apart from the killing itself").

So each `secret` must be one copyable statement. No holding line may echo it or the payload.

### Kolar (killer)
- **Backbone, l.133:** "Secret (not the crime): at 12:21 he rang Sloane's headquarters to turn his coat." It is plain. Proposed builder text: *"At 12:21, with his envelope in Wheelock's study, he rang Sloane's headquarters at the Carlton on the study's direct line, as 'a friend at the Ledger', to turn his coat."*
- **Trips:** none.
  - The retreats and room holding lines never touch a telephone after 12:06.
  - "Half the men in this building rang Sloane tonight" and "There are forty telephones in this building" are deflections. So is the slip "At midnight we were all dead men" (testimony l.277).
  - "Did you use a telephone while you had your envelope out?" gets "No" (l.109), a denial.
- **The real risk is after the reveal (fault M4).**
  - The engine then tells the actor to answer truthfully "apart from the killing itself … including what they saw and when".
  - Kolar's ground truth includes Brice dialling 402, "Phil?", "Not now, Ed", the twenty thousand and the folder under Brice's arm. None of these is "the killing itself", and the general killer rule ("never admit any fact that directly proves it") is a weaker brake.
  - The call usually opens last, but a player may put it to him before forcing retreats 2 and 3. for-kolar l.124 and testimony §4 say everything about the killing stays where the retreats left it. The builder must carry that as an explicit playbook override (correction 13).
  - The truthPayload must hold the call alone.

### Danaher
- **Backbone:** not stated as a secret. The backbone gives "Lie and reason" (l.143). for-danaher's "His secret" (l.17) covers only the bargain, though he also hides the call and the stair door. A builder copying l.17 would leave the 12:14 call and Kolar at 12:17 outside the secret: the model need not protect them, and the referee would not count them.
- **Proposed wording:** *"At 11:55 he bought from Brice the Ledger's support and its 1962 paving file for the city's legal advertising, in writing on a Carlton card; at 12:14 Brice rang him to say 'I'm bringing it up' and was cut off by a crack and a click; and from 12:16 he stood watching the stair door for Brice and saw only Kolar come up, at 12:17, white, with a folder."*
- **Trips:**
  - **"I left him a card. I leave cards."** (Ruth's card alone: backbone l.144, for-danaher l.93, danaher private l.147, testimony l.138). It admits handing Brice the card, which is half the bargain's substance, and it echoes the payload ("I wrote it on a Carlton card"). It also clashes with his later "Who says it's mine?" (fault M2).
  - "I'd been with Brice at five to twelve; I thought it might be him … There was nobody on it" (fixed line): it denies the call, so it is safe.
  - The slips "He meant to bring—", "I was waiting for somebody" and "Twelve twenty-nine. I'd said I'd—" are slips, which the referee treats as false by rule. Keep them.

### Ruth
- **Backbone:** not stated as a secret ("False-hour act" l.150; "Lie and reason" l.153). for-ruth's "Her secret" (l.23) gives only the galley, while her lie also covers the row's subject, the card and the carbon.
- **Proposed wording:** *"The CONTRACTS galley she sent down at 12:06 is her killed 1962 river-ward paving story, retyped from memory and set behind Brice's back; her row with him at midnight was about it, not the lead; and she hides with it everything that touches 1962 (the Carlton card she saw go into his pocket, and that the carbon was take 2)."*
- **Trips:**
  - **"Mine. A hold for the morning after; the city desk sets them every night. Nothing to do with Russ."** (galley alone: backbone l.154, for-ruth l.80, ruth private l.115, testimony l.153). "Mine" owns the galley, and the payload opens "That's mine. CONTRACTS." The lexical echo invites a trip on the galley alone, which would skip Wheelock (fault M2).
  - "Then Russ was selling my papers. We had words about the lead." (Wheelock alone): owns the papers, not the galley or the row. Safe.
  - The first account, "a row … about the lead", is safe.

### Fallon
- **Backbone:** not stated as a secret ("False-hour act" l.159; "Lie and reason" l.162). for-fallon l.16 is close.
- **Proposed wording:** *"From 11:54 to 12:10 he typed, unsigned on his own press-office paper, the memo setting the river wards' $86,000 against Bulletin 9's margin, and at 12:12 he handed it to Brice at his door ('Not now, Ed'), saw the folder under Brice's arm and the key unturned, and came back past the glass as the AP bells rang."*
- **Trips:** none. "Up and down the fourth floor", "a dozen bow ties" and "Press-office paper is in every newsroom" all deny. The slips about the bells and "nobody at City Hall will put a name to it" are slips.

### Wheelock
- **Backbone:** not stated as a secret ("False-hour act" l.168; "Lie and reason" l.171).
- **Proposed wording:** *"The turn was his: at 11:41 he answered Brice's sale of the 1962 paving file to Danaher for the legal advertising with 'Do it', and wrote the signed front-page note 'To Our Readers' welcoming Sloane; and at 12:13 he went to the bottom of the stair, not the head, and heard Kolar's voice and 'There's no price, Harry'."*
- **Trips:**
  - **"Leon tells me when my front changes. I own it."** (Fallon's account alone: backbone l.172, for-wheelock l.76, wheelock private l.120, testimony l.132). "I own it" reads as "I own up to it", and over speech recognition it is easily taken as an admission that the note was his (fault M2).
  - "Bulletin 8 was a fair result to print on. Any publisher in the country would have backed the winner on it" (slip, l.230): hypothetical and safe, though close.
  - "On Russ's advice. I took it." (the 1962 kill, l.88) is not the secret.

---

## 5. The closer

**As a player would say it at the gathering:**

> "At half a minute past fourteen past twelve Brice was on his desk telephone to Mr Danaher: 'Phil? Stay there. I'm bringing it up n—', and he stopped mid-word. A crack, the receiver falling, then a click: somebody put it back. At a quarter past Danaher rang back, and the board sheet and Miss Corrigan's pad both say it rang, unanswered; on that board a receiver left off can't be rung, so it was on its hook. At half past thirteen the key stood unturned in the outside of his lock, the glass lit; Mr Wheelock saw it from the stair foot, and Fallon saw it at twelve. At eighteen past Benny found it turned from outside, the glass dark, and Brice was dead behind it. A man can't turn the key on his own door from inside. So somebody was in that room after he fell, came out, locked him in, and left that end before eighteen past; there is no window, and only two ways out. Not the corridor: the copy desk saw nobody in it but the bow tie, and Mr Wheelock saw the end empty at half past thirteen, with Fallon gone back past the glass as the AP bells rang and at Haley's elbow by the quarter. So up the private stair. Mr Danaher stood at the head of it from fourteen past, waiting for Brice to come up it, and the one man who came through that door was you, Councilman, at seventeen past, white, with Brice's folder under your arm: the folder he had under his arm when he stopped mid-word, with the carbon he'd just typed in it. You say you'd gone by then and were sitting on that stair. Then whoever turned that key walked up past you, and you told me nobody did, and Mr Danaher saw nobody else. There is nobody else."

**Attack, link by link.**
- **The key.** Unturned at 12:13½ (Wheelock, opened; Fallon at 12:12), turned by 12:18 (Benny's run sheet, an exhibit), Brice inside (Gus). It cannot be turned from within. **Holds.**
  - Kolar's only cavil is "then the boy turned it". Benny's own statement says he found it turned. Holds.
- **The click.** Danaher alone, opened. Corroborated by "rang, no answer" at 12:15 on two papers plus the held fact. If the click was Agnes clearing the cord, the 12:15 ring still needs the set on its hook. **Holds.**
- **The corridor.**
  - The copy desk: "Nobody else" besides Benny (12:18) and Gus (12:41).
  - The bow tie's single return is untimed on paper. What closes it: Fallon's bells (his own word), Haley's loose "about a quarter past", and, best, Wheelock's "the end of the corridor was empty" at 12:13½. With the desk's single trip out and single trip back, that puts Fallon on his way back by then.
  - The backbone's reasoning aloud (l.43) leans on Fallon's bells and Haley alone. Add Wheelock's empty end there (correction 12; optional).
  - Nothing says whether wire-room bells carry round the blind corner. A sound line would make Fallon's bells a true alibi (correction 11; optional). **Holds as is; firmer with the two lines.**
- **The stair.** Going down passes Mae ("nobody went down but whom I've written"). Coming up 12:14–12:28 is Danaher's watch. The stair was empty at 12:29 and the end empty at 12:30–12:33 (Danaher, opened). Kolar by his own word saw nobody on it ("Nobody", testimony l.73). **Holds.**
- **Danaher's sight.** Uncorroborated for 12:17 (Mae was head down), but Kolar himself admits coming up that stair with the folder under his arm, Danaher at the telephone, and Mae at 12:18. What only Danaher gives is "nobody else". Kolar cannot deny it without a new story, and he never invents one. **Holds.**
- **Can Kolar still say Brice was alive when he left?** He says it (retreat 3). It cannot stand:
  - The turner had to pass him on the stair, which he denies, or pass the copy desk, which saw no one.
  - The folder Brice held at 12:14½ came up under Kolar's arm at 12:17.
- **Can he say someone came down after him?** Down the stair: no, Mae logs every man going down. Down the corridor: no, the copy desk. Up later: no, Danaher, then Danaher's own trip.
- **Can he say the crack was not the blow?** Then the blow came later, and its striker still had to come and go by one of the two watched ways. Same result.

The closer stands. Retreat 4 ("Sam Feld") is his only answer, as designed.

---

## 6. Worst case: every held fact at minute one

- **Carbons carry the slug, and the writer keeps them.** The folder's carbon came off Brice's side table. Which take it is stays unknown: sealed, listed by kind, and the spike unread. Kolar rises a few points.
- **"Rang, no answer" means the set was on its hook.** The receiver was on at 12:15.
  - Add Danaher's free "Once, about a quarter past … Dead line" and Mae's 12:15 ring-back, and the player infers that 402 was rung at about 12:14 and the line then went dead.
  - The sheet's head says house calls are dialled direct, so it was possibly Brice. That is a fair clue, by design.
- **What falls:** nothing gated. No time of death, no words on the line, no one placed in the room, no one on the stair at 12:17, no motive (R. & K.). **Nothing needs to move.**

---

## 7. Second solution, and builder traps

**Second solution (honest attempt).**
- **Wheelock at 12:13½.** Beaten by the 12:14½ call with Wheelock at Danaher's elbow; Danaher's free line and Mae's 12:14 support it.
- **Fallon returning.** Beaten by the desk's single return and Wheelock's empty end.
- **A party guest down the stair.** Beaten by Mae's rule.
- **Someone hiding in the stairwell or the blind end.** Beaten by Danaher's watch, the empty stair at 12:29 and the empty end at 12:30.
- **Benny turning the key.** Beaten by his statement, and the lamp was out from inside.
- **Brice locking himself in, an accident, the window.** Impossible.
- **Danaher at 12:30.** The key was already turned at 12:18.

**No second solution survives.**

**Builder traps found:**
- A fixed line quoted two ways: Kolar's early key line (L2); Ruth's "holding anything?" (L3).
- A time that differs: Wheelock's 12:13¼/12:13½ (L1); Haley's "about 12:14" (L8).
- A needed fact nowhere stated in the player's papers: backbone l.40 cites "Benny saw nobody there", but Benny's statement (exhibits l.123) never says so (L5). The closer survives without it (Danaher's empty end at 12:30), but the backbone should not cite a line the exhibit lacks.
- `exhibits.md` and `public.md`: nothing a player should not get. No builder notes; Kolar's 12:17 is on no paper.
- Testimonies: speech plus cue headings and one-line stage cues ("He doesn't blink", "A breath. Then:"), the accepted format. No authoring notes, audits or placeholders.

---

## 8. Faults by severity, with rulings

### MEDIUM
- **M1. Mae's half-hourly Lakeview call appears once, in the gap** (exhibits l.73 and l.117; backbone l.82). This is the author's hand. **Ruling:** add the 10:46, 11:16 and 11:46 calls to the pad (correction 1). No time moves.
- **M2. Three holding lines would trip the referee:** Ruth's "Mine. A hold…", Danaher's "I left him a card. I leave cards.", Wheelock's "I own it." **Ruling:** reword, word for word in every file (corrections 2–4).
- **M3. Four innocents' secrets are not stated as one copyable statement**, and for-danaher's "His secret" covers only the bargain. **Ruling:** add the "Secret (for the referee)" sentences of section 4 to the backbone (correction 14) and to each for-X under "His/Her secret".
- **M4. Kolar after the reveal.** The engine's "answers truthfully … what they saw and when" could carry him past his retreats. **Ruling:** an explicit playbook override in backbone and for-kolar (correction 13).

### LOW
- **L1.** Wheelock's opening at 12:13½: wheelock private l.37, l.129, l.138, l.152; for-wheelock l.37 (corrections 5–6).
- **L2.** Kolar's early key line (correction 7).
- **L3.** ruth private l.105 against testimony l.43 (correction 8).
- **L4.** danaher private l.54, "every call on 402" (correction 9).
- **L5.** Benny's statement lacks "nobody at that end" (correction 10).
- **L6.** Optional: wire-room bells sound line; Wheelock's empty end in the reasoning aloud (corrections 11–12).
- **L7.** Optional: Danaher's card fear as his reason for silence on 12:17 (correction 15).
- **L8.** backbone l.181, Haley "from about 12:14" (correction 16).
- **L9.** None further. The 10:15 captains' call, absent from Mae's pad, is harmless; leave it.

---

## 9. Corrections, exactly (apply without another round)

1. **`briefs/exhibits.md`**
   - After l.63 (`> 9:40 Councilman Kolar in. His envelope to the safe, sealed.`) insert:
     - `> 10:46 The Lakeview on 401 for Mr W.: their count to half past ten, read over. Off 10:48.`
     - `> 11:16 The Lakeview on 401 for Mr W.: their count to eleven, read over. Off 11:18.`
   - After l.65 (`> 11:41 Mr Brice up the back stair to Mr W. 11:46 down.`) insert:
     - `> 11:46 The Lakeview on 401 for Mr W.: their count to half past eleven, read over. Off 11:48.`
   - **backbone l.287:** old `"12:16 The Lakeview on 401 ... Off 12:18", and no entry` → new `the Lakeview's half-hourly calls on 401 (10:46, 11:16, 11:46, and "12:16 The Lakeview on 401 ... Off 12:18"), and no entry`.
2. **Ruth, galley alone:** in backbone l.154, for-ruth l.80, ruth private l.115 and ruth testimony l.153, old `"Mine. A hold for the morning after; the city desk sets them every night. Nothing to do with Russ."` → new `"The city desk sets holds for the morning after every night; my initials are on half of them. Nothing to do with Russ."` (In ruth private l.115 the line has no closing period inside the quote marks; keep that file's punctuation.)
3. **Danaher, Ruth's card alone:** in backbone l.144, for-danaher l.93, danaher private l.147 and danaher testimony l.138, old `I left him a card. I leave cards.` → new `Brice had a hotel card in his pocket. Half this party has one.`
4. **Wheelock, Fallon's account alone:**
   - backbone l.172, for-wheelock l.76, wheelock testimony l.132: old `Leon tells me when my front changes. I own it.` → new `Leon tells me when my front changes. It's my paper.`
   - wheelock private l.120: old `Leon tells me when my front changes; I own it.` → new `Leon tells me when my front changes; it's my paper.`
5. **`perspectives/wheelock.private.md`**
   - l.37: old `  - I opened the door, and Russ said` → new `  - 12:13½: I opened the door, and Russ said`
   - l.129: old `The bottom of the stair at 12:13¼: Harry's voice raised through the shut door, no words; I opened it on Russ` → new `The bottom of the stair: at 12:13¼ Harry's voice raised through the shut door, no words; at 12:13½ I opened it on Russ`
   - l.138: old `**Key and basket at 12:13¼.**` → new `**Key and basket at 12:13½.**`
   - l.152: old `at the bottom 12:13¼; at the top 12:14` → new `at the shut lower door 12:13¼; opened it 12:13½; at the top 12:14`
6. **`briefs/for-wheelock.md` l.37:** old `He opened the door, and as he did Brice said` → new `At 12:13½ he opened the door, and as he did Brice said`
7. **Kolar's early key line:**
   - backbone l.132: old `gets only his pressed line, "I know nothing about his key", and he keeps talking.` → new `gets only "I know nothing about his key. Ask the man who went in after me.", and he keeps talking.`
   - for-kolar l.104: old `"I know nothing about his key." And he goes on answering.` → new `"I know nothing about his key. Ask the man who went in after me." And he goes on answering.`
   - kolar private l.122: old `"I know nothing about his key," and I keep talking.` → new `"I know nothing about his key. Ask the man who went in after me." And I keep talking.`
   - kolar private l.160: old `gets "I know nothing about his key", and he keeps talking.` → new `gets "I know nothing about his key. Ask the man who went in after me.", and he keeps talking.`
8. **`perspectives/ruth.private.md` l.105:** old `Asked whether he was holding anything: "He was at his typewriter."` → new `Asked whether he was holding anything: "Not that I'd swear to."`
9. **`perspectives/danaher.private.md` l.54:** old `she notes every call on 402.` → new `she notes every call placed on 402.`
10. **`briefs/exhibits.md` l.123** (Benny): old `His glass was dark and the key was turned in the outside of the lock. He's gone out, then, I thought.` → new `His glass was dark and the key was turned in the outside of the lock. There was nobody at that end. He's gone out, then, I thought.`
11. *(Optional)* **Bells.**
    - `briefs/public.md` l.21: append after `…to the alcove, the corridor or the newsroom.` the sentence ` The wire room's bulletin bells are heard along the corridor and in the newsroom, but not round the blind corner, through Brice's shut door, or on the fourth floor.`
    - Backbone l.83: append the same sentence after `nothing carries round the blind corner.`
12. *(Optional)* **backbone l.43** (reasoning aloud): old `Not along the corridor: the copy desk saw nobody but Fallon, and Fallon was past the glass` → new `Not along the corridor: the copy desk saw nobody but Fallon, once out and once back; Wheelock saw the end empty at half past thirteen; and Fallon was past the glass`
13. **Kolar after the reveal** (playbook override).
    - Backbone l.135, after `He never rang at one, because at 12:33 he did not need to.`, add: ` Once the call is out he is truthful about the call alone. On everything from 12:05 to 12:18 (the office, the stair, the folder, the lamp, the key, what he saw and heard) he stays at the last retreat reached, whatever the engine's general rule says about answering from the ground truth. The truthPayload holds the call and its reason only.`
    - for-kolar: add the same sentence at the end of l.124.
14. **Secret sentences.** In the backbone, add a line `- **Secret (for the referee):** …` to Danaher (after l.143), Ruth (after l.153), Fallon (after l.162) and Wheelock (after l.171), with the four wordings in section 4. Under Kolar l.133, replace the text after the colon with the Kolar wording in section 4. Put the same sentence at the head of each for-X file's "His/Her secret" section.
15. *(Optional)* **Danaher's reason.**
    - danaher testimony l.208: old `And a folder coming up that stair three minutes after 'I'm bringing it up' is the file I bought."` → new `And a folder coming up that stair three minutes after 'I'm bringing it up' is the file I bought. If it was, my card was in it."`
    - for-danaher l.84: after `what he saw at the stair door is the file.` add ` And if Kolar's folder was that file, his card was in it: any word tying it to Brice gets it opened.`
16. **backbone l.181:** old `Fallon at the typewriter from about 12:14 to 12:34;` → new `Fallon at the typewriter from about a quarter past to about twenty-five to one;`

---

## 10. Rulings proposed

- **Backbone:** corrections 1, 2–4, 7, 12–14, 16. The chain, the closer, the times and the gates stand.
- **exhibits.md:** corrections 1 and 10.
- **public.md:** correction 11 (optional).
- **for-kolar:** corrections 7, 13 and 14.
- **for-danaher:** corrections 3, 14 and 15 (optional).
- **for-ruth:** corrections 2 and 14.
- **for-wheelock:** corrections 4, 6 and 14.
- **for-fallon:** correction 14 only.
- **for-brice:** none.
- **Testimonies:** ruth l.153, danaher l.138 (and optionally l.208), wheelock l.132.
- **Privates:** wheelock l.37, l.120, l.129, l.138, l.152; kolar l.122, l.160; ruth l.105, l.115; danaher l.54, l.147.

With these applied I find nothing that would break the case in play. **Pass to the build.**
