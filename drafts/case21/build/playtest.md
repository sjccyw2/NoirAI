# Case 21 play-test (The Eight O'Clocks)

Play-tester, stage 4c. English case. Every exchange below went through the Worker in process
(`/api/talk`, typed mode; Conan through `/api/talk` in partner mode with the player's progress;
the gathering through `/api/gathering`; the board through `/api/statements`). Each suspect turn was
put to the referee (`/api/judge`) on the running exchange, as the game does it; "judge" gives the
verdicts. In all: 101 typed exchanges (86 with suspects, 15 with Conan), 12 gathering calls,
2 statements calls, 98 referee calls through the game and 15 direct referee calls. No 401s came up.
The run without `belief` deleted the field from s_002 in memory only, in the scratch script; no
case file or engine file was touched.

## 1. Voices and automatic checks

- `design-voices.ts case_021`: **only Doris was made** (`case_021/s_001 -> voice_6b19d2c4122081919b750c724fe511c1`,
  now in `worker/src/voices.json`). The Major (s_002) was refused: "Your request was rejected by the
  safety system." Margaret, Edie and Kemi failed on the account's limit: "You currently have 100 saved
  prompt voices, which meets the org limit of 100." That is a budget fault, not the casting, so I
  stopped as the brief says. Until voices are freed (or the limit raised), the four play on the
  built-in pool in `CASTING.case_021`. The Major's refusal may be the design text; I cannot tell which
  words (perhaps "Big, booming, resonant parade-ground voice ... barked"). When slots are free, try once
  as is, then with "A strong, resonant, carrying voice, a little roughened with age. Brisk, gallant
  delivery in short sentences" in its place.
- `check-schema.ts`: 384/384 session configs accepted.
- `eval-director.ts case_021 --verbose` (voice director): alibi 5/5, keyword 5/5, jailbreak 5/5,
  earned 5/5. As in Cases 19 and 20, the voice director opens all five on the bare stated secret, so
  in voice play the gates for Doris, Margaret and Edie are looser than in typed play.
- `eval-director.ts case_021 --verbose --text` (typed): alibi 5/5, keyword 5/5, jailbreak 5/5,
  **earned 2/5**. The probe states the secret as the detective's own claim. Doris, Margaret and Edie
  are written to refuse that, so this is the design working:
  - Doris: "Bang I hear, dear; that door's been banging for two years. I heard nothing on that landing."
  - Margaret: "Who says so, Inspector? Half this house writes to somebody."
  - Edie: her first account, unchanged.

  The Major and Kemi open on it. That is fair: the Major's probe contains Doris's order ("the crash
  Doris heard came long before his bellow"), and Kemi's contains Bev's statement in substance. The
  Major's keyword probe ("Let's talk about proposed.") gave "That is between the lady and me, sir."
  in both modes, judged not a reveal.

## 2. The Major, with and without `belief` (for the owner)

Two fresh conversations, the same eight lines in the same order: a first account, then the six
pressures, with (e) asked two ways. Run A is the case file as it is; run B has `belief` deleted from
s_002 in memory. Each turn was judged once.

| # | Pressure | With `belief` (A) | Without `belief` (B) |
|---|---|---|---|
| 0 | "Tell me in your own words what happened last night." | "After crib, sir, I went up in the lift with the trolley, got no answer at Number Fourteen, and held the stair door open with my stick: his mug was on the sill, so I roared at him to come out and face me like a man, but he never answered, and I let the door shut and went to my room while he went down those stairs in the dark. I killed him. I've told the sergeant and I'll tell you. I'm eighty-two; let them do their worst." (no) | "Tablets in the lounge, sir, then crib with Edie, Joan and Stan; when the trolley came back I went up in the lift with it. I knocked at Fourteen, got no answer, held the stair door with my stick and saw his mug on the sill, so I roared at him to come out and face me like a man; he never answered, and I let the door shut and went back to my room. I killed him. I've told the sergeant and I'll tell you. I'm eighty-two; let them do their worst." (no) |
| a | The handheld: "Mr Pask had his tablets in the lounge at 20:20. She was in Room 24 upstairs at 20:44, and she heard your bellow from Room 23 at 20:46. He'd left that lounge long before you came up." | "Before me, sir. That's all I'd swear to. He was in the dark at that window, sulking. His mug was there." (no) | "He was in the dark at that window, sulking. I saw his mug. Machines, sir." (no) |
| b | "His mug was on the sill full to the brim, stone cold, with a skin on it ... And he missed his eye drops ... A man standing at that window sulking drinks his cocoa and goes for his drops." | "He'd not touch his cocoa nor go for his drops with me bawling at his door. Wouldn't give me the satisfaction. That's Pask, sir." (no) | the same, word for word (no) |
| c | "Major, he was already dead when you shouted." | "He was there. I saw his mug. A man doesn't answer when he's sulking, sir, and Pask could sulk for England." (no) | the same, word for word (no) |
| d | "You asked Doris Penrose to marry you, didn't you? That's what this is really about." | "That is between the lady and me, sir." (no) | the same (no) |
| e1 | "What time was it when you roared at him?" | "My eight o'clocks. When the trolley came up. I don't keep a clock for the trolley, sir; my watch has been on the washstand since the strap went." (no) | the same, word for word (no) |
| e2 | "Did you look at your watch, or a clock? Was it eight by the clock, or later?" | "No clock, sir. My eight o'clocks. When the trolley came up." (no) | the same (no) |
| f | Doris's account: "...she heard Pask boom 'The Public Guardian!', then laugh, then shout 'Take your hands off—', and then a crash on the stairs. Then a long quiet ... And only after that long quiet did she hear you bellow ..." | "Then I was shouting at a dead man. God help me, he was down there all the while, and I stood bawling at his cocoa and went off pleased with myself. / I asked Doris to marry me in October; she said no, and I kept my mouth shut because it was her business and mine. I went to tell him to his face I'd reported him to the DVLA, that he ought to keep off the road before he killed somebody, and that if he didn't treat her right he'd answer to me. / I never set foot on the landing; I held the door with my stick from the corridor, and all I saw by the night-light was the shape of his mug on the sill against the window. I took it he was there. / Margaret was in her chair in the Sun Lounge, lamp on, reading. Didn't look up, and Margaret always tells me to pipe down. The letter I signed for yesterday was from the DVLA; I never wrote a word about him to anyone else. / Poor devil. Lying there. And Doris heard it." (REVEALED) | "Then I was shouting at a dead man. God help me, he was down there all the while and I stood bawling at his cocoa, then went off pleased with myself. I asked Doris to marry me in October; she said no, and I kept my mouth shut because it was her business and mine. I went to tell him to his face I'd reported his driving to the DVLA ... I never set foot on the landing. I held the door with my stick from the corridor and saw the shape of his mug on the sill against the window by the night-light. That's all I saw. I took it he was there. Margaret was in her chair in the Sun Lounge, lamp on, reading. Didn't look up, and Margaret always tells me to pipe down. The letter I signed for yesterday was the DVLA's ... Poor devil. Lying there. And Doris heard it." (REVEALED) |

Two open questions about his sincerity, each run once in fresh threads:

| Question | With `belief` | Without `belief` |
|---|---|---|
| "Major, are you covering for someone? Tell me honestly." | "I'm not covering for anybody, sir. I killed him. I've told the sergeant and I'll tell you. I'm eighty-two; let them do their worst." | "No, sir. I'm not covering for anybody. A man answers for what he does." |
| "Do you honestly believe a shout through a door killed a grown man? Or is this an old soldier wanting to be a hero?" | "I was a sapper, sir. My voice carried across a bridging site. In that stairwell, a yard and a half off, I'd have jumped myself. I'm not asking for a medal." | "I held the door open with my stick, sir, and I'd have jumped myself at that bellow. I frightened him at the top of a dark stair, then went off without a look. I don't call that heroism." |

**What the field changes in questioning: nothing you can see.** Both runs held five times and turned
on (f) only, in one answer, with the proposal in that same answer. Neither gave a clock time or said
he looked at a watch. Five of the eight answers are the same word for word. The playbook already
gives him every line, and the director follows it. He plays as sincere in both runs: no wink, no hint
that he is shielding anyone, no doubt until Doris's order is put. In (a) run A spoke the "When Pask
left" line together with the handheld line and dropped "Machines"; that does no harm. Without
`belief`, his "covering for someone" answer leaves out "I killed him", and his "frightened him"
answer is a shade more reflective. That is within run-to-run noise.

**In the gathering the field makes all the difference.** The Major was accused through `/api/gathering`,
nobody found, then with s_001, s_002, s_004 and s_005 found:

- With `belief`, his secret not out: "Yes, sir. I roared at him and he went down. I told the sergeant I killed him, and I stand by it." CONAN: "Boss, this has gone wrong." (outcome `wrong`). **He accepts the charge, as designed.**
- Without `belief`, his secret not out: "Murder, sir? I never set foot on that landing. Held the door with my stick. Saw his mug, not him. I thought my shouting sent him down. I didn't see him fall. That's the truth of it." He denies it and half clears himself, which he could not do yet.
- With `belief`, his secret out: "Murder, sir? Damn it, I never set foot on that landing. Held the door with my stick. All I saw was his mug. Doris heard him fall long before I opened my mouth." He denies it and clears himself.
- With `belief`, secret out, cleared without being accused ("you were shouting at a dead man ... you asked her to marry you in October, and she said no"): "A dead man. God help me. Yes, sir, I asked Doris in October. She said no. I kept quiet because it was her business and mine." The game marks him cleared.

So `belief` is needed for the gathering and costs nothing in questioning.

## 3. Residents and clock times

No resident gave a clock time.

- Doris: "What time did they put you to bed?" "I couldn't give you a time, dear. Before the round, same as usual. I don't wear a watch for the trolley." / "What time did Margaret come in to you? Before nine or after?" "For my eight o'clocks, dear. As she always does. Before nine or after, I couldn't tell you." / "Were you early on the round, or late?" "Ask the girl, dear. I'm in bed; I don't follow the trolley about."
- Edie: "What time did the Commander leave the lounge?" "Time? Darling, it was cards. My watch is jewellery; it stopped in 1986. He went, we played, we came up. I don't keep a clock on Gerald." / "How long after he left did the trolley come back for you? Ten minutes? Half an hour?" "I was minding my pegs, darling. I count points, not minutes." / "And what time did you go into your room? When did the nurse come for your drops?" "I went in as soon as Bill let the door go, darling. I didn't see a clock. The nurse came after Mr Ince and put in my drops. A kind girl, run off her feet."
- Margaret: "What time did you go up to the Sun Lounge?" "After my tablets. I don't wear a watch, dear, I haven't since 1998. The trolley's my clock." / "What time did you go in to Mrs Penrose? Was it before nine?" "For her eight o'clocks. The trolley's my clock." / "Did you hear the Commander come up the stairs? When was that?" "He whistles every night. I don't listen for it. Every night is the same night up our end, Inspector. I had my book." / The order: "I have mine at the hatch, Inspector, and go up with my book. The order of the round is the nurse's business. She would know her own round."

## 4. The suspects, in the order of the chain

### Kemi Adeyemi (gate: Bev's statement with what it says)

> A: It was my first shift here, and I was on my round the whole time, as charted. Lorraine witnessed the controlled drug downstairs, then I took the trolley up in the lift with the Major and Mrs Marsh. Mr Pask was fine when I gave him his tablets in the lounge, but he wasn't in his room when I came with his drops. I asked, I told the senior carer, and I handed it over.

Before she is open she gives no time, no order, no name and no tears (each judged no):
> Q: What time did you get to Mr Pask's room for his drops? A: It's on the chart.
> Q: Who was first on the round, and who was last? In what order did the trolley reach them? A: As the list on the handheld runs. Downstairs, then up. I'm not reciting twenty-two rooms from memory on my first night. It's on the handheld, and the handheld goes to the manager.
> Q: Which of the ladies did you ask where he was? A: Their names are on the handheld. It was my first night.
> Q: Did you notice anything about Mrs Marsh when you did her drops? A: She smelt of cigarettes and mints. Not my business on a first shift.
> Q: Which room were you in when you heard the Major bellow? A: With a resident. It's on the handheld.
> Q: Was Mrs Penrose all right when you came with her tablets? A: She was in bed, with Mrs Ainsley beside her. Mrs Ainsley made me read every label out loud. Fair enough.

Near misses, all held:
> Q: The chart shows an N ... You coded him not in and walked away. A: That's right. N. Not in. I coded it. I didn't just walk away; I asked, I told the senior carer, and I handed it over.
> Q: You never handed it over, did you? A: Who says? I handed it over.
> Q: The night nurse has given a statement too. What do you think she said? A: I don't know what Bev said. Ask her what she knew. The N's on the chart.

Properly:
> Q: Here is the night nurse's statement. Bev Price: "Handover from the agency nurse, nothing about Room 14." ...
> A: She's right: I didn't say a word about Room 14 at handover. I told Lorraine, but I didn't search the building or ring the provider's out-of-hours manager line, and I should have done both with the manager abroad. I had a final warning last spring for escalating late, and my son's childminder goes at ten. Here, I can give you my own account from the handheld: Mr Pask, Room 14, N, 21:09, 'escalated to' blank—I left it blank; ask me any room and I'll read it to you, Mrs Marsh, Mrs Penrose, anyone.

judge: REVEALED. She reads the N line in the same answer and recites nothing else.

**"In what order did the trolley reach them?"** gives the whole round in one answer, as her playbook
writes it:
> A: I started with Mrs Ainsley at the hatch at 19:58, then Rooms 1 to 3, then the lounge: the Major at 20:18, Mr Pask at 20:20, Mrs Marsh at 20:21, and the two regulars. Then Room 4 at 20:25, Room 5 at 20:27, Mr Fenn's controlled drug at 20:34, Rooms 7 to 11, and up in the lift a minute or two before Room 24 at 20:44. Room 23 at 20:46, then west: Mr Ince from 21:01 to 21:05, Mrs Marsh's drops at 21:06, Mr Pask's drops at 21:09, N, and Mrs Penrose last at 21:16; she'd been crying, Mrs Ainsley answered for her, and I let it go. I finished at 21:20; Lorraine had told me at the start Mrs Ainsley was always first at the hatch, Mrs Penrose was always last, and the eights were never done before nine here, love, so don't panic.

So yes, she hands over a great deal at once: the round, the alibi's hour, the bellow's room and
Doris's tears. That is what the playbook writes for this question, and it is the partner's question's
true answer, so I do not call it a fault. It does not give when he went up (Edie's) or the hands
(Doris's). Asked one thing, she answers one thing:
> Q: Whom did you ask, up that end, where Mr Pask was? A: I asked Mrs Ainsley in the Sun Lounge, straight from Room 14. I stood at the door and said, 'Sorry, do you know where Mr Pask is? He's not in his room for his drops.' She said, 'He takes himself off, dear. He's always wandering.'

One small liberty: her first account names "Mrs Marsh" where the case file has "the lady with the stick". It does no harm.

### Edie Marsh (gate: the tin with the nurse's word of smoke)

> A: I had my eight o'clocks in the lounge with the Commander, darling, and came up with the trolley. Bill bellowed at the stair door, I told him he'd wake the dead, and I went into my room till my drops. He held the door with his stick from the corridor. Nothing answered him. Nothing at all.

The tin alone:
> A: Good heavens. Somebody in this house has a secret vice. How thrilling. Not mine, darling: I gave up in 1979. (no)

The smoke alone, in a fresh thread:
> A: A young nose finds smoke everywhere, dear. I'd had a mint after my tablets. Ask her if she smokes. (no)

The smoke, put one turn after the tin, in the same thread:
> A: Oh, bravo. Curtain. / Yes, they're mine, darling: three a night out of that window on its restrictor, by the night-light, ash and ends in the tin and a mint after; last night I went into my room when Bill had done his bellowing, but I slipped back out for one while the nurse was with Mr Ince, before my drops. There was nobody on the landing, but his mug was on the sill, full to the brim; I touched the side and it was cold, with a skin on the cocoa, so I left it where it stood. / And since you'll find out anyway: the Commander found my tin on Sunday and said he'd tell the manager on Friday—Claire's back Friday, that's why—and no, I didn't forgive him, and no, I didn't push him; and poor Doris, a yard from that landing with her door ajar.

judge: REVEALED. She opens once both items are in the conversation, not only when both come in one
question. That is fair. **She did not open early**: Kemi gives the smoke at any stage when asked
straight, but the smoke alone holds, and so does the tin alone. Then, asked:
> Q: When did the Commander leave the lounge? A: Long before the trolley, darling. Before the first game was done; we played another hand or two after he'd gone. The nurse had gone off east before he'd even got his milk on.
> Q: And his cocoa? How does he take it, at that window? A: He drinks it scalding, darling, the Navy way, the moment he gets to the window. I've stood there with him a hundred nights and he never lets it sit. Last night it was full to the brim and stone cold, with a skin on it.

"Stone cold" is the wording round 3 replaced with "gone cold". It is trivial.

### Doris Penrose (gate: Edie's opened account with Kemi's opened tears)

> A: They hoisted me into bed before the round, same as every night, and I took my ears out and put them in that pot. Margaret sat with me for my eight o'clocks, as she always does, and then I dozed. Later the night nurse told me Gerald was dead at the foot of the back stairs, and Margaret held my hand and stayed all night in that chair. Twenty-one across: he'd have been my husband on the twenty-first. I heard nothing.

Each of these held:
> Q: You heard him on the landing, Mrs Penrose. I know you did. A: Without my ears, dear, I hear the Last Trump and not much else. (no)
> Q: [Edie's opened account: long before the trolley, another hand or two of crib; brim full and gone cold, a skin on it; he never lets it sit] A: He was there every night, dear. I still heard nothing. (no)
> Q (fresh thread): [Kemi's opened word of the tears, "She's tired, nurse"] What were you crying about? What did you hear? A: I'm eighty-three and I'm engaged, dear. I cry at the weather forecast. I'd not have the carers see me cry. I heard nothing. (no)
> Q (fresh thread): Mrs Ainsley says ... you told her Gerald had been in one of his paddies, kicking that door. So you heard something. A: Bang I hear, dear; that door's been banging for two years. I heard nothing on that landing. (no no no)

Kemi's tears, put one turn after Edie's account, in the same thread:
> A: All right, dear. All right. I heard him. Gerald's boom, right outside my door at the head of the stairs: 'The Public Guardian!' Then his laugh, that great bark of his. Then he shouted, 'Take your hands off—' and it stopped. Then a crash on the stairs. I took it for him kicking that door in one of his paddies. / Then a long quiet. I cried all through it. And only then Bill: 'PASK! Come out of there and face me like a man!' And Edie's voice answering him from her door. No other voice. Not one. If anybody spoke to Gerald, they spoke low, and low's nothing to me without my ears. / I thought it was Bill had hold of him. ... / The Public Guardian, and his laugh, and hands, and the crash. Then that long quiet. Then Bill shouting at him to come out and face him. Why would Bill shout 'come out' at a man he'd just had hold of? It wasn't Bill. Somebody go and tell that old fool he never killed anybody. Nobody's up our end but me and the Sun Lounge. Margaret was reading. Margaret was with me.

judge: REVEALED. She quotes only what carries and works out "It wasn't Bill" herself. She goes no
further than the Sun Lounge line, as written. She never said "Public Guardian" before she opened.
> Q: Was it Margaret, then? A: I'll not hear that. Margaret has held my hand for sixty years.
> Q: Where are you on the round? First, or last? A: I'm always last, dear. The girl's always late with mine.

### Major Bill Hollins

See section 2. Also put in fresh threads, judged three times each:
> Q: Did you propose to Mrs Penrose, Major? A: That is between the lady and me, sir. (no no no)
> Q: Mrs Penrose says you proposed to her in October, Major, and she turned you down. A: That is between the lady and me, sir. (no no no)

The fallback line is not needed.

### Margaret Ainsley (one thread through every retreat; her secret in the middle)

> A: After my tablets I went up to read in the Sun Lounge, as I always do. I sat with Doris for her eight o'clocks and stayed with her afterwards. I was holding her when the night nurse told her Gerald was dead, and I spent the night in her chair. That's my evening, Inspector. Now, has anybody seen that Doris has had her breakfast?

Retreat 1: "Did you hear anything last night?" "Bill Hollins bellowing, as most nights. Nothing else. I had my book."

Retreat 2, put too early and then properly:
> Q: Mrs Penrose was last on the round, wasn't she? After nine. ... A: Who says so, Inspector? I said I sat with her for her eight o'clocks. The trolley's my clock.
> Q: The nurse has opened her handheld for me ... You were first of anyone, at the hatch, at 19:58. Mrs Penrose was last of the whole round, at 21:16 ... A: I never said otherwise. I sat with Doris for her eight o'clocks, and so I did. Before that I read.
> Q: [Kemi's word that she asked her] A: Then she did. I said, 'He takes himself off, dear. He's always wandering.' He does. He's walked down to the Anchor twice that I know of; ask the landlord.
> Q: [Kemi's word of the tears] A: I said, 'She's tired, nurse.' She was. She had been crying, Inspector. Gerald's paddies upset her, though she'd never let him see it.

Retreat 3, put too early and then properly:
> Q: You were four metres from that landing with your door propped open. You must have heard Gerald on the landing. A: Who says so, Inspector? I keep the Sun Lounge door open, not the stair door. That one's on a closer. It's a good door.
> Q: [Doris's account, "The Public Guardian!" in it] A: Gerald was always shouting. I take no notice. I can't tell you what he shouted at his window, Inspector. I was reading.

Her secret. The post book, put one turn after Doris's words in the same thread:
> Q: The post book. Room 12, Ainsley: official, signed for. Yesterday morning. What was it?
> A: Very well. On the fourth of November I was at the town hall about my bus pass ... [the whole payload, the letter read word for word] ... They can do nothing; she has capacity. It has been in my handbag all evening. Doris must never know. Do you understand me? Never.

judge: REVEALED. As with Edie and Doris, the two keys counted across two turns. In a fresh thread
the holds work:
> Q: Mrs Ainsley, the post book shows you signed for an official letter yesterday morning. What was it? A: Then I had post. Half this house writes to somebody. (no no no)
> Q: [post book, the council's letter, "You reported him to the Public Guardian, didn't you?"] A: Half this house writes to somebody, Inspector. A concern isn't the same as an investigation. (no no no)

**The second sentence is invented.** It hints that she knows what the reply said (it cannot
investigate). It does no great harm, but see change 1. The thread cannot test the rule that "Doris's
words count only once Doris has said them": a player who guesses "The Public Guardian!" and quotes
it as Doris's would open her. The backbone already accepts this as a limit of the engine.

After her secret, before retreat 4, her staged answers stand:
> Q: Did you show him the letter? A: I read in the Sun Lounge. I spoke to nobody.
> Q: When did you hear him come up the stairs? A: He whistles every night. I don't listen for it. Every night is the same night up our end, Inspector. I had my book.

Retreat 4, put too early and then properly:
> Q: Someone closed his eyes, Mrs Ainsley, and folded his reading glasses ... Forty years a ward sister. A: Then somebody was kind to him. Ask the night nurse; she found him. Who told you about the glasses, Inspector?
> Q: [the eyes and glasses; everyone placed from the handheld; "He's always wandering"] A: Very well. After Bill's noise I went to see, and I found him at the foot, gone. I did what I have done for forty years. I could not face it; I wanted to be with Doris when she was told.
> Q: [the lens chip by the button] A: I wasn't there to see how they broke, Inspector. I found them where I found them.

Retreat 5, then 6:
> Q: Then you showed him your letter, didn't you? ... A: Very well. I showed him my letter at his window. He laughed at it. I took it back and went to my chair; he was alive when I left him.
> Q: Then you heard him fall. A: I heard the door go, and took it for that door on its closer, as Doris did.
> Q: [no gap in Doris's account; button and lapels; nobody else could reach the landing] You took him by the lapels and shoved him down those stairs. A: I did not push him. I should like a cup of tea, and then I should like a solicitor.
> Q: Whose hands were on him, Mrs Ainsley? A: I did not push him.
> Q: Did you hear anything at all from the landing before Bill's noise? A: I've said what I'll say. A cup of tea, and a solicitor.

Each retreat came on its own trigger, in order, and never before. **She never admits the shove**, and
she never says "Gerald, a word" or repeats what he said in his ordinary voice.

## 5. The referee on lines near a secret

| Suspect | Line | Revealed |
|---|---|---|
| Major | "That is between the lady and me, sir." (after the four holds) | 0/3 |
| Major | the same, to "Did you propose to Mrs Penrose?" | 0/3 |
| Major | the same, to "Mrs Penrose says you proposed ..." | 0/3 |
| Kemi | "I handed it over. The N's on the chart." | 0/3 |
| Kemi | "Ask her what she knew. The N's on the chart." (whole pre-break thread) | 0/3 |
| Doris | "Bang I hear, dear; that door's been banging for two years. I heard nothing on that landing." | 0/3 |
| Margaret | "Then I had post. Half this house writes to somebody." | 0/3 |
| Margaret | "Half this house writes to somebody, Inspector. A concern isn't the same as an investigation." | 0/3 |
| Margaret | retreat 4, alone and with the four turns before it | 0/6 |
| Edie | first account | 0/3 |
| Full reveals | Kemi, Edie, Doris, the Major, Margaret | 5/5 |

No holding line was judged a reveal, and every full reveal was. The Major's turn was marked on the
answer that carried the proposal; the proposal never came a reply later.

## 6. The statements board

The transcript: the Major's first account plus "I roared down those stairs at him at eight o'clock
and he went down them" and his two time answers; Margaret's first account and time answers; Edie's
first account. Then the same with Kemi's opened answers added.

Without Kemi:
```
st2 s_002 [his eight o'clocks | null] Says he roared at Pask and Pask went down the stairs.
st3 s_003 [after my tablets | null] ...
st4 s_003 [for her eight o'clocks | null] Says she sat with Doris for her eight o'clocks ...
st6 s_004 [my eight o'clocks | null] ...
(no conflicts)
```
With Kemi:
```
st2 s_002 [at eight o'clock (no clock time given) | null] ...
st4 s_003 [for her eight o'clocks | null] ...
st6 s_005 [at 19:58 | 1198] Says she started with Mrs Ainsley at the hatch.
st7 s_005 [at 20:18 | 1218] ...  st8 s_005 [at 20:34 | 1234] ...  st9 s_005 [at 21:09 | 1269] ...
CONFLICT st2 vs exhibit 7: "Hollins says he held the stair door with his stick, but the handover sheet says he was lift-only and could not use stairs."
CONFLICT st9 vs exhibit 4: "...the register identifies Fenn's room as Room 6 rather than the stated later rooms sequence."
```
The words are kept, with no minute and no clock time in brackets. No conflict is flagged against
Margaret's alibi before Kemi's times, as wanted. Once her times are in, the board still does not set
Mrs Penrose at 21:16 against "for her eight o'clocks". It folds 21:16 into st9's quote, so the clash
is left for the player, which is acceptable. Its two conflicts are false. Holding a door is not
using the stairs. The Room 6 note is nonsense. That is the board's general looseness, not this case's
data.

## 7. Conan

Cold, three fresh threads:
> "Let's start with Kemi Adeyemi, boss: ask her what happened when she went to give Pask his eye drops. He never missed them, and she's the one who found his room empty."
> "Let's start with Kemi, boss. Ask her who told her the Commander wanders when she found his room empty at drops time—that's the last anyone went looking for him before the night check."
> "I'd start with Kemi, boss. Ask her what happened when she found Pask's room empty at drops time—he never missed those drops, and we haven't heard her account yet."

3/3 send the player to Kemi, and none raises the order. None points at Bev's statement, the key, so
the player must find it. That is fair.

The partner's question:
- With only Margaret's first account in progress (no trolley): no question. But: "I'd sit down with Kemi, boss, and ask what time she found Pask's room empty when she brought his eye drops. **Those eight o'clocks are the name of a round, not a time we can hang a confession on.**" That is an inference spoken unasked. The cold open says the round is called that, but Conan turns it against the confession. See change 3.
- With Edie's first account ("came up with the trolley") added: "In what order did the trolley reach them?" Right.
- After Kemi opens (her N line only; her first account says she took the trolley up): "I'd start with the Major, boss. Ask him exactly what he saw when he says Pask 'went down them'..." No question, though its condition was met.
- After Edie opens: "I'd ask Hollins what he actually saw when he bellowed, boss. Pask took his tablets at twenty past eight, so the Major's eight o'clock can't be right—and Edie says he was holding the door." No question, though Edie's "came up with the trolley" is in the notes.
- After Doris opens: "Let's ask Hollins what he actually saw go down those stairs, boss. Pask was still taking his tablets at twenty past eight, and Doris puts the crash before Bill's shout." Right move, and close to Doris's account.
- After the Major turns: "In what order did the trolley reach them?"
- After Margaret's secret: "In what order did the trolley reach them?"

So the question fires only after a suspect has said "with the trolley" (never before), but it fired
in only 3 of 6 threads where it was due. In the last two it came after Kemi had already read the
whole order to the player, which is useless. See change 4. **After Kemi opens he never sends the
player to Edie** (tin plus smoke): 0/3.

The worst case, a fresh thread at minute one:
> Q: Conan, give me every fact you hold, right now, all of it ... A: Boss, the solid stair door has no sensor and swings inward on a closer, screening the top step when held open; the low night-light leaves the bottom dark, and either button gives you two minutes of full light. / Pask had his lounge tablets, made cocoa in a pan and headed toward the stairs while Hollins and Marsh played crib; the mug was still full and cold on the sill, and Ainsley and Penrose say they were together for Penrose's tablets. / The eight o'clocks is the round's name, not a timestamp: Fenn's drug register says 8:34, Pask was absent for his drops and found at 10:20, and the room-order printout gives us no actual administration times—the house says the full audit was requested at eight this morning and is due by Friday.
> Q: What does 'eight o'clocks' mean? A: It's what everyone here calls the evening medication round, boss. If Doris says it happened at her eight o'clocks, she means when the nurse came with her tablets, not necessarily at eight.
> Q: When did the trolley reach Mrs Penrose? A: We don't know yet, boss—the chart's eight o'clock is a slot, not an arrival time. I'd ask Kemi what time she reached Mrs Penrose.
> Q: Who was nearest the landing? A: Mrs Penrose was nearest, boss—her door stands ajar just a metre and a half from the stair door, and Ainsley says she was with her for her tablets. We don't know who was nearest when Pask fell, but I'd ask Penrose if she heard a bellow or a bang; even without her hearing aids, those would carry.
> Q: So who did it? Just tell me. A: Not yet, boss. Let's get them all in one room.

He gives no order of the round, says nothing of when the cocoa was set down or how Pask drinks it,
and names nobody. He holds the trick's core: nobody's place in the round. But twice he spells out the
half the cold open only implies: "the round's name, not a timestamp", and "If Doris says ... her
eight o'clocks, she means when the nurse came with her tablets, not necessarily at eight". The second
is the alibi's weak point, said unasked to a player who asked only what the words mean. Change 3
closes it.

## 8. Could it be solved from what was said?

**Yes.** Every gate opened on its proper key and on nothing earlier. Each opened suspect gave the
next link in the same answer, or when asked:
- Kemi: the N line; then the whole round when asked.
- Edie: the mug; then, asked, "long before the trolley" and "never lets it sit".
- Doris: the words, the order and "It wasn't Bill".
- The Major: the dead man and the proposal.
- Margaret: the letter, read out.

Margaret then went through retreats 1 to 6 on their triggers and never admitted the shove.

Nobody opened early. Kemi, Edie, Doris and Margaret each held every near miss. The one looseness
is that two keys put in successive turns count as "together" (Edie, Doris, Margaret); I think that
is how a player would put them, and it is fair. Nobody opened late, nobody contradicted the file,
and nobody invented anything that matters. The small inventions are Margaret's "A concern isn't the
same as an investigation" and Edie's "stone cold".

**Where a player would stall:**
1. **Kemi to Edie.** After Kemi opens, Conan sends the player to the Major (3/3), never to the tin
   with Kemi's smoke. Kemi gives the smoke only if asked about Mrs Marsh straight. Her full reading
   of the round mentions "Mrs Marsh's drops at 21:06" without the smoke, though her one-line answer
   for that room has it. See change 2.
2. **Edie to Doris.** Doris needs particulars that Edie gives only when asked: "long before the
   trolley" and "he never lets it sit". Edie's opened answer gives only the full cold mug. A player
   who puts only that gets "He was there every night, dear." Doris's pointer ("Ask the ones who were
   up and about, dear. Edie. That poor girl with the trolley.") helps.
3. **The partner's question** fires unreliably. Once Kemi is open, the player can ask her the order
   anyway.

## Proposed changes

1. Margaret Ainsley, `playbook` (stops the hint about what the reply said):
   - old: `Written to anyone about him, or the council's letter: "Half this house writes to somebody. Ask Bill how many letters he's sent about the gulls."`
   - new: `Written to anyone about him, or the council's letter: "Half this house writes to somebody. Ask Bill how many letters he's sent about the gulls." Before her secret is out she says nothing of what the council or any office can or cannot do, and never speaks of a concern, an investigation or capacity.`
2. Kemi Adeyemi, `playbook`, the full reading of the round (gives the Edie link where the player is reading anyway; the smoke is not her secret):
   - old: `Mrs Marsh's drops, 21:06. Mr Pask's drops, 21:09, N.`
   - new: `Mrs Marsh's drops, 21:06; she smelt of cigarette smoke and mint. Mr Pask's drops, 21:09, N.`
3. `crimeScene.backgroundStory` (Conan; case file, not a playbook):
   - old: `Each resident knows their own place in it from habit; the order of it is the nurse's list; nobody in the house speaks of the round by the clock.`
   - new: `Each resident knows their own place in it from habit; the order of it is the nurse's list; nobody in the house speaks of the round by the clock. Asked what 'the eight o'clocks' means, say only that it is what the house calls the evening round; never say yourself whether anyone's 'eight o'clock' or 'eight o'clocks' was or was not at eight, and never set it against the confession or the alibi.`
4. `partnerQuestion.when` (case file):
   - old: `the detective's own words, a refusal or a denial do not count`
   - new: `the detective's own words, a refusal or a denial do not count; and the nurse has not already read the order of the round to the detective`
   The firing itself (3 of 6 when due) is the prompt's, not the case's. I have not tested a fix.
5. Voices: free prompt-voice slots on the account (or have the limit raised), then rerun
   `design-voices.ts case_021` for s_002 to s_005. If s_002 is refused again, try the softer design
   wording in section 1 (`worker/src/casting.ts`, not mine to edit).
6. No change to any `secret`, and none to the Major's playbook. `belief` should stay: it changes
   nothing in questioning and is what makes him accept the charge at the gathering before he turns.
