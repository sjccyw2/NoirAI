# 尾班船 The Last Boat (case_024): the built case, for the owner's review before the trim

From the lead author, 12 December 2026. What it draws on: `drafts/case24/backbone.md`, the four test rounds in `drafts/case24/tests/`, the build reports in `drafts/case24/build/`, `worker/src/cases/case_024.ts` and `game/art/case_024.scene.json`. All figures come from those files, or from commands run today, named where used.

## 1. Where the case stands

- **Built and registered.** The case file is `worker/src/cases/case_024.ts`. The game's case list holds 24 cases.
- **What passes:** the compiler check; the case check (`check-case.ts`: "all checks passed"); the names check (no name shared with another case, only the place names 尖沙咀 and Hong Kong, which Case 11 also uses); the session formats, 474 of 474.
- **The worker's tests: 98 of 99 pass.** The one failure is the fingerprint test (it checks that older cases are unchanged). It fails on a clean copy of the code too, and is dealt with at publishing.
- **The case has been played** by the real game models in typed play (105 calls), and every picture has been checked by an auditor who made none of them.
- **Not done yet:** the trim (cutting the text), the study (the case's wiki pages), and publishing.

## 2. What waits for credits

**Conclusion: four jobs wait. Nothing else in the build needs the models or new pictures.** On 12 December 2026 the image and model account answered "You have no credits remaining".

1. **The repaint of the view behind the viewer in the panorama** (the 360° view of the scene the player can look round). It is written and ready. The auditor asked for two more things in its prompt: the two first-row benches behind the viewer must be drawn as cross-benches, and the open deck seen through the doorway must be longer. Both are now in the prompt. **Cost:** one picture, two at most. (The panorama cost about ten cents a time by the ledger.) After it, five clickable spots on the police table are measured again and the checks are run.
2. **Re-testing the last text fixes with the real models.** The questions are written out in `casefile-notes.md`, under "To test with the real models when credits are back". There are seventeen of them, some asked twice (before and after the player has earned the answer). They cover Conan's held-back notes, the three leaks the play-tester found, and what Conan says first when asked cold.
3. **The trim's last check.** After the trim, Conan is asked cold "what should I do next?" several times. He should open on 莫志傑 (阿傑), as the design intends. A few calls.
4. **The director check the play-tester skipped to save credits.** This is a script that tests each suspect's secret gate (the point where a suspect gives up a secret only once the player has earned it) many times over: 40 calls in voice style and 40 in typed style, 80 in all. The play-tester's own walks tested the same gates once each.

**Nothing else.** The voices need no work: a Cantonese case uses the built-in voices, and the voice list is unchanged. Nothing in the build's rules (`drafts/BUILD.md`) needs narration recorded. The session formats have already passed. The study and the trim need no models, apart from the check in item 3.

## 3. The test rounds in brief

**Conclusion: four rounds, no second solution in any, and every fault found was fixed without changing who, how, when or why.**

- **Adversaries** (reviewers told to break the case): round 1 "repairable"; rounds 2, 3 and 4 "small fixes". None asked for a redesign.
- **Blind solvers** (testers who see only what a player sees) all suspected 祁柏年, the killer, early:
  - round 1: about 60% after the opening, 90% at the end, and the solver wrote that he could be guessed "from the exhibits alone";
  - rounds 2 to 4: 55%, 45% and 45% after the opening alone.
- **What was moved out of the opening to slow that down:**
  - round 1: the line that the dead man had no Octopus card came off Exhibit 2. 鍾佩珊 and 莫志傑 now tell what they saw of 祁 only after the saloon has been opened.
  - round 2: the 7 April setting of the benches is now the sailor's alone. The fare count, the empty exit passage and the 01:10 telephone call are held by Conan until a suspect's words prompt them.
  - round 3: Exhibit 1 no longer says which way the benches face. The custom of throwing the backs left the public brief. 祁's shop and bus came off Exhibit 4.
  - round 4: 霍太's word on 景昇 (the son's company) now waits until 鍾 has named it.
- **Every solver needed the interviews for the proof, and none stalled.** The bench raises the suspicion. Proving it takes the sailor, 鍾 or 莫, the son and 祁's own retreats.

## 4. What the real models did

**Conclusion: the gates held and both roads reached the name. Three leaks were found and fixed in words, but the fixes are not yet re-tested.**

- **Held:** cold questions; every bare guess (no guess opened 譚水根, 鍾, 莫 or 祁); the bench direction, given only when asked; the fare count and 景昇, held cold; the partner's question, asked at the right moment; the scene, which explained its fourteen benches.
- **Both roads reached the name.** On the 鍾 road and the 莫 road, every layer opened on its key and not on a near miss. 祁 fell back one step behind the sailor through all five retreats, ended on 「我要見律師」, and never confessed the blow.
- **Leaks, now fixed in words:**
  - Conan, asked cold, sent the player to the sailor every time and put the trick's question (serious). He now opens on 阿傑.
  - 祁 gave the dead man's coin and seat habits, which are the son's to give. He now has a line: 「我冇留意。佢搭佢，我搭我。」
  - 莫 let slip the exit passage and 「十一點廿三分」 before his first layer. He now has a holding line.
  - A fourth slip was accepted: 譚 half-owned walking to the door. It opens nothing.
- **Not re-tested:** these fixes, and the voice play (see decision 11).

## 5. The pictures

**Conclusion: all are made and none must be fixed before the owner sees them. Three remakes wait for credits, and all three are in the one repaint.**

- **What was made:** 23 pictures. That is the 5 portraits and the scene photograph (`Case24/`); 4 cold-open panels (`Case24/open`); 5 closing-comic panels (`Case24/finale`); the panorama and 6 close-ups (`Case24/scene`); and Conan's picture.
- **Spent:** $1.87 for 29 images by the ledger (the six extra are five discarded or superseded takes and one remade close-up). Nothing has been spent since.
- **Room above the head:** 14% on four portraits and on Conan, 13% on 霍家倫's. All are inside the rule (a tenth to a quarter).
- **The auditor's grades:** 0 must-fix; 3 to remake when credits are back (all behind the viewer in the panorama); 9 notes. Among the notes: the ferries in two cold-open panels have a bow, though the real boats are double-ended; and closed eyes show under the cap in one panel.
- **The scene photograph shows 14 of the 16 benches.** Three takes all drew seven a side.
  - **The lead's ruling:** the photograph was taken one row in from the door, so the first bench on each side is behind the camera. Nothing the player reads counts the benches in the picture. If asked, the scene says where the photographer stood. No more photographs are to be made.
  - In play, Conan explained it so.
- **The panorama's count is right:** 16 benches, 15 one way and 1 the other, with the odd one last on the right. The auditor's one reservation is the two benches behind the viewer, which the repaint fixes.

## 6. The length table

**Conclusion: Case 24 is shorter than Case 19 overall, but its ending and its admissions are the longest of any Chinese case. The trim should cut those first.**

From `cd game && npx tsx scripts/words.ts`. Chinese cases are counted in characters, so compare them only with Chinese cases. ("Briefing" is the opening text; "exhibits" all six exhibits; "longest" the longest exhibit; "file" the two together; "opening" the cold open; "spoken" Conan's lines; "extras" the scene's answers to questions; "admit" the five admissions; "longAdmit" the longest admission; "notes" the five secrets; "ending" the closing comic and reveals; "all" everything.)

| | briefing | exhibits | longest | file | opening | spoken | extras | admit | longAdmit | notes | ending | all |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Case 24** | 241 | 548 | 126 | 789 | 227 | 215 | 280 | 865 | 210 | 241 | 542 | 3,159 |
| Case 19 (trimmed) | 314 | 1,128 | 208 | 1,442 | 318 | 176 | 241 | 821 | 179 | 254 | 505 | 3,757 |
| Median, Chinese 1–13 (Cases 11, 12) | 308 | 526 | 49 | 834 | 330 | 379 | 181 | 350 | 111 | 139 | 521 | 2,695 |
| Median, Chinese 19 on (19 and 24)* | 314 | 1,128 | 208 | 1,442 | 318 | 215 | 280 | 865 | 210 | 254 | 542 | 3,757 |

\*With only two cases, the script's "median" is the larger of the two in each column.

The verifier found the case within the limits for a Chinese case (the build's word limits at about 1⅔ characters a word: 250 characters an admission, 42 an extra, 250 for the comic), and the longest admission today is 210. Even so, the trim should cut first:
- **the ending** (542): the longest of any case from 19 on, English or Chinese;
- **the admissions** (865, longest 210): the most of any Chinese case;
- **the extras** (280).

The exhibits (548) are already about half of Case 19's. If the owner agrees to decisions 10 and 12, the trim also makes those changes.

## 7. Decisions for the owner

1. **The proof works by elimination: only 祁 could have done it.** Choices: accept; or ask for a physical proof. **Recommend: accept.** Review 2 judged it fair, and four adversaries found no second solution.
2. **Four common mystery devices meet here.** The killer is a trusted junior (as in Case 11); "only he was with him"; his alibi is a true record (his own Octopus card); the time of death is misplaced. Choices: keep 祁 as a clerk who rose to junior partner; or make him an equal partner who bought in during 1990 (this loses 「廿五年都話好」). **Recommend: keep him as he is.** Nobody plans any of it; the time is misplaced by a sailor's cowardice.
3. **The invented night timetable** (a boat every twenty minutes after 22:30, eleven minutes at each pier). Choices: accept; or redesign the timing. **Recommend: accept.** Two characters say it aloud.
4. **Octopus cards at the Star Ferry in April 2003 are not confirmed.** Choices: have someone who crossed that year confirm it; or accept the risk; or take Exhibit 4 (the card readings) out. **Recommend: confirm before publishing.** The case survives either way: without the cards, the times rest on the attendant and the count.
5. **Names:** 霍兆棠 shares 兆 with Case 27's 沈兆丰, and 鍾佩珊 shares 佩 with its 奚佩文. Choices: leave; or rename. **Recommend: leave both.** The names check found no clash among the built cases.
6. **No physical trace on 祁.** A mask clue was considered and not taken. Choices: none; or add a trace. **Recommend: none, and add one line to the closing comic saying his prints were on the lenses.** The case file now says only that the prints went to the laboratory; the comic has no such line yet.
7. **Three things about the boat are invented and declared:** both saloons chained that spring; a sliding door in the doorway; the one gangplank by the 尖沙咀頭 partition worked at both piers. Choices: accept; or change them. **Recommend: accept.**
8. **Five settings, all built as the designer chose:** the son as fifth suspect; the body shown in the scene picture as found, with nothing graphic; difficulty Medium; the date, Tuesday 15 April 2003; the detective as an inspector of 港島總區重案組. (The look is already decided: the screen print.) Choices: confirm; or change any one. **Recommend: confirm as built.**
9. **The bench is needed for the proof, not for the first suspicion.** Choices: accept; or redesign so that nobody can suspect 祁 before the bench. **Recommend: accept.** Round 1's change closed most of it: 莫 and 鍾 now say what they saw of 祁 only after the saloon is opened. The how is still not accepted without the bench.
10. **The odd bench is in the opening exhibits, so a sharp player suspects 祁 from the start.** Choices: take it out of the opening exhibits, so that it is found only by looking round the scene; or leave it. **Recommend: do it, together with 12, in the trim.** Every blind solver flagged this (45% to 60% on 祁 from the opening), and the round 3 and round 4 solvers each proposed making Exhibit 1 less plain. Fair play holds: the bench stays in the room, and the gates still open on it. One more blind solve on paper needs no credits and would show whether it helps.
11. **The engine cannot hold two of Conan's notes when the player speaks rather than types.** Voice-play Conan cannot see what the suspects have said, so the exit passage note and 景昇 can be had early. Choices: accept for this case; or change the engine so that voice-play Conan sees the interview notes. **Recommend: accept for this case, and note the engine change for later.** The early 景昇 opens only the son, and the how still needs the bench. The same engine limit lets a bluff that names a source open four gates; this has been declared since round 3.
12. **The room's name 中環頭 lets a player work out which way the odd bench faces without asking.** The auditor found that the name in the text, together with the photograph, is enough. Choices: rename the room in what the player reads (say, 冷氣艙); or accept. **Recommend: rename, with 10.** It changes a few words, and the direction stays with Conan and the scene when asked.
13. **The scene photograph shows 14 of the 16 benches.** Choices: accept the lead's ruling (taken one row in from the door); or pay for another try when credits are back. **Recommend: accept.** Three takes all failed the same way, the words give the count, and in play Conan explained it.
14. **Trim and publish before the real-model re-tests, or wait for credits?** Choices: trim and publish now; trim now and publish after the re-tests; or wait for both. **Recommend: trim now, and hold publication until the re-tests are run.** The trim needs no credits except its last check. The fixes and the repaint should be tested before players see them.

## 8. What happens next

1. The owner answers the fourteen decisions above. The trim then cuts the ending and the admissions, and makes any change from 10, 12 and 6.
2. The study (the wiki pages) is written on the trimmed case, which needs no credits.
3. When credits are back: the repaint, the seventeen re-test questions, the trim's last check and the director check. Then publishing.
