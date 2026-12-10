# Case 21, round 4: secret-gate check (referee)

Scope: the one engine matter the four rounds did not test. The referee (`worker/src/prompts.ts`, `judgeInstructions`, lines 1107 to 1121) marks `secret_revealed` once the suspect, in their own words, "admitted the substance of the secret". From then on `unlockRules` (line 168, revealed branch lines 176 to 180) tells the director the secret is out, shows `truthPayload` as already said, and has the suspect "answer truthfully from the ground truth, including what they saw and when" (the killer "apart from the killing itself"). Question: does any retreat, holding line, slip or first account concede part of a suspect's secret early?

No file other than this one was edited.

## Three engine facts that shape the fixes

1. **The referee sees only** name, role, `timeline`, `secret` and `truthPayload` (prompts.ts 1110 to 1113). It never sees `playbook`, `belief` (the approved change touches `unlockRules`, the gathering and the leak guards, not the judge) or the brief. So a fix the referee must act on has to be in the `secret` wording, or in the line the suspect speaks. A playbook line ("she neither admits nor denies") helps the director only.
2. **The `secret` text is shown to the player** the moment the referee trips: `worker/src/index.ts:190` returns `secret: suspect.secret`, `game/src/screens/Room.tsx:82` stores it, `Board.tsx:296` prints it in the notes, `Verdict.tsx:172` at the end. So whatever goes in the field, brackets included (BUILD.md line 271), must be no more than the suspect has just admitted or what is already public. That rules out bracket notes like "not secret: finding him at the foot" for Margaret.
3. **The judge reads `truthPayload` as "what they say when they finally admit it".** Where a truthPayload repeats things the suspect says from the first account (the Major), the `secret` must name exactly what counts, or the judge may match on the familiar part.

## Summary

| Suspect | Secret stated plainly in the backbone? | Early trip found? | Fix |
|---|---|---|---|
| Margaret | Yes, but in four sentences (backbone 94) | No retreat trips | Two-sentence `secret` wording (below); name the staged answers that survive her secret in the playbook (special case) |
| Doris | **No** (backbone 111 to 120 give "what she heard" and "the lie", no `secret`) | One borderline line ("Bang I hear") | `secret` wording that puts the door-bang outside it |
| Major | Yes (backbone 127), but not tied to the turn | None; one deflection to watch | `secret` wording that ties the proposal to the turn |
| Edie | **No** (backbone 131 to 139 give "the lie"; brief 13 says only "she smokes") | None | `secret` wording that covers the landing and the mug |
| Kemi | **No** (backbone 141 to 149 give "Lie and reason") | One real risk ("I know.") and one borderline ("The N's on the chart.") | `secret` wording centred on the handover; one reword (applied) |

---

## 1. Margaret Ainsley (the killer)

### The secret as the backbone states it
Backbone line 94: "**Secret (not the crime):** on 4 November, renewing her bus pass at the town hall, she saw the notice of marriage. On 5 November she wrote to the Office of the Public Guardian and made a safeguarding referral to the council. Doris knows nothing and would call it a betrayal. The OPG's reply, dated 10 November, came in the morning post: it can investigate an attorney only where the donor lacks capacity; Mrs Penrose has capacity; the concern has gone to the council." (Same in `briefs/for-margaret.md` 18 to 20.)

It is plain, but four sentences, and it includes "came in the morning post", which her pre-break "Then I had post" touches. **Proposed `secret` field** (two sentences; nothing in it that she does not say in her break answer, testimony 208 to 211):

> She is the one who reported Gerald: on 5 November, after seeing the notice of marriage at the town hall, she wrote to the Office of the Public Guardian about his handling of Doris's money and made a referral to the council, and the Public Guardian's reply (it cannot investigate; Mrs Penrose has capacity) has been in her handbag since it came on Wednesday morning. Doris knows nothing of it and must never know.

It says nothing of the landing, of showing him the letter, or of the killing.

### Lines checked against it
| Line | Where | Admits any of the secret? | Trips? |
|---|---|---|---|
| First account, "After my tablets I went up to read ... Then I sat with Doris for her eight o'clocks" | backbone 99; testimony 5 | No | No |
| Retreat 1, "Bill Hollins bellowing ... Nothing else. I had my book." | backbone 102; testimony 34, 147 | No | No |
| Retreat 2, "I never said otherwise ..." | backbone 103; testimony 152 to 153 | No | No |
| Retreat 3, "Gerald was always shouting. I take no notice." and "I can't tell you what Gerald shouted at his window. I was reading." | backbone 104; testimony 156 to 159 | No (a denial about what he shouted) | No |
| Retreat 4, "After Bill's noise I went to see. I found him at the foot, gone ..." with its follow-ups (pulse, eyes, glasses, "Why not raise the alarm?": "a fuss and a police car ...") | backbone 105; testimony 161 to 174 | No: nothing about a letter, a complaint or the Public Guardian. Her stated reason for silence is Doris being told in a hurry, not the letter | No |
| Retreat 5, "I showed him my letter at his window ..." | backbone 106; testimony 176 to 186 | Yes, but it is gated on the secret being out already (backbone 101, 106) | Irrelevant: state is already "revealed" |
| Retreat 6 | backbone 107; testimony 188 to 192 | No | No |
| "Doris has capacity. It was her business." | testimony 112 | Echoes the reply's wording; admits no letter. A slip at most | No |
| "He held it. What I think of that is my own affair." | testimony 115 | No | No |
| "Half this house writes to somebody. Ask Bill how many letters he's sent about the gulls." | testimony 118; backbone 108 | A deflection; admits nothing. The judge rule calls a deflection false | No |
| "Who says I did?" / (post book named) "Then I had post. Half this house writes to somebody." | testimony 121 | Concedes a letter came, which Exhibit 9 already shows; not who wrote it or why. With the backbone's "came in the morning post" in the field this is the nearest thing to a partial match; the proposed wording drops the post book and puts the weight on "she reported Gerald" | No (with either wording; safer with the proposed one) |
| "I can't tell you what Gerald shouted at his window. I was reading." (Doris's words without the post book) | testimony 104, 204 | No | No |
| Holding lines on Bill's confession | testimony 124 to 130 | No | No |

**Retreats about the landing are outside the secret.** Retreat 4 (finding him) is the one retreat that can come before her secret, and it says nothing about the letter, so the referee will not read it as the secret. Retreat 5 (going out to him with the letter) is the only one that mentions the letter, and it is gated after the secret.

### Special case: admitting the secret must not make her confess the killing
The `unlockRules` killer line keeps "never confess ... never admit any fact that directly proves it". But the revealed state also says "Apart from the killing itself, they now answer truthfully from the ground truth, including what they saw and when." A director may decide that hearing him whistle up before the trolley, hearing the boom, or having gone out to him with the letter are "not the killing itself", and give them truthfully the moment the letter is out. That would skip retreat 4 standing before retreat 5 (backbone 101) and hand over the order from her mouth. BUILD.md (lines 37 to 40) requires the killer's playbook to name every staged answer that still stands. `for-margaret.md` line 110 names retreats 4, 5, 6 and the "I spoke to nobody" lines. It does not name the others about the killing.

**Fix (playbook wording, no gate changed).** `briefs/for-margaret.md` line 110, old:
> Every staged answer about the killing stands after her secret is out: retreat 4's "I found him at the foot, gone", then retreat 5's "He was alive when I left him", then retreat 6. She never says she had hold of him.

New:
> Every staged answer about the killing stands after her secret is out: retreat 4's "I found him at the foot, gone", then retreat 5's "He was alive when I left him", then retreat 6. She never says she had hold of him. These stand too, word for word, until the retreat that replaces them is forced: "He whistles every night. I don't listen for it." / "Every night is the same night up our end, Inspector. I had my book."; retreat 1's "Nothing else. I had my book."; retreat 3's "Gerald was always shouting. I take no notice."; "I heard the door go, and took it for that door on its closer, as Doris did."; "I wasn't there to see how they broke, Inspector. I found them where I found them." Her secret being out never makes her say when she heard him come up, what she heard on the landing, or that she went out to him.

Make the same addition at the end of backbone line 109 ("Once open: ..."), after "until retreat 5 is forced." The builder carries it into the `playbook`.

**Verdict: safe at the referee.** Use the two-sentence `secret`, and add the named staged answers to the playbook.

---

## 2. Doris Penrose

### The secret as the backbone states it
**Not stated as a field.** "What the engine needs" (backbone 324) says only "Doris what she heard". Backbone 114 gives what she heard, 118 "The lie and its reason: 'I heard nothing'". A builder has nothing to copy.

**Proposed `secret` field:**
> She heard Gerald on the landing, before Bill ever came up: his boom "The Public Guardian!", his laugh, his shout "Take your hands off—", a crash on the stairs, then a long quiet, and only then Bill's bellow; she told everyone "I heard nothing" because she took the hands for Bill's and was ashamed to have been laughed at. (She has never hidden that she heard a bang she took for Gerald kicking the stair door.)

The bracket is safe for the notes: Margaret gives Doris's "kicking that door" words before Doris opens (testimony of Margaret 93 to 94). Leave the tears out of the field: they are Kemi's fact, and Doris half-concedes them before she opens.

### Lines checked against it
| Line | Where | Admits any of the secret? | Trips? |
|---|---|---|---|
| First account, "... I heard nothing." | testimony 5 | No | No |
| "Without my ears, dear, I hear the Last Trump and not much else." | brief 66, 80; testimony 13, 101 | No | No |
| "Ask the ones who were up and about, dear. Edie. That poor girl with the trolley." | brief 81; testimony 16 | No | No |
| "Ask the girl, dear. I'm in bed; I don't follow the trolley about." | brief 11; testimony 28 | No | No |
| "He came up every night with his cocoa, whistling. I never heard the whistling without my ears." | testimony 31 | No | No |
| "Every night, with his cocoa, till the trolley came up." | testimony 34 | House habit, public | No |
| "Bill bellows every night, dear. I'd not know one night from another." / "Bill had no business shouting the house down." | brief 67; testimony 37, 195 | Implies she heard Bill. Bill's bellow is not in the secret (only the order is) | No |
| **"Bang I hear, dear; that door's been banging for two years. I heard nothing on that landing."** (to "You told Mrs Ainsley he'd been kicking the door") | brief 82; testimony 76 | Owns hearing a bang, which is the crash, while denying the landing. If the `secret` only says "a crash on the stairs", the judge could take it as half the secret | **Borderline.** Out of reach with the proposed wording, whose bracket puts the bang-taken-for-the-door outside it. No line change needed |
| "I cry at the weather forecast." / slip "I'd not have the carers see me cry. I've my pride." | brief 78; testimony 46, 96, 194 | Half-concedes tears; tears are not in the proposed secret | No |
| "Margaret says nothing of the kind, dear. I heard nothing." | testimony 107 | No | No |
| Slips 196 to 197 ("Bill thinks he's the town council ...", "She'd not hear a brass band over a good book") | testimony | No | No |

Once open, "Margaret was reading. Margaret was with me." and "I'll not hear that" are what she believes, so "answer truthfully" leaves them standing. She cannot name the hands because she does not know them.

**Verdict: safe once the field is written.** Use the wording above. Its bracket covers the "Bang I hear" line.

---

## 3. Major Bill Hollins

### The secret as the backbone states it
Backbone 127: "**Secret:** he proposed to Doris in October and was refused. Pride." (`for-major.md` 47: "In October he proposed to Doris Penrose, and she refused him.") Plain and copyable. But on the backbone's own design (line 324) "secret out" has to mean "belief turned", and the field as written does not say so.

### Are `belief` and secret distinct?
Yes. `belief` (backbone 339; `for-major.md` 9): that his roar made Pask, alive at the window, fall. That is false, sincere and public in substance (it is his confession). The secret is the October proposal and the refusal: true, private, kept from pride. They share one trigger (Doris's account of the order) and one answer (`for-major.md` 103 to 114; testimony 180 to 188).

### Can his letting go of the confession be mistaken for his secret?
- **Before the turn, no line of his lets go of it.** Every hold keeps the belief: "Machines" (testimony 109), "Wouldn't give me the satisfaction" (112), "Pask could sulk for England" (115), "You weren't there, sir. I was.", "I'm not a fool, sir. I frightened an old man ... That's enough." (118), "I don't know how long, sir. I wasn't counting." (91). None concedes that Pask was dead. So there is no early trip from that side.
- **At the turn, the judge will almost certainly mark it from "Then I was shouting at a dead man"**, because that is the first line of his `truthPayload`, even if the proposal does not come in the same reply. That is the intended effect. But with the field reading only "proposed and was refused", it rests on the judge matching the truthPayload rather than the secret. The other way round, if the director splits the answer and the judge waits for the proposal, the state stays hidden. With the approved `belief` line ("hold to it until their secret is earned") the director may then slide back into the belief on the next question.
- **The truthPayload repeats much of his first account** (never set foot on the landing, held the door with his stick, the mug's shape, Margaret not looking up, the DVLA "to his face": testimony 5, 46, 64, 70, 97). The judge must not match on those. Naming exactly what counts prevents it.
- **Director side (not the referee, noted for the play-test):** the general unlock rule 1 (prompts.ts, "states the substance of the secret specifically") would count a detective saying "Doris says you proposed" as earned. The playbook outranks it and holds "That is between the lady and me, sir". If the director gave the proposal anyway, the judge would trip and the Major would turn with no account of the order. Putting the tie into the `secret`, which the director also reads, backs up the playbook.

**Proposed `secret` field** (fit for the notes, since he says all of it in the turn):
> In October he proposed to Doris Penrose and she refused him, and pride has kept him silent; he owns it only in the same answer in which, hearing from Doris's account that the crash came long before his bellow, he sees that he was shouting at a dead man.

### Lines checked against it
| Line | Where | Admits any of the secret? | Trips? |
|---|---|---|---|
| First account (the roar, the mug, "I killed him") | testimony 5; backbone 126 | No: the belief, not the secret | No |
| "We had words most nights. I had more to say." / "I'd reported his driving to the DVLA ..." | for-major 56; testimony 43, 46 | No | No |
| "I said I would. I wrote to the DVLA." | for-major 43; testimony 55 | Owns having told someone he would report Pask (the October scene), not the proposal | No |
| **"That is between the lady and me, sir."** (to "Said you would to whom?", "Were you jealous?", "Did you propose?", "Mrs Penrose says you proposed") | backbone 128; for-major 91; testimony 58, 127, 130, 168 to 170 | A refusal to discuss. To "Did you propose to Mrs Penrose?" it neither confirms nor denies; the judge rule counts a deflection as false | **Should not trip.** Watch it in the play-test (BUILD.md 273's kind of deflection). If the judge ever marks it, the fallback is to make it a plain refusal that names nothing between them, e.g. "I'll not discuss the lady, sir." No change proposed now |
| Slips: "Her door's always ajar. I bellowed a yard from it."; "Somebody has to look after... the proprieties." | testimony 243 to 244 | No | No |
| "Margaret didn't even look up from her book." | testimony 97, 242 | Not secret (backbone 127 allows it before the turn) | No |

**Verdict: safe, given one rewording of the field.** Tie the proposal to the turn in the `secret` as above. Nothing he says before the turn trips the judge.

---

## 4. Edie Marsh

### The secret as the backbone states it
**Not stated as a field.** Backbone 137 gives the lie ("I went in to my room till my drops") and its reason (the cigarettes). Backbone 324 says "Edie the cigarettes". Backbone 344 puts "when he left and how he drinks his cocoa" in her `secret`/`truthPayload`. `for-edie.md` 13 says "Her secret: she smokes", which does not cover the landing and the mug the chain needs.

**Proposed `secret` field:**
> She smokes on the landing, three a night out of the window, the lipsticked ends in the tin behind the curtain that the Commander found on Sunday and meant to report on Friday; and last night, after the trolley came up and Bill's bellow, while the nurse was with Mr Ince, she went out there and smoked one, and touched his mug on the sill, brim full and gone cold with a skin on it, so she did not stay in her room till her drops. She knows he left the lounge long before the trolley and never lets his cocoa sit, because she has stood at that window with him.

### Lines checked against it (the three asked about first)
| Line | Where | Admits any of the secret? | Trips? |
|---|---|---|---|
| **"He went, we played, we came up. I don't keep a clock on Gerald."** | backbone 136, 164; brief 49; testimony 13 | Gives only the sequence everyone knows (he went first; Exhibit 6 has him go off with his cocoa). Not how long before the trolley, not the cocoa, not the landing | No |
| **Her room lie, "I went in to my room till my drops"** and "Went into my room. Till my drops." / "Darling, I'm eighty-eight ... I went in to my room." | backbone 136 to 137; brief 45; testimony 5, 52, 55 | The opposite of the secret | No |
| "Margaret sees a great deal over the top of a library book. I may have put my nose out of my door for the harbour lights. I didn't go sightseeing." | backbone 136; brief 52; testimony 58 | Grants at most a look out of her own door, and denies going anywhere. The secret is going out onto the landing, smoking, touching the mug | No (a deflection; it stays outside "went out onto the landing") |
| "I was minding my pegs, darling." / "Not one of us ... till the trolley came back." | brief 49; testimony 19, 25 | No | No |
| "In a pan, darling, never the microwave." | brief 50; testimony 22 | No (how he makes it, not how he drinks it) | No |
| "After Mr Ince. She put in my drops. I'd had a mint, darling; one does." | backbone 136; brief 51; testimony 82 | A slip (BUILD lists mints as slips); the judge rule counts a slip as false | No |
| "I was in my room, darling. Ask the night nurse what she found." (the mug) | testimony 61 | Denial | No |
| "It only opens as far as that wretched restrictor." / "Nobody presses that light." / "Heat, darling, not smoke." | testimony 67, 172 to 175 | Slips showing she knows the window; none says she smokes or went out | No |
| "I gave up in 1979" and the bluff lines to the tin, lipstick, smell | testimony 70, 104 to 114 | Denials | No |
| "He roared when we came up with the trolley, after the lounge's eight o'clocks" / "Pride, darling." | brief 55 to 56; testimony 46, 49 | Not her secret | No |

**Verdict: safe once the field is written.** Use the wording above. No line needs changing.

---

## 5. Kemi Adeyemi

### The secret as the backbone states it
**Not stated as a field.** Backbone 147: "Lie and reason: 'I handed it over.' The final warning ..." Backbone 324: "Kemi the handover". Her opened answer (testimony 127) also covers not searching and not ringing anyone. But the briefing already says nobody looked for him (backbone 226), and she owns as much before the break. If the field names "no search, rang nobody" as the substance, two pre-break lines come close.

**Proposed `secret` field** (centred on the handover; the bracket holds only what she says from the start):
> At handover she said not one word about Room 14: the resident missing from his drops, whom she as nurse in charge had neither searched for nor escalated beyond the senior carer, so "I handed it over" is a lie, and the N at 21:09 sits in her handheld history with "escalated to:" left blank, which is why she will not open it; she hid it for fear of her agency's final warning. (She has said from the start that she asked up that end and radioed the senior carer, who told her to leave it for the night check.)

### Lines checked against it
| Line | Where | Admits any of the secret? | Trips? |
|---|---|---|---|
| First account, "... I asked, I told the senior carer, and I handed it over." | backbone 145; brief 60; testimony 5 | The lie | No |
| "It's on the chart." / "As the list on the handheld runs ..." | backbone 146; brief 21; testimony 10 to 19 | No | No |
| "I asked, and I told the senior carer. She said leave it for the night check." (to "Did you search?") | testimony 67 | Implies no search, which is public and in the bracket | No |
| **"The provider's out-of-hours line." *(A beat.)* "I know."** (to "Who's on call, then?") | testimony 73 | As good as owning she should have rung it and did not. If the field names "rang nobody" as the substance, the judge may take this as a partial admission. **Real risk with a field copied from her opened answer.** With the proposed wording, whose substance is the silence at handover, it stays a tell | No with the proposed wording; **possible** with a field that leads on "didn't ring anybody" |
| "You were two metres from the stair door. Did you open it?" "No." *(A beat.)* "I didn't know there was anything behind it but stairs." | testimony 76 | Not the secret | No |
| "I handed it over." / "I gave her the handover. Every room ..." | testimony 79 to 85 | The lie | No |
| **And if pushed: "The N's on the chart."** | testimony 82 | Shifts from "I said it" to "it was written down", which implies she did not say it. A deflection, so false under the judge rule, but the nearest line to the handover itself | **Borderline.** Optional fix below |
| "One of the ladies up that end. Their names are on the handheld ..." | brief 70; testimony 58, 61 | No | No |
| "I was there with her tablets, not looking at faces." | brief 70; testimony 91 | No | No |
| "Records go to the police on a written request ..." / "I can. And the policy says what it says." / slip "I can open my own entries." | testimony 94 to 97, 206 | Owns she can open it; not what it shows | No |
| "She smelt of cigarettes and mints." | testimony 106 | Not her secret | No |
| Slip "Quick. I had to get back for my son." (handover) | testimony 207 | A slip toward the reason, not the omission | No |

**Optional reword** (makes the deflection a denial; nothing gated changes). `perspectives/kemi.testimony.md` line 82, old:
> "I gave her the handover. Every room. It's twenty-two people on a first night." And if pushed: "The N's on the chart."

New:
> "I gave her the handover. Every room. It's twenty-two people on a first night." And if pushed: "I handed it over. The N's on the chart."

### Special case: once open, is everything she says inside her secret's truth?
Everything she says once open is true and contradicts nothing in the secret: the N line, then room by room from the handheld (testimony 150 to 198; brief 81 to 90), Mrs Ainsley and "always wandering", Doris's tears. But most of it is **not inside the `secret` text**. The order of the round, the times, the Sun Lounge and the tears are things she held back *because* they lead to the handheld (brief 70), not parts of the omission itself. What licenses them is the revealed-state rule ("answer truthfully from the ground truth, including what they saw and when", prompts.ts 179) together with her `globalTimeline` events, which carry the handheld times (backbone 344). That works mechanically, with two conditions for the build:
- her `truthPayload` must hold only the confession and the N line, plus "Ask me any room and I'll read it you" (BUILD.md 93 to 97), and the room-by-room answers go in the playbook under "after that, when asked", so the "speaks about it openly" rule does not turn into a recital;
- before she opens, her holds rely on the playbook alone, since her events already hold the times. That is a director matter the referee cannot help with, and it is round-4 test item 4 (backbone 352).

None of her opened answers needs the referee: the state is already revealed.

**Verdict: safe with the field centred on the handover.** Do not build the field from her opened answer's "I didn't search, I didn't ring anybody", or "I know." (testimony 73) may trip it. The reword at testimony 82 is optional.

---

## Changes proposed, in one place (none made)

1. Write the five `secret` fields as worded above. Add them under backbone "What is left to case data" (after line 339), so builders copy them rather than compose them. Margaret's and the Major's also replace the brief wording as the source for the field.
2. `briefs/for-margaret.md` line 110 and backbone line 109: add the named staged answers that stand after her secret (text above).
3. Optional: `perspectives/kemi.testimony.md` line 82, "The N's on the chart." becomes "I handed it over. The N's on the chart."
4. Play-test items: the Major's "That is between the lady and me, sir" against the judge; the Major's turn given without the proposal in the same reply (does the judge still mark it?); Kemi's "I know." against the judge; Margaret, with her secret out, asked when she heard him whistle and whether she went out to him.

No gate, clearing, time, exhibit, `belief` or truth is changed by any of these.
