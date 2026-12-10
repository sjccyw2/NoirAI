# Case 22, Dressed for the Morning: verifier's report

I read `worker/src/cases/case_022.ts` in full against the backbone ("Decided by the owner", the
change tables, "For the builders" with "The five secrets", "Fixed lines", "Sacred timeline", the
"Ledger of the five", "Solution chain", "Elimination"), `briefs/public.md`, `briefs/exhibits.md`,
`briefs/for-echarte.md`, the five testimony files and the private files where a fact needed it,
`build/looks.md`, `build/casefile-notes.md` (with the gatekeeper's rulings) and the referee in
`worker/src/prompts.ts` (`unlockRules`, `judgeInstructions`). I ignored yaw, pitch and missing
pictures. `check-case.ts` reports only a missing picture.

## Verdict

**Sound. No serious fault.** The chain Pazos, Lorna, Soto, Lusk, Echarte is forced at every link,
each break condition names its particulars and its near misses, each opened suspect gives the
next link unasked in the same answer, nobody names Echarte before Lusk is open, and Conan holds
nothing that convicts. Six moderate faults and fourteen minor ones, all with exact corrections
below. The worst three: a trace of the struck Soto–Lusk sighting is still in Soto's playbook;
Echarte's 1:20 event puts the band into the pocket "in its handkerchief", against exhibit 2; and
the closing comic's last line says only Echarte's fingers carried the band's paint before two,
which is false (Soto's did, at 1:20).

Count: serious 0, moderate 6, minor 14.

## What I checked and found right

- **The five `secret` fields** are word for word the backbone's "five secrets" (Lorna's and
  Lusk's without the builders' sentence, as ruled). Echarte's says nothing of the blow, the hand
  or the washroom. All five are safe for the player to read.
- **Retreats against the secrets.** Pazos's 2:45 story; Lorna's dressing room, her Varadero line
  for the trunk, her garage retreat and her corridor line after it; Soto's lavatory lines,
  including the added "So they wash their towels. I smoked."; Lusk's craps-table lines, first
  retreat and the three papers'-twin lines; Echarte's terrace, door, balcony-rail and "I did not
  examine what came off them": none admits a secret's substance. One slip of Lusk's comes close
  (fault M6).
- **Echarte.** Lies in order, each with its forcing facts: bolt alone (1a); bolt with the washer
  (holding line); off the terrace only on Lusk's account once Lusk has given it (1b); the rail,
  beaten by the towel's threads with the locked store; Anselmo's one washer (holding line until
  the secret). The secret opens only on the cable with Lusk's account of the midnight words about
  the house; the cable alone, Lusk alone, Lusk's "frightened for the money" without the house,
  Lorna's line, and a bare bank claim each have the drafted refusal. After the secret, (3) the
  visit, (4) "flung at me", (5) "Then Pazos put it there", (6) the last line are named as standing,
  each with what forces it, and the playbook says he never admits the blow, the hand, the band or
  wanting the body found. The truthPayload carries the backbone's "Once it is out" (house, bank,
  warning, power of attorney, the five count-room lines) and stops at "I left him alive at ten to
  two, counting." The death rule waits for the question, as drafted. The writer's two added lines
  admit nothing and fit: "Then let him say so to my face…" (with one wording point, m2) and "On the
  table. I did not aim." for one of lie 4's two facts alone.
- **Break conditions** (Pazos: satchels plus call/buzzer, car or hamper; Lorna: Chucho plus
  Pazos's envelope; Soto: Lorna's sighting plus overcoat or Héctor; Lusk: Dekker plus Soto's man
  up the stairs; Echarte as above). Each names content and what does not count; the
  engine-uncheckable "once X has said it" conditions each have a holding line for the guess.
- **Same-answer links.** Pazos's admission ends on the envelope "toward the stage" and "What it
  means is not mine to say." (ruled); Lorna's gives the two voices and Soto going west, and ends
  "Ask that boy Soto where he was going."; Soto's gives the 1:53 man up the service stairs and
  ends "Ask who was up there, Licenciado." (ruled); Lusk's gives his minutes and the name, and ends
  on the invitation line without the midnight words, which come only when asked.
- **Times and places.** Every event agrees with the Sacred timeline and the Ledger, minute by
  minute (Echarte 1:42–1:45–1:50–1:53–1:54/1:58–1:59–2:09/2:11; Pazos 1:30–2:18, 2:20, 2:22,
  2:25, 2:32, 2:36; Soto 1:47, 1:48–1:56; Lorna 1:45, about 1:47, 1:48–1:57, 1:59, 2:31–2:40,
  about 4:00–4:10; Lusk 1:35–1:49, 1:51, 1:58, 2:05, 2:06, 2:15). The exhibits, background story,
  cold open and finale agree with them. No event gives a witness what they cannot know, apart from
  one sentence of the midnight event (m5).
- **Exhibits.** All ten are the draft's facts in order, the fixed words of exhibits 2, 6, 8 and 10
  exact, exhibit 4 in the second person ("Your men also took"); no exhibit speaks of Ibarra in the
  third person. (Exhibits 8, 9 and 10 run 317, 320 and 214 words: drafted and fixed; the writer
  listed cuts for the owner.)
- **Conan.** `backgroundStory` says in so many words that the held facts are not printed; the
  eleven held facts and seven confirmations are the backbone's words; Anselmo gives nothing beyond
  exhibit 9 and his one line; Conan does not have Héctor's minute for Echarte, Lusk's minutes
  upstairs or Soto's 1:56, and is told so. Nothing held convicts. `partnerQuestion.ask` is the
  owner's; its `when` needs Pazos's own admission and excludes the 2:45 story, a refusal, a denial
  and the detective's words. Extras: no "Never say…" instruction; "The man at the basin" is a
  refusal; none hands over the solution (one wording point, m10).
- **Public text.** Briefing 199 words, cold open 143, finale 139; captions within 44. Nothing in
  the briefing, cold open, greetings, hotspot lines or extras points at or away from any of the four
  men in white jackets or contradicts an exhibit. No stage directions in spoken text; no builders'
  note in a player-facing string.

Not faults, noted for the play-tester: the referee should be watched on Lusk's first retreat and
Lorna's garage retreat now that the secret fields carry no bracket (ruled by the gatekeeper);
playbooks run 6,500–12,500 characters, in line with Cases 20 and 21; Lusk's "I took it for the
rumours" is drafted and harmless.

## Faults

### Moderate

**M1. Soto's playbook still carries the struck Lusk sighting.**
Place: `s_002.playbook`, "Before his secret is out", last sentence before the slips.
File: "…the satchels, the office door, Mirta or Lusk. Slips…". The gatekeeper struck the sighting;
Soto knows nothing of Lusk (soto.private: "I know nothing of him tonight"). Naming Lusk among the
things he keeps back tells the director he has something on Lusk to give once open.
Replace with: "…the satchels, the office door or Mirta. Slips…".

**M2. Echarte's 1:20 event puts the band into the pocket in its handkerchief.**
Place: `globalTimeline`, the second 1:20 event (witness `s_005`).
File: "Walter put the band, in its handkerchief, into his left jacket pocket."
Draft: the band went into the left jacket pocket (lining smeared white) and the handkerchief into
the left trouser pocket (backbone link 1; kimbrough.private; exhibit 2; for-echarte "pulled the
band out with his bare fingers"). As written, his memory contradicts exhibit 2 and blurs where his
paint came from.
Replace with: "Walter dropped the band into his left jacket pocket."

**M3. Soto's first account does not end on the fixed line.**
Place: `s_002.playbook`, second line.
File: `His first account always ends, in that same answer: "Ask Pazos about his satchels."`
Draft: the fixed line is the whole sentence (backbone "Fixed lines"; the way into Pazos for a
player who starts with Soto, as the sergeant wants). The timeline gives it only in the third
person, so the actor may give the last four words alone.
Replace with: `His first account always ends, in that same answer: "The cage man told the whole floor
he saw the manager at twenty past two putting the money into two satchels. Now you tell us the money
was in the laundry with him. Ask Pazos about his satchels."`

**M4. Echarte: no direction for the washroom put to him after his secret is out.**
Place: `s_005.playbook`, "(3)", the line "After he left, before the washroom is known".
Draft (echarte.testimony, retreat 3): "(When the washroom is put to him: retreats 1b and 2, then 'I
was shaking.')". The file drops the parenthesis, so a player who opens the secret before putting
Lusk's sighting to him leaves the model to improvise the path, and it may drop or invent.
Replace `After he left, before the washroom is known: "Back the way I came, and to the bar."` with
`After he left, before the washroom is known: "Back the way I came, and to the bar." When the
washroom is put to him after his secret is out, he goes through retreats (1b) and (2) in their
words, and then, for the washing: "I was shaking."`

**M5. The closing comic's last line is false.**
Place: `finale.panels[4].say`.
File: "…and only his fingers carried the band's paint before two."
Soto's fingers carried the band's paint at 1:20 to 1:27 (exhibit 8). What only Echarte's fingers
did was carry it at the washroom basin.
Replace with: "…and his were the painted fingers at the washroom basin before two."

**M6. One of Lusk's slips comes close to his secret.**
Place: `s_004.playbook`, slips.
File: `"Thirty-one thousand. If I could have got on a plane at dawn, friend, I'd have got on a plane at
dawn."` (drafted). With his first retreat ("I asked him about his plane") it says nearly all of the
secret's first half: flying out at dawn on $31,000 of markers. The referee's prompt tells it to
ignore a nervous slip, but if it does not, Lusk opens before Soto and names Echarte out of order.
Replace with: `"Thirty-one thousand. That's a lot of sugar, friend. I'll be paying it off till I'm
seventy."`

### Minor

**m1. A trace of the struck sighting in the closing comment.** Chain step 4: "his own return at
1:56; Lusk off craps." Replace with: `his own return at 1:56; "Ask who was up there."`

**m2. Echarte's added guess line concedes the bolt early.** "I was at the terrace door" is retreat
1a's ground. Said before the bolt has been put, it is a needless step back from his first account.
Give "I was on the terrace." before the bolt, and keep "…terrace door." after it (correction below).

**m3. Lusk speaks of Ibarra in the third person to Ibarra.** "Ibarra's got the doors." Replace
with "You've got the doors."

**m4. Lusk's "Then go find him. I was at the craps table." contradicts him after his first
retreat.** Add the line for after it: "Then go find him. I sat at Ralph's table and I came down."

**m5. The midnight event gives Echarte Lusk's thoughts.** "Lusk did not ask what money; he took it
for New Year's talk and the rumours." is known only to Lusk. Split it into its own event for
`s_004`.

**m6. Hotspot lines over BUILD's 22 words.** The counting table (28), what was on him (26, and it
leaves out that the handkerchief was in the left trouser pocket, which link 1 uses), finds from the
laundry (26), switchboard tickets (26), statements from the floor (23), Reinholt's statement (23),
the basins (23). Replacements of 22 words or fewer are below.

**m7. Pazos's `postGameReveal` is wrong.** "Only the satchels in his story were a lie": the
corridor, the smoke and "he was gone" were lies too. Replace with "Of his 2:45 story only one thing
was true: he went in at twenty past two."

**m8. `summary`.** "found dead in a laundry hamper beside the money": the money was in another
hamper. Corrected below, still under thirty words.

**m9. Glosses.** Conan cannot explain "the SIM" (exhibit 8) or tie "M-26-7" (exhibit 4) to the
Movement; the briefing, read aloud, never says who "the Movement" is; Lusk's "barbudos" is a
Spanish word an English listener may not know. Corrections below keep the briefing at 200 words.

**m10. The washroom's balcony extra describes what cannot be seen from the room.** Say it is not
in this room.

**m11. The washroom has no extra for the standing ashtray** that `looks.md` puts by the front
door; the artist will draw it.

**m12. Two descriptions give Conan more than the public text.** Lusk's "into the house for $31,000
in markers" hands Conan Celia's held figure at minute one; Soto's "carries messages for the
Movement" hands him a private fact (it feeds the false trail rather than the solution).

**m13. Two break conditions do not say the suspect's own answers do not count** (Lorna, Lusk).
BUILD's lesson asks for it.

**m14. Soto's holding line for a claim that the singer saw him** is "Who? Bring him." when the
singer has been named. Make it fit.

## Corrections to apply

All in `worker/src/cases/case_022.ts`. Each old text occurs exactly once in the file (checked with
`grep -c -F`).

1. (M1) Old: `the satchels, the office door, Mirta or Lusk. Slips`
   New: `the satchels, the office door or Mirta. Slips`

2. (M2) Old: `Fermín saw which pocket: Walter put the band, in its handkerchief, into his left jacket pocket.`
   New: `Fermín saw which pocket: Walter dropped the band into his left jacket pocket.`

3. (M3) Old: `His first account always ends, in that same answer: "Ask Pazos about his satchels."`
   New: `His first account always ends, in that same answer: "The cage man told the whole floor he saw the manager at twenty past two putting the money into two satchels. Now you tell us the money was in the laundry with him. Ask Pazos about his satchels."`

4. (M4) Old: `After he left, before the washroom is known: "Back the way I came, and to the bar."`
   New: `After he left, before the washroom is known: "Back the way I came, and to the bar." When the washroom is put to him after his secret is out, he goes through retreats (1b) and (2) in their words, and then, for the washing: "I was shaking."`

5. (M5) Old: `and only his fingers carried the band\'s paint before two.`
   New: `and his were the painted fingers at the washroom basin before two.`

6. (M6) Old: `"Thirty-one thousand. If I could have got on a plane at dawn, friend, I'd have got on a plane at dawn."`
   New: `"Thirty-one thousand. That's a lot of sugar, friend. I'll be paying it off till I'm seventy."`

7. (m1) Old: `his own return at 1:56; Lusk off craps.`
   New: `his own return at 1:56; "Ask who was up there."`

8. (m2) Old: `a guess that someone saw him gets: "Then let him say so to my face, Licenciado. I was at the terrace door."`
   New: `a guess that someone saw him gets: "Then let him say so to my face, Licenciado. I was on the terrace."; once the bolt has been put to him: "Then let him say so to my face, Licenciado. I was at the terrace door."`

9. (m3) Old: `Ibarra's got the doors.`
   New: `You've got the doors.`

10. (m4) Old: `Soto's man on the stairs without Dekker: "Then go find him. I was at the craps table."`
    New: `Soto's man on the stairs without Dekker: "Then go find him. I was at the craps table."; after his first retreat: "Then go find him. I sat at Ralph's table and I came down."`

11. (m5, first part) Old: ` Lusk did not ask what money; he took it for New Year's talk and the rumours.`
    New: (nothing: delete it, leading space included)

12. (m5, second part) Old: `      time: 'Afternoon to midnight',`
    New:
    ```
          time: 'Midnight',
          description: "Harvey did not ask Fermín what money; he took it for New Year's talk and the rumours.",
          witnesses: ['s_004'],
        },
        {
          time: 'Afternoon to midnight',
    ```

13. (m6) Old: `line: 'The tally stops halfway down box 7, boss; the pencil on the floor. Table, sheet, pencil and strap papers clean of paint. The scale lacks its two-kilo weight.',`
    New: `line: 'Tally stops halfway down box 7, boss, pencil on the floor; table, sheet, pencil, strap papers paint-free. Scale missing its two-kilo weight.',`

14. (m6) Old: `line: "What was on him, boss: a folded handkerchief, one inner corner white; keys; wallet, $300 untouched; the cable. His jacket's left pocket lining is smeared white.",`
    New: `line: "On him, boss: jacket's left pocket lining smeared white; handkerchief, left trouser pocket, one inner corner white; keys; wallet, $300; the cable.",`

15. (m6) Old: `line: "Up from the laundry, boss: the brass weight, the money bag with the armband round its neck, and two towels. It's all in the case file.",`
    New: `line: "From the laundry, boss: the brass weight, the bag with the armband round its neck, two towels. All in the case file.",`

16. (m6) Old: `line: 'The switchboard tickets, boss: Miami booked at 1:30 for the count room, extension 14, at 1:55. No reply at 1:55, none at 2:05; cancelled at 2:10.',`
    New: `line: 'The switchboard tickets, boss: Miami booked 1:30 for the count room, extension 14, at 1:55. No reply 1:55 or 2:05; cancelled 2:10.',`

17. (m6) Old: `the cashier and a guest in the queue. They're in the case file.`
    New: `the cashier and a guest in the queue. In the case file.`

18. (m6) Old: `the courier at half past four. It's in the case file.`
    New: `the courier at half past four. In the case file.`

19. (m6) Old: `The attendant's statement, with the others from upstairs and below, is in the case file.`
    New: `The attendant's statement and the rest from upstairs and below: in the case file.`

20. (m7) Old: `Only the satchels in his story were a lie; he went in at twenty past two.`
    New: `Of his 2:45 story only one thing was true: he went in at twenty past two.`

21. (m8) Old: `the American casino manager is found dead in a laundry hamper beside the money, a rebel armband round the bag.`
    New: `the American manager is found dead in a laundry hamper, the money in another, a rebel armband round its bag.`

22. (m9) Old: `whether the Movement (Castro's Twenty-Sixth of July Movement) killed an American on its first morning.`
    New: `whether the Movement (Castro's Twenty-Sixth of July Movement, whose mark is M-26-7) killed an American on its first morning. The SIM is the old government's military intelligence, its secret police.`

23. (m9) Old: `At dawn on Thursday 1 January 1959,`
    New: `At dawn on 1 January 1959,`

24. (m9) Old: `whether the Movement killed an American on its first morning.`
    New: `whether the Movement, Castro's rebels, killed an American on its first morning.`
    (With 23, the briefing is 200 words.)

25. (m9) Old: `it's the morning the barbudos took the city`
    New: `it's the morning the bearded boys took the city`

26. (m10) Old: `detail: 'At the far end of the service passage, a small balcony over the street, with a sand urn for cigars.'`
    New: `detail: 'Not in this room, boss: beyond the attendants\' door, at the far end of the service passage, a small balcony over the street, with a sand urn for cigars.'`

27. (m11) Old: `{ name: 'The cubicles', detail: 'Three mahogany cubicle doors, shut, nobody in them. Nothing about them that helps.' },`
    New:
    ```
    { name: 'The cubicles', detail: 'Three mahogany cubicle doors, shut, nobody in them. Nothing about them that helps.' },
            { name: 'The ashtray', detail: 'A tall chrome standing ashtray by the front door, empty and clean.' },
    ```

28. (m12) Old: `Fifty, a sugar broker from Tampa, into the house for $31,000 in markers. A big`
    New: `Fifty, a sugar broker from Tampa, playing at the tables. A big`

29. (m12) Old: `the best wheel in the house and knows it; carries messages for the Movement. Lean`
    New: `the best wheel in the house and knows it. Lean`

30. (m13) Old: `Both must be put; before Pazos has said it, the envelope is a guess and gets the envelope line.`
    New: `Both must be put; her own answers (the garage, the trunk sent down) do not count in their place; before Pazos has said it, the envelope is a guess and gets the envelope line.`

31. (m13) Old: `Both must be put; before Soto has said it, the man on the stairs gets`
    New: `Both must be put; his own answers, his first retreat included, do not count in place of Dekker's statement; before Soto has said it, the man on the stairs gets`

32. (m14) Old: `Before Miss Vail has said it, a claim that she saw him gets: "Who? Bring him. I'll look at him."`
    New: `Before Miss Vail has said it, a claim that she saw him gets: "The singer? Bring her. I'll look at her."`

After applying: run `cd game && npx tsx scripts/check-case.ts case_022` (finale line 5 and the
hotspot lines change) and `cd game && npx tsx scripts/words.ts case_022`.
