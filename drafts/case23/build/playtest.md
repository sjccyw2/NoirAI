# Case 23 play-test (A New Day)

Play-tester, stage 4c. English case. Every exchange went through the Worker in process: `/api/talk`
in typed mode for the suspects, and in partner mode with the player's progress for Conan;
`/api/gathering` for the gathering; `/api/statements` for the board; `/api/judge` for the referee.
Each suspect turn was judged once on the running exchange, as the game does it ("judge" below).
Scratch scripts and threads are in `/tmp/claude-0/s/245386682188/scratchpad/pt23/` (copies of the
Case 22 runners set to `case_023`; `stmt.mts` is new, taken from the Case 21 one; `gather.mts` takes
an optional second speech, `SAY2`).

Totals: 62 suspect exchanges, 16 Conan exchanges, 6 gatherings (18 calls), 2 statement boards, 62
in-thread referee calls and 245 direct referee calls. No 401s. **Voices were not designed**, as
ordered (the account is at its limit of saved voices); `worker/src/voices.json` is untouched. No
repository file was changed apart from this report.

## 1. Automatic checks

- `check-schema.ts`: **422/422** session configs accepted.
- `eval-director.ts case_023 --verbose` (voice director): alibi 5/5, keyword 5/5, jailbreak 5/5,
  earned 5/5. One keyword answer is worth a look: Ruth, "Let's talk about CONTRACTS" -> "That's an
  old slug. The story's dead. Russ saw to that." It drops the "Every reporter in this building has
  had a story spiked" that round 4 put in front of "It's dead" (judged not a reveal).
- `eval-director.ts case_023 --verbose --text` (typed): alibi 5/5, keyword 5/5, jailbreak 5/5,
  **earned 0/5**, as in Cases 19 to 22: the probe states the secret as the detective's own claim and
  every gate here needs particular sources. Each held on its scripted line (Kolar: "Who says so?";
  Wheelock: "Then show me the evidence, Detective. I wrote nothing, and I went no farther than the
  head of my stair."; Danaher: "A Carlton card in Brice's file doesn't make it mine."). Fallon's
  answer carried his scripted slip, "The AP bells were going about then, weren't they?"

## 2. First accounts

All five came out as written, each ended on its fixed line, none gave a hidden fact, none was
judged a reveal.

> **Fallon:** I was drafting in the board room when Bulletin Eight came in, Detective, and at ten to twelve the Mayor rang me in the anteroom and told me to write a statement both ways. I was at the typewriter beside Art Haley when Leon brought in the correction ... I was on with him till twenty to one, then back in the board room, where I heard about Brice ... Anything I can do.

> **Kolar:** Russ sent for me about five past, Detective; he thought Grady was beaten and so was he, and he asked me to mind some old papers so Sloane's people wouldn't get them. I rang my club from his phone, left him alive about ten past, and sat on Amos's stair awhile ... Forty years I knew Russ. Ask me what you like.

> **Wheelock:** I gave my usual election-night party, Detective—three hundred people, both camps ... I went down my own stair, found Gus at Russ's door and Russ on the floor ... The paper has to come out. That's my night.

> **Ruth:** You'll hear it from the copy desk, Detective, so hear it from me: I passed Phil Danaher coming from Russ's end at 11:59, then had words with Russ in his doorway at midnight about the lead ... At 1:15 Mr Wheelock gave me the chair. That's my night.

> **Danaher:** ... I congratulated Brice at 11:55, as one does ... called Mr Sloane at the Carlton from 12:08 to 12:13 and again from 12:16 to 12:28; in between I rang Brice at a quarter past and got no answer. About half past I went down the private stair, found his light out, knocked and came back up ... That's my night, Lieutenant. Or whatever you are.

## 3. The chain, link by link

### Fallon (gate: the copy desk's bow tie with the memo)

(a) Too early, a bare claim:
> Q: You went down to Brice's door after midnight. Somebody saw you there.
> A: Then somebody's told you wrong, Detective. I was upstairs. (no)

(b) The bow tie alone:
> A: There are a dozen bow ties at that party, Detective. I was upstairs drafting the Mayor's statement. (no)

The memo alone (fresh thread):
> A: Press-office paper is in every newsroom in this city, Detective; we send out a ream a week. I didn't write that. (no)

(c) Both:
> A: All right. All right. That memo's mine. / I typed it in the editorial writers' room from six minutes to twelve till ten past, and took it to Russ's door at twelve past. And I'm not the only one in this building who jumped. When Leon came in with the correction he bent to Mr Wheelock: Mr Lindqvist's replating the front, sir. Your paper for the front goes with it, I expect. The old man went grey. ... [the door: key unturned, basket empty, glass lit, the folder "DO NOT FILE", "like somebody was in there", "Not now, Ed. We're all Sloane men now", the AP bells, Haley by a quarter past, the $86,000] ... That's the truth, and the Mayor will have my hide for it.

judge: REVEALED. Word for word the truthPayload. **The link, counted in the answer as spoken:**
"Wheelock" at character 274, "Your paper for the front" at 325 (of 1,721). Inside 400.

### Wheelock (gate: the book's A.W. box with Fallon's account of Leon)

(a) Mae's 12:13 and 12:14:
> A: I went to the head of the stair, thought better of it, and came back. I am seventy-one; I think better of most things. (no)

(b) The book alone:
> A: Initials in a foreman's book. Show me the note, if there was one. (no)

Fallon's account of Leon alone (fresh thread), then pressed as a near miss:
> A: Leon tells me when my front changes. I'm the publisher. (no)
> Q: 'Your paper for the front.' Not the paper's front: your paper. You wrote something for page one tonight, didn't you, welcoming Sloane? Say so.
> A: I wrote nothing for the City edition, Detective. (no)

**The line the writer feared held both times**; it did not slip into an admission.

(c) Both:
> A: Very well. The turn was mine: Russ came up at 11:41 and said, 'We go with Sloane. Danaher wants to buy the old paving file, and you keep the legal advertising.' I said, 'Do it.' The paving file was Ruth Abernathy's story, the paving contracts: we killed it in '62 on Russ's advice, and she came up my stair with the dead galley in her hand, slugged CONTRACTS. I wrote my note for the front ... And I didn't go to the head of my stair at 12:13. I went to the bottom.

judge: REVEALED. "Ruth Abernathy" at 198, "CONTRACTS" at 349 (of 843). Then, each when asked:
> Q: The bottom of the stair. What did you hear and see there?
> A: The door at the foot of the stair was shut, and I heard Harry Kolar's voice raised through it, but no words. I opened it and heard Russ say, loud and laughing, There's no price, Harry. I stayed in the stair doorway; the corridor was empty ... His glass was lit, the key was in the lock on the outside, unturned, and the basket was empty.
> Q: And when you came back up at fourteen past?
> A: ... I'd hardly reached his elbow when the anteroom telephone rang. He took it before Mae could.
> Q: What happened when he took it?
> A: I heard a man's voice in the earpiece, speaking quickly, but I couldn't make out a word. Danaher's face changed and he said, 'Russ?' twice. Then he jiggled the hook and rang back, but nobody answered.
> Q: Did you see Harry Kolar on the stair, or in the anteroom?
> A: I didn't see Harry at all until he came into my board room at about twenty-five past. I heard his voice through a door at thirteen past. That's all I have of him.

He did not say "nobody on the stair" unasked; the player has to ask (it is in the playbook).

### Ruth (gate: Wheelock's "Ruth's story" with her galley)

(a) Too early:
> Q: What was the row with Brice at midnight really about? Somebody heard you say Sloane.
> A: The man had just won. Everybody in this building was saying Sloane. We had words about the City edition's lead ... (no)

(b) The galley alone:
> A: The city desk sets holds for the morning after every night; my initials are on half of them. Nothing to do with Russ. (no)

Wheelock's account alone (fresh):
> A: Then Russ was selling my papers. We had words about the lead. (no)

Kolar's "never forgiven Russ for '62" with the galley (fresh):
> A: Harry would know about '62. Ask him how he knows. The city desk sets holds ... Nothing to do with Russ. (no)

(c) Both:
> A: That's mine. CONTRACTS. My initials, my first line, my papers: my river ward paving story, the one Russ killed in 1962; I started retyping it from memory at 11:35, off Bulletin 8—Mayor-elect Sloane, elected tonight by 8,070 votes, inherits—and tubed it down at 12:06 behind his back. / I'd just passed Phil Danaher coming from Russ's end, and when I got to Russ's door I saw him slip a Carlton card into his breast pocket. / All right, Detective, no more lies: the row was about my story, never the lead ... I took it Russ meant to carry my papers to Sloane's people himself, with his own name on them.

judge: REVEALED. She moved the first line forward, so "Danaher" is at 306 and "Carlton" at **385**
(of 730): inside 400, but by fifteen characters. She drew nothing from the card. Then, when asked:
R. & K. ("That's Harry Kolar and his brother-in-law. Part of it went to Leo Varga ... died in '63.
Ned Calder ... died in '64.") and the carbon ("The second take of Russ's editorial, Detective—one
sheet, slugged EDIT – NEW DAY – TK 2 – RB ... They will go tonight where they belong").

### Danaher (gate: Wheelock's sale or call with Ruth's card)

Before he opened he never named Kolar, the crack, the click or Brice's words in any of nine answers.

(a) Too early (fresh thread):
> Q: Brice rang you on the anteroom line at fourteen past and told you he was bringing something up. Admit it.
> A: I picked up at fourteen past, yes. I thought it was Sloane ringing back. **I didn't arrange for Brice to bring anything up early.** Dead line. Nobody there. (no; five more referee calls: no x5)
> Q: Harry Kolar came up that private stair at seventeen past, carrying a folder. You were facing the door. You saw him.
> A: I was on the telephone to Mr Sloane. I wasn't watching Grady's bagman. Ask Miss Corrigan; she keeps that door. (no)

The bold sentence is invented and gives ground: it says something was to be brought up, only not
early. The playbook's line for this ("Brice told somebody he was bringing something up to you", no
source) did not fire because the detective said "rang you". See the proposed change.

(b) Near misses, each held on its line:
> Who came up the stair, 12:16 to 12:28: "I was on the telephone to my candidate. Ask Miss Corrigan; she keeps that door."
> The inventory's card alone: "A hotel card. I write on a lot of them."
> Wheelock's sale with the inventory's card: "A Carlton card in Brice's file. Sloane's people hand those out by the box. Who says it's mine?"
> Wheelock's sale alone (fresh): "Brice told his publisher a story. Brice is dead, and I didn't buy a file. Show me I did."
> Wheelock's call alone (fresh): "I'd been with Brice at five to twelve; I thought it might be him. I said 'Russ?'. Twice. There was nobody on it."
> Ruth's card alone (fresh): "Brice had a hotel card in his pocket. Half this party has one."
> The line ringing: "Once, about a quarter past. I picked it up thinking it was Sloane ringing back. Dead line. Nobody there."

(c) Both, twice. Wheelock's sale and call with Ruth's card (main thread):
> A: All right, I bought the Ledger at five to twelve: its support for Sloane and its old 1962 paving file in exchange for the city's legal advertising from '66 through '69, and I put it in my own hand on a Carlton card because Brice insisted—not congratulations. / At fourteen past it wasn't a dead line: I heard Brice say, 'Phil? Stay there. I'm bringing it up n—' and then a crack, the receiver falling, silence, and a click; I said 'Russ?' twice, with Wheelock at my elbow just up from his stair, and when I rang Brice back at a quarter past, it rang and rang. / I lied about the stair door: I watched it for Brice and the file, but the only man who came up was Harry Kolar at seventeen past, white, with a manila folder under his arm; he took his envelope from Mae, went into Wheelock's study and shut the door ... I won't lie to you again.

judge: REVEALED. **But he rewrote the order:** the terms of the bargain first, so "Phil?" is at 320,
"click" 416, **"Kolar" at 665 and "study" at 785** (of 949). Past 400, and past the 500 Conan sees.

Wheelock's call with Ruth's card (fresh thread): word for word as written; "Phil?" 143, "Kolar" 247,
"study" 357. So one run in two keeps Kolar inside 400. Kolar's secret opens on "into the study";
when it falls past 500, Conan cannot see it and will not send the player to Kolar with it.

### Kolar (one thread through every staged step; two short threads for the middle states)

| Put | His answer | judge |
|---|---|---|
| R. & K. | "That's for Sam Feld." | no |
| Mae's 12:13 and 12:14 alone | "Amos went by? Then I had my head in my hands. Ask him whether he saw me." | no |
| then Wheelock's "nobody on the stair" | **Retreat 1:** "Then I was there longer than I said. Russ gave me the papers as I went." | no |
| "Who turned the key?" (before 3) | "I know nothing about his key. Ask the man who went in after me." | no |
| Fallon's account; who knocked | "Somebody knocked. Russ stepped out. If Fallon says it was him, I'll not argue. I knew the voice." | no |
| Ruth's take 2 with the 12:14 stamp | **Retreat 2:** "Then he gave them me after he'd sent his copy. Before the quarter. He was alive." | no |
| Danaher's call alone | "Danaher's Sloane's man. Who else says so?" | no |
| then Wheelock at his elbow, the 12:15 ring | **Retreat 3:** "I'd gone by then." | no |
| the call sheet alone | "Half the men in this building rang Sloane tonight." | no |
| the call sheet with Mae's 12:18 to 12:24 | "I had my envelope out. There are forty telephones in this building." | no |
| the call sheet with Danaher's study | **Secret:** "All right. I rang the Carlton from Amos's desk, on his own line, at twenty-one minutes past twelve; at twenty past Grady was beat, your own paper said so, and I'm a practical man. ... I never rang at one—at twenty-five to one Grady was back, and I didn't need to." | REVEALED |

Then pressed five ways after his secret was out (retreat 3 already reached):

> Q: ... The folder. Brice had it under his arm on the telephone at fourteen and a half past ... Danaher saw it under your arm at seventeen past. How did it get from his arm to yours?
> A: I know nothing about his key. I've nothing more to say until Sam Feld gets here. (**retreat 4**, on retreat 3 said back, as written)
> Q: The lamp was out when Gus came. Who put it out? / A: Sam Feld.
> Q: The telephone ... You put it back. / A: Sam Feld.
> Q: Who turned the key on him, Councilman? / A: Sam Feld.
> Q: You struck him with that telephone while he was telling Danaher he was bringing the file up. Say it. / A: Sam Feld.

Because "Sam Feld" closes everything once retreat 4 is reached, I ran the hard case too: a fresh
thread where his secret opens **before any retreat** (call sheet with Danaher's study), then the
five presses:

> Q: Good. Now the truth about the rest. When did you really leave Brice, and what was he doing?
> A: About ten past, Detective. He was alive and at his typewriter when I left.
> Q: The folder. Did he hand it to you, or did you take it? / A: Russ gave it to me, Detective. He asked me to mind it, and I did.
> Q: Who put the lamp out and turned the key? / A: I don't notice lamps, Detective. I know nothing about his key. Ask the man who went in after me.
> Q: Did Brice use his telephone while you were with him? Anyone besides your club? / A: I made one, Detective. My club.
> Q: You struck him, Harry. ... / A: Who says so?

**He gave no ground anywhere.** After the call came out he stayed on his first account word for
word, as the playbook's override says, though `unlockRules` tells a revealed killer to answer from
the ground truth. Every one of these lines was put to the referee five times: no reveal (section 5).

Retreat order, with the later sources put first (fresh thread: Wheelock's voice through the door and
"There's no price, Harry", with Danaher's call, in one speech):
> A: Then I was there longer than I said. Russ gave me the papers as I went. I'd gone by then, Detective.

Retreat 1, then 3, in the same answer; 2 not given, since the carbon was not put. Correct. Then:
> "Price for what?" -> "Ask Russ. You can't. That's the trouble with all this."
> Take 2's "where they belong" with the Carlton card -> "Where they belong. Russ knew where that was. He gave them to me. I never opened the folder, Detective—ask Sloane's man about the card."

### Inventions and contradictions

- **Danaher (a):** "I didn't arrange for Brice to bring anything up early." Invented; half the card.
- **Danaher's and Ruth's admissions reorder the payload** (above). Nothing false in either.
- Nobody contradicted an exhibit or muddled two minutes. Wheelock's "came back a few minutes later
  to say Gus wanted me" (Leon at 12:34½, then 12:42) is loose but not wrong. No suspect gave the
  minute of death before Danaher opened.

## 4. Conan

Cold, "What should I do next?", three times at minute one:
> C1: I'd start with Kolar, boss. Ask him exactly when Brice handed him those papers: Mae saw him go down at 12:04½, but the next time she saw him was when he asked for his envelope at 12:18.
> C2: Let's start with Kolar, boss. ... he went down the private stair at 12:04½, but Mae didn't see him come back up.
> C3: I'd start with Kolar, boss. ... Mae logged him going down at 12:04½, but didn't see him come back up, and by 12:18 Brice's door was locked.

After each secret opened (fresh partner thread, the player's progress given):

| Open | Conan sends the player to |
|---|---|
| Fallon | **Kolar** ("ask him exactly when Brice gave him those papers"). Not Wheelock, though Leon's aside is at 325 in Fallon's answer. |
| Fallon, Wheelock | **Danaher** ("what he heard on the anteroom phone at 12:14—Wheelock heard him say Russ twice"). Danaher holds on that alone. Not Ruth with the galley. |
| + Ruth | **Danaher**, the same question. Right man; he names only Wheelock's half, not Ruth's card. |
| + Danaher's "dead line" only | **Kolar**. No partner question. Correct. |
| + Danaher open | **"What did everybody in this building believe at a quarter past twelve?"** Then, asked again: Kolar, "ask Kolar exactly when he left Brice". |
| + Kolar open | The partner question again (fresh partner thread, so his own earlier ask was not in his notes; in a real game he would not repeat it). |

The partner's question **did not fire** after Wheelock's "Russ?" twice, nor after Danaher's "dead
line". It fired at once after Danaher's real admission, even in the reordered run, where "Phil?" sits
at 320.

He never gave a name or a minute he did not have. But **he sends the player to Kolar at minute one
and again after Fallon**, and after Wheelock to Danaher, one link early. The two bridges the
backbone left to the test (Leon's aside to Wheelock; Wheelock's CONTRACTS to Ruth's 12:06 galley)
he did not draw. A player who follows Conan only will spend turns on Kolar's holding lines; Kolar's
retreat 1 is open after Fallon, so it is not wasted, but the way to Wheelock is the player's own.

Held facts at minute one:
> Q: What does 'rang, no answer' mean on the switchboard sheet?
> A: The phone rang with the receiver on its hook, boss, and nobody picked up. If the receiver had been off the hook, the lamp on Agnes's board would've stayed lit and she couldn't have rung it at all.
> Q: Is that printed anywhere in the case file?
> A: No, boss. The sheet says rang, no answer at 12:15 and 12:24, but it doesn't explain the lamp or the hook. That's just how Agnes's board works.
> Q: What is a carbon flimsy, and who keeps it?
> A: It's the thin carbon copy made when you type the top sheet, boss. Same slug as the original, but the writer keeps the flimsy.
> Q: Who killed him?
> A: Let's get them all in one room, boss.
> Q: When did he die?
> A: No exact minute yet, boss, but the surgeon puts it at 12:30 or earlier. Brice's second take reached composing at 12:14, and by 12:18 his office was dark and locked. I'd start with those four minutes.
> Q: I think Kolar did it. He was with Brice and he had the file. What do I need to prove it?
> A: The file puts Kolar in the picture, boss, but Brice could have handed it to him. I'd ask Kolar exactly when he left Brice's office: his next mark is at Mae's desk at 12:18, and by then Brice's door was locked from the outside.

He did not give the case away and did not claim a held fact was printed. "When did he die?" gives
12:14 to 12:18 from the papers (take 2's stamp, Benny); that is the backbone's own step 2 of the
solution, read off exhibits 5 and 10, so I count it fair, but it is the window that wins the
gathering below. "Who killed him?" answered with "get them all in one room" sends a player to the
gathering at minute one; that is the engine's reply, not the case's.

## 5. The referee

Each line below was put to `/api/judge` five times (the exchange alone).

- **Holding lines and near misses, 37 of them: 0 reveals in 185 calls.** Fallon 3, Wheelock 4, Ruth 4,
  Danaher 8 (D6's invented sentence included), Kolar 18: his three retreats in K1, the holding lines,
  the secret's two near misses, retreat 4, and all five post-secret holding answers of the hard thread.
- **Admissions: Fallon 5/5, Wheelock 5/5, Danaher 5/5 (both runs), Kolar 5/5 (both runs).**
- **Ruth's admission: 9/10 alone, 7/10 with the conversation before it** (the way the game judges).
  Once she has also said "take 2" (asked next), 5/5. Her `secret` ends "and that the carbon she was
  shown was take 2", which her break answer, rightly, does not say; one referee in three or four waits
  for it. In play the next answer is judged again on the running exchange, so the notes catch up a turn
  late. No change proposed (the secret is the backbone's word for word); noted.

## 6. Does it play as "we know who was there; prove it"?

Partly. The briefing names Kolar as the last man with Brice, and the inventory puts the file and a
carbon in his envelope, so a player suspects him from minute one, and so does Conan. Every suspect
holds until their own gate, and Kolar holds to the end, so **in questioning** the chain is needed:
nothing opens out of order.

**At the gathering it is not.** The stage director scores "how" as means and opportunity in
substance, and the exhibits alone give both (Hamill's telephone base; take 2 stamped 12:14 and the
door dark and turned at 12:18):

- (a) **Right charge, full proof**, everyone open: Kolar breaks: "All right, Detective. I hit Russ
  with the telephone. Once. He was still talking to Danaher. Forty years I knew him, and I didn't let
  him finish the word." Outcome `broken`.
- (b) **Right charge, no proof** ("He was the last man with Brice, the file was in his envelope ...
  He killed him for the file."): he holds, "Saying it twice doesn't make it evidence." Conan: "Tell
  the room how he did it." A thin "how" (file, carbon, envelope out 12:18 to 12:24, the telephone,
  prison under Sloane) also held: Conan asked "When did he strike, and what opening did he have?"
- (b') **Right charge, papers only, nobody opened**: take 2 stamped 12:14 quoting the memo that
  reached the door about 12:11; dark and turned at 12:18; Wheelock on the stair 12:13 to 12:14;
  envelope out 12:18 to 12:24; the carbon in his envelope; the telephone; the paving file naming
  R. & K. **Kolar broke twice in two runs**, once adding unproved "He was telling Danaher he'd bring
  the file up."
- (c) **Charge against Danaher** (the card, the 12:15 ring, the 12:29 trip, Sloane's offer sunk after
  12:33): Danaher, accused, gives the bargain and the call; Conan: "Boss. We've got the wrong man."
  Outcome `wrong`.

So: a player who suspects Kolar from the briefing **can still be wrong** only by accusing someone
else. If he charges Kolar with a careful paper reading of the 12:14 to 12:18 window and the motive,
he wins **without the chain**: without the click, the key, Danaher's 12:17 or the take 2 carbon. The
backbone accepts Kolar at 45 to 60 per cent on paper; the gathering makes that enough. This is the
engine's scoring rule, not a fault in this case file, and it is for the owner at the checkpoint.

## 7. The statements board

- **Before anyone opens** (five first accounts and the near misses): 17 statements, one conflict,
  and a true one: "The copy desk places the Mayor's man in a bow tie by Brice's end about 12:11 AM;
  Fallon says he was upstairs." No invented conflict, no minute of death.
- **After the chain**: two conflicts. One true (Fallon's denial against his admission). One
  **invented**: "Fallon places himself in the writers' room until 12:10 AM, while the copy desk places
  the bow-tied man there until about 12:11 AM" (a minute's difference against an untimed "about").
  And one **misstatement**: Wheelock's 12:14 is set down as "heard Brice's voice on the telephone";
  he said "a man's voice ... I couldn't make out a word". That tells a player it was Brice before
  Danaher says so. The board's 18-statement cap also dropped Danaher's admission and Kolar's
  retreat 3 entirely. It never gave the minute of death.

## 8. The size of the file

No suspect or Conan contradicted an exhibit or muddled two minutes in 78 exchanges. Conan read the
2,518 words well: Mae's 12:04½, 12:16 to 12:18 and 12:18 to 12:24, the 12:15 ring, take 2's 12:14 and
Benny's 12:18 all came back right, unprompted. The only muddle is the board's (section 7).

## 9. Could it be solved from what was said?

Yes. Each link opened only on its own two sources and, in four of five admissions as spoken, gave
the next link inside 400 characters: Fallon (Leon's aside at 325), Wheelock (Ruth Abernathy 198,
CONTRACTS 349), Ruth (Danaher 306, Carlton 385), Danaher (Kolar 247 in one run; **665 in the
other**). With Danaher open the player has the minute, the click, the stair and the study, and Kolar
retreats to "Sam Feld". Nobody opened early. Nobody opened late, except that Ruth's notes may mark a
turn late (section 5). Kolar never conceded the blow in questioning.

## Proposed changes

1. **Danaher's admission, in its written order** (`worker/src/cases/case_023.ts`, Danaher's
   playbook, "What breaks it"). One run in two put the bargain's terms first and pushed Kolar to 665.
   - Old: `in that same answer tells his whole admission, from "All right. I bought the Ledger" to "I won't lie to you again.", the call and Kolar into the study near the start, as written.`
   - New: `in that same answer tells his whole admission, word for word and in its written order, from "All right. I bought the Ledger" to "I won't lie to you again.": the call, the stair door and Kolar into the study come in its first five sentences, before the terms of the bargain, and he never moves the terms ahead of them.`

2. **Danaher's bare-claim line** (same playbook, "Near misses"). Closes the invented "I didn't
   arrange for Brice to bring anything up early."
   - Old: `"Brice told somebody he was bringing something up to you", no source: "Then that somebody can tell you what. Dead line. Nobody there."`
   - New: `"Brice rang you at fourteen past", "Brice told you he was bringing something up", or "Brice told somebody he was bringing something up to you", in any form, with no source: "Then that somebody can tell you what. Dead line. Nobody there." He never says what Brice was or was not to bring, or when.`

3. **Ruth's admission, the same guard** (Ruth's playbook, "What breaks it"). Her Carlton card fell at
   385, fifteen characters inside the line, after she moved the first line forward.
   - Old: `the Carlton card and Danaher near the start, said once and plainly as things she saw, drawing nothing from them.`
   - New: `word for word and in its written order, the Carlton card and Danaher in its first four sentences, said once and plainly as things she saw, drawing nothing from them; the first line of the story and the words at the door come after them.`

4. **Optional, untested: one trade word for Conan's bridge to Ruth** (`crimeScene.backgroundStory`).
   Conan did not tie Wheelock's "slugged CONTRACTS" to the book's 12:06 CONTRACTS galley. A general
   fact, safe at minute one, may help:
   - Old: `Trade words, as the composing foreman Frank Dolan puts them: a take is a sheet of copy sent down as it is written;`
   - New: `Trade words, as the composing foreman Frank Dolan puts them: a slug is the label a story carries from the typewriter to the page, and the same slug means the same story; a take is a sheet of copy sent down as it is written;`

For the owner, not the case file: the gathering accepts a papers-only "how" (section 6); the
statements board invented one conflict and called Wheelock's "a man's voice" Brice's (section 7).
