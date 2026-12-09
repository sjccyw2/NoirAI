# Case 21, backbone review 2 (hostile, second version)

**Verdict: REPAIRABLE.** Seven small repairs (A to G, at the foot). Nothing structural is left. Once they are made, take it to the owner.

## 1. The flaws of review 1

**Closed:** "Margaret" in the boom; the stair door; leaving Doris at 21:40; "he wanders"; the briefing's "told no one"; the room count; Edie beside the nurse; 21:12 to 21:40; Margaret's conduct; all six lesser flaws. The order no longer rests on Doris: the mug and the unanswered challenge carry it without her. The missed drops prove only "before 21:09", so they support it rather than carry it.

**Partly closed:**
- *Rooms 1–3.* "Heard nothing over the dryers" is stated in the ground rules only, with no witness behind it.
- *The east wing.* The residents of Rooms 4–11, Joan and Stan among them, have no mobility listed, and nothing shuts the main stairs to them.
- *The clocks of 2025.* All are closed but one, the handheld's history (flaw B).
- *The engine.* See section 4.

**Moved, so open:**
- *The exhibits spending the trick.* The minutes are gone: the chart's "20:00" column of initials works, and nothing re-times anyone before the first interview. But the shortcut now runs through the motive (flaw A), and the handheld has a new hole (flaw B).

## 2. Ledger: new faults

- **The lift has three times.** The timeline gives 20:42. Proof 1 says the handheld gives "about 20:42". Kemi, once open, and solution step 2 say "the lift at 20:44". The handheld records doses, not the lift. *(Certain.)*
- **A night-light "top and foot".** The ground rules then say "from the top, by the night-light, the foot is dark". A skirting light at the foot of a straight flight lights the body for the Major at 20:46, for Edie at 21:02, and through Bev's fifteen-minute search. *(Certain.)*
- **"Twelve minutes dead"** in the Trick: the timeline gives thirteen.
- Otherwise the ledger checks: each fixed line has one wording, nobody is in two places, and the walks fit.

## 3. Blind solve, and Margaret's side

**What the player has before the first interview:**
- The Commander went up before the first game was done; the Major and Edie went up "with the trolley" (Exhibit 6).
- A full cold mug (Exhibit 2).
- Hands on him at the top: the button and the lapels (Exhibits 2 and 5).
- His drops coded N (Exhibit 3).
- A concern raised about his handling of Doris's money as her attorney, and a letter to Room 12 from the Office of the Public Guardian (Exhibits 8 and 9).

There are no minutes. The player has a fair reason to ask about the order, and gets it early. Kemi's first account gives "Mrs Penrose is always last; never done before nine", Doris's gives "I'm always last, dear", and Conan's question is a second way in. There is not too little.

**Flaw A, the shortcut (serious; sure).**
- "OPG means nothing until Doris says it" (Shortcuts checked) is false.
- The power of attorney in Exhibit 8 is registered with the OPG. Conan, a model, knows what the OPG is, and so does any British player who has handled a parent's affairs. So Exhibits 8 and 9 together give Margaret's motive at once.
- That is fair in itself. The trouble is the gathering: the stage director accepts as the "how" any "death came before the Major's roar (or before the trolley came up)", and Exhibits 2 and 6 alone give that.
- So a player who simply distrusts the alibi wins without ever seeing the trick.
- **Repair A** below closes it.

**Flaw C, the glasses (likely).**
- The new tie is "The Public Guardian!" (Doris), the post book, and the letter in her handbag. That is sound.
- But "glasses out, nothing to read" has a hole. A sceptic says the folded, cracked glasses were in his breast pocket all along and broke in the fall. Then nothing shows that a paper was taken.

**Margaret's best story now.** She merges her retreats 4 and 5: "I showed him my letter; he laughed; I took it back to my chair. After Bill's noise I went to see, and found him gone." What beats it:
- The crash. Doris heard it through her door without her aids; Margaret was four metres away with the door propped open, and then waited thirteen minutes, until Bill, before she looked.
- Doris: there was no quiet between the laugh, the hands and the crash.
- The button and the lapels: someone had hold of him, and nobody else could reach the landing.

That holds. Its last step is still Doris plus elimination, which repairs C and E strengthen.

## 4. The engine

I checked the list against `prompts.ts` and `types.ts`.

**What is right:**
- Place 2, the innocent line in `unlockRules` (line 172).
- Place 4, `inlineTruth`.
- Place 6, the gathering: the people block, the accuse task (line 812) and "denies it flatly" (line 875).
- Place 7, the `timekeeping` sentence (line 1023).
- Text mode reuses the director's instructions, so it is covered.
- Places 3 and 5 (the labels and the judge line) do no harm but are not needed.

**Flaw D, what is missing:**
1. **The leak guards.** `game/scripts/check-case.ts` (line 47) and `game/scripts/gen.ts` (line 113) list the hidden fields; `belief` must be added to both.
2. **A private turn is invisible at the gathering.**
   - The gathering knows only which secrets are out (`found`). Its proposed rule, "agree unless turned in front of the room", would have a Major who has already said "Then I was shouting at a dead man" in private go back to his confession before everyone.
   - The smaller fix uses the playbook, which already outranks the unlock rules on what is conceded and when: his secret (the proposal) is earned only by Doris's account, and a guessed proposal gets a fixed denial. Put the realisation in his `truthPayload`.
   - Then "secret out" means "belief turned", and `found` carries it to the gathering.
   - Places 3 and 5, and the separate trigger inside `belief`, can go. `belief` becomes a single optional string.

**The eighteen existing cases:**
- Everything keyed to the optional field changes nothing for them.
- Place 7 is not keyed to the field. It changes the sentence that Case 16, the only case with `timekeeping`, receives. Case 16 gives clock times, so the effect should be nil. Run its statements board once before and after.

**What I would tell the owner:**
- Approve one optional string on a suspect, read in three places: the innocent line, the gathering's people block and its two accuse rules, and the two leak guards.
- Approve one rewording of the `timekeeping` sentence, checked on Case 16.
- No other case changes behaviour.
- Test the Major first, with the data-only playbook beside it.

## Repairs

- **A.** The gathering's "how" must also say that Doris's eight o'clocks came last, after nine, so Margaret was alone when he came up.
- **B.** Say why only Kemi can give the times. Otherwise the detective asks the manager to print the history, or asks Bev, who used the same handheld at 22:05. Suggested reason: the handheld shows each nurse her own history under her own PIN, and the manager, the only one who can print it all, is on leave this week.
- **C.** Put a chip of his cracked lens on the top landing, beside the button.
- **D.** Add `belief` to both leak guards, and tie his turn to his secret through the playbook.
- **E.** List the mobility of the ground floor and east wing in Exhibit 7, and put "Rooms 1–3 heard nothing" in Lorraine's statement.
- **F.** One night-light only, at the top.
- **G.** One wording for the lift: "Room 24 at 20:44, so the lift a minute or two before."
