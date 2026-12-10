# Case 21, backbone review 1 (hostile)

**Verdict: REPAIRABLE.** The structure holds, but four things must be fixed before it goes to the owner. The opening exhibits use up the trick. A fixed line tells Doris who was on the landing. The 2025 building has clocks the backbone never closes. And the engine change would not work in full as proposed.

## Contradictions and timeline faults

- **Fixed lines, 20:32, against Doris.** Gerald booms "Margaret, she has capacity", and Doris hears "the rest" (The people, Doris). That contradicts "She heard no other voice", her belief that it was Bill, and stage-1 repair (b): she would know it was her friend. Certain.
- **About 20:31: "she heard the stair door."** Gerald comes up the enclosed flight onto the landing and never passes the stair door; Margaret opens it herself. Proof 1 also says "his voice at the stair door". Certain.
- **Why she stays silent, against 21:40 and 22:50.** She "wanted to be with Doris when Doris was told". Yet she leaves Doris at 21:40 and comes out of Room 12 at 22:50, so Doris is told without her. Certain.
- **His habits, against "always wandering".** The ground rules give him a fixed nightly habit: the window, then his eye drops. Lorraine's "He does wander" (21:11) and Margaret's "true as a habit" both contradict it. Certain.
- **The briefing, against Exhibit 5.** The briefing says the agency nurse "told no one". Lorraine's statement says Kemi radioed her at 21:11. Certain.
- **Room count, against "31 residents".** The named rooms are 1–8, 12 and 14–24: twenty rooms. Rooms 9–11 do not exist, and eleven residents are nowhere. Certain.
- **Rooms 1–3, 20:33.** They are next to the back lobby. A body falling sixteen steps lands at their doors. Nobody in them is placed or said to have heard anything. Certain.
- **21:05–21:09.** Kemi is between Room 16 and Room 14, about two metres from the stair door. Edie walks past her and the trolley and smokes on the landing. Kemi knocks at 14 a minute after Edie gets back and smells nothing. Likely a fault.
- **21:12–21:40.** Doris has cried since 20:34. Margaret holds her hand for 28 minutes. What Doris told her (the boom, "the Public Guardian", the crash) is not fixed, and whether her hearing aids were in is not said. That breaks "one truth". Certain.

## Serious flaws

**1. The opening exhibits use up the trick, and what is left is "who was alone in the window".** *(Certain.)*
- Exhibit 3 prints "D. Penrose, due 20:00, given 21:16; friend with her". Exhibit 5 has Lorraine putting the Major in the lift after Room 8 and Margaret with Doris at 21:30. Exhibit 6 has the Commander leaving before the trolley came back.
- A player who reads the file before the first interview knows that the alibi covers nothing before 21:12 and that the Major came up at about 20:42.
- The "eights" never break the confession anyway. The Major's real belief (Gerald was alive and sulking in the dark) survives every eMAR time. Only Doris breaks it.
- So the "one plain fact" is cosmetic, and the load falls on one frail witness plus elimination. Proof 2 is, in its own words, "only Margaret could have been there".
- **Repair, in three parts:**
  - Show Exhibit 3 as the chart view a medication record really has: a "20:00" column of initialled boxes. The record itself then says "eight".
  - Make the time stamps of the audit trail Kemi's to read from her tablet once she is open. Cut "after Room 8" and "half nine" from Lorraine's exhibit text and give them through Kemi.
  - Make a positive proof step out of what is already in the backbone but unused. Doris, once open, heard the dead man boom "The Public Guardian!" (with "Margaret" cut). The post book shows that one person in the house had a letter from the Office of the Public Guardian that day. That ties the quarrel to her and does not depend on who was alone.

**2. Before the Major's roar rests on Doris alone.** *(Certain.)*
- The full mug is a habit inference, and the Major explains it ("skulking").
- **Repair:** make two more habit facts named proof steps, each with two witnesses (the regulars, Edie, the Major, Lorraine):
  - a booming man who "cannot help" answering back did not answer the Major's challenge;
  - when the trolley came up he always went to his room for his eye drops, and at 21:09 he had not.
- Together with the mug, those three facts carry the order without Doris.

**3. The clocks of a 2025 care home that are not dealt with.** *(Each is a real risk; several would solve the case by machine.)*
- Phones:
  - the Commander's (its health app logs the flight at about 20:31, then nothing; Exhibit 1 does not mention a phone);
  - Margaret's, if in her pocket (the flight down and up, 20:34 to 20:39);
  - the Major's, and Kemi's texts to the childminder.
- A watch on the Major, a retired Royal Engineer.
- Indoor CCTV in the corridors and lounge.
- A contact or maglock on the stair door, which would log 20:31, 20:39, 20:45, 21:06 and 22:20.
- Nurse-call "presence" logs for staff, and the record that Doris never rang after the crash.
- Acoustic monitoring and bed sensors on hoisted residents.
- A smoke detector on the stairwell, against Edie's cigarettes.
- The medication record's late-dose alert, and the lift controller's log.
- The front-door keypad log.
- Wall clocks in the Sun Lounge and lounge, and televisions in the rooms.
- An e-reader, if her "book" is one.
- Emergency lighting: a stairwell left dark on a timer breaks fire rules on an escape route.

**Repair:** one ground-rules paragraph:
- no indoor CCTV (residents' vote);
- no contact on the stair door (no dementia unit);
- the Commander's phone on charge in Room 14, Margaret's in Room 12;
- the Major's watch on his washstand;
- nurse call logs presence only by wing, and Doris did not ring, with her reason;
- a paper book;
- a heat detector on the landing;
- Kemi acknowledged the late alerts.

**Is anyone fooled by "eight"?** Nobody in the story: staff, and a sergeant after one question to Lorraine, hear it as the round. Only the player is, through the briefing's quotes. That is fair under rule 7 only if repair 1 stops the exhibits giving the game away.

**4. The engine account is right about `unlockRules` but incomplete.** *(Certain; code read.)*
- The diagnosis is correct: `prompts.ts` line 172 says "never falsely confesses", and the playbook's precedence line covers only "what they concede and when".
- **The gathering.** If the player accuses the Major, line 812 writes "outrage, and the truth that clears them". A man who has confessed would not be outraged. `gatheringInstructions` never sees the playbook, so the proposed `belief` must also reach the people block and that accuse line.
- **The statements board.** The injected sentence at line 1023 orders a bracketed clock time and a minute. That is certain, not "if tests show", so the sentence itself must change.
- Even then, the board's `conflicts` will flag "with Doris for her eight o'clocks" against Exhibit 3 and hand the player the turn.
- **`timeOfDeath`.** Every actor and director is given it, and the backbone never words it.
- **His secret can be guessed.** Under unlock rule 1, a player who guesses "you proposed and she refused" releases "Then I was shouting at a dead man" before anyone has told him the order. Make that line conditional in the playbook.
- **What a real model will do with him:** correct himself when shown the eMAR; invent "I checked my watch"; play deafness for laughs; confess to more out of gallantry; and, with his `timeline` labelled "cover story", treat the confession as a lie that is due to break.
- The proposed change (one field, one conditional sentence) is the smallest that fixes interrogation. With the gathering and the board, it is four places.

**5. Margaret's conduct after the fall.** *(Likely.)*
- The shove fits her: unplanned, in fury, by a woman whose hands are her trade.
- What does not fit: she leaves Doris at 21:40 to hear the news alone. Keep her with Doris until the police come.
- With Lorraine knowing his window habit, "leave it for the night check" is not credible either. Have Lorraine say "he'll be in the bar of the Anchor again", or give him a second known habit (the garden, the library) to make "wanders" true.

## Lesser flaws

- "I dozed" (her lie 3) is beaten weakly: being awake at 20:45 says nothing about 20:33.
- Doris rang no bell after "Take your hands off—" and a crash at her door. Give the reason.
- Kemi's secret is weak: Lorraine knew about Room 14 and handed nothing over either.
- Oramorph 10 mg/5 ml is Schedule 5 in law, though [CQC](https://www.cqc.org.uk/guidance-providers/adult-social-care/controlled-drugs-care-homes) wants it registered. Use oxycodone liquid (Schedule 2).
- The button could be put down to the fall. Have Bev note the lapels pulled out of shape.
- The "how" in Truth is four clauses. For the gathering: "At the head of the back stairs, as he laughed at Doris, she took him by the lapels and shoved him down, before the Major ever came up."

## Repairs owed from stage 1 (A3)

Made: 1 (last words), 2 (register, knee, Edie), 4, 5, 7.
Moved: 3 and 8. Kemi is vague, but the order now leaks from Exhibits 3 and 5.
Partly made: 6. The 21:40 exit undoes it.

## Blind solve

- From the briefing and Exhibits 3, 5 and 6 alone: the alibi covers 21:12 onward, and the Major came up at about 20:42.
- The Commander went up at about 20:28 and the mug was never touched, so he died on arrival.
- Mobile and unplaced at the west end: Margaret.
- I name her with the post book as motive, without needing the turn.

## What is strong

- The Major's sincere, comic confession, and "Then I was shouting at a dead man".
- The Public Guardian letter as a motive that is love, not greed. Its reply came that very morning.
- The tone: proud, sharp old people, never mocked.
