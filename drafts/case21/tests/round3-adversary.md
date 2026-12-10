# Case 21, round 3: the adversary

What I read: the adversary brief (`stage3d-adversary-brief.md`) and the repair brief (`stage3e-repair-brief.md`) for the engine's limits; in `tests/`, `round2-adversary.md`, `round2-blind-solve.md`, `round2-repairs.md`, and `round1-repairs.md`; the backbone's `## Changes after round 1` and `## Changes after round 2`. Then all of `case21/` as it stands: `backbone.md`, the eight files in `briefs/`, the six `*.private.md` and the five `*.testimony.md`. I did not open `tests/round3-blind-solve.md`.

**Verdict: NOT CLEAN, but close. 11 faults: 0 serious, 2 moderate, 9 minor.** No second solution stands. Every round 2 fault marked fixed is fixed in every play file (briefs and testimonies). The papers no longer point at Margaret. The proof stands without her conceding her hands. The only moderate fault that needs a change is a likely stall at Doris: the second half of her trigger (Kemi's word of the tears) is hard to come by even once Kemi is open. One line in Kemi's files fixes it. The other moderate fault is a ruling to accept: once part 1 is earned, part 2 can be reasoned from house structure without Kemi. With the Kemi line changed, I would pass the case to the build.

---

## A. Faults, most serious first

### MODERATE 1. A stall at Doris: the tears are hard to get, even with Kemi open
- **Where:**
  - `kemi.testimony.md` §4, line 164: "**Mrs Penrose?** '21:16. Last.'" The tears come only to "Mrs Penrose. How was she, truly?" (lines 182 and 183).
  - `for-kemi.md` line 85 ("Any single room or person: its line") and line 89 (the tears only "when asked").
  - Before she opens: "In bed, with Mrs Ainsley beside her ..." and "I was there with her tablets, not looking at faces" (lines 88 and 91).
  - `doris.testimony.md` §3 line 90: to Edie's opened account alone, Doris says "He was there every night, dear. I still heard nothing." Nothing in that tells the player that a second fact is wanted, or what it is.
- **Why it is real:**
  - Doris needs two things: Edie's opened account and Kemi's opened word of the tears.
  - Nothing a player holds suggests that Doris cried. No exhibit says so. Bev says only that she told Mrs Penrose with Mrs Ainsley there. Kemi's "She's tired, nurse" also sits behind her secret.
  - So the idea of tears has to come from the player. A player who does Kemi's room-by-room reading ("Ask me any room") and asks for Mrs Penrose gets the minute and no more. They then come to Doris with Edie's account, are refused, and have nothing to go on. At Medium that is a real stall, and Doris gates the Major, Margaret's secret and retreats 3, 5 and 6.
  - It is also a person acting without a reason. Once open, Kemi owns every failure of the night at once: no search, no call, the handover. She has no motive left to keep back "she'd been crying and I let it go", which is one more failure of the same kind. She would say it the moment Room 15 comes up.
- **Smallest change:**
  - `kemi.testimony.md` §4 line 164: "**Mrs Penrose?** '21:16. Last. She'd been crying. Mrs Ainsley answered for her, and I let it go.'"
  - `for-kemi.md` line 85: add "For Mrs Penrose she adds, unasked, that she had been crying and Mrs Ainsley answered for her."
  - Same note in `kemi.private.md` §7 and in the backbone (Kemi, "Once open").
  - Optional second prompt: in `doris.testimony.md` §3, give the line for Edie's account alone a stage cue ("*Her eyes fill; she looks at the pot by the bed.*"), so that a player thinks of the tears.
  - The gate does not move: Doris still needs both facts, and Kemi still gives the tears only once open.

### MODERATE 2. Part 2 (the alibi covers the wrong hour) can be reasoned without Kemi once part 1 is earned
- **Where:** all of this is free, before any secret:
  - `public.md` lines 22 and 41: residents who sit up in the lounge go up in the lift with the trolley.
  - `public.md` line 32: the Major rides only with the trolley.
  - Margaret: "I have mine at the hatch, Inspector, and go up with my book."
  - Doris, pressed (`doris.testimony.md` line 67): "In the Sun Lounge with her book. She reads there after her tablets."
  - The Major (`major.testimony.md` line 288): at the roar Margaret "didn't even look up from her book".
- **Why it is real:**
  - From these, a player who already holds part 1 (dead before the trolley, from Edie open) can say: "Doris's eight o'clocks came after the trolley came up, after the roar, because the Major saw Margaret in her chair. So Margaret was alone in the Sun Lounge when he came up."
  - The director's second accepted form ("Margaret only went to Doris at the end of the round, so she had no alibi") does not require "after nine". So part 2 would be accepted without Kemi.
  - The backbone says this itself (`backbone.md` line 284). That makes it honest, but it is not quite the lead author's standard that each of the three parts needs an opened secret.
  - It cannot be closed without rewriting how the round is described in public, and the trick ought to be reasonable once the order of the evening is known.
- **Ruling proposed:** accept. Restate the standard in "Shortcuts checked": part 1 needs Edie open (or Doris); part 3 needs Doris open and Margaret's secret; part 2 follows from part 1 by reasoning; Kemi's handheld gives its proof ("last, after nine", "alone from 19:58") and the elimination. No file change beyond that sentence.

### MINOR 1. The Major never vouches for Edie at the table, though the backbone says he does
- **Where:** `backbone.md` line 271 clears Edie by "(the Major; Kemi)". But `major.testimony.md` line 228 says only "Never left the table. Ask Edie. Ask Joan and Stan.", and `for-major.md` line 163 has "Bill never left the table." Only `major.private.md` line 95 says "Wednesday she was at the table all through".
- **Why it matters:** before the trolley, Edie's alibi rests on her own "Not one of us" and on Exhibit 6's "the four of them played crib". It does not decide the case: she has no tie to the letter, and Doris's order is enough. But the elimination claims a line that no one says.
- **Fix:**
  - `for-major.md` §"What happened": "Asked whether Edie left the table: 'Not she. She was taking my money all evening.'"
  - Same line in `major.testimony.md` §2, after line 228.

### MINOR 2. Smaller stall at Edie: only one route to Kemi's word of the smoke
- **Where:**
  - Kemi gives the smoke only "asked straight" about Mrs Marsh (`kemi.testimony.md` lines 102 to 106).
  - Edie's useful slip "I'd had a mint" is listed among her slips (`edie.testimony.md` line 383). But her §2 answer to "When did the nurse come to you?" (line 291) leaves it out.
- **Why it matters:** the chain is still fair. The lipstick ends point to Edie; Exhibit 3 shows Kemi gave her drops; Margaret's "What Edie does at that window is Edie's business" says Edie has a habit there. But an ordinary player may not think to ask the nurse about a smell.
- **Fix:** `edie.testimony.md` line 291: "After Mr Ince. She put in my drops. I'd had a mint, darling; one does." Same in `for-edie.md` (first account notes).

### MINOR 3. Kemi gives a piece of the round's order before she is open
`kemi.testimony.md` line 103: "Her drops, before Mr Pask's." This breaks her own rule of "no order of the round" (`for-kemi.md` line 21). It does no harm, since 16 before 14 is only the walk west, but it is out of step. Fix: "Her drops. Fine. Minty."

### MINOR 4. Kemi's "Their names are on the handheld" is a fib with a thin reason on file
- **Where:**
  - `kemi.testimony.md` line 61; `for-kemi.md` line 70; `kemi.private.md` line 116.
  - She knew Mrs Ainsley by name and photograph from the hatch (`for-kemi.md` line 40).
- **Why it matters:** the files give her reason as "it leads to the handheld and the blank", which hardly fits "which lady". As played, it holds: a frightened first-shift nurse giving as little as she can. A player reads it as evasion, which suits her false trail. But a model may break it on a push.
- **Fix:** give her a true reason in `kemi.private.md` §6 and `for-kemi.md` line 70. Naming the lady in the Sun Lounge names where she stood: at a door a few steps from the stair door she never opened, with a resident missing. Keep the line as it is.

### MINOR 5. The crib count does not fit the clock
- **Where:**
  - "Before the first game was done; we played two more after he'd gone." This is in `for-edie.md` lines 22 and 77, `edie.testimony.md` line 135 and `edie.private.md` lines 24 and 116.
  - "Two more games" is also in Doris's break wording (`for-doris.md` line 72, `doris.testimony.md` line 106, `doris.private.md` line 103) and in the backbone (lines 33, 119, 135, 283, 298, 488).
- **Why it matters:** he left at about 20:28 and the trolley came back at about 20:41. Finishing one game of crib and playing two more in thirteen minutes is not possible. No player will time it, but it is a slip in the backbone.
- **Fix (if wanted):** "we finished that hand and played another game after he'd gone", and in the break wording "a game and more before the trolley came", everywhere. Or leave it and note it as accepted.

### MINOR 6. "Stone cold" at about 21:02 is strong
The cocoa was poured at about 20:30 and stood full on a sill over a working radiator in November. Half an hour later it would be cold to drink, with a skin, but hardly "stone cold". The logic only needs "full". If it is changed, it changes in `for-edie.md`, the Edie testimony and private, Doris's break wording in three files, and the backbone (proof 1, Doris, Edie, Solution chain, Shortcuts). The cheaper course is to accept it as Edie's theatrical word.

### MINOR 7. Stale lines in private files
Builders lift from these files, so they should not contradict the play files:
- `margaret.private.md` line 5: "I'm first at the hatch and Doris is last." This is her self-description, against her play line "The order of the round is the nurse's business". Fix: "The trolley is my clock."
- `doris.private.md` line 68: Margaret "comes in to me when the trolley reaches our end". Line 74: "I'm always last". Both sit in §5, which builders may use for relationships. Fix: line 68 "for my eight o'clocks, every night"; line 74 drop "I'm always last".
- `edie.private.md` line 81: "a man who shouted at an empty landing". This is her private thought, allowed by round 2's ruling. Leave it.
- `kemi.private.md` line 38: "The east rooms after that." She was working west from Room 22. Fix: "The rooms on west after that."

### MINOR 8. Superseded rulings in the backbone are not marked
`backbone.md` rulings table, row 11 (line 447: Margaret gives the tears "at any stage, when asked, before any retreat") and row 16 (line 452: Kemi's first account "corrected in place to 'Mrs Penrose is always last ... never before nine'"). Both are overruled by round 2, changes 3 and 5. The file says later tables win, but a builder reading the table cold will meet two wrong rulings. Fix: add "(superseded after round 2)" to both rows.

### MINOR 9. Formatting slip
`for-margaret.md` line 104: the bold around "I can't tell you what Gerald shouted at his window. I was reading." is never closed. Fix: add the closing `**`.

---

## B. Round 2 faults: are they fixed in every file?

| R2 | Claimed fix | Status |
|---|---|---|
| S1 The killer with no secret open | Order of the evening behind Edie; order of the round behind Kemi | **Fixed for part 1 and part 3** in all files: the Major's "Before me. That's all I'd swear to." (backbone, `for-major` line 163, `major.testimony` line 216, `major.private` line 36); Edie's "He went, we played, we came up." (backbone, `for-edie` line 49, `edie.testimony` line 222, `edie.private` §6); Kemi's first account without the order (backbone line 145, `for-kemi` "Her first account", `kemi.testimony` line 5); Margaret's "nurse's business" (all four files); Doris's "Ask the girl" (all files). Part 2 can still be reasoned from structure: moderate 2 above, already disclosed in the backbone |
| S2 Papers point at Margaret | Exhibit 6 loosened; "drinks it scalding" off paper | **Fixed.** Exhibit 6 is the same in `exhibits.md` and the backbone. "Scalding" is not in `public.md` or the exhibits (only in Edie's files, Pask's brief and the backbone's note). Margaret's public habit reads "sits with Mrs Penrose for her eight o'clocks" |
| M1 Edie's "empty landing" | "Pride, darling..." | Fixed in `for-edie` line 54 and `edie.testimony` line 258. Private thought kept (minor 7, left) |
| M2 Margaret's whistle | Fixed pair | Fixed in the backbone, `for-margaret` line 75, `margaret.testimony` lines 61 and 64, and `margaret.private` §6 |
| M3 Doris quotes the bellow | No quotation before open | Fixed: `doris.testimony` lines 34 and 192, `for-doris` line 67, `doris.private` §6 |
| M4 Bluffed "Public Guardian" | Counts only once Doris has said it | Fixed in the backbone (lines 108 and 343), `for-margaret` line 100, `margaret.testimony` line 205 and `margaret.private` §7 |
| m1 Timeline order | 23:30 before 23:40 | Fixed |
| m2 Doris's private bullets | Bev before the police | Fixed (`doris.private` §2) |
| m3 Edie's audit 4 | Reworded | Fixed |
| m4 CD minute | Reworded | Fixed (backbone line 282) |
| m5 Margaret's "Wasn't that odd?"; the gist | "I had my book."; "She often does." | Fixed in every file |
| m6 Public parenthesis | Cut | Fixed |
| m7 Pask "in the dark" | "with the stair light on" | Fixed (`pask.private` line 65) |
| BS3 Glasses and chip | Fixed line at retreats 4 to 6 | Fixed in the backbone, `for-margaret` line 94 and `margaret.testimony` lines 168, 186 and 192 |
| BS4 Kemi from 20:21 to 20:34 | Rooms 4 and 5; radio | Fixed everywhere (section D) |

**No round 2 fault remains open in a play file.** The stale private lines (minor 7) and the superseded rulings rows (minor 8) are left over from earlier rounds.

---

## C. Reaching Margaret: how far each route gets

**From the papers alone.**
- The confession leads. The Major writes to every authority (public brief), and Room 22 has a signed-for official letter next to a council concern, so the paper reading is "he reported Pask, went up, had it out with him, and owns only to a roar".
- The button, the chip and the lapels say "someone at the top", which fits the Major.
- Nothing on paper says he never set foot on the landing ("NO STAIRS" is not "no landing").
- Edie's lipstick puts her on the landing at some point. Kemi is the nurse on paper, and the one who searched nowhere.
- Margaret is "independent" and covered by Doris's word. Her Room 12 letter is one of two.
- Nothing dates the cocoa or says how he drinks it.
- My reading: the Major about 45%, Edie about 20%, Margaret about 15 to 20%, Kemi about 15%, Doris 0 to 5%. **The standard is met.**

**No secret open (first accounts and pressed answers only).**
- Edie's and the Major's first accounts take the Major off the landing ("Not one foot ... I was looking straight at him"). So the hands at the top belong to someone else.
- Margaret's fixed line puts Edie on the landing after the roar, and Edie's "till my drops" is plainly a lie. That is a strong decoy.
- Asked, the Major says Room 22's letter was the DVLA's ("I said I would. I wrote to the DVLA."). That leaves Room 12's signed-for official letter as the only unexplained one, beside the council concern. That is a motive pointer at Margaret with no secret open. I accept it: motive is not the "how", and the backbone says so.
- Add Margaret's "Who says?" walls and her not telling Bill to pipe down.
- My reading: Margaret about 40%, Edie about 25%, Kemi about 15%, the Major about 15%.
- No part of the "how" can be proved:
  - Part 1 rests on the unanswered challenge and a full mug, and the Major's "sulking, only just there" answers both.
  - Part 2 depends on part 1.
  - Part 3 is elimination with no clock.
- A bold player could guess right and win. That is true of any case with a spoken gathering. **Each part's proof still needs an opened secret.**

**Only Kemi open.**
- Part 2 is fully earned: Margaret first at 19:58 and alone until 21:12 (retreat 2); Doris last at 21:16.
- Kemi is cleared by Rooms 4 and 5, Lorraine and the register.
- "He's always wandering" is Margaret's.
- Retreat 4 can also be forced, and it should be (Exhibits 1 and 5, Kemi open, her words to Kemi): she admits going down, closing his eyes and folding his glasses, then telling the nurse he wanders.
- That puts Margaret at about 70%. But retreat 4's lie ("after Bill's noise") **props up** the Major's order, so it is a good twist, not a leak.
- Part 1 is inference only. His tablets at 20:20, the lift at about 20:42 and "took an age" leave room for the Major's reading, and no one says he drinks it at once.
- Part 3 has no "Take your hands off—" and no letter.
- **So with Kemi alone the player has the suspect, but not the case.** This meets the standard.

---

## D. Order of opening, link by link

| Break | Needs | Forced? | Playable at Medium? |
|---|---|---|---|
| Kemi | Bev's statement (Ex. 5) against "I handed it over" | Way in, on paper | Yes; the most natural move in the case |
| Edie | The tin (Ex. 2) + Kemi's word of the smoke (asked straight, at any stage) | Kemi need not be open | Mostly. Pointers: the lipstick, Ex. 3 (Kemi gave her drops), Margaret's "What Edie does at that window". Add the mint line (minor 2) |
| Doris | Edie's opened account + Kemi's opened word of the tears | Yes: both are behind secrets (`for-edie` lines 49 and 50; `for-kemi` line 70; Margaret "Who says she had?") | **Stall risk** (moderate 1). Fix: Kemi gives the tears unasked on Room 15 once open |
| The Major | Doris's order | Yes; only Doris has it | Yes; Doris's break answer is the order itself |
| Margaret's secret | Doris's words + Ex. 9 | Yes | Yes; "The Public Guardian!" beside the Room 12 line is plain |
| Retreat 2 | Kemi open (Doris last, 21:16) | Yes | Yes |
| Retreat 3 | Doris open | Yes | Yes |
| Retreat 4 | Ex. 1 + Ex. 5 + Kemi open + her words to Kemi | Yes | Yes, though it is a bundle; the round 2 blind solver managed it |
| Retreat 5 | Secret out + retreat 4 + the letter with Doris's words | Yes | Yes; "I read in the Sun Lounge. I spoke to nobody." tells the player there is a story to break first |
| Retreat 6 | All of it | n/a | n/a |

**Nobody is impossible to open.** The only place I would expect an ordinary player to stall with no idea what to ask is Doris's second fact (moderate 1). The partner's question ("In what order did the trolley reach them?") stays worded as it is. It does not help at Doris, and it needs no change: its true answer is Kemi's reading once she is open.

---

## E. New faults from the second repair: checked

**1. Edie's new lie, "I went in to my room till my drops".**
- *Who saw her go where.*
  - Margaret, from her chair facing the corridor, saw her cross. That is her fixed line, and it is true.
  - Kemi was shut in Room 17 from 21:01 to 21:05 and saw nothing.
  - The Major was back in Room 22 by 20:48.
  - Doris saw nothing.
  - So only Margaret contradicts Edie, and that is **pressure, not a mistake.** It tells the player that Edie is lying and points at her secret. Edie's answer ("I may have put my nose out of my door for the harbour lights") is a terrible liar's half-step, in character, and it is not a break.
  - It is also in Margaret's interest to say it, and it is true. She lies only by silence, and turning the eye to Edie costs her nothing.
- *Her drops on the chart.* Exhibit 3 has "Rm 16 Marsh ... drops (21:00) KA", a column heading and not a minute. Her drops were 21:06 by the handheld, and she was back in Room 16 by 21:05. The smoke and mint at 21:06 fit a cigarette between 21:02 and 21:05.
- *Every other file.* Her lie is the same in the backbone (lines 136 and 137), `for-edie` (lines 45 and 60), `edie.testimony` (lines 3 and 261), `edie.private` §6, and the break answer ("I didn't go in to my room till my drops"). No file still has "for the lights".

**2. Doris keeping back her own place on the round.**
- "Ask the girl, dear. I'm in bed; I don't follow the trolley about." (`doris.testimony` line 25)
- It is half untrue (she knows she is last). But it reads as a bedbound woman's crossness, not a guilty lie. Her stated reason, that she shuts the whole evening because every "when" leads her back to that landing, is thin but human.
- Once open she gives "I'm always last, dear" freely, which is consistent.
- No change needed (only the stale private lines, minor 7).

**3. Kemi's "Their names are on the handheld".** It fits her stance of the handheld as a wall, but its reason on file is thin. See minor 4 for a reason that ties it to her real secret.

**4. The new timeline rows.**

| Clock | Event | Source |
|---|---|---|
| 20:23 | Kemi goes east; Pask "at the table" | Kemi, pressed |
| 20:23 | The nurse goes east "before he'd got his milk on" | Edie, open |
| 20:25 | Room 4 | handheld |
| 20:27 | Room 5 | handheld |
| 20:28 | Radio from Room 5's door | |
| | Lorraine from the east wing to the clinic | |
| | Sign out | |
| 20:34 | Given in Room 6, 20 m from the lift | CD register |

- It all adds up. Lorraine's statement ("called her to witness ... stayed with her until the nurse took the trolley up") fits a radio call and does not need to mention it.
- Pask cannot reach the top before about 20:29 to 20:31 (cocoa after 20:23, "took an age"). So Kemi is never free when he is on the landing.
- The only window in which she relies on her own record is 20:27 to 20:30. A dash from Room 5 to the top of the back stairs and back to the clinic, with Lorraine arriving "straight", does not fit. She also has no tie to the letter.
- The upstairs rows (20:44, 20:46, 20:48 and 20:50, 21:01 to 21:05, 21:06, 21:09, 21:10 to 21:12, 21:16) were re-checked in round 2 and are unchanged.

---

## F. The sound rule and the proof of hands

**The proof as the player would say it at the gathering.**
1. "The eight o'clocks is the round, not the hour.
2. The Commander left the lounge long before the trolley. Mrs Marsh, once she owned up, says two games before. He never lets his cocoa sit, yet it stood on the sill brim full and cold.
3. Mrs Penrose, a metre and a half away, heard his boom, 'The Public Guardian!', his laugh, 'Take your hands off—', and the crash. Then a long quiet. Only then the Major. So he was dead before the trolley came up, and the Major shouted at a dead man.
4. Someone had hold of him at the top. Under the radiator, away from the flight, lie a button torn from his blazer and a chip of the lens he was reading through. His lapels were pulled crooked.
5. Who could be there before the trolley?
   - Not the nurse: Rooms 4 and 5, then with Lorraine from the controlled drug to the lift.
   - Not the Major or Mrs Marsh: at the crib table till the trolley came back.
   - Not Mrs Penrose: hoisted. Nobody else on that floor can stand. Nobody came in or went out.
   - Only Mrs Ainsley. She had her tablets first, at 19:58, and was alone in the Sun Lounge, four metres away with the door open, until she went in to Mrs Penrose last of all, after nine. Her 'eight o'clocks with Doris' cover the end of the round, not the time he came up.
6. He was reading her letter. 'The Public Guardian!'; nothing to read on him; Room 12 signed for an official letter that morning; she produced the Office of the Public Guardian's reply from her handbag.
7. She owns that she stood at his window with it and he laughed. Mrs Penrose heard no gap between that laugh, 'Take your hands off—' and the crash.
8. Then she went down, closed his eyes, folded his glasses into his pocket, took her letter, and told the nurse he's always wandering."

**Attacks.**
- *"Doris's ears are one hoisted, aid-less woman."*
  - Her ears are backed by the public rule on what carries (a boom and a shout, not talk).
  - They are backed by the button and chip in the corner, away from the flight.
  - They are backed by the lapels, and by glasses on his face at the top with nothing to read.
  - Most of all, they are backed by Margaret's own retreat 5: she was there at "The Public Guardian!" and the laugh.
  - The order also stands without Doris, on Edie's account and the full mug.
- *"He fell after she left, as she says."* Doris heard no gap: "Take your hands off—" was cut off by the crash. Someone's hands were on him, and by her own word Margaret was the one there. The button was torn, not dropped.
- *"Edie, on the landing at about 21:02."* He was dead before the trolley (Edie's mug, Doris's order), so whoever was on the landing at 21:02 is irrelevant to the fall.
- *"Kemi."* The register and Lorraine (section E.4). She had no tie to the letter.
- *"Shove against a struggle."* This is an accepted limit. Either way it is her hands, and it is manslaughter. The game asks who killed him.
- *"Margaret never concedes."* She does not have to. She is named by her own letter and her own retreat 5, she is placed by elimination, and the order is proved by two independent legs.

**The proof stands.** It rests on Doris's opened account, the button and chip, the letter, and the elimination from Kemi's handheld. Retreat 5 is the hinge: it puts her at the window at the moment Doris's sounds run into the crash. The "fixed line" on the glasses gives her a non-answer to the chip, and the player does not need more.

---

## G. Rulings proposed

**For the backbone (`backbone.md`)**
1. Kemi, "Once open": on Room 15 she adds the tears unasked (moderate 1).
2. "Shortcuts checked", Part 2: say plainly that once part 1 is earned, part 2 follows by reasoning from structure; Kemi's handheld proves it ("last, after nine; alone from 19:58") and gives the elimination (moderate 2). Accept.
3. "Elimination", Edie: cite the Major's new line (minor 1).
4. Rulings table, rows 11 and 16: mark "(superseded after round 2)" (minor 8).
5. Optional: the crib count and "stone cold" (minors 5 and 6). Change everywhere or note as accepted.

**For `exhibits.md` and `public.md`:** nothing.

**For `for-kemi.md`, `kemi.testimony.md`, `kemi.private.md`:**
- Room 15 once open: "21:16. Last. She'd been crying. Mrs Ainsley answered for her, and I let it go." (moderate 1)
- "Her drops. Fine. Minty." before open (minor 3).
- A true private reason for not naming the lady: she would be naming the door a few steps from the stair door she never opened (minor 4).
- `kemi.private` line 38: "The rooms on west after that." (minor 7)

**For `for-edie.md`, `edie.testimony.md`:** "After Mr Ince. She put in my drops. I'd had a mint, darling; one does." (minor 2)

**For `for-major.md`, `major.testimony.md`:** "Asked whether Edie left the table: 'Not she. She was taking my money all evening.'" (minor 1)

**For `for-doris.md`, `doris.testimony.md`, `doris.private.md`:**
- Optional stage cue on the line for Edie's account alone (moderate 1).
- `doris.private` line 68: "for my eight o'clocks, every night".
- `doris.private` line 74: drop "I'm always last" (minor 7).

**For `for-margaret.md`, `margaret.private.md`:**
- Close the bold at `for-margaret` line 104 (minor 9).
- `margaret.private` line 5: replace "I'm first at the hatch and Doris is last" with "The trolley is my clock" (minor 7).

**For `for-pask.md`, `pask.private.md`:** nothing.

**Pass to the build?** Yes, once moderate 1 is applied: one line in Kemi's testimony and brief, with the matching note in the backbone and her private file. Moderate 2 is a ruling to accept. Everything else is minor and may be done in the same pass or during the build.
