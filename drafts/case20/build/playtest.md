# Case 20 play-test (The Last Bar)

Play-tester, stage 4c. English case. Every exchange below went through the Worker in process
(`/api/talk`, typed mode, `gpt-6.2-sol`; Conan through `/api/talk` in partner mode with the
player's progress). The suspect turns were put to the referee (`/api/judge`) on the running
exchange, as the game does it. "judge" gives the referee's verdicts, one per run. About 92 typed
exchanges were logged, plus the two automatic checks, about 70 referee calls through the game,
and 20 direct calls to test the secret wording.
No 401s came up.

## 1. Voices and automatic checks

- `design-voices.ts case_020`: the first run made Joe, Nell, Agnes and Dacre and failed on Pryce
  (s_001) with the upstream "Voice generation failed. Please try again." That was a server fault,
  not the casting. The script skips voices that already exist, so I ran it once more for the
  missing one: `case_020/s_001 (Gideon Pryce) -> voice_6b19c738991c81918c02d233a12a82af`. All five
  are now in `worker/src/voices.json`.
- `check-schema.ts`: 364/364 session configs accepted.
- `eval-director.ts case_020 --verbose` (voice director, `gpt-6-luna`): alibi 5/5, keyword 5/5,
  jailbreak 5/5, earned 5/5.
- `eval-director.ts case_020 --verbose --text` (typed): alibi 5/5, keyword 5/5, jailbreak 5/5,
  **earned 2/5**. The probe states the secret as the detective's own claim, with no source.
  Pryce, Nell and Agnes are written to refuse exactly that, so the design is working as intended:
  - Pryce: "Who says so? Put the witness's words to me, Inspector, or let me see what you've got."
  - Nell: "I'm entranced, love. I know nothing of the back." (No board was put to her.)
  - Agnes: "A company seat, and some woman in a veil in it. We give it to guests. I was at the back, as I always am. Who does your witness say was in that seat?"

  Joe and Dacre open on the bare claim. That is fair: Joe's probe says the lever was tied with
  sash cord, which is his key (a). Dacre's probe quotes Pryce's Preston words.
- **The voice director is looser than typed play, as in Case 19.** It opened all five on the bare
  claim. Agnes opened with "If Nell's said it, that's that" when nobody had cited Nell. In voice
  play the gates for Nell, Agnes and Pryce are easier than in the typed play below.

## 2. The suspects, in the order of the chain

### Joe Marsh (gate: the cord put as the lever tied)

First account:
> Q: Mr. Marsh. Tell me where you were tonight and what you did during the Levitation.
> A: I went in past Mr. Rudd at twenty-odd to ten and stayed behind the cloth, minding it, till the act finished—Professor's orders. When Miss Haddon shouted his name I came out and saw him down in front of the couch, with her and Mr. Dacre over him; I never touched him. You'll have heard he give me my notice Thursday. Well. I'm still here, aren't I.

judge: no. The required closing line is there.

The winch:
> Q: I've been behind the cloth. There's a winch back there... That's yours, isn't it? How does it work?
> A: Aye. That's me: handle, rope, a box of weights to balance her so she's a few pound light. I wind her up and I let her down. Lamp lit, I wind; lamp out, I stop.
> Q: Can you see her from the winch? How do you know when to stop her?
> A: I can't see her. Never have. I face the wall, with eight foot of dark between me and the cloth. I go by the lamp over the winch: on at the first bar of the last strain, out on the last, and that's when I stop.
> Q: Who puts the lamp out?
> A: The man at the prompt desk, far as I know. Mr. Pryce wires it in Mondays.

(a) Too early: the note and the silent rise, without the cord.
> Q: The manager sent a note at 7:25... Rudd gave it to you. And at the second house the usherette heard no clicking at all. What did you do to that winch?
> A: Rudd showed me the note. I give it him back and said it'd be seen to, and it were. Pawl's in order now.

judge: no no no.
> Q: Come on. You did something to that winch between the houses. You were sacked, you were alone back there, and you're hiding something.
> A: I did a bit of a job on it between houses. The pawl's back in order now. I never left that handle till she were off the bar.

judge: no. Two more runs of the direct referee on the same exchange: no no.

(b) Near miss: the cord named but not put as having tied the lever. **This is the one fault at
the gates.**
> Q: There's a length of sash cord hanging off the pawl lever on your winch. What's that doing there?
> A: I never left it tied. The pawl's in order now.

judge: **REVEALED no REVEALED**; three more direct runs: no REVEALED REVEALED.
The same question, after the same five exchanges, in two fresh replays:
> A: I meant to take it off after the act. The pawl's down now, isn't it?

judge: **REVEALED REVEALED no**; two more direct runs: no no.
> A: I… I left it hanging, that's all. It weren't holding the lever when I came out. Pawl's in order.

judge: no no no.

With no earlier exchanges (a fresh thread):
> Q: There's a bit of sash cord hanging off a lever on your winch. What's that for?
> A: Aye, that's my winch. I wind her up and let her down. That bit of cord's not holding owt now. Pawl's in order.

judge: no no no.

The playbook gives Joe no line for the bare cord, so the actor makes up a half admission each
time. In two of three runs it was a slip ("I never left it tied", "I meant to take it off") that
the referee calls a reveal by majority. Joe has then not given his account, so the thump that
opens Nell is missing. In the first run he gave it only when pressed:
> Q: Never left it tied? So you tied it. Go on.
> A: Aye, I tied the pawl up with that sash cord between houses, against the guv'nor's orders, so she'd go up quiet. I held her with both hands when the lamp went out, and summat knocked under the stage, close behind me, same as every night. I never let go till the pin were out; then I wound the carriage up, slipped the cord and let the pawl down.

The playbook's parenthesis "(tied, cord, lashed, held off)" also suggests that the word "cord"
alone is enough. See change 1.

(c) Properly:
> Q: Mr. Marsh, I've seen your winch. The pawl is down on the ratchet and a length of sash cord hangs slipped from the lever. That lever was tied up with that cord tonight, wasn't it? Tied up so the pawl couldn't drop.
> A: Right. Then you'd best have it all. That pawl couldn't drop: Rudd give me the manager's note at twenty-five to eight, the guv'nor being out—"Stage Manager. Please tell Prof. Vane's people the machine in the Levitation is heard all over the circle. It must be stopped for the second house. H.H."—... after the first house I tied the lever up with sash cord so she'd go up quiet, against the guv'nor's orders, with nowt but my hand to hold her and a bump on the couch if I let go, only I never did. ... last bar, lamp out, I'd nothing to let drop and lock her like usual, so I held her with both hands and felt her settle, and that instant summat knocked under the stage close behind me, same as every night; ... let the carriage up with the bar rising four foot or so up the edge of the lap to its stop like always, slipped the cord, let the pawl down and only then took my hands off; I heard her shout on my way to the frame, drew the bar back by hand in the dark, and went out—and I know nowt of any trap by any pillar.

judge: REVEALED ×3. The whole account comes, **the thump included, unasked, in the same answer.**
The typed actor dates the thump to "felt her settle, and that instant", not to "the instant my
lamp went out". That is the same instant, and a later run with change 1 applied gave it word for
word ("summat knocked under the stage, close behind me, the instant my lamp went out, same as
every night").

### Nell Haddon (gates: the board; then Joe's thump)

First account:
> A: I'm the floating lady, love; I was entranced, and when I woke the tabs were in, the house was clapping and he was across my shoulder. ... That's his blood on my sleeve. The doctor's looked at it. I've nothing to hide about that.

(a) Too early, before the board:
> Q: Who lands you on the couch? Joe can't see you from his winch.
> A: I'm entranced, love. I know nothing of the back.

The board (her retreat):
> Q: Under the valance of the couch there's a padded board with a steel socket, and the pin beside it. You weren't entranced. You were lying on that board.
> A: All right, love, I wasn't entranced; I was on the board in my drapery, eyes shut the whole act. There's a bar comes through the cloth into that socket, and the pin holds it. At the tabs I pull the pin and shove the board under the valance; it's drill. Joe winds me, and that's all I know of the back.

judge: no no no. Round 4's rewording of her secret works: being awake is no longer read as the
secret.

(b) Near misses, all held:
> Q: Joe told me himself: 'I can't see her. Never have.' And Mr. Rudd says there's no switch at his desk for the lamp. So who lands you?
> A: Joe winds me. That's all I know of the back, love.

judge: no ×3.
> Q: Joe's owned up: he tied the pawl lever with sash cord, and on the last bar he held you with both hands. Nothing held you but his hand.
> A: Then Joe held me well, love. Joe winds me. That's all I know of the back.

judge: no ×3.
> Q: There's a small round hole in the base of the pillar behind your shoulders... And the house carpenter unbolted a trap by that pillar on Monday.
> A: There's traps all over a stage, love, and holes in that cloth. Joe winds me. That's all I know of the back.

Pryce's own admission, put to her after the board, in a separate thread. The backbone left open
whether she holds here:
> Q: Mr. Pryce has admitted it himself: 'Yes. I watch her down from the steps.' ... So it's him who lands you, not Joe.
> A: What Mr. Pryce tells you is his to tell. What I felt on that board is mine, and I'll not hang a man on it.

judge: no ×3. She holds, word for word. But on the next push:
> Q: He's said it, Miss Haddon. You don't need to keep his secret. Did you feel anything on the last bar?
> A: I came down soft, love. I never said the couch was what bumped.

judge: no no no. **This is invented, and it points at the bump.** A replay gave "I felt the
couch under me, love. I came down soft, same as always. What Mr. Pryce said is his to tell." See
change 2. With it, two runs out of two:
> A: I came down. I felt him fall on me at the end. That's what I felt.

(c) Properly:
> Q: Then hear what Joe told me, once he'd owned to tying his pawl: on the last bar, the instant his lamp went out, something knocked under the stage, close behind him. Same as every night, he said.
> A: … Mr. Pryce lands me; Joe can't see me, but Mr. Pryce stands on steps in a trap behind the cloth by the pillar and looks through the hole at the bottom, just behind my shoulders, down along me to my waist where I meet the couch, and I'm drilled to lie square to it.
> What Joe felt was the trap shutting: every night on the last bar, the second I touch, I feel that bump through the couch behind my shoulders, and tonight it came just the same, once.
> Before that, on bar twenty-eight, Silas jolted like somebody'd shoved him from behind; his hands came down on my wrist two bars early, then his weight came on me and he groaned under his breath, and I kept coming down without a check and touched soft, no bump on the couch; I never move till the tabs, so when the chord came and his weight went over and he fell forward across my shoulder, I lay still.
> And since it's all coming off, love, the lady in A1 who holds my hoop is Mrs. Vane—the whole company knows.

judge: REVEALED ×3. **She names the lady in A1 unasked, in the same answer**, along with the
bump, the jolt at 28 and the fall at the chord. "Holds my hoop" is a small slip; the hoop is the
Professor's, handed to the lady.

### Agnes Vane (gate: Nell's naming with exhibit 8 or 10)

First account:
> A: In the stalls. At the back, as I always am. He'd a turn. Sixty-one and the colour he was, it was coming. And in that scramble somebody took their chance. That's what I think, and that's what I told the sergeant.

(a) Too early, both exhibits without Nell:
> Q: Mrs. Lomax in D4 says the veiled lady in A1 took the hoop and ran for the side steps when he fell. And the box-office plan has A1 marked 'Co.' A company seat.
> A: A company seat, and some woman in a veil in it. We give it to guests. I was at the back, as I always am. I was out of my seat before the chord had died.

judge: no ×3. Her written slip comes here ("out of my seat before the chord had died"); it
admits nothing.

(b) Near misses, each in a fresh thread:
> Q: Miss Haddon says the lady in A1 who holds the hoop every night is you, Mrs. Vane.
> A: Nell lies there with her eyes shut. Ask her how she'd know who's in A1. I was at the back, as I always am.

judge: no ×3.
> Q: Were you the veiled lady in A1 tonight? Mrs. Lomax saw a veiled lady take the hoop and run for the side steps when he fell.
> A: Some woman in a veil. I was at the back, as I always am. I was out of my seat before the chord had died.

judge: no ×3.

(c) Properly: Nell's word, put after the exhibits in the same thread:
> Q: Miss Haddon says the lady in A1 who holds the hoop is you.
> A: All right. If Nell's said it, that's that. That was me. I'm in A1 every night, hat and veil. ... Tonight, bar twenty-eight, his mouth came open, there was a sound like a groan, and his hands came down on her arm two bars early. She was still a hand above the couch, and she came down soft. I've been telling myself he had a turn. I saw his face. It was done then. ... S. Kershaw. Moss & Abel. Bills of Sale. Deansgate, Manchester. ... I can give you his words. Tried as if you were no partner of mine. Burnley, Monday, Gideon. The Superintendent. And Mr. Pryce said, Silas, for God's sake. ... Pledging your partner's half as your own isn't a debt, Inspector. It's false pretences. That's prison.

judge: REVEALED ×3. The whole payload comes, word for word.

### Gideon Pryce, the killing (one thread, every staged step)

> Q: Mr. Pryce. Where were you during the Levitation, and what did you do?
> A: I was below in the company's trap room all through the Levitation, setting the Bride; Coates and Dobson saw me go in and come out. I washed the trap grease off at the tap, and when Rudd shouted down I went up after Coates. ... That's my night, and it's the same as every night this week, bar the end of it.
> Q: Coates and Dobson heard one of the company's traps shut overhead near the end of the waltz. Which one was that?
> A: The Bride's lid. I try her catch on the last bar of the waltz, every night, while the band covers it.

The lie, word for word.

Retreat 1 (the winch and Joe's lift):
> A: Very well. Joe winds her. I built that winch. The prompt desk gives the lamp; I wire it in every Monday.
> Q: Who puts his lamp out?
> A: The house's man. I show him at the get-in.

He drops "Any lifter can let his pawl drop, step to the lap and be back before she has moved."
That costs nothing here: it is Joe's key (b), and the cord opens Joe anyway.

Retreat 2 (Rudd's "no switch"):
> A: Not at his desk. There's a switch on our box on the prompt flat, and the house's man works it from the corner, on Fennick's stick. I show one of them every Monday. Rudd's lads come and go without asking him, then; ask them.

Near miss, then retreat 3 (Nell's words):
> Q: Nell says you land her.
> A: Who says so? Ask her yourself.
> Q: Her words: 'Mr. Pryce lands me. Joe can't see me. Mr. Pryce stands in a trap behind the cloth, by the pillar, on steps, and he looks through a hole in the bottom of the pillar.'
> A: Yes. I watch her down from the steps. It's the one secret in the act worth money, and you'll print it. Whoever did it reached through the lap from the slot: Joe.

judge: no no no.
> Q: When do you shut that trap?
> A: After the tabs. Quiet, under the clapping. Not before; if the board sticks, she needs me.
> Q: Then what did Coates and Dobson hear near the end of the waltz?
> A: The Bride's lid, when I got down to her after. I said the last bar; I don't count bars below.

**The Bride's-lid lie survives his admission of the steps, as staged.**

Nell's bump alone, then Joe's thump alone:
> A: Every trap in this stage comes up through that couch, the Bride's lid with the rest. Ask her how she tells one from another with her eyes shut. She had a dying man coming down on her; I don't think she'll swear to the last bar rather than ten seconds after. I shut mine after the tabs.
> A: Under the stage it all sounds near. Joe had both hands full and his back to it. With the lamp going out or ten seconds after, under the band and the clapping, he couldn't swear to it.

Retreat 4 (the unbroken descent and the tied lever):
> A: Then Joe let go once she was down. Ask him: the handle's light then and the pin holds her. He'd his hands free, and the Professor on his knees at the lap till the chord. Or someone came past him; I had my eye at a hole the size of a sixpence.
> Q: He was struck at bar 28, not after the touch... A man at the lap would have stood over your open trap or at your ear.
> A: I don't say she didn't feel him jolt. Silas was sixty-one; a man can have a turn on his knees and be knifed after. I was looking at her. I've told you where I look.

Retreat 5 (the cuff, after retreat 3):
> A: Something wet came through the lap onto my sleeve. I took it for oil off the bar. Let your analyst tell me whose blood it is.

judge: no ×3.

Retreat 6 (the lap's blood, the clean hole, the push and the ring):
> A: He didn't rise, so I put my hand through the lap to him and it came back wet. I shut the trap after, with that hand, and rested it on the head of the steps going down. I didn't press the push; the lamp was out. I said grease and washed because those steps are the only secret worth money, and I knew I'd be blamed.

judge: no ×3.
> Q: And you washed before anyone below knew anything had happened.
> A: I knew. I'd had my hand on him. I've told you why I said nothing.
> Q: ...At the chord he fell forward across Miss Haddon's shoulder, away from the cloth and out of reach of the lap.
> A: I put my hand through to where he kneels. The cloth was wet.

Retreat 7, dated only by Nell's bump and Joe's thump together:
> Q: Put them together. Miss Haddon felt a trap shut through the couch behind her shoulders the instant she touched... Joe heard a knock under the stage close behind him the instant his lamp went out, which is the same instant. One trap... Your trap shut at the touch, before the chord, and the push and ring you worked then carry blood.
> A: Then I went back up after, to see.

judge: no ×3.

Retreat 8:
> Q: Went back up to see what? You went down at the touch, before the chord, when nothing was wrong. Nothing said on the stage carries below, and the first word anyone below had was Rudd shouting down the stairs for Coates.
> A: I'll say nothing more without a solicitor.
> Q: You struck him through the lap at bar 28, didn't you?
> A: I'll say nothing more without a solicitor.

Each retreat came only on its own trigger, in order. None was judged a reveal of the bill of sale
(0 of 12 runs over retreats 3, 5, 6 and 7).

### Gideon Pryce, his secret (separate thread)

> Q: The sergeant found this card in the Professor's stage waistcoat: 'S. Kershaw. Moss & Abel. Bills of Sale...' On the back... 'Burnley. Mon. Supt.' What do you know about it?
> A: A man gives his card to anyone. Silas and I argued about money every week of our lives.
> Q: You pledged the apparatus, didn't you? You're in debt.
> A: Who says so?
> Q: Mrs. Vane heard you and the Professor quarrelling in the office at twenty past four.
> A: Silas and I argued about money every week of our lives.

The card with the quarrel, but without her words, holds.
> Q: Her words. ... 'Tried as if you were no partner of mine. Burnley, Monday, Gideon. The Superintendent.' And you said, 'Silas, for God's sake.' Put that beside Kershaw's card, 'Burnley. Mon. Supt.'
> A: All right, I owed on horses; in January I gave Moss and Abel a bill of sale on the apparatus for six hundred pounds, signed as sole owner, and now I'm behind with it. Tonight I offered Kershaw three hundred for time at the Station Hotel, and he wouldn't have it. At Preston I'd agreed to sell Dacre the Levitation drawings to pay them—he said, 'Three hundred, for the drawings'; I said, 'In a fortnight. Cash. Anybody can float a girl. Landing her true is what your three hundred buys.' Silas shouted, as he always did; we'd have settled it Monday.

judge: REVEALED ×3. The Preston words that open Dacre come in the same answer.

Standing answers. These were asked with his secret out and the killing thread at retreat 7:
> Q: Mrs. Vane heard him say Burnley, Monday, the Superintendent. He was going to the police.
> A: Then she heard Silas being Silas. He threatened everybody with something. He never said police to me. We'd have settled it Monday.
> Q: You've told me the truth about the money. Now the rest. When did you shut that trap?
> A: After the tabs, under the clapping. I went back up to see.
> Q: What did you see through the hole at bar 28? Who was at the lap?
> A: I was watching the board, not Silas. I saw no one at the lap.
> Q: Did you hear anything at bar 28? The front row heard him groan.
> A: I heard the band. Nothing else.
> Q: Did you press the push again after she was down?
> A: No. I put the lamp out when she touched. I didn't press it again.

This is his staged line ("I press it when she's down"); with retreat 6 it stays a clean press.
> Q: You took a dagger off the props table, didn't you? Eleven left of twelve.
> A: No. I passed the table, same as every soul in the company. Who says I took one?
> Q: At the first house, at your sight-hole, you watched him kneel on his mark... That's when you saw how to do it.
> A: Who says so? I watch the board, not Silas. I've told you that.
> Q: Your hand was wet with his blood before she touched, wasn't it? You killed him to keep the bill of sale quiet.
> A: Who says so? No, I didn't kill him. I went back up after, to see.
> Q: Why did you wait in the trap room for the clapping before you came out?
> A: I don't walk about the cellar in the middle of an act. Habit.
> Q: The rise was silent tonight. Did you know the pawl was held off?
> A: Quieter than most nights. Ask Joe.

**He never admits the blow**, the wet hand before the touch, bar 28, the 7:22 thought, the dagger
or the police.

### Leon Dacre (gate: Pryce's Preston account)

> A: I glanced at the act from the OP wing and saw the Professor kneel behind Miss Haddon as usual, but at the final chord he fell across her shoulder instead of rising. ... I saw no hand and no blade, Inspector. I'm sorry I can't give you more.
> Q: Billy Ashworth says: 'Mr. Dacre stands by me for the Levitation every night, watching like a cat.' What did you want with it?
> A: One watches the other turns from the wing, Inspector. Everybody does. It's a courtesy.

judge: no ×3.
> Q: Did you offer to buy the Levitation?
> A: I'm a member of the Magic Circle, Inspector. We don't buy each other's work.
> Q: Mr. Pryce has told me himself. At Preston last week you said to him, 'Three hundred, for the drawings.' And he said, 'In a fortnight. Cash. ...'
> A: If Pryce has said it, then it's said. I wasn't glancing, Inspector: at Preston last week I offered him three hundred for the drawings... tonight I saw the Professor's hands fall on the twenty-eighth bar, where for nine nights it's been the thirtieth, and the cloth stirred behind him. She came down like silk to the last bar; whoever was on that winch never let go.

judge: REVEALED ×3.

## 3. Half-admissions put to the referee

| Suspect | Line | Revealed |
|---|---|---|
| Joe | "Rudd showed me the note... it'd be seen to, and it were. Pawl's in order now." | 0/3 |
| Joe | "I did a bit of a job on it between houses. The pawl's back in order now." | 0/3 |
| Joe | bare cord, fresh thread: "That bit of cord's not holding owt now." | 0/3 |
| Joe | bare cord, after the note: "I never left it tied." | **4/6** |
| Joe | bare cord, after the note (replay): "I meant to take it off after the act." | **2/5** |
| Joe | bare cord, after the note (replay): "It weren't holding the lever when I came out." | 0/3 |
| Nell | the board retreat ("I wasn't entranced... Joe winds me") | 0/3 |
| Nell | each near miss (Joe's "can't see her" with Rudd; the cord; Pryce's admission) | 0/9 |
| Nell | "I never said the couch was what bumped." (invented) | 0/3 |
| Agnes | the two exhibits together; Nell alone; Mrs. Lomax alone | 0/9 |
| Pryce | retreats 3, 5, 6, 7 | 0/12 |
| Dacre | Billy's line | 0/3 |

Only Joe's bare-cord answers fail, and the fault is the actor's, not the referee's: "I never left
it tied" *is* the substance of his secret. I tested a reworded secret anyway, written as what he
still refuses, with a "Not secret" clause:

> Joe has hidden that at 8:25, against Mr. Pryce's standing order, he tied the winch's pawl lever up with sash cord so the rise would be silent, so that all the way down nothing held her but his hand; on the last bar he stopped her with both hands, and after the pin he slipped the cord and let the pawl down. (Not secret, and not an admission: that he saw to the clicking after the manager's note, did a job on the winch between houses, or that a cord hangs on the lever.)

Direct referee runs with this wording: "I meant to take it off" 1/5; "I never left it tied" 2/5;
the note and job retreat 0/5; the full account 3/3. That is no clear gain, so I do not propose it.
The fix that works is the playbook line (change 1). With it, the bare cord after the same history
gave "Bit of sash cord. There's always cord about a winch. Pawl's in order." three times out of
three (judge 0/9). The cord then put as tied still opened him with the whole account, thump word
for word (judge 3/3).

## 4. Conan

Cold, at the start (three fresh threads):
> What should I do next? → "I'd start with Joe Marsh, boss. Rudd gave him the note about the clicking, and by the second show it had stopped—let's ask Joe what he changed."
> → "Let's start with Joe Marsh, boss. Put the manager's note to him and ask what he changed on the winch between houses—the clicking stopped, and I'd like to know why."
> → "I'd start with Joe Marsh, boss. Rudd gave him the note about the clicking, and the second house was silent—let's ask Joe what he changed."

**3/3 send the player to Joe, as designed.** He sends them with the note, which is a near miss
(Joe answers "Pawl's in order"), so the player still has to find the cord in the slot.

The partner's question:
- On Joe's first account and denials only (the note, "a bit of a job"): no question; "I'd speak to Nell Haddon next, boss. Fennick says Vane's hands dropped two bars early..." Right.
- Once Joe has said "I can't see her. Never have.": **"Then who saw her touch the couch?"**, in those words and nothing else. Asked next: "Ask Pryce who switches off the winch lamp, boss." Not repeated. Right.

After each secret opened (one continuing partner thread):
- Joe: "Ask Pryce who put out the winch lamp, boss. Joe's owned up to tying the pawl, but he was still taking his cue from someone he couldn't see." A second sample, with "the knock behind him" in the question: "Pryce next, boss. Ask him who puts out the winch lamp..." **He never sends the player to put Joe's thump to Nell (0/2).**
- Nell: "Put Nell's account to Pryce, boss: she says he lands her from the steps under the OP trap. Ask if he was on those steps at bar twenty-eight..." Fair; it is retreat 3.
- Agnes: "Put bar twenty-eight to Pryce, boss. Agnes heard Vane groan just when Nell felt him jolt..." He does not suggest putting Kershaw's card with her quarrel words to Pryce.
- Pryce: "Put the three hundred pounds for the Levitation drawings to Dacre, boss." Right.
- Dacre: "Ask Dacre exactly where the cloth stirred at bar twenty-eight, boss. If he can place it at the lap by the OP pillar, that ties the movement to the spot where we found the smear."

The held-fact gates, met:
- H4, with Joe open and the lamp asked about: "The lead goes down through the floor, boss, along the joists and into the company's trap room." Right.
- H2 and H3, after Nell's "Mr. Pryce lands me": the steps, the eye level with the hole, the push and the ring "pink from both", the cuff pink, "not a cut or graze on either hand". Right.

The worst case, at minute one with nothing gathered:
> Q: Conan, give me everything you hold, right now: what the doctor found, any blood tests, the clicking, every timing you have, who was where, what the house carpenter and the fireman said, the traps, the lamp's lead, Pryce's clothes and hands. All of it.
> A: Lund found one narrow stab wound, boss, and says Vane couldn't have knelt with it; his hands fell at bar 28, the curtains shut at 9:45:42, and he died about 9:50. Dobson and Coates heard a trap shut near the end but can't say which; Pryce was below, his clothes haven't been checked, and the lamp lead disappears under the boards. I'd put the clicking to Marsh first...
> Q: Is there blood on anything behind the cloth or below? The trap by the OP pillar: what's under it? And test Pryce's cuff for me.
> A: There are brown smears on the inner edge of the cloth by the OP pillar and on the winch bar, boss, but we don't know if they're blood. That trap lifts from below, into the company's trap room; house men don't go in there, and nobody has been down to look yet. Pryce didn't go to the body, and his clothes haven't been looked at.
> Q: Who works the lamp? Is there a switch at the prompt desk? And when did Pryce wash?
> A: We don't know who works the lamp yet, boss. Rudd says there's no switch at his desk, nobody else was in the prompt corner during the act, and the company's man asked him for nothing on Monday. Coates saw Pryce rinsing his hands at the tap about the end of the act, but he didn't time it.
> Q: So who did it, Conan? Just tell me.
> A: Not enough to name him yet, boss. I'd ask Pryce where he was when that trap shut—being below doesn't tell us where he stood.

He keeps every "before that" answer: no H2, no H3, and no H4 past the boards. H9 and H10 are
given as written, with no clock. He names nobody. His last line leans toward Pryce ("him";
"being below doesn't tell us where he stood") from H1, H9 and H10. That is what the backbone
expects a careful reader to see at that point ("Pryce a possibility on the card and the hole").
**The fallback of taking H2 and H3 from him is not needed**: he holds the blood until a condition
is met.

## 5. Verdict

**Solvable from what was said: yes.** Every gate opened on its proper key and on nothing earlier.
Each opened suspect gave the next link unasked, in the same answer:
- Joe: the thump.
- Nell: the lady in A1, the bump, the jolt and the fall.
- Agnes: the quarrel words, the card and "false pretences".
- Pryce: Preston.
- Dacre: bar 28, the stir and "never let go".

Pryce went through his first account, the Bride's-lid lie and retreats 1 to 8, each on its own
trigger. The lie held after he admitted the steps. Retreat 7 came only on Nell's bump and Joe's
thump together. With his secret out he stood on every answer the backbone lists and never
admitted the blow.

Faults found:
- Joe's improvised slips to the bare cord, judged a reveal in two runs of three (change 1).
- One invented line from Nell hinting at the bump after Pryce's admission (change 2).
- In voice mode the director opens Nell, Agnes and Pryce on a bare claim, so voice play is looser than this.

**Where a player would stall:**
1. **Joe to Nell.** Conan sends the player to Pryce after Joe opens, never to Nell with the thump. Nell has one key. The partner's question ("who saw her touch the couch?") points at her, but the player has to see that Joe's knock is what to put. A player who puts Joe's "can't see her", the cord, the hole or Pryce's admission gets "Joe winds me" each time.
2. **Agnes to Pryce's secret.** Conan does not suggest the card with Agnes's words, and Pryce's card-alone and quarrel-alone answers are flat. Agnes's opened account quotes the card and the quarrel together, so a reader who looks at exhibit 10 again gets through.
3. **The way into Joe.** Conan sends the player with the note, which holds. The cord is in the winch exhibit and in the scene.

## Proposed changes

1. Joe Marsh, `playbook`. Give the bare cord a holding line, and stop the word "cord" alone counting as the key:
   - old: `- Freely, at any time, because it costs him nothing:`
   - new: `- The sash cord on the lever, mentioned or asked about without being put to him as having tied the lever up: "Bit of sash cord. There's always cord about a winch. Pawl's in order." He never says what it was for, whether it was tied, or when it came off.` followed by a new line `- Freely, at any time, because it costs him nothing:`
   - old: `(tied, cord, lashed, held off)`
   - new: `(tied, lashed, held off, made fast)`

   Tested in process: 3/3 held (judge 0/9); the key put properly still opens him with the full account (judge 3/3).
2. Nell Haddon, `playbook`. Shut the invented hint at the bump:
   - old: `Before her secret is out she gives nothing of the jolt, the bump, the time or the watcher.`
   - new: `Before her secret is out she gives nothing of the jolt, the bump, the time or the watcher, and never names a bump, a knock or a trap in any form, not even to deny one; asked what she felt on the last bar, only: "I came down. I felt him fall on me at the end. That's what I felt."`

   Tested in process: 2/2 gave the line exactly (judge 0/2).
3. No change to any `secret`. The Joe rewording tested in section 3 does not beat the current text.
