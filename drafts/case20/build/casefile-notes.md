# Case 20, case-file notes (the case-file writer)

File: `worker/src/cases/case_020.ts` (`CASE_020`, `case_020`, killer `s_001` Gideon Pryce). Registered in `worker/src/cases/index.ts`; casting and Conan's outfit in `worker/src/casting.ts`; outfit prompt in `game/art/prompts.json`; test count in `worker/test/worker.test.ts` raised to twenty.

## Choices between readings

- **Body.** The draft does not say. I followed looks.md: the Professor has been taken off the stage, and a chalk outline lies in front of the couch. Said in the background story and in the scene.
- **First place needs four hotspots.** Only exhibit 5 (the couch) is a thing on the stage. I added: the chalk outline (exhibit 2, "Where he lay"); the manager's note on Rudd's prompt desk (exhibit 6, unread; Rudd kept it on his desk); and the sergeant's papers on the prompt desk (exhibit 10, unread). **Putting the papers on the prompt desk is my invention**, not in looks.md: the panorama artist must draw a small stack of papers on the desk under the hooded lamp. Exhibits 1, 7, 8 and 9 have no hotspot (check-case's note says 0, 6, 7, 8 by zero-based index).
- **Behind the backcloth.** Hotspots: the lap and the hole (exhibit 3), the winch with its cord (exhibit 4). Extras for the floor ("Never say whether there is or is not a trap in this floor"), the lamp flex (H4 "before that" line only) and below the stage. Looks.md draws no trap; nothing in the scene names one.
- **Hotspot yaw and pitch** are all 0 until the panoramas exist; check-case reports them as overlapping. That is expected; whoever places the hotspots on the finished panoramas sets them.
- **Secrets reworded** to open on the hidden thing, not a time (the substance is unchanged):
  - Pryce, backbone: "In January, to pay betting debts, he pledged the partnership's apparatus for £600 by a bill of sale to Moss & Abel, Manchester, signing as sole owner. He is in default. At Preston last week he agreed to sell Leon Dacre the drawings of the Levitation for £300, to pay it."
    File: "He pledged the partnership's apparatus for £600 in January, by a bill of sale to Moss & Abel, Manchester, signing as sole owner, to pay betting debts. He is in default. At Preston last week he agreed to sell Leon Dacre the drawings of the Levitation for £300, to pay it."
  - Joe, backbone: "At 8:25, against Mr. Pryce's standing order, Joe tied the winch's pawl lever up with sash cord so the rise would be silent. ..."
    File: "Joe tied the winch's pawl lever up with sash cord at 8:25, against Mr. Pryce's standing order, so the rise would be silent. ..." (rest verbatim).
  - Nell, Agnes, Dacre: verbatim from the backbone. Each secret is already the thing still refused after the staged half-admissions (Nell awake on the board; Joe "I saw to it"; Agnes "I'm out front"; Dacre watching from the wing). Pryce's never mentions the killing.
- **Pryce's truthPayload** carries his Preston account in his own words ("In a fortnight. Cash. ... Landing her true is what your three hundred buys."), so that Dacre's break is reachable from what Pryce actually says.
- **Agnes's truthPayload** joins her A1 speech, the afternoon (the card at 4:15, the 4:20 words) and "false pretences".
- **Agnes's description** leaves out the dust coat and veil (the plant clue); looks.md draws her without the veil.
- **Accents** (draft gives none for Agnes): Pryce, London craftsman of Clerkenwell; Joe, broad Lancashire; Nell, Salford; Agnes, plain northern; Dacre, polished educated southern. Partner voice `meridian`, as cases 17 and 18.
- **partnerQuestion**: when Joe has said he cannot see her (refusal, first account and detective's guess do not count); ask exactly "Then who saw her touch the couch?".
- **Held facts H1 to H10** are in the background story as plain facts, each with its condition and its "before that" answer, under a heading saying none is printed on any exhibit. H10 untimed; H2 and H3 given by Conan.

## Shortened to fit

- Opening narration cut from 168 to under 150 words: "Saturday the seventeenth of March" to "Saturday night, March 1934"; "and the house clapped" dropped; the backcloth panel now "By the company's wish, nobody has gone behind the backcloth."
- Finale narration cut from 171 to under 150 words: "to a moneylender" and "signing" dropped; "on steps" and the gloss "a door in the stage floor" replaced by "a trap door"; "the lap, the overlap in the cloth" to "the overlap in the cloth"; "before anyone knew" to "first".

## Candidates for cutting

- Exhibit 9 is 272 words (longest), all fact the backbone fixes; it is the first to trim if the exhibits must come down (total 1,101).
- Several scene lines run past the 22-word guide (all within the 45-word limit).
- Pryce's playbook (about 8,000 characters) and the others run well past the ~3,500 guide; the standing list and the eight retreats are why. Do not cut the standing list.

## Draft faults noticed

- The draft never says where the body is at 11:40, nor where the sergeant's papers lie.
- No accent is given for Agnes.
- Backbone section on the Joe fixed line was superseded twice in the change log ("Mr. Pryce at his Bride" to "Mr. Pryce at his traps"); the file uses "Mr. Pryce at his traps."

## For the verifier and play-tester

- Joe's opening answer must give the thump line once, in the same answer as the cord; and Nell must open only on the board plus Joe's thump.
- Pryce's retreat 6 must hold until both Nell's bump and Joe's thump are put to him; his standing list must survive his secret.
- Pryce's secret must open only on Kershaw's card together with Agnes's 4:20 words, not on either alone, and not on Dacre.
- H4 (the flex into the trap room) must stay closed until Joe is open and the lamp has been asked about.
