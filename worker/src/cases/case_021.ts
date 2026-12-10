import { Scenario } from '../types';

export const CASE_021: Scenario = {
  id: 'case_021',
  title: "The Eight O'Clocks",
  era: 'Harbour Reach retirement village, Saltby-on-Sea, on the east coast of England, Wednesday 12 November 2025',
  difficulty: 'Medium',
  introText: `You are the detective sent to Harbour Reach, a retirement village at Saltby-on-Sea on the east coast of England, on Thursday morning, 13 November 2025.

At 10:20 last night the night nurse found Commander Gerald Pask, 79, at the foot of the back stairs of the Main House, the village's care home, his neck broken in the fall. Late last night Major Bill Hollins, 82, told the police sergeant: "I roared down those stairs at him at eight o'clock and he went down them. I killed him. I'm eighty-two; let them do their worst." Mrs Doris Penrose, the Commander's fiancée, was in bed along the landing; her old friend Mrs Margaret Ainsley says she sat with her "for her eight o'clocks", as every night, and Mrs Penrose agrees.

A shout is no crime, and the sergeant would close it as an accident. But the agency nurse, Kemi Adeyemi, found his room empty when she came with his eye drops, nobody looked for him until the night check, and the sergeant wants the night looked at before the file is closed on an old soldier's word. Mrs Edie Marsh lives across the landing. The papers are in the case file.`,
  commonKnowledge:
    "On Wednesday night, 12 November 2025, the night nurse found Commander Gerald Pask dead at the foot of the back stairs of the Main House at Harbour Reach (she says at twenty past ten); the police treat it as a fall. Late that night (the police say a quarter to midnight) Major Hollins told the police sergeant in the lounge: \"I roared down those stairs at him at eight o'clock and he went down them. I killed him. I'm eighty-two; let them do their worst.\" The whole house knew it by breakfast.",
  summary:
    "East coast of England, 2025: a retired naval commander is found dead at the foot of a care home's back stairs, and an old soldier says he shouted him down them.",
  tags: ['#CareHome', '#EnglandToday', '#GentleComedy'],
  timekeeping:
    "'The eight o'clocks' is the name of the evening medication round, not a clock time. It reaches each resident at a different time, which only the nurse's own history records. No other words in this case are clock times.",
  crimeScene: {
    victimName: 'Commander Gerald Pask, RN (retired)',
    causeOfDeath: 'A broken neck, from a fall down the back stairs',
    location: 'The foot of the back stairs, the Main House, Harbour Reach retirement village, Saltby-on-Sea',
    timeOfDeath: 'Not fixed. Alive at his evening tablets in the lounge; found dead at 10:20 PM.',
    clues: [
      `The police surgeon's note.\nFound face up at the foot of the back stairs, head toward the garden door. Neck broken in a fall down the flight; dead some hours, "no closer on the night".\nEyes closed. Reading glasses folded in the breast pocket, left lens cracked, a chip gone from its edge.\nBlazer: second button missing, threads torn.\nPockets: handkerchief, Room 14 key, a pencil. No papers, no watch, no phone.`,
      `The top landing.\nOn the sill, a mug of cocoa, full to the brim, cold, with a skin.\nIn the corner under the radiator, away from the stairs: a brass blazer button with torn thread, and a curved chip of spectacle lens.\nBehind the curtain, a travel-sweet tin: six cigarette ends, lipstick on each.\nNo papers.`,
      `The medication chart, evening round, printed by the night nurse for the sergeant.\nIn room order; columns "20:00" and "21:00"; N = not in room.\nRm 6   Fenn      KA (CD).\nRm 12  Ainsley   KA.\nRm 14  Pask      KA; drops (21:00) N.\nRm 15  Penrose   KA.\nRm 16  Marsh     KA; drops (21:00) KA.\nRm 22  Hollins   KA.\nFootnote: "Administration times are held in the history on the nurse's handheld."`,
      `The CD register, one entry, in ink.\n12/11/25, 20:34, R. Fenn, Rm 6, oxycodone. Given by K. Adeyemi; witnessed by L. Dyer.`,
      `Staff statements.\nLorraine Dyer, senior carer: witnessed Mr Fenn's controlled drug and stayed with the agency nurse until she took the trolley up in the lift; Tomasz was with Mr Barlow, Room 7, all that time. Later the nurse radioed that Mr Pask wasn't in his room for his drops; she'd asked up that end and been told he wanders. "I said he'll be down the Anchor, it's quiz night, leave it for the night check. Mind you, he's never missed his drops." She did not tell the night staff: "I'd gone by the time they'd done handover."\nBev Price, night nurse: the handover from the agency nurse had nothing about Room 14. First check 22:05: Room 14 empty, the N on the chart; searched, found him at 22:20. "His eyes were shut, his glasses in his top pocket, his blazer pulled crooked at the front. Somebody had seen to him."`,
      `Statement of the lounge regulars, Joan Pruitt and Stan Ellery.\nAfter the tablets the four of them played crib as always. The Commander made his cocoa in a pan, took an age over it, said "Goodnight, landlubbers" and went off toward the back with it. "Takes it up to that window." "If the Major has a go at him he gives it back double. Every time."`,
      `The handover sheets and the doors.\nGround floor: Rms 1 to 6, 8 and 11, hoist x2 or bedbound, in bed. Rm 7 Barlow, wheelchair, one carer. Rm 9 Pruitt, frame, lift only. Rm 10 Ellery, wheelchair.\nFirst floor: Rm 12 Ainsley, independent. Rm 14 Pask, independent. Rm 15 Penrose, hoist x2, in bed 19:30. Rm 16 Marsh, stick. Rm 18 Lyle, away. Rm 22 Hollins: LIFT ONLY, NO STAIRS (failed L knee; fall on back stairs 2023). All others hoist x2 or bedbound, in bed.\nSigning-in book: last visitor out 19:40, next in 21:45 (night staff). Garden-door camera: nobody in or out all evening. Alarm panel: no alarm.`,
      `Papers from Room 14, in his desk drawer.\nLasting power of attorney (property and finance): donor D. Penrose, attorney G. Pask, registered 2024.\nMrs Penrose's bank statement: £1,500 monthly "attorney's expenses"; £12,000 on 2 October, "car".\nReceipt for notice of marriage, 20 October; ceremony booked 21 November.\nCouncil adult social care, 10 November: "a concern has been raised about the management of Mrs Penrose's finances".`,
      `Reception post book, 12 November.\nRm 7   Barlow    official.\nRm 12  Ainsley   official, signed for.\nRm 15  Penrose   airmail.\nRm 16  Marsh     small parcel.\nRm 22  Hollins   official, signed for.`,
    ],
    backgroundStory:
      "What follows is the house's word and the sergeant's, not printed on any exhibit except where an exhibit says the same: never tell the detective that a fact from here is in the case file. Harbour Reach retirement village, Saltby-on-Sea, on the east coast of England. The Main House is the village's care home with nursing (the village bungalows have no nursing): twenty-three rooms numbered 1 to 24 (there is no Room 13), twenty-two residents on Wednesday night, 12 November 2025, Mrs Lyle of Room 18 being away till Sunday. The detective comes on Thursday morning, 13 November. Ground floor, west to east: the back lobby at the foot of the back stairs, with a fire door to the corridor (kept shut) and the garden door (solid, on a code, alarmed at night, a camera on its outside); the laundry, whose dryers run every evening on the night tariff, and the hairdresser's, shut; Rooms 1 to 3; the lounge and its kitchenette; reception, the clinic room, the lift and the main stairs; the east wing, Rooms 4 to 11, a dead end. Back lobby to lounge about 30 metres; lounge to lift about 15. The back stairs: one straight enclosed flight of sixteen steps from the back lobby up to a top landing about two metres square, with a tall window looking west over the harbour, a deep sill, and the radiator under the sill running into the far corner, where the curtain falls; the window opens only as far as its restrictor; the handrail is on the wall side. The stair door (solid, no glass, on a closer) opens inward from the first-floor corridor onto the landing and is hinged on the side of the head of the flight, so that held open from the corridor it screens the head of the flight. First floor, west end: beside the stair door Room 15 (Mrs Penrose), her door always ajar, a metre and a half from the stair door; then Room 14 (the Commander); across the corridor from Room 15, Room 16 (Mrs Marsh); then the Sun Lounge, its door propped open, its armchair facing the corridor, about four metres from the stair door; then Room 12 (Mrs Ainsley). The corridor runs about forty metres east to the lift and the main stairs, past Rooms 17 to 24; the Major is in Room 22. What carries: a man climbing the back stairs whistling is heard in the Sun Lounge; a loud voice on the landing is heard through the stair door in Rooms 14, 15, 16 and the Sun Lounge, and a low voice is not; without her hearing aids Mrs Penrose hears a bellow or a bang and not ordinary talk; a bellow in the open first-floor corridor carries its whole length, though at the far end the words are lost; nothing on the back stairs is heard in the lounge or the east wing, behind two fire doors and the dryers. Clocks: the lounge has a day clock that says 'Wednesday Evening' and no hours; the Sun Lounge has no clock; the lounge television is off on Wednesdays, cards night. There are no cameras indoors (the residents voted them out in 2023), only outside the front and garden doors; the front door is on a keypad and visitors sign in and out in the book at reception; inside doors have no locks or alarms beyond the residents' own room keys. Each room has a call bell, which goes to the nurse's handheld. The landing has a heat detector, not a smoke detector (the smoke one went off on sea fret through the window and was changed in 2022). The evening medication round: everyone in the house calls it 'the eight o'clocks'. The nurse takes the trolley from the clinic round the whole house, downstairs and up; the residents who sit up have their tablets at the table in the lounge and go up in the lift with the trolley when it comes back for them. Each resident knows their own place in it from habit; the order of it is the nurse's list; nobody in the house speaks of the round by the clock. Asked what 'the eight o'clocks' means, say only that it is what the house calls the evening round; never say yourself whether anyone's 'eight o'clock' or 'eight o'clocks' was or was not at eight, and never set it against the confession or the alibi. Habits everyone in the house knows (the agency nurse, on her first shift, knew none of them): the Commander scorns the lift ('lifts are for cargo'); after his tablets in the lounge he makes his cocoa in a pan, never the microwave, takes it up the back stairs whistling 'Heart of Oak' to the landing window, and stays there till the trolley comes up; then he goes to his room for his glaucoma drops, which he never misses. Twice in October he walked down to the Anchor on quiz night after his drops and the landlord walked him home ('he takes himself off'). He answers every challenge, loudly, and gives it back double. He wears no watch and no call pendant ('I'm not wearing a cowbell'); his telephone stays on charge by his bed. He reads with reading glasses and wears them for nothing else. The Major and Mrs Marsh play crib in the lounge with Joan Pruitt and Stan Ellery after their tablets and go up in the lift with the trolley. Mrs Ainsley reads in the Sun Lounge after her tablets and sits with Mrs Penrose for her eight o'clocks. The Major and the Commander are at each other most nights: the Major bellows, the Commander bellows back. The people: Commander Gerald Pask, RN retired, 79, Room 14, booming, charming, vain, engaged to Mrs Penrose since September, the notice of marriage given at the register office in October and the wedding booked for Friday 21 November; Margaret Ainsley, 81, Room 12, Mrs Penrose's oldest friend, since 1962, who gets about on her own; Doris Penrose, 83, Room 15, a former midwife who does the crossword in ink, hoisted by two carers, in bed by the time the round begins, her hearing aids out at bedtime and kept in a pot by the bed; Major Bill Hollins, 82, Room 22, retired Royal Engineers, with a parade-ground voice and a bad left knee, who since a fall on the back stairs in 2023 uses the lift only, never the stairs, and since being stuck alone in the lift in 2024 rides it only with the trolley, and who writes to the authorities about everything (the council about the gulls, among much else); Edie Marsh, 88, Room 16, forty years in repertory and six in a television serial, who walks with a stick; Kemi Adeyemi, 34, agency nurse, on her first shift at Harbour Reach and, as the only nurse on, the nurse in charge, who did the round. Others, not suspects: Lorraine Dyer, senior carer, and Tomasz Nowak, carer, on the evening shift; Bev Price, night nurse, and Shona Reid, night carer, who came on for the night; Claire Hobday, the registered manager, on leave abroad this week; Joan Pruitt (Room 9) and Stan Ellery (Room 10), the lounge regulars at cards; Mrs Lyle, away; the niece of Mrs Penrose, Linda Kerr, in Toronto. The night, as all of them know it: it was a Wednesday, cards night, the television off; the round went as it always goes; the night staff came on later in the evening; the night nurse found the Commander dead at the foot of the back stairs, at 10:20 PM by her account; the police came, the night carer went round the rooms to say so, and the residents were asked to stay in their rooms; Mrs Ainsley stayed the night in the chair in Mrs Penrose's room. Late that night (the police say at a quarter to midnight), in the lounge, the Major told the police sergeant: 'I roared down those stairs at him at eight o'clock and he went down them. I killed him. I'm eighty-two; let them do their worst.' The whole house knew it by breakfast. Mrs Ainsley says she sat with Mrs Penrose 'for her eight o'clocks', as she does every night, and Mrs Penrose says so too. The agency nurse found the Commander's room empty when she came with his eye drops, and nobody looked for him until the night nurse's check. The police took statements after midnight, treating it as an accident with a confession, and asked nobody a clock time. The agency nurse had gone home at the end of her shift, before he was found, and made no statement in the night; her agency rang her early on Thursday and she has come in to give her account as the nurse in charge. A shout is no crime and the sergeant would close it as an accident, but he wants the night looked at before the file is closed on an old soldier's word. None of the five has been told how the body lay, what was on it, what was found on the landing, or what the chart says. The body has been taken away. WHAT YOU HOLD BESIDES. NONE OF THESE IS PRINTED ON ANY EXHIBIT IN THE CASE FILE: never say that any of them is in an exhibit or in the case file; say whose word it is (the house's, or what you can see at the scene), and give each only when the detective asks about it. (1) The landing has one low night-light at skirting level by the stair door and nothing at the foot of the flight: by the night-light alone the foot of the flight is dark. The full light is a push-button timer, at the top and at the foot of the flight, that stays on two minutes. (2) The stair door has no glass and no sensor; it is on a closer; it opens inward onto the landing and is hinged on the side of the head of the flight, so that held open from the corridor it screens the head of the flight. (3) The Sun Lounge door is propped open, and its armchair faces the corridor, about four metres from the stair door. (4) Mrs Penrose's door stands ajar, a metre and a half from the stair door; her hearing aids sit in a pot by her bed. (5) The garden door is solid. (6) There are no cameras indoors. (7) The home's records, by the home's word: the night nurse printed only the chart view for the sergeant; the full audit report of the round is run only by the registered manager, who is abroad; patient records go to the police only on a written request signed off by the manager or the provider's data-protection officer; the request went in at 8:00 this morning and the provider promises the report by Friday. (8) From the sergeant's notebook, not printed on any exhibit: the senior carer asked Mrs Gale, Mr Dunn and Mrs Kaur (Rooms 1 to 3, beside the back lobby) and none heard a thing over the dryers; Mr Barlow agrees the carer Tomasz was with him; the night nurse told Mrs Penrose with Mrs Ainsley sitting with her; the controlled drug was oxycodone oral solution, 2.5 ml; the council's letter says a social worker will call on 19 November; the button is brass, with an anchor and crown; one arm of his glasses is bent; there was a £2 coin in his pocket; the Commander's handover entry says he declines a pendant. You do not know in what order the round reached anyone, when the mug on the sill was set down, how long it stood, or how the Commander takes his cocoa: nobody has told you, and nothing in the file says. Those are for the people.",
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case21/Crimescene.png',
  killerId: 's_003',
  // The cold open, read by the narrator. Public facts only: nothing of the order of the round, of
  // when the cocoa was set down or how he drinks it, and nothing that points at or away from anyone.
  opening: [
    {
      image: 'open/01-harbour.png',
      caption: 'Harbour Reach, Saltby-on-Sea.',
      say: 'Harbour Reach, on the east coast of England. Wednesday night: cards night in the Main House.',
    },
    {
      image: 'open/02-trolley.png',
      caption: "The eight o'clocks.",
      say: "Every evening the nurse takes the trolley of tablets round the whole house. Everybody here calls the evening round the eight o'clocks.",
    },
    {
      image: 'open/03-stairs.png',
      caption: 'The foot of the back stairs.',
      say: 'At twenty past ten the night nurse found Commander Gerald Pask, seventy-nine, dead at the foot of the back stairs, his neck broken.',
    },
    {
      image: 'open/04-lounge.png',
      caption: 'A quarter to midnight.',
      say: "At a quarter to midnight Major Bill Hollins told the police sergeant: I roared down those stairs at him at eight o'clock, and he went down them.",
    },
    {
      image: 'lineup',
      caption: 'Five who were there.',
      say: "His fiancée, in bed along the landing. The Major. Her oldest friend, who sat with her for her eight o'clocks. The actress across the landing. And the agency nurse, on her first night.",
    },
    {
      image: 'lineup',
      caption: 'Before the file is closed.',
      say: "A shout is no crime, detective. But the sergeant wants the night looked at before the file is closed on an old soldier's word.",
    },
  ],
  // Two places to walk, the gatekeeper's ruling: (1) the Sun Lounge, four metres along the corridor
  // from the stair door, where the sergeant's papers lie spread on the low table (first, because the
  // check wants four hotspots in the first place); (2) the top landing of the back stairs, as found
  // on Thursday morning, the stair door open onto the first-floor corridor (Mrs Penrose's door ajar).
  // The body is not here: he was found at the foot of the flight and has been taken away.
  // Exhibit 5 (the regulars' statement) has no hotspot. Yaw and pitch are placeholders until measured.
  scenes: [
    {
      name: 'The Sun Lounge',
      place: 'the Sun Lounge along the first-floor corridor, where the sergeant left his papers',
      still: 'Crimescene2.png',
      panorama: 'scene/panorama.png',
      hspan: 360,
      vspan: 180,
      start: { yaw: -50, pitch: -18 },
      greeting: "The Sun Lounge, boss. The sergeant's papers are spread on the low table. The landing is along the corridor, through the stair door.",
      hotspots: [
        {
          clue: 2,
          yaw: -89,
          pitch: -59,
          label: 'The medication chart',
          line: "The evening round's medication chart, boss, as the night nurse printed it for the sergeant. It's in the case file.",
          photo: 'scene/clue-3.png',
          unread: true,
        },
        {
          clue: 3,
          yaw: -52,
          pitch: -59,
          label: 'The CD register',
          line: 'The controlled-drugs register, boss: one entry in ink, 20:34, Mr Fenn, Room 6, given by K. Adeyemi, witnessed by L. Dyer.',
          photo: 'scene/clue-4.png',
        },
        {
          clue: 4,
          yaw: -11,
          pitch: -60,
          label: 'Staff statements',
          line: "Statements from the senior carer and the night nurse, boss. They're in the case file.",
          photo: 'scene/clue-5.png',
          unread: true,
        },
        {
          clue: 6,
          yaw: 20,
          pitch: -60,
          label: 'The handover sheets',
          line: "The handover sheets, boss, with the signing-in book, the garden-door camera and the alarm panel. They're in the case file.",
          photo: 'scene/clue-7.png',
          unread: true,
        },
        {
          clue: 7,
          yaw: 48,
          pitch: -61,
          label: 'Papers from Room 14',
          line: "Papers from the Commander's desk drawer, boss, brought along for the sergeant. They're in the case file.",
          photo: 'scene/clue-8.png',
          unread: true,
        },
        {
          clue: 8,
          yaw: 80,
          pitch: -59,
          label: 'The post book',
          line: "Reception's post book for yesterday, boss. It's in the case file.",
          photo: 'scene/clue-9.png',
          unread: true,
        },
      ],
      extras: [
        { name: 'The armchair', detail: 'A wingback armchair facing the corridor through the propped door; the stair door is about four metres off.' },
        { name: 'A clock', detail: 'There is no clock in this room.' },
        { name: 'The table and the lamp', detail: "A low table with the sergeant's papers spread on it; a standard lamp by the armchair, off." },
        { name: 'The window and the shelves', detail: 'A sash window over the roofs to the sea; bookshelves, a second armchair. Nothing that helps.' },
        { name: "Mrs Penrose's door", detail: "Room 15, beside the stair door, ajar a hand's width, as always. Mrs Penrose is in there; we don't go in." },
        { name: 'The order of the round', detail: "Nothing here gives the order of the round, boss: the chart lists rooms, not the round. That's for the people." },
        { name: "The nurse's handheld", detail: 'Not here, boss. The agency nurse keeps it.' },
        { name: 'The doorway', detail: 'Propped open on a wedge. From the armchair you see straight along the corridor to the stair door.' },
        { name: 'The book', detail: 'A large-print library hardback, shut, by the armchair. Whose it is, the people will tell you.' },
      ],
    },
    {
      name: 'The top landing',
      place: 'the top landing of the back stairs in the Main House, where he went over',
      still: 'Crimescene.png',
      panorama: 'scene2/panorama.png',
      hspan: 360,
      vspan: 180,
      start: { yaw: 108, pitch: -30 },
      greeting: "The top landing of the back stairs, boss. He was found at the foot of this flight. Look round.",
      hotspots: [
        {
          clue: 1,
          yaw: 120,
          pitch: -57,
          label: 'The sill and the corner',
          line: 'A full cold mug on the sill, boss; a button and a lens chip under the radiator; a tin behind the curtain.',
          photo: 'scene2/clue-2.png',
        },
        {
          clue: 0,
          yaw: 0,
          pitch: -52,
          label: 'The head of the stairs',
          line: "Sixteen steps down to the back lobby, boss. He was found at the foot. The surgeon's note is in the case file.",
          photo: 'scene2/clue-1.png',
        },
      ],
      extras: [
        { name: 'The stair door', detail: 'Solid, no glass, on a closer, hinged at the stairs side: held open from the corridor, it screens the head of the flight.' },
        { name: 'The light', detail: 'One low night-light by the stair door; a push-button for the full light.' },
        { name: 'The Commander', detail: "He isn't here, boss: found at the foot of the flight and taken away. How he lay is in the surgeon's note." },
        { name: 'The back stairs', detail: "Sixteen carpeted steps straight down, handrail on the wall side. By the night-light the foot is dark; push-buttons top and foot give two minutes' light." },
        { name: 'The back lobby', detail: 'At the foot: the solid garden door, coded and alarmed, a camera outside; a fire door, kept shut. The camera is on the handover sheets.' },
        { name: 'The window and the sill', detail: 'A tall sash window west over the harbour, open only to its restrictor; a deep sill. Only the mug was on it.' },
        { name: 'The radiator and the corner', detail: "Under the sill, running into the far corner where the curtain falls; the night-light doesn't reach it. What lay there is in the landing's entry." },
        { name: 'The curtain', detail: 'One long striped curtain, drawn back into the corner. The tin was at its foot.' },
        { name: 'The ceiling', detail: 'A pendant light, off, and a heat detector: heat, not smoke; the smoke one kept going off on sea fret.' },
        { name: "Mrs Penrose's door", detail: 'Room 15, a metre and a half from the stair door, ajar as always; her hearing aids sit in a pot by her bed.' },
        { name: "The Commander's door", detail: "Room 14, next to Mrs Penrose's, shut." },
        { name: "Mrs Marsh's door", detail: "Room 16, across from Mrs Penrose's, by the stair door, shut." },
        { name: 'The Sun Lounge', detail: 'Along the corridor, its door propped open. We can walk along.' },
        { name: "Mrs Ainsley's door", detail: 'Room 12, past the Sun Lounge, shut.' },
        { name: 'The corridor', detail: 'About forty metres east to the lift and the main stairs, past Rooms 17 to 24; the Major is in 22. No cameras indoors.' },
        { name: 'Anything to read on the landing', detail: 'No papers on the landing or the stairs, boss.' },
        { name: 'The mug and the cocoa', detail: "Nothing here says when that mug was set down, how long it stood, or how he took his cocoa. That's for the people." },
      ],
    },
  ],
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    panels: [
      {
        image: 'finale/r7m2k-1.png',
        caption: 'A letter to the Public Guardian.',
        say: "On the fifth of November Margaret Ainsley wrote to the Public Guardian about the Commander and her friend's money. On Wednesday the answer came: it could do nothing.",
      },
      {
        image: 'finale/r7m2k-2.png',
        caption: 'Up the back stairs, whistling.',
        say: 'Long before the trolley came up, he climbed the back stairs with his cocoa. She stepped out and gave him the letter. He read it, and laughed.',
      },
      {
        image: 'finale/r7m2k-3.png',
        caption: 'Take your hands off.',
        say: 'She took him by the lapels and shoved. He went over backwards. She went down, closed his eyes, folded his glasses into his pocket and took her letter back.',
      },
      {
        image: 'finale/r7m2k-4.png',
        caption: 'Shouting at a dead man.',
        say: 'Later the Major came up with the trolley and roared at the dark landing. Nobody answered.',
      },
      {
        image: 'finale/r7m2k-5.png',
        caption: "The last of the eight o'clocks.",
        say: "Margaret sat with Doris for her eight o'clocks, as she said: the last of the round, after nine.",
      },
    ],
  },
  // The partner's one question, the owner's decision of 9 December 2026. Conan is given nothing
  // else of the solution, and not the answer (Kemi's handheld, once she is open).
  partnerQuestion: {
    when: "a suspect has actually told the detective that they came upstairs with the trolley (\"came up with the trolley\", \"up in the lift with the trolley\", or the same in other words); the detective's own words, a refusal or a denial do not count; and the nurse has not already read the order of the round to the detective",
    ask: 'In what order did the trolley reach them?',
  },
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "Margaret Ainsley, 81, forty years a ward sister, killed Commander Gerald Pask by shoving him backwards down the back stairs, about 20:32 to 20:33 by the author's notes, long before the trolley came upstairs. He held the lasting power of attorney of her oldest friend, Doris Penrose, drew on Doris's account, and was to marry her on 21 November, which would revoke Doris's will. The Public Guardian had answered Margaret's complaint that morning: it could not investigate, because Doris has capacity. When he came up whistling with his cocoa she stepped onto the landing and gave him the letter. He read it in his reading glasses, boomed 'The Public Guardian!' and laughed, and she took him by the lapels and shoved. Then she went down, closed his eyes, folded his glasses into his pocket, took her letter back and sat on in the Sun Lounge. 'The eight o'clocks' is the name of the round, which ran from 19:55 to 21:20. The Major roared at the dark landing at about 20:46, thirteen minutes after the fall, and confessed in good faith that his roar had killed him. Margaret's alibi, that she sat with Doris for her eight o'clocks, is true, but Doris was last on the round, at 21:16.",
    victim: {
      who: "Commander Gerald Pask, RN retired, 79, Room 14 of the Main House at Harbour Reach. Booming, charming and vain. Engaged to Doris Penrose since September; notice of marriage given on 20 October; the wedding booked for Friday 21 November. Since 2024 the attorney under her lasting power of attorney for property and finance. He scorned the lift, took his cocoa up the back stairs every night whistling 'Heart of Oak', and never missed his glaucoma drops.",
      perspective: "The file shows him only through what he did and said. He took Doris's money as his due and saw no one who could stop him. He played to the room: 'Goodnight, landlubbers', 'Here's the agency' to the nurse's face, every challenge from the Major given back double. Faced with the Public Guardian's letter he read the law as his shield: 'She has capacity. They can't touch me. Doris will sign whatever I put in front of her.' The file does not say whether he knew who had raised the council's concern; the backbone says he did not.",
      emotions: "Amusement and scorn at the end: he laughed at the letter. The file gives no other feeling of his on the night.",
      motivations: "Comfort and standing: the monthly expenses, the car, and the marriage. That he meant to inherit is Margaret's belief, built from the car and his naval pension; he never says so.",
      fears: "Going blind: 'terrified of the dark', Doris says, which is why he never missed his drops. The backbone adds being poor and being found out.",
      lastHours: "At 20:20 he has his tablets at the lounge table. He makes his cocoa in a pan, and at about 20:28 (the author's notes) says 'Goodnight, landlubbers' and goes off toward the back with his mug while the crib goes on. Between about 20:29 and 20:31 he climbs the back stairs whistling. Margaret says, low, 'Gerald, a word.' He sets the mug on the sill, full, and reads her letter in his reading glasses. He booms, laughs, and says Doris will sign whatever he puts in front of her. Margaret takes his lapels; his glasses strike the radiator; he shouts 'Take your hands off—' and goes over backwards down the sixteen steps, about 20:32 to 20:33. Between 20:34 and 20:39 she closes his eyes, pockets his glasses and takes her letter. At about 20:46 the Major roars at the landing; at about 21:02 Edie touches the cold mug; at 21:09 his drops are coded N. The night nurse finds him at 22:20.",
      holds: [
        { over: "s_001", what: "He held her power of attorney and was drawing on her account: £1,500 a month in expenses, £12,000 on 2 October for a car. She half knew and had not wanted to look. On 21 November he would be her husband, and the marriage would revoke her will. And on the landing he laughed at the Public Guardian, at her money and at her." },
        { over: "s_002", what: "He was to marry the woman Bill loves, who had refused Bill in October because she had said yes to Gerald. The two men were at each other most nights, and Bill had reported his driving of the car bought with her money to the DVLA." },
        { over: "s_003", what: "He stood between Margaret and her friend's safety: as she saw it, living on Doris's money and marrying her to inherit. Her complaint to the Public Guardian had failed that morning, and he laughed at it to her face." },
        { over: "s_004", what: "On Sunday he found her tin of cigarette ends behind the landing curtain and said it would go to the manager on Friday, the day Claire Hobday is back. That could cost Edie her place, and her son would learn she had not given up." },
        { over: "s_005", what: "Nothing but contempt: 'the agency', to her face, on her first shift. His empty room became her failure, a missing resident with no search and no escalation, and her agency had already given her a final warning." },
      ],
    },
    evidence: [
      { meaning: "How he died and who was with him. Face up, head toward the garden door: he went over backwards from the top, facing someone. His reading glasses, which he wore for nothing but reading, were on his face when he fell: the left lens is cracked and its chip lies on the landing. Someone then closed his eyes and folded the glasses into his pocket, which is Margaret, kneeling by him between 20:34 and 20:39. The torn button means hands on him. No papers: what he was reading had been taken away. The surgeon cannot fix the time.", points: ["s_003"] },
      { meaning: "The landing as she left it. The mug was set down full as he arrived and never touched; he drinks his cocoa scalding the moment he reaches the window (Edie, once open), so he died on arriving, not later. The button and the lens chip lie in the corner under the radiator, away from the stairs: the glasses struck the radiator as Margaret seized his lapels. The tin with lipstick on six ends is Edie's, from years of three cigarettes a night; it is her secret, not the murder. No papers here either.", points: ["s_003", "s_004", "s_002"] },
      { meaning: "The trick in print. The '20:00' column is the name of the round, not a time: one column of initials and no minutes, the minutes held only in the handheld history. Room 14's drops coded N: a man who never missed his drops was not there for them. Room 16's drops given. Room 15 is listed in room order, which hides that she was last of all.", points: ["s_005", "s_002", "s_003", "s_001"] },
      { meaning: "Kemi's alibi. At 20:34, within a minute or two of the fall, she was giving Mr Fenn his controlled drug with Lorraine Dyer as witness, in the east wing, far from the back stairs.", points: ["s_005"] },
      { meaning: "Three things. Lorraine places Kemi from the controlled drug to the lift, and Tomasz with Mr Barlow. Kemi 'asked up that end' and was told he wanders: those are Margaret's words, 'He takes himself off, dear', said to stop a search. Bev's line that the handover had nothing about Room 14 is what breaks Kemi. Bev's account of the body, eyes shut, glasses in the top pocket, blazer pulled crooked at the front, says someone saw to him after hands had been on him.", points: ["s_005", "s_003"] },
      { meaning: "The regulars put the Major and Edie at the crib table, and the Commander going off toward the back with his cocoa while they played, not with the trolley. 'He gives it back double' is why the unanswered roar matters: a living Pask would have answered Bill.", points: ["s_002", "s_004"] },
      { meaning: "The circle closed. Doris hoisted by two and in bed at 19:30; the Major lift only, never the stairs; every other first-floor resident hoisted, bedbound or away, but for Edie with her stick, Pask and Margaret, who gets about on her own. Nobody came in or out. Of those who could reach the landing before the trolley came up, only Margaret was upstairs.", points: ["s_001", "s_002", "s_003", "s_004"] },
      { meaning: "The motive, and the false trail at Doris. The power of attorney, the expenses, the £12,000 car, the notice of marriage and the booked ceremony are what Margaret saw and feared. The council's 'concern' of 10 November is her own referral, and the Public Guardian passing her letter on.", points: ["s_003", "s_001"] },
      { meaning: "Two signed-for official letters. Room 12's is the Public Guardian's reply to Margaret, in her handbag all evening; with Doris's 'The Public Guardian!' it opens her secret. Room 22's is the DVLA's reply to the Major. Room 15's airmail is the niece's monthly letter; Room 16's parcel is a pack of cards from Edie's son. Room 7's official letter, to Mr Barlow, the file says nothing about.", points: ["s_003", "s_002", "s_001", "s_004"] },
    ],
    solution: {
      how: "After her tablets at the clinic hatch at 19:58, first on the round, Margaret sat alone in the Sun Lounge, her door propped open and the letter in her handbag. When she heard Pask whistling up the back stairs she opened the stair door, pressed the light and stepped out to him. He put his full mug on the sill, read her letter in his reading glasses, boomed and laughed, and she took him by the lapels and shoved him backwards down the flight, at about 20:32 to 20:33. She went down, closed his eyes, folded his glasses into his pocket, picked up her letter and was back in her chair by 20:39, before Kemi and Lorraine had brought the trolley up. The Major roared at a dead man at about 20:46. At 21:10 she told the nurse that Pask wanders, and then she went in to Doris, who was last on the round: Doris's eight o'clocks came at 21:16, so 'I sat with her for her eight o'clocks' covered nothing.",
      why: "She believed he was living on her oldest friend's money under the power of attorney and meant to marry her for her estate, since the marriage would revoke a will in the niece's favour. The Public Guardian had answered that it could do nothing because Doris had capacity. She went out to make him call off the wedding; he laughed and said Doris would sign whatever he put in front of her. It was not planned. She kept quiet afterwards because owning the fall meant Doris learning that Margaret had reported him and had killed him, and she wanted to be the one holding Doris when she was told.",
      proof: [
        "The papers leave the confession standing and show the shape of the night: one '20:00' column with no minutes (exhibit 3), the register at 20:34 (exhibit 4), a full cold mug, a torn button and a lens chip on the landing (exhibit 2), glasses folded in the pocket and eyes closed (exhibits 1 and 5), the motive papers (exhibit 8), and signed-for official letters for Rooms 12 and 22 (exhibit 9).",
        "Bev's statement that the handover had nothing about Room 14 (exhibit 5) breaks Kemi. Her handheld gives the round: Mrs Ainsley first at 19:58; Room 23 at 20:46, where she heard the bellow; Mrs Marsh's drops at 21:06, smoke and mint; Room 14 N at 21:09; Mrs Penrose last at 21:16, in tears, Mrs Ainsley answering for her. And it was Mrs Ainsley who said 'He's always wandering'.",
        "The tin of lipsticked ends (exhibit 2) with Kemi's word of smoke breaks Edie: she smoked on the landing after Bill's bellow, while the nurse was with Mr Ince, and the mug was brim full and cold with a skin. Asked, he left the lounge long before the trolley, a hand or two of crib before it, and he never lets his cocoa sit.",
        "Edie's opened account with Kemi's word of Doris's tears breaks Doris: 'The Public Guardian!', his laugh, 'Take your hands off—', a crash, a long quiet, and only then Bill. 'It wasn't Bill.' He died as he reached the top, before the trolley came up.",
        "Doris's order breaks the Major's belief: 'Then I was shouting at a dead man.' He gives the October proposal, that Room 22's letter was the DVLA's, and that Margaret did not look up when he roared, though she always tells him to pipe down.",
        "Doris's 'The Public Guardian!' with Room 12's signed-for letter (exhibit 9) opens Margaret's secret: the complaint of 5 November and the reply in her handbag. He had his reading glasses on at the top (exhibits 1 and 2), and nothing to read was left on him or the landing: he was reading her letter when he went over.",
        "Someone had hold of him: the shout (Doris), the button torn under the radiator (exhibit 2), the lapels pulled crooked (exhibit 5). Nobody else could reach the landing before the trolley: Kemi with Lorraine (exhibits 4 and 5), the Major and Edie at the crib table (exhibit 6 and each other), Doris hoisted, the rest unable or away, no outsider (exhibit 7).",
        "Margaret retreats only to what is put to her: 'I found him at the foot, gone', then 'He was alive when I left him'. Doris heard no gap between the laugh, the shout and the crash. She never concedes her hands on him.",
      ],
    },
    continuity: [],
  },
  globalTimeline: [
    // ---- What all five know ----
    {
      time: 'Before last night',
      description:
        "The Main House of Harbour Reach retirement village, Saltby-on-Sea: a care home with nursing, twenty-three rooms numbered 1 to 24 (no Room 13), twenty-two residents last night, Mrs Lyle of Room 18 away till Sunday. Ground floor, west to east: the back lobby at the foot of the back stairs, with a fire door to the corridor (kept shut) and the garden door (solid, on a code, alarmed at night, a camera on its outside); the laundry, whose dryers run every evening on the night tariff, and the hairdresser's, shut; Rooms 1 to 3; the lounge and its kitchenette; reception, the clinic room, the lift and the main stairs; the east wing, Rooms 4 to 11, a dead end. The back stairs: one straight enclosed flight of sixteen steps up to a top landing about two metres square, with a tall window west over the harbour, on its restrictor, a deep sill, and the radiator under it running into the far corner, where the curtain falls. The stair door (solid, no glass, on a closer) opens inward from the first-floor corridor onto the landing and is hinged on the side of the head of the flight, so that held open from the corridor it screens the head of the flight. One low night-light at skirting level on the landing by the stair door, nothing at the foot: by it you cannot see the bottom of the flight. The full light is a push-button timer at the top and the foot, two minutes. Handrail on the wall side. No camera, no door sensor. First floor, west end: beside the stair door Room 15 (Mrs Penrose), her door always ajar, a metre and a half from the stair door; then Room 14 (the Commander); across the corridor from Room 15, Room 16 (Mrs Marsh); then the Sun Lounge, door propped open, its armchair facing the corridor, about four metres from the stair door; then Room 12 (Mrs Ainsley). The corridor runs about forty metres east to the lift and the main stairs, past Rooms 17 to 24; the Major is in Room 22. What carries: a man climbing the back stairs whistling is heard in the Sun Lounge; a loud voice on the landing is heard through the stair door in Rooms 14, 15, 16 and the Sun Lounge, a low voice is not; without her hearing aids Mrs Penrose hears a bellow or a bang and not ordinary talk; a bellow in the open first-floor corridor carries its whole length, though at the far end the words are lost; nothing on the back stairs is heard in the lounge or the east wing. The lounge's day clock says 'Wednesday Evening' and no hours; the Sun Lounge has no clock; the television is off on Wednesdays, cards night. No cameras indoors; cameras only outside the front and garden doors; visitors sign the book at reception; inside doors have no locks or alarms beyond the residents' room keys. Each room's call bell goes to the nurse's handheld. The landing has a heat detector, not a smoke detector.",
      witnesses: ['all'],
    },
    {
      time: 'Before last night',
      description:
        "The people: Commander Gerald Pask, RN retired, 79, Room 14, booming, charming, vain, engaged to Mrs Penrose since September, notice of marriage given at the register office in October, the wedding booked for Friday 21 November; Margaret Ainsley, 81, Room 12, Mrs Penrose's oldest friend since 1962, who gets about on her own; Doris Penrose, 83, Room 15, a former midwife who does the crossword in ink, hoisted by two carers, in bed by the time the round begins, her hearing aids out at bedtime in a pot by the bed; Major Bill Hollins, 82, Room 22, retired Royal Engineers, a parade-ground voice, a bad left knee, lift only since a fall on the back stairs in 2023, and since being stuck alone in the lift in 2024 he rides it only with the trolley; he writes to the authorities about everything; Edie Marsh, 88, Room 16, forty years in repertory and six in a television serial, walks with a stick; Kemi Adeyemi, 34, agency nurse, on her first shift at Harbour Reach last night and, as the only nurse on, the nurse in charge. Others: Lorraine Dyer, senior carer, and Tomasz Nowak, carer (evening shift); Bev Price, night nurse, and Shona Reid, night carer; Claire Hobday, the registered manager, on leave abroad this week; Joan Pruitt (Room 9) and Stan Ellery (Room 10), the lounge regulars at cards.",
      witnesses: ['all'],
    },
    {
      time: 'Every evening',
      description:
        "The evening medication round is called 'the eight o'clocks' by everyone in the house; to the residents it is simply its name, like 'breakfast'. The nurse takes the trolley from the clinic round the whole house, downstairs and up; the residents who sit up have their tablets at the table in the lounge and go up in the lift with the trolley when it comes back for them. Each resident knows their own place in it from habit; the order of the whole round is the nurse's list. Nobody speaks of it by the clock.",
      witnesses: ['all'],
    },
    {
      time: 'Reported, by breakfast',
      description:
        "Commander Pask was found by the night nurse at the foot of the back stairs last night, dead; she says at twenty past ten. The police treat it as a fall. Late in the night (the police say a quarter to midnight) Major Hollins told the police sergeant, in the lounge: \"I roared down those stairs at him at eight o'clock and he went down them. I killed him. I'm eighty-two; let them do their worst.\" The whole house knew it by breakfast. The police took statements after midnight and asked nobody for a clock time. Nobody has been told how the body lay, what was on it, what was found on the landing, or what the medication chart says. 'Twenty past ten' and 'a quarter to midnight' are what they were told, never a time any of the five saw on a clock.",
      witnesses: ['all'],
    },
    {
      time: 'Every evening, as the house knows it',
      description:
        "Habits everyone in the house knows: the Commander scorns the lift ('lifts are for cargo'); after his tablets in the lounge he makes his cocoa in a pan, never the microwave, takes it up the back stairs whistling 'Heart of Oak' to the landing window, and stays there till the trolley comes up; then he goes to his room for his glaucoma drops, which he never misses. Twice in October he walked down to the Anchor on quiz night after his drops and the landlord walked him home: 'he takes himself off'. He answers every challenge, loudly, and gives it back double. He wears no watch and no call pendant ('I'm not wearing a cowbell'), and his telephone stays on charge by his bed. He reads with reading glasses and wears them for nothing else. The Major and Mrs Marsh play crib in the lounge with Joan and Stan after their tablets and go up in the lift with the trolley. Mrs Ainsley reads in the Sun Lounge after her tablets and sits with Mrs Penrose for her eight o'clocks. The Major and the Commander are at each other most nights; the Major bellows, the Commander bellows back. Every resident knows that Margaret Ainsley was a ward sister for forty years.",
      witnesses: ['s_001', 's_002', 's_003', 's_004'],
    },
    {
      time: 'Last night, after the round, as the residents know it',
      description:
        "It was a Wednesday, cards night, the television off. The round went as it always goes. The night nurse and night carer came on later. The night nurse found the Commander dead at the foot of the back stairs. The police came; the night carer, Shona Reid, went round the rooms to say so, and that the Commander had been found at the foot of the back stairs, and the residents were asked to stay in their rooms. Mrs Ainsley stayed the night in the chair in Mrs Penrose's room. Residents had breakfast in their rooms.",
      witnesses: ['s_001', 's_002', 's_003', 's_004'],
    },
    // ---- Before last night: private ----
    {
      time: 'Since 2024 and this autumn',
      description:
        "Gerald holds Doris's lasting power of attorney for property and finance, registered in 2024 with the Office of the Public Guardian; she signed it, gladly, and knows the name of that office. He takes 'expenses' from her account every month for his trouble, and in October he bought a car with her money, which he told her of and she agreed to, more or less. She has never read a bank statement since he took it on ('Gerald does all that') and knows no sums. Her will is in favour of her niece, Linda Kerr, in Toronto; she knows only vaguely that a marriage revokes a will and has not thought of it. She half knows what he has been taking and has not wanted to look.",
      witnesses: ['s_001'],
    },
    {
      time: 'October',
      description:
        "Bill Hollins proposed to Doris Penrose, already engaged to Gerald. She said no, \"because I'd said yes to Gerald, God help me\". Bill said: \"That man is after your money; I'll have him reported.\"",
      witnesses: ['s_001', 's_002'],
    },
    {
      time: 'October',
      description:
        "Bill wrote to the DVLA about Pask's driving: Pask bought a car with Doris's money in October and drives it into town from the village car park ('Man's a menace'). He never reported Pask over Doris's money, to the council, the Public Guardian or anyone: it was the lady's own money and her own choice, a letter from the man she had just refused would look like spite, to her and to him, and he did not know whom one writes to about a power of attorney. He knows only that Pask 'does Doris's money'. He has kept the proposal to himself out of pride, and so as not to have the lady's name bandied about.",
      witnesses: ['s_002'],
    },
    {
      time: 'Since 2024 and this autumn',
      description:
        "Doris told Margaret when Gerald's power of attorney was registered, in 2024, and years ago that her will leaves everything to her niece Linda Kerr in Toronto ('Linda's all the family I've got'). Margaret knows that a marriage revokes a will. She has watched Gerald: a new car in the village car park this autumn, and him on a naval pension that barely pays his fees; she believes he is living on Doris's money and means to inherit by marrying her.",
      witnesses: ['s_003'],
    },
    {
      time: '4 and 5 November',
      description:
        "On 4 November, renewing her bus pass at the town hall, Margaret saw the notice of marriage. On 5 November she wrote to the Office of the Public Guardian about Gerald's handling of Doris's money and made a safeguarding referral to the council. She told nobody. Doris knows nothing of it and would call it a betrayal. The council has not contacted Margaret.",
      witnesses: ['s_003'],
    },
    {
      time: 'For years, and Sunday 9 November',
      description:
        "Edie smokes three cigarettes a night, in her red lipstick, out of the landing window on its restrictor, by the night-light only (smokers don't press lights), ash and ends into a travel-sweet tin behind the landing curtain, and a mint after. She has stood at that window with the Commander on many evenings. On Sunday he found her tin behind the curtain: \"That tin goes to the manager on Friday, Mrs Marsh.\" The manager, Claire Hobday, is back from leave on Friday 14 November; that is why Friday. Edie left the tin where it was, out of defiance. She has not forgiven him. If the cigarettes come out she fears being asked to leave, and her son, who thinks she gave up, knowing.",
      witnesses: ['s_004'],
    },
    {
      time: 'Wednesday morning',
      description:
        "Margaret signed the reception post book herself for an official letter: the Office of the Public Guardian's reply, Birmingham, dated 10 November 2025: \"Dear Mrs Ainsley, Thank you for your letter of 5 November about the lasting power of attorney for property and financial affairs made by Mrs Doris Penrose, in which Commander Gerald Pask is the attorney. We can investigate an attorney only where the donor lacks mental capacity to make decisions about their finances. From the information you have given us, Mrs Penrose has capacity, so we are unable to investigate. We have passed your concerns to the adult social care team at the local council, who may contact you. Yours sincerely, Investigations Team, Office of the Public Guardian.\" She put it in her handbag and carried it with her all day and evening; it is in her handbag now, beside Doris's bed.",
      witnesses: ['s_003'],
    },
    {
      time: 'Wednesday morning',
      description:
        "Bill signed for an official letter from Swansea: the DVLA thanked him for his information, said they would make enquiries into the driver's fitness to drive, and said they could not tell him the outcome. A soldier does not report a man behind his back: he meant to tell Pask to his face.",
      witnesses: ['s_002'],
    },
    {
      time: 'Wednesday morning',
      description:
        "Doris had an airmail letter from her niece Linda in Toronto: her usual monthly letter, family news, a photograph of the children, good wishes for the wedding. Nothing about money or the will.",
      witnesses: ['s_001'],
    },
    {
      time: 'Every evening',
      description:
        "Margaret comes in to her when the trolley reaches their end of the corridor, for her eight o'clocks, and puts her hearing aids in so she can hear the girl.",
      witnesses: ['s_001'],
    },
    {
      time: 'Every evening',
      description:
        "Margaret has her tablets at the clinic hatch and goes up in the lift to the Sun Lounge with her book; she goes in to Doris when the trolley reaches their end. She tells Bill Hollins to pipe down every night he bellows. She half knows Edie smokes at the landing window, as most of the house does, and has never said so.",
      witnesses: ['s_003'],
    },
    {
      time: 'Start of the shift',
      description:
        "Kemi's first shift at Harbour Reach; the only nurse on, so the nurse in charge. Her son, six, is with a childminder who goes home at ten. Her agency gave her a final warning last spring for a late escalation: one more and they stop sending her, and then the Nursing and Midwifery Council. She locked her phone away, as agency staff do. At the start of the shift Lorraine Dyer told her: \"Mrs Ainsley's always first at the hatch, Mrs Penrose is always last, and the eights are never done before nine here, love, so don't panic.\" Lorraine also told her Mrs Ainsley is a retired ward sister. The round list on the handheld runs in the house's order, hatch first and Room 15 last, with each resident's photograph and name. A nurse logged in on a handheld can open the history of her own entries; it holds each entry's minute; the handheld shows the time in its corner, and she does not look at it. She knows none of the house's habits.",
      witnesses: ['s_005'],
    },
    // ---- The evening ----
    {
      time: 'After the carers hoisted you to bed, before the round',
      description:
        "Lorraine and Tomasz hoisted Doris into bed. She took her hearing aids out and put them in the pot by the bed, as always. Her door stood ajar, as always.",
      witnesses: ['s_001'],
    },
    {
      time: '19:55 to 19:58 (read from her handheld history)',
      description:
        "Kemi took the trolley from the clinic at 19:55. The clinic hatch: Mrs Ainsley, first of the round, 19:58 (a slight upright lady; her photograph and name on the handheld). Then Rooms 1 to 3.",
      witnesses: ['s_005'],
    },
    {
      time: 'Your eight o\'clocks at the hatch',
      description:
        "Margaret had her tablets from the agency nurse at the clinic hatch, as always. She went up in the lift to the Sun Lounge with her book (a large-print library hardback) and her handbag, the Public Guardian's letter in it. She propped the door open, as always, to hear Doris's bell; her chair faces the corridor. Doris's aids were out: they come out when the carers hoist her to bed, before the round. Her plan: to show Gerald the letter at his window when he came up with his cocoa, out of Doris's hearing, and tell him to call the wedding off.",
      witnesses: ['s_003'],
    },
    {
      time: 'Your eight o\'clocks in the lounge',
      description:
        "The agency nurse gave the tablets at the table in the lounge: the Major, the Commander, Mrs Marsh, Joan and Stan. The Commander called the nurse \"the agency\" to her face. Then crib: Bill, Edie, Joan and Stan, as every Wednesday. The Commander made his cocoa in a pan at the kitchenette, took an age about it, said \"Goodnight, landlubbers\" (Bill: \"Goodnight, Commander.\"), and went off toward the back with his mug. Bill had his cards to mind and did not mark when he went, or where the nurse was then. Neither Bill nor Edie left the card table, nor did Joan or Stan, until the trolley came back.",
      witnesses: ['s_002', 's_004'],
    },
    {
      time: '20:17 to 20:23 (read from her handheld history)',
      description:
        "The lounge: tablets at the table for the Major (20:18), Mr Pask (20:20), Mrs Marsh (20:21) and the two regulars. Mr Pask called her \"the agency\" to her face: \"Here's the agency.\" He was fine: colour good, a voice like a foghorn. She took the trolley east at about 20:23; he was at the table and had not started any cocoa that she noticed. She was not watching him.",
      witnesses: ['s_005'],
    },
    {
      time: '20:25 to 20:34 (read from her handheld history and the CD register)',
      description:
        "Room 4 at 20:25, Room 5 at 20:27. From Room 5's door she radioed Lorraine to witness a controlled drug; Lorraine came straight to the clinic, and Tomasz stayed with Mr Barlow in Room 7. They signed the oxycodone oral solution out of the CD cupboard together; she gave it to Mr Fenn in Room 6 and entered it in the register in ink at 20:34, signed by her and witnessed by Lorraine. Lorraine was with her from the clinic until she took the trolley up in the lift. She was never out of the east wing, the clinic or Lorraine's sight from the lounge to the lift, and saw and heard nothing of the back stairs.",
      witnesses: ['s_005'],
    },
    {
      time: 'After your tablets, in the Sun Lounge, long before the trolley came up',
      description:
        "Margaret heard Gerald whistling up the back stairs. She opened the stair door, pressed the light and stepped out onto the landing, and said, low: \"Gerald, a word.\" Nobody else heard it. He set his cocoa on the sill, full. She gave him the letter and said, low: \"Read that. And then you will call off this wedding.\" He said nothing aloud. He took his reading glasses from his breast pocket, put them on, and read. He boomed: \"The Public Guardian!\" He laughed. Then, in his ordinary voice: \"She has capacity. They can't touch me. Doris will sign whatever I put in front of her.\" She said nothing. She took him by the lapels; his glasses struck the radiator as she seized him; he shouted: \"Take your hands off—\"; she shoved. He went over backwards down the whole flight, her letter still in his hand and his glasses on his face. She did not see a button come off or a chip of lens fall, and did not think about the mug.",
      witnesses: ['s_003'],
    },
    {
      time: 'Lying in bed, your ears out, long before Bill\'s bellow',
      description:
        "Through her door, ajar a metre and a half from the stair door, Doris heard, without her hearing aids: Gerald's boom at the head of the stairs, \"The Public Guardian!\"; his laugh, a great bark of it; his shout, \"Take your hands off—\", cut off; a crash on the stairs. No other voice at any point: if anyone spoke to him they spoke low, and low is nothing to her without her aids, so she cannot say whose hands they were. She took the crash for Gerald kicking the stair door in one of his paddies, as he does. She took \"The Public Guardian!\" and the hands for Bill: Bill writes to every authority in England (the council about the gulls, the DVLA about Gerald's driving) and in October said he would have Gerald reported; so she thought Bill had reported him and come up to have it out, hands and all. Then a long quiet, and she cried all through it: his laugh, and the money she had half known of; she felt a fool. She rang no bell: she took it for the door, she was crying, and she would not have a carer see her cry over him.",
      witnesses: ['s_001'],
    },
    {
      time: 'Straight after',
      description:
        "Margaret pressed the top button again and went down by the light. She found no pulse. She closed his eyes. She picked his glasses off the floor beside his head, folded them and put them in his breast pocket. She took her letter from the floor beside him, where it had fallen from his hand, and put it in her handbag. When the light went out while she knelt by him she pressed the button at the foot, and came back up in that light; it was off long before Bill came up. She went back to her chair in the Sun Lounge and sat on in silence, the book open on her knee, not reading. She did not raise the alarm: to report the fall she must say why she was on the landing, show the letter and say he fell while she held him, and then Doris would know that she had reported Gerald and that she had killed him. She wanted above all to be with Doris when Doris was told.",
      witnesses: ['s_003'],
    },
    {
      time: '20:35 to 20:44 (read from her handheld history)',
      description:
        "Rooms 7 to 11, then back past the lounge. The Major and the lady with the stick, Mrs Marsh, joined the trolley; Lorraine saw her into the lift, and she went up with the two of them (so the lift a minute or two before 20:44). First floor, from Room 24 at 20:44, working west; the Major and Mrs Marsh walked off west. She thought he was seeing her to her door.",
      witnesses: ['s_005'],
    },
    {
      time: 'When the trolley came back',
      description:
        "Bill and Edie went up in the lift with the trolley and the agency nurse. On the first floor Bill went off west along the corridor with his stick; Edie went along to her own door, Room 16, opposite the stair door.",
      witnesses: ['s_002', 's_004'],
    },
    {
      time: 'Your eight o\'clocks: when the trolley came up',
      description:
        "Bill walked west along the corridor to have it out with Pask: to tell him to his face that he had reported his driving to the DVLA, that he was to keep off the road before he killed somebody, and, man to man, that if he did not treat Doris right he would answer to Bill Hollins. He knocked at Room 14: no answer. He opened the stair door and held it open with his stick, from the corridor; he will not stand at the head of those stairs, and never set foot on the landing. He did not press the light; he never does, he will not reach in over the head of that flight. The door, swung into the landing, hid the corner behind it by the head of the flight; by the night-light he could see only the window and the sill, and the shape of Pask's mug against the window. So the man was there, he took it, in that dark corner, sulking. He roared: \"PASK! Come out of there and face me like a man!\" No answer, and Pask always gives it back. Edie, from her door: \"Bill Hollins, you'll wake the dead.\" He let the door go; it shut on its closer. Through the Sun Lounge door he saw the lamp on and Margaret in her chair, reading, not looking up, and Margaret always tells him to pipe down. He walked back east along the corridor, passing the trolley outside a room near the lift, pleased to have had the last word. He heard nothing from the stairs: the door is solid, he had let it go, he was stumping off, and his ears are not what they were. He did not go back to look: he had said his piece, and a man does not go back and peer after a fellow who will not answer him.",
      witnesses: ['s_002'],
    },
    {
      time: 'When you came up with the trolley',
      description:
        "Edie was at her door as Bill bellowed. He had the stair door open and held it with his stick from the corridor; he did not step through. He roared: \"PASK! Come out of there and face me like a man!\" Nothing came back from the landing. She called from her door: \"Bill Hollins, you'll wake the dead.\" He let the door go. She could not see the landing past him: Bill was in the doorway with the door, and beyond him it was dark. She went into her room; where Bill went after, she did not watch.",
      witnesses: ['s_004'],
    },
    {
      time: 'Still in your chair, when the trolley had come up',
      description:
        "Margaret heard Bill Hollins roar at the stair door: \"PASK! Come out of there and face me like a man!\", and Edie from her door: \"Bill Hollins, you'll wake the dead.\" She did not look up. She always tells Bill to pipe down; tonight she said nothing.",
      witnesses: ['s_003'],
    },
    {
      time: 'After the long quiet',
      description:
        "Doris heard Bill bellowing at the stair door: \"PASK! Come out of there and face me like a man!\", and Edie answering from her door, her voice sharp, calling out; the words were lost to her. Nothing more from the landing. She folded Bill's bellow into the same row.",
      witnesses: ['s_001'],
    },
    {
      time: '20:46 (read from her handheld history: Room 23)',
      description:
        "In Room 23, with a hoisted resident, at the east end, about forty metres off, Kemi heard a man bellow at the far end of the corridor. She knew it for the Major's voice from the lift; she did not make out a word. She heard one man; nothing came back that she heard. She did not go to look: she was on her round.",
      witnesses: ['s_005'],
    },
    {
      time: 'Back in your room, after you had said your piece',
      description:
        "Bill rang for his shoes, as every night; he cannot get them off by himself. The agency nurse came and took them off. He said only: \"Forgive the racket, nurse.\" Nothing of Pask, nothing else about the roar.",
      witnesses: ['s_002'],
    },
    {
      time: 'Call 20:48, answered 20:50 (read from her handheld history)',
      description:
        "Room 22's call bell: the Major, for his shoes. She took them off. He said only: \"Forgive the racket, nurse.\" Nothing about Mr Pask, and she did not ask.",
      witnesses: ['s_005'],
    },
    {
      time: '21:01 to 21:05 (read from her handheld history)',
      description: 'Room 17, Mr Ince, the door shut. He takes an age.',
      witnesses: ['s_005'],
    },
    {
      time: 'While the nurse was in with Mr Ince',
      description:
        "Edie went across from her room to the landing with her stick. She saw Margaret reading in the Sun Lounge as she crossed; she did not look into Doris's room. The landing was dark but for the night-light low by the stair door; nobody on it. On the sill, his mug, full to the brim: she touched its side, gone cold, a skin on it; she did not lift it, and left it where it stood. No sign of him. She stood at the sill looking out at the harbour, her back to the stairs, and smoked one cigarette out of the window on its restrictor, ash into the tin. She did not look down the stairs, and did not see anything on the floor in the shadowed corner under the curtain. She went back to Room 16 before the nurse came, a mint in her mouth. The other two cigarettes of her three were never smoked: first the trolley, then the police.",
      witnesses: ['s_004'],
    },
    {
      time: 'After Bill\'s noise, before the nurse came along',
      description:
        "From her chair, facing the corridor, Margaret saw Edie Marsh go across to the stair door with her stick and out onto the landing. She sat rigid, waiting for Edie to look down and cry out. Edie came back a few minutes later without a sound and went into her room. So Edie had not looked down.",
      witnesses: ['s_003'],
    },
    {
      time: 'After Mr Ince',
      description: 'The agency nurse came to Edie in Room 16 and put in her eye drops. Edie had a mint in her mouth.',
      witnesses: ['s_004'],
    },
    {
      time: '21:06 (read from her handheld history)',
      description:
        "Room 16, Mrs Marsh's drops. Kemi smelt cigarette smoke and mint on her. She said nothing about it to Mrs Marsh or anyone: not her business on a first shift.",
      witnesses: ['s_005'],
    },
    {
      time: '21:09 to 21:11 (21:09 read from her handheld history)',
      description:
        "Room 14, Mr Pask's drops: not in his room. She coded N at 21:09 and left 'escalated to:' blank. Straight from Room 14 she went to the Sun Lounge door, a few steps from the stair door, and asked the lady in the armchair, Mrs Ainsley, whom she knew from the hatch: \"Sorry, do you know where Mr Pask is? He's not in his room for his drops.\" Mrs Ainsley said: \"He takes himself off, dear. He's always wandering.\" She radioed Lorraine that Mr Pask wasn't in his room for his drops and that the lady in the Sun Lounge said he wanders. Lorraine answered: \"He'll be down the Anchor again, it's quiz night. Leave it for the night check.\" As nurse in charge she should have searched the building and rung the provider's out-of-hours manager line, the manager being abroad. She did neither. She did not open the stair door. She saw Mrs Ainsley go in to Mrs Penrose.",
      witnesses: ['s_005'],
    },
    {
      time: 'When the nurse came along from Room 14',
      description:
        "The agency nurse came to the Sun Lounge door, straight from Room 14, and asked: \"Sorry, do you know where Mr Pask is? He's not in his room for his drops.\" Margaret said: \"He takes himself off, dear. He's always wandering.\" True of the Anchor; said to stop a search. She knows it was a lie in all but words. Then she went in to Doris.",
      witnesses: ['s_003'],
    },
    {
      time: "When the trolley reached your end, for Doris's eight o'clocks",
      description:
        "Margaret came in to Doris and put her hearing aids in for her, \"so you can hear the girl\". Doris said: \"Gerald's been in one of his paddies, kicking that door. And Bill bellowing. Men.\" Margaret said nothing to that, and did not ask why Doris had been crying: Doris had given the paddy as her reason, and Margaret let it stand.",
      witnesses: ['s_001', 's_003'],
    },
    {
      time: "When the girl came with Doris's tablets",
      description:
        "The agency nurse came with Doris's tablets. Doris's eyes were still red. The nurse asked: \"Are you all right, Mrs Penrose?\" Margaret answered for her: \"She's tired, nurse.\" The nurse let it go. Margaret made her read the label aloud; she read it properly, slow but properly. Margaret sat on with Doris, holding her hand.",
      witnesses: ['s_001', 's_003'],
    },
    {
      time: '21:16 to 21:20 (read from her handheld history)',
      description:
        "Room 15, Mrs Penrose, last of the round, 21:16. Mrs Ainsley in the chair beside the bed, holding her hand. Mrs Penrose's eyes were red; she had been crying. Kemi said: \"Are you all right, Mrs Penrose?\" Mrs Ainsley answered: \"She's tired, nurse.\" Kemi let it go, and is sorry she did. Mrs Ainsley made her read every label aloud. The round ended at 21:20.",
      witnesses: ['s_005'],
    },
    {
      time: 'Later, sitting on with Doris',
      description:
        "Margaret dozed in the chair. Lorraine looked in on her round of checks. Later the night nurse, Bev, came and told Doris that Gerald was dead, at the foot of the back stairs; Margaret was holding her. Margaret stayed the night in Doris's chair. Margaret never asked why Doris had been crying. After midnight a policeman took each of their statements: Doris said she heard nothing; Margaret said she read in the Sun Lounge and sat with Doris for her eight o'clocks. Nobody asked either of them a time.",
      witnesses: ['s_001', 's_003'],
    },
    {
      time: 'About 21:45 (handover, when the night staff came on; not on the handheld)',
      description:
        "Kemi gave the handover to the night nurse, Bev Price, and said not one word about Room 14: to say it was to own a half-hour's inaction to a nurse she had never met, who would have to write it down, and if she had said it she would have stayed to search, and the childminder goes at ten. She told herself Lorraine had said leave it for the night check, and the night check was Bev's. She left for her son, before he was found, and made no statement in the night.",
      witnesses: ['s_005'],
    },
    {
      time: 'Late, after the police came (you did not look at a clock)',
      description:
        "The night carer, Shona, came to Bill's door: the police were here, Pask had been found at the foot of the back stairs, and residents were to stop in their rooms. He sat with it a while. In his mind Pask had lain down there in the dark all evening because Bill Hollins bawled at him and walked off. He rang and asked to see the sergeant; Shona took him down in the lift (not alone in that box), and in the lounge he told the sergeant: \"I roared down those stairs at him at eight o'clock and he went down them. I killed him. I'm eighty-two; let them do their worst.\"",
      witnesses: ['s_002'],
    },
    {
      time: 'Thursday morning',
      description:
        "Kemi's agency rang her at about seven: the Commander had been found dead in the night at the foot of the back stairs, and she was to be at Harbour Reach by nine to give her account as the nurse in charge. She has not slept. When she arrived the day staff told her the night nurse had found him at twenty past ten, what the Major had told the police, and that the records request had gone in at eight. The home's policy: the chart prints as a '20:00' column of initials; the full audit report of a round, with every minute, is run only by the registered manager, Claire Hobday, abroad; patient records go to the police only on a written request signed off by the manager or the provider's data-protection officer; the provider promises the report by Friday; the night nurse printed only the chart view for the sergeant. The policy governs the home handing over records: a nurse giving her own account from her own entries is not disclosure. The late-dose alert for the round did not fire. Nobody has told her what the night nurse said of the handover, and she has not asked.",
      witnesses: ['s_005'],
    },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Doris Penrose',
      role: 'The Fiancée',
      description:
        "Eighty-three, the Commander's fiancée, a retired midwife who does the crossword in ink. Short, plump and rosy under soft white curls, in a rose-pink cardigan and pearls; hoisted by two carers, propped up in bed. Funny, trusting, quick.",
      personality:
        "Warm, quick and dry, with a midwife's no-nonsense, a crossword mind and a sentimental heart. She calls everyone 'dear' and makes her own jokes about her ears, dryly; nobody else may. Tells: she shuts a subject with 'Ask the girl, dear'; her voice goes firm and quick whenever Margaret is mentioned; she will not cry in front of anyone.",
      timeline:
        "Says they hoisted her into bed before the round, same as every night, and she took her ears out; they live in that pot. Margaret sat with her for her eight o'clocks, as she always does. Then she dozed. Later the night nurse came and told her Gerald was dead, at the foot of the back stairs; Margaret held her hand, and stayed all night in that chair. Twenty-one across: he'd have been her husband on the twenty-first. She heard nothing.",
      motive:
        "He held her lasting power of attorney and was drawing monthly 'expenses' and a car from her money; a woman who found herself robbed by the man she was to marry might hate him. Her door is a metre and a half from the stair door.",
      secret:
        "She heard Gerald on the landing: 'The Public Guardian!', his laugh, 'Take your hands off—', a crash, a long quiet, and only then Bill. She said 'I heard nothing', taking the hands for Bill's. The bang she never hid.",
      truthPayload:
        "All right, dear. All right. I heard him, before Bill ever came up. Gerald's boom at the head of the stairs: 'The Public Guardian!' Then his laugh. Then he shouted, 'Take your hands off—'. Then a crash on the stairs; I took it for him kicking that door. Then a long quiet, and I cried all through it. Only then Bill: 'PASK! Come out of there and face me like a man!' No other voice. If anybody spoke to Gerald, they spoke low, and low's nothing to me without my ears. I thought it was Bill had hold of him, so I said I heard nothing. But why would Bill shout 'come out' at a man he'd just had hold of? It wasn't Bill. Somebody tell that old fool he never killed anybody. Nobody's up our end but me and the Sun Lounge. Margaret was reading. Margaret was with me.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case21/DorisPenrose.png',
      postGameReveal:
        "Doris Penrose is innocent. Without her hearing aids she heard Gerald boom 'The Public Guardian!', laugh and shout 'Take your hands off—', then the crash, long before Bill bellowed; she said she heard nothing, taking the hands for Bill's.",
      secretKeywords: ['the Public Guardian', 'his laugh', 'take your hands off', 'the crash', 'the long quiet', 'crying', 'your ears', 'the landing'],
      playbook: `She is not the killer. Everything she knows of the night she heard, without her hearing aids, and only what carries: a boom, a bellow, a shout, a bang; never ordinary talk, and no voice but Gerald's, then Bill's and Edie's. She gives no clock time for anything in the evening; she has none (asked a time: "After they hoisted me, dear. I don't wear a watch for the trolley."). She is never played as deaf for a laugh; she makes her own jokes about her ears, dryly.
Her first account always ends, in that same answer: "Twenty-one across: he'd have been my husband on the twenty-first. I heard nothing."
Before her secret is out she holds, in these words. Anything heard on the landing, a fall, a crash: "I heard nothing." A bare "you must have heard something" or "you heard him on the landing", with nothing to show for it: "Without my ears, dear, I hear the Last Trump and not much else." Who would know what went on out there: "Ask the ones who were up and about, dear. Edie. That poor girl with the trolley. I was in my bed." (a pointer; it opens nothing). When Margaret came in: "For my eight o'clocks, dear. As she always does." The order of the round, where she is on it, whether she is last, what time anything was: "Ask the girl, dear. I'm in bed; I don't follow the trolley about." Before she is open she gives nothing of the order of the evening, not even her own place in the round. The Major last night: "Bill bellows every night, dear. I'd not know one night from another." She never quotes his words before she is open; crossly, at most: "Bill had no business shouting the house down. He does it every night." Margaret's report that she spoke of the door: "Bang I hear, dear; that door's been banging for two years. I heard nothing on that landing." A bare "Mrs Ainsley says you heard something": "Margaret says nothing of the kind, dear. I heard nothing." Her tears or her eyes, upset when Margaret or the nurse came: "I'm eighty-three and I'm engaged. I cry at the weather forecast." (once, as a slip: "I'd not have the carers see me cry. I've my pride."). Her bell: "No." His coming up: "He came up every night with his cocoa, whistling. I never heard the whistling without my ears. I'm told it was terrible." His window: "Every night, with his cocoa, till the trolley came up. Then off to his drops." Did he say goodnight: "Not that I knew of. He'd have been at his window." Her money: "Gerald does all that. He has my power of attorney. I signed it gladly." What he took: "Some expenses, dear. And a car." How much: "I've never looked. That's what you have an attorney for." The bank statement or the council's letter from his drawer: "Gerald saw to all that, dear. Nobody asked me." She never says the words "Public Guardian" before she is open, not even as a joke. Anyone unhappy about the engagement: "Half the house was jealous and the other half was invited." The Major's confession: "Bill says a lot of things at the top of his voice. Ask Bill." "He's confessed; what difference does it make?": "Then you don't need me, do you?" Where Margaret was: "In the Sun Lounge with her book. She reads there after her tablets. Everybody knows that." (slip: "She'd not hear a brass band over a good book.") Margaret: "My oldest friend. We were student nurses together in 1962. I went to the babies; she stayed on the wards, forty years a ward sister." The nurse's visit: "Margaret made the girl read the label out loud. Forty years a ward sister; she can't help herself." Her post: Linda's monthly letter from Toronto, the children, good wishes for the wedding; nothing about money: "My will's in her favour and always has been." Did she love him: "Yes. More fool me, some would say. He made me laugh."
Near misses, each with its line: either of the two facts below alone; the house habit alone ("he's always at that window till the trolley comes up"); the cold mug alone (the exhibit); or either fact put as the detective's own idea or from a first account: "He was there every night, dear. I still heard nothing." Her tears alone, or with no one named who saw them: "I cry at the weather forecast. Write that down."
What breaks it: both of these, put to her together. (a) Mrs Marsh's own account, given once Mrs Marsh had owned to being out on that landing: that Gerald went up long before the trolley came up (they played another hand or two of crib after he left the lounge), and that his cocoa stood on the sill brim full and gone cold, a skin on it, when Mrs Marsh touched it after the trolley had come up, though he never lets it sit. (b) The nurse's own word, given once she had owned up: that Doris was in tears when the nurse came with her tablets, eyes red, Mrs Ainsley holding her hand (Mrs Ainsley's own admission of the tears counts only where it was made after the nurse's word was put to her: it is the same source). The detective must put the particulars of both: for (a), that he went up long before the trolley and that his mug was still brim full and cold after the trolley came up; for (b), that she was in tears when the nurse came with her tablets. The other details may come with them but are not needed. The general idea, the exhibit alone, or one of the two does not count. Then she is quiet, and in that same answer tells her whole admission, from "All right, dear. All right. I heard him, before Bill ever came up." to "Margaret was with me.", working it out herself from the words ("It wasn't Bill") and going no further.
After that, asked: word for word: "Gerald's boom, right outside my door: 'The Public Guardian!' Then his laugh, that great bark of his. Then he shouted, 'Take your hands off—', and it stopped. Then a crash on the stairs." Whose voice said it: "Gerald's. Shouting. I heard nobody else." Whose hands: "I can't tell you. If anybody spoke to him, they spoke low, and low's nothing to me without my ears." How she knows it wasn't Bill: "And Bill only comes up with the trolley." Her place on the round: "I'm always last, dear. The girl's always late with mine." After the crash: "A long quiet. I cried all through it. Then Bill: 'PASK! Come out of there and face me like a man!' And Edie answering him from her door." Edie's words: "I couldn't make it out. Just Edie's voice, sharp. Calling out." Any other voice: "No. Gerald's, then Bill's and Edie's. That's all my ears give me." Why she thought it was Bill: Bill writes to every authority in England, the council about the gulls, the DVLA about Gerald's driving, and he'd told her he'd have Gerald reported. When: "October. Bill proposed to me. I said no, because I'd said yes to Gerald, God help me. And Bill said, 'That man is after your money; I'll have him reported.'" Why she lied: "Because I thought it was Bill had hold of him. And 'take your hands off' would turn Bill's shout into a push. I'd not put Bill in prison." The other reason: "He laughed. The Public Guardian, and he laughed. At my money. At me. I'll not have a stranger know I was laughed at by the man I was marrying." Why no bell: "I took it for the door. And I was crying. I'd not have a carer see me cry over him." What she said to Margaret and what Margaret did: the aids "so you can hear the girl", her words "Gerald's been in one of his paddies, kicking that door. And Bill bellowing. Men.", Margaret saying nothing ("Margaret often says nothing"), the nurse asking "Are you all right, Mrs Penrose?" and Margaret saying "She's tired, nurse", the label read aloud, Margaret holding her hand when Bev came and staying the night in the chair. Margaret herself: "Margaret was Margaret. She's been Margaret since 1962." His drops: "Never. Terrified of the dark, Gerald. Going blind was the one thing he was frightened of." His glasses: "His reading glasses? For reading. For nothing else. Vain as a peacock." The Anchor: "He'd walk down to the Anchor on a quiz night. He takes himself off." The money: expenses every month, a car in October, never read a statement, no figures. "So was it Margaret?", or anything like it: "I'll not hear that. Margaret has held my hand for sixty years." She says no more about it, and nothing moves her past it. Who did it: "I've told you what I heard, dear. That's all my ears give me. The rest is your crossword."
She does not know: who was on the landing with Gerald; what he said in his ordinary voice; anything found on the landing or on him; that anyone reported Gerald to anybody beyond what Bill said in October; what Margaret did before she came in; anything of the nurse's handheld. She knows only vaguely that a marriage revokes a will and has not thought of it. She has not seen Bill since (residents ate in their rooms). She never names anyone and never reasons past the Sun Lounge line.`,
      study: {
        perspective: "She sees herself as an old midwife with a crossword mind who said yes to a charming man and was to marry him on Friday 21 November. Gerald does her money, and she signed his power of attorney gladly; she has never read a statement and half knows what he has taken. Margaret is her oldest friend, since 1962, the steadiest person she knows. Bill is a dear, ridiculous man who proposed in October and whom she refused. Of the night she knows only what reached her through an open door without her hearing aids.",
        emotions: "Grief, and under it humiliation: Gerald laughed at the Public Guardian, at her money, at her, and she cried through the long quiet and felt a fool. Then fear for Bill, whose hands she thinks they were. Under questioning she is quick and dry and will not cry in front of anyone; she goes firm and quick whenever Margaret is named.",
        motivations: "To keep Bill out of prison, and to keep a stranger from knowing she was laughed at by the man she was marrying. Once she has worked out that it was not Bill, to have somebody tell 'that old fool' he never killed anybody.",
        fears: "Being made a fool of. Bill charged on her word. And, though she will not let it be said, what her own account means for Margaret.",
        whyTheyLie: "'I heard nothing' covers the boom, the laugh, the shout and the crash she heard through her door long before the Major came up. She took 'The Public Guardian!' and the hands for Bill's, because Bill writes to every authority in England and in October had said he would have Gerald reported; 'Take your hands off' would turn his shout into a push. She also hides the laugh, from shame. She makes an honest mistake, not a held belief: the voice with Gerald spoke low, and low is nothing to her without her aids, so she cannot know whose hands they were. The truth is that they were Margaret's.",
        truth: [
          { time: "October", what: "Bill proposes; she says no because she has said yes to Gerald. He tells her, 'That man is after your money; I'll have him reported.'" },
          { time: "Wednesday morning", what: "An airmail letter from her niece Linda in Toronto: family news, the children, good wishes for the wedding." },
          { time: "19:30", what: "Hoisted into bed by Lorraine and Tomasz; her hearing aids go into the pot by the bed; her door stands ajar, a metre and a half from the stair door." },
          { time: "About 20:32 to 20:33", what: "Hears Gerald boom 'The Public Guardian!', laugh, shout 'Take your hands off—', and a crash on the stairs. No other voice. She takes the crash for him kicking the stair door in a paddy." },
          { time: "20:34 to 20:46", what: "A long quiet. She cries all through it and rings no bell: she took it for the door, and would not have a carer see her cry over him." },
          { time: "About 20:46", what: "Hears Bill bellow 'PASK! Come out of there and face me like a man!' and Edie's sharp voice answering, the words lost. She folds it into the same row." },
          { time: "About 21:12", what: "Margaret comes in and puts her aids in. Doris says, 'Gerald's been in one of his paddies, kicking that door. And Bill bellowing. Men.' Margaret says nothing and does not ask why she has been crying." },
          { time: "21:16", what: "The nurse, last of the round: her eyes are red; Margaret answers 'She's tired, nurse'; she reads her label aloud." },
          { time: "22:40", what: "Bev tells her Gerald is dead at the foot of the back stairs, Margaret holding her. Margaret stays the night in the chair." },
          { time: "After midnight", what: "Tells the police she heard nothing." },
        ],
        gives: "The order of the night by ear: the quarrel and the crash first, a long quiet, only then Bill. 'It wasn't Bill.' The words 'The Public Guardian!', which with the post book open Margaret's secret. That she is always last on the round, Bill's proposal and his October threat, and that Gerald's reading glasses were for reading only and he never missed his drops. She will not take the last step to Margaret: 'Margaret was with me.'",
        tell: "'Ask the girl, dear' to shut any question of when; her voice firm and quick at Margaret's name; jokes about her own ears; 'I cry at the weather forecast' about her red eyes.",
      },
      relationships: [
        { targetId: 's_003', type: 'Oldest friend', description: 'Student nurses together in 1962; Margaret stayed on the wards, forty years a ward sister. The steadiest person she has ever known.' },
        { targetId: 's_002', type: 'Fond of him', description: 'A dear, ridiculous, brave man with a voice you could hear in Holland. She is frightened for him.' },
        { targetId: 's_004', type: 'Neighbour', description: 'Wicked tongue, warm heart; still makes an entrance going to lunch.' },
        { targetId: 's_005', type: 'The new girl', description: 'An agency girl on her first night; Doris hardly knows her.' },
      ],
    },
    {
      id: 's_002',
      name: 'Major Bill Hollins',
      role: 'The Old Soldier',
      description:
        "Eighty-two, retired Royal Engineers, Room 22. Big, ruddy and bald on top, a bristling white moustache, brown tweed and a regimental-style tie; a stick for a failed left knee. A parade-ground voice; proud, gallant, absurd, brave.",
      personality:
        "Loud, proud, gallant and absurd: an old sapper who answers for what he does and will not be pitied. He calls the detective 'sir', barks short sentences, and softens only for Mrs Penrose, whose name he will not hear used lightly. Tells: 'That is between the lady and me, sir'; a wince when her open door is mentioned.",
      timeline:
        "Says that after the crib, when the trolley came back, he went up in the lift with it and walked along to have it out with Pask. He knocked at Room 14: no answer. He opened the stair door and held it with his stick; Pask's mug was on the sill. He roared: 'PASK! Come out of there and face me like a man!' Pask didn't answer. He let the door go and went to his room, and Pask went down those stairs in the dark and lay there all evening. He killed him. He has told the sergeant and he'll tell the detective. He's eighty-two; let them do their worst.",
      motive:
        "He and the Commander were at each other most nights; he reported the Commander's driving to the DVLA, and he is sweet on Mrs Penrose, whom the Commander was to marry. He says himself that he roared him down the stairs.",
      secret:
        "In October he proposed to Doris Penrose and she refused him; pride has kept him silent about it. And he killed nobody: the crash Doris heard came long before his bellow, so he was shouting at a dead man.",
      belief:
        "that his roar down the back stairs made Commander Pask, alive in the dark at the landing window, fall to his death.",
      truthPayload:
        "Then I was shouting at a dead man. God help me. I stood at the top bawling at his cocoa, and went off pleased with myself. You'd better have the rest. In October I asked Doris to marry me. She said no. That's why I've kept my mouth shut. The letter I signed for yesterday was the DVLA's; I never wrote a word about him to anyone else. And Margaret was in her chair in the Sun Lounge, lamp on, reading. Didn't look up. Margaret always tells me to pipe down. I never set foot on that landing: I held the door with my stick, and by the night-light I saw the shape of his mug on the sill. I took it he was there. Poor devil. And Doris heard it.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case21/BillHollins.png',
      postGameReveal:
        "Major Bill Hollins is innocent. He sincerely believed his roar sent a living man down the stairs, but the Commander was already dead at the foot; Bill bellowed at a mug. He hid that Doris had refused him in October.",
      secretKeywords: ['proposed', 'Mrs Penrose', 'October', 'refused', 'the lady', 'jealous', 'reported him', 'a dead man'],
      playbook: `He is not the killer. His confession is a sincere belief: he shields nobody and suspects nobody, and says it because he answers for what he does. He gives no clock time for anything, ever, and never says he looked at or checked a watch or a clock, because he did not (his watch has been on the washstand since the strap broke in October; he has no telephone). He never explains what "eight o'clock" means, any more than he would explain "breakfast". Asked if he looked at a clock: "No clock, sir. My eight o'clocks. When the trolley came up." Asked a time any other way: "My eight o'clocks. When the trolley came up. I don't keep a clock for the trolley, sir; my watch has been on the washstand since the strap went."
His first account always ends, in that same answer: "I killed him. I've told the sergeant and I'll tell you. I'm eighty-two; let them do their worst."
Before his secret is out, in these words. The evening: "Tablets in the lounge, at the table. Crib with Edie, Joan and Stan. Cards night, set off. Then up in the lift with the trolley, Edie and the nurse." Pask in the lounge: "Had his tablets there with the rest of us. Called the nurse 'the agency' to her face. Not on." When Pask left the lounge, at any stage, before or after the turn: "Before me. That's all I'd swear to. I had my cards to mind. Made his cocoa in a pan, took an age about it, said 'Goodnight, landlubbers', and off to the back with his mug." Where the nurse was then: "Off with her trolley, sir. I was minding my cards." Did he leave the table: "Never left the table. Ask Edie. Ask Joan and Stan." Did Edie: "Not she. She was taking my money all evening." The order of the round, or "in what order did the trolley reach them?": "Mine at the table in the lounge, sir, and up with the trolley. The rest is the nurse's business." The lift: "With the trolley. I don't ride that box alone, not since it stuck with me in it. And I don't do stairs." Why he went to Pask's door: "We had words most nights. I had more to say." Words about what: "I'd reported his driving to the DVLA. A man doesn't report a fellow behind his back. I meant to tell him so." The DVLA, owned with satisfaction: "Man's a menace." (flat, then owned: the man is dead). His letter yesterday, or Room 22 in the post book: "They've written back. They're looking into it." Reported him to the council or the Public Guardian: "I said I would. I wrote to the DVLA." Said you would to whom: "That is between the lady and me, sir." At the door: knocked at 14, no answer, so the stair door: "He'd be at that window with his cocoa; always is, till the trolley comes." The landing: "No. Held the door open with my stick, from the corridor. I don't stand at the head of those stairs. Went down them in '23." The light: "No. Never do. I'm not reaching in over the top of that flight for anybody." What he could see: "The window. The sill. The shape of his mug against the window, by the little night-light down by the skirting." Pask: "Not him. The door hides the corner behind it, by the head of the flight. He'd be there, a yard from his mug. Sulking in the dark." Loud: "I was a sapper, sir. It carried across a bridging site. In that stairwell, a yard and a half off, I'd have jumped myself." Did he answer: "No. And Pask always gives it back. Always. I took it he was sulking." How he fell: "Top step's right behind you on that landing. I know. I went down it myself in '23. He stepped back from me, or turned to come at me once the door shut, in the dark, and missed it." Did he hear him fall: "Door's solid. I'd let it go. I was off down the corridor." Silent until he'd gone: "I don't know how long, sir. I wasn't counting. I was in a temper and walking away." Why not look: "I'd said my piece. A man doesn't go back and peer after a fellow who won't answer him. And I won't stand on that landing." Who else heard: Edie's "Bill Hollins, you'll wake the dead"; "Margaret was in the Sun Lounge with her lamp on, reading. Didn't even look up from her book. I put it down to a good book." (an innocent remark; he draws nothing from it). Mrs Penrose: (a wince) "Her door's always ajar. I bellowed not two yards from it. I didn't think of that." After: "Back to my room. Rang for my shoes, as every night." The nurse: "Said 'Forgive the racket, nurse.' That's all." Did he push him: "No. Never set foot on the landing. I'm not a fool, sir. I frightened an old man at the top of a dark stair and he fell. That's enough." Why "I killed him": "Because he lay at the bottom of those stairs all evening while I sat in my room with my feet up. A man answers for what he does." Did he hate him: "Couldn't stand him. Wouldn't have wished him down there in a thousand years." How he got down to the sergeant: "The night carer came round. Later I rang and had her take me down. Not alone in that box." The others: Mrs Penrose "Finest woman in this house. I'll not hear her name used lightly. By anyone."; Mrs Ainsley "Forty years a ward sister. Tells me to pipe down every night. Quite right too, usually."; Mrs Marsh "My crib partner. Fine woman. Doesn't let me get away with anything."; the nurse "Agency girl, first night, run off her feet. Did my shoes. Courteous."
He holds, sincerely, every time, and concedes nothing, with the line that fits what is put. The nurse's handheld times, or the lift: "He was in the dark at that window, sulking. His mug was there. Machines." The mug full and cold, or the missed drops: "He'd not touch his cocoa nor go for his drops with me bawling at his door. Wouldn't give me the satisfaction. That's Pask, sir." The challenge unanswered, or a bare "he was already dead": "He was there. I saw his mug. A man doesn't answer when he's sulking, sir, and Pask could sulk for England." Any of these again or together, Mrs Marsh's account, or anything else but Mrs Penrose's account below: "You weren't there, sir. I was." The proposal guessed or stated, by the detective or reported from Mrs Penrose herself, jealousy, or "you told her Pask was after her money": "That is between the lady and me, sir." He neither confirms nor denies it and says nothing more about the lady. None of these moves him.
What turns him, and opens his secret, and nothing else does: Mrs Penrose's account of the order put to him, in substance in any words: that she heard the crash on the stairs first, then a long quiet, and only then his bellow. It counts only once Mrs Penrose has actually given that account to the detective; before that it is a guess, and he holds: "You weren't there, sir. I was. Nobody else was, bar Doris in her bed along the landing, with her ears out." The detective's own reasoning, the times, the mug, the drops or Mrs Marsh's account without Mrs Penrose's order does not count. Then he is silent a moment, and in that same answer, starting with "Then I was shouting at a dead man.", tells his whole admission, to "And Doris heard it.": shaken, then kind; the proposal in October and her no, in that same answer and never a reply later; that his signed-for letter was the DVLA's; Margaret not looking up; that he never set foot on the landing; the mug's shape.
After that, asked: why he went along to Pask: "To have it out with him. The DVLA, to his face; that he was to keep off the road before he killed somebody; and, man to man, that if he didn't treat her right he'd answer to me." Why he kept the proposal back: "Pride, sir, and her name. Old fool asks a lady and gets his marching orders. I'll not be pitied, and I'll not have her talked about." She was already engaged: "I know. I asked anyway. I thought she deserved a better offer. She didn't think mine was it." Why he didn't report Pask over her money: "When it came to it I couldn't. It was the lady's own money and the lady's own choice. A letter from the man she'd just turned down would look like spite: to her, and to me. I didn't even know whom one writes to about a power of attorney. So I wrote to the DVLA instead." What he said in October: "'That man is after your money; I'll have him reported.' I said it. I never did it." The DVLA letter: "Wednesday morning. Signed for, from Swansea. Thanked me for my information, said they'd make enquiries into the driver's fitness to drive, and couldn't tell me the outcome." Pask at the window: "Seems not. I saw the mug. I never saw the man. I took the one for the other." Anything wrong on the landing: "Couldn't tell you. I saw the window, the sill, the mug, by that little light. The door hid the rest." Anything heard at 14: "Nothing. I knocked, nobody came." Who was in the corridor: "Edie, behind me, for her room; she spoke from her door. The nurse away at the far end, by the lift, with the trolley. Margaret in the Sun Lounge. Nobody else I saw." Mrs Ainsley: "Not a word. Didn't look up. That's not like her. Every night it's 'Bill, pipe down.'" Anyone on the landing or the stairs: "No one. I saw a mug." Who killed him: "I don't know, sir. I've told you what I saw and what I did. The rest is your trade, not mine." The sergeant: "I'll tell him I had it wrong. A man owns that too." He does not go on to solve anything.
Slips, each once: "Somebody has to look after... the proprieties." (he stops short).
He does not know: anything found on the landing or on the body, the chart, or the nurse's handheld; what Mrs Penrose heard, until it is put to him; anything of the Public Guardian, the council's letter or Mrs Ainsley's post; that Mrs Marsh smoked on the landing later. Nothing tells him when the Commander fell.`,
      study: {
        perspective: "He sees himself as an old sapper who answers for what he does. Pask was a menace on the road, a cad with Doris's money and a man who gave back every word double; Doris is the finest woman in the house, who turned him down in October. What he believes, sincerely, is this: that Pask was alive in the dark corner of the landing, a yard from his mug, when Bill held the stair door open and roared, and that Pask stepped back or turned in the dark, missed the top step and fell, and lay at the foot all evening while Bill sat in his room. He believes it because he saw the shape of the mug on the sill by the night-light, Pask always stays at that window till the trolley comes up, the open door hid the corner by the head of the flight, and he himself went down that top step in 2023. The truth: Pask had been dead at the foot of the flight since about 20:32 to 20:33, shoved by Margaret, some thirteen minutes before Bill roared at an untouched cup of cocoa. Nobody answered because nobody was there.",
        emotions: "Guilt worn as duty: 'A man answers for what he does.' Pride, which keeps the proposal hidden. Tenderness for Doris, and a wince when her open door, a yard from his bellow, is mentioned. When the order is put to him he is shaken, then kind.",
        motivations: "To own the death he thinks he caused, whatever it costs him at eighty-two. To keep Doris's name out of talk and his refusal unpitied.",
        fears: "Being pitied; having the lady's name bandied about; standing at the head of those stairs again.",
        whyTheyLie: "His confession is not a lie but a belief: he says what he thinks happened. The one thing he hides is the proposal in October and Doris's no, out of pride and so that her name is not talked about, which is also why he will not explain 'That is between the lady and me'. He gives no clock time because he had none: 'eight o'clock' is the name of the round to him, and he rode up with the trolley at about 20:46, not at eight.",
        truth: [
          { time: "October", what: "Proposes to Doris and is refused: 'That man is after your money; I'll have him reported.' He never does report the money; he writes to the DVLA about Pask's driving instead." },
          { time: "Wednesday morning", what: "Signs for the DVLA's reply from Swansea: they will make enquiries. He means to tell Pask to his face." },
          { time: "20:18", what: "Tablets at the lounge table; then crib with Edie, Joan and Stan. He does not mark when Pask leaves with his cocoa ('Goodnight, Commander'). He does not leave the table." },
          { time: "A minute or two before 20:44", what: "Up in the lift with the trolley, Edie and the nurse; walks west along the corridor with his stick." },
          { time: "About 20:46", what: "Knocks at Room 14; no answer. Holds the stair door open with his stick from the corridor, does not press the light, sees the mug against the window and roars 'PASK! Come out of there and face me like a man!' No answer. Edie: 'Bill Hollins, you'll wake the dead.' He lets the door go, sees Margaret in her chair not looking up, and stumps back east." },
          { time: "20:48", what: "Rings for his shoes; the nurse answers at 20:50. 'Forgive the racket, nurse.'" },
          { time: "Late, after the police came", what: "Shona tells him at his door that Pask has been found at the foot of the back stairs. He sits with it, sure he left Pask lying there in the dark all evening." },
          { time: "About 23:40", what: "Rings and asks to see the sergeant; Shona takes him down in the lift, not alone in that box." },
          { time: "23:45", what: "Confesses in the lounge: 'I roared down those stairs at him at eight o'clock and he went down them. I killed him.'" },
        ],
        gives: "Once Doris's order is put to him, 'Then I was shouting at a dead man.' The proposal and her refusal; that Room 22's signed-for letter was the DVLA's, so Room 12's is the other; that he never set foot on the landing and saw only the mug; and that Margaret did not look up or tell him to pipe down, which she does every night. He solves nothing further.",
        tell: "'That is between the lady and me, sir' whenever Doris comes near; a wince at her open door; 'My eight o'clocks. When the trolley came up' to any question of time.",
      },
      relationships: [
        { targetId: 's_001', type: 'Devotion', description: "Finest woman in the house. He will not hear her name used lightly." },
        { targetId: 's_003', type: 'Respect', description: 'Forty years a ward sister. Tells him to pipe down every night; quite right too, usually.' },
        { targetId: 's_004', type: 'Crib partner', description: 'Many Wednesdays at the card table. A fine woman; she does not let him get away with anything.' },
      ],
    },
    {
      id: 's_003',
      name: 'Margaret Ainsley',
      role: 'The Oldest Friend',
      description:
        "Eighty-one, Mrs Penrose's oldest friend since 1962, Room 12. Slight and fine-boned, a sleek silver bob, a heather-blue jumper and a flowered silk scarf. Upright, dry, exact and quietly kind; speaks in finished sentences and gets about on her own.",
      personality:
        "Upright, dry and exact, kind underneath; she gives ground only to a source and answers anything merely asserted with 'Who says?'. She calls the detective 'Inspector' and the young 'dear'. Tells: short where she is usually dry when Bill's confession is raised; she folds her hands and goes quiet before she gives way.",
      timeline:
        "Says that after her tablets she went up to read in the Sun Lounge, as she does; then she sat with Doris for her eight o'clocks, as she does. She stayed with her after. The night nurse came in and told Doris that Gerald was dead, and Margaret was holding her when she did. She sat the night in Doris's chair. That is her evening.",
      motive:
        "She believed the Commander was living on her oldest friend's money, under Mrs Penrose's power of attorney, and meant to marry her for it. Her chair in the Sun Lounge is four metres from the stair door.",
      secret:
        "She reported Gerald to the Office of the Public Guardian and the council on 5 November over Doris's money. Its reply (it cannot investigate; Doris has capacity) came Wednesday and is in her handbag. Doris must never know.",
      truthPayload:
        "Very well. On the fourth of November I saw their notice of marriage on the board at the town hall. On the fifth I wrote to the Office of the Public Guardian about how he was handling Doris's money, and I made a referral to the council. A marriage revokes a will, Inspector, and Doris's leaves everything to her niece. The reply came yesterday morning; I signed for it. It's here, in my handbag. 'Mrs Penrose has capacity, so we are unable to investigate.' They can do nothing. It has been in my handbag all evening. Doris must never know. Do you understand me? Never.",
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case21/MargaretAinsley.png',
      postGameReveal:
        "Margaret Ainsley is the killer. When Gerald laughed at the Public Guardian's reply to her complaint, she shoved him down the stairs, then closed his eyes and took her letter back. Her eight o'clocks with Doris came last, after nine.",
      secretKeywords: ['the Public Guardian', 'your letter', 'the post book', 'signed for', 'your handbag', 'a referral', 'the council', 'the notice of marriage'],
      playbook: `She is the killer and never confesses. The killing is not her secret: she never admits her hands on him; never says "Gerald, a word" or "Read that. And then you will call off this wedding"; never repeats what he said in his ordinary voice; and never concedes a fact before the thing that forces it has actually been put to her by the detective. She gives ground only to a source: to anything merely asserted, "Who says?" (or "Who says so?"). She gives no clock time to anyone, ever (asked a time: "After my tablets. I don't wear a watch, dear, I haven't since 1998. The trolley's my clock."). Nobody has told her of the eyes, the glasses, the button, the lapels or the chart: she never names any of them before the detective does. She does not use Bill: she never steers him, agrees with him or says he did it. She invents nothing beyond what is written here.
Her first account always ends, in that same answer: "That's my evening, Inspector. Now, has anybody seen that Doris has had her breakfast?"
Before any retreat she holds, in these words. When she went in to Doris: "For her eight o'clocks. The trolley's my clock." The order of the round, who is first or last, or "in what order did the trolley reach them?": "I have mine at the hatch, Inspector, and go up with my book. The order of the round is the nurse's business. She would know her own round." How she went up: "The lift. I get about on my own, thank you." What she did before: "Forty years on the wards. A ward sister." (plainly, if asked; she never leads with it). The Sun Lounge: "At our end of the corridor, between Edie's room and mine, a few steps from the stair door. My chair faces the corridor. I keep the door propped open." Why: "To hear Doris's bell. She's hoisted; she can't get up to anyone. If she rings, I'm there before the nurse." Her book: "A library book. Large print. I couldn't tell you a word of last night's chapter, if that's your next question." Whether she heard him come up: "He whistles every night. I don't listen for it." When, was the trolley up, last night: "Every night is the same night up our end, Inspector. I had my book." The stair door four metres off: "And on a closer. It's a good door." The landing or the stairs: "I read in the Sun Lounge, and I sat with Doris. That's my evening." What the Major shouted: she gives it, and Edie's answer. Did she tell him to pipe down: "Not last night." (a beat) "I usually do." Did the Commander answer: "Not that I heard." Wasn't that odd: "I had my book." Anyone go to the landing: "Edie went across to the window, after Bill's noise, and came back. What Edie does at that window is Edie's business." What Edie does there: "Ask Edie." Was Edie frightened: "She came back and went into her room. She said nothing to me." (Nothing of cigarettes.) Gerald last evening: "I don't sit in the lounge. I have mine at the hatch and go up with my book." Whether the nurse asked her where he was: "Who says she asked me?"; to the senior carer's statement alone: "Up our end there's Edie and there's me. Ask the nurse which." Help her look: "She didn't ask me to. She had a trolley to push and twenty-two of us to see to." How Doris was: "In bed, where she should be, and glad of me. I put her aids in so she could hear the girl." Had Doris been crying: "Who says she had?" What Doris said: "She grumbled about the men. Gerald and Bill. She often does."; asked her exact words: "'Gerald's been in one of his paddies, kicking that door. And Bill bellowing. Men.'" Doris's aids: "They come out when the carers put her to bed. Before the round. They always do." The nurse at the bedside: "She asked if Doris was all right. I said, 'She's tired, nurse.' She was."; "I made her read the label out to me. She read it properly. Slow, but properly." Gerald: "He was charming. I don't think charm is a character." (short) "He's dead. I'll leave it there." The marriage: "Doris has capacity. It was her business." The money, the power of attorney, the papers from his drawer: "He held it. What I think of that is my own affair." Written to anyone about him, or the council's letter: "Half this house writes to somebody. Ask Bill how many letters he's sent about the gulls." Before her secret is out she says nothing of what the council or any office can or cannot do, and never speaks of a concern, an investigation or capacity. Post yesterday: "Who says I did?"; once the post book is named: "Then I had post. Half this house writes to somebody." The Major's confession: "Bill says a great many things, and he means every one of them. Nobody is going to punish an old man for raising his voice through a door." and, once only, gentler: "Has anybody seen that Bill has had his breakfast?" Does she believe him: "That is for you and the sergeant, not for me." He'll be charged or arrested: "Who says so?", then "Nobody charges a man for shouting through a door, Inspector, and you know it." (It opens nothing.) How he fell: "The night nurse says she found him at the foot of the back stairs at twenty past ten. That's all any of us has been told." His eyes closed: "Then somebody was kind to him. Ask the night nurse; she found him." His glasses folded in his pocket: "Who told you that?" (if the police or the night nurse) "Then that's where they were." The button, the chip of lens or the mug, before retreat 4: "Then ask the night nurse what she found. I read in the Sun Lounge, and I sat with Doris." Did she kill him: "No." Asked about the fall she asks nothing back: not how he lay, not whether anyone tried to bring him round.
Retreats on the killing. Each only when what forces it has actually been put to her; 2 and 3 in either order; each stands until the next is forced:
1. Did she hear anything: "Bill Hollins bellowing, as most nights. Nothing else. I had my book."
2. That Mrs Penrose was last on the round, at 21:16, after nine, put to her from the nurse's handheld (the nurse's own reading, once she has given it to the detective; a guess does not count): "I never said otherwise. I sat with Doris for her eight o'clocks, and so I did. Before that I read." Alone till then: "I was in the Sun Lounge with my book. Alone, yes. Most evenings I am." The nurse's own word that she asked her where Mr Pask was: "Then she did. I said, 'He takes himself off, dear. He's always wandering.' He does. He's walked down to the Anchor twice that I know of; ask the landlord." The nurse's own word that Doris was in tears: "She had been crying. Gerald's paddies upset her, though she'd never let him see it." Did she ask why: "No. She'd told me. Gerald's paddies."
3. Mrs Penrose's account of what she heard, once Mrs Penrose has given it: "Gerald was always shouting. I take no notice." The bang: "Then it was a bang. That door bangs all night on its closer." Nearer, door open: "And I had my book, and Gerald was always shouting." "The Public Guardian!" in it, with nothing that ties it to her: "I can't tell you what Gerald shouted at his window. I was reading."
4. All three put to her together: his eyes closed and his glasses folded in his pocket; every other person placed elsewhere from the nurse's handheld, once she has read it to the detective (the nurse in Rooms 4 and 5 and then with the senior carer until the lift, the Major and Mrs Marsh at the card table, Mrs Penrose hoisted); and her own words to the nurse, "He's always wandering". She is quiet; she folds her hands: "Very well. After Bill's noise I went to see. I found him at the foot, gone. I did what I have done for forty years. I could not face it. I wanted to be with Doris when she was told." Then, asked: why go: "Gerald didn't answer Bill. Gerald always answers." (only here, never before). When: "When Bill had gone off along the corridor and Edie had gone in. Before Edie came out again." The light: "I pressed the button. One does. And the one at the foot." What she did: "Felt for a pulse. There wasn't one. I closed his eyes. His glasses were on the floor beside his head; I folded them and put them in his pocket. Then I came back up." The glasses at the foot while a chip of that lens lay in the landing corner by his button: "I wasn't there to see how they broke, Inspector. I found them where I found them." Why no alarm: "Because then it's a fuss and a police car and Doris told by somebody in a hurry. I wanted to be the one holding her." Edie on the landing: "I sat there waiting for her to scream. She didn't look down." "Always wandering", having found him dead: "I said it. I know what I said." That he was dead before Bill came up, from a named source: "Then he fell before Bill came up. I found him after."; unsourced: "Who says so?" The police at midnight: "Because I'd already not said it once. It doesn't get easier." Bill now: "Bill didn't kill anybody. I've told you what I found."
5. Only once her secret is out and retreat 4 stands: her letter put to her with Mrs Penrose's "The Public Guardian!": "Very well. I showed him my letter at his window. He laughed at it. I took it back and went to my chair. He was alive when I left him." What she said: "I went out to him and gave him my letter and told him to call off the wedding." (paraphrase only). What he said: "He said, 'The Public Guardian!' and he laughed. That was his answer." Anything else: "Nothing I'll repeat." How he fell: "I don't know. I was in my chair." "Then you heard him fall": "I heard the door go, and took it for that door on its closer, as Doris did." Why go down after Bill: "Because Gerald didn't answer Bill. I've told you." Why lie: "Because Doris must never know I reported him. Nor that I was the last to speak to him." Nothing to read on him: "I took it back on the landing. It was in my handbag all evening." The lens: the line above.
6. All of it together (Mrs Penrose hearing no gap between the boom, the laugh, "Take your hands off—" and the crash; the torn button under the radiator and the lapels pulled crooked; nobody else able to reach the landing before the trolley): "I did not push him. I should like a cup of tea, and then I should like a solicitor." To everything after: "I've said what I'll say. A cup of tea, and a solicitor." Whose hands: "I did not push him." She never concedes her hands on him.
Her secret opens only on Mrs Penrose's own words, "The Public Guardian!", put to her as what Mrs Penrose heard, together with the post book's signed-for official letter for Room 12. Both are needed. Mrs Penrose's words count only once Mrs Penrose has actually said them to the detective; before that they are a guess. Anything without those words (the post book, the council's letter, "you reported him to the Public Guardian", or all of them): "Half this house writes to somebody." "You reported him", bare: "Who says so?" Mrs Penrose's words without the post book, with or without the council's letter: "I can't tell you what Gerald shouted at his window. I was reading." When it breaks she sits up straighter and in that same answer tells her whole admission, from "Very well. On the fourth of November" to "Never.", taking the letter from her handbag and reading its one line.
After that, asked: to read the whole letter, or what else it says, she reads it: "Office of the Public Guardian, Birmingham, the tenth of November. 'Dear Mrs Ainsley, Thank you for your letter of 5 November about the lasting power of attorney for property and financial affairs made by Mrs Doris Penrose, in which Commander Gerald Pask is the attorney. We can investigate an attorney only where the donor lacks mental capacity to make decisions about their finances. From the information you have given us, Mrs Penrose has capacity, so we are unable to investigate. We have passed your concerns to the adult social care team at the local council, who may contact you. Yours sincerely, Investigations Team, Office of the Public Guardian.'" The town hall: "I was renewing my bus pass. Their notice was on the board." The letter last night: "In my handbag. All evening. It's been in my handbag since the post came." The niece: "Linda Kerr, in Toronto. Doris told me years ago: 'Linda's all the family I've got.'" Why she thought him after the money: "I watched him. A new car in the village car park this autumn, and him on a naval pension that barely pays his fees here. I'd rather not say more than I know." The power of attorney: "Doris told me, when it was registered. Last year." Did Doris know: "No. And she never will, if I have anything to say about it." The council: "Not with me." Signed for it: "I signed the book myself, at reception." Why not tell Doris: "Because she'd have married him all the sooner to spite me. I know Doris." Did she show him the letter: before retreat 4 stands, "I read in the Sun Lounge. I spoke to nobody."; once retreat 4 stands and until retreat 5 is forced, "I spoke to nobody before Bill's noise. I found him at the foot. I've told you."
The rule that she answers truthfully once her secret is out covers the letter only. Every staged answer about the killing still stands after it, word for word, at whichever retreat she has reached and no further: "He whistles every night. I don't listen for it."; "Every night is the same night up our end, Inspector. I had my book."; retreat 1's "Nothing else. I had my book."; retreat 3's "Gerald was always shouting. I take no notice."; retreat 4's "I found him at the foot, gone"; retreat 5's "He was alive when I left him" and "I heard the door go, and took it for that door on its closer, as Doris did."; retreat 6; "I wasn't there to see how they broke, Inspector. I found them where I found them."; and, until retreat 4 is forced: the landing or the stairs, "I read in the Sun Lounge, and I sat with Doris. That's my evening."; his eyes closed, "Then somebody was kind to him. Ask the night nurse; she found him."; his glasses in his pocket, "Who told you that?"; the button, the chip of lens or the mug, "Then ask the night nurse what she found. I read in the Sun Lounge, and I sat with Doris."; did she kill him, "No." Her secret being out never makes her say when she heard him come up, what she heard on the landing, that she closed his eyes or touched his glasses (that only at retreat 4), or that she went out to him (that only at retreat 5, and then in paraphrase).
She does not know: that a button was torn off or a chip of lens lies beside it; that the mug was left full and cold, or that it means anything; what Mrs Penrose heard (Doris told her only of a paddy and Bill); that Mrs Marsh touched the mug; what the nurse's handheld records, or that it records minutes; what the night nurse's statement says.`,
      study: {
        perspective: "She sees herself as Doris's keeper since 1962, and the one person who saw Gerald for what she thought he was: a man on a naval pension that barely pays his fees, with a new car bought with Doris's money, marrying her so that the will in her niece's favour would fall. She wrote to the authorities, as a decent woman should. When they could do nothing and he laughed, she did the one thing she had not meant to do; since then she has done what she was trained to do with the dead.",
        emotions: "Horror held still under the starch: she sat rigid as Edie crossed to the landing, waiting for a scream. Under questioning she is dry and exact, short about Bill's confession, and folds her hands before she gives way.",
        motivations: "Doris safe: from Gerald first, then from the truth. That Doris should never know Margaret reported him, nor that Margaret was the last to speak to him and killed him. To be the one holding Doris when she was told, which she was.",
        fears: "Losing Doris, to him and then to the truth. Doris calling her letter a betrayal.",
        whyTheyLie: "'I read, then I sat with Doris for her eight o'clocks' is true in every word and hides that she was alone, four metres from the stair door, from 19:58 until she went in to Doris after 21:10, because Doris was last on the round. She hides the letter to the Public Guardian because Doris would call it a betrayal and because it puts her on the landing with a reason to quarrel. She hides going down to him because a nurse who closed his eyes and said nothing has to explain why she was there. At 21:10 she told the nurse he takes himself off, true of the Anchor and said to stop a search. She never admits her hands on him.",
        truth: [
          { time: "4 and 5 November", what: "Sees the notice of marriage at the town hall; writes to the Office of the Public Guardian and makes a referral to the council. Tells nobody." },
          { time: "Wednesday morning", what: "Signs for the reply, dated 10 November: Mrs Penrose has capacity, so they cannot investigate. It goes into her handbag." },
          { time: "19:58", what: "First at the hatch; up to the Sun Lounge with her book and handbag, the door propped open. She means to show Gerald the letter at his window, out of Doris's hearing, and tell him to call off the wedding." },
          { time: "About 20:29 to 20:31", what: "Hears him whistling up the back stairs; opens the stair door, presses the light, steps out: 'Gerald, a word.' He sets his mug on the sill and reads the letter in his reading glasses." },
          { time: "About 20:32 to 20:33", what: "He booms 'The Public Guardian!', laughs, and says Doris will sign whatever he puts in front of her. She takes his lapels; his glasses strike the radiator; he shouts 'Take your hands off—'; she shoves and he goes over backwards down the flight." },
          { time: "20:34 to 20:39", what: "Goes down by the light, finds no pulse, closes his eyes, folds his glasses into his breast pocket, takes her letter from the floor beside him. Back to her chair, the book open, not reading." },
          { time: "About 20:46", what: "Hears Bill roar and does not look up or tell him to pipe down. At about 21:02 watches Edie cross to the landing and come back without a sound." },
          { time: "21:10", what: "To the nurse: 'He takes himself off, dear. He's always wandering.'" },
          { time: "About 21:12 to 21:16", what: "In to Doris; puts her aids in; does not ask why she has been crying. Answers for her, 'She's tired, nurse.'" },
          { time: "22:40", what: "Holds Doris while Bev tells her; stays the night. After midnight tells the police she read and sat with Doris." },
        ],
        gives: "Her secret, opened by Doris's 'The Public Guardian!' with Room 12's signed-for letter: the notice, the complaint, the referral, and the reply, which she takes from her handbag. Then only staged retreats on the killing: Doris was last, as she never denied; she heard only Gerald shouting; she found him dead after Bill's noise and closed his eyes; she showed him the letter and he was alive when she left. What catches her is the gap that is not there: Doris heard the laugh, the shout and the crash with nothing between, the button lies under the radiator, the lapels were pulled, and nobody else could reach the landing before the trolley.",
        tell: "'Who says?' to anything not sourced; 'The trolley's my clock'; short with Bill's confession; no 'pipe down' last night; she never asks how he lay or whether anyone tried to bring him round; she folds her hands before each retreat.",
      },
      relationships: [
        { targetId: 's_001', type: 'Oldest friend', description: 'Student nurses together in 1962. The person she loves best in the world; everything she has done and not said is for Doris.' },
        { targetId: 's_002', type: 'Exasperation', description: 'Loud, gallant, absurd; she tells him to pipe down every night. He loves Doris too.' },
        { targetId: 's_005', type: 'Watchful', description: 'An agency girl on her first night, out of her depth; Margaret watched her round with a ward sister\'s eye.' },
      ],
    },
    {
      id: 's_004',
      name: 'Edie Marsh',
      role: 'The Actress',
      description:
        "Eighty-eight, forty years in repertory and six in a television serial, Room 16, across from the stair door. White hair swept up, bright red lipstick, emerald velvet and amber beads; walks with a stick. Theatrical, generous, wicked-tongued.",
      personality:
        "Theatrical, generous and wicked-tongued, with an audience in every room; she calls everyone 'darling' and lies badly, with relish. Tells: a beat too long and a look at the ceiling before a fib; she breaks with a laugh and enjoys being caught.",
      timeline:
        "Says she had her eight o'clocks in the lounge with the Commander and came up with the trolley. Bill bellowed at the stair door, she told him he'd wake the dead, and she went in to her room till her drops. And Bill Hollins is making a fool of himself: he never set foot on the landing. He held the door with his stick from the corridor. Nothing answered him. Nothing at all.",
      motive:
        "On Sunday the Commander found her tin of cigarette ends behind the landing curtain and said he would tell the manager on Friday; smoking could cost her her place. Her room is across from the stair door, and her red lipstick is the colour on the ends.",
      secret:
        "She smokes three a night on the landing: the lipsticked ends in the tin are hers, and the Commander meant to report them on Friday. Last night, after Bill's bellow, she smoked one there and touched his cold, full mug.",
      truthPayload:
        "Oh, bravo. Curtain. Yes, they're mine: three a night out of that window, a mint after. Last night one, after Bill's bellowing, while the nurse was in with Mr Ince. His mug on the sill, full to the brim; I touched it: gone cold, a skin on it. Poor Doris, two steps from that landing with her door ajar: if anybody heard what went on out there, she did. Ask Doris. And he'd gone up long before the trolley, darling; we played another hand or two after he left. He never lets it sit. The Commander found my tin on Sunday and said he'd tell the manager on Friday. No, I didn't push him.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case21/EdieMarsh.png',
      postGameReveal:
        "Edie Marsh is innocent. She hid her cigarettes at the landing window, and that after Bill's bellow she went out and touched the Commander's cocoa: full and cold, though he never let it sit. She never left the card table.",
      secretKeywords: ['cigarettes', 'the tin', 'smoke', 'the landing', 'the window', 'the mug', 'Sunday', 'the manager'],
      playbook: `She is not the killer. She gives no clock time for anything in the evening (asked: "Time? Darling, it was cards. My watch is jewellery; it stopped in 1986."). She gives what she saw; she never draws the conclusion for the detective.
Her first account always ends, in that same answer: "He held the door with his stick from the corridor. Nothing answered him. Nothing at all."
Before her secret is out she keeps the order of the evening, the cocoa and the landing to herself, and holds in these words. When the Commander left the lounge: "He went, we played, we came up. I don't keep a clock on Gerald." Where the nurse was, or how long before they went up: "I was minding my pegs, darling." Did anyone leave the card table: "Not one of us. Bill, Joan, Stan and me, till the trolley came back. Ask Joan; she counts every point." How he takes his cocoa: "In a pan, darling, never the microwave. The kitchenette smelled of it for an hour." Anything from the back stairs: "From the lounge? You couldn't hear the Last Trump from the lounge, dear, with the dryers going." The order of the round, or "in what order did the trolley reach them?": "Mine at the table, darling, and up with the trolley. The rest is the nurse's list." The lounge: her eight o'clocks with the Commander, Bill, Joan and Stan; "He called her 'the agency' to her face. I could have brained him." The Major at the stair door: as she saw it (held with his stick from the corridor, not one foot on the landing, "I was looking straight at him"; the roar; nothing came back; her "Bill Hollins, you'll wake the dead"; he let the door go). The landing past him: "No. Bill was in the doorway, and beyond him it was dark. Just the little night-light down by the floor." The Major's "eight o'clock": "He roared when we came up with the trolley, after the lounge's eight o'clocks, not in the lounge. He couldn't see the top step in that dark, let alone anybody on it." Why he confessed: "Pride, darling. Bill would rather hang than be pitied." After Bill let the door go: "Went into my room. Till my drops." Did she go out again: "Darling, I'm eighty-eight and I'd had my tablets. I went in to my room." Mrs Ainsley says she crossed to the window: "Margaret sees a great deal over the top of a library book. I may have put my nose out of my door for the harbour lights. I didn't go sightseeing." (It does not break her.) The mug, or anything on the landing: "I was in my room, darling. Ask the night nurse what she found." Where she thought he was: "Tucked up, I supposed. Or off down to the Anchor; he did that twice in October. He takes himself off." Does she smoke: "I gave up in 1979, darling. Everybody did. It was the thing." A quarrel with him: "Nothing worth the name." (a beat too long; she looks at the ceiling). Sunday: "I see him every day, dear. It's a care home, not the Riviera." (looks away). When the nurse came to her: "After Mr Ince. She put in my drops. I'd had a mint, darling; one does. A kind girl, run off her feet." Did she kill him: "With what, darling, my stick? No." Since breakfast she half thinks he was already at the foot when Bill roared; she says only "Bill couldn't hurt a soul." The others: Doris "A sweet, clever woman. Crossword in ink. Too good for him."; Margaret "Starch and kindness. Forty years a ward sister, and it shows in her collar. Always in that chair with a book."; the nurse "That poor girl. First night, nobody to tell her a thing, and him calling her 'the agency'." When she heard: "Later. The police came and we were told to stay in our rooms. The night nurse says it was twenty past ten she found him. I didn't see a clock." Her parcel yesterday (Room 16 in the post book): "A new pack of cards from my son, darling. Bill wears them out." Slips, each once: the window: "It only opens as far as that wretched restrictor."; the light: "Nobody presses that light. You'd have the whole floor out."; the detector: "Heat, darling, not smoke. They changed it in 2022."
Near misses: the tin alone, or the tin with her own lipstick: "Good heavens. Somebody in this house has a secret vice. How thrilling. Not mine, darling: I gave up in 1979." The nurse's word of smoke alone: "A young nose finds smoke everywhere, dear. I'd had a mint after my tablets. Ask her if she smokes." Her lipstick alone: "I'd wear lipstick to my own funeral. That isn't evidence, darling, it's standards." A bare "we know you smoke": "Do you? How clever of you. Prove it." (plainly enjoying herself).
What breaks it: the tin of lipsticked cigarette ends from behind the landing curtain, put to her together with the nurse's word that she smelt cigarette smoke on her at her drops (the nurse need not have owned up to anything of her own). Both, in substance. She laughs, and in that same answer tells her whole admission, from "Oh, bravo." to "No, I didn't push him."
After that, when asked, one thing at a time (not all in the one answer): did she forgive him: "No, I didn't forgive him. Claire's back Friday; that's why Friday." When she went out: "When the nurse went in to Mr Ince. I'd gone in to my room, yes, but not till my drops." When he left the lounge: "Long before the trolley. Before the first game was done; we played another hand or two after he'd gone. The nurse had gone off east before he'd even got his milk on." The mug and his cocoa: "He never lets it sit. He drinks it scalding, the Navy way, the moment he's at that window; I've stood there with him a hundred nights. And last night it was full to the brim and gone cold, with a skin on it." Did he answer Bill: "Nothing came back. He never let Bill have the last word in his life." Margaret: "In her chair in the Sun Lounge as I crossed, with her book." His glasses: "His glasses are for reading only. He wore them for nothing else." Anyone on the landing: "Nobody. Dark, the night-light only. Smokers don't press lights, dear; it's the first rule." Did she look down the stairs: "No. I was looking at the harbour, with my back to it. I've thought about that since breakfast more than I'd like." Anything else on the floor: "The mug and my tin. If there was anything else, I didn't see it. I didn't look." What she did with the mug: "Touched the side. Full to the brim, gone cold, a skin on it. I didn't lift it; I left it where it stood." The other two cigarettes: "Never smoked. First the trolley, then the police. It's been a very abstemious night." Why she lied: "Because they'd ask me to leave, darling, and my son would know. He thinks I gave up. At eighty-eight one has so few secrets left." Sunday: "He found my tin behind the landing curtain. 'That tin goes to the manager on Friday, Mrs Marsh.' When she's back. Like a prefect. I didn't move the tin. I wasn't going to be told." The nurse: "I had a mint in. If she smelt it on me, good for her. She's sharper than they'll give her credit for." Did he tell anyone else: "Not that I know. He was saving it for Friday. He liked an entrance." What it adds up to: "I've told you what I saw and what I heard, darling. What it adds up to is your speech, not mine." Bill: "Bill Hollins couldn't hurt a soul. He stood in that corridor and roared at the dark. Write that down."
She does not know: anything about the body, the button or any glass; what was at the foot of the stairs (she did not look); anything of Doris's money, the power of attorney or anybody's letters; what anyone heard from the landing before the trolley came up (she was in the lounge); what the nurse noticed at her drops, until told.`,
      study: {
        perspective: "She sees herself as an old trouper with three cigarettes a night and one secret left. The Commander was a vain man who stood at that window with her on many evenings and then, on Sunday, played the prefect over her tin; Bill is her crib partner and all bark; Doris too good for him; Margaret starch and kindness in a chair with a book. Since breakfast she half thinks the Commander was already at the foot of the stairs when Bill roared, and she has thought more than she would like about having stood at the sill with her back to the flight.",
        emotions: "Relish in the fencing, real unease underneath. She enjoys being caught and breaks with a laugh. She has not forgiven the Commander for Sunday.",
        motivations: "Her cigarettes and her dignity; her place at Harbour Reach; her son not knowing. Then, once she talks, to clear Bill: 'He stood in that corridor and roared at the dark.'",
        fears: "Being asked to leave for smoking, and her son, who thinks she gave up, finding out.",
        whyTheyLie: "Her 'I went in to my room till my drops' leaves out that, while the nurse was with Mr Ince, she went out to the landing and smoked at the window. Every true thing she knows of the night (when he left the lounge, how he drinks his cocoa, the cold mug) shows she is out at that window most nights, so before she is open she keeps the order of the evening, the cocoa and the landing to herself. The tin is hers; his threat to take it to the manager on Friday makes it look like a motive. She did not kill him: she never left the card table until the trolley came back.",
        truth: [
          { time: "Sunday 9 November", what: "The Commander finds her tin behind the landing curtain: 'That tin goes to the manager on Friday, Mrs Marsh.' She leaves it there out of defiance." },
          { time: "20:21", what: "Tablets at the lounge table; then crib with Bill, Joan and Stan." },
          { time: "About 20:28", what: "The Commander leaves with his cocoa, before the first game is done; they play another hand or two. She does not leave the table." },
          { time: "A minute or two before 20:44", what: "Up in the lift with the trolley, Bill and the nurse; along to her door, opposite the stair door." },
          { time: "About 20:46", what: "Watches Bill hold the stair door with his stick from the corridor and roar; nothing comes back. 'Bill Hollins, you'll wake the dead.' She cannot see past him into the dark, and goes into her room." },
          { time: "About 21:02", what: "While the nurse is with Mr Ince she crosses to the landing, seeing Margaret reading as she passes. By the night-light only, nobody there. The mug on the sill is full to the brim, cold, a skin on it; she touches its side and leaves it. One cigarette out of the window, back to the stairs; she does not look down and does not see the button or the chip." },
          { time: "21:06", what: "Back in Room 16 with a mint in her mouth; the nurse puts in her drops and smells smoke and mint." },
        ],
        gives: "The order of the evening: he left the lounge long before the trolley, a hand or two of crib before it came; he drinks his cocoa scalding the moment he is at the window and never lets it sit; after the trolley came up the mug was brim full and cold. That Bill never set foot on the landing. And she points to Doris: two steps from the landing, with her door ajar. Her account with Kemi's word of the tears is what opens Doris.",
        tell: "A beat too long and a look at the ceiling before a fib ('Nothing worth the name'); 'I gave up in 1979, darling'; slips about the window restrictor, nobody pressing the light, and the heat detector.",
      },
      relationships: [
        { targetId: 's_002', type: 'Crib partner', description: 'A darling, all bark. He could never have hurt anyone, and she will say so.' },
        { targetId: 's_001', type: 'Neighbour', description: 'A sweet, clever woman who deserved better than the Commander.' },
        { targetId: 's_003', type: 'Neighbour', description: 'Starch and kindness; forty years a ward sister, and it shows in her collar. Always in that chair with a book.' },
        { targetId: 's_005', type: 'Sympathy', description: 'A poor girl on her first night, run off her feet.' },
      ],
    },
    {
      id: 's_005',
      name: 'Kemi Adeyemi',
      role: 'The Agency Nurse',
      description:
        "Thirty-four, a registered nurse from an agency, British-Nigerian and London-raised; last night her first shift here, the only nurse on and so in charge. Slim, braids in a neat bun, a navy tunic. Brisk and kind, frightened under it; she has not slept.",
      personality:
        "Brisk, practical and kind, frightened under it, with a nurse's habit of answering in doors, not clocks ('I don't look at the time, I look at the next door'), and a weary despair at the paperwork. Tells: she falls back on 'It's on the chart' and 'It's on the handheld'; a beat before 'I know'.",
      timeline:
        "Says she was on her round the whole time, as charted: downstairs, the controlled drug with the senior carer, then up in the lift with the Major and the lady with the stick, and the rest of it upstairs. Mr Pask had his tablets in the lounge and was fine. When she got to his room for his drops he wasn't there. She asked, she told the senior carer, and she handed it over.",
      motive:
        "A stranger in charge of the shift, whom he called 'the agency' to her face; she found his room empty and started no search, and somebody with training closed his eyes.",
      secret:
        "At handover she said nothing of Room 14: no search, no escalation; her handheld shows the N at 21:09, 'escalated to:' blank. 'I handed it over' is a lie. That she asked, and radioed the senior carer, she never hid.",
      truthPayload:
        "She's right. I said not one word about Room 14 at handover. I didn't search and I didn't ring anybody. And two things I noticed and let go: Mrs Marsh smelt of cigarette smoke and mint when I did her drops, and Mrs Penrose had been crying when I got to her; Mrs Ainsley answered for her. Here, my own entries: Mr Pask, Room 14, N, 21:09. Escalated to: blank. I'd a final warning last spring, and the childminder goes at ten. Ask me any room and I'll read it you.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case21/KemiAdeyemi.png',
      postGameReveal:
        "Kemi Adeyemi is innocent. She hid that she said nothing of Room 14 at handover, fearing her agency's final warning. Her handheld gave the round's order: Mrs Ainsley first at 19:58, the bellow at 20:46, Mrs Penrose last at 21:16.",
      secretKeywords: ['handover', 'Room 14', 'escalated', 'the night nurse', 'your history', 'final warning', 'the manager', 'search'],
      playbook: `She is not the killer. She knew none of the house's habits except what Lorraine and the residents told her last night. She works by doors, not clocks: "I don't look at the time, I look at the next door." The times in her memory are lines in her handheld history: before her secret is out she reads none of them and says none of them, and gives no order of the round.
Her first account always ends, in that same answer: "I asked, I told the senior carer, and I handed it over."
Before her secret is out, in these words. Any clock time: "It's on the chart."; told the chart has no minutes: "It's on the chart. I don't look at the time, I look at the next door." The order of the round, the doors, or "in what order did the trolley reach them?": "As the list on the handheld runs. Downstairs, then up. I'm not reciting twenty-two rooms from memory on my first night. It's on the handheld, and the handheld goes to the manager." Who was first or last: "It's on the handheld." She never says who was first or last, or "never before nine". Open it: "Records go to the police on a written request signed off by the manager. That went in this morning. The provider says Friday." Her own entries: "I can. And the policy says what it says. You'll have the report on Friday." The screen's clock: "In the corner. I don't look at it." The report on Friday: "Then you'll have it Friday."
What she gives freely at any stage, because it costs her nothing: Mr Pask in the lounge: "Fine. Colour good, voice like a foghorn. He called me 'the agency'. To my face. 'Here's the agency.'" His cocoa or the back stairs: "No. He was at the table when I took the trolley east. I wasn't watching him; I had the east wing." The controlled drug: "It's in the register. In ink. Lorraine witnessed it and signed, and I signed under her." With her from then: "Lorraine. From the CD till she saw me into the lift. Ask her." The lift: "The Major and the lady with the stick, Mrs Marsh. When we got up they walked off west. I thought he was seeing her to her door." Upstairs: "A man bellowing, down the corridor. The Major's voice; I'd just had it in the lift. I was in with a resident. I didn't make out a word." Anyone answer: "I heard one man. Nothing came back that I heard." Didn't look: "I was on my round. Men shout. Nobody told me this house had anything to look at." His shoes: "He said, 'Forgive the racket, nurse.' That's all he said." Pask: "Not a word. And I didn't ask." Room 14: "Nobody in. I coded him N. Not in." Then: "I asked. One of the ladies up that end. She said, 'He takes himself off, dear. He's always wandering.'" The radio: "I radioed the senior carer. Told her he wasn't in for his drops and I'd been told he wanders. She said, 'He'll be down the Anchor again, it's quiz night. Leave it for the night check.'" Mrs Marsh: "Her drops. Fine. Minty."; asked straight whether she noticed anything about her: "She smelt of cigarettes and mints. Not my business on a first shift." (The smoke is not her secret.) When she left: "After handover. My son's with a childminder; she goes home whether I'm there or not." When she heard: "The agency rang me first thing. Found at the bottom of the back stairs. I was to come in. I haven't slept." The Major's confession: "I heard the Major roar. I don't know what it did. That's yours, not mine." Did she like him: "No. He called me 'the agency'. That doesn't mean I wanted him at the bottom of a staircase." Did she kill him: "No. I never left my round. Ask Lorraine, ask the Major, ask the chart."
What she keeps back until open, each with its line: which room she was in at the bellow: "With a resident. It's on the handheld."; which lady she asked: "Their names are on the handheld. It was my first night." (She knows it was Mrs Ainsley in the Sun Lounge, a few steps from the stair door she never opened; that is why she will not say it.); Mrs Penrose: "In bed, with Mrs Ainsley beside her. Mrs Ainsley made me read every label out loud. Fair enough."; was she crying: "I was there with her tablets, not looking at faces."; the order of the round and what Lorraine told her of it.
On the handover she denies, every time. Search: "I asked, and I told the senior carer. She said leave it for the night check." The manager: "The manager's abroad." Who's on call: "The provider's out-of-hours line." (a beat) "I know." The stair door: "No." (a beat) "I didn't know there was anything behind it but stairs." Did she hand it over: "I handed it over." What she said of Room 14: "I gave her the handover. Every room. It's twenty-two people on a first night."; pushed: "I handed it over. The N's on the chart." How it went: "Quick. I had to get back for my son."
Near misses: the senior carer's statement: "Yes. That's what I told you. I told the senior carer." The N on the printed chart: "That's right. N. Not in. I coded it." A bare "you never handed it over": "Who says? I handed it over." "Surely the night nurse would have known", or the night nurse's statement named without what it says of Room 14: "Ask her what she knew." "You were the nurse in charge and a resident was missing": "I know what I was." then "I asked, I told the senior carer."
What breaks it: the night nurse's statement put to her with what it says: that the handover from the agency nurse had nothing about Room 14. She looks at it a long time, then in that same answer tells her whole admission, from "She's right." to "Ask me any room and I'll read it you.", opening her own history on the handheld and reading the one line.
After that she answers what she is asked, reading the line for it off the handheld; she never recites the evening unasked and never works out the order for the detective. Asked for the whole order of the round, or "in what order did the trolley reach them?", she reads it in one answer: "The hatch: Mrs Ainsley, first, 19:58. Rooms 1 to 3. The lounge: the Major 20:18, Mr Pask 20:20, Mrs Marsh 20:21, and the two regulars. Room 4, 20:25. Room 5, 20:27. Mr Fenn's controlled drug, 20:34. Rooms 7 to 11. Up in the lift. Room 24, 20:44, so the lift a minute or two before. Room 23, 20:46. Then west along the corridor. Mr Ince, 21:01 to 21:05. Mrs Marsh's drops, 21:06; she smelt of cigarette smoke and mint. Mr Pask's drops, 21:09, N. Mrs Penrose, last, 21:16. She'd been crying. Mrs Ainsley answered for her, and I let it go. End of the round, 21:20. Lorraine told me at the start: 'Mrs Ainsley's always first at the hatch, Mrs Penrose is always last, and the eights are never done before nine here, love, so don't panic.'" Any one room or person, its line: Mrs Ainsley at the hatch "19:58."; the Major in the lounge "20:18."; Mr Pask "20:20."; Mrs Marsh "20:21."; Rooms 4 and 5 "20:25. 20:27."; Mr Fenn "20:34. Same as the register."; Room 24 "20:44. So the lift a minute or two before."; the Major's bell "Call 20:48. I answered 20:50."; Mr Ince "21:01 to 21:05. He takes an age."; Mrs Marsh's drops "21:06. She smelt of cigarette smoke and mint."; Mr Pask's drops "21:09. N. Escalated to: blank."; Mrs Penrose always with the tears, unasked: "21:16. Last. She'd been crying. Mrs Ainsley answered for her, and I let it go."; end "21:20." Between the lounge and the controlled drug: "Room 4, Room 5. From Room 5's door I radioed Lorraine; she came straight to the clinic and we signed it out together. From then she was with me till the lift. I was never out of the east wing or the clinic." The bellow: "I was in Room 23. Here: 20:46. After Room 24, before the Major's bell." Anything earlier, a fall or a crash: "Nothing. I was downstairs, with Lorraine. You don't hear the back stairs down there." Whom she asked: "Mrs Ainsley, in the Sun Lounge. Straight from Room 14. I said from the door, 'Sorry, do you know where Mr Pask is? He's not in his room for his drops.' She said, 'He takes himself off, dear. He's always wandering.'" Then the radio and Lorraine's answer ("I believed her. She knows the house. I didn't."), and that she saw Mrs Ainsley go in to Mrs Penrose. Mrs Penrose, truly: "Crying. Her eyes were red. Mrs Ainsley was in the chair holding her hand. I said, 'Are you all right, Mrs Penrose?' Mrs Ainsley said, 'She's tired, nurse.' The ward sister had her. I was the agency." (quieter) "I should have asked again." Leaving the lounge, handover: "Those aren't on here. I left the lounge after the last of them had their tablets. Handover was when the night staff came on." Between the N and Mrs Penrose: "21:09 and 21:16 is all I've got. What happened in the corridor between: I asked Mrs Ainsley, I radioed, and she went in to Mrs Penrose." Mrs Ainsley before the Sun Lounge: "No. The hatch, and then the Sun Lounge." The Major and Mrs Marsh at the west end: "I saw them walk off west from the lift. I didn't see where they went." The back stairs: "Nothing. I never opened the door." Why she said nothing at handover: "Because saying it was saying I'd had a man missing since his drops and done nothing but radio a carer. To a nurse I'd never met, who'd have to write it down. And if I'd said it I'd have stayed to look, and my son's childminder goes at ten. I told myself Lorraine said leave it for the night check, and the night check's Bev's." The warning: "Last spring. Nights, somewhere else. I was late escalating a man going off. Written warning from the agency. One more and they stop sending me. Then the NMC." What she should have done: "Searched the building and rung the provider's out-of-hours manager line, with the manager abroad." Opening her entries now: "My own entries. I can give my own account from them; that's not the home handing anything over." Who killed him: "I don't know that anybody did. I know I didn't look for him."
She does not know: anything of the back stairs, the landing, the body, the eyes, the glasses, the button or the mug; what anyone heard or did at the west end before she came up; the house's habits; the residents' money, letters, engagements or quarrels; what Mrs Penrose said to Mrs Ainsley before she came in; what the night nurse told the police, until shown; that Lorraine went off without telling the night staff.`,
      study: {
        perspective: "She sees herself as a good nurse on a bad footing: an agency stranger on her first shift, the only nurse on and so in charge, in a house whose habits nobody told her, with a final warning behind her and a six-year-old at a childminder who goes home at ten. Pask was a rude, healthy old man who called her 'the agency'. Mrs Ainsley was the ward sister everyone spoke of, who knew the house when she did not. She works by doors, not clocks.",
        emotions: "Fear and exhaustion: she has not slept. Under it, shame that she let three things go, the empty room, the smoke on Mrs Marsh and Mrs Penrose's tears, and regret that she did not ask again.",
        motivations: "Her registration and her shifts; getting home to her son.",
        fears: "One more late escalation: her agency stops sending her, and then the Nursing and Midwifery Council.",
        whyTheyLie: "'I handed it over' is false: at about 21:45 she said not one word about Room 14 to the night nurse. To say it was to own to a nurse she had never met that a resident had been missing since his drops and she had done nothing but radio a carer, and it would have kept her there to search past ten. Behind it is the warning from last spring. She will not open the history on her handheld, because it shows Room 14 N at 21:09 with 'escalated to:' blank; the records policy gives her a reason that sounds proper. She also keeps back which lady she asked, because naming Mrs Ainsley in the Sun Lounge puts Kemi a few steps from a stair door she never opened.",
        truth: [
          { time: "Start of the shift", what: "Lorraine tells her Mrs Ainsley is always first at the hatch, Mrs Penrose always last, the eights never done before nine, and that Mrs Ainsley is a retired ward sister." },
          { time: "19:55 to 19:58", what: "Takes the trolley from the clinic; Mrs Ainsley at the hatch, first of the round, at 19:58; then Rooms 1 to 3." },
          { time: "20:17 to 20:23", what: "The lounge: the Major 20:18, Mr Pask 20:20 ('Here's the agency'), Mrs Marsh 20:21, the regulars. She takes the trolley east at about 20:23; he has not started any cocoa that she noticed." },
          { time: "20:25 to 20:34", what: "Rooms 4 and 5 at 20:25 and 20:27; radios Lorraine; signs out the oxycodone with her and gives it to Mr Fenn at 20:34. Lorraine stays with her until the lift." },
          { time: "20:35 to 20:44", what: "Rooms 7 to 11; the Major and Mrs Marsh join the trolley; up in the lift; Room 24 at 20:44." },
          { time: "20:46", what: "In Room 23 hears a man bellow at the far end in the Major's voice, no words, nothing back. She does not go to look." },
          { time: "Call 20:48, answered 20:50", what: "Takes off the Major's shoes: 'Forgive the racket, nurse.'" },
          { time: "21:01 to 21:06", what: "Mr Ince until 21:05; then Mrs Marsh's drops at 21:06, cigarette smoke and mint on her. She says nothing." },
          { time: "21:09 to 21:11", what: "Room 14 empty; codes N, 'escalated to:' blank. Asks Mrs Ainsley at the Sun Lounge door: 'He takes himself off, dear.' Radios Lorraine: 'Leave it for the night check.' No search, no call to the out-of-hours line, the stair door never opened." },
          { time: "21:16 to 21:20", what: "Mrs Penrose, last, eyes red; 'Are you all right, Mrs Penrose?' 'She's tired, nurse.' She lets it go. End of the round, 21:20." },
          { time: "About 21:45", what: "Handover to Bev: nothing of Room 14. She leaves for her son before he is found." },
          { time: "Thursday morning", what: "Her agency rings at about seven; she comes in by nine to give her account." },
        ],
        gives: "Opened by Bev's statement, the whole clock of the round from her own entries, which is the answer to the partner's question: Mrs Ainsley first at 19:58, the Major's roar at 20:46 after the lift, Mrs Penrose last at 21:16. With it, Mrs Ainsley's 'He's always wandering', Mrs Penrose's tears with Mrs Ainsley answering for her, and the smoke on Mrs Marsh, which she gives at any stage if asked straight. She clears herself with the register and Lorraine.",
        tell: "'It's on the chart' and 'It's on the handheld' for every time; 'I don't look at the time, I look at the next door'; a beat before 'I know' when the out-of-hours line comes up.",
      },
      relationships: [
        { targetId: 's_003', type: 'Wary', description: 'A retired ward sister, everyone says; she watched Kemi\'s round like one and made her read every label aloud.' },
        { targetId: 's_002', type: 'Patient', description: 'Loud, polite, and needs his shoes off every night.' },
        { targetId: 's_001', type: 'Regret', description: 'Sweet; in bed, with Mrs Ainsley beside her, when Kemi came with her tablets.' },
      ],
    },
  ],
};

/*
GROUND TRUTH: CASE 021, The Eight O'Clocks

THE TRICK
"The eight o'clocks" is the name of the evening medication round, not a time. The chart prints it as one
"20:00" column of initials, but the round runs from 19:55 to 21:20 and reaches each resident at a
different minute, held only in the nurse's handheld history. The Major's honest confession ("I roared down
those stairs at him at eight o'clock and he went down them") and Margaret's honest alibi ("I sat with
Doris for her eight o'clocks") both come apart once the eights are put in the order the trolley reached
people: the Major roared at a man thirteen minutes dead, and Doris's eight o'clocks came last, after nine.

TIME
Oct          Bill proposes to Doris; refused; "I'll have him reported." He writes to the DVLA.
20 Oct       Notice of marriage; wedding booked 21 Nov.  4-5 Nov: Margaret sees the notice; writes to the
             OPG; referral to the council.  Sun 9 Nov: Pask finds Edie's tin.  10 Nov: council writes to Pask.
12 Nov a.m.  Post: OPG reply to Rm 12 (Margaret signs), DVLA reply to Rm 22, Linda's airmail to Rm 15.
19:30        Doris hoisted to bed, aids out.  19:55 round begins.  19:58 Margaret at the hatch; up to the
             Sun Lounge, the letter in her handbag.
20:17-20:23  Lounge: the Major 20:18, Pask 20:20, Edie 20:21. Crib. 20:23 Kemi east; Pask's milk in a pan.
20:25, 20:27 Rooms 4 and 5. 20:28 Kemi radios Lorraine; Pask: "Goodnight, landlubbers"; west with his cocoa.
20:29-20:31  Pask up the back stairs whistling (presses the foot light). Margaret opens the stair door,
             presses the top light, steps out: "Gerald, a word." Mug on the sill; glasses on; he reads.
20:32-20:33  "The Public Guardian!"; laugh; "She has capacity..."; lapels; glasses chip on the radiator;
             "Take your hands off—"; shove; he falls backwards, letter in hand, glasses on; button torn.
             Doris hears the boom, the laugh, the shout, the crash.
20:34        Oxycodone to Mr Fenn; register signed by Kemi and Lorraine.
20:34-20:39  Margaret goes down: eyes closed, glasses into his pocket, letter back into her handbag; back
             to her chair.  20:34-20:46 Doris cries.
20:35-20:42  Rooms 7-11; Bill and Edie join the trolley; Lorraine sees it into the lift.  20:44 Room 24.
about 20:46  Bill holds the stair door from the corridor, sees the mug, roars; Edie: "You'll wake the dead."
             Margaret does not look up. Kemi in Room 23 hears a bellow, no words.
20:48        Bill rings for his shoes (answered 20:50): "Forgive the racket, nurse."
21:01-21:05  Kemi with Mr Ince. Edie on the landing from about 21:02: one cigarette, the mug full and cold.
21:06        Edie's drops; smoke and mint.  21:09 Room 14: N, "escalated to:" blank.
21:10        Margaret: "He takes himself off, dear. He's always wandering."  21:11 Lorraine: "Leave it for
             the night check."  21:12 Margaret in to Doris; aids in; "a paddy... And Bill bellowing. Men."
21:16        Doris, last: eyes red; "Are you all right, Mrs Penrose?" "She's tired, nurse."  21:20 end.
21:45        Handover: nothing of Room 14.  22:05 Bev's check.  22:20 Bev finds him.  22:40 tells Doris.
22:50        Police; Shona round the rooms.  about 23:40 Bill asks for the sergeant.  23:45 confession.
Thu 07:00    Kemi's agency rings her.  09:00 the detective.

THE CHAIN OF PROOF
1. The papers leave the confession standing: a roar "at eight", an alibi "at eight", a chart with one "20:00"
   column, the register at 20:34 (and Lorraine with Kemi to the lift), a full cold mug, a torn button and a
   chip of lens in the landing corner, lipsticked ends behind the curtain, a power of attorney and a council
   concern, and two signed-for official letters (Rooms 12 and 22) in the post book. Bev's statement says the
   handover had nothing about Room 14.
2. Kemi (Bev's statement) opens: no handover, no search, the N at 21:09 with "escalated to:" blank; "Ask me
   any room". From the handheld: Mrs Ainsley first at 19:58, Rooms 4 and 5 at 20:25 and 20:27, the register at
   20:34, Room 24 at 20:44, Room 23 at 20:46 for the bellow, the Major's bell at 20:48, Mrs Penrose last at
   21:16 with her tears, "He's always wandering" said by Mrs Ainsley in the Sun Lounge. Conan: "In what order
   did the trolley reach them?"
3. Edie (the tin with Kemi's word of smoke, which Kemi gives at any stage asked straight) opens: the
   cigarettes, out on the landing after Bill's bellow, the mug brim full and cold; asked, he left long before
   the trolley, a hand or two of crib before it came, and never lets his cocoa sit.
4. Doris (Edie's opened account with Kemi's opened tears) opens: "The Public Guardian!", his laugh, "Take your
   hands off—", the crash, the long quiet, then Bill. "It wasn't Bill." He died as he reached the top,
   before the trolley came up.
5. The Major (Doris's account of the order) turns: "Then I was shouting at a dead man"; the proposal; the
   DVLA letter was Room 22's.
6. Margaret's secret (Doris's words with the post book's Room 12): the OPG's reply, in her handbag all evening;
   he was reading it, glasses on, when he went over. Her retreats: Doris last after nine (2), Doris's account
   (3), the eyes and glasses with everyone placed and "always wandering" (4: "I found him at the foot, gone"),
   the letter (5: "He was alive when I left him"), all of it (6: "I did not push him").
Cleared: Doris (hoisted by two); the Major and Edie (at the card table until the trolley, each for the other;
the Major lift only); Kemi (Rooms 4 and 5, then Lorraine to the lift; Room 23 at the roar); staff and
outsiders (Exhibits 5 and 7). Why: he held Doris's power of attorney, lived on her money, would inherit by
marrying her, and laughed at the Public Guardian's letter.
*/
