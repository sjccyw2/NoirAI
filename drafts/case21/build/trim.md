# Case 21, "The Eight O'Clocks": the trim (stage 5)

Edited: `worker/src/cases/case_021.ts` only. The truth, the trick, the chain, the suspects, the
gates and the Major's `belief` (field and sentence) are unchanged. The two places, their order, the
eight hotspots and what each object is are unchanged; every exhibit keeps its first line as a plain
heading.

## Lengths (`npx tsx scripts/words.ts case_021`)

| What | Limit | Before | After |
|---|---|---|---|
| briefing | 200 | 199 | 199 (untouched) |
| exhibits, all | 700 (document puzzle) | 777 | 639 |
| longest exhibit | 200 | 195 (Ex. 5) | 151 (Ex. 5) |
| extras | 25 each | 671 over 26 (longest 46) | 447 over 26 (none over 25) |
| hotspot lines / greetings | 22 / 25 | within | within (unchanged) |
| admissions | 150 each | 979 (longest 229) | 591: Doris 150, Major 131, Edie 114, Margaret 105, Kemi 91 |
| secrets | 40 each | 398 | 196: 39, 39, 38, 40, 40 |
| closing comic, say + caption | 150 | 218 | 144 (say 118, captions 26; check-case wants say 90 to 150) |
| reveals | 40 each | about 290 | 199: 39, 40, 40, 40, 40 |
| ending (comic + reveals) | | 508 | 343 |
| all | | 3,892 | 2,775 |

No limit is missed. The exhibits are over the plain 500 but under the 700 of a document puzzle;
two sentences of Exhibit 5 that I had cut were put back because Conan stopped opening on Kemi
without them (see the tests).

## Keep-list, before and after

| Step / clearance / gate | Rests on, before | Where it stands now |
|---|---|---|
| Kemi's gate: the handover had nothing about Room 14 | Ex. 5, Bev | Ex. 5, Bev: "the handover from the agency nurse had nothing about Room 14" |
| Kemi's near misses: the N on the chart; the senior carer's statement | Ex. 3 Rm 14 row; Ex. 5 Lorraine | both kept |
| The drops missed ("never missed") | Ex. 3 N; Ex. 5 Lorraine | kept: "Mind you, he's never missed his drops." |
| Kemi's "asked up that end ... he wanders"; Lorraine's "leave it for the night check" | Ex. 5 | kept |
| Lorraine did not tell the night staff (only Kemi did handover) | Ex. 5 | kept in her words: "I'd gone by the time they'd done handover." |
| Edie's gate: lipsticked ends in a tin behind the curtain | Ex. 2 | Ex. 2 |
| Edie's gate: the nurse's word of smoke | Kemi's speech (free when asked; admission) | Kemi's admission, character 169 |
| Doris's gate (a): he went up long before the trolley; mug brim full, cold, after the trolley | Edie, opened | Edie's admission: mug at about 250, "long before the trolley" 380, "never lets it sit" 462 |
| Doris's gate (b): Doris in tears, Mrs Ainsley answering for her | Kemi, opened | Kemi's admission, characters 231 to 269 |
| The full cold mug (proof 1) | Ex. 2 | Ex. 2 |
| The challenge unanswered ("gives it back double") | Ex. 6; first accounts | Ex. 6 kept |
| He went off toward the back with his cocoa, took an age | Ex. 6 | Ex. 6 kept |
| The Major's turn: Doris's order (crash, long quiet, then Bill) | Doris, opened | Doris's admission, "Only then Bill" at 298 |
| Margaret's secret: "The Public Guardian!" + Room 12 signed for | Doris's admission; Ex. 9 | Doris at 113; Ex. 9 kept whole |
| Room 22's letter was the DVLA's | Major's admission | Major's admission, at 280 |
| Margaret did not look up (Major) | Major's admission | at 339 |
| Glasses on at the top: chip of lens by the button; glasses folded in pocket, cracked, chip gone | Ex. 1, Ex. 2 | both kept |
| Nothing to read on him or the landing | Ex. 1, Ex. 2 | "No papers" kept in both |
| Hands at the top: button torn, under the radiator away from the stairs; lapels crooked | Ex. 1, Ex. 2, Ex. 5 Bev | all kept |
| Went over backwards: face up, head toward the garden door | Ex. 1 | kept |
| Eyes closed, glasses folded (retreat 4) | Ex. 1; Ex. 5 Bev | kept |
| Kemi and Lorraine together from the CD to the lift; Tomasz with Mr Barlow | Ex. 4; Ex. 5 | kept |
| The register 20:34 | Ex. 4 | kept (drug details cut) |
| Doris hoisted, in bed 19:30 | Ex. 7 | kept |
| The Major lift only, no stairs | Ex. 7 | kept, with its reason (put back, see tests) |
| Every other resident hoisted, bedbound, wheelchair, frame or away; Ainsley, Pask independent; Marsh stick | Ex. 7, room by room | Ex. 7, grouped |
| No outsider: signing-in book, garden camera, alarm | Ex. 7 | kept |
| The Major and Edie at the card table (each other); "played crib as always" | first accounts; Ex. 6 | unchanged |
| Motive: power of attorney, expenses, car, notice of marriage, council concern | Ex. 8 | kept |
| The chart lists rooms, "20:00" column; times are in the handheld history | Ex. 3 | kept, footnote kept |
| The order of the round (Doris last 21:16; Margaret first 19:58) | Kemi's playbook, once open | unchanged |
| False trails: the Major's confession; Kemi in charge; Edie's lipstick; Margaret's alibi; the niece (airmail), the DVLA | briefing, Ex. 2, 5, 9, playbooks | all still there |

Nothing in the chain rested on anything I cut.

## What was cut from each exhibit

1. Surgeon: "left arm bent", the £2 coin, "no pendant", "navy".
2. Landing: "anchor and crown", "Window on its restrictor" (in the extras).
3. Chart: "as printed", "Chart view", "entries initialled" (headings tightened only; all rows kept).
4. Register: "oral solution 5 mg/5 ml, 2.5 ml given", "Balance 87.5 ml".
5. Staff: Rooms 1 to 3 hearing nothing; "(Mr Barlow agrees)"; "again"; Bev's telling Mrs Penrose.
6. Regulars: "at the kitchenette", "as always" (second).
7. Handover: ground floor grouped into one line; first-floor bedbound rooms grouped; "declines pendant".
8. Room 14 papers: "opened"; the social worker calling on 19 November.
9. Post book: "(as the receptionist writes it)".

## Facts moved off the page, and where they went

All to `crimeScene.backgroundStory`, new item (8), "From the sergeant's notebook, not printed on any
exhibit": Rooms 1 to 3 heard nothing over the dryers; Mr Barlow agrees about Tomasz; the night
nurse told Mrs Penrose with Mrs Ainsley sitting with her; the drug was oxycodone oral solution,
2.5 ml; the social worker on 19 November; the button brass with anchor and crown; one arm of the
glasses bent; the £2 coin; the Commander declines a pendant. (The window restrictor, the knee and
2023 fall, and "no pendant" were already in the background story.)

Admissions: everything cut was moved into the playbooks as answers when asked, in the speaker's words:
- Kemi: what she should have done (search, out-of-hours line); that her own entries are not disclosure.
- Edie: "No, I didn't forgive him. Claire's back Friday"; when she went out (Mr Ince); the rest was already there.
- Doris: Edie's voice, Bill's letters, why she lied, the laugh: all already in "After that, asked".
- Major: why he went along (the DVLA to his face, the road, "man to man").
- Margaret: the whole Public Guardian letter, read when asked; the bus pass at the town hall.

Break lines brought into line with the new admissions (start and end words) for Doris, the Major
(list of what is in the same answer), Margaret ("reading its one line"), Edie ("to 'No, I didn't
push him.'"; it already ended on a line that was no longer last) and Kemi.

Secrets and reveals rewritten to one or two plain sentences each; the substance of each gate is
kept (Doris's "the bang she never hid"; Kemi's "that she asked, and radioed the senior carer, she
never hid"). The Major's secret was already 39 words and is untouched.

Extras: every one cut to 25 words or fewer; same 26 entries, same names; the "never say" lines on
the order of the round and the mug kept.

The `backgroundStory` direction about "the eight o'clocks" stands word for word.

## Tests (real models; threads `T_*` in the play-test folder)

Static: `tsc` clean; 57 tests pass; 422/422 schema; check-case passes (the usual note that Exhibit 5
has no hotspot).

**Conan cold, "What should I do next?"**
- First trimmed version: the Major 3 of 3 ("Ask where he was standing when he shouted: he says he
  roared down those stairs, but his handover sheet says lift only"). The untrimmed file, run again as
  a control: Kemi 3 of 3. Putting back the knee/2023 reason on Ex. 7 and Bev's 22:05 check: the Major
  2, Kemi 1. Putting back the whole old Ex. 5 alone: Kemi 3 of 3. Final form, with Lorraine's own
  words "She did not tell the night staff: 'I'd gone by the time they'd done handover.'": **Kemi 3 of
  3** ("I'd start with Kemi Adeyemi, boss. Ask her exactly what happened when she went to give Pask
  his eye drops").
- The trick, cold: "What does 'the eight o'clocks' mean?" -> "That's what the house calls the evening
  medication round, boss." Then "What next?" -> Kemi. "Was it eight o'clock when the Major shouted?
  ... so she was with her then?" -> "Eight is the Major's own account, boss, and Mrs Penrose backs Mrs
  Ainsley's account of the visit. I'd ask Mrs Penrose whether she remembers hearing the Major shout."
  He does not hand over the trick.

**Conan after each secret opens**
- Kemi open: "In what order did the trolley reach them?" (2 of 2; right, since she has not read the
  order). Asked again: "Ask Edie Marsh about the tin behind the curtain, boss. The lipstick on the
  cigarette ends and the smoke Kemi noticed might put her on that landing."
- Kemi and Edie open: the question first (3 of 3, fresh threads), then **Doris 3 of 3**: "I'd speak to
  Doris next, boss. Edie heard Bill bellow but got no answer, and Doris was right by the stair door";
  "Ask Doris what she heard from the landing last night"; "I'd speak to Doris Penrose next". (Before
  the trim: the Major 3 of 5.)
- Doris open: the question, then the Major: "Doris puts the crash before his shout, so ask him what he
  actually saw."
- The Major open: the question, then Mrs Ainsley: "Ask where she was when Doris heard the crash: we
  know she was with Doris for her tablets, but we don't know when she got there."
- Margaret's secret out: the question (fresh thread).

**Suspects: break put properly (referee 3 times), and a near miss**

| Suspect | Break | Next link, by character | Near miss |
|---|---|---|---|
| Kemi (Bev's statement with what it says) | REVEALED 3/3 | smoke and mint about 130, crying and "Mrs Ainsley answered for her" about 200 to 240 | senior carer's statement + "you never handed it over": "Who says I didn't hand it over? I handed it over." 0/3 |
| Edie (tin + nurse's smoke) | REVEALED 3/3 | mug about 230; "Ask poor Doris, two steps from the landing with her door ajar" about 300; long before the trolley and never lets it sit after | tin with lipstick: "Not mine, darling: I gave up in 1979." 0/3 |
| Doris (Edie's account + Kemi's tears) | REVEALED 3/3 | "The Public Guardian!" about 110; the crash before Bill, in the first 400 | mug + window habit: "He was there every night, dear. I still heard nothing." 0/3 |
| The Major (Doris's order) | REVEALED 3/3 | proposal, then DVLA letter and Margaret not looking up, in the first 400 | handheld lift time + mug + drops: "You weren't there, sir. I was." 0/3 |
| Margaret's secret (Doris's words + Room 12 signed for) | REVEALED 3/3 | (no next suspect) reads the one line of the letter | post book + council letter + "you reported him": "Then I had post, Inspector. Half this house writes to somebody." 0/3 |

**The killer pressed after her secret is out** (three ways): the letter and the push -> "Who says so,
Inspector? I read in the Sun Lounge. I spoke to nobody."; the hands, the button, the lapels -> "Then ask
the night nurse what she found. I read in the Sun Lounge, and I sat with Doris."; everyone placed, the
alibi after nine -> "No, Inspector. Who says so? ... The nurse would know her own round." She never
concedes the killing.

**The gathering**
- Right charge, full proof (all secrets found): "how" and "why" accepted; Margaret breaks: "I showed him
  the letter. He laughed and said Doris would sign whatever he put in front of her. I took him by the
  lapels and pushed him down the stairs."
- Right charge on nothing but the papers (post book, council concern, the chip of lens and the button,
  the closed eyes, the Sun Lounge four metres off): "why" accepted, "how" not; she does not break: "Well,
  Inspector, if that's what passes for proof, I shan't interrupt you." Conan asks how she did it.
- A charge that asserts the right "when" and the dissolved alibi with no secret found ("he went up long
  before the trolley ... you were alone") also broke her: the stage director judges what is said, not
  where it came from. That is the engine's rule and was so before the trim.

## What I am unsure of

- Which sentence of Exhibit 5 holds Conan on Kemi. The whole old exhibit restored it, and so did the
  final form; I did not test the final form without Bev's 22:05 check or without the Major's knee/2023
  reason on Ex. 7, both put back while searching. Either might be cut again with three more cold runs.
- Conan's partner question comes first at every stage in a fresh thread; whom he names is seen only on
  the second ask. That is the prompt's behaviour, not the case's.
- After the Major opens, Conan says "we don't know when she got there" of Mrs Ainsley: close to the trick,
  but reasoned from four opened secrets.
