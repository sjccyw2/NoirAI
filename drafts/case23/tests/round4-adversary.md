# Case 23, round 4: the adversary (closing check)

**Verdict: NOT CLEAN, but only low faults remain. 3 faults, all low: 0 second solutions; 0 contradictions a builder would trip on in the current text; 0 dead ends; 0 leaks; 1 referee risk with no harm to the chain (Wheelock's "It's my paper"); 1 builder trap in the history tables; 1 optional referee risk (Ruth's "He did.").** No time, gate, retreat, break condition or closer needs to move. **Pass to the build.** The three corrections in section 7 are small and can be applied without another round. The first two are recommended; the third is optional.

Read: `round3-adversary.md`, `round3-repairs.md`, the backbone (all of it, including `## Changes after round 3` and `## For the builders`), all eight files in `briefs/`, all eleven files in `perspectives/`, `stage3e-repair-brief.md`, `worker/src/prompts.ts` (the referee at l.1104–1121 and `unlockRules` from l.168), and the front end's handling of `secretFound` (the secret's text shows in the notes only once it is revealed). `tests/round4-blind-solve.md` was not opened or searched.

I have not re-raised what the lead author accepted: the inventory as an exhibit from the start (Kolar at 45 to 60 per cent on paper), the one-track chain, Kolar never admitting the blow, and the partner's question.

Line numbers are those of each file read on its own.

---

## 1. Round 3 changes: is each in every file it touches?

| R3 change | In step? | Where checked |
|---|---|---|
| 1 Lakeview at 10:46, 11:16, 11:46, 12:16 | Yes | exhibits l.64, 65, 68, 76; backbone l.82, 181, 292, 391 |
| 2 Three holding lines | Yes, word for word | Ruth: backbone l.157, for-ruth l.82, private l.115, testimony l.153. Danaher: backbone l.146, for-danaher l.95, private l.147, testimony l.138. Wheelock: backbone l.177, for-wheelock l.78, private l.120 (semicolon form), testimony l.132 |
| 3 Secrets as one statement | Yes. All five are word-identical between backbone l.374–378 and the head of each `for-*.md` (checked by script) | — |
| 4 Kolar after the reveal | Yes | backbone l.135–136, 380; for-kolar l.126–127; kolar private l.138; testimony §4 l.230 |
| 5 Wheelock opens at 12:13½; Kolar's early key line; Ruth "Not that I'd swear to."; "every call placed on 402" | Yes | backbone l.173, 252; for-wheelock l.39; wheelock private l.37, 129. Key line: backbone l.132, 136; for-kolar l.106, 127; kolar private l.122; testimony l.52. Ruth: private l.105, testimony l.43. Danaher private l.54 |
| 6 Benny "There was nobody at that end." | Yes | exhibits l.126; backbone l.40, 183, 259, 393 |
| 7 Bells; reasoning aloud | Yes | public l.19; backbone l.83, 43 |
| 8 Danaher's card fear | Yes | backbone l.144; for-danaher l.86; private l.102, 134; testimony l.208 |
| 9 Haley "about a quarter past" | Yes | backbone l.186; exhibits l.129 (backbone l.163 and for-fallon l.39 give the true 12:14, which is right) |
| 10 Copy desk "later; how much later I couldn't say, I didn't time it" | Yes | exhibits l.130; backbone l.49, 187, 277, 296, 392; for-fallon l.71 |
| 11 **Marek's "five thousand six hundred and thirty"** | **Yes, word for word in all five places**: backbone rulings row 25 (l.483), for-ruth l.48, ruth private l.44, ruth testimony l.85; backbone row 11 (l.555) quotes it. Arithmetic right: 185,940 − 180,310 = 5,630. Marek's own statement (exhibits l.131) gives no figure, so nothing clashes | — |
| 12 Ruth's card in her break answer | Yes | backbone l.158, 316; for-ruth l.90; private l.119; testimony l.162 |
| 13 **The 1962 galley "slugged CONTRACTS"** | **Yes**: backbone l.97, 178, 315, 394; for-wheelock l.28, 84; for-ruth l.17; wheelock testimony l.141 (break answer), private l.18, 124; ruth testimony l.231, private l.18. Other files leave out the galley but contradict nothing: for-brice l.12, brice private l.15 and backbone l.158 just say she "took the killed story" up. Wheelock testimony l.151 drops "galley" in the follow-up answer, which is fine as speech | — |
| 14 Danaher's break answer: the study | Yes | backbone l.148; for-danaher l.102; private l.158; testimony l.141 |
| 15–16 Builders' notes moved; audits struck | Yes. exhibits and public hold no notes; every private ends "Settled" | — |

**12:13 to 12:18, file by file.** Every file agrees:
- Wheelock: through the stair door 12:12¾ (Mae writes 12:13); at the shut lower door 12:13¼; opens it 12:13½ on "There's no price, Harry"; at the top by 12:14.
- Fallon passes the glass on the 12:13 bells.
- Take 2 goes down at 12:13¾ and is stamped 12:14.
- The 402 line rings at about 12:14¼; the blow is at 12:14½; the ring-back is at 12:15.
- Kolar is on the stair from 12:15½ to 12:17. Mae is head down from 12:16 to 12:18. Kolar is at her desk at 12:18, and Benny is at Brice's door at 12:18.

I checked these in the backbone timeline (l.250–259), for-brice, brice private, for-kolar, kolar private, the Danaher, Wheelock and Fallon files, exhibits (Mae, the switchboard, the call sheet, Benny) and public. Danaher "watching from 12:14" (secret, backbone l.42) and "facing the door 12:16–12:28" (for-danaher l.40) fit together. Between 12:14 and 12:16 the door is covered by Mae, who is not yet on 401, and by Wheelock and Danaher, who are both in the room.

Other fixed lines checked across all files, word for word:
- "Not now, Ed. We're all Sloane men now."
- "Russ. For you. From a friend."
- Leon's aside.
- Kerrigan at 1:03.
- Kolar at 1:05.
- Grady at 12:36.
- Fallon at 11:52.
- The card.
- "Phil? Stay there. I'm bringing it up n—"
- "There's no price, Harry."
- Danaher's crack line and his "I took it to mean the paper" line.
- Wheelock's holding lines.
- Ruth's holding lines.

## 2. The secrets as now stated

The front end shows `secret` only once `secretFound` (App.tsx l.456). So the wording reaches the player only after the referee has marked it earned.

| Suspect | Safe to show? | Does any held line trip the referee? | After the reveal, "answer truthfully" |
|---|---|---|---|
| **Kolar** | Yes. A turned coat; no blow, no minute of death | No. The room retreats never touch a telephone after 12:06. "Half the men in this building rang Sloane tonight" and "forty telephones" are deflections. "No." is a denial. The slip "Your own paper said so" echoes the payload but says nothing of a call. Even if it tripped, the harm is nil: nothing in the chain hangs on Kolar's secret, and his override holds the room | Correct as written. He is truthful about the call only (for-kolar l.126–127; backbone l.135–136). Standing by name: the public story; the stair, take 2, carbon, R. & K. and folder lines; when he came up and who saw him; the early key line; every retreat reached; unreached retreats still need their sources; "Who says so?". "Never say" keeps everything except "the study and the call themselves". "Russ was low about it" (l.125) is his public story, which stands. Clean |
| **Danaher** | Yes. It names Kolar coming up at 12:17 with a folder, and gives 12:14 and the crack, but only once Danaher has opened. That is exactly where the design gives the minute and the stair (the partner's trigger) | No. "Dead line. Nobody there", the fixed "Russ? Twice. There was nobody on it", "Half this party has one", "I write on a lot of them" and "Who says it's mine?" all deny. The slips stay slips | Nothing held back. Danaher knows only what his break answer gives. He does not name a killer, and his brief forbids it (l.70, 105) |
| **Ruth** | Yes | No for the galley line and the row lines. "Then Russ was selling my papers" owns the papers, not the galley or the row. If it ever tripped, the harm is nil: Wheelock is already open and the galley is always in hand. **See L3** for "He did." | By design: R. & K., take 2, the note, each when asked |
| **Fallon** | Yes | No | Nothing held back. He does not know who was inside |
| **Wheelock** | Yes. Kolar's voice and the refusal come at Wheelock's opening, which is designed as retreat 1's source. The notes front-load "Danaher's elbow … 'Russ?'", which Wheelock gives on the next question anyway. That opens nothing: Danaher still needs Ruth | **L1:** "Leon tells me when my front changes. It's my paper." In answer to Leon's "*Your paper* for the front goes with it", "It's my paper" can be heard as owning the note. If it trips, the harm is nil for the chain: Fallon is open, and the book (Exhibit 5) has been in hand from the start | Nothing held back beyond his own minute |

## 3. The new openings: any way round, any double lock?

- **Wheelock's break answer** gives "Ruth's story" with the CONTRACTS slug. With the book, that completes Ruth. It also gives Brice's sale, half of Danaher's lock. Danaher still needs Ruth's sighting: the sale with the inventory's card holds at "Who says it's mine?". One lock.
- **Ruth's break answer** gives the card, unasked. Wheelock's account is already held, so this completes Danaher. It gives nothing to Kolar; the carbon comes only when asked. One lock.
- **Danaher's break answer** gives the study. With the call sheet, that completes Kolar's secret. It also supplies retreat 3, which is a retreat, not a lock. One lock.
- **A way round?** None.
  - Ruth without Wheelock: the galley alone, Kolar's slip, and the slip with the galley all hold.
  - Danaher without Ruth: the only source of the card going from his hand into Brice's pocket is Ruth.
  - Kolar's secret without Danaher: Mae's pad with the call sheet holds. Rule 2 of `unlockRules` on the call sheet alone is the accepted engine limit.
- **Gap noted, no change needed.** for-danaher does not list "Wheelock's call with the inventory's card". It is covered by "Either alone does not break it" and the rule that only Ruth's sighting answers "Who says it's mine?".

## 4. Second solution and the closer

**The closer.**
- The key was unturned at 12:13½ (Wheelock; Fallon at 12:12) and turned by 12:18 (Benny), with Brice inside. The turner left the end between about 12:14½ and 12:18.
- **Corridor:** the copy desk saw one trip out and one back by the bow tie, and nobody else until Benny at 12:18. Wheelock saw the end empty at 12:13½.
- **Stair down:** it passes Mae, who logged nobody.
- **Stair up:**
  - 12:14 to 12:16: Mae is not yet head down and writes whom she sees; Danaher and Wheelock are in the room.
  - 12:16 to 12:28: Danaher's watch.
  - 12:29: empty. 12:30: the end is empty.
- **Hiding:** there is nowhere to hide. The office cannot be locked from inside with the key outside, the stair and the end were empty at 12:29 to 12:30, and nobody came out by the corridor before Gus.

**Alternatives tried.**
- **Fallon striking at 12:14½ on an untimed return.** He would have to be inside the room at 12:13½, where Wheelock heard only Brice and Kolar. The folder holding the 12:13½ carbon left that room after the blow under Kolar's arm. And "I'm bringing it up" rules out Brice having handed the file over at 12:13¾.
- **Kolar leaving at 12:13¾ and entering the stair behind Wheelock.** The folder: Brice cannot be "bringing it up" if he has given it away.
- **Wheelock.** He was at Danaher's elbow while Brice spoke.
- **Danaher.** He was on 402.
- **Benny.** He gave a statement, and the lamp was put out from inside.
- **An outsider.** Fisk's book, the alley clock and the dock book shut him out.
- **Accident or suicide.** The wound, the receiver put back and the key turned rule both out.

**No second solution survives. The closer stands.**

## 5. Player papers and testimonies

- `exhibits.md`: the briefing, Exhibits 1–10, and the two held facts as question and fact. Nothing else.
- `public.md`: only what all five know. The new bells sentence is world fact.
- Testimonies: speech, cue headings and stage cues. Kolar §3 l.185 and l.216, and Wheelock §4 l.145, are multi-sentence directions. This is the format round 3 accepted, and the files are unchanged since. Not re-raised.

## 6. Faults, by severity

### LOW
- **L1. Wheelock's holding line for Fallon's account alone puns on Leon's "your paper".**
  - Where: backbone l.177 and l.546, for-wheelock l.78, wheelock testimony l.132, wheelock private l.120.
  - Why it is real: over speech, the referee may read "It's my paper" as owning the note.
  - Harm: none to the chain, since the book is always in hand.
  - Ruling: reword (correction 1). Recommended.
- **L2. The history tables carry superseded values a builder could pick up.**
  - Where:
    - "Rulings" row 1, "12:04 the 7:10 line";
    - row 6, "Mae's pad (study 12:18–12:24) … still breaks his secret";
    - round 1 row 4, Danaher's study sight "(freely given)";
    - round 1 rows 5 and 13, the key and the opening "at 12:13¼";
    - round 2 row 3, "some minutes later".
  - Why it is real: each is overridden by a later table, but l.6 tells a builder the tables are later than the text, so they invite a mistake.
  - Ruling: one heading line (correction 2). Recommended.
- **L3. Ruth's answer to the bare 1962 claim, "He did."**
  - Where: ruth testimony l.147.
  - Why it is real: it confirms a phrase of her secret ("her killed 1962 river-ward paving story") to a claim with no source.
  - Harm: a trip is unlikely. If it happened, it would skip the Wheelock-to-Ruth link, though Danaher would still need Wheelock.
  - Ruling: optional reword (correction 3).

## 7. Corrections, exactly

1. **Wheelock, Fallon's account alone** (recommended):
   - backbone l.177, for-wheelock l.78, wheelock testimony l.132: old `Leon tells me when my front changes. It's my paper.` → new `Leon tells me when my front changes. I'm the publisher.`
   - backbone l.546 (round 3 row 2): the same old words → the same new words.
   - wheelock private l.120: old `Leon tells me when my front changes; it's my paper.` → new `Leon tells me when my front changes; I'm the publisher.`
2. **backbone l.397** (recommended): after the line `## Repairs made from the stage-1 reviews`, insert a blank line and then `*History. Every row in this and the following tables has been applied to the text above; a builder takes facts from the text above and from "For the builders", and an earlier row that differs from them has been superseded.*`
3. **ruth testimony l.147** (optional): old `"He did. It's dead. Russ saw to that."` → new `"Every reporter in this building has had a story spiked by Russ Brice. It's dead. Russ saw to that."`

## 8. Rulings proposed

- **Backbone:** corrections 1 and 2. The truth, timeline, chain, closer, gates and secrets stand.
- **for-wheelock:** correction 1. **Wheelock private and testimony:** correction 1.
- **Ruth testimony:** correction 3 (optional).
- **for-kolar, for-danaher, for-ruth, for-fallon, for-brice, exhibits, public, and the other privates and testimonies:** none.

**Pass to the build**, with corrections 1 and 2 (and 3 if wished) applied as written. No further round is needed.
