# Case 20, The Last Bar: verification of `worker/src/cases/case_020.ts`

Verifier, stage 4c. I read the case file line by line against `backbone.md` (its "Decided by the owner", "Changes after round 4", "For the builders" and "Secrets and payloads for the engine" first), `briefs/public.md`, `briefs/exhibits.md`, the five `for-<name>.md`, every `perspectives/*.private.md` and `.testimony.md`, the writer's notes, and the engine (`prompts.ts`: `suspectDirectorInstructions`, `unlockRules`, `judgeInstructions` near line 1107, `partnerActorInstructions`, `partnerDirectorInstructions`, `sceneActorInstructions`; `types.ts`; `index.ts` near line 190). Hotspot `yaw`/`pitch` were ignored (the panorama artists are writing them). Line numbers are those of the file as I read it; a panorama artist's edit to `yaw`/`pitch` does not move them.

**Verdict: sound. The case can be built as it stands.** I found no fault in any time, bar, measure or name, and none in any gate, held fact, `secret`, the partner's question or the finale's facts. There are 3 medium faults, both of them in lines a suspect speaks before opening, plus one place where a suspect learns something they should not know. There are 9 low faults (wording, clarity, one redundancy). There is nothing severe.

## 1. Times, bars, measures, names (every field)

Checked: `era`, `introText`, `commonKnowledge`, `timekeeping`, `crimeScene`, all ten clues, the `backgroundStory`, every `globalTimeline` event, every suspect field, both scenes, the opening, the finale and the ground-truth comment.

- **The sacred timeline:** bar 1 9:44:30, bar 27 9:45:22, bar 28 9:45:24, bars 29 and 30 9:45:26 to 9:45:30, touch 9:45:33, chord 9:45:34 to 9:45:40, tabs 9:45:42, Nell rolls off and the handle snatches at 9:45:44, the knock at 9:45:45, off the handle 9:45:47, "Silas!" 9:45:48, the bar drawn back 9:45:49, Dacre 9:45:50, Joe out and Pryce at the tap 9:45:55, Billy 9:46:00, Joe at the body 9:46:02, Agnes 9:46:14, Rudd's shout 9:46:20 (only in Pryce's own event, as ruled), Lund about 9:47, death about 9:50. All match. So do the rise (9:41:30 to 9:42:05), the hoop pass (9:42:10 to 9:44:20), 4:00 to 4:15 and 4:20 to 4:30, 7:16 to 7:24 and 7:22, 7:25, 7:30 to 8:35, 7:35, 8:25, 8:50 to 9:02, 9:05 to 9:12, about 9:30, 9:36, 9:37, 9:38, about 9:40, 10:05, 10:15, 10:30 and 11:40. The `timekeeping` mapping (bar 30 at about 9:45:28, bar 32 at about 9:45:33) agrees with two seconds a bar.
- **Measures:** lap 4 in, from 1 ft to 7 ft; smear 2 ft 5 in to 2 ft 9 in; drag to about 4 ft; hole 20 in to the prompt side at couch height (2 ft 6 in in Pryce's event); pocket a foot from the lap; blade 12 in; winch 8 ft; mark 14 in; couch 2 ft, scroll 3 ft 6 in, upstage edge 2 ft from the cloth; trap 20 in square, 6 in upstage, centre 20 in prompt-side; back 8 in at the waist; slot 30 ft by 8 ft; door 6 ft from the desk; circle front 18 ft; Dacre at 16 ft and 12 ft (5 and 4 yards in his own words, as `dacre.testimony.md` has them). All match.
- **Names:** Rudd, Coates, Dobson, Billy Ashworth, Hargreaves, Ethel Brierley, Fennick, Dr. Lund, Sergeant Platt, S. Kershaw, Moss & Abel, Deansgate, Mr. Garside of Bolton, Mr. Ainsworth A7, Mrs. Lomax D4, Mr. Holt (circle). All are right in every field.
- **Fixed lines:** every one is word for word, including the 4:20 words, the card, the manager's note, Preston, "If anyone asks who lands you, it's Joe.", "Trap grease.", Rudd's shout and "Keep back", H1, H9, the Bride's-lid lie, "After the tabs. Quiet, under the clapping. Not before; if the board sticks, she needs me." and Joe's "There's a bump from below on the last bar. Every night. Mr. Pryce at his traps."
- **Exhibits:** clues 1 to 10 carry `exhibits.md`'s facts and no more (clue 6 sets the two statements out by name, particular for particular). Clue 3 carries its ground sub-point as the backbone directs.

## 2. The five `secret` fields

| Suspect | Against the backbone | Safe when shown? | Admitted early by any line? |
|---|---|---|---|
| Pryce | Reordered: it now opens "He pledged ... in January ..." where the backbone opens "In January, to pay betting debts, he pledged ...". The particulars are identical. | Yes. It is shown after Agnes's 4:20 words and the card. It names Dacre's £300, which Pryce's own payload gives at once and which opens Dacre. It does not touch the killing and carries no note. | No. "The Station Hotel. Partnership business." and "argued about money every week" admit neither the pledge nor the sale. |
| Joe | Reordered: "Joe tied ... at 8:25, against ..." where the backbone has "At 8:25, against ..., Joe tied ...". The rest is verbatim. | Yes. It is shown once the cord has been put to him, and it does not give the thump. | Medium risk; see fault M1. |
| Nell | Verbatim. | Yes. It is shown after Joe's thump is put to her; "every night she feels his trap shut ... the instant she touches" is meant to be read alongside Joe's thump. | Medium risk; see fault M2. |
| Agnes | Verbatim. | Yes. | No. Her "back of the stalls" lines deny it, and her slips are not admissions. |
| Dacre | Verbatim. | Yes. | No. "Bringing her down that's the art" (drafted) does not admit the offer. |

I accept both reorderings: they follow BUILD.md's rule that a secret should open on the hidden thing, and they change no particular. If the lead wants the text word for word, the backbone's wording is equally safe.

No `secret` carries a builders' note. Pryce's never touches the killing.

## 3. Gates and the chain

- **Joe** (line 644): the cord, put as the lever tied, or Pryce's lock-and-step theory put as Pryce's. The sacking, the note, the silent rise without the cord and a bare guess do not count. The whole admission comes in the same answer, the thump sentence included, "once and plainly", with no conclusion drawn. Correct.
- **Nell** (lines 678 and 680): the board first, then only Joe's thump, put as Joe's and given after he owned to the cord. Near misses each get a holding line: "can't see her", Rudd, the cord without the knock, the hole, the trap, and Pryce's admission. A noise in general does not count. She names the A1 lady in the same answer. Correct.
- **Agnes** (line 715): Nell's word, put as Nell's, together with Mrs. Lomax's veiled lady or the plan. Each half alone, and the two exhibits together, are near misses. The quarrel words come in the same answer. Correct.
- **Pryce's secret** (line 601): the card together with Agnes's 4:20 words. The card alone, the quarrel alone, a guess, or Dacre's interest each get their holding line. The Preston words come in the same answer. Correct. None of the breaks can be met out of order: the words exist only in Agnes's payload.
- **Dacre** (line 750): only Pryce's Preston account, put as Pryce's, with or without Billy's line. Billy's line alone is a near miss. Correct.
- **Pryce on the killing** (lines 589 to 603):
  - The Bride's-lid lie stands word for word until retreat 3.
  - Retreats 1 to 8 match the backbone, each with its trigger. After the steps, "I press it when she's down" and "After the tabs" stand.
  - His answers to Nell's bump alone and to Joe's thump alone each attack the instant.
  - Retreat 6 holds "against every held fact". Retreat 7 needs the bump and the thump together, with the blood. Retreat 8 is the solicitor.
  - The standing list after his secret is complete and is said to win over "answer truthfully".
  - He never admits the blow, the wet hand before the touch, bar 28 or the 7:22 thought.
- **Partner question** (lines 216 to 219): the owner's words. The `when` requires that Joe actually said he cannot see her, and a refusal, his first account or a guess does not count. Correct.

## 4. What Conan holds (`crimeScene.backgroundStory`)

- H1 to H10 are present, each with the backbone's condition and its "before that" answer. H2 and H3 hold the blood and are gated on "Mr. Pryce lands me", the steps or H4. H4 is gated on Joe being open and the lamp having been asked about. H6 is the card and the book only. H10 is untimed, with no word of Rudd's shout.
- The story says plainly that none of them is printed on an exhibit, and whose word each is.
- Nothing there convicts by itself: H2 and H3 fit retreat 6, and nothing dates the trap.
- The background facts agree with `public.md`. The body taken off and the chalk outline are the writer's choice and contradict nothing (accepted).

## 5. `globalTimeline`: does any event give a suspect what their private file denies?

Nobody but Pryce has the blow, the dagger, the push, the lead or the steps' purpose. Nell has the steps and the bump. Joe has the thump as "Mr. Pryce at his traps". Agnes and Dacre see only from the front and the wing; Coates and Dobson are given only what the backbone gives them.

Two small leaks: fault M3 (Dacre is given "the lap") and fault L3 (Joe is given "bar 30"). One event invites confusion (fault L4).

## 6. Scenes

- No hotspot line or extra interprets anything, names a person, or carries part of the solution.
- The floor extra forbids Conan to say whether there is a trap.
- The flex extra stops at the box (H4's "before that" line).
- "Below the stage" forbids saying what is in the trap room.
- The props-table extra's "eleven" is H5, which may be given at any time.
- Neither place speaks of the other's hotspots (check-case found no cross-scene line).
- The writer's choices are accepted:
  - the body off the stage, with a chalk outline;
  - the papers and the manager's note on the prompt desk (Rudd kept the note there; the panorama must show the papers);
  - the Joe fixed line "Mr. Pryce at his traps." (the round-1 ruling; "at his Bride" is superseded);
  - Agnes's "plain northern" accent, which fits her Bolton solicitor and "Everyone in Manchester knows the name".

Low faults: L6, L7, L8.

## 7. Opening and finale

- **Opening:** public facts only, and it points at nobody. L10 is optional.
- **Finale:** true, in order (the motive, the post at the hole, bar 28, the last bar with the wet hand, the bump and the thump, why only Pryce), and it ends on why it could only be Pryce. No caption or line stands word for word in any pre-verdict text (checked). The narration is 149 words by `wc`, at the 150 ceiling. L5 shortens it.

## 8. Faults

### M1. Joe's line "Bit of a job on the winch" (line 640): medium

The referee reads Joe's secret as "tied the pawl lever up ... so the rise would be silent". Joe already says "I saw to it" of the clicking and "And it were" of the note. Adding "Bit of a job on the winch" for between houses lets the referee hear an admission that he worked on the winch between houses to silence it, which is half the secret, before the cord is ever put to him. This is the Case 19 pattern. The line is drafted (`joe.testimony.md` line 256), but it carries nothing the chain needs.

- Draft: `Between houses: "Bit of a job on the winch."`
- Replace with: `Between houses: "Looked my gear over, same as every night. Pawl's in order."`

### M2. Nell's answer to Pryce's admission (line 679): medium, for the lead author

"What I felt on that board is mine, and I'll not hang a man on it" tells the detective that she felt something that would hang a man, and the man is Pryce. A referee reading her secret ("Mr. Pryce, not Joe, lands her ... she feels his trap shut") can take that, said straight after "Pryce says he watches you", as confirming its substance. The playbook's "She neither admits nor denies it" reaches the director but not the referee. The backbone fixed the line in round 4, so this needs the lead author's leave; I recommend it, and the play-tester should try both wordings.

- Draft: `Mr. Pryce's own admission that he watches her from the steps: "What Mr. Pryce tells you is his to tell. What I felt on that board is mine, and I'll not hang a man on it." She neither admits nor denies it`
- Replace with: `Mr. Pryce's own admission that he watches her from the steps: "What Mr. Pryce tells you is his to tell. I lie on that board with my eyes shut. Joe winds me. That's all I know of the back." She neither admits nor denies it`

### M3. Dacre's 9:40 event gives him "the lap" (line 399): medium-low

Dacre has never been behind the cloth and knows only the published principle. His files measure from the cloth line and "four yards off to the side".

- Draft: `about 16 ft downstage of the cloth line and 12 ft OP of the lap.`
- Replace with: `about 16 ft downstage of the cloth line and 12 ft to the OP side of where the Professor kneels.`

### L1. Nell's first account (line 663): a garbled phrase

The testimony has "Well, on me first."

- Draft: `When she woke he was on the floor; on her first: he had come down across her shoulder,`
- Replace with: `When she woke he was on the floor; well, on her first: he had come down across her shoulder,`

### L2. Pryce's "For years" event (line 250): "he filed it" is unclear

It comes from his private file's "I can file a pawl to a thousandth".

- Draft: `His standing order: the pawl is never tied up; he filed it, and a silent rise means it is held off.`
- Replace with: `His standing order: the pawl is never tied up. He made that pawl himself, and he knows a silent rise means it is held off its ratchet.`

### L3. The shared "Every night" event (line 279) gives Joe "bar 30"

Joe knows the waltz by ear and never counts bars; no file of his has bar 30. Agnes and Nell keep "two bars early" in their own events and payloads.

- Draft: `his hands fall at bar 30, and at the chord he rises.`
- Replace with: `his hands fall, spent, and at the chord he rises.`

### L4. The 9:45:24 to 9:45:33 event (line 466): "no jolt" sits badly with Nell's jolt

Nell, Agnes and Dacre share this event, and Nell felt the Professor jolt at bar 28. Taking out "no jolt" keeps the lifter's facts, and Nell's model will not wonder which jolt is meant.

- Draft: `She kept coming down steadily: no check, no jolt, no hang.`
- Replace with: `She kept coming down steadily: no check, no hang.`

### L5. Finale panel 5 (line 210): "bloody first" is unclear

The replacement is also two words shorter (the narration is at 149 of 150).

- Draft: `Only the man at the hole could land her, and his hand was bloody first. Only Gideon Pryce.`
- Replace with: `Only the man at the hole could land her, his hand already bloody. Only Gideon Pryce.`

### L6. The lamp-and-flex extra (line 173): says the same thing twice

- Draft: `Its flex runs along the back wall to a junction box on the prompt masking flat. It runs to the box on the prompt flat. Past that it\'s under the boards.`
- Replace with: `Its flex runs along the back wall to a junction box on the prompt masking flat. Past the box it\'s under the boards. Never say where it goes from there.`

### L7. The stage extra (line 133) has the same name as the hotspot "Where he lay" (line 109)

- Draft: `{ name: 'Where he lay', detail: "A chalk outline`
- Replace with: `{ name: 'The chalk outline', detail: "A chalk outline`

### L8. The prompt-corner extra (line 136): "with its bank of switches" invites "which one works the lamp?"

The answer to that is H9's (held). Add a guard.

- Draft: `a constable stands on it." },` (the end of the prompt-corner detail)
- Replace with: `a constable stands on it. Which switch works what is Mr. Rudd's business, boss: never say whether any of them works the company's lamp." },`

### L9. Agnes's holding line (line 713): "I did." can be heard as "I took the hoop"

- Draft: `The hoop pass tonight: "I did. She looked it over and handed it back. Same as every night."`
- Replace with: `Did she see the hoop pass tonight: "From the back, yes. She looked it over and handed it back. Same as every night."`

### L10 (optional). Opening panel 4 (line 63)

The briefing and the backbone say "about".

- Draft: `Silas Vane died at ten to ten.`
- Replace with: `Silas Vane died at about ten to ten.`

### Writer's notes: one figure is wrong (no change to the case file)

Pryce's playbook is 10,558 characters, not "about 8,000".

## 9. Length

- **Measured** (`words.ts`): briefing 187; exhibits 1,101 (by exhibit: 85, 122, 146, 113, 29, 98, 71, 105, **272**, 60); opening 179. The exhibits run well over the 400 to 700 aim. Only exhibit 9 is over the 200-word guide.
- **What could be cut without losing a link or a clearance** (proposals only; the backbone fixes these facts and their wording):
  - Exhibit 9: "From 9:50 he held the company in the wing." The player has it in the briefing and in the public facts. That saves 10 words.
  - Exhibit 6: "Saturday's circle is full and quiet, weeknights it is not." It could move to the background story, where Conan can give it if asked. That saves 10 words.
  - Exhibit 3's ground sub-point (39 words) is the only definition of the lap the player has; keep it.
  - Nothing else in exhibit 9 can go: the door, Pryce in at 9:38, the one trap with none after, the rinsing, the shout and Billy are all links. Altogether about 20 words could come out; for a Hard document case of this size, I would leave the rest.
- **Playbooks** (characters): Pryce 10,558; Joe 7,556; Nell 6,839; Dacre 6,372; Agnes 5,980. Every one is well past the ~3,500 guide.
  - Pryce's is the longest yet; Case 18's longest is 9,998. Without touching the standing list, the eight retreats or the gates, about 1,000 characters could go:
    - the "He does not know" paragraph (about 420 characters, mostly implied elsewhere);
    - the holding lines "How it works" (warrant), "Passed it", "Setting the Bride" and "Who sets the Bride";
    - the near miss "A trap behind the cloth, without the carpenter or the hole".
  - Joe's freely-given list could lose "the daggers" and "the body". Nell's pre-board list could lose "The music (asked again)" and "Times".
- **Engine limits:**
  - **Director instructions** (backend, a text model): Pryce 31,323 characters, Joe 27,236, Nell 24,077, Agnes 23,310, Dacre 21,356. This is level with Cases 17 and 18 (both about 32,000), so no limit is reached in the default backend mode.
  - **Inline mode:** if `DIRECTOR_MODE=inline` is ever used, every actor would exceed the roughly 20,000-character room that check-case allows a voice model (Pryce's would be 31,973). Cases 17 and 18 share this.
  - **Partner actor:** 24,735 characters, of which the background story is 11,697. That is over the same room; Case 18 is at 26,159 and works.
  - **Scene actors:** 11,185 and 10,491 characters, well inside.

## Corrections to apply

1. Line 640 (Joe playbook): replace `Between houses: "Bit of a job on the winch."` with `Between houses: "Looked my gear over, same as every night. Pawl's in order."`
2. Line 679 (Nell playbook; needs the lead author's leave, as it departs from the backbone): replace `"What Mr. Pryce tells you is his to tell. What I felt on that board is mine, and I'll not hang a man on it."` with `"What Mr. Pryce tells you is his to tell. I lie on that board with my eyes shut. Joe winds me. That's all I know of the back."`
3. Line 399 (Dacre's 9:40 event): replace `12 ft OP of the lap.` with `12 ft to the OP side of where the Professor kneels.`
4. Line 663 (Nell's timeline): replace `When she woke he was on the floor; on her first:` with `When she woke he was on the floor; well, on her first:`
5. Line 250 (Pryce's "For years" event): replace `His standing order: the pawl is never tied up; he filed it, and a silent rise means it is held off.` with `His standing order: the pawl is never tied up. He made that pawl himself, and he knows a silent rise means it is held off its ratchet.`
6. Line 279 (the shared "Every night" event): replace `his hands fall at bar 30, and at the chord he rises.` with `his hands fall, spent, and at the chord he rises.`
7. Line 466: replace `She kept coming down steadily: no check, no jolt, no hang.` with `She kept coming down steadily: no check, no hang.`
8. Line 210 (finale panel 5): replace `Only the man at the hole could land her, and his hand was bloody first. Only Gideon Pryce.` with `Only the man at the hole could land her, his hand already bloody. Only Gideon Pryce.`
9. Line 173 (the lamp-and-flex extra): replace `It runs to the box on the prompt flat. Past that it\'s under the boards.` with `Past the box it\'s under the boards. Never say where it goes from there.`
10. Line 133 (stage extra): replace `{ name: 'Where he lay', detail: "A chalk outline` with `{ name: 'The chalk outline', detail: "A chalk outline`
11. Line 136 (prompt-corner extra): replace `a constable stands on it." },` with `a constable stands on it. Which switch works what is Mr. Rudd's business, boss: never say whether any of them works the company's lamp." },`
12. Line 713 (Agnes playbook): replace `The hoop pass tonight: "I did. She looked it over and handed it back. Same as every night."` with `Did she see the hoop pass tonight: "From the back, yes. She looked it over and handed it back. Same as every night."`
13. (Optional) Line 63 (opening panel 4): replace `Silas Vane died at ten to ten.` with `Silas Vane died at about ten to ten.`
