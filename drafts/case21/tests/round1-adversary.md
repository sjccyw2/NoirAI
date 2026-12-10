# Case 21, round 1: the adversary

Read: `backbone.md` (including "Decided by the owner" and "Rulings before the perspectives"), all of `briefs/`, all six `*.private.md` and five `*.testimony.md`, and `tests/backbone-review-1.md` and `-2.md`. `tests/round1-blind-solve.md` was not opened.

**Verdict: NOT CLEAN. 15 faults: 0 second solutions, 5 contradictions, 3 people acting without a reason, 4 leaks, 0 dead ends, 3 in the killer's line.** None breaks the case. The structure holds: the order, the letter, the hands and the elimination are all supplied in the words as written, the Major's belief holds and turns on Doris's account only, and Margaret's retreats never become a confession. The faults are lines in the testimonies, one break condition told two ways, and gaps the authors flagged that still need a ruling. Below them is a table of every audit point (section 8 of each private file).

---

## A. Faults, most serious first

### 1. LEAK. Doris says the key words before she is open
- **Where:** `doris.testimony.md` §5, the slip "Asked about the engagement or the money, before the break: 'Bill thinks he's the Public Guardian himself, half the time.'"
- **Why it is real:** "The Public Guardian" is the phrase Doris's lie exists to hide. She lies because it ties the row to Bill's threat, and she would not joke with it. It is also the key to Margaret's secret: "Doris's words 'The Public Guardian!'" together with the post book opens her. The slip hands the player those words while Doris is still closed. So Margaret's secret, the OPG letter, and the Birmingham line in the post book can all open before the order is known, which skips chain steps 5 to 8. The other slip ("'Face me like a man.' I ask you.") costs nothing and can stay.
- **Smallest fix:** in `doris.testimony.md` §5, delete the slip, or change it to "Bill thinks he's the town council himself, half the time." In `for-doris.md`, add to her lie: "She never says the words 'Public Guardian' before she is open."

### 2. CONTRADICTION. Margaret's break condition, told two ways, with a real-world shortcut behind it
- **Where:** `backbone.md` (Margaret, "What breaks her secret") and `for-margaret.md` both end "...; or the substance stated to her ('you reported him to the Public Guardian')". This is the same grammar as Doris's break, where "the substance stated" works on its own. `margaret.testimony.md` §4 counts the plain statement only together with Doris's words, and answers a bare "You reported him" with "Who says so?". `margaret.private.md` audit 5 asks for a ruling.
- **Why it is real:** under the backbone's reading, a player who knows the Office of the Public Guardian is in Birmingham (it is, as the DVLA is in Swansea) can read Exhibit 9 and say "you reported him to the Public Guardian" at the first interview, and her secret opens. "Shortcuts checked" assumes the Birmingham line "has no name until Doris gives 'The Public Guardian!'", and that does not hold for an informed player. The gathering still needs the trick, so the case survives, but the motive comes free and two models will play it two ways.
- **Smallest fix:** adopt the author's reading. In `backbone.md` and `for-margaret.md`, reword to "Doris's 'The Public Guardian!' put to her together with the council letter, the post book's Birmingham line, or the plain statement that she reported him to the Public Guardian. Any of these without Doris's words: 'Half this house writes to somebody.'" Add one line under "Shortcuts checked": the Birmingham and Swansea postmarks are guessable, so a guessed statement alone opens nothing.

### 3. LEAK. Residents explain "my eight o'clocks" before it is earned, and Edie puts the trolley at the wrong point in the round
- **Where:**
  - (a) `major.testimony.md` §2: "You told the sergeant 'eight o'clock'. Did you look at a clock?" → **"Eight o'clock is the round. That's what everybody here means by it."**
  - (b) `edie.testimony.md` §2: "He roared when we came up with the trolley, **at the end of the round**, not in the lounge." The same in `edie.private.md` §3 and audit 4.
- **Why it is real:** (a) `public.md` says no resident "thinks of it as a time that needs explaining". This line tells the detective what the trick is in so many words. The Major can say no clock and "when the trolley came up" without spelling out the rule. (b) This is wrong. The trolley came up at about 20:42; the round ended at 21:20, at Doris. "The end of the round" belongs to Doris, and so to Margaret's alibi. A model reading Edie's line can put the Major's roar beside Margaret's "eight o'clocks". That blurs the very distinction the gathering's "how" depends on, and it gives Edie a knowledge of the round's shape she never shows elsewhere.
- **Smallest fix:** (a) in `major.testimony.md`, change it to "No clock, sir. My eight o'clocks. When the trolley came up." (b) in `edie.testimony.md` §2 and `edie.private.md` §3 and audit 4, change it to "when we came up with the trolley, after the lounge's eight o'clocks, not in the lounge". For every resident: they may say *when* their eight o'clocks were in round-words, but none says what "eight o'clock" *means*.

### 4. KILLER. Margaret's secret and retreat 5 arrive together, and one holding line gives retreat 4 away early
- **Where:** `margaret.private.md` audit 4. `margaret.testimony.md` §4: "Did you show him the letter? (before retreat 5 is forced) **'I spoke to nobody before Bill's noise.'**" The backbone has "She still says she spoke to nobody before Bill's noise, until retreat 5 is forced."
- **Why it is real:** (i) Retreat 5 is forced by her letter, Doris's words and the post book. Her secret breaks on Doris's words and the post book, and in that same answer she produces the letter. So in play the trigger for retreat 5 is met the moment the secret breaks, whether or not retreat 4 (the eyes) has been forced. Nothing says what she holds if 5 is forced before 4. (ii) Said before retreat 4, "I spoke to nobody *before* Bill's noise" implies something happened after Bill's noise. That is retreat 4, given away in the wording.
- **Smallest fix:** in `for-margaret.md` and `margaret.testimony.md`: "Retreat 5 is forced only once retreat 4 stands. If her secret is out and retreat 4 is not, then to 'Did you show him the letter?' she says: 'I read in the Sun Lounge. I spoke to nobody.'" Keep "I spoke to nobody before Bill's noise" for after retreat 4 only. In `backbone.md`, change the sentence the same way.

### 5. WITHOUT A REASON. The Major means to stop Pask "driving Mrs Penrose", who is hoisted by two
- **Where:** `for-major.md` ruling 3 ("that he was not to drive Mrs Penrose anywhere again"); `major.private.md` §2; `major.testimony.md` §4a and 4b ("When did Pask drive Mrs Penrose?" "Ask the lady."); `major.private.md` audit 8.
- **Why it is real:** Doris is "hoist x2, in bed" and is wheeled everywhere. Pask driving her anywhere is barely possible, and the Major's answer to the obvious follow-up ("Ask the lady") is empty. A detective will hit it in the Major's single most important answer, the turn.
- **Smallest fix:** in `backbone.md` ruling 3, `for-major.md`, `major.private.md` and `major.testimony.md`, change it to "that he was to keep off the road before he killed somebody". Delete the Q&A "When did Pask drive Mrs Penrose?" If the £12,000 "car" is to stay a known fact, add one line to `for-pask.md`: he bought the car, keeps it in the village car park, and drives it to the Anchor and to town.

### 6. WITHOUT A REASON. How the Major got down to the lounge to confess, and who told him of the death
- **Where:** `major.private.md` audits 1 and 2. `major.testimony.md` improvises ("Not alone in that box... Somebody came down with me"; "It went round").
- **Why it is real:** the lift is "only with the trolley", stairs never, residents told to stay in their rooms. The file has him in the lounge at 23:45 by no means at all. A model asked "who brought you down?" will invent someone, and the people it could name (Bev, Shona, a constable) are all in exhibits.
- **Smallest fix:** in the `backbone.md` timeline at 22:50, add: "Shona Reid goes round the rooms to tell residents the police are here and the Commander has been found at the foot of the back stairs; at about 23:40 the Major rings and asks to see the sergeant; Shona takes him down in the lift." In `for-major.md`: he heard it from the night carer at his door, and the night carer rode down with him. In `major.testimony.md`: "The night carer came round. Later I rang and had her take me down. Not alone in that box."

### 7. CONTRADICTION. Edie touched the mug; the brief does not say whether it was full
- **Where:** `edie.private.md` audit 3; `edie.testimony.md` §4 ("If the mug's contents are fixed by the lead, she says what she felt"). Exhibit 2 says "full to the brim".
- **Why it is real:** "full" is the load-bearing leg of proof 1. Edie is the one witness who touched it, and her answer is left open. A model left to choose may say "half-drunk", and that would break the cocoa leg.
- **Smallest fix:** `for-edie.md`: "Full to the brim, stone cold, a skin on it. She touched the side, did not lift it, and left it where it stood." Put the same words in `edie.testimony.md` §4.

### 8. CONTRADICTION. Where the nurse was when the Major roared
- **Where:** `major.testimony.md` §4b: "Who was in the corridor?" "Edie, behind me...; **the nurse down our end with the trolley**; Margaret in the Sun Lounge." In `major.private.md` §2, "our end" means the lift end. Kemi (`for-kemi.md`, testimony) was "in with a resident at the east end, forty metres off".
- **Why it is real:** in that answer, set between Edie and Margaret, "our end" reads as the west end. That puts Kemi within a few metres of the stair door during the roar, which contradicts her and reopens the false trail on the nurse.
- **Smallest fix:** in `major.testimony.md`, change it to "The nurse away at the far end, by the lift, with the trolley."

### 9. CONTRADICTION. Margaret's breakfast tell is about Doris in one place and Bill in another
- **Where:** `margaret.testimony.md` §1 ends "has anybody seen that **Doris** has had her breakfast?"; §5 and `for-margaret.md` give the tell as **Bill**.
- **Why it is real:** asking after Bill is the one sign of Margaret's conscience about the confession (and the backbone's tone needs it so she stays decent rather than cold). In her first account it has become a harmless question about Doris.
- **Smallest fix:** in `margaret.testimony.md` §1, keep the Doris line if wanted, but the Bill line must remain the slip in §5, said once, when his confession comes up. One line: "Doris in the first account, Bill when his confession is raised."

### 10. LEAK (minor). Margaret volunteers that Gerald's silence was odd
- **Where:** `margaret.testimony.md` §5: pressed on whether it was odd that the Commander didn't answer, "It was odd. Gerald always answers."
- **Why it is real:** before retreat 4 she has every reason to keep the challenge unanswered as uninteresting. It is one of the four legs that put the death before the trolley, which is exactly what voids her alibi. She uses it only in retreat 4, as her reason for going to look. Said earlier, it is a killer helping the proof against her.
- **Smallest fix:** in `margaret.testimony.md` §5, before retreat 4: "Not that I heard. I had my book." "Gerald always answers" belongs to retreat 4 only.

### 11. WITHOUT A REASON. Pask's silence after "Gerald, a word"
- **Where:** `pask.private.md` audit 2.
- **Why it is real:** the man who "cannot help booming" gets no reply to being ambushed on his own landing. If any builder gives him a booming "Margaret!", Doris hears a name and the case collapses into a point-blank identification. The backbone's list of what Doris heard implies he said nothing loud, but no file says so.
- **Smallest fix:** in `for-pask.md`: "He said nothing aloud to 'Gerald, a word': winded from sixteen steps and a mug, curious, he took the letter in silence. His first boom was 'The Public Guardian!'"

### 12. CONTRADICTION (minor). When Kemi gives the smoke on Edie
- **Where:** `backbone.md` (Kemi, once open: "After that, when asked: ... and the smoke on Edie"). `kemi.private.md` §6 and `kemi.testimony.md` §2 give it before she opens, if asked straight.
- **Why it is real:** the smoke is not Kemi's secret, and the testimony's version is the more natural one. But it is one of Edie's two break sources, and two builders will gate it differently.
- **Smallest fix:** in `backbone.md` and `for-kemi.md`: "The smoke on Mrs Marsh: at any stage, if asked straight."

### 13. KILLER (minor). Retreats 2 and 3 are not forced in that order
- **Where:** `for-margaret.md`, retreat table. Retreat 2 needs Kemi open (21:16). Retreat 3 needs Doris open, which needs tears, which Margaret herself supplies at any stage.
- **Why it is real:** Doris can be open before Kemi, so retreat 3 can fall before retreat 2. Harmless, because retreat 2 is true, but the file says "in this order".
- **Smallest fix:** in `for-margaret.md`, add: "Retreats 2 and 3 may come in either order; 4 needs Kemi open; 5 needs 4 and her secret."

### 14. KILLER (minor). Retreat 5's answer to "then you heard him fall" should be fixed in the brief
- **Where:** `margaret.private.md` audit 1. `margaret.testimony.md` gives "I heard the door go, and took it for the door, as Doris did."
- **Why it is real:** this is the hinge of her last story, and it exists only in the testimony. It holds: she knows Doris's "kicking that door" from 21:13, and she set up "That door bangs all night on its closer" in retreat 3. And it is beaten as the backbone intends: Doris heard no gap between the laugh, "Take your hands off—" and the crash.
- **Smallest fix:** copy it into `for-margaret.md` as a fixed line: "I heard the door go, and took it for that door on its closer, as Doris did."

### 15. LEAK (minor). Margaret's paraphrase of Doris's words
- **Where:** `margaret.testimony.md` §2: "What did she say to you?" "She grumbled about the men. Gerald and Bill." (`margaret.private.md` audit 6.)
- **Why it is real:** she "lies only by silence"; this drops "kicking that door", and leaves nothing for a detective who asks for the exact words.
- **Smallest fix:** in `for-margaret.md`: "To 'what did she say', the paraphrase. To 'her exact words', she gives them exactly." Giving them costs her little: retreat 3 ("That door bangs all night") already covers the bang.

---

## B. Second solutions checked (none stands)

- **Accident, with Margaret's tidying (her retreat 4 story).** Beaten by "Take your hands off—" (Doris), the button and the chip under the radiator away from the flight, the lapels (Bev), and reading glasses on with nothing to read. Doris is easy to open, so this holds.
- **Edie, between about 21:02 and 21:05, if Pask had been away from the landing when Bill roared.** Without Doris, two of the three habit legs do not tell "dead before the trolley" from "away, and died before 21:09": the missed drops and the unanswered challenge fit both. Only the full, cold, undrunk cocoa says he died the moment he arrived. Edie has a motive (the tin) and was alone on the landing. The theory dies on Doris's order (crash, long quiet, *then* Bill) and on Margaret's retreat 4 (she found him before Edie came out). Not a fault, since Doris is reachable early, but the backbone's "proof 1 holds without Doris" rests mostly on the cocoa. **Proposed:** in proof 1, say the drops leg dates the death only to before 21:09.
- **Kemi:** the CD register in ink at 20:34, with Lorraine until the lift. Holds.
- **The Major:** at the crib table, lift only, no stairs, and up after the death. Holds.
- **Suicide, an outsider, Doris:** closed by the exhibits.

---

## C. The `belief` design (the Major)

- **No lie, no shielding.** Every pre-turn line is sincere and first-hand: the knock, the door on his stick, the mug, the roar, no answer, the door let go, the shoes. He never names or protects anyone. "Margaret ... must have heard" and "didn't even look up" are offered as innocent observations, which is correct. "Said you would to whom?" gets "That is between the lady and me, sir", which is a refusal, not a lie.
- **No early correction.** "So he stood there in silence until you'd gone?" gets "I don't know how long, sir. I wasn't counting." He holds without examining it. "Seems not. I saw the mug. I never saw the man" sits only in §4b, after the turn. Good.
- **The turn is reachable only with what the player then holds.** Doris's account is needed; Doris opens on (Pask at the window before the trolley: Exhibit 6, Edie's first account, the mug) plus (tears: Margaret at any stage, or Kemi open), or "you heard him on the landing". He holds against all six near misses with the fixed line, including the proposal reported from Doris, and the player can only have that once Doris has given the order.
- **Two cautions.** (a) "Machines" is the fixed answer even to the mug, the drops and the unanswered challenge, which are not machines. It is approved and in character (he lumps the lot together), but builders should keep the whole line so it reads as stubbornness, not confusion. The tone rules forbid playing him as confused. (b) Fault 3a above is the one place his testimony explains the trick for him.

---

## D. The time-word

- **Clock times in a resident's mouth:** none, except the reported ones ("the night nurse says ... twenty past ten", "the house says a quarter to midnight"), all attributed as `public.md` requires. Years and dates (1998, 1986, '23, the twenty-first) are fine.
- **Kemi before she is open:** none from the handheld. Her "never done before nine" is Lorraine's, as ruling 16 allows. Note that it puts Doris's round after nine in Kemi's *first account*, so retreat 2's trigger ("at 21:16, from Kemi's handheld") is half-met at once. That is acceptable at Medium and harmless, because retreat 2 is true.
- **Explained before earned:** the Major's "Eight o'clock is the round. That's what everybody here means by it" and Edie's "at the end of the round" (fault 3). Doris's "After everyone else's eight o'clocks" and Margaret's "The trolley's my clock" are natural and allowed.

---

## E. Tone

Nobody is a monster, and the comedy is not cruel. Margaret stays decent through her discomfort, provided fault 9 keeps the Bill breakfast tell. Watch three lines:
- Doris, private §5, on Edie: "she still makes an entrance going to the bathroom". This brushes the no-incontinence rule. Private only, but builders lift lines: change "going to the bathroom" to "going to lunch".
- The Major's "Man's a menace", fixed and said of a dead man the morning after. The author already softened the delivery (flat, then owned). Keep that note in `for-major.md`.
- Edie borrowing Doris's line "You couldn't hear the Last Trump from the lounge" is fine. It is not about deafness; it echoes a house joke.

---

## F. Every point of every author's audit

"Real" means the point is a genuine gap or contradiction. The last column gives the smallest settling ruling and its file.

### Margaret (`margaret.private.md` §8)
| # | Point | Real? | Ruling, file |
|---|---|---|---|
| 1 | Retreat 5 has no answer to "then you heard him fall" | Real; settled by the testimony's line | Fix it in the brief (fault 14). `for-margaret` |
| 2 | Retreat 4's trip "after Bill's noise" has no fixed moment, and Edie may break it | Real gap; no witness breaks it: Edie was in Room 16, Kemi at the east end, the light out by 21:02 | Fix: "after Bill had gone off and Edie had gone in, before Edie came out again". It is beaten only by the hands evidence, as designed. `for-margaret` |
| 3 | "Gerald, a word" is on the never-say list, yet retreat 5 admits she went out to him | Real wording clash | The never-say list forbids quoting the words before retreat 5. At retreat 5 she concedes the fact in paraphrase only, and never his ordinary-voice line. `for-margaret` |
| 4 | Secret break and retreat 5 arrive together | Real | Fault 4. `for-margaret`, `backbone` |
| 5 | The break condition is ambiguous | Real | Fault 2. `backbone`, `for-margaret` |
| 6 | Doris's words at the end of the round: the paraphrase | Real | Fault 15. `for-margaret` |
| 7 | Facts not given: why she thinks he lives on the money; how she knows of the LPA; who signed for the letter; council contact; lift; book; Kemi's words; whether Kemi had been to Room 14 | Real but small | Doris told her of the LPA when it was registered in 2024; she believes the money from watching ("a new car he never drove before"); she signed the post book herself at reception; the council has not contacted her; the lift is fine; book untitled; Kemi's words fixed (`for-kemi`); Kemi came to her straight from Room 14. `for-margaret` |
| 8 | She knows Bill's confession is false; keep her discomfort visible | Real tone need | Keep the Bill breakfast tell (fault 9). `margaret.testimony` |
| 9 | "The round went as it always goes" and "a fall" are known to her to be false | Not a fault | None |

### The Major (`major.private.md` §8)
| # | Point | Real? | Ruling, file |
|---|---|---|---|
| 1 | How he got down to the lounge | Real | Fault 6. `backbone` timeline, `for-major` |
| 2 | Who told him of the death | Real | Shona at his door (fault 6). `for-major` |
| 3 | His theory needs a silent Pask though the door shut beside him | Real, and correct texture | Keep "I don't know how long, sir. I wasn't counting." Held by belief; turned only by Doris. `for-major` (adopt the line) |
| 4 | Landing geometry (door hinge, stairhead); "roared down those stairs" | Real gap; consistent so far with Edie's "couldn't see the top step" | Rule: the door is hinged on the stairhead side and swings in against it, so held open it hides the head of the flight; window and sill opposite. "Down those stairs" is loose talk. `backbone` ground rules, `public` |
| 5 | Bellowing a yard and a half from Doris's ajar door | Real, in character | No change; his private wince is good |
| 6 | The proposal reads as a motive | Real but harmless: he is eliminated by the crib table, Exhibit 6 | No change; it is a fair false trail |
| 7 | What he knew of the LPA | Small gap | The house knows Pask "does Doris's money"; Bill knows no more. `for-major` |
| 8 | Pask driving Mrs Penrose | Real | Fault 5. `for-major`, `backbone` ruling 3, `major.*` |
| 9 | Passing the nurse on the way back | Small | He passed the trolley outside a room at the east end. `for-major` |
| 10 | Margaret not looking up, before the turn | Real question | Allowed as an innocent remark before the turn ("put it down to a good book"); the full picture comes with the turn. `for-major` |
| 11 | "Man's a menace" about a dead man | Tone | Keep the flat delivery. `for-major` |
| 12 | Nothing in public he'd know false | Not a fault | None |

### Doris (`doris.private.md` §8)
| # | Point | Real? | Ruling, file |
|---|---|---|---|
| 1 | She could work out overnight that Bill was never on the landing | Real, mitigated | Accept, and give the reason in her brief: from Bev's news she lay crying and would not go over it; each time she began she heard his laugh. Her break line carries the realisation. Optional: let her add "and Bill only comes up with the trolley." `for-doris` |
| 2 | Her lie is already blown to Margaret | Real, by design | Margaret paraphrases and never volunteers it (fault 15 governs the exact words); Kemi was not in the room for the paddy line (21:13; Kemi came at 21:16). `for-doris`, `for-kemi` |
| 3 | Did Margaret ask about the tears? | Real gap | No: Doris gave the paddy line as her reason, and Margaret let it stand. `for-margaret`, `for-doris` |
| 4 | Her police statement after midnight | Small gap | She said "I heard nothing." `for-doris` |
| 5 | Does she know the name "Public Guardian"? | Real gap | Yes: the LPA was registered with the OPG, and she signed it. `for-doris` |
| 6 | Why the laugh makes her cry | Confirmed as the brief intends | None |
| 7 | Audibility of the laugh | Fine | A booming laugh counts as a boom. `public` (already) |
| 8 | Which two carers hoisted her | Small | Lorraine and Tomasz. `for-doris` |
| 9 | What she heard after the aids went in | Fine | Nothing more. None |
| 10 | Bev's news, when she would have reasoned it | Same as 1 | As 1 |
| 11 | Choosing the living friend over the dead fiancé | Confirmed | None |
| 12 | "As it always goes" | Not a fault | None |
| 13 | The car; the will; seeing Bill at breakfast | Small | She knows marriage revokes a will only vaguely, and does not think of it; she did not see Bill (residents ate in their rooms). `for-doris` |

### Kemi (`kemi.private.md` §8)
| # | Point | Real? | Ruling, file |
|---|---|---|---|
| 1 | Under the house's sound rule she cannot hear the Major's bellow from 40 m | Half real: the rule covers the landing *through the stair door*; the Major bellowed in the open corridor with the door held | Add to "What carries": "A bellow in the corridor carries its whole length; the words are lost at the far end." `backbone`, `public` |
| 2 | Which room she was in at the bellow | Real gap | Room 23 (hoisted resident), after 24 and before the bell; the minute is on the history if asked (about 20:46). Optional. `for-kemi` |
| 3 | Did the Commander answer? | Real question | "I heard one man. Nothing came back that I heard." The cleaner line is better than "can't swear". `for-kemi` |
| 4 | May she read out her handheld entries? | Real | Yes: the policy governs the home handing over records; a nurse giving her own account from her own entries is not disclosure. `for-kemi`, `backbone` ground rules |
| 5 | Silence at handover needs more than the warning | Real | Adopt the author's two reasons (a stranger nurse who must write it down; the childminder at ten). `for-kemi` |
| 6 | Two metres from the stair door | By design | Keep, with anguish. None |
| 7 | Not asking Doris why she cried | Real | Allow one "Are you all right, Mrs Penrose?", answered by Margaret: "She's tired, nurse." Kemi let it go. `for-kemi`, `for-margaret` |
| 8 | Who is on call | Small | "The provider's out-of-hours manager line." `for-kemi` |
| 9 | Exact words of Bev's statement | Settled by Exhibit 5 | Bev's statement as printed; it does not say she saw the N at handover. None |
| 10 | Did Lorraine tell the night staff? | Real | No: Lorraine went off at ten having said nothing. Add to Lorraine's statement: "I didn't mention it to the night staff; I'd gone by the time they'd done handover." `exhibits`, `backbone` Exhibit 5 |
| 11 | Does the handheld show the time? | Fine | Yes, in the corner; she doesn't look. `for-kemi` |
| 12 | "About" times are not history lines; handover has no line | Confirmed | None |
| 13 | The Major walked west from the lift | Fine | None |
| 14 | Nothing false | — | None |

### Edie (`edie.private.md` §8)
| # | Point | Real? | Ruling, file |
|---|---|---|---|
| 1 | She smoked on the landing where the button and the chip of glass lay | Real plausibility gap (the night-light is at skirting level) | Rule: the night-light is by the stair door; the radiator is in the far corner beside the window, under the curtain's fall and in its shadow; she stood at the sill looking out. `backbone` ground rules or Exhibit 2, `for-edie` |
| 2 | She would surely suspect he was already down there | Real, and her file handles it | Accept: privately she half thinks it, and says only "Bill couldn't hurt a soul." `for-edie` |
| 3 | Mug full? moved? drops? other two cigarettes? Sunday's words? why the tin stayed? lipstick? where Bill went? looked in at Doris? | Mug: real (fault 7). Rest small | Mug as fault 7; eye drops; the other two cigarettes were not smoked (the trolley, and then the police); Sunday: "That tin goes to the manager on Friday, Mrs Marsh"; defiance confirmed; lipstick always worn, the same red as the ends; she did not look in at Doris. `for-edie`, `for-pask` |
| 4 | The confession's "eight o'clock" and "down the stairs" | Real, and her line about it is wrong | Fault 3b. `edie.*` |
| 5 | "As it always goes" | Not a fault | None |
| 6 | Near-miss lines are hers | Fine | Adopt. None |
| 7 | "Wake the dead" sting | Fine | None |

### Pask (`pask.private.md` audit)
| # | Point | Real? | Ruling, file |
|---|---|---|---|
| 1 | "Doris will sign..." said to the complainant | Real; it reads as vanity over fear | Confirm the author's reading (crowing, voice dropped for Doris's door). `for-pask` |
| 2 | Silent after "Gerald, a word" | Real | Fault 11. `for-pask` |
| 3 | "Friday" while the manager is away | Settled by ruling 25 | None |
| 4 | Lowering his voice at all | As 1 | None |
| 5 | Where the letter was; glasses on when he fell | Real; both load-bearing | Rule: the letter was in his hand when she seized him and went down the flight with him; she took it from the floor beside him at the foot. His glasses were on his face when he went over; the clue is intended (Exhibits 1 and 2). `for-pask`, `backbone` Truth |
| 6 | The stair light's timer | Real question; consistent | His press at the foot (about 20:29); hers at the top (about 20:31) restarts the two minutes; he falls in the light (about 20:33); she presses again to go down. `backbone` ground rules (one line) |
| 7 | Landing layout; handrail | Real gap | As Major 4; a rail on the wall side; he carries the mug in his right hand. `backbone` |
| 8 | Anything Margaret said between the laugh and the lapels | Small | Nothing. `for-pask`, `for-margaret` |
| 9 | The day itself | Small | Leave empty. None |
| 10 | Money in detail; the car | Real (links to fault 5) | £1,500 a month since March 2024; the car as fault 5; his own fees paid from a naval pension that barely covers them. `for-pask` |
| 11 | What tablets; are the drops on the round? | Small | Drops on the 21:00 column (Exhibit 3). None |
| 12 | Did anyone answer "landlubbers"? Did Bill bellow then? | Small | Bill: "Goodnight, Commander." No bellow. `for-pask`, `for-major` |
| 13 | A glimpse of the corridor | Small | The Sun Lounge lamp, through the door. None |
| 14 | What he wore; where the glasses were kept | Small | Navy blazer (Exhibit 1); glasses in the breast pocket, case left in his room. `for-pask` |
| 15 | He knew at the end it was Margaret | Real; consistent | Tell the other authors. No change |
| 16 | He knew she waited for him | Fine | None |
| 17 | Doris is the only earwitness besides Margaret | Consistent | None |
| 18–21 | Public items he'd know false; the pocket watch | Not faults | None |

---

## G. Rulings proposed

**For the backbone (`backbone.md`)**
1. Margaret's break: Doris's words are required in every route; any route without them gets "Half this house writes to somebody" (fault 2). Note under "Shortcuts checked" that the Birmingham and Swansea postmarks are guessable.
2. Retreat 5 only after retreat 4; before 4, "I read in the Sun Lounge. I spoke to nobody" (fault 4).
3. Ruling 3: "keep off the road before he killed somebody", not "drive Mrs Penrose" (fault 5).
4. Timeline at 22:50 and 23:40: Shona tells the rooms; she takes the Major down in the lift (fault 6).
5. "What carries": a bellow in the corridor carries its length, words lost (Kemi 1).
6. Ground rules: the door hinged on the stairhead side; the night-light by the door; the radiator in the far corner by the window in the curtain's shadow; the timers' sequence (Major 4, Edie 1, Pask 6 and 7).
7. Truth: the letter in his hand as he went over, picked up at the foot (Pask 5).
8. Proof 1: the drops leg dates the death only to before 21:09; the cocoa and Doris carry "before the trolley" (section B).
9. Kemi: the smoke on Edie at any stage if asked straight; reading her own entries is not disclosure (faults 12, Kemi 4).
10. Exhibit 5: Lorraine said nothing to the night staff (Kemi 10). Mirror in `exhibits.md`.

**For `for-margaret.md`:** faults 2, 4, 13, 14, 15; Margaret audits 2, 3 and 7; she did not ask Doris why she cried, and answers Kemi's "Are you all right?" with "She's tired, nurse."

**For `for-major.md`:** faults 5 and 6; keep "I don't know how long, sir. I wasn't counting."; never explain what "eight o'clock" means (fault 3a); "Margaret didn't look up" allowed before the turn as an innocent remark; at "landlubbers" he said "Goodnight, Commander."

**For `for-doris.md`:** never says "Public Guardian" before she is open (fault 1); why she has not reasoned it out; she knows the OPG name from the LPA; she told the police "I heard nothing"; Lorraine and Tomasz hoisted her.

**For `for-edie.md`:** the mug full, touched, not moved (fault 7); never describe the round's shape (fault 3b); the radiator corner in shadow; the other two cigarettes not smoked; Sunday's words.

**For `for-kemi.md`:** the smoke at any stage if asked straight; Room 23 at the bellow; "I heard one man. Nothing came back that I heard"; may read her own entries; the out-of-hours line; one unpursued "Are you all right, Mrs Penrose?"

**For `for-pask.md`:** silent to "Gerald, a word" (fault 11); the letter in his hand as he fell; glasses on; the car and where it is kept; Sunday's line to Edie; money since March 2024.

**For the testimonies (once the briefs are ruled):** `doris.testimony` §5 slip (fault 1); `major.testimony` "Eight o'clock is the round" and "the nurse down our end" (faults 3a, 8); `edie.testimony` and `edie.private` "end of the round" (fault 3b); `margaret.testimony` §4 holding line, §5 "It was odd", the breakfast tell (faults 4, 9, 10).
