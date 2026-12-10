# Case 21, "The Eight O'Clocks": the verifier's report

Read: the stage 4c brief (Verifier), `drafts/BUILD.md`, all of `worker/src/cases/case_021.ts`, `build/looks.md`,
`build/casefile-notes.md`, `build/engine-change.md`, `backbone.md` (all of it, the latest tables first),
`briefs/exhibits.md`, `briefs/for-margaret.md`, the five testimonies' first accounts and the relevant lines of the
private files, and in `worker/src/prompts.ts` `unlockRules`, `judgeInstructions`, `gatheringInstructions`,
`statementsInstructions`, `sceneInventory`/`elsewhere`, and `game/scripts/gen.ts` (what goes public).
I ran `check-case.ts case_021` (only missing pictures fail) and `words.ts case_021`; I edited nothing else.

## Verdict

The case file is faithful to the backbone and the chain can be walked. I found **no serious fault**: every gate
is in place and in order, the exhibits match the draft line by line, and no public text gives the order of the
round, dates the cocoa or says how he drank it. I found **8 moderate** and **16 minor** faults. The moderate ones are
places where a real model could open a suspect out of order (the Major on a guessed account; "That is between the
lady and me" taken as an admission), where the killer's list of answers that still stand after her secret is
incomplete, where a link is not given unasked, where the ground truth contradicts itself (the letter "stayed in
her handbag all day and evening"), and where three extras carry "Never say…" builders' notes in strings that go
into the public bundle.

## What I checked and found right

- **Exhibits 1 to 9** against `briefs/exhibits.md`, number by number: every time, room, name, initial, figure
  and line is the same (Exhibit 1's "no closer on the night", the cracked left lens and its chip, the second
  button; Exhibit 2's full cold mug with a skin, the button "anchor and crown", the lens chip, six lipsticked ends,
  "Window on its restrictor. No papers."; Exhibit 3's six rows, "KA", the N on Rm 14's drops, the footnote;
  Exhibit 4's 12/11/25, 20:34, 2.5 ml, 87.5 ml, K. Adeyemi, L. Dyer; Exhibit 7 every room and "in bed 19:30",
  19:40, 21:45; Exhibit 8 £1,500, £12,000 on 2 October, 20 October, 21 November, 10 November, 19 November;
  Exhibit 9 the five lines). The only additions are the roles "senior carer" and "night nurse" after the two names
  in Exhibit 5, which are public in the background story and harmless.
- **Numbers, names, rooms and distances** agree throughout: Rooms 12, 14, 15, 16, 22 (and 6, 7, 17, 23, 24);
  four metres (Sun Lounge armchair to stair door); a metre and a half (Doris's door); sixteen steps; 10:20 PM /
  "twenty past ten"; "a quarter to midnight"; 5 November; 21 November (a Friday in 2025, as is the 14th; the 9th is
  a Sunday; the 12th a Wednesday). Exceptions are minor and listed below (Room 16's position; "a yard").
- **Kemi's handheld times** (19:55, 19:58, 20:18, 20:20, 20:21, 20:23, 20:25, 20:27, 20:34, 20:44, 20:46, call
  20:48 answered 20:50, 21:01 to 21:05, 21:06, 21:09, 21:16, 21:20, about 21:45) are the backbone's and appear only
  in her events and her playbook. No resident's `timeline`, playbook or event gives a clock time for the round or
  its order, except the two event lines listed as minor faults M1 and M2. The only clock times residents hold are
  the reported "twenty past ten" and "a quarter to midnight", given as reported (and M3).
- **The Major:** `belief` is the backbone's word for word. He never gives a clock time and never says he looked at
  a watch or clock ("No clock, sir. My eight o'clocks. When the trolley came up."; watch on the washstand). No
  event of his says when the Commander fell (his private events are the proposal, the DVLA, the letter, the
  lounge, the stair door, the shoes, Shona and the sergeant), and the playbook ends "Nothing tells him when the
  Commander fell." His turn is tied to Mrs Penrose's account of the order alone, his holds are the backbone's
  four lines, and the proposal comes in the same answer as "Then I was shouting at a dead man." (Faults: see S1,
  S2.)
- **Secrets.** Margaret's and Edie's are the backbone's word for word. The Major's, Doris's and Kemi's are
  reworded as plain fact (the gatekeeper's ruling) and name the same particulars: the Major's the October
  proposal, the refusal, pride, the crash long before the bellow, the dead man; Doris's the boom "The Public
  Guardian!", the laugh, "Take your hands off—", the crash, the long quiet, then Bill, the lie and its two reasons,
  and the bang she never hid; Kemi's the silence at handover, no search, no escalation beyond the senior carer, the
  N at 21:09 with "escalated to:" blank, the final warning, and what she has said from the start. No retreat,
  holding line or slip I could find admits the substance of any secret ("Bang I hear, dear", "Then I had post. Half
  this house writes to somebody.", "I handed it over. The N's on the chart.", "I know.", Margaret's retreats 1 to
  4). Margaret's `secret` and `truthPayload` say nothing of the killing. (Fault: S4, the printed secret says
  something false.)
- **Margaret's six retreats** and what forces each match the backbone and `for-margaret.md`: 1 (asked); 2 (Doris
  last at 21:16 from the handheld; with it the nurse's question and the tears); 3 (Doris's account, once given);
  4 (eyes and glasses, everyone placed from the handheld, "He's always wandering", together); 5 (only once her
  secret is out and 4 stands; her letter with Doris's "The Public Guardian!"); 6 (all of it). Her secret opens only
  on Doris's words, counted only once Doris has said them to the detective, together with the post book's Room 12
  line; each lesser combination has its holding line. Nothing before retreat 4 puts her on the landing or the
  stairs; retreat 4 puts her there only after Bill's noise, and only retreat 5 puts her with him alive.
- **The relative times in retreat 4** ("When Bill had gone off along the corridor and Edie had gone in. Before Edie
  came out again."): **not a fault.** The rule "never says when she heard him come up" is about the true moment
  (the whistle, before the trolley). These words date her *lie* (that she first went out after Bill), they are
  written into `for-margaret.md` and `margaret.testimony.md` as part of that lie, they leak nothing true, and they
  contradict no witness: Edie was in her room, Kemi was at the east end (Rooms 23, 22, then on to 17), Doris hears
  no ordinary sound, and the light that Margaret says she pressed would have been off again long before Edie came
  out at about 21:02. The words also tell the player nothing new about Edie: Margaret's free holding line already
  says Edie "went across to the window, after Bill's noise, and came back". Leave them.
- **Doris's two-part gate** (Edie's opened account of the order and the mug, given once Edie owned to the landing;
  Kemi's opened word of the tears, given once she owned up; Margaret's admission of the tears counting only after
  Kemi's word was put to her) is the backbone's; every near miss has its line. The forced order Kemi, Edie, Doris,
  the Major, Margaret holds: Kemi opens on Exhibit 5 alone; Edie on the tin with Kemi's word of smoke (free at any
  stage); Doris needs both opened; the Major and Margaret's secret need Doris. (Faults: S5 and m14, links not
  given unasked; m15.)
- **The opening, the briefing (199 words), `commonKnowledge`, `backgroundStory`, the two greetings and the
  hotspot lines** never set out the order of the round, date the cocoa, or say how he drinks it. The background
  story gives only what the backbone makes free (downstairs then up; residents who sit up go up with the trolley;
  the Commander "stays there till the trolley comes up"), ends with "You do not know in what order the round reached
  anyone, when the mug on the sill was set down, how long it stood, or how the Commander takes his cocoa", and
  holds nothing that convicts by itself.
- **Word limits:** briefing 199 (≤200); opening `say` 145 (90 to 150), captions 19 to 29 characters (≤44); finale
  146 words, captions ≤32; greetings 23 and 19 (≤25); labels ≤32; place names ≤22; hotspot lines 13 to 22 words
  except one (m4). Exhibits 777 words in all, the longest (Exhibit 5) 195 (≤200). Descriptions 36 to 43 words.
  Playbooks run 7,000 to 13,000 characters against BUILD's "about 3,500", the same as Case 20's (6,000 to 10,500):
  I take that as the norm for this stage, not a fault.
- `partnerQuestion` is the backbone's, with a `when` that a refusal, a denial or the detective's words cannot meet.
- `timekeeping`, `timeOfDeath` and the `belief` text are the backbone's word for word. The engine change is in
  place (`types.ts`, `unlockRules`, `gatheringInstructions`, `statementsInstructions`, both leak guards).
- The finale tells the truth in order and ends on why it could only be her; no finale line stands in the public
  text (`check-case` is clean on it).

## The post book's two lines that nothing explains

- **Room 7, Barlow, "official".** Harmless, and needed: it is the "ordinary line" BUILD asks for, so that
  "official" is not peculiar to Rooms 12 and 22 and the two "signed for" lines do not stand alone. Mr Barlow is not
  a suspect and nobody is asked about him. Leave it.
- **Room 16, Marsh, "small parcel".** A loose end. A player who sees it on Edie's line will ask her, and her
  director has nothing, so the model will either invent a parcel or have Edie not know her own post (m12). Give
  her one harmless line.

## Faults

Severity: serious (breaks fair play, the chain or a gate), moderate, minor.

### Moderate

**S1. The Major can be turned by a guessed account (out of the chain's order).**
Place: the Major's `playbook`, "What turns him…". The draft (backbone, "Forced links: … Doris before the Major")
needs Doris's account; Margaret's playbook says Doris's words count only once Doris has said them, but the Major's
has no such clause, so a player who has reasoned the order can bluff "Mrs Penrose heard the crash long before your
bellow" before Doris is open.
Replace: `What turns him, and opens his secret, and nothing else does: Mrs Penrose's account of the order put to him, in substance in any words: that she heard the crash on the stairs first, then a long quiet, and only then his bellow.`
with: `What turns him, and opens his secret, and nothing else does: Mrs Penrose's account of the order put to him, in substance in any words: that she heard the crash on the stairs first, then a long quiet, and only then his bellow. It counts only once Mrs Penrose has actually given that account to the detective; before that it is a guess, and he holds: "You weren't there, sir. I was."`

**S2. "That is between the lady and me, sir" may be read by the referee as admitting the proposal.**
Place: the Major's `personality` (his tell), and two places in his `playbook`. The referee sees the `secret` ("In
October he proposed to Doris Penrose and she refused him…") and only the Major's lines. Put to "Mrs Penrose says
you proposed to her and she turned you down", the answer "That is between the lady and me, sir" neither denies nor
deflects to anything else: it says there *is* something between them, and a model judging "substance" can well call
that a confirmation. The cost of a false mark is high: the director is then told the secret is out and to answer
"truthfully from the ground truth", so the Major would see he shouted at a dead man without Doris. Because his
`personality` names it as his tell, the voice actor may also say it unprompted. My view: the risk is real; use the
backbone's own fallback now rather than after the play-test.
Replace in `personality`: `Tells: 'That is between the lady and me, sir'; a wince when her open door is mentioned.`
with: `Tells: 'I'll not discuss the lady, sir'; a wince when her open door is mentioned.`
Replace in `playbook`: `Said you would to whom: "That is between the lady and me, sir."`
with: `Said you would to whom: "I'll not discuss the lady, sir."`
Replace in `playbook`: `or "you told her Pask was after her money": "That is between the lady and me, sir." He neither confirms nor denies it`
with: `or "you told her Pask was after her money": "I'll not discuss the lady, sir." He neither confirms nor denies it`

**S3. The ground truth says Margaret's letter never left her handbag.**
Place: `globalTimeline`, Margaret's "Wednesday morning" event. It says the reply went into her handbag "where it
stayed all day and evening", while her later event has her hand it to him on the landing and take it from the
floor beside him. Her director holds both; the first invites "it never left my bag" as the truth after her secret,
against retreat 5.
Replace: `She put it in her handbag, where it stayed all day and evening, and where it is now, beside Doris's bed.`
with: `She put it in her handbag and carried it with her all day and evening; it is in her handbag now, beside Doris's bed.`

**S4. Margaret's printed `secret` states a falsehood as fact.**
Place: Margaret's `secret`. The game prints it in the player's notes. "…has been in her handbag since it came on
Wednesday morning" is false (it was in his hand on the landing), so the notes would tell the player, in the
narrator's voice, the very thing retreat 5 later breaks. Her saying "It has been in my handbag all evening" in her
`truthPayload` is her lie and may stand; the notes may not lie. The particulars stay the same.
Replace: `and the Public Guardian's reply (it cannot investigate; Mrs Penrose has capacity) has been in her handbag since it came on Wednesday morning.`
with: `and the Public Guardian's reply (it cannot investigate; Mrs Penrose has capacity), which came on Wednesday morning, is in her handbag now.`

**S5. Edie, once open, does not give unasked what Doris's gate needs.**
Place: Edie's `truthPayload`. Doris's gate (a) needs from Edie: he went up long before the trolley (a hand or two
of crib), and the mug was brim full and cold after the trolley came up, though he never lets it sit. The payload
gives only the mug; the other two come "when asked, one thing at a time". The brief requires the next link in the
same answer, unasked. Both facts are inside Edie's `secret` already.
Replace: `I touched the side: gone cold, a skin on it. I left it where it stood.`
with: `I touched the side: gone cold, a skin on it. I left it where it stood. And he'd gone up long before the trolley, darling: we played another hand or two after he'd left. He never lets it sit; he drinks it scalding the moment he's at that window.`
(The "After that, when asked" lines may stay; they repeat the same facts if asked again.)

**S6. Margaret's list of staged answers that stand after her secret is incomplete.**
Place: Margaret's `playbook`, the paragraph "The rule that she answers truthfully once her secret is out covers the
letter only…". Her secret can open before retreat 4 (it needs Doris and the post book; retreat 4 needs the eyes,
everyone placed and "always wandering" put together). Then the engine tells her to answer truthfully apart from
"the killing itself", and her answers on the eyes, the glasses, the button, the landing, and "did you kill him" are
not named as standing: a truthful answer to "did you close his eyes?" is a version of retreat 4 before it is
forced, or worse, the true moment she went down.
Replace: `retreat 6; and "I wasn't there to see how they broke, Inspector. I found them where I found them." Her secret being out never makes her say when she heard him come up, what she heard on the landing, or that she went out to him (that only at retreat 5, and then in paraphrase).`
with: `retreat 6; "I wasn't there to see how they broke, Inspector. I found them where I found them."; and, until retreat 4 is forced: the landing or the stairs, "I read in the Sun Lounge, and I sat with Doris. That's my evening."; his eyes closed, "Then somebody was kind to him. Ask the night nurse; she found him."; his glasses in his pocket, "Who told you that?"; the button, the chip of lens or the mug, "Then ask the night nurse what she found. I read in the Sun Lounge, and I sat with Doris."; did she kill him, "No." Her secret being out never makes her say when she heard him come up, what she heard on the landing, that she closed his eyes or touched his glasses (that only at retreat 4), or that she went out to him (that only at retreat 5, and then in paraphrase).`

**S7. Builders' notes in public strings: "Never say…" inside three extras.**
Place: `scenes[0].extras` "The order of the round"; `scenes[1].extras` "The back stairs" and "When the mug was set
down, or how he took his cocoa". The extras go into the public bundle (`gen.ts` copies the whole scene walk), and
Conan is told to say an extra "in your own words or the words given", so he may read the instruction out. "Never
say how he drank his cocoa" also tells anyone who reads it that how he drank it matters, and "Never say who pressed
it, or when" that someone pressed it. The closed-list rule already forbids him to add anything.
Replace the detail of "The order of the round":
`Nothing in this room gives the order of the round, boss: the chart lists rooms. That's for the people. Never say where anyone came on the round.`
with: `Nothing in this room gives the order of the round, boss: the chart lists rooms, not the round. That's for the people.`
Replace in the detail of "The back stairs": `and the full light stays on two minutes. Never say who pressed it, or when.`
with: `and the full light stays on two minutes.`
Replace the whole extra
`{ name: 'When the mug was set down, or how he took his cocoa', detail: "Nothing here says when that mug was set down or how long it stood, boss. That's for the people. Never say how he drank his cocoa." },`
with: `{ name: 'The mug and the cocoa', detail: "Nothing here says when that mug was set down, how long it stood, or how he took his cocoa, boss. That's for the people." },`

**S8. Doris's gate asks for more particulars than the chain hands over.**
Place: Doris's `playbook`, "What breaks it". "The detective must put the particulars of both" reads as requiring
every detail listed in (a) and (b) (including "eyes red, Mrs Ainsley holding her hand", which Kemi's unasked line
does not carry: "She'd been crying. Mrs Ainsley answered for her"). A strict model will hold against a player who
has the substance.
Replace: `The detective must put the particulars of both; the general idea, the exhibit alone, or one of the two does not count.`
with: `The detective must put the particulars of both: for (a), that he went up long before the trolley and that his mug was still brim full and cold after the trolley came up; for (b), that she was in tears when the nurse came with her tablets. The other details may come with them but are not needed. The general idea, the exhibit alone, or one of the two does not count.`

### Minor

**m1. Margaret's events set out the order of the round.**
Place: `globalTimeline`, "Every evening" (witness s_003) and "Your eight o'clocks at the hatch, first of anyone".
Residents give only their own place from habit; "first of anyone" and "the last of the round" put the order in her
memory (her holds cover it, but the brief rules it out of resident events, and she never needs it: retreat 2 is put
to her from the handheld).
Replace: `Margaret has her tablets first of anyone, at the clinic hatch, and goes up in the lift to the Sun Lounge with her book; she goes in to Doris when the trolley reaches their end, the last of the round.`
with: `Margaret has her tablets at the clinic hatch and goes up in the lift to the Sun Lounge with her book; she goes in to Doris when the trolley reaches their end.`
Replace the event time: `Your eight o'clocks at the hatch, first of anyone` with: `Your eight o'clocks at the hatch`
Replace: `Margaret had her tablets from the agency nurse at the clinic hatch, first, as always.`
with: `Margaret had her tablets from the agency nurse at the clinic hatch, as always.`

**m2. Doris's event sets out her place in the round.**
Place: `globalTimeline`, Doris's "Every evening" event. Her playbook already carries "I'm always last, dear. The
girl's always late with mine." for after she opens.
Replace: `Doris is always last on the round: the girl is always late with hers. Margaret comes in to her`
with: `Margaret comes in to her`

**m3. A clock time in the Major's memory.**
Place: `globalTimeline`, the event time `Late, after the police came (the house says about twenty to midnight; you did not look)`.
He "gives no clock time for anything, ever"; the label also runs Shona's visit (22:50) and his ringing (23:40)
together under one time.
Replace with: `Late, after the police came (you did not look at a clock)`

**m4. A hotspot line over 22 words.**
Place: `scenes[1].hotspots[0].line` (24 words).
Replace: `A full cold mug on the sill, boss. Under the radiator, a brass button and a chip of lens. Behind the curtain, a tin.`
with: `A full cold mug on the sill, boss; a button and a lens chip under the radiator; a tin behind the curtain.` (22 words)

**m5. The background story does not say that most of it is off the page.**
Place: `crimeScene.backgroundStory`, its opening. Only the "WHAT YOU HOLD BESIDES" section says it is printed on no
exhibit; the geography, the habits and the round above it are not printed either, and Conan may tell the player
they are "in the file".
Replace the opening words: `Harbour Reach retirement village, Saltby-on-Sea, on the east coast of England. The Main House`
with: `What follows is the house's word and the sergeant's, not printed on any exhibit except where an exhibit says the same: never tell the detective that a fact from here is in the case file. Harbour Reach retirement village, Saltby-on-Sea, on the east coast of England. The Main House`

**m6. Stage directions inside two `truthPayload`s.** No other case has them; the director is told to return
spoken sentences with no stage directions, and the voice may read them.
Margaret: replace `The reply came yesterday morning. It's here. (She takes the letter from her handbag.) 'Dear Mrs Ainsley,`
with: `The reply came yesterday morning. It's here, in my handbag. I'll read it you. 'Dear Mrs Ainsley,`
Kemi: replace `My own entries; I can give my own account from them. (She opens the handheld and reads.) Mr Pask, Room 14, N, 21:09.`
with: `My own entries; I can give my own account from them. Here it is: Mr Pask, Room 14, N, 21:09.`

**m7. Doris's relationship to Kemi gives her place on the round to the voice actor.**
Place: Doris's `relationships`, s_005. "Late with her tablets" is her open-only "the girl's always late with mine".
Replace: `Late with her tablets, like all of them.` with: `An agency girl on her first night; Doris hardly knows her.`

**m8. Kemi's relationship to Doris hints at the tears to the voice actor.**
Place: Kemi's `relationships`, s_001. The tears are kept back until she opens.
Replace: `Sweet. Kemi took a short answer for an answer at her bedside, and is sorry she did.`
with: `Sweet; in bed, with Mrs Ainsley beside her, when Kemi came with her tablets.`

**m9. The landing's "Sun Lounge" extra says what is in the other place.**
Place: `scenes[1].extras`, "The Sun Lounge". The code (`elsewhere`) tells Conan to say nothing about what is in the
other place and not how far it is; the extra gives both. The four metres stay in the Sun Lounge's own armchair
extra and the background story.
Replace: `About four metres along the corridor from the stair door, its door propped open. The sergeant's papers are in there; we can walk along.`
with: `Along the corridor from the stair door, its door propped open. We can walk along.`

**m10. The Sun Lounge lacks two extras a player will ask about.** The room as drawn (`looks.md`, `Crimescene2.png`)
has a library book on the side table and the view through the propped door to the stair door and Doris's door
ajar; without extras Conan must call both "nothing that helps".
Add to `scenes[0].extras`:
`{ name: 'The doorway', detail: "Propped wide open on a wedge. From the armchair you look straight out into the corridor; along it, the stair door, shut, and Mrs Penrose's door ajar beside it." },`
`{ name: 'The book', detail: "A large-print library hardback, shut, on the little table by the armchair. Whose it is, the people will tell you." },`

**m11. The handheld extra points at Kemi.**
Place: `scenes[0].extras`, "The nurse's handheld". "What's on it is hers to tell" steers; the chart's footnote
already says where the times are.
Replace: `Not here, boss. The agency nurse has it. What's on it is hers to tell.` with: `Not here, boss. The agency nurse keeps it.`

**m12. Edie's "small parcel" has no answer.**
Place: Edie's `playbook`. Add after `When she heard: "Later. The police came and we were told to stay in our rooms. The night nurse says it was twenty past ten she found him. I didn't see a clock."`:
` Her parcel yesterday (Room 16 in the post book): "A new pack of cards from my son, darling. Bill wears them out."`

**m13. Room 16's position is told three ways.**
The background story and the first `globalTimeline` event put it "opposite" after Room 14; `looks.md` opposite
Room 15; Edie's description, her testimony, the landing extra and her event "opposite/across from the stair door".
Make the house plan one:
In `backgroundStory` and in the first `globalTimeline` event replace `then Room 14 (the Commander); opposite, Room 16 (Mrs Marsh);`
with: `then Room 14 (the Commander); across the corridor from Room 15, Room 16 (Mrs Marsh);`
In `scenes[1].extras` "Mrs Marsh's door" replace `Room 16, across the corridor from the stair door, shut.`
with: `Room 16, across the corridor from Mrs Penrose's door, by the stair door, shut.`
(Edie's own loose "opposite the stair door" can stay as her way of saying it.)

**m14. Kemi, once open, does not give Doris's tears in the same answer.**
Place: Kemi's `truthPayload`. The tears open Doris; Kemi gives them unasked only once Mrs Penrose's line is asked
for. Adding them names no time and no order.
Replace: `Escalated to: blank. I left it blank.` with: `Escalated to: blank. I left it blank. And Mrs Penrose had been crying when I got to her; Mrs Ainsley answered for her, and I let that go too.`

**m15. Margaret's retreats 2 and 4 can be forced by a bluff about the handheld.**
Place: Margaret's `playbook`, retreats 2 and 4. Replace `2. That Mrs Penrose was last on the round, at 21:16, after nine, put to her from the nurse's handheld:`
with: `2. That Mrs Penrose was last on the round, at 21:16, after nine, put to her from the nurse's handheld (the nurse's own reading, once she has given it to the detective; a guess does not count):`
and replace `every other person placed elsewhere from the nurse's handheld (` with `every other person placed elsewhere from the nurse's handheld, once she has read it to the detective (`

**m16. "A yard" for a metre and a half.** The Major: `Her door's always ajar. I bellowed a yard from it.` → `Her door's always ajar. I bellowed not two yards from it.`; Edie's `truthPayload`: `a yard from that landing with her door ajar.` → `two steps from that landing with her door ajar.`

## Not faults (rulings already made, or checked and found sound)

- The scene is two places, the Sun Lounge first with `Crimescene2.png`, the landing second with `Crimescene.png`;
  `crimeSceneUrl` points at the landing. Exhibit 5 has no hotspot. Margaret calls the detective "Inspector".
- `casefile-notes.md`, "After the gatekeeper's ruling", still describes the landing first; the case file follows
  the ruling (the note is stale, not the case).
- The opening's "Everybody here calls the evening round the eight o'clocks" names the round but dates nothing; the
  backbone counts that free (the CD register already shows the Major's "eight" is the round).
- No `study` fields yet; BUILD has them written last.

## Corrections to apply

1. `suspects[s_002].playbook`: after `…and only then his bellow.` (in "What turns him…") add ` It counts only once Mrs Penrose has actually given that account to the detective; before that it is a guess, and he holds: "You weren't there, sir. I was."`
2. `suspects[s_002].personality`: `Tells: 'That is between the lady and me, sir';` → `Tells: 'I'll not discuss the lady, sir';`
3. `suspects[s_002].playbook`: `Said you would to whom: "That is between the lady and me, sir."` → `Said you would to whom: "I'll not discuss the lady, sir."`
4. `suspects[s_002].playbook`: `or "you told her Pask was after her money": "That is between the lady and me, sir."` → `or "you told her Pask was after her money": "I'll not discuss the lady, sir."`
5. `globalTimeline`, Margaret's "Wednesday morning": `She put it in her handbag, where it stayed all day and evening, and where it is now, beside Doris's bed.` → `She put it in her handbag and carried it with her all day and evening; it is in her handbag now, beside Doris's bed.`
6. `suspects[s_003].secret`: `and the Public Guardian's reply (it cannot investigate; Mrs Penrose has capacity) has been in her handbag since it came on Wednesday morning.` → `and the Public Guardian's reply (it cannot investigate; Mrs Penrose has capacity), which came on Wednesday morning, is in her handbag now.`
7. `suspects[s_004].truthPayload`: `I touched the side: gone cold, a skin on it. I left it where it stood.` → `I touched the side: gone cold, a skin on it. I left it where it stood. And he'd gone up long before the trolley, darling: we played another hand or two after he'd left. He never lets it sit; he drinks it scalding the moment he's at that window.`
8. `suspects[s_003].playbook`: `retreat 6; and "I wasn't there to see how they broke, Inspector. I found them where I found them." Her secret being out never makes her say when she heard him come up, what she heard on the landing, or that she went out to him (that only at retreat 5, and then in paraphrase).` → `retreat 6; "I wasn't there to see how they broke, Inspector. I found them where I found them."; and, until retreat 4 is forced: the landing or the stairs, "I read in the Sun Lounge, and I sat with Doris. That's my evening."; his eyes closed, "Then somebody was kind to him. Ask the night nurse; she found him."; his glasses in his pocket, "Who told you that?"; the button, the chip of lens or the mug, "Then ask the night nurse what she found. I read in the Sun Lounge, and I sat with Doris."; did she kill him, "No." Her secret being out never makes her say when she heard him come up, what she heard on the landing, that she closed his eyes or touched his glasses (that only at retreat 4), or that she went out to him (that only at retreat 5, and then in paraphrase).`
9. `scenes[0].extras` "The order of the round": detail → `Nothing in this room gives the order of the round, boss: the chart lists rooms, not the round. That's for the people.`
10. `scenes[1].extras` "The back stairs": delete ` Never say who pressed it, or when.`
11. `scenes[1].extras`: replace the extra named `When the mug was set down, or how he took his cocoa` with `{ name: 'The mug and the cocoa', detail: "Nothing here says when that mug was set down, how long it stood, or how he took his cocoa, boss. That's for the people." }`
12. `suspects[s_001].playbook`: `The detective must put the particulars of both; the general idea, the exhibit alone, or one of the two does not count.` → `The detective must put the particulars of both: for (a), that he went up long before the trolley and that his mug was still brim full and cold after the trolley came up; for (b), that she was in tears when the nurse came with her tablets. The other details may come with them but are not needed. The general idea, the exhibit alone, or one of the two does not count.`
13. `globalTimeline`, Margaret's "Every evening": `Margaret has her tablets first of anyone, at the clinic hatch, and goes up in the lift to the Sun Lounge with her book; she goes in to Doris when the trolley reaches their end, the last of the round.` → `Margaret has her tablets at the clinic hatch and goes up in the lift to the Sun Lounge with her book; she goes in to Doris when the trolley reaches their end.`
14. `globalTimeline`: time `Your eight o'clocks at the hatch, first of anyone` → `Your eight o'clocks at the hatch`; and in that event `at the clinic hatch, first, as always.` → `at the clinic hatch, as always.`
15. `globalTimeline`, Doris's "Every evening": `Doris is always last on the round: the girl is always late with hers. Margaret comes in to her` → `Margaret comes in to her`
16. `globalTimeline`: time `Late, after the police came (the house says about twenty to midnight; you did not look)` → `Late, after the police came (you did not look at a clock)`
17. `scenes[1].hotspots[0].line` → `A full cold mug on the sill, boss; a button and a lens chip under the radiator; a tin behind the curtain.`
18. `crimeScene.backgroundStory`: prefix `What follows is the house's word and the sergeant's, not printed on any exhibit except where an exhibit says the same: never tell the detective that a fact from here is in the case file. ` before `Harbour Reach retirement village, Saltby-on-Sea,`
19. `suspects[s_003].truthPayload`: `It's here. (She takes the letter from her handbag.) 'Dear Mrs Ainsley,` → `It's here, in my handbag. I'll read it you. 'Dear Mrs Ainsley,`
20. `suspects[s_005].truthPayload`: `(She opens the handheld and reads.) Mr Pask, Room 14, N, 21:09. Escalated to: blank. I left it blank.` → `Here it is: Mr Pask, Room 14, N, 21:09. Escalated to: blank. I left it blank. And Mrs Penrose had been crying when I got to her; Mrs Ainsley answered for her, and I let that go too.`
21. `suspects[s_001].relationships` (s_005): `Late with her tablets, like all of them.` → `An agency girl on her first night; Doris hardly knows her.`
22. `suspects[s_005].relationships` (s_001): `Sweet. Kemi took a short answer for an answer at her bedside, and is sorry she did.` → `Sweet; in bed, with Mrs Ainsley beside her, when Kemi came with her tablets.`
23. `scenes[1].extras` "The Sun Lounge": detail → `Along the corridor from the stair door, its door propped open. We can walk along.`
24. `scenes[0].extras`: add `{ name: 'The doorway', detail: "Propped wide open on a wedge. From the armchair you look straight out into the corridor; along it, the stair door, shut, and Mrs Penrose's door ajar beside it." }` and `{ name: 'The book', detail: "A large-print library hardback, shut, on the little table by the armchair. Whose it is, the people will tell you." }`
25. `scenes[0].extras` "The nurse's handheld": detail → `Not here, boss. The agency nurse keeps it.`
26. `suspects[s_004].playbook`: after `I didn't see a clock."` (the "When she heard" line) add ` Her parcel yesterday (Room 16 in the post book): "A new pack of cards from my son, darling. Bill wears them out."`
27. `crimeScene.backgroundStory` and the first `globalTimeline` event: `then Room 14 (the Commander); opposite, Room 16 (Mrs Marsh);` → `then Room 14 (the Commander); across the corridor from Room 15, Room 16 (Mrs Marsh);`; `scenes[1].extras` "Mrs Marsh's door": `Room 16, across the corridor from the stair door, shut.` → `Room 16, across the corridor from Mrs Penrose's door, by the stair door, shut.`
28. `suspects[s_003].playbook`, retreat 2: `put to her from the nurse's handheld:` → `put to her from the nurse's handheld (the nurse's own reading, once she has given it to the detective; a guess does not count):`; retreat 4: `every other person placed elsewhere from the nurse's handheld (` → `every other person placed elsewhere from the nurse's handheld, once she has read it to the detective (`
29. `suspects[s_002].playbook`: `I bellowed a yard from it.` → `I bellowed not two yards from it.`; `suspects[s_004].truthPayload`: `a yard from that landing with her door ajar.` → `two steps from that landing with her door ajar.`

After applying: run `cd game && npx tsx scripts/check-case.ts case_021` and `npx tsx scripts/words.ts case_021`, and have
the play-tester put "Mrs Penrose says you proposed" to the Major before he turns and confirm the referee does not
mark it.

## Tally

Serious 0. Moderate 8 (S1 to S8). Minor 16 (m1 to m16).
