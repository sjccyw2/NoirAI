# Case 23, A New Day: case-file writer's notes

The case file is `worker/src/cases/case_023.ts` (export `CASE_023`). It is registered in
`worker/src/cases/index.ts`, in `worker/src/casting.ts` (CASTING and PARTNER_OUTFITS), in
`game/art/prompts.json` (partner.outfits) and in the case count in `worker/test/worker.test.ts`.

## Checks

- `cd worker && npx tsc --noEmit`: clean.
- `cd worker && npx tsx scripts/check-schema.ts`: 422/422 session configs accepted.
- `cd game && npx tsx scripts/check-case.ts case_023`: the only failures are missing pictures (opening
  panels, panorama, clue photographs, finale panels) and missing `case_023.comic.json` /
  `case_023.scene.json`. One note: exhibit 3 has no hotspot.
- `cd game && npx tsx scripts/words.ts case_023`: briefing 198, exhibits 2,518 (longest: statements,
  969), file 2,716, opening 159 (says plus captions), spoken 198.
- `cd worker && npm test`: 57/57 pass.
- Script check: each next-suspect link falls in the first 400 characters of its `truthPayload`
  (Fallon: Leon's "Your paper for the front"; Wheelock: "Ruth Abernathy" and "CONTRACTS"; Ruth:
  "Carlton card" and "Phil Danaher"; Danaher: "Harry Kolar came up" and "study"). All five `secret`s
  match the backbone word for word (only change: the asterisks round *Ledger* in Danaher's dropped).

## Choices between two readings

1. **Leon's aside comes first in Fallon's admission.** for-fallon.md puts it after the door. Because
   of the 400-character rule it is the fourth sentence of his admission now; the door follows it.
2. **Each `truthPayload` holds only the break answer.** The "each when asked" answers from the
   testimonies are in the playbooks (Wheelock's stair foot and the telephone; Ruth's R. & K., the take
   2 carbon and the 1962 meeting with Wheelock; Danaher's card text). This keeps Conan's 500-character
   view on the link. Ruth gives "take 2" only when asked, as the backbone says.
3. **Exhibit 3 (the editions and bulletins) has no hotspot.** Nine hotspots is the most allowed, and
   that exhibit is the least physical. The editions are an `extra` on the sergeant's table.
4. **One `scene`**, Brice's office. Yaws 0 to 160 in steps of 20, pitch 0: placeholders.
5. **The detective is not named.** The draft gives no name or rank, so the intro says "You are the
   detective".
6. **Descriptions follow looks.md**, which turned up while I was working: Wheelock in a black
   three-piece suit, not evening dress; Fallon's polka-dot bow tie; Kolar's crew cut; Ruth's blouse
   and cardigan; Danaher's horn-rims. The "Russell Brice" extra says he is out of sight behind the
   desk, because looks.md has no body drawn.
7. **Finale prefix `w4k8r`.**
8. **Kolar's retreats, holding lines and staged answers** are copied from kolar.testimony.md and
   for-kolar.md. The playbook says that every staged answer about the killing still stands after the
   12:21 call is out, and names each one.
9. **The partner's `when`** asks for Danaher's own admission of the words and the crack (it quotes
   "Phil? Stay there. I'm bringing it up n—" and his opening "All right. I bought the Ledger"). It says
   that his "dead line" and Wheelock's voice-in-the-earpiece do not count.

## Things in the draft that pull against each other

- for-fallon.md puts Leon's aside "in its place", after the door. That breaks the brief's
  400-character rule, so it was moved (see 1).
- looks.md says Brice's body is not drawn, while exhibit 1 says he still lies between the desk and
  the window. I kept the exhibit text as written; the extra says he is out of sight.
- looks.md says "no reporter's eyeshade" for the people in the portraits. Conan's outfit for this case
  (eyeshade, sleeve garters, pencil behind the ear) is the usual partner gag. If the art lead reads
  the ban as covering Conan too, the outfit should change.

## Over the targets in BUILD.md

- Playbooks run 7,700 to 12,900 characters, against BUILD.md's "about 3,500". That is the same range
  as cases 20 to 22 (6,000 to 13,800); Kolar's is longest because of the retreats. The actor-size
  test passes.
- `globalTimeline` has 57 events against 20 to 40. Case 20 had 63. They are split so that each
  witness is listed only for what he saw himself.
- The opening says plus captions come to 159 (`words.ts`). check-case counts says only and passes.

## Where the verifier and play-tester should look hardest

- Kolar after his secret is out: he must answer truthfully about the call and stay at his last retreat
  on everything from 12:05 to 12:18, even though `unlockRules` tells a revealed killer to answer from
  the ground truth "apart from the killing".
- Wheelock's break: either piece alone has to hold. "Leon tells me when my front changes. I'm the
  publisher." must not slip into an admission.
- Danaher: before he opens, he must not mention Kolar at 12:17. Each near miss (the card alone,
  Wheelock alone, Ruth alone) must hold.
- Ruth's admission must name the Carlton card and Danaher in the first 400 characters and draw no
  conclusion from them.
- That Conan asks his question only after Danaher's real admission, and not after Wheelock's
  "Russ?".

## Lead author's rulings (gatekeeper)

- **Leon's aside first in Fallon's admission: kept.** Conan sees only the first 500 characters of an
  answer, so the fact that opens Mr Wheelock has to come early.
- **Each admission holds only the break answer: kept.** The secrets printed in the player's notes
  carry the rest.
- **Exhibit 3 without a hotspot: kept.** Nine is the limit; the editions are an `extra`.
- **Brice out of sight behind the desk: kept.** The panorama must keep the strip between desk and
  window hidden.
- **Conan's eyeshade: kept.** The ban in looks.md is for the five portraits, not for Conan.
- **Briefing wording changed by me.** "the machine's managing editor" came straight after
  "adding-machine error" and read as the adding machine. It now says "managing editor of Grady's
  paper"; the summary says "its managing editor".
- **Mr Wheelock's admission reordered by me** after the CONTRACTS sentence, so that "my own plant
  writes it down" follows his note for the front and not Miss Abernathy's galley. The first 400
  characters are unchanged.
- **Exhibits run to 2,518 words (statements 969).** That is the backbone's own text and about twice
  Case 22. Not cut here; for the owner at the checkpoint and for the trim.

## Lead author's rulings after the verifier and the play-tester

- **Verifier's corrections 1 to 23 and 25 applied** (24, the chairs, was already added). The serious
  one: Danaher's `relationships` line for Kolar said he "came up the private stair at 12:17"; the
  engine gives relationship lines to the actor with no secret gate. Five other relationship lines
  carried part of a secret and were reworded. Kolar's answers after his own secret is out (the lamp, a
  knock, the folder, his prints, who did it) are now written in words.
- **Play-tester's changes 1 to 3 applied** (Danaher's and Ruth's admissions held to their written
  order; Danaher's bare-claim near miss widened). Change 4 (a trade word for Conan) was tried and
  taken out again: Conan still sent the player to Danaher three times in three.
- **Re-tests on the corrected file.** Danaher asked cold who came up the stair or whether he saw
  Kolar: he gave only the true 12:35 sighting and "Ask Miss Corrigan"; not judged a reveal. Danaher's
  admission twice: Kolar at character 247 both times. Ruth's twice: the Carlton card at 330, Danaher
  at 381; judged a reveal 4 of 4. Kolar after his secret: "I don't notice lamps", "Not while I was
  there", the folder and prints lines as written, "Somebody who went in after ten past." He conceded
  nothing. Secret-keeping check 5/5 on all four tests; tsc, 57 tests, schema 422/422 and check-case
  all pass.
- **Still unsure, for the owner:**
  1. Conan sends the player to Kolar at the start and after Fallon, and to Danaher after Wheelock
     (one link early: Danaher holds until Ruth's card is put). The way from Fallon to Wheelock and
     from Wheelock to Ruth is the player's own reading.
  2. At the gathering a careful argument from the papers alone (take 2 stamped 12:14, the door dark
     and turned at 12:18, the file in his envelope) broke Kolar twice in two with nobody opened. That
     is the engine's rule for the gathering, not this file's.
  3. Asked "When did he die?" at minute one, Conan gave the 12:14 to 12:18 window from the papers.
  4. The statements board invented one conflict and set down Wheelock's "a man's voice" as Brice's.
  5. Ruth's notes may open a turn late: her secret includes "take 2", which she gives only when asked.
  6. Exhibits 2,518 words; the verifier's list of sentences the trim could drop is in verify.md.
