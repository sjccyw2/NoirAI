# Case 21, round 2: the adversary

What I read: the brief (`stage3d-adversary-brief.md`), the repair brief (`stage3e-repair-brief.md`) for the engine's limits, `tests/round1-adversary.md`, `round1-blind-solve.md`, `round1-repairs.md`, and the backbone's `## Changes after round 1`. Then all of `case21/` as it now stands: `backbone.md`, the eight files in `briefs/`, the six `*.private.md` and the five `*.testimony.md`. I did not open `tests/round2-blind-solve.md`.

**Verdict: NOT CLEAN. 13 faults: 2 serious (both are design questions for the owner, not breaks), 4 moderate, 7 minor.** No second solution stands. Every round 1 fault is fixed in the play files (briefs and testimonies). One trace of round 1 fault 3b is left in a private audit (minor 3). The repaired order of opening is honest at every link, and nobody is impossible to open. But the chain gates less than the repair says. The killer, and the full three-part "how" the gathering needs, can be reached with **no secret open**, from first accounts and the exhibits. The Major's belief holds on paper, and neither of the repair agent's two doubts breaks it (section C).

---

## A. Faults, most serious first

### SERIOUS 1. The killer, and the whole "how", can be reached with no secret open
- **Where:**
  - The order of the evening is given freely, before anyone opens.
    - The Major, pressed (`major.testimony.md` §2, "When did he leave the lounge?"): "Before the first game was done... Nurse had gone off east before he'd got his milk on."
    - Edie, pressed (`edie.testimony.md` §2, the same question and "Where was the nurse then?").
    - Both say they went up only "when the trolley came back".
    - Edie's first account: the mug "stone cold, skin on it".
    - On paper: the mug "full to the brim" (Ex. 2), and "drinks it scalding" (Ex. 6).
  - The alibi is undone in first accounts.
    - Kemi's first account (`kemi.testimony.md` §1, `for-kemi.md` line 106, `backbone.md` Kemi): "Mrs Penrose is always last... it's never done before nine here."
    - Kemi's door order, given at any stage: "The hatch, Mrs Ainsley first."
    - Margaret's own first account: "I'm first, Doris is last."
    - Margaret again (`margaret.testimony.md` §2): "I'd had my tablets and gone up before the lounge had theirs."
  - Everyone else is placed on paper.
    - Kemi with Lorraine from the controlled drug to the lift (Ex. 4, 5).
    - The Major and Edie at the crib table until the trolley (Ex. 6).
    - Everyone else hoisted, in bed, or away, and nobody in or out (Ex. 7).
- **Why it is real:**
  - Put together, these give the full gathering answer:
    - the act: "Take your hands off—" is Doris's, but the button, the lapels and the chip are on paper (Ex. 1, 2, 5);
    - when: he went up while the trolley was in the east wing, never touched his cocoa, and so died as he arrived, before the trolley;
    - why the alibi fails: Doris is last, after nine, and Margaret was upstairs alone from the hatch.
  - None of it needs a secret. Kemi's opening adds only the minutes. Doris's opening adds only confirmation and the words. Margaret's secret adds only the motive.
  - The backbone claims otherwise, so its "Chain of proof" and "Shortcuts checked" are not true as written:
    - "The order is Doris's, once open; the clock is Kemi's handheld, once open" (proof 1).
    - "Forced links: Kemi's word before Edie; two suspects' words before Doris" (`round1-repairs.md` §2).
  - The chain is also shallower than claimed:
    - Doris opens on two non-secret statements: the lounge account from the Major or Edie, and the tears from Kemi before she opens or from Margaret's fixed line.
    - Edie opens on Kemi's non-secret word.
    - So Kemi, "the way in", gates none of the other four. The forced links between secrets are only Doris to the Major, Doris to Margaret's secret, Kemi open to retreats 2 and 4, and retreat 4 to retreat 5. That still meets the repair brief's minimum of two forced links, but not the description in the backbone.
  - Real players will do this. The partner's question ("In what order did the trolley reach them?") and "When did he leave the lounge?" are the two most natural questions in the case.
- **Ruling proposed (owner):** accept it for Medium, and make the backbone tell the truth. In "Chain of proof" and "Shortcuts checked", say that the order and the void alibi can be reached from the Major's or Edie's lounge account, Kemi's first account and the exhibits. Say what the secrets add: the minutes (Kemi), the words and the hands (Doris), the turn (the Major), the motive and the letter (Margaret). Correct proof 1's "The order is Doris's, once open". Tightening is hardly possible. The Major is sincere and has no reason to hide when Pask left, and "Doris is last" is house habit that Margaret herself says. If the owner nonetheless wants Kemi to gate the clock, the smallest change is to drop "it's never done before nine here, she said" from Kemi's first account (`for-kemi.md`, `kemi.testimony.md` §1, `backbone.md` Kemi first account). Keep it among her "when asked" answers. That slows the shortcut without closing it.

### SERIOUS 2. On paper, Margaret is still the only mobile person not placed before the trolley
- **Where:**
  - `exhibits.md` Ex. 6: "never left the table until they went up with the trolley"; "Goodnight, landlubbers", said to the table.
  - Ex. 4 and 5: Kemi placed until the lift.
  - Ex. 7: every other resident immobile or away; Ainsley "independent".
  - Ex. 2: the mug full, cold.
  - Ex. 6 again: "drinks it scalding".
  - `public.md` habits: "stays there till the trolley comes up"; "Mrs Ainsley reads in the Sun Lounge after her tablets".
  - `backbone.md`, "Cleared on paper: Doris only".
- **Why it is real:** a reader who argues as follows ends at Margaret:
  1. The cocoa was never touched, and he drinks it at once, so he died as he reached the window.
  2. By habit he is up before the trolley, so he died before it came up.
  3. The papers place everyone mobile except Margaret until the trolley came up.

  The repair removed the line that dated his leaving. But the papers still clear the Major, Edie and Kemi *for the window before the trolley*. Step 2 alone is soft: he "took an age", so he may have only just arrived. That is the confession's last refuge on paper, and it is thin. "Cleared on paper: Doris only" is true only for a reader who does not take step 2.
- **Ruling proposed:** first see whether `round2-blind-solve.md` names Margaret at Step A. If it does, the smallest change (option (a) of the repair brief) is in Ex. 6: keep the regulars' cocoa lines and "landlubbers", but drop "and never left the table until they went up with the trolley". The Major and Edie then clear each other in interview ("Ask Joan; she counts every point"), and Joan's word comes from them. On paper the Major, Edie and Margaret are then all unplaced before the trolley, and the Major stays the natural first pick. Update `backbone.md` Exhibit 6, Elimination ("Exhibit 6" becomes "each other, and the regulars as they report them") and Shortcuts. If the blind solver does not reach Margaret on paper, correct only "Cleared on paper" to say what a reader who takes step 2 holds.

### MODERATE 1. Edie argues before she is open that the landing was empty when Bill roared
- **Where:** `edie.testimony.md` §2, line 46: "Bill would rather hang than admit he shouted at an empty landing." Against `for-edie.md` line 170: privately she half thinks he was already at the foot, but "she does not say so; she says only 'Bill couldn't hurt a soul.'"
- **Why it is real:** from her door she could not see the landing (her own line 40). "An empty landing" is her inference that the man was gone before the roar, which is the order itself, said by a closed witness. It is the private belief her brief says she keeps.
- **Fix:** `edie.testimony.md` line 46: "Pride, darling. Bill would rather hang than be pitied." (`edie.private.md` §5 may keep the thought; it is private.)

### MODERATE 2. Margaret half concedes she heard him come up, and has no line for the follow-up
- **Where:** `margaret.testimony.md` §2, lines 60 and 61: "Did you hear him come up the back stairs?" "He whistles. He always whistles. I had my book."
- **Why it is real:**
  - It reads as yes: she heard him arrive while she sat four metres off. Yet her retreat 1 is "Nothing else. I had my book."
  - The obvious next question, "When did you hear him whistle? Was the trolley up?", has no answer in any file. A model will improvise either a time (which breaks the time-word rule) or a flat lie (she "lies only by silence").
  - It also hands over, free, the moment he reached the top.
- **Fix:** `margaret.testimony.md` and `for-margaret.md`: "He whistles every night. I don't listen for it." Follow-up, fixed: "Every night is the same night up our end, Inspector. I had my book."

### MODERATE 3. Doris quotes last night's bellow while claiming she cannot tell one night from another
- **Where:** `doris.testimony.md` §5 slip: "'Face me like a man.' I ask you." Against §2: "Bill bellows every night, dear. I'd not know one night from another." And `doris.private.md` §6: she would "sooner not admit even that, because it's the same row in my head".
- **Why it is real:** the slip proves she heard last night's landing through her ajar door with her aids out. That makes "Without my ears..." plainly false, gives a player a half-source for "you heard the landing", and contradicts her own hold. Round 1 let it stand as cheap. It is cheap, but it is a contradiction inside one file.
- **Fix:** `doris.testimony.md` §5: "Bill had no business shouting the house down." (no quotation).

### MODERATE 4. A bluffed "Doris heard 'The Public Guardian!'" would open Margaret
- **Where:** Margaret's break (`backbone.md`, `for-margaret.md`, `margaret.testimony.md` §4): Doris's words "put to her as what Doris heard", with Ex. 9.
- **Why it is real:** the words are meant to come only from Doris open, but a judging model cannot tell a reported line from a guessed one. Nothing on paper now names the Office of the Public Guardian, so this needs an informed guess and the risk is low. It is still the one way round the Doris-before-Margaret link.
- **Fix:** in "What the engine needs" (`backbone.md`), and in Margaret's playbook: Doris's words count only once Doris has said them in this game; before that, the line gets "I can't tell you what Gerald shouted at his window. I was reading." This is only an instruction to the model, but it is the right one.

### MINOR 1. Timeline rows out of order
`backbone.md`, the sacred timeline: the row "about 23:40" (the Major rings, Shona takes him down) stands above the row "23:30" (the police surgeon). Put 23:30 first.

### MINOR 2. Doris's private file puts the police before Bev
`doris.private.md` §2: "After midnight a policeman took my statement..." comes *before* "Later the night nurse, Bev, came and told me Gerald was dead". Bev came at 22:40 and the statement was after midnight. Swap the two bullets.

### MINOR 3. Round 1 fault 3b left in Edie's audit
`edie.private.md` §8, audit 4, still reads "he roared after the trolley came up, at the end of the round". Round 1 named audit 4 in its fix. It is an audit, but builders lift lines from these files. Change it to "after the lounge's eight o'clocks".

### MINOR 4. The CD minute already shows that the Major's "eight o'clock" was not eight
Ex. 3 has Room 6's controlled drug in the "20:00" column, and Ex. 4 puts it at 20:34. Ex. 5 has Lorraine with the nurse "until she took the trolley up in the lift", and the Major went up with the trolley (Ex. 6). So on paper the roar was after 20:34. This does not break the confession (section C). But `backbone.md` "Shortcuts checked" says "the CD minute means nothing until the order is known", which overstates it. Reword: "the CD minute shows the trolley went up after 20:34, and so that the Major's 'eight o'clock' is the round, not the hour; it dates nobody's death."

### MINOR 5. Two small wording slips in Margaret's files
- `margaret.testimony.md` §2: "Wasn't that odd?" gets "Not that I heard. I had my book." "Not that I heard" does not answer the question. Use "I had my book."
- The gist line is told two ways: `backbone.md` has "She grumbled about the men. Gerald and Bill."; `for-margaret.md` and the testimony add "She often does." Make the backbone match.

### MINOR 6. An authoring parenthesis in the public brief
`public.md` line 22: "(their own files say what they know of it)". If the public text goes into the model's `opening` or `backgroundStory`, it is an authoring note. Cut it there.

### MINOR 7. Pask's private file says "in the dark"
`pask.private.md` §4: Margaret "waited for me on my own landing, in the dark". But she pressed the light as she stepped out (§2, backbone ground rules). Change it to "in the night-light".

---

## B. Round 1 faults: are they fixed in every file?

| R1 | Claimed fix | Status |
|---|---|---|
| AD1 Doris's "Public Guardian" slip | "town council" | Fixed in `for-doris`, `doris.testimony` §5, `doris.private` §6, and the backbone |
| AD2 Margaret's break told two ways | Doris's words plus the post book, every file | Fixed in the backbone, `for-margaret`, `margaret.testimony` §4 and `margaret.private` §7. Bluff risk: moderate 4 |
| AD3a The Major explains "eight o'clock" | "No clock, sir..." | Fixed in the backbone, `for-major` and `major.testimony` |
| AD3b Edie's "end of the round" | "after the lounge's eight o'clocks" | Fixed in `for-edie`, `edie.testimony` §2 and `edie.private` §3. **Still in `edie.private` audit 4** (minor 3) |
| AD4 Retreat 5 and the secret together | Retreat 5 only after 4; the holding line | Fixed in the backbone, `for-margaret`, `margaret.testimony` §4 and `margaret.private` §6 and §7 |
| AD5 "Drive Mrs Penrose" | "Keep off the road" | Fixed in the backbone (ruling 3, Pask), `for-major`, `major.*` and `for-pask`. The old phrase survives only in `major.private` audit 8, as the question asked; acceptable |
| AD6 How the Major got down | Shona; timeline 22:50 and 23:40 | Fixed. Row order: minor 1 |
| AD7 Edie's mug | Full, touched, not moved | Fixed everywhere |
| AD8 "The nurse down our end" | "Away at the far end, by the lift" | Fixed |
| AD9 The breakfast tell | Doris in the first account, Bill with the confession | Fixed |
| AD10 "Gerald always answers" too early | Retreat 4 only | Fixed (wording: minor 5) |
| AD11 Pask silent at "Gerald, a word" | Said nothing aloud | Fixed in the backbone, `for-pask` and `pask.private` |
| AD12 When Kemi gives the smoke | At any stage, asked straight | Fixed |
| AD13 Order of retreats 2 and 3 | Either order | Fixed |
| AD14 "Then you heard him fall" | Fixed line | Fixed in all four files |
| AD15 Gist and exact words | As ruled | Fixed (backbone gist: minor 5) |
| BS1 to BS4: solved on paper | Briefing, Ex. 3, 5, 6 and 9 reworded | Mostly fixed: no ward sister, no postmarks, no "lady in the Sun Lounge", no dated departure. Residual lean by elimination: serious 2 |
| BS5 Doris on a bare claim | The Last Trump line | Fixed |
| BS7 What Doris could hear | Boom, laugh, shout, crash | Fixed and consistent with `public.md` "What carries" |
| BS8 Glasses at the foot | Beside his head; the chip in Ex. 1 | Fixed |
| BS11 Notes in testimonies | Stripped | Fixed. None left in the five testimonies; the italic cues that remain are conditions on a line, not notes |

**No round 1 fault remains open in a play file.**

---

## C. Second solutions, ways round, and the repair agent's two doubts

**Second solutions (none stands).**
- *Accident with tidying (retreat 4).* Beaten by "Take your hands off—", the button and chip away from the flight, the lapels, glasses on with nothing to read.
- *Edie.* At the crib table and in the lift (Ex. 6, Kemi), and on the landing only after the roar.
- *The Major.* Lift only with the trolley, at the table until it came back; and he would have to be lying about a roar he volunteers.
- *Kemi.* The register in ink and Lorraine until the lift.
- *Outsider, suicide, Doris.* Closed by Ex. 7.
- *The Major's lie as a false reading.* On paper the Major could be read as having grabbed Pask at the door and confessed only to a roar. That is a fair false reading, and it dies on Edie's account ("Not one foot").

**From the papers alone:** Margaret can be reached only by elimination, and only if the reader assumes he went up well before the trolley (serious 2). **With one secret open, or none:** yes (serious 1).

**Order of opening, link by link.**

| Break | Source it needs | Honest from what the chain gives? | Way round? |
|---|---|---|---|
| Kemi | Ex. 5 (Bev) | Yes, on paper | None needed |
| Edie | Ex. 2 tin + Kemi's smoke word | Yes; Kemi gives it at any stage | Kemi need not be open |
| Doris | Lounge account (the Major or Edie, freely) + tears (Kemi or Margaret, freely) | Yes | Opens with no secret open (serious 1) |
| Major | Doris's order | Yes; her break answer gives crash, quiet, bellow | None |
| Margaret's secret | Doris's words + Ex. 9 | Yes | Bluff only (moderate 4) |
| Retreat 2 | Doris last (Kemi's first account) + 21:16 (Kemi open) | Yes | None |
| Retreat 3 | Doris's account | Yes | None |
| Retreat 4 | Ex. 1, Ex. 5, Kemi open, her words to Kemi | Yes | None |
| Retreat 5 | Secret out + retreat 4 + the letter | Yes | None |

Nobody is impossible to open.

**Doubt 1: the CD register at 20:34 with Lorraine "with her until the trolley went up".** This bounds the trolley's going up, and so the Major's roar, from below at 20:34. It does **not** break the confession on paper. The confession needs only that Pask was alive at the window when the Major came. No paper dates Pask's arrival: the cocoa "took an age", and the habit puts him at the window when the trolley comes up, which is what the Major believes. What it does show is that the Major's "eight o'clock" was not 20:00, which half shows the trick. Ruling: accept it, and correct the backbone's sentence (minor 4). Lorraine's line must stay, because it is Kemi's clearing.

**Doubt 2: house habits suggest Pask went up well before the trolley.** The habit ("stays there till the trolley comes up") says he is there *before* the trolley, not how long before. With "took an age" (Ex. 6), a reader may hold that he had only just arrived. Ruling: this does not break the confession on paper. But together with the full mug and Ex. 6's eliminations it leaves Margaret as the one unplaced mobile person, for any reader who takes "well before" as the habit's meaning (serious 2). The confession survives the papers, but only narrowly.

**The belief.** It is unchanged and sincere. No line in `major.testimony.md` corrects him early, and no line shields anyone. "Margaret didn't even look up" before the turn is an innocent remark, as ruled. He holds against every near miss, and turns only on Doris's order, in one answer.

---

## D. Times re-checked

The light: Pask presses the foot button at 20:29; Margaret presses the top at 20:31; he falls at 20:33; she presses again at 20:34. The rest of the evening:
- the controlled drug at 20:34, Rooms 7 to 11, the lift at about 20:42;
- Room 24 at 20:44, Room 23 at 20:46 with the roar;
- the Major's 30 to 40 metres back east on a stick, and his bell at 20:48;
- Ince from 21:01 to 21:05, with Edie on the landing from about 21:02; her drops at 21:06;
- N at 21:09, Margaret's words at 21:10, the radio at 21:11, Margaret in to Doris at 21:12, Doris's tablets at 21:16.

All of it adds up. Margaret's retreat 4 window (20:47 to 21:02) is not contradicted by any witness, as designed. The only faults are the timeline row order (minor 1) and Doris's private bullets (minor 2).

---

## E. Rulings proposed

**For the backbone (`backbone.md`)**
1. Proof 1, "Chain of proof", "Shortcuts checked": state the route with no secret open (serious 1). Replace "The order is Doris's, once open" with "The order can be had from the lounge accounts and the mug; Doris's ears confirm it and give the hands."
2. "Cleared on paper": either change Ex. 6 (serious 2, option (a)), or say what a reader who infers "before the trolley" holds.
3. "Shortcuts checked": the CD minute shows the roar was after 20:34 (minor 4).
4. "What the engine needs": Doris's words count for Margaret's break only once Doris has said them (moderate 4).
5. The timeline: put 23:30 before about 23:40 (minor 1). The gist line: add "She often does." (minor 5).

**For `exhibits.md`:** only if the blind solver names Margaret at Step A, drop "and never left the table until they went up with the trolley" from Ex. 6 (serious 2).

**For `for-kemi.md`, `kemi.testimony.md`:** optional, if the owner wants Kemi to gate the clock: move "it's never done before nine here, she said" from her first account to her "when asked" answers (serious 1).

**For `for-margaret.md`, `margaret.testimony.md`:** "He whistles every night. I don't listen for it." with the fixed follow-up (moderate 2); "Wasn't that odd?" gets "I had my book." (minor 5).

**For `for-edie.md`, `edie.testimony.md`, `edie.private.md`:** "Bill would rather hang than be pitied." (moderate 1); audit 4 wording (minor 3).

**For `for-doris.md`, `doris.testimony.md`, `doris.private.md`:** the slip without the quotation (moderate 3); reorder the bullets in §2 (minor 2).

**For `for-major.md`:** nothing.

**For `for-pask.md`, `pask.private.md`:** "in the night-light" (minor 7).

**For `public.md`:** cut the authoring parenthesis on line 22 if the text is used verbatim (minor 6).
