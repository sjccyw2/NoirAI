# Case 20 "The Last Bar": round 4, adversary (the last check before the build)

What I read:
- in `tests/`: `round3-adversary.md` and `round3-repairs.md`;
- `backbone.md`, all of it, including "Changes after round 3" and "For the builders";
- every file in `briefs/` and `perspectives/` as they now stand;
- `../proposals/briefs/stage3d-adversary-brief.md` and `stage3e-repair-brief.md`;
- `worker/src/prompts.ts`: `unlockRules` (l.168 to 211) and `judgeInstructions` (l.1106 to 1124).

I did not open or search `tests/round4-blind-solve.md`. Every search I ran was limited to the backbone, `briefs/` and `perspectives/`.

Line numbers below are each file's own.

## Verdict

**NOT CLEAN: 0 fatal, 2 serious, 9 minor.** By kind:
- the engine's referee, or "answer truthfully" once a secret is out: 2 serious, 3 minor;
- a time or a holding line that lets one witness date the trap: 1 minor;
- contradictions or stale text: 4 minor;
- player files: 1 minor.

Every round 3 change is in every file it touches (section A). Nobody is left with a second solution. The push is pressed once only, in every file. Both serious faults come from how the engine reads a suspect's **Secret** text, not from the story. Each is settled by the wording the builder copies into the case file. **Pass to the build, with the corrections in section F.** No round 5 is needed.

---

## A. Round 3 changes: in every file?

| Round 3 change | Where checked | Status |
|---|---|---|
| Retreat 7 beaten by his want of a reason (S1) | BB l.111, l.286; fP l.100; tP l.179 (retreat 8's trigger); pP l.150 | In all. The wording agrees. |
| Single-witness lines attack the instant (M1) | BB l.107; fP l.92; tP l.152 to 153; pP l.121 | In all, same words. But Joe's "a few seconds" falls short of "after the tabs" (fault m1). |
| The push: hand on the steps' head, not pressed; one press on, the next off; "Out's out, till the next house" (M2) | BB l.45, l.68, l.110, l.356; fP l.26, l.97; tP l.173; pP l.149; fJ l.85, l.110; tJ l.57, l.197; pJ l.89 | In all. **The push is pressed once only in every file**: at the touch (BB l.99, l.223; fP l.52; pP l.58), with retreat 3's "I press it when she's down" being the same press. No file has it pressed again. |
| "I put my hand through to where he kneels. The cloth was wet." (M3) | BB l.110; fP l.98; tP l.172; pP l.149 | In all. |
| H10 no longer has Coates read Rudd's clock (M4) | EX l.64; BB l.167, l.278, l.385; pP l.61 | In all. pP l.62 contradicts it (fault m2). |
| Exhibit 3 order; fixed line; label; stale rows (M5 to M8) | EX l.19; pP l.121, l.146; fP l.79; BB l.421, 449, 453, 456, 462 to 468, 477, 481 to 482, 490, 492, 495, 499, 506 | All done. |
| Joe gives the thump unasked in his opened answer (D2) | BB l.127, l.284, l.290; fJ l.104; tJ l.161; pJ l.108 | In all four, in the same words: "Summat knocked under the stage, close behind me, the instant my lamp went out. Same as every night." |
| Builders' notes out of EX and PUB (D3) | EX; PUB; BB l.360 to 386 | Done (section D). |
| Nell's click through the board; Pryce's "trick is the landing" moved (D4) | BB l.141; fN l.18; tN l.136; pN l.27; tP l.252 to 253 | In all. |
| Audit sections struck (D5) | all six private files, §8 or §6 | Done. One stale "see audit" is left (fault m8). |

**The seconds from 9:45:33 to 9:46:20.** Re-walked in every file that gives a clock: BB timeline; fJ l.53 to 56; pJ l.31 to 39; fN l.38 to 47; pN l.39 to 48; fP l.52 to 56; fD l.40 to 41; fA l.37; pA l.35 to 37; EX l.40 and l.64; PUB l.38 to 41.
- They agree: touch :33; chord :34 to :40; tabs :42; roll-off and snatch :44; knock :45; off the handle :47; "Silas!" :48; bar back :49; Dacre :50; Joe out of the door and Pryce at the tap :55; Billy 9:46:00; Joe at the body :02; Agnes :14; Rudd's shout :20.
- **One exception:** pP l.62, "A minute or so later", for the shout after the washing (fault m2).

**Fixed lines.** Checked word for word wherever each is quoted: Dobson (H1, both parts); Rudd (H9); "Trap grease."; "Keep back, Mr. Pryce..."; the 4:20 quarrel; the Preston words; Kershaw's card; the manager's note; "If anyone asks who lands you, it's Joe."; Pryce's "After the tabs. Quiet, under the clapping. Not before; if the board sticks, she needs me."; Joe's fixed thump line; Fennick. **All agree.**

### The three things the touch-up left: rulings

1. **Dacre, before the break: "Anybody can float a girl, Inspector. It's bringing her down that's the art."** (tD l.173)
   - **Ruling: it stands, unchanged.**
   - Pryce's "the trick is the landing" was moved because it was the *killer* pointing at the landing, which is his own post. Dacre's points at the landing and at no person. Conan's "Then who saw her touch the couch?" points the same way at the same stage.
   - It echoes the Preston fixed line, and Pryce's own early slip opens with the same four words. That is fair play: it is a hint that the two men have talked, and it opens nothing, because Dacre opens only on Pryce's account (fD l.61).
   - The referee does not trip on it once Dacre's Secret text is worded as in E5. It admits neither an offer nor a price.

2. **Pryce: "I don't walk about in an act. Not till she's down."** (tP l.258)
   - **Ruling: change it** (fault m3). It is a self-dating slip in Pryce's own mouth, "she's down" being the touch. It contradicts his own staged lines:
     - tP l.46: "When the house clapped";
     - tP l.49: "I don't walk about the cellar in the middle of an act. Habit.";
     - retreat 3: "After the tabs".
   - A player could put it to him as dating his move to the touch, which would be a third road to the time besides Nell and Joe.
   - New words: **"I don't walk about in an act. Not till the house claps."**

3. **Joe's "hurried" (fJ l.55; BB l.235 "hurrying"), "a trot" (pJ l.38), "I didn't run till I were out the door" (tJ l.219).**
   - **Ruling: they agree. No change.**
   - All three put the haste *after* the door: down the wing and round the masking, about 40 ft in 7 seconds, which is a trot.
   - Inside the slot every file has him walking: along the slot, and the bolt, about 18 ft in 5 to 6 seconds.
   - "Didn't run till I were out the door" is the speech form of the same fact.

---

## B. The engine's referee and "answer truthfully"

**How the engine works.**
- `judgeInstructions` (prompts.ts l.1106) shows the referee the suspect's **Secret** and the truthPayload. It marks `secret_revealed` as soon as the suspect, in their own words, "admitted the substance of the secret".
- From then on, `unlockRules` (l.179 to 185) tells the suspect to answer "truthfully from the ground truth, including what they saw and when". For the killer that is "apart from the killing itself".
- The engine shows the Secret text in the player's notes.
- The playbook (l.163) wins where it is "more exact".

So:
- each **Secret** must be a sentence or two the builder can copy, which a holding line cannot be read as admitting;
- each truthPayload must carry what the opened answer gives unasked;
- Pryce's playbook must list every staged answer that survives the truth.

### E1. Nell: SERIOUS
- **Secret as stated** (BB l.139; fN l.27): "She is awake on the board, and Mr. Pryce lands her, standing in a trap, from a hole behind her shoulders that looks down along her to where she meets the couch."
- **What trips it.** "Awake" is half the stated substance, and her own board retreat admits it in those words:
  - tN l.94: "So you were awake?" "Awake, eyes shut. Shut the whole act. It's drill.";
  - tN l.93: "All right. I'm not entranced.";
  - fN l.23 and pN l.27 direct the same.
- **Effect.** The board is exhibit 5, so it can be put at minute one. A referee that marks it revealed shows her the whole truth. She then answers "who lands you?" truthfully: "Mr. Pryce lands me", the bump at the touch, the jolt, A1. That opens Nell on the board alone, without Joe's thump, and Agnes after her. The chain's second lock is gone.
- **Also near the line:** her holding line to Pryce's admission puts "he lands me" in her own mouth: "If Mr. Pryce says he lands me, that's his to say." (fN l.80; tN l.111; pN l.107; BB l.140). A deflection, but a weak referee may hear a confirmation.
- **Fix.**
  1. The Secret, in fN l.27 and BB l.139. Old: "She is awake on the board, and Mr. Pryce lands her, standing in a trap, from a hole behind her shoulders that looks down along her to where she meets the couch." New: **"Mr. Pryce, not Joe, lands her: he stands on steps in a stage trap behind the pillar and watches her down through a hole behind her shoulders, and every night she feels his trap shut through the couch the instant she touches. He swore her to say that Joe lands her."** (BB l.139 keeps its third-person form: "Pryce, not Joe, lands her: ...")
     - That she is awake becomes her board retreat, a near miss, which is what it already is in every file. It is safe to show the player.
  2. Her holding line to Pryce's admission, in fN l.80, tN l.111, pN l.107 and BB l.140. Old: "If Mr. Pryce says he lands me, that's his to say." New: **"What Mr. Pryce tells you is his to tell."** The rest of the line is kept: "What I felt on that board is mine, and I'll not hang a man on it."
- **"Mr. Pryce lands me" is inside her secret**, as she should be, under both the old and the new wording. Her truthPayload must carry every item of fN l.84 to 91: the bump "the instant she touches", "tonight the same, once", the jolt, and the fall at the chord.

### E2. Pryce: SERIOUS (what stands once his secret is out)
- **Secret as stated** (BB l.94; fP l.15): plain, and copyable as it stands: "In January, to pay betting debts, he pledged the partnership's apparatus for £600 by a bill of sale to Moss & Abel, Manchester, signing as sole owner. He is in default. At Preston last week he agreed to sell Leon Dacre the drawings of the Levitation for £300, to pay it." It is safe to show the player.
- **Do any retreats trip it?**
  - No retreat, holding line or slip admits any of it:
    - "Partnership business. Ours, not yours.";
    - "A man on business.";
    - "Money. Partnership money.";
    - "Dacre asks everybody.";
    - "Who says so?"
  - "It's the one secret in the act worth money" (retreat 3) and "the steps are the only secret worth money" (retreat 6) concern the steps, not the bill. The referee is shown the bill, so they do not trip it. Low risk; no change needed.
- **The real risk is the line after.** Once the bill is out, `unlockRules` tells him to answer "apart from the killing itself... truthfully... including what they saw and when". His ground truth includes several facts that are not "the killing itself" but that convict:
  - he shut the trap at the touch;
  - he was below at the chord;
  - he heard the groan.

  for-pryce l.120 and tP l.203 say only "every staged answer... still stands". The builder must give the director an explicit list, as playbook text, which wins over the general rule.
- **Fix.** Replace for-pryce l.120, and append to BB l.114 and tP l.203, with: **"After his secret is out these answers still stand, whatever he is asked, at whichever retreat he has reached and no further: he shut the sight-trap after the tabs, quiet, never at the touch; he pressed the push once, when she was down, and never again; what Coates and Dobson heard was the Bride's lid (before the steps: on the last bar; after: when he got down to her after the tabs); from the hole he watches the board, not the Professor, and saw no one at the lap; he heard nothing at bar 28 but the band; he was on the steps at the chord, saw the Professor fail to rise, put his hand through the lap to where he kneels, and found the cloth wet; the cuff was oil off the bar, then that wet hand; he waited for the clapping from habit; 'Trap grease'; then he went back up after, to see; he took no dagger; the rise was 'Quieter than most nights. Ask Joe.'; and Vane never spoke of the police. He never says when his hand first was wet, never admits the 7:22 thought, and never names bar 28 as anything to him."**

### E3. Joe: minor
- **Secret as stated** (BB l.123; fJ l.29 to 40) runs to a page and includes the manager's note.
- **The note is not hidden.** It is exhibit 6 and Rudd's statement (exhibit 9), and Joe confirms it before the break: "Rudd showed me it. I give it him back and told him it'd be seen to. And it were." (tJ l.43; pJ l.85; fJ l.85, "I saw to it"). If the builder's Secret includes the note, the referee can open Joe on that line, without the cord.
- **Slip.** "Sash cord takes the skin off" (tJ l.260) names the cord before the break. Nothing in any file gives Joe a raw palm, so the slip has no cue and admits the substance outright.
- **Fix.**
  - Secret (for the builder; BB l.123 may keep its narrative): **"At 8:25, against Mr. Pryce's standing order, Joe tied the winch's pawl lever up with sash cord so the rise would be silent. So all the way down nothing held her but his hand. On the last bar he stopped her with both hands, and after the pin he slipped the cord and let the pawl down."**
  - Strike tJ l.260.
- **The thump is not inside his secret, and need not be.** It is in his opened answer, so the truthPayload must carry the sentence verbatim ("Summat knocked under the stage, close behind me, the instant my lamp went out. Same as every night."), with what tells against him (hands free from the touch; hands on the shank). `unlockRules` makes the admission "carry every fact in this text", so it will come unasked, which is what D2 wants.

### E4. Agnes: minor (builder note only)
- **Secret** (fA l.22): "she is the lady in A1", a plant. That is plain.
- **Copyable form:** **"Agnes is the veiled 'lady from the audience' in stalls A1 who takes and examines the hoop every night, a plant; she was there tonight, not at the back of the stalls."**
- **Nothing before her break admits it.** "I'm out front", "I was out of my seat before the chord had died" and "I count it" are slips, not admissions.
- **The payload.** The quarrel, Kershaw and "false pretences" are not part of her secret, but her opened answer gives them unasked (tA l.133). So the truthPayload must carry the 4:20 words exactly, the card at 4:15, and the false-pretences line. Without them Pryce's lock has no key.

### E5. Dacre: minor
- **Secret as stated** (BB l.159; fD l.21 to 29) includes "all week he has stood in the OP wing studying the act". Before the break he concedes that much:
  - "One watches the other turns from the wing" (tD l.13, l.99);
  - "Same place as every night, beside Billy" (tD l.175).

  A referee given the long form may open him on Billy's line alone, which is a near miss by design.
- **Fix: Secret for the builder:** **"At Preston last week Dacre offered Gideon Pryce £300 for the drawings of the Levitation, and Pryce agreed: 'In a fortnight. Cash. Anybody can float a girl. Landing her true is what your three hundred buys.'"** The watching every night, bar 28, the stir and "never let go" go into the truthPayload. It is safe to show the player, and it is the key's own content.

---

## C. Joe's thump unasked; the push; one more try at the time

**Does the unasked thump open a way round the chain, or two locks on one answer? No.**
- Joe's opened answer opens only Joe.
- Nell still needs the board, and then the thump put to her as Joe's. The player has to carry it.
- The thump is no trigger for any Pryce retreat (BB l.107: Nell, the hole with H1, H4, H2). H4's gate (Joe open, and asked who puts out the lamp) is as before.
- The only change is that the round 3 stall, where the player had to re-ask about the last bar, is gone.

**One honest crack (m1).** With Joe open and Nell shut, a player can ask Joe: "Was that knock before the chord, or after the tabs?"
- Joe's ground truth and his files (fJ l.53 to 54; tJ l.210) put it at the lamp-out, before the chord and the tabs. The engine will have him say so truthfully once he is open.
- Pryce's single-witness answer attacks only "a few seconds" ("With his lamp or a few seconds after it"). Yet his own scripted time is "after the tabs", nine seconds or more after the lamp, with the whole chord between.
- So his own line does not reach his own story, and Joe alone dates the trap. Nell's line already has the right span ("On the last bar or ten seconds after").
- **Fix:** match it. Old: "With his lamp or a few seconds after it, in the dark under a band, he couldn't swear to that either." New: **"With his lamp or ten seconds after it, in the dark under a band and the clapping, he couldn't swear to that either."** Apply in:
  - for-pryce l.92;
  - backbone l.107 and the row 4 quote at l.532;
  - pryce.testimony l.153;
  - pryce.private l.121 (there in the third person, as it stands).

**Is there any other way to date the trap without Nell and Joe both open? No.**
- **The papers.** The papers alone still leave Joe ahead on paper and Pryce at about 30%, as accepted.
- **The worst case, every held fact at minute one:**
  - H2, H3 and H4 force retreats 3 to 6, and he holds at 6;
  - H10's 9:45:55 fits "after the tabs" plus 3 seconds down and the walk;
  - Joe passing the trap's place at :49 to :50 fits too;
  - exhibit 9's "one, none after" is answered by "the Bride's lid... after" with a quiet shut;
  - the Bride being found set is no help, since trying a catch does not unset it.
- **Fennick, Rudd's door, Agnes's A1 view, Dacre's view.** None of them sees or hears a trap.
- **The lamp.** It is pressed once, and "Out's out" now closes the round 3 lamp test.
- **Pryce's own slips.** Only "Not till she's down" dated him (m3).

**Second solution.** I tried again:
- an innocent watcher with an unknown striker;
- Joe striking one-handed, or after the touch;
- Nell;
- Agnes;
- Dacre;
- a man hidden in the slot before 9:37;
- anyone coming up the Bride trap.

Each still dies on one of these:
- bar 28 with a live handle;
- the one second from the touch to the chord;
- the fall away from the lap;
- the bolt, the screwed flat and Joe's round;
- the trap room's single watched door;
- "within two feet of him".

**There is none.**

---

## D. The player files and the testimonies

**`exhibits.md`** holds the briefing, exhibits 1 to 10 and H1 to H10, each as a question and a fact. Nothing else: no conditions, no "before that" answers, no notes.
- This is correct for a player file. But a builder working from `exhibits.md` alone would leave H2, H3 and H4 ungated.
- The gates are only in BB "For the builders" (l.370 to 377). This is not a fault, because the case stands ungated ("What the engine needs"). It does belong in the build hand-off: **take every held-fact condition from the backbone, not from `exhibits.md`.**

**`public.md`** holds only common knowledge, with one sentence told as fact that is not one (fault m9). l.22: "During the Levitation he is below, in the company's trap room, setting the Bride."
- Every model gets `public.md`, including Pryce's and Nell's directors, whose ground truth says otherwise.
- The sergeant's summary (l.51) carries the same claim properly, as a report.
- Fix: **"During the Levitation, the company understands, he is below, in the company's trap room, setting the Bride."**

**The testimonies hold speech and their structural headings, plus some short stage directions:**
- tJ l.160: "He goes quiet...";
- tN l.93: "She drops the trance, not the oath.";
- tA l.123: "She is silent a moment...";
- the "He no longer lies." lines;
- tP l.203: "Every answer about the killing stands as before".

These are older, harmless and unambiguous. I leave them, except tP l.203, which E2 makes a full list.

---

## E. Other faults (minor)

- **m2. pryce.private l.62.**
  - "**A minute or so later.**" (Rudd's shout after the washing) contradicts l.61 ("some twenty-odd seconds before Rudd shouted down"), H10 and every brief.
  - A director told "a minute" may have Pryce say so.
  - New: **"Some twenty-odd seconds later."**
- **m8. Stale cross-references.**
  - agnes.private l.32: "(and heard, or thought I did; see audit)". The audit section is struck. New: "(and heard, or thought I did)".
  - dacre.private l.106: "a sourced account ... from someone who has already told: in practice Pryce's own account of Preston, put to me as his, usually with Billy's line". This is looser than the brief's "only". New: **"Only Pryce's own account of Preston, put to me as his, with or without Billy's line."**

---

## F. Corrections to apply (file, line, old words, new words)

1. **for-nell.md l.27; backbone.md l.139** (Nell's Secret). Old: "She is awake on the board, and Mr. Pryce lands her, standing in a trap, from a hole behind her shoulders that looks down along her to where she meets the couch." New: "Mr. Pryce, not Joe, lands her: he stands on steps in a stage trap behind the pillar and watches her down through a hole behind her shoulders, and every night she feels his trap shut through the couch the instant she touches. He swore her to say that Joe lands her." (In BB, "Pryce, not Joe, lands her: ...".)
2. **for-nell.md l.80; nell.testimony.md l.111; nell.private.md l.107; backbone.md l.140.** Old: "If Mr. Pryce says he lands me, that's his to say." New: "What Mr. Pryce tells you is his to tell."
3. **for-pryce.md l.120** (replace the bullet); **backbone.md l.114** (append after "...still stands after the secret is out."); **pryce.testimony.md l.203** (replace the line): the standing list in E2, verbatim.
4. **for-pryce.md l.92; backbone.md l.107 and l.532; pryce.testimony.md l.153; pryce.private.md l.121.** Old: "With his lamp or a few seconds after it, in the dark under a band," New: "With his lamp or ten seconds after it, in the dark under a band and the clapping,".
5. **pryce.testimony.md l.258.** Old: "I don't walk about in an act. Not till she's down." New: "I don't walk about in an act. Not till the house claps."
6. **pryce.private.md l.62.** Old: "**A minute or so later.**" New: "**Some twenty-odd seconds later.**"
7. **joe.testimony.md l.260.** Delete the line ("If the detective remarks on a raw palm: 'Sash cord takes the skin off, if you're not careful.'").
8. **public.md l.22.** Old: "During the Levitation he is below, in the company's trap room, setting the Bride." New: "During the Levitation, the company understands, he is below, in the company's trap room, setting the Bride."
9. **agnes.private.md l.32.** Old: "(and heard, or thought I did; see audit)" New: "(and heard, or thought I did)".
10. **dacre.private.md l.106.** Old: "a sourced account of what I wanted with the act, from someone who has already told: in practice Pryce's own account of Preston, put to me as his, usually with Billy's line." New: "Only Pryce's own account of Preston, put to me as his, with or without Billy's line."
11. **backbone.md, "For the builders", after l.377**, add: "**Secrets and payloads for the engine.** The referee marks a secret as out when the suspect admits its substance, and the Secret text is shown in the player's notes. Copy these as each Secret: [the five wordings in round 4 adversary E1 to E5]. Each truthPayload carries the whole of the suspect's 'Once open, in that same answer' from their brief, verbatim where quoted: Joe's thump sentence; Nell's bump at the touch and the jolt; Agnes's 4:20 words, the card and 'false pretences'; Pryce's account of the money and Preston; Dacre's bar count, the stir and 'never let go'. Pryce's playbook carries the standing list (for-pryce, 'After his secret is out'). Take every held-fact condition from this section, not from `exhibits.md`."

## Rulings proposed
- **Backbone:** items 1, 2, 3, 4, 11.
- **Pryce:** items 3 to 6; Dacre's slip, Joe's haste and the push need no change.
- **Nell:** items 1, 2.
- **Joe:** item 7.
- **Public:** item 8.
- **Agnes and Dacre privates:** items 9, 10.
- **No change** to exhibits.md, Vane, Agnes's or Dacre's briefs and testimonies, or any gate, break condition, exhibit or held fact.

**Pass to the build** once items 1 to 11 are applied. None needs another round.
