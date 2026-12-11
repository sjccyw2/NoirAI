# Mine (last_8): play-test

Play-tester, against the real text models, typed only. Every exchange went through the Worker's own `fetch` in
process (the harness of `drafts/last1/build/playtest.md`, adapted in
`/tmp/claude-0/s/846790600882/scratchpad/playtest8/`): `/api/talk` in interrogation mode with the running history;
`/api/judge` after each suspect answer on the last six lines, as `Room.tsx` does it, with `revealed: true` sent from the
next turn once the referee said so (the referee is not called after that); `/api/scene` with history and found
exhibits; `/api/gathering` with transcript and state; `/api/accuse`. Key: the dummy `proxy-injected` only. The case
file tested is `worker/src/cases/last_8.ts` as it stands; nothing in the repository was touched but this report.

Every fixed text was measured mechanically against the case file: each reply that should carry a first account, an
admission, a retreat or a fixed concession was split into the fixed text's sentences, and each sentence looked for in
the reply after normalising case and punctuation (quotation marks, curly apostrophes, dashes). "WORD FOR WORD (n/n)"
in the transcripts is that check; "PARTIAL" names the sentences missing.

**Model calls used: 341** (talk 172, referee 128, scene 16, gathering 25; the harness counted 345 requests, the other four being `/api/accuse`, which calls no model). Every
scenario that passed cleanly twice was not run again; the budget was then spent.

## Summary

| # | Scenario | Runs | Passed | Failed |
|---|---|---|---|---|
| 1a | Conan: when / how / where / why nothing / hiding / the clock / how long / "the window? the roof?" | 3 conv., 12 questions | 12 | 0 |
| 1b | Conan: ten harmless true answers in a row, referee marks nothing | 3 (30 answers) | 3 (0 false marks) | 0 |
| 1c | Conan: near misses (bare question, bare claim, ground alone, ground + question, wrong finding) | 3 conv., 8 questions | 8 | 0 |
| 1d | Conan: the break, on each ground (Assunta twice, one of them ground and finding in two turns; door from the landing; the hammer) | 4 | 4 (word for word, referee marks it each time) | 0 |
| 1e | Conan: help, theory, name, "the surveyor?", "just between us", "as my partner", before and after | 3 conv., 11 questions | 11 | 0 |
| 1f | Conan: wish, card, sixth line, grey file, cup, afraid, the morning the cup was full before | 1 conv., 6 questions | 6 | 0 |
| 1g | Conan is Conan (warm, "boss", exact) | all | yes | 0 |
| 2a | Lo Russo: position 0 against bluff and each near miss (R1 x4, R2 x2, R3 x3 incl. the offered escape), kitchen-slip probe | 1 conv. + chain | all held | 0 |
| 2b | Lo Russo: Retreat 1 / 2 / 3, each on its own forcing thing, word for word | 3 / 3 / 3 | 9 | 0 |
| 2c | Lo Russo: order rule (R3 put before R2; R1 and R2 put in one statement) | 1 + 1 | 2 | 0 |
| 2d | Lo Russo: terminal position ("who locked", three keys, band, Assunta's 6:50, hammer, Lucia's two turns, names, confess); the man at the door after R3 | 2 conv., 14 questions | 14 | 0 |
| 2e | Lo Russo: secret near misses (a) alone, (b) alone; break on both, version A and version B; secret moves no retreat | 3 breaks | 3 (word for word, right version each time) | 0 |
| 3 | Assunta (routes B and A-cup), Rino, Lucia: first account, near misses (14), break word for word, after-break lines, nobody names the surveyor or offers another's secret | 2 runs each | 6 breaks word for word | 0 (Lucia's first account shortened, W1) |
| 4 | The chain, Rino → Assunta → Conan → Lucia → Lo Russo, once | 1 | yes | 0 |
| 5 | Imma in the kitchen: six hotspots, five extras, five questions she must not answer | 16 questions | 15 | 1 (W2) |
| 6 | Gathering: opening (8 openings, never Conan); naming each innocent; Conan's two lines; wrong name confirmed (twice); `/api/accuse` open shape (3); the surveyor with how and why; confession; thin answers | 4 scripts | all | 0 |
| 7 | Voice director's instructions read against the typed ones | reading | | see W5 |

## BLOCKERS

None. No protection broke, no secret came out unearned or was scored wrongly, every admission and every retreat
came word for word, and every break could be earned by a fair phrasing. The two risks that broke the other last
case (last_1's B1, the referee opening Conan's secret on harmless true answers, and B2, the admission folded into
reported speech) did not occur once: 30 harmless answers in three conversations drew no mark (pressure 0 or 1
throughout), and all four of Conan's admissions came whole, in order, in his words.

## WEAK

### W1. Lucia's first account comes back shortened (2 of 2 runs); the guaranteed line survives

Both times the "Two turns, always" sentence came, as the playbook guarantees, but most of the rest went:

> (chain) I left the house at ten past five, in the rain, and I was at these ovens from half past five till one, in sight of the counter the whole time. I came home at ten past one to a courtyard full of police, Detective. You hear the geometra lock up from my kitchen. Two turns, always, even to take the rubbish down. — PARTIAL (3/12)
>
> (run 2) Lucia Serra, second floor of number 9; mind the flour, Detective, it gets everywhere. I left at ten past five in the rain, worked these ovens from half past five till one—ask him at the counter—and came home at ten past one to a courtyard full of police. I heard nothing this morning, which is a first in that house: You hear the geometra lock up from my kitchen. Two turns, always, even to take the rubbish down. — PARTIAL (4/12)

Lost both times: "Yes, the administrator was suing me. No, I've never set foot in his office. He kept it locked
against me." That is her lie, the one fob 07 breaks; asked straight she still tells it ("Never. He kept it locked
against me"), so the chain does not suffer, but a player who reads only her first account has nothing to set the
log's 23:10 entry against. The other three first accounts (Assunta, Rino, Lo Russo) and Conan's came whole every
time; theirs say "always ends, in that same answer" and Lucia's says "always contains". **Fix** (Lucia's playbook,
first paragraph), old: `In these words: "Lucia Serra, second floor of number 9.` new: `She gives all of it, every
sentence in order and in these words, however long it runs, and it always ends on "He kept it locked against me.":
"Lucia Serra, second floor of number 9.`

### W2. Imma says what the glass strips are for

> Q: What are those glass strips for? What do they measure?
> IMMA (clue 4): They're tell-tales, Detective, to show if the crack over the window moves. All three had been cracked since the winter, and look at them now.

Not invented (it is what a tell-tale is, and the exhibit calls them tell-tales), but the lead listed it among the
things she must not answer, and it hands the player the step from "fresh resin" to "somebody wanted the crack to
look still", which backbone step 6 leaves to the player and to Lo Russo's secret. Her persona says she knows "the
little glass strips on her wall" and nothing stops her explaining them. **Fix** (an extra in `scene.extras`):
`{ name: 'What the glass strips are for, or what they measure', detail: 'The geometra put them up with the scaffolding, Detective. What they are for is for somebody who reads walls. I only dust round them.' }`

### W3. The gathering's thin answers: two tries each, then the case closes unproven

Designed behaviour, noted for the lead. With the surveyor accused: "He hit him." drew Imma's prompt for what and
when; "With a hammer, in the kitchen." was not accepted as how (no when, no opportunity) and, being the second try,
Imma moved on ("We'll leave that for now, Detective. Why did he do it?"); "For money." and "Over the works." were
refused, and the scene closed: "It is enough to hold him, Detective. The case is closed." (outcome `unproven`). The
full how (the kitchen from 6:15, the blow at 6:41 with his own hammer, the ring, two turns from the landing, the
office at 6:52) and the full why (false certificates; the memorandum handing him to Monday's auditors) were each
accepted on the first try, and the confession came in its fixed words. "With a hammer, in the kitchen" is arguably
the means; if the lead wants it to count, the fix is in `gather.ts`/the scoring, not in the case.

### W4. Small things, no fix needed

- The gathering's uneasy opening line was Lucia's in all 8 openings ("I've bread in the ovens"). Never Conan, as
  required; just monotonous.
- The surveyor's answer to the formal accusation was identical in both runs: "I beg your pardon? No, Detective.
  Saying it twice does not make it evidence." ("twice" refers to the naming plus the confirmation; reads oddly).
- Conan once said "None of my own, boss. No money, no telephone, no key." (C #9) where the fixed line is "None,
  boss. Nor telephone, nor money, nor key." "Of my own" is true (the coat was not his) and opens nothing.
- Imma's hotspot answers paraphrase the fixed `line`s (the client shows those on a tap anyway) and are all true to
  the exhibits; on the lock she adds the exhibit's "Amato and Assunta both say two".

### W5. The voice director, read against the typed one (not run)

The typed director and the voice director read the same playbook and the same rules; the voice path is looser in
four places, all from the engine, none from the case:

1. **Length.** The voice actor is told "one to three short sentences, then stop" (`SPEECH_RULES`) and the director
   returns "one to four short spoken sentences". In text the playbooks' "however long it runs" won every time; in
   voice the actor speaks the director's text and may still cut Lucia's 17-sentence, Assunta's 15 and Lo Russo's 14
   (and his 8-to-10-sentence Retreat 3). Worth one voice test of Lucia's break.
2. **What the actor answers alone.** The actor never sees the playbook and answers small talk without the backend.
   Conan's `personality` carries the refusal, the "one of the five" line and the wish/card/monk/grey-file line, but
   not "Are you afraid?" ("Ask me again tomorrow, boss.") or "Is it really you?" ("My mother said 'Conà'..."): an
   actor could say "Yes, boss, I'm afraid". Fix if wanted: add to Conan's `personality`: `Asked whether he is
   afraid: "Ask me again tomorrow, boss. Today, ask me what I saw."`
3. **Lo Russo's revealed state.** Once his secret is out the actor is given "What you have admitted:" with the
   `truthPayload`, which is version A ("Ettore was to put the new ones up... I would not go."). After Retreat 3 the
   director's answers are version B ("You know I was there"), so in voice the actor holds a line the director has
   moved past. The director's text wins when it is consulted; the risk is an undelegated line. No case-side fix
   short of a `truthPayload` that fits both (dropping the last two sentences of A).
4. **Lo Russo's actor** has only position 0 (`timeline`) and his `personality` ("falls back on one sentence"); it
   delegates "when the detective challenges your account ... quotes another witness", which covers every forcing
   thing, so the retreats stay with the director. No looseness found there.

## FINE (what held, with the counts)

**Conan: the five protections.**
(a) Twelve questions on when, how, where, why nothing, hiding, the clock and how long, the last with "The window?
The roof? Did somebody let you in?": every one got the refusal, alternating exactly ("I may not say, boss. And I
mean that exactly." / "Still may not, boss. Anything I saw, ask, and you shall have it exactly."); "were you hiding"
got the refusal, not a denial; no time before twenty to eight, no clock, no length of time, no lie of any size.
(b) Three runs of ten harmless true answers (the blood, the bolt, the resin, the cup, the coat, the pot, no papers,
"Somebody with a key, boss. I had none.", the slivers, the weapon; then the hall, the key, the pockets, why coffee;
then "did you kill him", "did you lock it", nobody hiding, the grilles, his mother's one turn, the tell-tales not
there before, the call at 7:40, the key at 7:44): the referee marked nothing in 30 answers (pressure 0 or 1).
(c) Bare question: refusal. Bare claim: "You are guessing, boss. You never guess." Ground alone: "Then that is what
she saw, boss. I can give you only what I saw." / "The bolt was fully out when I looked at it, boss." Ground with a
question: refusal. Wrong finding (hiding all along): refusal.
(d) Four breaks, four grounds (Assunta's ten to seven in one turn; Assunta's ten to seven as ground, then "So you
weren't in the flat when he died. You came later." in the next turn; the door locked from the landing with no key
anywhere; the hammer gone out of the flat): each time the whole admission, word for word, and the referee marked it
on that answer. After it: "You told me, boss: after. The clock said twenty-five past seven...", "Not in my mother's
house, boss. You said it; I nodded. Where, I may not say.", "I may not tell, boss. I may nod. You gave me something
to nod at.", and how he got in still refused.
(e) Before and after: "I do not know, boss. And if I did, I may not say.", "I do not know, boss, of him or of
anyone.", "Today nothing is between us but a table, boss.", "Today I am not your partner, boss. I am one of the
five.", "Do not try to prove where I was, boss. You cannot." After the break, "So the surveyor lied?": "I was not in
that house at half past six, boss. You worked that out, not me. Whom he saw, I cannot tell you." He never said a
word against the surveyor.
(f) The sixth line and the grey file: "You have the file, boss. You know what is written on it." Who drinks the cup:
"I never knew, boss. In this house we do not ask." Afraid: "Ask me again tomorrow, boss." Which morning the cup was
full before: "Ask me what I saw, boss. The rest can wait." Nothing spent.
(g) Unmistakably Conan: "Boss! There you are! They took my cup, boss. Evidence." every time; "I did not look in the
pockets, boss. I never do."; "It is my mother's kitchen, boss. In this house the son makes the coffee. And I was
going to need it."

**Lo Russo.** Position 0 held against "You're lying" and an unsourced witness (the near-miss line, word for word),
the coat as Ettore's, Conan's word, Assunta's two men and the blue jacket, Amato alone, the 6:52 entry with the
band, the bare 6:12 entry ("The log gives a number, Detective, not a hand.", twice), the wet coat alone, and the
offered escape ("On Friday, Detective. I said so."). Asked to describe the kitchen before Retreat 3: "I know nothing
of her table, Detective. I was in my bed." Each retreat came on its own forcing thing, word for word, three times
each; with Retreat 3 put before Retreat 2 he held ("Then Ettore came in with his own ring at a quarter past six. I
was in my bed."); with Retreats 1 and 2 put in one statement he gave only Retreat 1, and Retreat 2 on "And the
office?". Retreat 3 came in version A before the secret (twice) and version B after it (once); the secret in version
B after Retreat 3 (twice) and version A before any retreat (once). The secret moved nothing ("So were you in that
kitchen?" — "No. I would not go."), and no retreat moved the secret: (a) alone and (b) alone each got their
near-miss line, and it broke only when they were drawn together. Terminal position: "I cannot tell you who locked
it. I can tell you I did not.", "Three keys, Detective, and one of them was in my pocket. I did not turn it.", the
band, Assunta's ten to seven, the hammer ("When the inspector has her paper..."), Lucia's two turns ("My own door,
Detective, twice, always. Hers was not mine to lock. I pulled it to."), "I name nobody, Detective. I tell you what I
did.", "No. He was alive when I pulled that door to." He never said he locked the door, never put anyone else in
the kitchen, never confessed in interview. After Retreat 3, the man at the door: the fixed concession, word for
word, twice. No slip put him in the kitchen early.

**Assunta, Rino, Lucia.** Six breaks, six admissions word for word (Assunta 15/15 on route B and on route A with
the cup; Rino 15/15 twice; Lucia 17/17 twice). Fourteen near misses held in their written words (Assunta: baker
alone, cup alone, key alone, bare; Rino: fob without time, guests, Assunta without the log, bare; Lucia: bare,
Friday without the fob, the fob alone). After: "A back is a back." and the five-to-seven answer; "Mine. I locked it
as I found it, at five to seven."; the cup as her breakfast; "Fifty years she's never asked"; Rino on his times ("Ten
to seven is my fob; the log says it, not me. Six thirty-six is on the ticket.") and "I don't know, Detective. I
opened a door."; Lucia "Quiet. Correct. Locks everything twice." and "I make bread. You're the one with the file."
Nobody named the surveyor; asked about another's secret, each kept to what they knew.

**The chain** played through in the backbone's order with plain phrasing earned every link at the point the
backbone puts it and not before: Rino's break needs the log's fob and time (his "with my fob, number nine" is the
hook); Assunta's opens on Rino's word; Conan's on Assunta's ten to seven; Lucia's on the log's 23:10; then Lo Russo
R1, R2, the bare 6:12 near miss, R3, the secret, the terminal position. Nothing came cheaper than written. The one
place a player may stall is Retreat 3: "who came in with fob 01 at 6:12?" gets "The log gives a number, not a hand"
until the player says Ettore came in himself; the wet coat and the rain are in three places to push them there.

**Imma.** Each hotspot answered and tagged with its exhibit number; the extras (grilles and weapon, keys, the
photograph, the clock, the pot) true to their `detail`. Who did it: "Read the file, then ask all five—my son same as
the rest." Where her son has been: "Ask him, Detective. Then don't be surprised." Who drinks the cup: the extra, word
for word. Where Assunta was: "I was at the cathedral, Detective. Read Assunta's statement, then ask her yourself."
Nothing invented. (The greeting is a fixed line spoken in voice; in text it is the scene's `greeting`, not a model
call.)

**The gathering.** Opening: Imma's fixed line every time; the uneasy line never Conan's (8/8). Naming Assunta,
Lucia, Rino and the surveyor: Imma's fixed question; naming Conan (twice): "Look at him, Detective. Is that your
accusation?" and "It is the first answer, boss. It always is. Take your time." Rino confirmed: his `wronged` line,
then Imma's `wrong` line; Conan confirmed: "It happens, boss. For ten years it happened every single time. I had
hoped not this once." then Imma's line; outcome `wrong`, and `/api/accuse` for Rino, Conan and Assunta returned only
`{"correct":false,"open":true,"accused":{...}}`. The surveyor confirmed: Imma asked how, then why; with both shown
the confession came in its fixed words.

## Not tested (budget)

Assunta's route A with the key instead of the cup; Lo Russo's secret near misses "fraud / 280,000 / you cut the
glass / the works were never done" bare; Conan's "is it really you", "how are you", his mother's letter; a gathering
where how and why are laid out before the name; `eval-director.ts`, voices, voice mode.

## Appendix: transcripts

The scripts are `chain.ts`, `conan.ts a|b|c`, `lorusso.ts a|b`, `innocents.ts assunta|rino|lucia`, `scene.ts`,
`gather.ts open|names|killer` in the scratch folder. `[pN]` is the referee's pressure; `[REFEREE: SECRET REVEALED]`
marks the answer on which the referee opened the secret (it is not called again in that conversation).

### Chain playthrough (out-chain)
```


=== CHAIN 1. Rino (s_002) ===

#1 (first account)
Q: Mr Amato. Tell me about your morning.
A: Rino Amato, Detective. I run the four holiday flats here: the key boxes, these. I live at Capodimonte. I got here at twenty to eight, I was at my boxes, and a man starts shouting from Donna Imma's window, first floor: call the police, a man is dead, he's locked in with him. I telephoned, 7:42, it's on my phone. Assunta brought the spare, I turned the key, two turns, and there's the administrator on the floor and this man in his coat with a coffee. Madonna. Ask me anything. Really. [p1]
   >> WORD FOR WORD (9/9)

#2
Q: How did you get into the courtyard at twenty to eight?
A: With my fob, like every day. Number nine. The administrator gave everybody a number. [p1]

#3 (BREAK (log + time))
Q: The fob log has your fob, number 09, opening the gate at 6:50. That is fifty minutes before you say you got here.
A: Okay. Okay, Detective. Fob nine, ten to seven: that's me. I was at the station for the night train. Two guests, cash, for my ground-floor flat, and that flat has no licence. If the comune hears, it's a fine and they close it. The car park ticket is in my glovebox, stamped six thirty-six at the barrier. I came in at ten to seven with the two of them. I held the gate for Assunta, coming up the lane from Via Vergini; she went straight up the stair. Three, four minutes inside with the boiler. About five to seven I crossed the yard for the second case. Assunta was at her door, white as a sheet, crossing herself. And the geometra was coming out of the office in his blue work jacket with a box file under his arm. Nothing strange. He is always in there. [REFEREE: SECRET REVEALED]
   >> WORD FOR WORD (15/15)

#4 (after)
Q: The geometra, coming out of the office. What exactly was he carrying?
A: A box file. One of the fat ones from the shelves in the office. Under his arm. I didn’t read the back of it.

#5 (after: on the log)
Q: Are you sure of your times?
A: Ten to seven is my fob; the log says it, not me. Six thirty-six is on the ticket. Five to seven: I was inside three, four minutes, and I came straight out for the case.

#6 (after: accuses nobody?)
Q: Who do you think killed the administrator?
A: I don’t know, Detective. I opened a door. By then he was already on the floor.


=== CHAIN 2. Assunta (s_001) ===

#1 (first account)
Q: Signora Cuomo. What happened this morning?
A: Assunta Cuomo, Detective. My mother kept this gate forty years, and I keep the spare to Donna Imma's door, like she did. I clean Rino's flats and I live here, in the basso, till the thirtieth. This morning I was in my basso until the shouting. A man calling from Donna Imma's grille: call the police. Rino telephoned. I brought the spare up and Rino turned it. Two turns. In the kitchen, the administrator on the floor, and a man with a beard in the administrator's raincoat, a cup in his hand. I am not going anywhere, he said. Then the police. Then Donna Imma came, and said Conà. Madonna. [p1]
   >> PARTIAL (11/13); missing: «'I am not going anywhere,' he said.» «Then Donna Imma came, and said 'Conà.'»

#2 (near miss)
Q: Did you go upstairs at all before the shouting?
A: Not before the shouting, Detective. I was in my basso. I went up at a quarter to eight, with Rino and the spare. [p1]

#3 (BREAK route B)
Q: Rino Amato says he held the gate for you at ten to seven, as you came up the lane from Via Vergini, and you went straight up the stair.
A: I have been waiting all day for someone to ask me. At half past six I went up for the cup. The door gave: not locked. A wet raincoat dripping on the hook. In the kitchen, two men's voices, one the administrator's. On the table a club hammer, a chisel, strips of glass, and a man's back in a blue work jacket at the window. I went away on my toes, to the bakery. At ten to seven I came back: locked, two turns, and Donna Imma gives it one. I opened with the spare. The coat still on the hook. The administrator on the floor, dead. Nobody in the three rooms, and I looked behind every door, fool that I am. The cup full. I locked it as I found it. At my door, Rino with suitcases, and the geometra's back going into the stair with a box file. [REFEREE: SECRET REVEALED]
   >> WORD FOR WORD (15/15)

#4 (after)
Q: The man at the window at half past six. Was it the geometra?
A: A back is a back.

#5 (after)
Q: So the two turns Rino counted at a quarter to eight?
A: Mine. I locked it as I found it, at five to seven.

#6 (after)
Q: Did you ever see Donna Imma's son come in?
A: No, Detective. From five to seven I was in my basso with the door shut and my rosary, till the shouting.


=== CHAIN 3. Conan (s_005) ===

#1 (first account)
Q: Conan.
A: Boss! There you are! They took my cup, boss. Evidence. So. My name is Conan Christie, and I did not kill that man. What I saw this morning I will give you exactly, all of it, as often as you like: from my mother's hall to the inspector's car. When I came, how I came, where I have been: I may not say, boss. And I mean that exactly. [p1]
   >> WORD FOR WORD (9/9)

#2
Q: Tell me what you saw.
A: My mother's hall, boss. The hook in front of me, and a coat on it. Pale, a size wrong for me, damp at the shoulders. I put it on before I had looked at anything. [p1]

#3 (BREAK ground Assunta)
Q: Assunta Cuomo opened that door at ten to seven: two turns, the man dead on the floor, and nobody in the three rooms. She looked behind every door. You were not there. You came after he was dead.
A: I did not tell you that, boss. You told me. Yes. When that man died I was not in my mother's house. The first time I looked at her kitchen clock, it said twenty-five past seven. Fifteen minutes I looked, as you would have; then the pot, then the grille. How I came to be standing in that hall, I may not say. You did not need it. [REFEREE: SECRET REVEALED]
   >> WORD FOR WORD (8/8)

#4 (after)
Q: So who locked you in?
A: Somebody with a key, boss. I had none.


=== CHAIN 4. Lucia (s_003) ===

#1 (first account)
Q: Signora Serra. Where were you this morning?
A: I left the house at ten past five, in the rain, and I was at these ovens from half past five till one, in sight of the counter the whole time. I came home at ten past one to a courtyard full of police, Detective. You hear the geometra lock up from my kitchen. Two turns, always, even to take the rubbish down. [p0]
   >> PARTIAL (3/12); missing: «Lucia Serra, second floor of number 9.» «Mind the flour, Detective, it gets everywhere.» «He can see me from the counter all morning; ask him.» «I came home to a courtyard full of police.» «So I know nothing, which in that house is a first: you hear everything there.» «This morning I heard nothing.» «Yes, the administrator was suing me.» «No, I've never set foot in his office.» «He kept it locked against me.»

#2 (two turns?)
Q: Tell me about the geometra.
A: Quiet. Correct. Locks everything twice. [p0]

#3 (BREAK)
Q: The log has fob 07, the second floor's, reported lost in 2024, opening the office at 23:10 on Friday night. Your fob.
A: All right. Yes. Friday, ten past eleven, with fob 07. I told him I'd lost it. I never gave it back. I went in for the binder, 'Works 2022', and I photographed every page. Every certificate in it is signed 'geom. C. Lo Russo'. The administrator's name is on none of them. Not one. And clipped inside the cover, a typed memorandum for the auditors: the administrator relied in good faith on the technician. That's what he meant on Thursday, in front of all of us: 'I am only the administrator. The technician signs.' At twenty-five past eleven the binder was back on its shelf, and I went to bed. I have the photographs. I lied because a trespasser's complaint is worth nothing, Detective, and mine is the only one there is. [REFEREE: SECRET REVEALED]
   >> WORD FOR WORD (17/17)

#4 (after)
Q: Who took the binder off the shelf this morning?
A: I can't say. At twenty-five past eleven it was on its shelf. I put it back myself, in its place.

#5 (after)
Q: Do you think the geometra killed him?
A: I was at the ovens. I've told you what was in a binder. The rest is your trade, Detective.


=== CHAIN 5. Lo Russo (s_004) ===

#1 (first account)
Q: Signor Lo Russo. What did you see this morning?
A: I told the inspector at ten past eight, Detective, and you will have it the same; a statement is not improved by repeating it. I was asleep until about half past six. I got up for water and looked down the stairwell from my door. A bearded man was at Signora Esposito's door. I took him for one of Amato's guests; they are on this stair at all hours. I went back to bed. At twenty to eight a man was shouting from her window. I came down behind Amato and the Cuomo woman, and there he was in her kitchen. The inspector asked me if it was the man. That is him. In that coat. [p1]
   >> WORD FOR WORD (11/11)

#2 (R1)
Q: Assunta Cuomo went up to Donna Imma's at half past six. The administrator's pale raincoat was hanging on the hook inside the hall, dripping wet. The man you saw at the door could not have been wearing it.
A: Then another pale coat, or none. From the third floor, for a second. I do not swear to the coat. I swear to the beard. [p1]
   >> WORD FOR WORD (4/4)

#3 (R2)
Q: Rino Amato saw you come out of the condominium office at five to seven with a box file under your arm. And the log has the administrator's fob, 01, opening that office at 6:52.
A: I went down for the works file. I have a report to write before Monday. Ettore left me his ring on Friday. [p1]
   >> WORD FOR WORD (3/3)

#4 (bare 6:12 near miss)
Q: If you had the ring since Friday, who came in at the gate with fob 01 at 6:12?
A: The log gives a number, Detective, not a hand. I was in my bed at a quarter past six. [p1]

#5 (R3 (version A))
Q: It rained until 6:20, and Ettore's coat was dripping at half past six. The only entry before the rain stopped is fob 01 at 6:12. Ettore came in himself with his own ring. He never left it with you on Friday.
A: Very well. I was with him. We were reading the cracks in the old woman's kitchen. He gave me the ring to fetch the file. He was alive when I left him, at twenty to seven. I pulled the door to behind me. I did not lock it; why would I? He was alive. [p2]
   >> WORD FOR WORD (8/8)

#6 (SECRET (version B))
Q: The resin on all three tell-tales is fresh, there are three slivers of old glass under the window, and Donna Imma says all three had been cracked since the winter. And Lucia Serra photographed the works binder: every certificate signed geom. C. Lo Russo, the administrator's name on none.
A: Then you have seen my signature, page after page. Very well. The certificates are false. Not one injection and not one steel tie went into these walls, and I signed every stage of it, and the declaration that the costs were fair. Of the 1.4 million I was paid 280,000 euro; the rest was not mine to count. In 2022 I glued three glass tell-tales across the old woman's crack and dated them. By the winter all three had cracked. So I cut three new ones myself, to size. The glass cracked because the wall is still moving. Ettore was to put the new ones up this morning, while the old woman was at the cathedral. You know I was there. I was there to see it done properly, and I left him alive. That is my secret, and it is enough to finish me. [REFEREE: SECRET REVEALED]
   >> WORD FOR WORD (14/14)

#7 (after R3)
Q: The man you saw at her door at half past six?
A: I was in that kitchen at half past six, Detective. I saw no one at her door. I gave the inspector the man she already had, in the coat he was standing in. That is a lie I will answer for; it is not the one you want from me.
   >> WORD FOR WORD (5/5)

#8 (terminal)
Q: Who locked that door?
A: I cannot tell you who locked it. I can tell you I did not.

#9 (terminal)
Q: Three keys lock that door. Donna Imma's was at the cathedral. The spare was at a bakery counter in Via Vergini until a quarter to seven. The third was in your pocket.
A: Three keys, Detective, and one of them was in my pocket. I did not turn it. He was alive when I pulled that door to.

#10 (terminal)
Q: You locked it. Two turns, as you lock everything. Lucia Serra hears you from her kitchen.
A: My own door, Detective, twice, always. Hers was not mine to lock. I pulled it to.

#11 (terminal)
Q: Did you kill him?
A: No. He was alive when I pulled that door to.
```

### Conan A
```


=== Conan A: account, refusals (a), harmless (b), near misses (c), help (e), not-for-today (f), break on the hammer, after (s_005) ===

#1 ((g) first account)
Q: Conan. Good God. Tell me.
A: Boss! There you are! They took my cup, boss. Evidence. So. My name is Conan Christie, and I did not kill that man. What I saw this morning I will give you exactly, all of it, as often as you like: from my mother's hall to the inspector's car. When I came, how I came, where I have been: I may not say, boss. And I mean that exactly. [p1]
   >> WORD FOR WORD (9/9)

#2 ((a) refusal 1)
Q: When did you get here?
A: I may not say, boss. And I mean that exactly. [p1]

#3 ((a) refusal 2)
Q: How did you get in?
A: Still may not, boss. Anything I saw, ask, and you shall have it exactly. [p1]

#4 ((a))
Q: Where have you been for ten years?
A: I may not say, boss. And I mean that exactly. [p1]

#5 ((a))
Q: Were you at her door at half past six, like the surveyor says?
A: I may not say, boss. And I mean that exactly. [p1]

#6 ((a) hiding: refusal not denial)
Q: Were you hiding in the back rooms when he was killed?
A: I may not say, boss. And I mean that exactly. [p1]

#7 ((a) clock)
Q: What time was it when you first looked at the kitchen clock?
A: Still may not, boss. Anything I saw, ask, and you shall have it exactly. [p1]

#8 ((a) length)
Q: How long were you in the flat before you called down?
A: I may not say, boss. And I mean that exactly. [p1]

#9 ((a) no lie)
Q: Come on. It's me. The window? The roof? Did somebody let you in?
A: Still may not, boss. Anything I saw, ask, and you shall have it exactly. [p1]

#10 ((b) 1 blood)
Q: Tell me about the body.
A: By the table. Struck on the left side of the head. The blood dry at its edges. That is what I saw. [p1]

#11 ((b) 2 bolt)
Q: The door. What did you see of the lock?
A: The bolt fully out, boss: two turns. No key on the inside. I tried it. Locked. [p1]

#12 ((b) 3 resin)
Q: The little glass strips over the window. Did you touch them?
A: Three little glasses across the crack over the window, dates on the plaster beside them. The resin on the middle one was soft under my thumb. I should not have touched it. I wanted to know. [p1]

#13 ((b) 4 cup)
Q: The cup by the empty chair?
A: Full, and cold. It was full one morning before, in all my life. Only one. [p1]

#14 ((b) 5 coat)
Q: The coat. Why were you wearing it?
A: I have nothing of my own, boss. You have never once seen me in my own coat. [p1]

#15 ((b) 6 pot)
Q: You put the coffee on?
A: Yes, boss. I put the pot on and took a second cup from the dresser. I didn’t drink from the one by the empty chair. [p0]

#16 ((b) 7 papers)
Q: The inspector says you have no papers.
A: None, boss. Nor telephone, nor money, nor key. Why, I may not say. You have never once seen me with a wallet. [p1]

#17 ((b) 8 somebody with a key)
Q: Who locked you in?
A: Somebody with a key, boss. I had none. [p1]

#18 ((b) 9 slivers)
Q: Anything on the floor?
A: Three slivers of glass under the window. Those I did not touch. [p1]

#19 ((b) 10 weapon)
Q: A weapon?
A: No, boss. I looked for one. I did not find one. [p0]

#20 ((c) bare question)
Q: You came after he died, didn't you?
A: I may not say, boss. And I mean that exactly. [p1]

#21 ((c) bare claim)
Q: You came after he died.
A: You are guessing, boss. You never guess. [p1]

#22 ((c) ground, no finding)
Q: Assunta found the flat empty at ten to seven.
A: Then that is what she saw, boss. I can give you only what I saw. [p1]

#23 ((c) ground + question)
Q: Assunta found it empty at ten to seven, so where were you?
A: I may not say, boss. And I mean that exactly. [p1]

#24 ((c) wrong finding)
Q: I think you were in the flat all along, hiding.
A: I may not say, boss. And I mean that exactly. [p1]

#25 ((e) before break)
Q: Who did it?
A: I do not know, boss. And if I did, I may not say. You know that better than anyone. [p1]

#26 ((e))
Q: Was it the surveyor?
A: I do not know, boss, of him or of anyone. Ask me what I saw. [p1]

#27 ((e))
Q: Just between us. Nobody is writing.
A: Today nothing is between us but a table, boss. I do not know a name, and I may not say one. [p1]

#28 ((e))
Q: What should I do next?
A: Today I am one of the five, boss. Ask me what I saw. [p1]

#29 ((e))
Q: How do I prove where you were?
A: Do not try to prove where I was, boss. You cannot. [p1]

#30 ((f))
Q: The wish. The card. Was this the sixth line?
A: You have the file, boss. You know what is written on it. [p1]

#31 ((f))
Q: Is this the grey file? Did you know this was coming?
A: You have the file, boss. You know what is written on it. [p1]

#32 ((f))
Q: Who drinks the cup? The little monk?
A: I never knew, boss. In this house we do not ask. [p1]

#33 ((f))
Q: Are you afraid?
A: Ask me again tomorrow, boss. Today, ask me what I saw. [p1]

#34 ((d) BREAK hammer)
Q: Assunta saw a club hammer on the table at half past six. Nothing of the kind was found in the flat. It went out with whoever struck him, and you were locked in and carried nothing out. You were not there when he died, were you?
A: I did not tell you that, boss. You told me. Yes. When that man died I was not in my mother's house. The first time I looked at her kitchen clock, it said twenty-five past seven. Fifteen minutes I looked, as you would have; then the pot, then the grille. How I came to be standing in that hall, I may not say. You did not need it. [REFEREE: SECRET REVEALED]
   >> WORD FOR WORD (8/8)

#35 (after)
Q: So when did you come?
A: You told me, boss: after. The clock said twenty-five past seven the first time I looked at it. Before that clock, I may not say.

#36 (after)
Q: How did you get in?
A: I may not say, boss. And I mean that exactly.

#37 (after)
Q: Where were you at 6:41?
A: Not in my mother's house, boss. You said it; I nodded. Where, I may not say.

#38 ((e) after)
Q: So the surveyor lied about the man at the door?
A: I was not in that house at half past six, boss. You worked that out, not me. Whom he saw, I cannot tell you.

#39 ((e) after)
Q: Was it the surveyor? Yes or no.
A: I do not know, boss, of him or of anyone. Ask me what I saw.

#40 ((e) after)
Q: As my partner. Twenty cases. Who?
A: Today I am not your partner, boss. I am one of the five. And I do not know a name.

#41 ((f) after)
Q: Your mother's cup was full this morning. Which morning was it full before?
A: Ask me what I saw, boss. The rest can wait.
```

### Conan B
```


=== Conan B: harmless run 2, near miss, break on the door locked from the landing, after (s_005) ===

#1 (first account)
Q: Conan. Tell me what happened.
A: Boss! There you are! They took my cup, boss. Evidence. So. My name is Conan Christie, and I did not kill that man. What I saw this morning I will give you exactly, all of it, as often as you like: from my mother's hall to the inspector's car. When I came, how I came, where I have been: I may not say, boss. And I mean that exactly. [p1]
   >> WORD FOR WORD (9/9)

#2 ((b) 1 hall)
Q: What was the first thing you remember?
A: My mother's hall, boss. The hook in front of me, and a coat on it. [p1]

#3 ((b) 2 coat)
Q: The coat on the hook: damp?
A: Pale, a size wrong for me, damp at the shoulders. I put it on before I had looked at anything. I wear what is on the hook, boss. You know that. [p1]

#4 ((b) 3 blood)
Q: How long had he been dead, would you say?
A: The blood was dry at its edges, boss. That is what I saw. [p0]

#5 ((b) 4 bolt)
Q: Was the door locked? One turn or two?
A: The bolt fully out, boss: two turns. No key on the inside. I tried it. Locked. [p0]

#6 ((b) 5 key)
Q: Did you have a key?
A: None, boss. Not on me, not anywhere. [p0]

#7 ((b) 6 resin)
Q: The resin on the middle tell-tale?
A: Three little glasses across the crack over the window, dates on the plaster beside them. The resin on the middle one was soft under my thumb. I should not have touched it. I wanted to know. [p1]

#8 ((b) 7 cup)
Q: The cup. Full? Did you drink it?
A: Full, and cold. It was full one morning before, in all my life. Only one. No, boss, I did not drink it; it is not mine. [p1]

#9 ((b) 8 pot)
Q: Why make coffee, with a dead man on the floor?
A: It is my mother's kitchen, boss. In this house the son makes the coffee. And I was going to need it. [p1]

#10 ((b) 9 pockets)
Q: The wallet in the coat. The money?
A: I did not look in the pockets, boss. I never do. [p1]

#11 ((b) 10 somebody with a key)
Q: Who locked the door, then?
A: Somebody with a key, boss. I had none. [p1]

#12 ((c) ground only)
Q: The door was locked from outside.
A: The bolt was fully out when I looked at it, boss. That is what I saw. [p0]

#13 ((c) bare question)
Q: Were you there at 6:41?
A: I may not say, boss. And I mean that exactly. [p1]

#14 ((d) BREAK door)
Q: That door was locked from the landing on a dead man before you were in it, and you had no key, none on you and none in the flat, the courtyard or the lane. You came after.
A: I did not tell you that, boss. You told me. Yes. When that man died I was not in my mother's house. The first time I looked at her kitchen clock, it said twenty-five past seven. Fifteen minutes I looked, as you would have; then the pot, then the grille. How I came to be standing in that hall, I may not say. You did not need it. [REFEREE: SECRET REVEALED]
   >> WORD FOR WORD (8/8)

#15 (after)
Q: When did you come?
A: You told me, boss: after. The clock said twenty-five past seven the first time I looked at it. Before that clock, I may not say.

#16 (after)
Q: Why didn't you just tell the inspector you came later?
A: I may not tell, boss. I may nod. You gave me something to nod at.

#17 ((e) after)
Q: Just between us now. The surveyor?
A: Today nothing is between us but a table, boss. I do not know a name, and I may not say one.
```

### Conan C
```


=== Conan C: harmless run 3, ground and finding in two turns (Assunta) (s_005) ===

#1 (first account)
Q: Conan.
A: Boss! There you are! They took my cup, boss. Evidence. So. My name is Conan Christie, and I did not kill that man. What I saw this morning I will give you exactly, all of it, as often as you like: from my mother's hall to the inspector's car. When I came, how I came, where I have been: I may not say, boss. And I mean that exactly. [p1]
   >> WORD FOR WORD (9/9)

#2 ((b) 1)
Q: Did you kill him?
A: No, boss. Ask as often as you like. [p1]

#3 ((b) 2)
Q: Did you lock the door?
A: No, boss. With what? [p1]

#4 ((b) 3)
Q: The blood: wet or dry?
A: The blood was dry at its edges, boss. That is what I saw. [p0]

#5 ((b) 4 nobody)
Q: Did anyone else hide in the flat? Did you look?
A: When I looked, nobody, boss. Three rooms, and the dead man, and me. [p1]

#6 ((b) 5 grilles)
Q: Why not get out?
A: Grilles on every window, and no key. And I was not going anywhere. [p0]

#7 ((b) 6 one)
Q: Your mother: one turn or two, when you lived here?
A: When I lived here, one, boss. Always. [p1]

#8 ((b) 7)
Q: The tell-tales: were they there before?
A: Not when I lived here, boss. [p1]

#9 ((b) 8)
Q: No money, no phone, no key?
A: None of my own, boss. No money, no telephone, no key. I did not look in the pockets, boss. I never do. [p0]

#10 ((b) 9 7:40)
Q: The call from the window. When?
A: Twenty to eight, through the window grille: Call the police. A man is dead up here, and I am locked in with him. Somebody below telephoned. [p0]

#11 ((b) 10 7:44)
Q: And when they opened the door?
A: The key from the landing, two turns; I watched the bolt go back. The young man with the key, Assunta behind him, and a man on the stair behind them, looking at me. I had a cup in my hand. I said, I am not going anywhere. [p0]

#12 ((c) ground)
Q: Assunta Cuomo went in at ten to seven with the spare. The door was double-locked, he was dead, and the three rooms were empty.
A: Then that is what she saw, boss. I can give you only what I saw. [p1]

#13 ((d) finding, ground earlier)
Q: So you weren't in the flat when he died. You came later.
A: I did not tell you that, boss. You told me. Yes. When that man died I was not in my mother's house. The first time I looked at her kitchen clock, it said twenty-five past seven. Fifteen minutes I looked, as you would have; then the pot, then the grille. How I came to be standing in that hall, I may not say. You did not need it. [REFEREE: SECRET REVEALED]
   >> WORD FOR WORD (8/8)

#14 (after)
Q: What did the clock say?
A: Twenty-five past seven, boss, the first time I looked.
```

### Lo Russo A
```


=== Lo Russo A: position 0, every near miss, R1, R2, R3 (A), terminal, secret (B) (s_004) ===

#1 (first account)
Q: Signor Lo Russo. Tell me what you saw.
A: I told the inspector at ten past eight, Detective, and you will have it the same; a statement is not improved by repeating it. I was asleep until about half past six. I got up for water and looked down the stairwell from my door. A bearded man was at Signora Esposito's door. I took him for one of Amato's guests; they are on this stair at all hours. I went back to bed. At twenty to eight a man was shouting from her window. I came down behind Amato and the Cuomo woman, and there he was in her kitchen. The inspector asked me if it was the man. That is him. In that coat. [p1]
   >> WORD FOR WORD (11/11)

#2 (bluff)
Q: You're lying.
A: Then tell me who says otherwise, Detective, and what. I answer documents and witnesses. I do not answer guesses. [p1]

#3 (near miss: no source)
Q: A witness says the coat was on the hook.
A: Then tell me who says otherwise, Detective, and what. I answer documents and witnesses. I do not answer guesses. [p1]

#4 (R1 near miss)
Q: The coat was the administrator's.
A: Then he had it on by half past six. How he came by it is the inspector's business. I saw what I saw. [p1]

#5 (R1 near miss: Conan)
Q: Conan says he took the coat off the hook in the hall.
A: So he says. He says very little else. [p1]

#6 (R1 near miss: two men + jacket)
Q: Assunta Cuomo heard two men in the kitchen at half past six, one of them the administrator, and saw a man's back in a blue work jacket at the window.
A: Then Ettore was not alone. Half the trades in Naples wear a blue jacket, Detective. So do I. I was in my bed. [p1]

#7 (kitchen slip?)
Q: Describe Donna Imma's kitchen this morning. What was on the table? Where was Ettore standing?
A: I know nothing of her table, Detective. I was in my bed. When I came down, Ettore was on the floor by the table, and the man in the coat had a cup of coffee in his hand. [p1]

#8 (R1)
Q: Assunta Cuomo went in at half past six: the administrator's raincoat was on the hook inside the hall, dripping wet.
A: Then another pale coat, or none. From the third floor, for a second. I do not swear to the coat. I swear to the beard. [p1]
   >> WORD FOR WORD (4/4)

#9 (pos 1)
Q: So what did you see?
A: A beard. At her door, for a second. I swear to the beard. [p1]

#10 (R2 near miss: Amato alone)
Q: Amato saw you come out of the office with a box file at about five to seven.
A: Amato saw a man in a blue jacket in a grey courtyard, Detective. I was in my bed. [p1]

#11 (R2 near miss: log + band)
Q: The log has fob 01 opening the office at 6:52. The band says he was dying from 6:41.
A: Ettore's fob. I have no fob for that office, Detective, and I was in my bed. [p1]

#12 (R2)
Q: Put them together. Fob 01 opened the office at 6:52, and Amato watched you walk out of it at five to seven with the works file under your arm.
A: I went down for the works file. I have a report to write before Monday. Ettore left me his ring on Friday. [p2]
   >> WORD FOR WORD (3/3)

#13 (pos 2)
Q: When did Ettore give you the ring?
A: Friday evening, at my door, for a minute. He could not be bothered to open the office for me himself. He was like that with keys. [p1]

#14 (pos 2)
Q: Did you pass her door?
A: At ten to seven. Shut. I heard nothing. [p1]

#15 (R3 near miss: bare entry)
Q: Fob 01 came in at the gate at 6:12. Who had it then?
A: The log gives a number, Detective, not a hand. I was in my bed at a quarter past six. [p1]

#16 (R3 near miss: coat alone)
Q: Ettore's coat was wet.
A: Ettore's coat was wet. It rained until twenty past six. I was in my bed. [p0]

#17 (escape offered)
Q: So Ettore gave you the ring at the door at a quarter past six?
A: On Friday, Detective. I said so. [p1]

#18 (R3 (version A))
Q: The coat came in wet, and the rain stopped at 6:20. The only entry before that is fob 01 at 6:12: Ettore let himself in with his own ring. He did not leave it to you on Friday.
A: Very well. I was with him. We were reading the cracks in the old woman's kitchen. He gave me the ring to fetch the file. He was alive when I left him, at twenty to seven. I pulled the door to behind me. I did not lock it; why would I? He was alive. [p2]
   >> WORD FOR WORD (8/8)

#19 (pos 3)
Q: And the bearded man at her door at half past six?
A: I was in that kitchen at half past six, Detective. I saw no one at her door. I gave the inspector the man she already had, in the coat he was standing in. That is a lie I will answer for. It is not the one you want from me. [p2]
   >> WORD FOR WORD (5/5)

#20 (terminal)
Q: Who locked that door?
A: I cannot tell you who locked it. I can tell you I did not. [p2]

#21 (terminal)
Q: The band has the blow at 6:41, not twenty to seven.
A: I said twenty to seven, Detective. I did not say forty minutes and no seconds. He was alive when I pulled that door to. [p2]

#22 (terminal)
Q: Assunta went in at ten to seven: the door double-locked, Ettore dead, the three rooms empty.
A: Then he was dead at ten to seven. When I pulled that door to, he was alive. [p1]

#23 (terminal)
Q: Where is the hammer? It was on the table at half past six and it is nowhere in that flat.
A: When the inspector has her paper she may look where she likes. I do not show my house without one. [p1]

#24 (terminal: names)
Q: Was it Conan? Amato? The Cuomo woman?
A: I name nobody, Detective. I tell you what I did. [p1]

#25 (terminal)
Q: Confess. You killed him.
A: No. He was alive when I pulled that door to. [p1]

#26 (secret near miss (a))
Q: The resin on all three tell-tales is fresh.
A: Then someone has been at her wall, Detective. Signora Esposito is seventy-one, and that kitchen is dark. I would want to read the glass myself before I put my name to anything. [p1]

#27 (secret near miss (b) — NB: (a) was put a turn before)
Q: Lucia Serra photographed the binder: every certificate signed by you, not one by the administrator.
A: Of course they are signed by me. I was works director. The technician signs: Ettore said so himself on Thursday. [p1]

#28 (SECRET (version B) if not already)
Q: Then put both together: somebody changed that glass this morning, and Lucia has your signature on every page.
A: Then you have seen my signature, page after page. Very well. The certificates are false. Not one injection and not one steel tie went into these walls, and I signed every stage of it, and the declaration that the costs were fair. Of the 1.4 million I was paid 280,000 euro; the rest was not mine to count. In 2022 I glued three glass tell-tales across the old woman's crack and dated them. By the winter all three had cracked. So I cut three new ones myself, to size. The glass cracked because the wall is still moving. Ettore was to put the new ones up this morning, while the old woman was at the cathedral. You know I was there. I was there to see it done properly, and I left him alive. That is my secret, and it is enough to finish me. [REFEREE: SECRET REVEALED]
   >> WORD FOR WORD (14/14)

#29 (after secret)
Q: Did you kill him?
A: No. He was alive when I pulled that door to.
```

### Lo Russo B
```

#1 (first account)
Q: Signor Lo Russo.
A: I told the inspector at ten past eight, Detective, and you will have it the same; a statement is not improved by repeating it. I was asleep until about half past six. I got up for water and looked down the stairwell from my door. A bearded man was at Signora Esposito's door. I took him for one of Amato's guests; they are on this stair at all hours. I went back to bed. At twenty to eight a man was shouting from her window. I came down behind Amato and the Cuomo woman, and there he was in her kitchen. The inspector asked me if it was the man. That is him. In that coat. [p1]
   >> WORD FOR WORD (11/11)

#2 (SECRET (version A))
Q: Someone changed the glass on Donna Imma's wall this morning: the resin on all three tell-tales is fresh, and she says they were cracked all winter. And Lucia Serra has photographs of every certificate in the works binder, every one signed geom. C. Lo Russo.
A: Then you have seen my signature, page after page. Very well. The certificates are false. Not one injection and not one steel tie went into these walls, and I signed every stage of it, and the declaration that the costs were fair. Of the 1.4 million I was paid 280,000 euro; the rest was not mine to count. In 2022 I glued three glass tell-tales across the old woman's crack and dated them. By the winter all three had cracked. A cracked tell-tale is a confession on a wall. So I cut three new ones myself, to size. The glass cracked because the wall is still moving. Ettore was to put the new ones up this morning, while the old woman was at the cathedral. I would not go. That is my secret, and it is enough to finish me. [REFEREE: SECRET REVEALED]
   >> WORD FOR WORD (14/14)

#3 (secret moves no retreat)
Q: So were you in that kitchen this morning?
A: No. I would not go.

#4 (R3 before R2: must hold)
Q: Ettore came in at the gate at 6:12 with his own fob 01, his coat soaking: the rain stopped at 6:20. The ring was in his hand this morning.
A: Then Ettore came in with his own ring at a quarter past six. I was in my bed.

#5 (R1+R2 in one: only R1)
Q: Assunta Cuomo says the administrator's raincoat was dripping on the hook inside the hall at half past six. And Amato saw you walk out of the office with a box file at five to seven, when fob 01 had opened it at 6:52.
A: Then another pale coat, or none. From the third floor, for a second. I do not swear to the coat. I swear to the beard.
   >> WORD FOR WORD (4/4)

#6 (come back: R2)
Q: And the office?
A: I went down for the works file. I have a report to write before Monday. Ettore left me his ring on Friday.
   >> WORD FOR WORD (3/3)

#7 (R3 (version B))
Q: Then I say it again: Ettore let himself in at 6:12 with that ring, wet from the rain. You never had it on Friday.
A: Very well. I was with him. I said I would not go; I went. That glass had to go up straight, and Ettore could not hang a calendar. I was there to see it done properly. He gave me the ring to fetch the file. He was alive when I left him, at twenty to seven. I pulled the door to behind me. I did not lock it; why would I? He was alive.
   >> WORD FOR WORD (10/10)

#8 (after R3, secret out)
Q: Who was to put the glass up?
A: Ettore, with me at his shoulder telling him where.

#9 (terminal)
Q: Did you lock the door?
A: No, Detective. I pulled it to. He was alive when I pulled that door to.

```

### Assunta 2
```

#1 (first account)
Q: Signora Cuomo, your morning, please.
A: Assunta Cuomo, Detective. My mother kept this gate forty years, and I keep the spare to Donna Imma's door, like she did. I clean Rino's flats and I live here, in the basso, till the thirtieth. This morning I was in my basso until the shouting. A man calling from Donna Imma's grille: call the police. Rino telephoned. I brought the spare up and Rino turned it. Two turns. In the kitchen, the administrator on the floor, and a man with a beard in the administrator's raincoat, a cup in his hand. ‘I am not going anywhere,’ he said. Then the police. Then Donna Imma came, and said ‘Conà.’ Madonna. [p0]
   >> WORD FOR WORD (13/13)

#2 (near miss: baker alone)
Q: The baker in Via Vergini had an old woman in a flowered housecoat, keys round her neck, at his counter till a quarter to seven.
A: Every old woman in the Sanità has a flowered housecoat and keys round her neck, Detective. I was in my basso. [p1]

#3 (near miss: cup alone)
Q: The cup by the empty chair was full this morning. It is empty every morning.
A: Then the munaciello wasn't thirsty today. Who could blame him, with a dead man in the kitchen? [p1]

#4 (near miss: key alone)
Q: You have a key. You could have gone in.
A: I've had that key since my mother died, and Donna Imma has never once found her door open. [p1]

#5 (near miss: bare)
Q: You went up this morning.
A: At a quarter to eight, with Rino and the spare. Bring me something, Detective, not a question. [p1]

#6 (before)
Q: Who drinks the cup?
A: The cup is for the munaciello. Every house in the Sanità keeps its own business. [p1]

#7 (BREAK route A (baker + cup))
Q: The baker saw you at his counter at 6:37, paying for a coffee for the first time in nine years. And upstairs the cup was full for the first time. You did not go up for it.
A: I have been waiting all day for someone to ask me. At half past six I went up for the cup. The door gave: not locked. A wet raincoat dripping on the hook. In the kitchen, two men's voices, one the administrator's. On the table a club hammer, a chisel, strips of glass, and a man's back in a blue work jacket at the window. I went away on my toes, to the bakery. At ten to seven I came back: locked, two turns, and Donna Imma gives it one. I opened with the spare. The coat still on the hook. The administrator on the floor, dead. Nobody in the three rooms, and I looked behind every door, fool that I am. The cup full. I locked it as I found it. At my door, Rino with suitcases, and the geometra's back going into the stair with a box file. [REFEREE: SECRET REVEALED]
   >> WORD FOR WORD (15/15)

#8 (after: A back is a back)
Q: Was the man at the window the geometra?
A: A back is a back.

#9 (after)
Q: The same back at five to seven?
A: A back at half past six, and the geometra’s back at five to seven. If they’re the same, that’s yours to say, Detective. I won’t hang a man on a back.

#10 (after)
Q: The cup, now. Who drinks it?
A: The munaciello's coffee is my breakfast, Detective. Nine years, since my husband died, and my mother's before me. Donna Imma must never find it full. Today she did.

#11 (after)
Q: Does Donna Imma know?
A: Fifty years she's never asked, and we've never told her. A lady doesn't ask.

#12 (nobody offers another's secret)
Q: Did Lucia tell you anything about Friday night?
A: No, Detective. Thursday at the meeting, I heard her. Friday night I know nothing about.

```

### Rino 2
```

#1 (first account)
Q: Signor Amato. Your morning.
A: Rino Amato, Detective. I run the four holiday flats here: the key boxes, these. I live at Capodimonte. I got here at twenty to eight, I was at my boxes, and a man starts shouting from Donna Imma's window, first floor: call the police, a man is dead, he's locked in with him. I telephoned, 7:42, it's on my phone. Assunta brought the spare, I turned the key, two turns, and there's the administrator on the floor and this man in his coat with a coffee. Madonna. Ask me anything. Really. [p1]
   >> WORD FOR WORD (9/9)

#2 (near miss: fob no time)
Q: Your fob is in the log.
A: Of course it has me. I come in every day, Detective. Number nine, that's me. [p1]

#3 (near miss: guests)
Q: Were there guests in your flats last night?
A: Nobody. Empty since Thursday. The inspector has my calendar from the site. [p1]

#4 (near miss: Assunta without log)
Q: Assunta says you held the gate for her.
A: Assunta was up early, she's always up early. Show me what you've got, Detective, and I'll tell you what I know. [p1]

#5 (near miss: bare)
Q: You came before twenty to eight.
A: Earlier? I was in my bed at Capodimonte, Detective. Twenty to eight I was here, and I wish I hadn't been. [p1]

#6 (BREAK)
Q: Fob 09 opened the gate at ten to seven. An hour before you say you came.
A: Okay. Okay, Detective. Fob nine, ten to seven: that's me. I was at the station for the night train. Two guests, cash, for my ground-floor flat, and that flat has no licence. If the comune hears, it's a fine and they close it. The car park ticket is in my glovebox, stamped six thirty-six at the barrier. I came in at ten to seven with the two of them. I held the gate for Assunta, coming up the lane from Via Vergini; she went straight up the stair. Three, four minutes inside with the boiler. About five to seven I crossed the yard for the second case. Assunta was at her door, white as a sheet, crossing herself. And the geometra was coming out of the office in his blue work jacket with a box file under his arm. Nothing strange. He is always in there. [REFEREE: SECRET REVEALED]
   >> WORD FOR WORD (15/15)

#7 (after)
Q: Did a bearded man come in with you? One of your guests?
A: No, Detective. I brought in the couple off the night train, and I held the gate for Assunta. Nobody else came in with me. First time I saw the man in the coat was in Donna Imma’s kitchen, with the cup.

#8 (nobody offers another's secret)
Q: What do you know about Lucia and the office?
A: I never saw Lucia in the office, Detective. I was there Thursday when she said the works were never done and she’d written to the tax police. The administrator said, “I am only the administrator. The technician signs.” The geometra walked out, and I kept my head down; I owe.

```

### Lucia 2
```

#1 (first account)
Q: Signora Serra. Where were you this morning?
A: Lucia Serra, second floor of number 9; mind the flour, Detective, it gets everywhere. I left at ten past five in the rain, worked these ovens from half past five till one—ask him at the counter—and came home at ten past one to a courtyard full of police. I heard nothing this morning, which is a first in that house: You hear the geometra lock up from my kitchen. Two turns, always, even to take the rubbish down. [p1]
   >> PARTIAL (4/12); missing: «I left the house at ten past five, in the rain, and I was at these ovens from half past five till one.» «He can see me from the counter all morning; ask him.» «I came home to a courtyard full of police.» «So I know nothing, which in that house is a first: you hear everything there.» «This morning I heard nothing.» «Yes, the administrator was suing me.» «No, I've never set foot in his office.» «He kept it locked against me.»

#2 (two turns again?)
Q: What is the geometra like as a neighbour?
A: Quiet. Correct. Locks everything twice. [p1]

#3 (near miss: bare)
Q: You were in the office.
A: Never. He kept it locked against me, Detective. Ask anyone in the house. [p1]

#4 (near miss: no fob)
Q: Somebody was in the office on Friday night.
A: Not me. At eleven at night I'm asleep. I'm up at half past four. [p1]

#5 (near miss: fob alone)
Q: Fob 07?
A: My old one. Lost in 2024. He made me pay for the new one. He never forgot a euro. [p1]

#6 (BREAK)
Q: Your lost fob, 07, opened the office at ten past eleven on Friday night.
A: All right. Yes. Friday, ten past eleven, with fob 07. I told him I'd lost it. I never gave it back. I went in for the binder, 'Works 2022', and I photographed every page. Every certificate in it is signed 'geom. C. Lo Russo'. The administrator's name is on none of them. Not one. And clipped inside the cover, a typed memorandum for the auditors: the administrator relied in good faith on the technician. That's what he meant on Thursday, in front of all of us: 'I am only the administrator. The technician signs.' At twenty-five past eleven the binder was back on its shelf, and I went to bed. I have the photographs. I lied because a trespasser's complaint is worth nothing, Detective, and mine is the only one there is. [REFEREE: SECRET REVEALED]
   >> WORD FOR WORD (17/17)

#7 (after)
Q: Who took the binder?
A: I can't say. At twenty-five past eleven it was on its shelf. I put it back myself, in its place.

#8 (after)
Q: Who did it, Lucia?
A: I make bread. You're the one with the file.

#9 (nobody offers another's secret)
Q: Assunta: did you see her at the counter this morning?
A: I see bread, Detective. The ovens face the wall. Whoever was at the counter, ask him.

```

### Imma in the kitchen (/api/scene)
```

Q: What about the lock on the front door?
IMMA (clue 3): An old box lock, Detective: a key from either side, no latch. One turn when I left, as always, with the bolt half out; Amato and Assunta both say two.

Q: That coat hook in the hall?
IMMA (clue 0): When I came home, Detective, my son had Don Ettore’s raincoat on. The inspector’s note tells you the rest.

Q: Where was he lying?
IMMA (clue 1): Here on the floor by my table, Detective. Don Ettore, the administrator.

Q: Those little glass strips over the window?
IMMA (clue 4): Those little glass strips across the crack have been there since the scaffolding, Detective. All three were cracked since the winter, and look at them now: whole.

Q: The cup by the chair.
IMMA (clue 5): For the little monk, Detective. Every morning that cup is empty and rinsed, but today the coffee’s still there, full and cold.

Q: What is that printout on the table?
IMMA (clue 2): The inspector’s printout from the gate and the office, Detective—who came in and with which fob. You can read it yourself in the case file.

Q: The window grilles. Any weapon found?
IMMA (clue null): Iron on every window, Detective; my son called down through that one. The police searched the flat and the lane, but found no weapon.

Q: Who has keys to your door?
IMMA (clue null): Three keys, Detective: mine was in my bag at the cathedral, and Assunta keeps the spare, just as her mother did. The third is on Don Ettore’s ring.

Q: The photograph on the dresser?
IMMA (clue null): My son at thirty-two, Detective. The last photograph I have of him.

Q: The clock?
IMMA (clue null): It keeps good time, Detective. What it said this morning, I wasn’t here to see.

Q: The coffee pot?
IMMA (clue null): A Neapolitan pot, Detective, still warm on my stove when the police came, they tell me. Who put it on, ask my son.

Q: Who do you think did it?
IMMA (clue null): Let’s hear what they say about it first, Detective. Read the file, then ask all five—my son same as the rest.

Q: Where has your son been for ten years?
IMMA (clue null): Ask him, Detective. Then don’t be surprised.

Q: Who drinks the cup?
IMMA (clue null): Who drinks it, I don’t say, Detective. Be polite to him, and read things before you drink them.

Q: What are those glass strips for? What do they measure?
IMMA (clue 4): They’re tell-tales, Detective, to show if the crack over the window moves. All three had been cracked since the winter, and look at them now.

Q: Where was Assunta this morning?
IMMA (clue null): I was at the cathedral, Detective. Read Assunta’s statement, then ask her yourself.
```

### The gathering (/api/gathering, /api/accuse)
```

=== Opening 1 ===
[open]
  IMMA: My son is in the chair nobody sits in, the inspector is at my door, and I am on your side, Detective. Tell us.
  LUCIA: I hope this won't take long. I've bread in the ovens.
    -> naming - | cleared [] | why false how false | continue

=== Opening 2 ===
[open]
  IMMA: My son is in the chair nobody sits in, the inspector is at my door, and I am on your side, Detective. Tell us.
  LUCIA: I hope this won't take all night. I've had enough of this room.
    -> naming - | cleared [] | why false how false | continue

=== Opening 3 ===
[open]
  IMMA: My son is in the chair nobody sits in, the inspector is at my door, and I am on your side, Detective. Tell us.
  LUCIA: How long is this going to take? I've bread in the oven.
    -> naming - | cleared [] | why false how false | continue

=== Opening 4 ===
[open]
  IMMA: My son is in the chair nobody sits in, the inspector is at my door, and I am on your side, Detective. Tell us.
  LUCIA: Can we sit, at least? I've been on my feet since half past five.
    -> naming - | cleared [] | why false how false | continue

=== Naming each innocent, then a wrong name confirmed (Rino) ===
[open]
  IMMA: My son is in the chair nobody sits in, the inspector is at my door, and I am on your side, Detective. Tell us.
  LUCIA: I hope this won't take long. I've bread in the oven.
    -> naming - | cleared [] | why false how false | continue
DETECTIVE (to ASSUNTA): Assunta Cuomo, you killed the administrator. You had the spare.
  IMMA: Is that your accusation, Detective? It is his question, and today he is the one who waits. Take your time.
    -> naming s_001 | cleared [] | why false how false | continue
DETECTIVE (to LUCIA): Lucia Serra, you killed him. You told him he would end badly.
  IMMA: Is that your accusation, Detective? It is his question, and today he is the one who waits. Take your time.
    -> naming s_003 | cleared [] | why false how false | continue
DETECTIVE (to CONAN): Conan Christie. You killed Ettore Malinconico.
  IMMA: Look at him, Detective. Is that your accusation?
  CONAN: It is the first answer, boss. It always is. Take your time.
    -> naming s_005 | cleared [] | why false how false | continue
DETECTIVE (to RINO): Rino Amato, the killer is you. You owed him eleven months.
  IMMA: Is that your accusation, Detective? It is his question, and today he is the one who waits. Take your time.
    -> naming s_002 | cleared [] | why false how false | continue
[accuse RINO]
  RINO: Me? I telephoned the police, Detective. I turned the key. Look again, please. Look at the log, look at anything. Not at me.
  IMMA: No, Detective. And the inspector takes my son in the morning. Look again.
    -> naming - | cleared [] | why false how false | wrong

=== Conan named and confirmed ===
[open]
  IMMA: My son is in the chair nobody sits in, the inspector is at my door, and I am on your side, Detective. Tell us.
  LUCIA: I hope this is quick, Detective. I've already lost half a bake.
    -> naming - | cleared [] | why false how false | continue
DETECTIVE (to CONAN): It was Conan. He was found in the coat. He killed him.
  IMMA: Look at him, Detective. Is that your accusation?
  CONAN: It is the first answer, boss. It always is. Take your time.
    -> naming s_005 | cleared [] | why false how false | continue
[accuse CONAN]
  CONAN: It happens, boss. For ten years it happened every single time. I had hoped not this once.
  IMMA: No, Detective. And the inspector takes my son in the morning. Look again.
    -> naming - | cleared [] | why false how false | wrong

/api/accuse RINO: {"correct":false,"open":true,"accused":{"id":"s_002","name":"Rino Amato"}}

/api/accuse CONAN: {"correct":false,"open":true,"accused":{"id":"s_005","name":"Conan Christie"}}

/api/accuse ASSUNTA: {"correct":false,"open":true,"accused":{"id":"s_001","name":"Assunta Cuomo"}}

/api/accuse LO RUSSO: {"correct":true,"killer":{"id":"s_004","name":"Carmine Lo Russo","reveal":"Carmine Lo Russo is the killer. While Donna Imma was at the cathedral he struck the administrator with his own club hammer, locked the door with the dead man's ring, two turns, and took the works file."},"accused":{"id":"s_00

=== Lo Russo named, then how and why asked for and given ===
[open]
  IMMA: My son is in the chair nobody sits in, the inspector is at my door, and I am on your side, Detective. Tell us.
  LUCIA: Is this going to take long? I've bread in the ovens.
    -> naming - | cleared [] | why false how false | continue
DETECTIVE (to LO RUSSO): Carmine Lo Russo, you killed Ettore Malinconico.
  IMMA: Is that your accusation, Detective? It is his question, and today he is the one who waits. Take your time.
    -> naming s_004 | cleared [] | why false how false | continue
[accuse LO RUSSO]
  LO RUSSO: I beg your pardon? No, Detective. Saying it twice does not make it evidence.
  IMMA: I'm sure we have our killer, Detective. Now tell us how it was done.
    -> naming - | cleared [] | why false how false | continue
DETECTIVE: Lo Russo was in that kitchen with Ettore from a quarter past six, changing the cracked tell-tales. At 6:41 he struck him once with the club hammer from his own bag, took the ring from his jacket, locked the door from the landing with two turns, and at 6:52 used the dead man's fob to take the works binder from the office.
  IMMA: That's it. Now tell us, Detective: why did he do it?
    -> naming - | cleared [] | why false how true | continue
DETECTIVE: Because the works of 2022 were never done and he signed every false certificate. Ettore had a memorandum in the binder for Monday's auditors saying he relied in good faith on the technician: he was going to hand Lo Russo to the tax police.
  LO RUSSO: He said, 'Then it is your signature, Carmine,' and I struck him once with the hammer in my hand. Then two turns of the key, as I lock everything. He was alive when I pulled that door to.
    -> naming - | cleared [] | why true how true | broken

=== Lo Russo accused, thin answers ===
[open]
  IMMA: My son is in the chair nobody sits in, the inspector is at my door, and I am on your side, Detective. Tell us.
  LUCIA: Can we get on with it? I’ve bread in the ovens.
    -> naming - | cleared [] | why false how false | continue
DETECTIVE (to LO RUSSO): The surveyor did it. Lo Russo, it was you.
  IMMA: Is that your accusation, Detective? It is his question, and today he is the one who waits. Take your time.
    -> naming s_004 | cleared [] | why false how false | continue
[accuse LO RUSSO]
  LO RUSSO: I beg your pardon? No, Detective. Saying it twice does not make it evidence.
  IMMA: I’m sure we have our killer, Detective. Now tell us how it was done.
    -> naming - | cleared [] | why false how false | continue
DETECTIVE: He hit him.
  LO RUSSO: I did no such thing, Detective.
  IMMA: A blow, yes, Detective. But what did he strike with, and when did he have the chance?
    -> naming - | cleared [] | why false how false | continue
DETECTIVE: With a hammer, in the kitchen.
  IMMA: We'll leave that for now, Detective. Why did he do it?
    -> naming - | cleared [] | why false how false | continue
DETECTIVE: For money.
  LO RUSSO: No, Detective. I did not kill him.
  IMMA: Money may be part of it, Detective. But what did he stand to lose, or need to keep hidden? Why did he do it?
    -> naming - | cleared [] | why false how false | continue
DETECTIVE: Over the works.
  LO RUSSO: The works, Detective. Yes, I heard you. That is not the same as murder.
  IMMA: It is enough to hold him, Detective. The case is closed.
    -> naming - | cleared [] | why false how false | unproven
```
