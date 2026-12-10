import { Scenario } from '../types';

export const CASE_020: Scenario = {
  id: 'case_020',
  title: 'The Last Bar',
  era: 'The Lyceum, Hollinbridge, Lancashire, Saturday 17 March 1934',
  difficulty: 'Hard',
  introText: `You are the county detective, an inspector, called to the Lyceum, a variety theatre in Hollinbridge, a Lancashire cotton town. It is 11:40 on Saturday night, 17 March 1934, the last night of "Professor Vane's Temple of Enchantment".

At the close of the Levitation, the second house's floating-lady act, Professor Silas Vane knelt behind the lady as he did every night, did not rise at the final chord, and fell forward across her shoulder. Eight hundred people were watching. The tabs, the front curtains, came in. Dr. Lund came up from the stalls and found a stab wound in his back; he died on the stage at about ten to ten. No weapon was found on the stage. Mr. Pryce, his partner, was below in the company's trap room, with the fireman at its door.

Five are held: Gideon Pryce, the partner; Joe Marsh, the stage hand; Nell Haddon, the floating lady; Agnes Vane, the wife; and Leon Dacre, the illusionist second on the bill. The company asked that nobody go behind the backcloth until you came. Nobody has. The sergeant's papers are in the case file.`,
  commonKnowledge:
    "At the close of the Levitation, at about 9:45 on Saturday 17 March 1934, Professor Silas Vane did not rise at the final chord and fell forward across the lady's shoulder; after the tabs came in at 9:45:42, Miss Haddon, Mr. Dacre, Mr. Marsh and Mrs. Vane went to him, Dr. Lund found a stab wound in his back, and he died on the stage at about 9:50. No weapon was found on the stage; Mr. Pryce was below in the company's trap room with the fireman at its door, and at the company's request nobody has been behind the backcloth until the county detective, an inspector, arrived at 11:40.",
  summary:
    'Lancashire, 1934: a stage magician is stabbed in the back during his own floating-lady act, in front of eight hundred people who took it for the show.',
  tags: ['#VarietyTheatre', '#Lancashire1934', '#StageMagic'],
  timekeeping:
    "The descent of the Levitation is the last strain of the waltz, 32 bars at about two seconds a bar: bar 1 at about 9:44:30 PM, bar 28 at about 9:45:24, bar 30 at about 9:45:28, the last bar (32) at about 9:45:33, and the final chord from about 9:45:34 to 9:45:40. The tabs came in at 9:45:42. 'The first house' ran 6:20 to 8:20 PM and 'the second house' 8:40 to 10:10 PM.",
  crimeScene: {
    victimName: 'Professor Silas Vane',
    causeOfDeath: 'One stab wound in the back, from a narrow blade',
    location: 'The stage of the Lyceum, Hollinbridge, Lancashire, during the Levitation',
    timeOfDeath: 'He did not rise at the final chord of the Levitation, just before the tabs came in at 9:45:42, and died on the stage at about 9:50.',
    clues: [
      `Dr. Lund's note.\nOne stab wound from a narrow blade about an inch wide. It enters the back low on the right, below the last rib, and rises through the liver to the great vein behind it, about four inches deep. Much bleeding within, little without.\n"Such a wound would drop a man within a minute or so and kill him within a few. He could not have stood making passes and knelt with it."\nThe cut in the tail coat lines up with it.`,
      `The sergeant's notes.\nHe lay on the stage in front of the couch when the company reached him.\nThe clothes of those who went to the body were looked at in the green room at 10:15, one at a time:\nMiss Haddon, blood on her right sleeve and hem;\nMr. Dacre, on both hands and shirt front;\nMrs. Vane, on her gloves;\nMr. Rudd, who knelt by the doctor, on his knees;\nMr. Marsh, black grease on hands and cuffs.\nThe doctor's handkerchief came away pink from all but Marsh's; from his it came away black with winch grease, and the doctor will not say what is or is not under it.\nThe prompt door was kept shut at the company's request.`,
      `The backcloth, from behind.\nThe lap at the edge of the OP pillar, with a brown smear on its inner edge from 2 ft 5 in to 2 ft 9 in. Above the smear, a fainter brown drag up the same edge to about 4 ft.\nIn the base of the same pillar, 20 in towards the prompt side, a small round hole at couch height; the cloth round it is clean.\nIn the cloth's bottom pocket, a foot from the lap towards the prompt side, a basket dagger with a 12 in blade, nearly clean.\nThe cloth hangs 8 ft in front of the back wall; the slot behind it is 30 ft by 8 ft and dark. The lap is a 4 in overlap at the edge of the OP pillar, behind the head of the couch, from 1 ft to 7 ft up.`,
      `The winch.\nIts handle faces the back wall, 8 ft from the cloth. A rope runs to a carriage on an upright frame behind the lap, with the counterweight box. The carriage stands at the head of the frame, with the bar drawn back off the lap; the bar is smudged brown along the shank.\nThe pawl is down on the ratchet; a length of sash cord hangs slipped from the lever.\nA small hooded lamp hangs over the winch; its flex runs along the back wall to a junction box on the prompt masking flat.\nThe door in that flat has its bolt on the inside. The OP flat is screwed down.`,
      `The couch. Under the valance, a padded board with a steel socket, the pin beside it. The Professor's painted mark behind the scroll head, 14 in from the cloth.`,
      `The clicking.\nHargreaves's note of 7:25:\n"Stage Manager. Please tell Prof. Vane's people the machine in the Levitation is heard all over the circle. It must be stopped for the second house. H.H."\nRudd kept the note on his desk after showing it to the company's man, and gave it to the sergeant.\nHargreaves, the manager: a circle patron complained of a "clicking machine" in the silent rise at the first house; Saturday's circle is full and quiet, weeknights it is not.\nEthel Brierley, circle usherette: clicking in the rise at the first house; none at the second.`,
      `Cyril Fennick's statement.\nHis hands fell at bar 28, not bar 30 where they fall every night. He never rose for the final chord.\n"She came to rest on the last bar, soft; no check, no bump. I can't see under her from the pit; I see her stop."\n"I follow her down with the stick and hold the last bar till she's settled. I give no cue to the back."`,
      `From the house.\nMr. Ainsworth, A7: "He gave a sort of groan. We thought it was the strain of holding her; it's meant to take it out of him."\nMrs. Lomax, D4: "His face went the colour of putty and he took hold of her arm, her lying there with her hands folded on her breast, and she was still coming down, slow as you like." The veiled lady in A1 took the hoop and ran for the side steps when he fell.\nMr. Holt, circle: "The temple wall behind him stirred, like a draught. In the rise you could have heard a pin drop."`,
      `Statements from below and the wings.\nTom Coates, fireman, and Wilf Dobson, house carpenter, by the trap-room door all the second half: Pryce came down at about 9:36 and looked over the finale's flash charge with Coates; he went in at 9:38; nobody else went in or out. Near the end of the waltz they heard one of the company's traps shut overhead, as most nights. They cannot say which: the company's traps knock about under there all evening. After that one they heard none. Pryce came out of the trap room once, after the act, and rinsed his hands at the tap: "Trap grease." When Rudd called down for the fireman, Coates went up the stairs and Pryce after him.\nAlbert Rudd, stage manager, at the prompt desk throughout, beside the cellar stairs: "I gave their man Marsh the manager's note at 7:35. He read it and gave it me back: 'It'll be seen to.'" Pryce went down at 9:36. Joe went in at 9:37 with his hand lamp. The door stayed shut until Joe came out of it just after the tabs, while the house was still clapping, and nobody else used it until the police. He brought the tabs in at 9:45:42, and, once the company were round the Professor and he saw the blood, shouted down the stairs: "Coates! Up here! The Professor's down!" Pryce came up after Coates: "Keep back, Mr. Pryce, the doctor's with him." From 9:50 he held the company in the wing.\nBilly Ashworth, OP hand: "Mr. Dacre stands by me for the Levitation every night, watching like a cat." Tonight, until the tabs.`,
      `Papers.\nThe stage-door book: "Mr. Kershaw for Prof. Vane 4.0, out 4.15"; "Mr. Pryce out 7.30, in 8.35"; no other caller.\nKershaw's card, found by the sergeant in Vane's stage waistcoat: "S. Kershaw. Moss & Abel. Bills of Sale. Deansgate, Manchester." On the back, in Vane's hand: "Burnley. Mon. Supt."\nThe box-office plan of the stalls, with A1 marked "Co."`,
    ],
    backgroundStory:
      "The Lyceum, Hollinbridge, a Lancashire cotton town, Saturday 17 March 1934, the second house: \"Professor Vane's Temple of Enchantment\", a touring illusion company, on the last night of a week's booking. The house: 800 seats, 480 in the stalls and 320 in one circle; no gallery and no boxes; the circle front is 18 ft above the stage. The bill: twice nightly, first house 6:20 to 8:20, second house 8:40 to 10:10. Leon Dacre's act is second on the bill. The Hindu basket, with its twelve daggers, comes earlier in the company's programme; after it the two Temple Maidens lay the daggers on the props table in the prompt wing, which the whole company passes. The Levitation is second to last; the finale, The Vanishing Bride, goes down a trap downstage centre. The music: the Lyceum's pit band, led by the company's musical director, Cyril Fennick. The rise is done in silence: the drum roll stops. The descent is the last strain of the waltz, 32 bars at about two seconds a bar; Fennick follows the lady down with his stick and holds the last bar until she has settled; then the final chord. Stage directions are the actor's, facing the house: the prompt side, where the Lyceum's stage manager has his desk, is stage left; OP, the opposite side, is stage right. The set, as the house sees it: a painted backcloth, an Egyptian temple with three pillars, across the back of the stage; in front of it, centre, a couch parallel to the cloth, its upstage edge 2 ft from it, its head to OP; the couch top is at 2 ft, the head has a carved scroll 3 ft 6 in high, and the valance reaches the stage. The Levitation, as the house sees it: the lady lies on the couch, entranced; she rises in silence; the Professor passes a hoop over her, steps down to the front row and hands it to a lady from the audience to examine, who hands it back; she comes down on the last strain of the waltz; in the last bars the Professor steps upstage of her head and kneels behind her; his hands fall, \"spent\"; at the final chord he rises and wakes her. Behind the backcloth is the company's apparatus: nobody outside the company is allowed to see it, and the company does not speak of it. Behind the cloth is a dark space across the stage; the door into it is in the prompt-side masking flat, 6 ft from the prompt desk. Nothing flies during the act. Below: the cellar stairs come up into the prompt wing beside the stage manager's desk; from the stairs to the prompt wing is about 30 seconds. Under the stage is the company's trap room, a canvas enclosure with one canvas door, which holds the Bride trap; house men do not go inside it, by Mr. Pryce's rule. Beside its door are the fire buckets with their tap and the flash-powder chest for the finale, where the licence keeps the fireman while the stage works; the house carpenter sits beside him at the house's stage-lift winch; from the trap-room door to the tap is a few steps. Nothing said on the stage can be heard in the cellar under the band and the house. From the front of the stalls through the pass door and onto the stage is about 30 seconds. The stage door has a keeper and a book. The people: Professor Silas Vane, 61, the dead man, thirty years on the halls, the Levitation his show; Gideon Pryce, 55, his partner for eighteen years and the builder of every illusion, who has never been on a stage and who during the Levitation, the company understands, is below in the trap room setting the Bride; Joe Marsh, 34, the company's stage hand for six years; Nell Haddon, 27, billed as \"Mademoiselle Céleste\", the floating lady and the girl in the Hindu basket; Agnes Vane, 52, the Professor's wife and the company's business manager; Leon Dacre, 41, illusionist, second on the bill, a member of the Magic Circle. Others, not suspects: Cyril Fennick, the company's musical director; Albert Rudd, the Lyceum's stage manager this week; Tom Coates, the fireman; Wilf Dobson, the house carpenter; Billy Ashworth, the OP hand; Harold Hargreaves, the manager; Ethel Brierley, the circle usherette; the stage-door keeper; the two Temple Maidens and their dresser; Dr. Lund, a doctor who was in the stalls; Sergeant Platt; Mr. Kershaw, the caller in the stage-door book. Known backstage: on Thursday the Professor gave Joe Marsh a week's notice in front of the company, ending tonight, and Joe said: \"You'll want me before I want you.\" Nell Haddon has been the Professor's mistress for two years: \"Everybody knows.\" The night, as all of them know it: at about 9:40 the Levitation began. At the final chord the Professor, kneeling behind the lady as the house had seen him do all week, did not rise; he fell forward across her shoulder. At 9:45:42 the stage manager brought in the tabs, the front curtains, and the house clapped. When the company reached him he was lying on the stage in front of the couch. Miss Haddon, Mr. Dacre, Mr. Marsh and Mrs. Vane went to him; Mr. Dacre turned him over and called for a doctor; Billy Ashworth ran through the pass door for one. Mr. Rudd shouted down the cellar stairs: \"Coates! Up here! The Professor's down!\" Mr. Pryce came up after the fireman, and in the wing Mr. Rudd said: \"Keep back, Mr. Pryce, the doctor's with him.\" Dr. Lund came up from the stalls at about 9:47 and found a stab wound in his back, Mr. Rudd kneeling beside him holding a hand lamp. The Professor died at about 9:50. From then Mr. Rudd held the company in the wing, and the manager dismissed the house, keeping stalls rows A to E, and anyone who had seen something, in the foyer for the police. Sergeant Platt and a constable came at 10:05. At 10:15 the clothes of those who had gone to the body were looked at in the green room, one at a time; Mr. Pryce had not gone to the body, and waited in the manager's office with the constable. At 10:30 the sergeant went to the prompt door; Mr. Pryce and Mrs. Vane asked him not to go behind (\"the Professor's apparatus, worth thousands, and nothing to do with it; he fell in front of eight hundred people\"), and he set a constable on the door and left the back to the county detective. The sergeant's summary, which all five have been told: at the close of the Levitation the Professor, kneeling over the lady as the house had seen him do all week, did not rise at the end of the music, and fell forward. The tabs came in. Miss Haddon, Mr. Dacre, Mr. Marsh and Mrs. Vane went to him; Mr. Dacre turned him over and called for a doctor. Dr. Lund found a stab wound in his back. No weapon was found on the stage. Mr. Pryce was below the stage in the company's trap room, with the fireman at its door. The company asks that the apparatus behind the cloth be left to the county officer. The state of things at 11:40, when the detective, an inspector, arrives from the county: a constable on the prompt door, which nobody has opened since the police came; nobody has searched behind the cloth; Dr. Lund is in the building at the sergeant's request; stalls rows A to E and those who saw something are kept in the foyer; the company is in the wing. The Professor's body is no longer on the stage; a chalk outline in front of the couch marks where he lay. None of the five suspects has been told of anything found behind the cloth, or of when the blow was struck. The stage-door book's \"no other caller\" means that no stranger came in after 4:15. WHAT YOU HOLD BESIDES. The facts below come from the house men, the doctor and the sergeant. NONE OF THEM IS PRINTED ON ANY EXHIBIT IN THE CASE FILE: never tell the detective that any of them is in an exhibit or in the case file; say whose word it is. Give each only when the detective asks the question beside it, in these words, and, where a condition is given, only once that condition is met; until then give the 'before that' answer and nothing more. (1) Asked about the traps, or the floor behind the cloth: Wilf Dobson, the house carpenter: \"The company had the upstage trap by the OP pillar unbolted on Monday. Their business.\" Asked which trap Coates and Dobson heard shut near the end of the waltz, or when: Dobson: \"Couldn't tell you which, from the door. Their traps knock about under there all evening. One went near the end, same as most nights. Ask the company.\" Coates says the same. Neither can put it to a bar, or say whether it was before or after the chord; pressed: \"Ask the company.\" (2) The trap by the OP pillar and what is under it. Only once one of these stands in the notes: Miss Haddon has told the detective \"Mr. Pryce lands me\"; or Mr. Pryce has admitted that he stands on steps under that trap; or you have already given where the lamp's lead goes (fact 4). Then, asked about that trap or what is under it: \"It lifts from below. Under it, fixed wooden steps with a hand-rail go down into the company's trap room. A man on those steps has his head and shoulders above the stage, and his eye comes level with that hole in the pillar. There's a brass push on the head of the steps, at the right hand, and an iron ring on the underside of the trap to pull it shut. Both have a brown smear on them. Dr. Lund wet his handkerchief and tried each: pink, both.\" (The doctor made the test at the detective's request, after 11:40.) Before that, asked about that trap: \"It lifts from below, into the company's trap room. House men don't go in there, and nobody has been down to look yet.\" (3) Mr. Pryce's clothes or hands. On the same condition as fact 2; then, asked: \"Mr. Pryce's dustcoat is brown drill. There's a darker mark on the right cuff, on the inside. Dr. Lund's wet handkerchief came away pink from it. No cut or graze on either of his hands.\" (The doctor made the test at the detective's request, after 11:40.) Before that: \"He didn't go to the body. His clothes haven't been looked at.\" (4) Who puts out the lamp, or where the lamp's lead goes beyond the junction box. Only once Joe Marsh's secret is out (he has told the detective that he tied the winch's pawl lever up) AND the detective has asked who puts out the lamp; what Joe said about the lamp before his secret came out does not count. Then: \"The lead goes on from the junction box down through the floor, along the joists, into the company's trap room.\" Before that, asked where the lead goes: \"It runs to the box on the prompt flat. Past that it's under the boards.\" (5) Asked about the dagger, the Hindu basket or the props table: \"The basket held twelve daggers, real steel, sharp in the point. After the basket the two Temple Maidens lay them on the props table, which the whole company passes. Nobody counts them. Eleven are on the table now.\" (6) Asked about Kershaw, his card, or the 4:00 caller in the stage-door book: \"A bills-of-sale man from Manchester. He called on the Professor at four and left at a quarter past. That's all we have of him.\" You have no statement from Kershaw and no word on the law of a bill of sale. (7) Asked about marks on the rope, or whether a lifter could land her by a mark: hemp line stretches with the damp, so a lifter cannot trust a mark on his rope. (8) Asked about boxes, a gallery, or where else the stage can be seen from: there are no boxes and no gallery. (9) Asked who works the lamp, whether the prompt desk has a switch for it, or what Mr. Rudd says of the lamp: Mr. Rudd: \"No switch at my desk for their lamp. Their man asked me for nothing on Monday.\" And nobody but Mr. Rudd was in the prompt corner during the act. (10) Asked when Mr. Pryce came out of the trap room or washed: Coates saw Mr. Pryce rinsing his hands at the tap \"about the end of the act\". He did not time it. Give no clock time for it, and say nothing of when Mr. Rudd shouted down beside it; asked when Mr. Rudd shouted down, you have nothing beyond exhibit 9.",
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case20/Crimescene.png',
  killerId: 's_001',
  // The cold open, read by the narrator. Public facts only: nothing of what is behind the cloth,
  // of the bars, or of where anyone stood, and nothing that points at or away from anyone.
  opening: [
    {
      image: 'open/01-lyceum.png',
      caption: 'The Lyceum, Hollinbridge. March 1934.',
      say: "Hollinbridge, Lancashire, Saturday night, March 1934. At the Lyceum: Professor Vane's Temple of Enchantment, on its last night.",
    },
    {
      image: 'open/02-levitation.png',
      caption: 'The Levitation.',
      say: 'The Levitation. A lady lies entranced on a couch, rises in silence, and comes down on the last strain of a waltz, the Professor kneeling behind her head.',
    },
    {
      image: 'open/03-chord.png',
      caption: 'He did not rise.',
      say: 'At the final chord the Professor did not rise. He fell forward across her shoulder, in front of eight hundred people.',
    },
    {
      image: 'open/04-tabs.png',
      caption: 'The tabs came in.',
      say: 'The tabs, the front curtains, came in. A doctor came up from the stalls and found a stab wound in his back. Silas Vane died at about ten to ten.',
    },
    {
      image: 'lineup',
      caption: 'Five held in the wing.',
      say: 'Five are held in the wing. His partner, who built every illusion. The stage hand. The floating lady. His wife. And the illusionist second on the bill.',
    },
    {
      image: 'open/06-cloth.png',
      caption: 'Nobody has been behind the cloth.',
      say: "By the company's wish, nobody has gone behind the backcloth.",
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'It is twenty to twelve, detective. The house is empty. They are waiting for you.',
    },
  ],
  // Two places to walk. The stage, found at working light: the couch, the chalk outline where he lay,
  // and the prompt corner, where the sergeant left his papers on Rudd's desk. The slot behind the
  // backcloth: the lap, the hole, the dagger, the winch, the frame and the door. The trap room is not a
  // scene. Exhibits 0, 6, 7 and 8 (the doctor's note and the statements) have no hotspot. Yaw and pitch
  // are measured on the finished panoramas.
  scenes: [
    {
      name: 'The stage',
      place: 'the stage of the Lyceum, behind the closed tabs',
      still: 'Crimescene.png',
      panorama: 'scene/panorama.png',
      hspan: 360,
      vspan: 180,
      start: { yaw: -42, pitch: -22 },
      greeting: "The stage of the Lyceum, boss, behind the tabs, the front curtains. The sergeant's papers are on the prompt desk. Look round, or ask me.",
      hotspots: [
        {
          clue: 4,
          yaw: -58,
          pitch: -22,
          label: 'The couch',
          line: "Under the couch's valance, boss: a padded board with a steel socket, the pin beside it. His painted mark behind the scroll, 14 inches from the cloth.",
          photo: 'scene/clue-5.png',
        },
        {
          clue: 1,
          yaw: -20,
          pitch: -52,
          label: 'Where he lay',
          line: "The chalk, boss: he lay here, in front of the couch, when the company reached him. The sergeant's notes are in the case file.",
          photo: 'scene/clue-2.png',
        },
        {
          clue: 5,
          yaw: 92,
          pitch: 9,
          label: "The manager's note",
          line: "The manager's note about the clicking, boss, on Mr. Rudd's prompt desk, with two statements. It's in the case file.",
          photo: 'scene/clue-6.png',
          unread: true,
        },
        {
          clue: 9,
          yaw: 107,
          pitch: 3,
          label: 'Papers on the desk',
          line: "The stage-door book, a card from the Professor's stage waistcoat and the box-office plan, boss. They're in the case file.",
          photo: 'scene/clue-10.png',
          unread: true,
        },
      ],
      extras: [
        { name: 'The chalk outline', detail: "A chalk outline on the boards in front of the couch, nearer its head. The Professor's body is not on the stage now. Nothing on the boards there that helps: no blood on them." },
        { name: 'The backcloth, from the front', detail: 'The painted Egyptian temple, three pillars, hanging straight across the back of the stage, its foot resting on the boards 2 ft behind the couch; the OP pillar stands behind the couch\'s head. From this side it is paint and canvas, and nothing on it that helps. Behind it is the company\'s apparatus, in the dark space behind the cloth.' },
        { name: 'The tabs', detail: 'The front curtains, crimson plush, in since the end of the act. Beyond them the empty house. Nothing about them that helps.' },
        { name: 'The prompt corner', detail: "Stage left: Mr. Rudd's tall prompt desk under its hooded lamp, with its bank of switches, and the head of the cellar stairs beside it. The sergeant's papers are on the desk. The door into the space behind the cloth is in the prompt masking flat, 6 ft from the desk; a constable stands on it. Which switch works what is Mr. Rudd's business, boss: never say whether any of them works the company's lamp." },
        { name: 'The props table', detail: "In the prompt wing, with the Hindu basket on the floor beside it. Among the jugs and bowls on its white cloth lie the basket's daggers, eleven of them, real steel, sharp in the point. Nothing more about it that helps." },
        { name: 'The OP wing', detail: 'Stage right: tall black masking flats run from the cloth line about 16 ft downstage; at their downstage end, the dim OP wing, empty now. Nothing there that helps.' },
        { name: 'The Bride trap', detail: 'A square trap downstage centre, shut, where the Vanishing Bride goes down at the finale. Nothing about it that helps.' },
        { name: 'The stage floor', detail: 'Wide, worn, dark-stained boards, scuffed and a little dusty. Apart from the chalk, nothing on them that helps.' },
        { name: 'Overhead', detail: 'Black borders, the dark battens and the grid. Nothing hangs low and nothing flew during the act.' },
      ],
    },
    {
      name: 'Behind the backcloth',
      place: 'the dark slot behind the backcloth of the Lyceum',
      still: 'Crimescene2.png',
      panorama: 'scene2/panorama.png',
      hspan: 360,
      vspan: 180,
      start: { yaw: 60, pitch: -14 },
      greeting: "Behind the backcloth, boss. Nobody has been in here since the act. It's dark: mind the rope.",
      hotspots: [
        {
          clue: 2,
          yaw: 80,
          pitch: -26,
          label: 'The lap and the hole',
          line: "The lap, boss, the overlap at the pillar's edge: a brown smear, 2 ft 5 to 2 ft 9, a fainter drag to 4 ft. Twenty inches along, a small hole, clean round it. A dagger in the pocket.",
          photo: 'scene2/clue-3.png',
        },
        {
          clue: 3,
          yaw: -82,
          pitch: -8,
          label: 'The winch',
          line: "The winch, boss, its handle to the back wall, 8 ft from the cloth. Pawl down; sash cord hanging slipped from the lever. Across at the frame, the bar is drawn back, smudged brown along the shank.",
          photo: 'scene2/clue-4.png',
        },
      ],
      extras: [
        { name: 'The frame and the carriage', detail: "An upright frame a foot behind the lap, with a pulley at its head and the counterweight box in it; the carriage stands at the head of the frame, and the bar is drawn back off the lap. It's all in the winch's entry in the case file, boss." },
        { name: 'The lamp and its flex', detail: 'A small hooded lamp over the winch, unlit. Its flex runs along the back wall to a junction box on the prompt masking flat. Past the box it\'s under the boards. Never say where it goes from there.' },
        { name: 'The door', detail: 'The door in the prompt masking flat, shut, with its bolt on the inside. A constable has stood on the other side of it since 10:30.' },
        { name: 'The OP flat', detail: 'The flat that closes this end of the slot. It is screwed down to the stage. Nothing more about it that helps.' },
        { name: 'The back wall', detail: 'Old brick painted a dirty cream, 8 ft behind the cloth, with old pipes on it; the winch is fixed to it. Nothing else on it that helps.' },
        { name: 'The back of the cloth', detail: "Raw, patched canvas, the back of the painted temple, with its bottom pocket along the foot resting on the stage. Apart from what is in its entry, nothing on it that helps." },
        { name: 'The floor behind the cloth', detail: "Plain, worn stage boards, dusty and dark. What is under the boards, and whether any of them lifts, nothing here shows us, boss: that is for the house carpenter and the company. Never say whether there is or is not a trap in this floor." },
        { name: 'Below the stage', detail: "The company's trap room is down there, under the stage. It is not part of this walk, and nobody has been down to look. Never say what is in it." },
        { name: 'The light', detail: "No light back here but what we carry, boss. It's dark from end to end, and up into the grid." },
      ],
    },
  ],
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    panels: [
      {
        image: 'finale/w3h8k-1.png',
        caption: 'Six hundred pounds, as sole owner.',
        say: 'In January Gideon Pryce pledged the partnership\'s apparatus for six hundred pounds, as sole owner. At twenty past four Vane told him: Burnley, Monday, the Superintendent.',
      },
      {
        image: 'finale/w3h8k-2.png',
        caption: 'An eye at a hole in the pillar.',
        say: "Every night Pryce stood in a trap door behind the backcloth, his eye at a hole in the painted pillar. When the lady touched, he put out the lifter's lamp.",
      },
      {
        image: 'finale/w3h8k-3.png',
        caption: 'Bar twenty-eight.',
        say: 'At bar twenty-eight Vane knelt, his back to the cloth. Pryce reached through the overlap in the cloth and struck. The house took his groan for the strain.',
      },
      {
        image: 'finale/w3h8k-4.png',
        caption: 'The last bar.',
        say: "On the last bar she touched, soft. With a wet hand he put out the lamp and pulled his trap shut. Nell felt it through the couch; Joe heard it behind him. Then he rinsed his hands.",
      },
      {
        image: 'finale/w3h8k-5.png',
        caption: 'Only the man at the hole.',
        say: 'The lifter could not see her and never let go. Only the man at the hole could land her, his hand already bloody. Only Gideon Pryce.',
      },
    ],
  },
  // The partner's one question, the owner's decision of 9 December 2026: once Joe has said he
  // cannot see her. Conan is given nothing else of the solution.
  partnerQuestion: {
    when: "Joe Marsh has actually told the detective that he cannot see the lady from his winch (\"I can't see her. Never have.\", or the same in other words); his refusal to talk about the back, his first account, or the detective's own guess does not count",
    ask: 'Then who saw her touch the couch?',
  },
  globalTimeline: [
    // ---- What everyone knows ----
    {
      time: 'Before tonight',
      description:
        "The Lyceum, Hollinbridge: 800 seats, 480 in the stalls and 320 in one circle; no gallery, no boxes. Twice nightly, first house 6:20 to 8:20, second house 8:40 to 10:10. Leon Dacre's act is second on the bill. The Hindu basket, with its twelve daggers, comes earlier; after it the two Temple Maidens lay the daggers on the props table in the prompt wing, which the whole company passes. The Levitation is second to last; the finale, The Vanishing Bride, goes down a trap downstage centre. The Lyceum's pit band is led by the company's Cyril Fennick. The rise is done in silence; the descent is the last strain of the waltz, 32 bars at about two seconds a bar; Fennick follows the lady down with his stick and holds the last bar until she has settled, then the final chord. The prompt side, where the Lyceum's stage manager has his desk, is stage left; OP is stage right. The backcloth is a painted Egyptian temple with three pillars; the couch stands centre in front of it, parallel, its upstage edge 2 ft from it, its head to OP; the couch top is at 2 ft, the scroll at its head 3 ft 6 in high, the valance to the stage. As the house sees the Levitation: the lady lies entranced, rises in silence; the Professor passes a hoop over her, steps down to the front row and hands it to a lady from the audience to examine, who hands it back; she comes down on the waltz; in the last bars the Professor steps upstage of her head and kneels behind her; his hands fall, spent; at the final chord he rises and wakes her. Behind the backcloth is the company's apparatus, which nobody outside the company may see and the company does not speak of; behind it is a dark space across the stage, its door in the prompt-side masking flat, 6 ft from the prompt desk. Nothing flies during the act. The cellar stairs come up into the prompt wing beside the stage manager's desk. Under the stage is the company's trap room, a canvas enclosure with one canvas door, holding the Bride trap; house men do not go inside, by Mr. Pryce's rule. Beside its door are the fire buckets with their tap and the flash-powder chest, where the fireman sits while the stage works, and the house carpenter beside him at the stage-lift winch. Nothing said on the stage can be heard in the cellar under the band and the house. From the front of the stalls through the pass door onto the stage is about 30 seconds. The stage door has a keeper and a book.",
      witnesses: ['all'],
    },
    {
      time: 'Before tonight',
      description:
        "The people: Professor Silas Vane, 61, thirty years on the halls; Gideon Pryce, 55, his partner for eighteen years and the builder of every illusion, who has never been on a stage and who during the Levitation, the company understands, is below in the trap room setting the Bride; Joe Marsh, 34, the company's stage hand for six years; Nell Haddon, 27, \"Mademoiselle Céleste\", the floating lady and the girl in the basket; Agnes Vane, 52, his wife and the company's business manager; Leon Dacre, 41, illusionist, second on the bill, Magic Circle. Others: Cyril Fennick; Albert Rudd, the Lyceum's stage manager this week; Tom Coates, fireman; Wilf Dobson, house carpenter; Billy Ashworth, OP hand; Harold Hargreaves, manager; Ethel Brierley, circle usherette; the stage-door keeper; the two Temple Maidens and their dresser. On Thursday the Professor gave Joe Marsh a week's notice in front of the company, ending tonight; Joe said: \"You'll want me before I want you.\" Nell Haddon has been the Professor's mistress for two years: everybody knows.",
      witnesses: ['all'],
    },
    {
      time: '9:40 to 9:50',
      description:
        "At about 9:40 the Levitation began. At the final chord the Professor, kneeling behind the lady, did not rise; he fell forward across her shoulder. At 9:45:42 Mr. Rudd brought in the tabs and the house clapped. When the company reached him he lay on the stage in front of the couch. Miss Haddon, Mr. Dacre, Mr. Marsh and Mrs. Vane went to him; Mr. Dacre turned him over and called for a doctor; Billy Ashworth ran through the pass door for one. Mr. Rudd shouted down the cellar stairs: \"Coates! Up here! The Professor's down!\" Mr. Pryce came up after the fireman; in the wing Mr. Rudd said: \"Keep back, Mr. Pryce, the doctor's with him.\" Dr. Lund came up from the stalls at about 9:47 and found a stab wound in his back, Mr. Rudd kneeling beside him with a hand lamp. The Professor died at about 9:50. Mr. Rudd held the company in the wing; the manager dismissed the house, keeping stalls rows A to E and anyone who had seen something.",
      witnesses: ['all'],
    },
    {
      time: '10:05 to 11:40',
      description:
        "Sergeant Platt and a constable came at 10:05. At 10:15 the clothes of those who had gone to the body were looked at in the green room, one at a time; Mr. Pryce, who had not gone to the body, waited in the manager's office with the constable. At 10:30 the sergeant went to the prompt door; Mr. Pryce and Mrs. Vane asked him not to go behind (\"the Professor's apparatus, worth thousands, and nothing to do with it; he fell in front of eight hundred people\"); he set a constable on the door and left the back to the county detective. The sergeant's summary, told to all five: at the close of the Levitation the Professor did not rise at the end of the music and fell forward; the tabs came in; Miss Haddon, Mr. Dacre, Mr. Marsh and Mrs. Vane went to him; Mr. Dacre turned him over and called for a doctor; Dr. Lund found a stab wound in his back; no weapon was found on the stage; Mr. Pryce was below the stage in the company's trap room, with the fireman at its door. The county detective, an inspector, arrived at 11:40; Dr. Lund is still in the building. None of the five has been told of anything found behind the cloth, or of when the blow was struck.",
      witnesses: ['all'],
    },
    // ---- The act, as each part of the company knows it ----
    {
      time: 'For years',
      description:
        "The whole of the Levitation, which only Pryce knows. She lies on a padded board in her drapery; a cranked steel bar comes from behind through the lap, a 4 in overlap at the edge of the OP pillar from 1 ft to 7 ft up, to a socket under the board, held by a pin. Behind the cloth the bar is fixed to a carriage on an upright frame; a rope runs over a pulley to a geared hand winch on the back wall, 8 ft from the cloth, its handle to the wall, so the lifter faces the wall and cannot see her. A counterweight box makes her a few pounds light; let go, she sinks to the couch in two seconds with a bump. Once she rests on the couch the load reverses and the handle goes light; from then until the pin she cannot move. When the pin is out and the board slides off, the bar knocks free and the bare carriage runs up under the lifter's hand, the bar's shank riding up through the lap. The winch's spring pawl clicks on the rise; lowering, the lifter holds the pawl lever up; let it go and she locks. His standing order: the pawl is never tied up. He made that pawl himself, and he knows a silent rise means it is held off its ratchet. A hooded lamp over the winch: lit, wind; out, stop. Its flex runs to a junction box on the prompt masking flat; the company, Joe, the Professor and Agnes believe it is wired each Monday to the house prompt desk and worked from the prompt corner by the house's man (years ago he told Vane: \"The corner gives it. The less our people know, the less they can sell.\"). In truth a lead runs from the box down through the floor, along the joists, into the company's trap room, to a brass push on the head of a fixed flight of steps: one press lights the lamp, the next puts it out. The steps stand under a stage trap 20 in square, 6 in upstage of the cloth, its centre 20 in prompt-side of the lap, which the house carpenter unbolts at each get-in at the company's request. On the steps his head and shoulders are above the stage and his eye is at a hole the size of a sixpence in the base of the pillar, 2 ft 6 in up, through which he sees the board meet the couch from her waist to her knees. He shuts the trap by an iron ring on its underside. He gives every cue from there. In the last bars the Professor kneels on his mark, centred on the lap, his back 8 in from the cloth at the waist, to hide the bar; from the steps the lap is 20 in to Pryce's right. He rigs the trap room alone at every get-in; the steps travel in his locked crate with the Bride gear, and Joe carries the crate to the canvas door and no further. Only Nell knows of the steps.",
      witnesses: ['s_001'],
    },
    {
      time: 'For six years',
      description:
        "Joe works the Levitation from behind the backcloth, at a geared hand winch on the back wall, 8 ft from the cloth, its handle to the wall: he faces the wall with the cloth behind him and cannot see her, and never has. His rope runs over a pulley to a carriage on an upright frame just behind the lap by the OP pillar, and a steel bar goes from it through the lap to her board. A box of weights makes her a few pounds light; let go while she hangs, she would sink onto the couch in two seconds with a bump. The instant she rests on the couch the handle goes light and pulls gently the other way: that is how he feels she is down, every night; from then till the pin she is going nowhere, but the drill is to keep his hands on. Just after the tabs the handle snatches as she rolls off the board; then a knock runs up the rope as the pin is out and the bar comes free, and he lets the bare carriage up easy to its stop. The pawl clicks over the ratchet on the rise; coming down he holds the lever up and turns back; let it go and she locks; every night at the lamp-out he lets the lever go. Mr. Pryce's standing order: never tie the pawl up. A hooded lamp over the winch: lit, wind; out, stop; on at the first bar of the last strain, out on the last bar. He has always been told, and believes, that Mr. Pryce wires it each Monday to the junction box on the prompt masking flat for the house prompt desk, and that the house's man works it from the prompt corner. He has never been inside Mr. Pryce's trap room; he carries the locked crate of Bride gear to the canvas door and no further. He has seen the small hole in the base of the OP pillar on his rounds and never thought about it; the floor behind the cloth is trap boards, and he has never seen one up. He knows, as the company does, that in the last bars the Professor kneels behind her head to cover the bar. He knows the waltz by ear; he does not count bars.",
      witnesses: ['s_002'],
    },
    {
      time: 'For two years',
      description:
        "Nell lies on a padded board in her drapery, head to OP, hands folded on her breast; a steel bar comes through the lap behind her head to a socket under the board, held by a pin. At the tabs she pulls the pin and pushes the board under the valance: the drill. Her eyes are shut the whole act, by drill. On the rise, every night, from the moment the board leaves the couch she feels the pawl click through the board, up the bar, like a clock. A check is the jolt when a lifter stops and starts; new lifters do it, Joe never has. Joe winds her and cannot see her. Mr. Pryce lands her: he stands on steps in a stage trap behind the cloth by the pillar, and looks through a hole in the base of the pillar behind her shoulders, down along her to her waist; she is drilled to lie square to it. On the last bar, every night, the instant she touches, she feels the bump of his trap shutting, through the couch, behind her shoulders. She has heard the company's word that Joe winds on a lamp worked from the prompt corner, and supposes Mr. Pryce has some way of giving Joe the stop; she has never asked, and knows nothing of a push or a lead, or of what is under his trap.",
      witnesses: ['s_003'],
    },
    {
      time: 'At her first rehearsal',
      description: "Mr. Pryce told Nell, of the way he lands her from the hole: \"If anyone asks who lands you, it's Joe.\" She swore to it.",
      witnesses: ['s_001', 's_003'],
    },
    {
      time: 'Every night',
      description:
        "Agnes sits in stalls A1, in hat, veil and dust coat, as \"a lady from the audience\": the Professor steps down the run-down by the pass door to the rail in front of A1 with the hoop; she takes it, examines it, and hands it back on the beat. She watches the last bars to see that the bar never shows: he kneels to cover the bar, which shows in the last four bars and nowhere else. She knows Joe winds the lady (she pays him for it) and believes the lamp is worked from the prompt corner by the house's man. She has never been behind the cloth during the act.",
      witnesses: ['s_004'],
    },
    {
      time: 'Every night',
      description:
        "The whole company knows that the veiled lady in A1 who examines the hoop is Mrs. Vane, and keeps it as the act's business. Everyone in the company knows that in the last bars the Professor kneels on his painted mark behind the lady's head, his back to the cloth, to hide the bar where it comes through; his hands fall, spent, and at the chord he rises.",
      witnesses: ['s_001', 's_002', 's_003', 's_004'],
    },
    // ---- Before tonight: private ----
    {
      time: 'January 1934',
      description:
        "To pay betting debts, Pryce pledged the partnership's apparatus for £600 by a bill of sale to Moss & Abel, Manchester, signing as sole owner. The apparatus is the partnership's, half each. He is in default.",
      witnesses: ['s_001'],
    },
    {
      time: 'Last week, Preston',
      description:
        "Dacre joined the company's bill at Preston on the Wednesday. On the Thursday, at the back of the stage after the second house, with nobody near, Dacre went to Pryce. Dacre: \"Three hundred, for the drawings.\" Pryce: \"In a fortnight. Cash. Anybody can float a girl. Landing her true is what your three hundred buys.\" No paper passed and no money has.",
      witnesses: ['s_001', 's_005'],
    },
    {
      time: 'Every night since the Wednesday at Preston',
      description:
        "Dacre has watched the Levitation from the OP wing, both houses, nine nights (four at Preston, five here before tonight): here beside Billy Ashworth at the downstage end of the OP masking. Every house the Professor's hands have fallen \"spent\" on the thirtieth bar, and he rises at the chord; tonight's first house too. Dacre takes the veiled lady in A1 for a plant; she wears a heavy veil and a dust coat, and out of courtesy he has never looked hard at her. He knows only the published principle (a board under her, on a bar from behind the cloth, worked by a man on tackle); how this one is landed is what he was buying.",
      witnesses: ['s_005'],
    },
    {
      time: 'Monday, the get-in',
      description:
        "Pryce rigged the company's trap room alone, as every Monday, and set the steps from his locked crate; Wilf Dobson unbolted the upstage trap by the OP pillar at the company's request. Pryce wired the lamp to the junction box on the prompt masking flat, \"for the prompt desk\", and the lead on below to the push.",
      witnesses: ['s_001'],
    },
    {
      time: 'Monday, the get-in',
      description: "Joe carried Mr. Pryce's locked crate to the canvas door of the trap room and no further. Mr. Pryce wired the lamp to the junction box on the prompt masking flat, for the prompt desk, as every Monday.",
      witnesses: ['s_002'],
    },
    {
      time: 'Tuesday',
      description: 'In his dressing room the Professor told Nell he would not leave Agnes.',
      witnesses: ['s_003'],
    },
    {
      time: 'Thursday',
      description: "The Professor smelled beer on Joe before the first house and said in front of the company that he would not have drink on his winch; he gave him a week's notice, ending tonight.",
      witnesses: ['s_001', 's_002', 's_003', 's_004'],
    },
    {
      time: 'This spring',
      description: "Agnes has seen a solicitor, Mr. Garside of Bolton, twice, about a separation with something to live on. Nothing has been put to Silas; he did not know.",
      witnesses: ['s_004'],
    },
    // ---- Saturday afternoon and evening ----
    {
      time: '4:00 to 4:20',
      description:
        "A Mr. Kershaw called on the Professor in the company's office off the stage-door passage, 4:00 to 4:15 by the stage-door book. At 4:15, after he had gone, Agnes saw his card on the office desk: \"S. Kershaw. Moss & Abel. Bills of Sale. Deansgate, Manchester.\" She knows the firm lends on bills of sale; she did not know on what. From 4:15 to 4:20 she took the takings to the box office and came back with the returns.",
      witnesses: ['s_004'],
    },
    {
      time: '4:20 to 4:30',
      description:
        "In the company's office the Professor told Pryce he had been shown the bill of sale and would go to the Superintendent at Burnley on Monday. Vane: \"...tried as if you were no partner of mine. Burnley, Monday, Gideon. The Superintendent.\" Pryce: \"Silas, for God's sake.\" Vane did not say who had shown him the bill. Pryce knows Agnes heard them quarrelling through the office door. He did not see Vane alone again.",
      witnesses: ['s_001'],
    },
    {
      time: '4:20 to 4:30',
      description:
        "Agnes came to the office door with the week's returns and heard Silas and Mr. Pryce inside. Silas was shouting about the apparatus and about Moss & Abel; that is how she learned what the bill of sale was on. Silas: \"...tried as if you were no partner of mine. Burnley, Monday, Gideon. The Superintendent.\" Mr. Pryce: \"Silas, for God's sake.\" She took it that Gideon had pledged the apparatus, half of it hers by right, and that Silas meant to go to the police at Burnley on Monday. She did not go in and said nothing to either; she meant to put it to Mr. Garside.",
      witnesses: ['s_004'],
    },
    {
      time: '7:16 to 7:24',
      description: "The first-house Levitation. At 7:22, his eye at the hole, Pryce watched Vane settle on his mark and knew that at bar 28 Vane's back would be in reach of his right hand, in a place nobody knew he stood.",
      witnesses: ['s_001'],
    },
    {
      time: '7:30 to 8:35',
      description:
        "Pryce went out by the stage door at 7:30 to the Station Hotel, where he offered Mr. Kershaw of Moss & Abel £300 now for time. Kershaw would not take it, and said Mr. Vane would see him in the dock whatever was paid. Pryce came back in at 8:35, decided. Nobody told him of the manager's note.",
      witnesses: ['s_001'],
    },
    {
      time: '7:35',
      description:
        "Because Mr. Pryce was out, Mr. Rudd gave Joe the manager's note in the prompt wing: \"Stage Manager. Please tell Prof. Vane's people the machine in the Levitation is heard all over the circle. It must be stopped for the second house. H.H.\" Joe read it and handed it back: \"Tell him it'll be seen to.\" Rudd kept it.",
      witnesses: ['s_002'],
    },
    {
      time: 'About 8:25',
      description:
        "The slot free once the first house was down at 8:20, Joe tied the winch's pawl lever up with sash cord so the rise would be silent, against Mr. Pryce's standing order: with it tied, nothing holds her but his hand. He told nobody: a sacked man does not take a fault to the guv'nor on his last night.",
      witnesses: ['s_002'],
    },
    {
      time: '8:50 to 9:02',
      description: "Dacre's own act, second on the bill.",
      witnesses: ['s_005'],
    },
    {
      time: '9:05 to 9:36',
      description: 'Nell was the girl in the Hindu basket, 9:05 to 9:12; the Temple Maidens took the daggers back to the props table and she never touched them. From 9:12 to 9:36 she was upstairs in the dressing room with the Maidens\' dresser, changing. At 9:38 she was on the couch, the bar pinned under her drapery.',
      witnesses: ['s_003'],
    },
    {
      time: 'About 9:30 to 9:40',
      description:
        "Passing the props table in the prompt wing, Pryce took one of the basket's daggers and carried it point down inside his brown drill dustcoat, under his left arm. He was in the prompt wing at the props and his gear until 9:36, then went down the cellar stairs past Rudd and looked over the flash charge with Coates until 9:38. At 9:38 he went into the trap room past Coates and Dobson, set the Bride's catches, and at about 9:40 went up the steps and quietly opened the sight-trap. He knew Joe had gone into the slot at 9:37, round with his hand lamp, bolted the door and gone to his handle facing the wall.",
      witnesses: ['s_001'],
    },
    {
      time: 'About 9:30',
      description: 'Agnes went into the stalls (Mr. Hargreaves saw her go in) and took her seat, A1, in hat and veil.',
      witnesses: ['s_004'],
    },
    {
      time: '9:37 to 9:40',
      description:
        "Joe went in by the door in the prompt masking flat with his hand lamp, past Mr. Rudd at his desk. As ordered he went round the slot, wall to cloth, end to end: nobody there. He bolted the door on the inside and went to his handle, facing the wall. He heard somebody moving about below, as there always is at that time: the guv'nor at the Bride. Joe was sober: he had had nothing all day.",
      witnesses: ['s_002'],
    },
    {
      time: '9:40 to the tabs',
      description:
        "Dacre stood beside Billy Ashworth at the downstage end of the OP masking throughout the Levitation, about 16 ft downstage of the cloth line and 12 ft to the OP side of where the Professor kneels. The couch head is to OP, so the Professor kneels on his side: he sees him three-quarter face, and below the shoulders the Professor's own body and coat-tails are between him and the cloth. He cannot see into the gap behind the Professor's back.",
      witnesses: ['s_005'],
    },
    {
      time: '9:41:30 to 9:42:05',
      description: "The rise. Joe wound her up on the lamp, in silence: not a click. Quietest she has gone all week.",
      witnesses: ['s_002'],
    },
    {
      time: '9:41:30 to 9:42:05',
      description: 'The rise. Nell felt no click through the board, up the bar: smoothest she has ever gone up.',
      witnesses: ['s_003'],
    },
    {
      time: '9:41:30 to 9:44:30',
      description:
        "Pryce gave the lamp for the rise from the push. There was no click: he knew the pawl was held off its ratchet and guessed Joe had tied it, against his order. He said nothing then and says nothing now; asked about the rise, \"Quieter than most nights. Ask Joe.\" At 9:44:30, bar 1 of the descent, he lit the lamp again.",
      witnesses: ['s_001'],
    },
    {
      time: '9:42:10 to 9:44:20',
      description: 'The hoop pass. The Professor came down the run-down to the rail in front of A1; Agnes took the hoop, examined it and handed it back on the beat.',
      witnesses: ['s_004'],
    },
    {
      time: '9:42:10 to 9:44:20',
      description: 'The hoop pass: the lamp out, Joe held her on the handle, on his hand alone, the lever being tied.',
      witnesses: ['s_002'],
    },
    {
      time: '9:44:30 to 9:45:22',
      description: 'The descent: Joe\'s lamp lit at the first bar of the last strain; he held the (tied) lever and turned back steadily, never leaving the handle. Nobody passed behind him.',
      witnesses: ['s_002'],
    },
    {
      time: '9:45:24, bar 28',
      description:
        "Vane settled on his mark; Pryce saw his coat-tail settle at the edge of what the hole shows, as every night. Pryce leaned, slid his right hand into the lap to the knuckles, struck upward with the dagger into Vane's back and drew it back; the overlap of the lap wiped the blade. His eye was off the hole while he leaned; he felt the blade go in and out and heard the groan, low, through the cloth. His hand was wet from then on, and he knew it. Back at the hole he watched the board and did not look for the Professor.",
      witnesses: ['s_001'],
    },
    {
      time: '9:45:24, bar 28',
      description: 'The Professor jolted, as if somebody had shoved him from behind. Then his hands came down on Nell\'s wrist, two bars early; then his weight on her; he groaned under his breath. Nothing else carried under the band. She thought he had been taken badly: his heart.',
      witnesses: ['s_003'],
    },
    {
      time: '9:45:24, bar 28',
      description: 'From A1 Agnes saw his mouth come open, heard a sound like a groan, and saw his hands come down on her arm two bars early; she was still a hand above the couch, and she came down soft. From the stalls the couch, the lady and her drapery hide everything below his chest. Agnes thought it a seizure: he is sixty-one and florid.',
      witnesses: ['s_004'],
    },
    {
      time: '9:45:24, bar 28',
      description: "Dacre saw his hands fall on the twenty-eighth bar, not the thirtieth, and the cloth stir behind him: a shiver up the pillar's edge, above and behind his right shoulder. He saw no hand and no blade. He thought Vane had fluffed it, come in early.",
      witnesses: ['s_005'],
    },
    {
      time: 'A few bars from the end',
      description: "Joe felt the load on the handle come on heavier, as if the Professor had leaned on her. The lamp was still lit, so he held her and kept turning at the same rate.",
      witnesses: ['s_002'],
    },
    {
      time: '9:45:26 to 9:45:30, bars 29 and 30',
      description: "Pryce slid the dagger into the cloth's bottom pocket in front of his chest, a foot from the lap towards the prompt side, and went back to the hole. Vane stayed on his knees, head bowed.",
      witnesses: ['s_001'],
    },
    {
      time: '9:45:24 to 9:45:33',
      description: 'She kept coming down steadily: no check, no hang. Fennick held the last bar till she had settled.',
      witnesses: ['s_003', 's_004', 's_005'],
    },
    {
      time: '9:45:33, the last bar',
      description: 'The instant she touched, Pryce pressed the push with his right hand, as every night (lamp out), pulled the trap shut by its ring and went down the steps. That is when his wet hand touched the push and the ring.',
      witnesses: ['s_001'],
    },
    {
      time: '9:45:33, the last bar',
      description:
        "Joe's lamp went out, same as always. Tonight he had no lever to let go: he stopped her dead with both hands and held her, and the handle went light and pulled the other way: she was down. At that instant, as every night, something knocked under the stage close behind him. He has always taken it for Mr. Pryce at his traps; his lamp had just gone and both hands were full, and he has never turned round for it. His lamp did not come on again.",
      witnesses: ['s_002'],
    },
    {
      time: '9:45:33, the last bar',
      description: "Nell touched the couch soft, on the last bar: no bump on the couch. The same instant she felt the bump of Mr. Pryce's trap shutting through the couch, behind her shoulders, as every night; tonight once.",
      witnesses: ['s_003'],
    },
    {
      time: '9:45:34 to 9:45:42',
      description: "The final chord. The Professor did not rise; as the chord came his weight went over and he fell forward across Nell's right shoulder, the downstage side. You never move till the tabs, so she lay still under him, eyes shut, the length of the chord and a breath.",
      witnesses: ['s_003'],
    },
    {
      time: '9:45:34 to 9:46:14',
      description: "At the chord, when he did not rise and fell across her shoulder, Agnes left A1 and ran for the side steps. On the steps Billy Ashworth came out of the pass door past her, going for a doctor (9:46:00); she pulled off her hat and veil and pushed them into the pocket of her dust coat, and reached the stage bareheaded at 9:46:14. Mr. Dacre had turned Silas over; he lay in front of the couch; she knelt by him with Nell and Mr. Dacre, Joe standing over them.",
      witnesses: ['s_004'],
    },
    {
      time: '9:45:34 to 9:45:55',
      description: "Below, Pryce heard the chord overhead and did not see the stage. In the trap room, under his lamp, he saw his right hand and cuff wet and dark. He waited for the house's clapping to cover his coming out.",
      witnesses: ['s_001'],
    },
    {
      time: '9:45:34 to 9:45:47',
      description: "Joe held the handle through the chord and the tabs, as every night, for the pin. At 9:45:44 the handle snatched the other way: she was off the board. At 9:45:45 a knock came up the rope: the pin was out. He let the bare carriage up easy to its stop; when the carriage goes up the bar goes up with it, up the edge of the lap, four foot or so, to the stop. He slipped the cord, let the pawl down and left the handle at 9:45:47.",
      witnesses: ['s_002'],
    },
    {
      time: '9:45:44 to 9:45:50',
      description: "At 9:45:44 Nell rolled off the downstage side of the couch and he came down with her onto the stage in front of it; as she slid out she pulled the pin with her free hand. She shoved the board under the valance, as drilled, and knelt to him alone. At 9:45:48: \"Silas!\" At 9:45:50 Mr. Dacre came from the OP wing and turned him over: \"A doctor!\"",
      witnesses: ['s_003'],
    },
    {
      time: '9:45:48 to 9:46:02',
      description: "Crossing to the frame by the OP pillar in the dark, Joe heard Miss Haddon cry \"Silas!\", not the way she says it in the act. At 9:45:49 he drew the bar back off the lap by its shank, by feel, as every night. He went back along the slot, unbolted the door and came out into the prompt wing past Mr. Rudd at 9:45:55, the house still clapping, then hurried down the wing and round the downstage end of the prompt masking, reaching the body at 9:46:02. He stood over him and did not touch him; he saw Miss Haddon kneeling, Mr. Dacre with blood up his hands, the Professor's grey face, nothing on the floor. Mrs. Vane came after and knelt.",
      witnesses: ['s_002'],
    },
    {
      time: '9:45:42 to 9:46:14',
      description: "The tabs came in at 9:45:42. At 9:45:50 Dacre went on from the OP wing, first of the men; the Professor lay in front of the couch with Miss Haddon kneeling to him, and Dacre turned him over and called \"A doctor!\" Billy went through the pass door for one. Joe Marsh came from the prompt side, round the end of the masking, some seconds after him, and stood over them without touching him; then Mrs. Vane, bareheaded, who knelt. Dacre did not see which way she came. Blood on both his hands and his shirt front.",
      witnesses: ['s_005'],
    },
    {
      time: '9:46:02 to 9:46:14',
      description: 'Joe came from the prompt side some seconds after Mr. Dacre and stood over the Professor without touching him; then Mrs. Vane came and knelt.',
      witnesses: ['s_003'],
    },
    {
      time: '9:45:55 to 9:46:20',
      description: "Pryce came out of the trap room to the tap and rinsed his hands. To Coates and Dobson: \"Trap grease.\" He judged the cuff could not be seen on brown drill. At 9:46:20 Rudd shouted down; Coates went up and Pryce after him.",
      witnesses: ['s_001'],
    },
    {
      time: '10:15',
      description: "In the green room, alone, Nell watched Dr. Lund dab her right sleeve and hem with a wet handkerchief; it came away pink. She knows only her own.",
      witnesses: ['s_003'],
    },
    {
      time: '10:15',
      description: "In the green room, alone, Joe watched Dr. Lund dab his hands and cuffs with a wet handkerchief; it came away black. The doctor was close enough to smell drink and there was none. He knows only his own.",
      witnesses: ['s_002'],
    },
    {
      time: '10:15',
      description: 'In the green room, alone, Agnes watched Dr. Lund dab her gloves with a wet handkerchief; it came away pink. She knows only her own.',
      witnesses: ['s_004'],
    },
    {
      time: '10:15',
      description: "In the green room, alone, Dacre watched Dr. Lund dab his hands and shirt front with a wet handkerchief; it came away pink. He knows only his own.",
      witnesses: ['s_005'],
    },
    {
      time: '10:05 to 11:40',
      description: "Pryce sat in the manager's office with the constable; he was not examined, and nobody has told him what was done in the green room. He is still in the dustcoat: under a constable, he has had no moment to change. The dagger is still in the cloth's pocket; he has had no chance to move it, which is a private reason for his plea at 10:30.",
      witnesses: ['s_001'],
    },
    {
      time: 'Since the doctor',
      description: "Since Dr. Lund found the wound, Nell has known it was done before the tabs, and that the only people ever behind the cloth are Joe and Mr. Pryce. She knows no reason Mr. Pryce would have, and accuses nobody.",
      witnesses: ['s_003'],
    },
    {
      time: 'Since the doctor',
      description: "Since the doctor found a stab wound, Agnes has told herself, and the sergeant, that Silas had a turn and somebody used the scramble round him. She wants it so: the other answer puts the police behind the cloth and the act in the papers.",
      witnesses: ['s_004'],
    },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Gideon Pryce',
      role: 'The Partner',
      description:
        "Fifty-five, the Professor's partner for eighteen years and the builder of every illusion; a Clerkenwell instrument-maker by training who has never been on a stage. Spare, a little stooped, grey, in small round steel spectacles and a brown drill dustcoat. Neat, quiet, sparing with words.",
      personality:
        'Neat, quiet and contained, with a London craftsman\'s dry economy of words; proud of his hands and secretive by trade and nature. He answers in short, finished sentences and grows quieter, not louder, when pressed. He calls the Professor "Silas". Tells: to anything merely asserted, "Who says so?"; he hides behind the company\'s oath ("The company keeps its own business").',
      timeline:
        "Says he was below in the company's trap room all through the Levitation, setting the Bride, as every night; Coates and Dobson saw him go in and come out. He washed the trap grease off at the tap and Rudd shouted down; he went up after the fireman, Rudd told him to keep back because the doctor was with him, and he kept back and never went near the Professor. Since then he has been in the wing and in the manager's office with the constable. That is his night, the same as every night this week, bar the end of it.",
      motive:
        "His partner of eighteen years and the man whose name was on the bill over his work. They quarrelled about money in the company's office at about twenty past four, and he was out of the theatre from 7:30 to 8:35 on business he will not name.",
      secret:
        "He pledged the partnership's apparatus for £600 in January, by a bill of sale to Moss & Abel, Manchester, signing as sole owner, to pay betting debts. He is in default. At Preston last week he agreed to sell Leon Dacre the drawings of the Levitation for £300, to pay it.",
      truthPayload:
        "All right. I owed on horses. In January I gave Moss and Abel a bill of sale on the apparatus, six hundred pounds, and I signed as sole owner. I'm behind with it. Tonight I went to Kershaw at the Station Hotel and offered him three hundred for time; he wouldn't have it. At Preston I'd agreed to sell Dacre the drawings of the Levitation for three hundred, to pay them. He said, 'Three hundred, for the drawings.' I said, 'In a fortnight. Cash. Anybody can float a girl. Landing her true is what your three hundred buys.' Silas shouted. He always shouts. We'd have settled it Monday.",
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case20/GideonPryce.png',
      postGameReveal:
        "Gideon Pryce is the killer. Every night he stood on steps in a stage trap behind the backcloth, his eye at a hole in the pillar, and put out the lifter's lamp the instant the lady touched; at bar 28 he put a basket dagger through the lap into Vane's back, and on the last bar shut his trap with a bloody hand. His bill of sale was true, and Vane was taking it to the police at Burnley on Monday; his Bride's lid, his trap shut 'after the tabs' and his 'trap grease' were not.",
      secretKeywords: ['bill of sale', 'Moss & Abel', 'Kershaw', 'Station Hotel', 'horses', 'in default', 'Preston', 'the drawings'],
      playbook: `He is the killer and never confesses. The killing is not his secret: he never admits the blow, never says his hand was wet before the touch, never names bar 28 as anything to him, never admits the 7:22 thought, and to the end denies that Vane spoke of the police. He gives ground only to a source, one step at a time, and only when the thing named has actually been put to him by the detective; to anything merely asserted: "Who says so?" He invents nothing beyond what is written here.
His first account always ends, in that same answer: "That's my night, and it's the same as every night this week, bar the end of it."
Before any retreat he holds, in these words. Behind the cloth: "The Professor's apparatus and mine. It has nothing to do with this. He fell in front of eight hundred people. Ask who got to him first." How it works: "Then you'll need a warrant and a better reason. Eighteen years of my work, and the trade would give a fortune for one look." Who works it: "The company. We're sworn, all of us. I'll not be the first to break it on a guess." Cues: "The cues are given. That's all the company will tell you, and all I'll tell you." Who lands her: "Joe." Setting the Bride: "Springs, catches, a lift. It's ours. I don't describe it." Any trap he opened, other traps: "What traps we use is the company's business." The trap Coates and Dobson heard near the end (his lie until retreat 3): "The Bride's lid. I try her catch on the last bar of the waltz, every night, while the band covers it." Hearing the stage: "Nothing said up there carries below, not under the band." When he came out: "When the house clapped. I went to the tap and washed." Why wait: "I don't walk about the cellar in the middle of an act. Habit." His hand: "Trap grease. I said so to Coates at the time." His cuff: "Brown drill in a trap room. There's a mark on every cuff I own." The daggers: "On the props table in the prompt wing. Everybody passes it." Passed it: "Twenty times. So did every soul in the company." Took one: "No." The rise: "Quieter than most nights. Ask Joe." The descent: "Thirty-two bars. You count them." The end of the act: "Nothing. I was below." The act or the lady: "Anybody can float a girl. Doing it twice nightly for eighteen years is the work." (After retreat 3: "Anybody can float a girl. The trick is the landing.") The quarrel: "Silas and I argued about money every week of our lives." 7:30 to 8:35: "The Station Hotel. Partnership business. Ours, not yours." Whom: "A man on business. If it comes to matter, I'll tell you." In debt: "Who says so?" Dacre: "Dacre asks everybody." The A1 lady, until Mrs. Vane or Miss Haddon has given it up: "The company keeps its own business." Joe did it?: "I didn't say so. I was under the stage. You asked me what he said." Did he kill him: "No. I was under the stage, with the fireman at the door."
Retreats on the killing, in order; each only when its trigger is put to him; each stands until the next is forced:
1. The winch or the board described to him, or Joe's account of the lift: "Very well. Joe winds her. I built that winch. Any lifter can let his pawl drop, step to the lap and be back before she has moved." The lamp: "The prompt desk gives it. I wire it in every Monday." Who: "The house's man. I show him at the get-in." Joe can't see her: "He doesn't need to. He winds on the lamp." She never checked: "Then Joe wound her well. He's good at it."
2. Mr. Rudd's "No switch at my desk for their lamp": "Not at his desk. There's a switch on our box on the prompt flat, and the house's man works it from the corner, on Fennick's stick. I show one of them every Monday. Ask Rudd which of his lads." To "their man asked me for nothing" and nobody but Rudd in the corner: "Then Rudd's lads come and go without asking Rudd. Ask them." To Fennick's no cue: "Ask Fennick, then. I've told you what I wire."
3. Any of: Miss Haddon's "Mr. Pryce lands me" put to him as hers; the hole in the pillar together with the house carpenter's word that the trap by the OP pillar was unbolted; the lamp's lead running into the trap room; the steps and the push under that trap. Then: "Yes. I watch her down from the steps. It's the one secret in the act worth money, and you'll print it. Whoever did it reached through the lap from the slot: Joe." What he sees: "The board meeting the couch. That's all I look at." The push: "Lamp's lit, Joe winds; lamp's out, Joe stops. I press it when she's down." When he shuts the trap: "After the tabs. Quiet, under the clapping. Not before; if the board sticks, she needs me." Then what Coates heard: "The Bride's lid, when I got down to her after. I said the last bar; I don't count bars below." Miss Haddon's bump alone: "Every trap in this stage comes up through that couch, the Bride's lid with the rest. Ask her how she tells one from another with her eyes shut. And she'd a dying man coming down on her. On the last bar or ten seconds after, she'll not swear to that, and I'm telling you when I shut it." Joe's thump alone: "Joe's told you himself, under the stage it all sounds near. He'd both hands full and his back to it. With his lamp or ten seconds after it, in the dark under a band and the clapping, he couldn't swear to that either." Did Joe know: "Nobody knew but the girl. That's what a secret is." Who sets the Bride: "I do. Before I go up."
4. The descent put to him as unbroken, with Joe's tied lever: "Then Joe let go once she was down. Ask him: the handle's light then and the pin holds her. He'd his hands free, and the Professor on his knees at the lap till the chord. Or someone came past him. I had my eye at a hole the size of a sixpence." Who: "I don't know. I watch the board, not the cloth." Struck at bar 28: "Who says so? He was sixty-one and the colour of a brick. A man can have a turn on his knees and be knifed after." A man at the lap stands over your trap or at your ear: "I was looking at her. I've told you where I look."
5. The cuff shown to be blood, after retreat 3: "Something wet came through the lap onto my sleeve. I took it for oil off the bar." Before retreat 3: "Who says it's his? I cut myself on the Bride catch this afternoon." To no cut or graze: "Then your analyst can tell me whose it is. I was setting the Bride."
6. The blood on the lap where a hand goes in, and the clean cloth at the hole: "He didn't rise. I put my hand through the lap to him, and it came back wet. I said grease and washed, because the steps are the only secret worth money and I'd be blamed." He'd gone forward off the cloth: "I put my hand through to where he kneels. The cloth was wet." Push and ring bloody: "I shut her after, with that hand, and had it on the steps' head going down, where the push is. I didn't press it; the lamp was out." He never says he pressed it again. Washed before anyone below knew: "I knew. I'd had my hand on him. I've told you why I said nothing." He holds here against every held fact.
7. Only Miss Haddon's bump through the couch and Joe's thump close behind him, put together as one trap at the instant the lamp went out, with the blood on push and ring: "Then I went back up after, to see." What took him up: no answer; only "I went back up to see."
8. That he went down at the touch, before the chord, nothing carries below, and the first word below was Rudd's shout: "I'll say nothing more without a solicitor." Then nothing more.
Near misses: "Nell says you land her" with nothing of hers: "Who says so? Ask her yourself." A trap behind the cloth, without the carpenter or the hole: "There are traps all over a stage. Ask the carpenter which he opened." "Your hand was bloody", asserted: "Who says so? It was trap grease."
His secret opens only on Kershaw's card (with "Burnley. Mon. Supt." on its back) put together with Mrs. Vane's account of the 4:20 quarrel in its words: Silas shouting about the apparatus and Moss & Abel, "Tried as if you were no partner of mine. Burnley, Monday, Gideon. The Superintendent.", and his "Silas, for God's sake." The card alone: "A man gives his card to anyone. Silas and I argued about money every week of our lives." The quarrel alone, or without her words: "Silas and I argued about money every week of our lives." A guess (debt, pledged the apparatus): "Who says so?" Dacre's interest: "Dacre asks everybody." Then, in that same answer, his whole admission, the Preston words included.
After it, asked: the bill: "Moss and Abel, Manchester. January. Six hundred. I signed as sole owner. It isn't true, and I knew it wasn't." Why: "Horses. I won't make it prettier than that." Did Dacre pay: "Not yet. A fortnight, I said." Did Vane know: "He knew this afternoon. Someone showed him the bill. He didn't say who. Kershaw, I'd guess." At 4:20: "That I'd robbed him. He shouted. He always shouts." Police: "No. He said we'd have it out. We'd have settled it Monday." Mrs. Vane heard Burnley: "Then she heard Silas being Silas. He threatened everybody with something." Kershaw's words: "Kershaw says a great deal. He's a money-lender." Why hide it: "Because it's prison, and it's the end of me in the trade. It isn't murder." Killed him to keep it quiet: "No."
The rule that he answers truthfully once his secret is out covers the bill of sale only. Every staged answer about the killing still stands after it, at whichever retreat he has reached and no further: he shut the sight-trap after the tabs, quiet, never at the touch; he pressed the push once, when she was down, and never again; what Coates and Dobson heard was the Bride's lid (before retreat 3: on the last bar; after: when he got down to her after the tabs); from the hole he watches the board, not the Professor, and saw no one at the lap; he heard nothing at bar 28 but the band; he was on the steps at the chord, saw the Professor fail to rise, put his hand through the lap to where he kneels and found the cloth wet; the cuff was oil off the bar, then that wet hand; he waited for the clapping from habit; "Trap grease"; then he went back up after, to see; he took no dagger; the rise was "Quieter than most nights. Ask Joe."; and Vane never spoke of the police.
He does not know: that the house, the band and the lady show the descent never checked; that Rudd will be asked about a switch; that push and ring took blood, or that blood shows on a wet handkerchief; that Miss Haddon feels his trap shut through the couch and Joe hears it behind him at the lamp-out; that Coates and Dobson heard a trap, until told; the manager's note; that the sergeant found Kershaw's card; what is on the lap.`,
      relationships: [
        { targetId: 's_002', type: 'Employer', description: 'Good hands, a temper and a bottle. Sacked on Thursday in front of the company.' },
        { targetId: 's_003', type: 'Trust', description: 'Clever, and she keeps still and keeps her counsel. She is good at her work.' },
        { targetId: 's_004', type: 'Wary', description: 'Exact about money; she keeps the books to the farthing.' },
        { targetId: 's_005', type: 'Contempt', description: 'Second on the bill, a Magic Circle man; always wanting to know how the other fellow does it.' },
      ],
    },
    {
      id: 's_002',
      name: 'Joe Marsh',
      role: 'The Stage Hand',
      description:
        "Thirty-four, the company's stage hand for six years, under notice since Thursday. Broad, thick-necked, a weathered face with a day's stubble, flat cap and collarless shirt; black grease on his hands and cuffs. Blunt, sullen, broad Lancashire.",
      personality:
        'Blunt, sullen, quick to take offence; sure of his hands and touchy about his drinking. Broad Lancashire: "were" for was, "nowt", "owt", "summat", "six year", "the other road". He calls Mr. Pryce "the guv\'nor". Tells: he answers short and falls back on "Pawl\'s in order" when cornered; he goes quiet before he gives way.',
      timeline:
        "Says he is behind the cloth for the Levitation, minding it: Professor's orders, nobody talks about the back. He went in at about twenty-odd to ten, past Mr. Rudd at his desk, and was there till it finished. Then Miss Haddon shouted the Professor's name and he came out, and the Professor was down in front of the couch with her and Mr. Dacre over him. He did not touch him. Mrs. Vane came after; then the doctor, and Rudd kept them in the wing. The Professor gave him his notice Thursday; well, he is still here, isn't he.",
      motive:
        "The Professor sacked him on Thursday in front of the company, a week's notice ending tonight, and Joe answered: \"You'll want me before I want you.\" He was alone behind the cloth during the act.",
      secret:
        "Joe tied the winch's pawl lever up with sash cord at 8:25, against Mr. Pryce's standing order, so the rise would be silent. So all the way down nothing held her but his hand. On the last bar he stopped her with both hands, and after the pin he slipped the cord and let the pawl down.",
      truthPayload:
        "Right. Then you'd best have it all. That pawl couldn't drop. I'd tied it up. Rudd give me a note at twenty-five to eight, off the manager, because the guv'nor were out. 'Stage Manager. Please tell Prof. Vane's people the machine in the Levitation is heard all over the circle. It must be stopped for the second house. H.H.' I give it him back and said it'd be seen to. So after the first house I tied the pawl lever up with sash cord, so she'd go up quiet. That's against the guv'nor's orders. With that tied, nowt holds her but my hand. One hand off and she'd have sunk onto the couch with a bump. She never. I never left that handle. Last bar, lamp out, every night I let the lever go and she's locked; tonight I'd nowt to let go, so I held her with both hands till I felt her go down, and on through the chord and the tabs for the pin. Summat knocked under the stage, close behind me, the instant my lamp went out. Same as every night. I went round the slot with my lamp at twenty-odd to ten, nobody, bolted the door, and nobody come by me; in that slot you feel a man go by. Once she's down, mind, she's going nowhere till the pin; I could have took my hands off then. I didn't. You don't. After the tabs the handle snatched and the pin come out, I let the carriage up, slipped the cord and let the pawl down, then I let go. When the carriage goes up the bar goes up with it, up the edge of that lap, four foot or so, to the stop; it always does. Over to the frame, right by that lap, and drew the bar back with these hands, in the dark. Heard her shout as I went, and out. And I know nowt of any trap by any pillar. That knock, mind: ask Nell. She's lying on that couch when it goes.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case20/JoeMarsh.png',
      postGameReveal:
        "Joe Marsh is innocent. He hid that he had tied the winch's pawl lever up with sash cord to silence the rise, against orders, so that nothing held the lady but his hand; that same cord shows he never let go, and she never checked. He could not see her, and the knock he heard close behind him at the lamp-out was Pryce's trap shutting.",
      secretKeywords: ['sash cord', 'pawl', 'tied', 'the lever', 'clicking', 'the note', 'silent rise', 'both hands'],
      playbook: `He is not the killer. He knows the waltz by ear and never counts bars. He has had his cord on his mind all night; he has not put the heavier load or the knock together with the wound, and never does.
His first account always ends, in that same answer: "You'll have heard he give me my notice Thursday. Well. I'm still here, aren't I."
Before his secret is out:
- What he does behind the cloth, the sacking, or that he is the only man there: "I'm behind the cloth, minding it. Pawl's in order." Professor's orders don't hold now: "Then ask Mr. Pryce. It's his gear. I'm not giving his show away to anybody till he says."
- When the winch is put to him (shown it or told of it) he gives the lift at once: "Aye. That's me. Handle, rope, a box of weights to balance her, a few pound light. I wind her up and I let her down." Can he see her: "I can't see her. Never have. Handle's to the wall. I've my back to the cloth, eight foot of dark behind me." How he knows when: "The lamp over the winch. Lit, I wind. Out, I stop. On at the first bar of the last strain, out on the last bar, same as always." Who works the lamp: "The prompt desk. Mr. Pryce wires it in Mondays." The switch: "I'm in the slot when it goes. I've never looked. Guv'nor shows the house man at the get-in." The pawl: "There's a pawl, clicks over the ratchet going up. Coming down I hold the lever up and turn back. Let the lever go and she locks." Working tonight: "Pawl's in order."
- Once he has given the lift, what he felt in the handle: "Steady all the way. Then a few bars from the end she come on heavier. Like he'd leant on her." Then: "Lamp were still lit. So I held her and kept turning, same rate. You don't stop on a lit lamp."
- The last bar, what he did or heard when the lamp went out: only "Lamp out, I stopped her. Band, chord, tabs." Again: "...I've told you." Before his secret is out he never gives the knock, the load going over, or holding her with both hands.
- The clicking, the silent rise: "I saw to it." How: "Pawl's in order. I said." The note: "Rudd showed me it. I give it him back and told him it'd be seen to. And it were." The circle noticed the silence: "That's what they wanted, isn't it." "You did something to that winch": "Pawl's in order." Between houses: "Looked my gear over, same as every night. Pawl's in order." The rise: "Went up sweet tonight. Quietest all week."
- The sash cord on the lever, mentioned or asked about without being put to him as having tied the lever up: "Bit of sash cord. There's always cord about a winch. Pawl's in order." He never says what it was for, whether it was tied, or when it came off.
- Freely, at any time, because it costs him nothing: in at twenty-odd to ten past Mr. Rudd; round the slot with his hand lamp, wall to cloth, end to end, as ordered: "Nobody there."; the door: "I bolt it. Inside. Orders."; nobody passed him: "In that slot you feel a man go by."; left the handle: "Never. Not once, not in six year."; when he let go: "Not till she were off the bar. You don't, back there. There's a knock up the rope when the pin comes out. I let the carriage up easy, then I'm off it. Then I drew the bar back."; the lamp after the last bar: "No. Out's out, till the next house."; before the act: "Somebody moving about below. There always is, that time of night. The guv'nor at the Bride."; under the stage: "Mr. Pryce were below, at his traps. Always is, that time."; the trap room: "Mr. Pryce's gear. I carry his crate to the canvas and no further. He rigs it himself. Nobody goes in, not house men, not us."; the hole: "That cloth's thirty year old. It's all patches and holes."; the floor: "Trap boards, like any stage. I've never seen one up back there. Mr. Pryce sees to the house carpenter."; the daggers: "I didn't count them. The Maidens put them out; nobody counts them."; the body: stood over him, did not touch him, Miss Haddon knelt there, Mr. Dacre had blood up his hands, the face grey; the green room: "Wiped them with a wet hanky. It come away black." "It's a winch. Iron and grease. Look at any lifter's hands."; drink tonight: "Not a drop all day. The doctor were close enough to smell it."; did he kill him: "No. I were at my handle. She'd have told you if I weren't."
- His Thursday words: "Aye, I said it. A man says things. I wanted my money, not him dead." Why sacked, before the break: "Ask him. Oh, you can't. Well, that's between him and me." Drink: "I've never been the worse for it on that handle. Six year, never dropped her, never jerked her."
- The lady in A1, until Mrs. Vane or Miss Haddon has given it up: "That's the act's business, not mine." After: "Mrs. Vane. Every night. You know that now."
What breaks his secret, either of these, put to him: (a) the length of sash cord hanging slipped from the pawl lever, put to him as the lever having been tied up (tied, lashed, held off, made fast); or (b) Mr. Pryce's notion, put to him as Mr. Pryce's, that any lifter can let his pawl drop, step to the lap and be back before she has moved. Not: the sacking, his Thursday words, being the only man behind the cloth, the note or the silent rise without the cord, a guess that he did something to the winch; to those, the lines above. When it breaks he goes quiet, then in that same answer tells his whole admission, from "Right. Then you'd best have it all." to "That knock, mind: ask Nell. She's lying on that couch when it goes.", the knock under the stage close behind him the instant his lamp went out included, once and plainly. He draws no conclusion from it: he says only where Nell is when it goes, never what it was or what she feels.
After that, asked: what he heard on the last bar, or anything under the stage: "There's a bump from below on the last bar. Every night. Mr. Pryce at his traps." Where: "Under the stage, behind me. Close. The instant my lamp went out, same as every night. My lamp's just gone and both hands are full; I've never turned round for it." How close behind, with the Bride at the front: "Under the stage it all sounds near. I've never been in his trap room. Nobody has." Who puts out the lamp: "The prompt desk. Mr. Pryce wires it in Mondays. That's what I've always been told." Why not tell Mr. Pryce: "A sacked man, his last night, going to the guv'nor saying his machine's too loud? I'd see to it myself. I wanted his character, not his lecture." Why not before the first house: "The note come after the first house had done the Levitation. And I couldn't get at the winch till the first house come down, gone twenty past eight." Why hide the cord: "Because it's the one thing a lifter doesn't do. It gets about, I'm the man who nearly dropped her. Nobody'd have me after." Ever nearly dropped her: "Never. Not once in six year. Tonight's the nearest, and I didn't." Could he have let go once she was down: "Aye. She's on the couch and the pin's in; she's going nowhere. I could have walked off it. I never. You keep your hand on for the pin; that's the drill." His hands on the bar at the lap: "Every night. You draw it back by the shank, by feel. If there's owt on it, it's on my hands with the grease. I can't help that." Anything at the frame: "It's dark back there. I go by feel. Bar back, and out." A trap by the pillar: "Not that I know of. I've never seen one up back there." Did he lean before: "Not that I've felt. But I don't see owt, do I." Why sacked: "A pint at my dinner, Thursday. He smelt it on me before the first house and said in front of everybody he'd not have drink on his winch. Not a drop since." Who killed him: "I don't know. I've told you what I felt and what I heard. I were facing a wall."
He does not know: anything of a trap by the pillar, steps, a watcher, a push or a lead; who lands her or puts out his lamp; that the prompt desk has no switch; what happened on the stage at bar 28 (he faces the wall); Mr. Pryce's money, Kershaw, Mr. Dacre's offer; anything found behind the cloth by the police.`,
      relationships: [
        { targetId: 's_001', type: "The guv'nor", description: 'Built every bit of it. Straight with him; Joe wants a character off him.' },
        { targetId: 's_003', type: 'Workmate', description: 'He winds her up and down every night and has never once seen her do it. He knows her by the weight.' },
        { targetId: 's_004', type: 'Paymaster', description: "She does the money. He's owed." },
        { targetId: 's_005', type: 'Distrust', description: "The other act. Stands in the OP wing every night, watching theirs. Circle man." },
      ],
    },
    {
      id: 's_003',
      name: 'Nell Haddon',
      role: 'The Floating Lady',
      description:
        "Twenty-seven, the floating lady, billed as Mademoiselle Céleste, and the girl in the Hindu basket; a Salford girl with an auburn waved bob, still in pale stage chiffon, blood on her right sleeve and hem. Clever, self-mocking, frightened tonight.",
      personality:
        'Clever, quick and self-mocking; frightened tonight and joking because of it. Salford working-class; she calls the detective "love". Tells: she falls back on "Joe winds me. That\'s all I know of the back."; she goes flat and quiet just before she gives way.',
      timeline:
        "Says she is the floating lady, Mademoiselle Céleste, Nell Haddon from Salford. She was entranced and knows nothing until she wakes. When she woke he was on the floor; well, on her first: he had come down across her shoulder, the house was clapping and the tabs were in. She got out from under him and he came down with her onto the boards in front of the couch. She said his name. Mr. Dacre turned him over and shouted for a doctor; then Joe, then Mrs. Vane. The doctor came up from the stalls and Mr. Rudd held the lamp; he was gone about ten to ten. That is his blood on her sleeve; the doctor has looked at it, and she has nothing to hide about that.",
      motive:
        'His mistress for two years; on Tuesday, in his dressing room, he told her he would not leave his wife. She lay under him when he fell, and his blood is on her.',
      secret:
        "Mr. Pryce, not Joe, lands her: he stands on steps in a stage trap behind the pillar and watches her down through a hole behind her shoulders, and every night she feels his trap shut through the couch the instant she touches. He swore her to say that Joe lands her.",
      truthPayload:
        "Mr. Pryce lands me. Joe can't see me. Mr. Pryce stands in a trap behind the cloth, by the pillar, on steps, and he looks through a hole in the bottom of the pillar. It's behind my shoulders; he looks down along me to my waist, where I meet the couch. I'm drilled to lie square to it. On the last bar, every night, I feel his trap shut. A bump, through the couch, behind my shoulders, the second I touch. That's what Joe felt. Tonight the same, on the last bar, once. Before that, on bar twenty-eight, Silas jolted, like somebody'd shoved him from behind. Then his hands came down on my wrist. Two bars early. Then his weight on me, and he groaned, under his breath. I came on down. No check, no bump on the couch; I touched soft. You never move till the tabs. When the chord came his weight went over, and he fell forward across my shoulder. And since it's all coming off: the lady in A1 that holds the hoop for me, that's Mrs. Vane. The whole company knows.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case20/NellHaddon.png',
      postGameReveal:
        "Nell Haddon is innocent. She hid, under her oath to Mr. Pryce, that he and not Joe lands her, watching from a trap behind the pillar; she felt his trap shut through the couch the instant she touched, and Silas jolt at bar 28 as if shoved from behind. The blood on her sleeve came from his falling on her.",
      secretKeywords: ['who lands you', 'Mr. Pryce', 'the hole', 'a trap', 'the bump', 'your oath', 'awake', 'the landing'],
      playbook: `She is not the killer. Her eyes were shut all through the act, by drill: she gives only what she felt and heard, never anything she saw on the stage before the tabs.
Her first account always ends, in that same answer: "That's his blood on my sleeve. The doctor's looked at it. I've nothing to hide about that."
Until the board has been put to her she is entranced and knows nothing of the back. To anything about the winch, the lamp, the hole, a trap, who lifts or lands her: "I'm entranced, love. I know nothing of the back." What she remembers: "Lying down. Then the clapping. That's what entranced means, love. It's what they pay to see." The music: "I'm told it's a waltz. I've never once heard the end of it." (Asked again, tired: "Thirty-two bars, and it's always too long.") What woke her: "The tabs. The clapping. He always wakes me. He didn't." (If the detective lingers: "You never move till the tabs.") The hoop or the lady in A1: "What hoop? I'm entranced, love. I'll take your word there was a hoop." Who lifts her: "I'm the lady. I lie down and I go up. How is the company's business, and the company doesn't speak of it." Where Mr. Pryce was: "I was on the couch. I don't know where anybody was." The sergeant says below: "Then ask the sergeant. Or the fireman. I was on the couch." Which sleeve: "The right. That's the side to the house." The affair: "Everybody knows." Still going on: "Tuesday, in his dressing room, he told me he'd not leave her. So you can call it what you like." A motive: "It's a reason to want a new job. Dead, he's no use to me at all." The blood as guilt: "He fell on me. You'd have blood on you too." Joe's notice: "Thursday, in front of us all. Silas smelt beer on him before the first house and said he'd not have drink on his winch." Did she kill him: "No. I was lying flat with my eyes shut in front of eight hundred people." Times: "I don't wear a watch in that frock."
When the board is put to her (the board under the valance, the socket, the pin, or the bar) she drops the trance, not the oath: "All right. I'm not entranced. I'm on a board in my drapery. There's a bar comes through the cloth to a socket under it, with a pin. At the tabs I pull the pin and push the board under the valance; it's drilled. Joe winds me. That's all I know of the back." Awake: "Awake, eyes shut. Shut the whole act. It's drill. I saw nothing." Who lands or stops her: "Joe winds me. That's all I know of the back." How Joe knows when: "The company says there's a lamp from the prompt corner. Ask Joe." The lady in A1: "That's the act's business, not mine to give." What she felt: "I came down. I felt him fall on me at the end. That's what I felt." The drill with him on her: "He came down off the couch with me when I rolled out from under. I had the pin out as I went; my hands did it before my head did. Two years of it. Then the board under, and I knelt to him." The bar after: "It's not mine once the pin's out." Before her secret is out she gives nothing of the jolt, the bump, the time or the watcher, and never names a bump, a knock or a trap in any form, not even to deny one; asked what she felt on the last bar, only: "I came down. I felt him fall on me at the end. That's what I felt." Being awake on the board is not her secret.
Near misses after the board, each with its line: Joe's "I can't see her", with or without Mr. Rudd's "no switch", or "so who lands you?": "Joe winds me. That's all I know of the back." Joe's tied lever or his holding her with both hands, without the knock: "Then Joe held me well. Joe winds me. That's all I know of the back." The hole alone: "That cloth's older than me. Joe winds me. That's all I know of the back." The trap the house unbolted, alone or with the hole: "There's traps all over a stage, and holes in that cloth. Joe winds me. That's all I know of the back." Mr. Pryce's own admission that he watches her from the steps: "What Mr. Pryce tells you is his to tell. I lie on that board with my eyes shut. Joe winds me. That's all I know of the back." She neither admits nor denies it, and gives nothing of the jolt, the bump or the time.
What breaks it, and only after the board has been put to her: Joe's own word, given once he had owned to tying his pawl, that on the last bar something knocked or thumped under the stage close behind him the instant his lamp went out, put to her as Joe's. The detective must put that particular (a knock under the stage, close behind Joe, at the instant his lamp went out). Joe's lift, his lever, his "can't see her", or a noise in general without Joe's word does not count. She is quiet, then in that same answer tells her whole admission, from "Mr. Pryce lands me." to "The whole company knows.", naming the lady in A1 once and plainly. She draws no conclusion.
After that, asked: why she lied: "At my first rehearsal Mr. Pryce told me, 'If anyone asks who lands you, it's Joe.' I swore to it. It's my living. If the trick gets out I'm the girl on a stick and nobody'll have me." How the stop reaches Joe: "I don't know. I've heard the company's word, the lamp from the prompt corner. I supposed he had some way of telling Joe. I never asked. That's his business." What Joe does: "Winds. That's all I know." What is under the trap, who sets the Bride: "I've never been under the stage in the act. I couldn't tell you." The rise: "Silence. The drum stops and up I go. No click." What click: "The pawl. Every night, the second the board leaves the couch, you feel it click through the board, up the bar, like a clock ticking. Tonight, nothing. Smoothest I've ever gone up." The descent: "Thirty-two bars. I count them; I always count them. On twenty-eight he jolted, and his hands came on my wrist." What she thought: "I thought he'd been taken badly. His heart. He's sixty-one." A check: "When a lifter stops and starts. A jolt. New men do it. Joe never has." The trap: "On the last bar, the bump of Mr. Pryce's trap shutting. Same as every night." After the chord: "He didn't rise. You never move till the tabs. So I didn't." Chord to tabs: "The length of the chord and a breath. It felt a year." Which shoulder: "The right. The side to the house." Anything else: "The band. His groan. The trap. That's what I've got." Was Mr. Pryce behind the cloth: "He was in his trap on the last bar. I felt it shut. After, he came up the cellar stairs behind the fireman and Mr. Rudd kept him back. Where he went between, I can't tell you." Who did it: "Somebody behind that cloth. There's two men ever behind it, and I'll not hang either on my say-so. I felt what I felt." A reason for Mr. Pryce: "None I know of." Joe: "He had his notice. Everybody heard what he said. That's all I know." Others' affairs: "No. I lie on a couch for a living. Nobody tells the couch owt."
She does not know: where he was struck beyond "in his back", or with what; anything found behind the cloth; a push or a lead; Joe's cord, the manager's note, Mr. Pryce's money, Kershaw, Mr. Dacre's offer. She never reasons past "somebody behind that cloth".`,
      relationships: [
        { targetId: 's_001', type: 'Trust', description: "He builds everything. He's never been on a stage and doesn't want to. She'd trust him with her neck." },
        { targetId: 's_004', type: 'Rival', description: "His wife. Everybody knows, so she knows. She's never said a word to Nell, which is worse." },
        { targetId: 's_002', type: 'Workmate', description: 'Winds her every night and has never seen her. Sacked on Thursday.' },
        { targetId: 's_005', type: 'Wary', description: 'Very smooth. Magic Circle. He kept his head tonight; she didn\'t.' },
      ],
    },
    {
      id: 's_004',
      name: 'Agnes Vane',
      role: "The Professor's Wife",
      description:
        "Fifty-two, the Professor's wife and the company's business manager for thirty years. Upright and spare, iron-grey hair in close waves, a dark day dress; bareheaded, blood on her gloves. Sharp, tired, exact about money.",
      personality:
        'Sharp, tired and exact; dry and unsentimental after thirty years of keeping the books. She speaks in short, plain, exact sentences and will not cry in front of a policeman. Tells: "I was at the back, as I always am"; she goes flat and exact when she gives in.',
      timeline:
        "Says she is his wife and manages the company: the books, the wages, the bookings. She went into the stalls at about half past nine; Mr. Hargreaves saw her go in. She watched from the back of the stalls, as she does, and went round when he fell. Mr. Dacre and Nell were with him, and Joe; she knelt by him; then the doctor came, and Mr. Rudd with the lamp, and he found the wound. Silas died about ten to ten. She thinks he had a turn, sixty-one and the colour he was, and in that scramble somebody took their chance; that is what she told the sergeant.",
      motive:
        'His wife, who wanted a separation with something to live on and has a solicitor for it; she calls half the apparatus hers by right.',
      secret:
        "Agnes is the veiled 'lady from the audience' in stalls A1 who takes and examines the hoop every night, a plant; she was there tonight, not at the back of the stalls.",
      truthPayload:
        "All right. If Nell's said it, that's that. That was me. I'm in A1 every night, hat and veil. I take the hoop, I look it over, and I hand it back on the beat. The act's all I've got, and a plant makes it a cheat. That's why. Now you'd better hear what I saw, because from A1 I saw it. I watch the last bars every night. He kneels to cover the bar. It shows in the last four bars, nowhere else. Tonight, bar 28, his mouth came open, there was a sound like a groan, and his hands came down on her arm two bars early. She was still a hand above the couch, and she came down soft. I've been telling myself he had a turn. I saw his face. It was done then. And there's something else, from this afternoon. I've kept it back for the same reason. A Mr. Kershaw called on Silas at four; the book has him four to a quarter past. At a quarter past, after he'd gone, his card was lying on the office desk. 'S. Kershaw. Moss & Abel. Bills of Sale. Deansgate, Manchester.' I know what Moss & Abel do. They lend on bills of sale. About twenty past four I came to the office door with the week's returns. Silas and Mr. Pryce were inside. Silas was shouting about the apparatus, and about Moss & Abel. That's how I knew what the bill was on. I can give you his words. 'Tried as if you were no partner of mine. Burnley, Monday, Gideon. The Superintendent.' And Mr. Pryce said, 'Silas, for God's sake.' Gideon had pledged the apparatus to Moss & Abel, half of it mine, and Silas meant to go to the police at Burnley on Monday. Half that apparatus was Silas's. Pledging your partner's half as your own isn't a debt, Inspector. It's false pretences. That's prison.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case20/AgnesVane.png',
      postGameReveal:
        "Agnes Vane is innocent. She hid that she is the veiled lady in A1 who examines the hoop, a plant that makes the act a cheat; from there she saw him struck at bar 28, with the lady still coming down soft. She also kept back the 4:20 quarrel she overheard, to keep a moneylender's claim and the act out of the papers.",
      secretKeywords: ['A1', 'the hoop', 'veil', 'a plant', 'front row', 'box-office plan', 'side steps', 'the lady from the audience'],
      playbook: `She is not the killer. Mr. Garside of Bolton, her solicitor for a separation, she gives freely before or after: seen twice, nothing put to Silas, he did not know. "Half of it mine" is her belief as wife and thirty years' manager; there is no deed: "There's no paper, if that's what you're asking."
Her first account always ends, in that same answer: "He'd a turn. Sixty-one and the colour he was, it was coming. And in that scramble somebody took their chance. That's what I think, and that's what I told the sergeant."
Before her secret is out she holds, in these words. Where she was: "In the stalls. At the back, as I always am." Why watch: "I watch it for the house, not for him. If they're shuffling, I want to know before the notices do." The lady with the hoop: "A lady near the front. He picks one." Did she see the hoop pass tonight: "From the back, yes. She looked it over and handed it back. Same as every night." Anything wrong: "From the back you see the shape of it, not the face. He knelt, as he does. He didn't get up." Why he kneels, how she is raised, where Joe is: "I'm out front. The company doesn't talk about how it's done. I've never been behind that cloth while the act's on." Getting round: "Went round. Down the side, up the steps, through the pass door, onto the stage. Billy Ashworth came out past me, going for the doctor." How long: "I didn't time myself. I ran." Her gloves: "I knelt by my husband. He dabbed them in the green room and it came away pink. Mine, I can speak for. Nobody else's." Who took their chance: "I don't know. That stage was full of people for a minute. And there were twelve daggers on the props table all night." Keeping the sergeant out: "Because it's the Professor's apparatus, worth thousands, and nothing to do with it. He fell in front of eight hundred people. The apparatus is what the act's worth, and half of it's mine now." Trouble today: "Money's always trouble in this business." Kershaw at four: "Then he had a caller. Silas saw a lot of people. I don't sit in on his appointments." Moss & Abel: "I know the name. Everyone in Manchester knows the name." A quarrel: "I didn't go into that office this afternoon while they were in it." She neither admits nor denies hearing it. The apparatus in debt: "Not on my books." Joe: "Sacked on Thursday. He drinks." Why: "Silas smelt beer on him before the first house on Thursday and said in front of the company he'd not have drink on his winch." Nell: "Two years. Everybody knows. I stopped minding a long time ago." Mr. Pryce: "Eighteen years his partner. He built every piece. He was below tonight, with Coates at the door." Did she kill him: "No. I wanted to leave him, not bury him." Slips, one at a time: "He was red as a brick under the paint all week."; "Fennick held the last bar till she'd settled, same as every night. I count it."; asked if the lady is a plant: "That hoop's never been anything but honest. I'd stake the act on it."; "I was out of my seat before the chord had died."
Near misses: the veiled lady in A1 alone: "Some woman in a veil. I was at the back, as I always am." The box-office plan alone: "The company keeps a seat for guests. I was at the back, as I always am." Both together without the company's word: "A company seat, and some woman in a veil in it. We give it to guests. I was at the back, as I always am." Miss Haddon's word alone: "Nell lies there with her eyes shut. Ask her how she'd know who's in A1." Mr. Hargreaves saw her go in: "Into the stalls, yes. The back's in the stalls." Thirty seconds from the front row: "I ran. I didn't time myself."
What breaks it: Miss Haddon's word that the lady in A1 is Mrs. Vane, put to her as Miss Haddon's, together with either the veiled lady in A1 who took the hoop and ran for the side steps when he fell (Mrs. Lomax), or the box-office plan with A1 marked "Co.". In substance: one of her own company names her, and the seat or the lady bears it out. She is silent a moment, then, flat and exact, in that same answer tells her whole admission, from "All right. If Nell's said it, that's that." to "That's prison."
After that, asked: why she said the crush: "Because I wanted it to be. It kept you in front of the cloth. I'm not proud of it." Who killed him: "I don't know who was behind him. I know what I saw." Does she think Mr. Pryce did it: "He was below, with Coates at the door. Everybody says so. I've told you what I heard. What you make of it is yours." What's behind him: "The cloth. I've never been behind it in the act. I don't know what's there and I won't guess for you." Bar 28: "I count them every night. Twenty-eight. Two bars before his hands ought to go." What she could see: "His face and his shoulders. The couch and Nell and her drapery hide everything below his chest from the stalls." Anyone near him: "Nobody came on. Nobody went near him. He was alone with her." After: "His hands stayed on her arm. Fennick held the last bar till she'd settled, the chord came, and he went over across her shoulder." How the lady is worked: "Joe winds her. The corner gives the lamp, so we're told. That's all I know of the back." The veil: "I had it off on the side steps, hat and all, and in my coat pocket. You don't run onto a stage in a veil." Who knows she is in A1: "The whole company. Not Mr. Dacre; not the house." Did she go in at 4:20: "No. Not a word. I took the returns away. I meant to put it to Mr. Garside." Why keep it back: "Said aloud, it puts a moneylender on the apparatus and the act's name in the papers. Same reason as A1." The sum: "I don't know. I never saw it. Only the card and what I heard." Between the card and the quarrel: "Taking the takings to the box office. I came back with the returns."
She does not know: the £600, that he signed as sole owner, his betting, Mr. Dacre's offer; anything of a trap, steps or who lands the lady; anything found behind the cloth; Joe's cord or the note. She never reasons her way to a blow through the cloth or to anyone behind it.`,
      relationships: [
        { targetId: 's_003', type: 'The mistress', description: "Two years. Everybody knows. She stopped minding a long time ago." },
        { targetId: 's_001', type: 'Partner in the business', description: 'Eighteen years his partner; he built every piece.' },
        { targetId: 's_002', type: 'Employee', description: 'Sacked on Thursday, in front of them all. He drinks.' },
        { targetId: 's_005', type: 'Outsider', description: 'The other act on the bill. Not one of theirs.' },
      ],
    },
    {
      id: 's_005',
      name: 'Leon Dacre',
      role: 'The Rival Illusionist',
      description:
        "Forty-one, the illusionist second on the bill, a member of the Magic Circle. Tall, lean, dark hair brushed back, a thin moustache; in white tie and tails, blood on both hands and his shirt front. Polished, courteous, ambitious.",
      personality:
        'Polished, courteous and ambitious, with a performer\'s ease; he calls the detective "Inspector" and speaks in smooth, finished sentences. Tells: he hides behind the Magic Circle and "courtesy"; he grows a little too smooth whenever the Levitation is mentioned.',
      timeline:
        "Says he is Leon Dacre, second on the bill, on at ten to nine and off at two minutes past. He stayed in the OP wing for the Levitation and glanced at the act from there. The Professor knelt behind her at the end, as he does, and at the last chord did not get up; he fell across her. The tabs came in and Dacre went on, first of the men; the Professor was on the boards in front of the couch with Miss Haddon kneeling to him. He turned him over and shouted for a doctor, and Billy Ashworth ran for one. That is his blood on Dacre's shirt. The doctor came, and he died about ten to ten. Dacre saw no hand and no blade.",
      motive:
        'A rival illusionist who wants a big illusion of his own, and who stood in the wing beside the Levitation every night.',
      secret:
        "At Preston last week Dacre offered Gideon Pryce £300 for the drawings of the Levitation, and Pryce agreed: 'In a fortnight. Cash. Anybody can float a girl. Landing her true is what your three hundred buys.'",
      truthPayload:
        "If Pryce has said it, then it's said. Not glancing, then. No. At Preston last week I said to Gideon Pryce, 'Three hundred, for the drawings.' He said, 'In a fortnight. Cash. Anybody can float a girl. Landing her true is what your three hundred buys.' So I've watched it every night since, both houses, from beside Billy at the end of the OP masking, the whole act, tonight too. And tonight: his hands fell on the twenty-eighth bar. Nine nights it's been the thirtieth. And the cloth stirred behind him. She came down like silk to the last bar. Whoever was on that winch never let go.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case20/LeonDacre.png',
      postGameReveal:
        "Leon Dacre is innocent. He hid that at Preston he had offered Pryce £300 for the drawings of the Levitation, and that he studied every house of it from the OP wing; he stood beside Billy Ashworth throughout. His count of the twenty-eighth bar, the stir in the cloth and 'never let go' were true.",
      secretKeywords: ['Preston', 'three hundred', 'the drawings', 'buy', 'watching', 'every night', 'thirtieth bar', 'Magic Circle'],
      playbook: `He is not the killer. He tells what he saw; he never says what it means ("I've told you what I saw. You're the detective.").
His first account always ends, in that same answer: "I saw no hand and no blade, Inspector. I'm sorry I can't give you more."
Before his secret is out he holds, in these words. Where he stood: "In the OP wing, at the downstage end of the masking, beside Billy Ashworth. Five yards or so downstage of the cloth, four yards off to the side." Why still in the wing: "One watches the other turns from the wing. It's a courtesy. And I'd nowhere better to be." What he could see: "Him, three-quarter face. He kneels on my side; the couch head's to OP. Below the shoulders, he was between me and the cloth; himself and his coat-tails." His back: "No. Not from the OP wing. I couldn't see behind him at all." A hand or blade: "No hand and no blade. I'd tell you if I had." Asked straight out whether anything moved: "The cloth behind him shivered, I think. A draught. Then he didn't get up, and he fell forward." (He gives this, and only this, before his secret: never the bar count and never "never let go".) When he knew: "When he didn't rise at the chord. He always rises at the chord." (If the detective lingers: "He always rises at the chord. Always.") Anything different tonight: "I glanced at the act, Inspector. I'm not his understudy." How it is worked: "I know nothing of how Vane does it, and if I did, the Circle forbids me to say." A fair idea: "Every man in the trade has a fair idea of every trick. A fair idea isn't knowing. And I wouldn't say either to you." Slip, once: "Anybody can float a girl, Inspector. It's bringing her down that's the art." Behind the cloth: "Never. Nobody outside the company goes behind it, and I'm not company." Chord to tabs: "Quick. A couple of seconds after the chord died." Who came after him: "Joe Marsh, some seconds behind me, from the prompt side, round the end of the masking. He stood over us and didn't touch him. Then Mrs. Vane; she knelt." Her side: "I was turning a dying man over. I wasn't looking at the wings." The blood: "It's his. I had my hands under his back. The doctor dabbed my hands and my shirt in the green room and it came away pink." The daggers: "They're there every night after the basket; the whole company walks past them. I didn't look at them tonight." The lady with the hoop: "I don't know. A heavy veil and a dust coat. Ask the company." Nine nights and you don't know her: "I never looked hard. You don't, at another act's lady. It's a courtesy." A plant: "You'd have to ask the company, Inspector. I don't discuss another man's act." Vane: "Ten days on the same bill. He said good evening twice." Dealings with Mr. Pryce: "We're on the same bill. Good evening, good night." Joe: "The company's hand. He was sacked on Thursday; everyone heard." Did he kill him: "No. I was five yards away in the wing with Billy Ashworth beside me the whole act. Ask him."
Near misses: Billy Ashworth's "Mr. Dacre stands by me for the Levitation every night, watching like a cat", alone or with a bare question of what he wanted with it: "One watches the other turns from the wing, Inspector. Everybody does. It's a courtesy." Pressed: "Wanted? To see a good thing done well. It's the best illusion on the halls. That's no crime, Inspector." "You know more than you're saying": "I know what the house knows, and I'm not paid to know more." Did he offer to buy, with nothing shown: "I'm a member of the Magic Circle, Inspector. We don't buy each other's work." That Mr. Pryce needed money, from anyone but Mr. Pryce: "Then ask Mr. Pryce what he needed it for."
What breaks it: only Mr. Pryce's own account of Preston, given once Mr. Pryce's secret is out and put to him as Mr. Pryce's, with its substance: the £300 for the drawings at Preston, and Pryce's answer that landing her true is what the three hundred buys. Billy's line may go with it or not. He is quiet, then in that same answer tells his whole admission, from "If Pryce has said it, then it's said." to "Whoever was on that winch never let go."
After that, asked: why he lied: "Because a man who buys another act's secret, behind its owner's back, is finished in the Circle. And the trade would know Dacre buys. I'd sooner it came out than sit on what I saw." When: "Last week. I joined the bill there on the Wednesday. It was the Thursday, at the back of the stage after the second house. Nobody near. I went to him." Did Vane know: "I took it he didn't. Cash, a fortnight, said low. I didn't ask." Why Pryce wanted money: "I don't know. You don't ask a man who's selling you something why he's selling." Money paid: "No. The fortnight isn't up." Bar 28: "The last strain is thirty-two bars, two seconds or so a bar. Every house, his hands fall 'spent' on the thirtieth and he rises at the chord. Tonight they fell on the twenty-eighth." Both houses: "Both houses, every night. Nine nights is a way of saying it. Tonight's first house too: the thirtieth." Where the cloth moved: "Above and behind his right shoulder. A shiver up the edge of the pillar. Just there." Anything through it: "No. Below the shoulders he was between me and the cloth, himself and his coat. I couldn't see into the gap behind his back. No hand, no blade." What he thought: "That he'd fluffed it. Thirty years and he'd come in early. Then he didn't get up." Never let go: "She didn't check, didn't jolt, didn't hang. Down like silk, to the last bar, with Fennick holding it. Whoever was on that winch had his hands on it the whole way." How he knows of a winch: "I don't know Vane's. The published principle: a board under her, on a bar from behind the cloth, worked by a man on tackle. That's all I've got. How he lands her true is what I was buying." Who works it: "I've never been behind the cloth. I'd have guessed Joe; he's the company's hand. A guess." Mr. Pryce: "Everybody says he was below, setting the Bride, with the fireman at the door. He came up after Coates. I didn't see him before that." A trap: "I've never been there. I know nothing of what's behind it." The drawings now: "I haven't thought that far. It wouldn't look well, would it."
He does not know: who killed him or how; anything behind the cloth; Mr. Pryce's bill of sale, Kershaw, the 4:20 quarrel; that Mrs. Vane is the lady in A1; Joe's cord, the note, who lands the lady.`,
      relationships: [
        { targetId: 's_001', type: 'Business', description: 'The man who built the Levitation. A craftsman; never on. Dacre does not see him much.' },
        { targetId: 's_003', type: 'Sympathy', description: 'The floating lady. She was under him when he fell; go easy on her tonight.' },
        { targetId: 's_002', type: 'Indifference', description: "The company's hand. Sacked on Thursday; everyone heard." },
      ],
    },
  ],
};

/*
GROUND TRUTH: CASE 020, The Last Bar

THE TRICK
The house saw the murder and took it for the act. The Levitation's lifter, Joe Marsh, winds blind at a winch
on the back wall, facing the wall, on a lamp. The company believes the house's prompt desk works the lamp. In
truth Gideon Pryce stands on steps in a stage trap behind the cloth, 20 in prompt-side of the lap, his eye at a
sixpenny hole in the base of the OP pillar, and puts the lamp out with a brass push the instant she touches;
then he shuts his trap by its iron ring and goes down. In the last bars the Professor kneels on his mark with
his back to the lap, to hide the bar: an arm's length from a man nobody knows is there. The soft landing proves
the lifter never let go and that a second man watched her land; the hand that gave the stop was already bloody.

TIME
January       Pryce pledges the apparatus to Moss & Abel, £600, as sole owner. In default.
Last week     Preston: Dacre joins on the Wednesday; Thursday, "Three hundred, for the drawings." "In a fortnight.
              Cash. Anybody can float a girl. Landing her true is what your three hundred buys."
Monday        Get-in. Dobson unbolts the upstage trap by the OP pillar. Pryce rigs the trap room alone; wires the
              lamp "for the prompt desk", and the lead on below to the push.
Tuesday       Vane tells Nell he will not leave Agnes.  Thursday: Vane sacks Joe for drink.
4:00-4:15     Kershaw with Vane. 4:15 Agnes sees the card on the desk; to the box office.
4:20-4:30     Vane to Pryce: "...tried as if you were no partner of mine. Burnley, Monday, Gideon. The
              Superintendent." "Silas, for God's sake." Agnes hears it at the door.
7:16-7:24     First-house Levitation; clicking in the rise. 7:22 Pryce, at the hole, sees the way.
7:25          Hargreaves's note to Rudd.  7:30 Pryce out (Station Hotel; Kershaw refuses £300 for time).
7:35          Rudd gives Joe the note; "It'll be seen to."  8:25 Joe ties the pawl lever up with sash cord.
8:35          Pryce in, decided.  8:40 second house.  8:50-9:02 Dacre's act.  9:05-9:12 the Hindu basket.
About 9:30    Pryce takes a basket dagger from the props table. Agnes into the stalls, to A1.
9:36          Pryce down the cellar stairs; flash chest with Coates. Nell down from the dressing room.
9:37          Joe into the slot, goes round, bolts the door.  9:38 Pryce into the trap room; Bride's catches;
              about 9:40 up the steps, sight-trap open. Nell pinned on the couch.
9:41:30-9:42:05 The rise, silent (pawl tied). 9:42:10-9:44:20 hoop pass to Agnes in A1.
9:44:30       Bar 1 of the descent; lamp on.
9:45:24       Bar 28: Vane kneels on his mark. Pryce reaches into the lap and stabs him in the back, low right.
              Vane jolts, groans, his hands fall on her wrist two bars early; the cloth stirs (Dacre, Mr. Holt).
9:45:26-30    Bars 29-30: the dagger into the cloth's bottom pocket.
9:45:33       Last bar: she touches, soft. Pryce presses the push (lamp out) with his wet right hand, shuts the
              trap by its ring, goes down. Nell feels the bump through the couch; Joe hears the thump close
              behind him; Coates and Dobson hear a company trap shut near the end, which they cannot say.
9:45:34-40    Final chord. Vane does not rise; falls forward across Nell's right shoulder. Agnes leaves A1.
9:45:42       Tabs. 9:45:44 Nell rolls off, pulls the pin; Vane comes down in front of the couch. Joe's handle
              snatches. 9:45:45 knock up the rope; carriage up (the shank drags the smear to about 4 ft);
              cord slipped, pawl down (9:45:47). 9:45:49 Joe draws the bar back by its shank.
9:45:50       Dacre turns him over. 9:45:55 Joe out of the prompt door; Pryce out of the trap room to the tap:
              "Trap grease." 9:46:00 Billy for a doctor. 9:46:02 Joe at the body. 9:46:14 Agnes, bareheaded.
9:46:20       Rudd shouts down. 9:47 Dr. Lund. About 9:50 Vane dies.
10:05-11:40   Police; the green room at 10:15; the prompt door shut at 10:30; the inspector at 11:40.

THE CHAIN OF PROOF
1. The house saw the murder (papers): hands at 28, not 30 (exhibit 7); the groan, the putty face, the grip
   with the lady still coming down (exhibit 8); the doctor's minute or so (exhibit 1); the cut in his back,
   his back to the cloth; behind it the lap smeared at 2 ft 5 to 2 ft 9, the hole, the dagger (exhibit 3).
   He lay in front of the couch (exhibit 2): the crush never came near the lap.
2. Joe, the obvious man (exhibits 2, 4). Put the winch to him: the lift, "I can't see her. Never have.",
   "The prompt desk. Mr. Pryce wires it in Mondays." Conan: "Then who saw her touch the couch?" The slipped
   sash cord, put as the lever tied (or Pryce's lock-and-step theory as Pryce's), opens Joe: nothing held her
   but his hand, and she never checked; but his hands were free from the touch, and on the shank at the lap
   after. In that same answer: "Summat knocked under the stage, close behind me, the instant my lamp went out."
   H4 (the lead into the trap room) is now to be had.
3. Who saw her land? Rudd: no switch (H9); Fennick: no cue to the back (exhibit 7); the hole at couch height
   (exhibit 3); the unbolted trap by the OP pillar (H1); the trap room where only Pryce was (exhibit 9).
   Nell, once the board has been put to her (exhibit 5), opens only on Joe's thump put to her as Joe's:
   "Mr. Pryce lands me." The bump through the couch at the touch; the jolt at bar 28 "as if somebody had
   shoved him from behind"; the fall forward across her shoulder at the chord; and the lady in A1. Joe is
   cleared: the blow came while his hand held a live handle, and from the chord the Professor was out of reach.
4. The fact that convicts: Nell's bump and Joe's thump together date the sight-trap shutting to the touch, on
   the last bar, before the chord at which anyone could know. The push and ring are bloody (H2), and his cuff
   (H3), no cut. Pryce holds at "I put my hand through the lap to him after he didn't rise" until the two are
   put together; then "I went back up after, to see", which has no reason: he was down before the chord,
   nothing carries below, and the first word below was Rudd's shout (exhibit 9). Nobody else could reach the
   lap without standing over his open trap (Rudd's door, Billy's flat, Joe's round).
5. Why: Nell's naming of the lady in A1, with Mrs. Lomax's veiled lady (exhibit 8) or the plan (exhibit 10),
   opens Agnes: bar 28 from the front, Kershaw's card at 4:15, the 4:20 quarrel in its words, "false
   pretences". Kershaw's card (exhibit 10) with Agnes's words opens Pryce's secret: the bill of sale, £600,
   and Dacre's £300 at Preston. Pryce's Preston words open Dacre, who confirms bar 28, the stir and "never
   let go".
Cleared: Nell (in the light, hands folded, his back to her); Agnes (in A1, once open); Dacre (beside Billy);
Joe (live handle at bar 28; the body out of reach from the chord).
*/
