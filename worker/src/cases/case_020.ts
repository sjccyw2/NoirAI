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
      `Dr. Lund's note.\nOne stab wound from a narrow blade, in the back low on the right, below the last rib, rising about four inches.\n"Such a wound would drop a man within a minute or so. He could not have stood making passes and knelt with it."\nThe cut in the tail coat lines up.`,
      `The sergeant's notes.\nHe lay in front of the couch when the company reached him.\nGreen room, 10:15: the doctor's wet handkerchief came away pink from Miss Haddon's right sleeve and hem, Mr. Dacre's hands and shirt front and Mrs. Vane's gloves; black from the winch grease on Mr. Marsh's hands and cuffs. He will not say what is under it.`,
      `The backcloth, from behind.\nThe lap, a 4 in overlap at the edge of the OP pillar behind the couch's head: on its inner edge a brown smear from 2 ft 5 in to 2 ft 9 in, and a fainter drag above it to about 4 ft.\nIn the pillar's base, 20 in towards the prompt side, a small round hole at couch height, the cloth round it clean.\nIn the cloth's bottom pocket, a foot from the lap towards the prompt side, a basket dagger, 12 in blade, nearly clean.`,
      `The winch.\nOn the back wall, 8 ft from the cloth, its handle to the wall. Its rope runs to a carriage at the head of a frame behind the lap; the bar is drawn back off the lap, smudged brown along the shank.\nThe pawl is down on the ratchet; sash cord hangs slipped from its lever.\nA hooded lamp over the winch; its flex runs along the wall to a junction box on the prompt masking flat.`,
      `The couch. Under the valance, a padded board with a steel socket, the pin beside it. The Professor's painted mark behind the scroll head, 14 in from the cloth.`,
      `The clicking.\nHargreaves's note of 7:25 to Mr. Rudd: "...the machine in the Levitation is heard all over the circle. It must be stopped for the second house."\nRudd gave it to Marsh at 7:35, who handed it back: "It'll be seen to."\nEthel Brierley, circle usherette: clicking in the rise at the first house; none at the second.`,
      `Cyril Fennick's statement.\nHis hands fell at bar 28, not bar 30 where they fall every night.\n"She came to rest on the last bar, soft; no check, no bump. From the pit I can't see under her; I see her stop. I hold the last bar till she's settled. I give no cue to the back."`,
      `From the house.\nMr. Ainsworth, A7: "He gave a sort of groan. We thought it was the strain."\nMrs. Lomax, D4: "His face went the colour of putty and he took hold of her arm, her lying there with her hands folded, still coming down." The veiled lady in A1 took the hoop and ran for the side steps when he fell.\nMr. Holt, circle: "The temple wall behind him stirred."`,
      `Statements from below and the wings.\nCoates, the fireman, and Dobson, the carpenter, at the trap-room door: Pryce went in at 9:38; nobody else in or out. Near the end of the waltz one of the company's traps shut overhead, as most nights; which, they cannot say. None after. Pryce came out once, after the act, and rinsed his hands at the tap: "Trap grease."\nAlbert Rudd, at the prompt desk: Joe went in at 9:37 with his hand lamp; nobody used the door till he came out just after the tabs. Tabs in at 9:45:42. Seeing the blood, he shouted down the stairs: "Coates! Up here! The Professor's down!" Pryce came up after Coates and was kept back.\nBilly Ashworth, OP hand: "Mr. Dacre stands by me for the Levitation every night, watching like a cat." Tonight, until the tabs.`,
      `Papers.\nThe stage-door book: "Mr. Kershaw for Prof. Vane 4.0, out 4.15"; "Mr. Pryce out 7.30, in 8.35"; no other caller.\nIn Vane's stage waistcoat, a card: "S. Kershaw. Moss & Abel. Bills of Sale. Deansgate, Manchester." On the back, in his hand: "Burnley. Mon. Supt."\nThe box-office plan of the stalls: A1 marked "Co."`,
    ],
    backgroundStory:
      "The Lyceum, Hollinbridge, a Lancashire cotton town, Saturday 17 March 1934, the second house: \"Professor Vane's Temple of Enchantment\", a touring illusion company, on the last night of a week's booking. The house: 800 seats, 480 in the stalls and 320 in one circle; no gallery and no boxes; the circle front is 18 ft above the stage. The bill: twice nightly, first house 6:20 to 8:20, second house 8:40 to 10:10. Leon Dacre's act is second on the bill. The Hindu basket, with its twelve daggers, comes earlier in the company's programme; after it the two Temple Maidens lay the daggers on the props table in the prompt wing, which the whole company passes. The Levitation is second to last; the finale, The Vanishing Bride, goes down a trap downstage centre. The music: the Lyceum's pit band, led by the company's musical director, Cyril Fennick. The rise is done in silence: the drum roll stops. The descent is the last strain of the waltz, 32 bars at about two seconds a bar; Fennick follows the lady down with his stick and holds the last bar until she has settled; then the final chord. Stage directions are the actor's, facing the house: the prompt side, where the Lyceum's stage manager has his desk, is stage left; OP, the opposite side, is stage right. The set, as the house sees it: a painted backcloth, an Egyptian temple with three pillars, across the back of the stage; in front of it, centre, a couch parallel to the cloth, its upstage edge 2 ft from it, its head to OP; the couch top is at 2 ft, the head has a carved scroll 3 ft 6 in high, and the valance reaches the stage. The Levitation, as the house sees it: the lady lies on the couch, entranced; she rises in silence; the Professor passes a hoop over her, steps down to the front row and hands it to a lady from the audience to examine, who hands it back; she comes down on the last strain of the waltz; in the last bars the Professor steps upstage of her head and kneels behind her; his hands fall, \"spent\"; at the final chord he rises and wakes her. Behind the backcloth is the company's apparatus: nobody outside the company is allowed to see it, and the company does not speak of it. Behind the cloth is a dark space across the stage; the door into it is in the prompt-side masking flat, 6 ft from the prompt desk. Nothing flies during the act. Below: the cellar stairs come up into the prompt wing beside the stage manager's desk; from the stairs to the prompt wing is about 30 seconds. Under the stage is the company's trap room, a canvas enclosure with one canvas door, which holds the Bride trap; house men do not go inside it, by Mr. Pryce's rule. Beside its door are the fire buckets with their tap and the flash-powder chest for the finale, where the licence keeps the fireman while the stage works; the house carpenter sits beside him at the house's stage-lift winch; from the trap-room door to the tap is a few steps. Nothing said on the stage can be heard in the cellar under the band and the house. From the front of the stalls through the pass door and onto the stage is about 30 seconds. The stage door has a keeper and a book. The people: Professor Silas Vane, 61, the dead man, thirty years on the halls, the Levitation his show; Gideon Pryce, 55, his partner for eighteen years and the builder of every illusion, who has never been on a stage and who during the Levitation, the company understands, is below in the trap room setting the Bride; Joe Marsh, 34, the company's stage hand for six years; Nell Haddon, 27, billed as \"Mademoiselle Céleste\", the floating lady and the girl in the Hindu basket; Agnes Vane, 52, the Professor's wife and the company's business manager; Leon Dacre, 41, illusionist, second on the bill, a member of the Magic Circle. Others, not suspects: Cyril Fennick, the company's musical director; Albert Rudd, the Lyceum's stage manager this week; Tom Coates, the fireman; Wilf Dobson, the house carpenter; Billy Ashworth, the OP hand; Harold Hargreaves, the manager; Ethel Brierley, the circle usherette; the stage-door keeper; the two Temple Maidens and their dresser; Dr. Lund, a doctor who was in the stalls; Sergeant Platt; Mr. Kershaw, the caller in the stage-door book. Known backstage: on Thursday the Professor gave Joe Marsh a week's notice in front of the company, ending tonight, and Joe said: \"You'll want me before I want you.\" Nell Haddon has been the Professor's mistress for two years: \"Everybody knows.\" The night, as all of them know it: at about 9:40 the Levitation began. At the final chord the Professor, kneeling behind the lady as the house had seen him do all week, did not rise; he fell forward across her shoulder. At 9:45:42 the stage manager brought in the tabs, the front curtains, and the house clapped. When the company reached him he was lying on the stage in front of the couch. Miss Haddon, Mr. Dacre, Mr. Marsh and Mrs. Vane went to him; Mr. Dacre turned him over and called for a doctor; Billy Ashworth ran through the pass door for one. Mr. Rudd shouted down the cellar stairs: \"Coates! Up here! The Professor's down!\" Mr. Pryce came up after the fireman, and in the wing Mr. Rudd said: \"Keep back, Mr. Pryce, the doctor's with him.\" Dr. Lund came up from the stalls at about 9:47 and found a stab wound in his back, Mr. Rudd kneeling beside him holding a hand lamp. The Professor died at about 9:50. From then Mr. Rudd held the company in the wing, and the manager dismissed the house, keeping stalls rows A to E, and anyone who had seen something, in the foyer for the police. Sergeant Platt and a constable came at 10:05. At 10:15 the clothes of those who had gone to the body were looked at in the green room, one at a time; Mr. Pryce had not gone to the body, and waited in the manager's office with the constable. At 10:30 the sergeant went to the prompt door; Mr. Pryce and Mrs. Vane asked him not to go behind (\"the Professor's apparatus, worth thousands, and nothing to do with it; he fell in front of eight hundred people\"), and he set a constable on the door and left the back to the county detective. The sergeant's summary, which all five have been told: at the close of the Levitation the Professor, kneeling over the lady as the house had seen him do all week, did not rise at the end of the music, and fell forward. The tabs came in. Miss Haddon, Mr. Dacre, Mr. Marsh and Mrs. Vane went to him; Mr. Dacre turned him over and called for a doctor. Dr. Lund found a stab wound in his back. No weapon was found on the stage. Mr. Pryce was below the stage in the company's trap room, with the fireman at its door. The company asks that the apparatus behind the cloth be left to the county officer. The state of things at 11:40, when the detective, an inspector, arrives from the county: a constable on the prompt door, which nobody has opened since the police came; nobody has searched behind the cloth; Dr. Lund is in the building at the sergeant's request; stalls rows A to E and those who saw something are kept in the foyer; the company is in the wing. The Professor's body is no longer on the stage; a chalk outline in front of the couch marks where he lay. None of the five suspects has been told of anything found behind the cloth, or of when the blow was struck. The stage-door book's \"no other caller\" means that no stranger came in after 4:15. WHAT YOU HOLD BESIDES. The facts below come from the house men, the doctor and the sergeant. NONE OF THEM IS PRINTED ON ANY EXHIBIT IN THE CASE FILE: never tell the detective that any of them is in an exhibit or in the case file; say whose word it is. Give each only when the detective asks the question beside it, in these words, and, where a condition is given, only once that condition is met; until then give the 'before that' answer and nothing more. (1) Asked about the traps, or the floor behind the cloth: Wilf Dobson, the house carpenter: \"The company had the upstage trap by the OP pillar unbolted on Monday. Their business.\" Asked which trap Coates and Dobson heard shut near the end of the waltz, or when: Dobson: \"Couldn't tell you which, from the door. Their traps knock about under there all evening. One went near the end, same as most nights. Ask the company.\" Coates says the same. Neither can put it to a bar, or say whether it was before or after the chord; pressed: \"Ask the company.\" (2) The trap by the OP pillar and what is under it. Only once one of these stands in the notes: Miss Haddon has told the detective \"Mr. Pryce lands me\"; or Mr. Pryce has admitted that he stands on steps under that trap; or you have already given where the lamp's lead goes (fact 4). Then, asked about that trap or what is under it: \"It lifts from below. Under it, fixed wooden steps with a hand-rail go down into the company's trap room. A man on those steps has his head and shoulders above the stage, and his eye comes level with that hole in the pillar. There's a brass push on the head of the steps, at the right hand, and an iron ring on the underside of the trap to pull it shut. Both have a brown smear on them. Dr. Lund wet his handkerchief and tried each: pink, both.\" (The doctor made the test at the detective's request, after 11:40.) Before that, asked about that trap: \"It lifts from below, into the company's trap room. House men don't go in there, and nobody has been down to look yet.\" (3) Mr. Pryce's clothes or hands. On the same condition as fact 2; then, asked: \"Mr. Pryce's dustcoat is brown drill. There's a darker mark on the right cuff, on the inside. Dr. Lund's wet handkerchief came away pink from it. No cut or graze on either of his hands.\" (The doctor made the test at the detective's request, after 11:40.) Before that: \"He didn't go to the body. His clothes haven't been looked at.\" (4) Who puts out the lamp, or where the lamp's lead goes beyond the junction box. Only once Joe Marsh's secret is out (he has told the detective that he tied the winch's pawl lever up) AND the detective has asked who puts out the lamp; what Joe said about the lamp before his secret came out does not count. Then: \"The lead goes on from the junction box down through the floor, along the joists, into the company's trap room.\" Before that, asked where the lead goes: \"It runs to the box on the prompt flat. Past that it's under the boards.\" (5) Asked about the dagger, the Hindu basket or the props table: \"The basket held twelve daggers, real steel, sharp in the point. After the basket the two Temple Maidens lay them on the props table, which the whole company passes. Nobody counts them. Eleven are on the table now.\" (6) Asked about Kershaw, his card, or the 4:00 caller in the stage-door book: \"A bills-of-sale man from Manchester. He called on the Professor at four and left at a quarter past. That's all we have of him.\" You have no statement from Kershaw and no word on the law of a bill of sale. (7) Asked about marks on the rope, or whether a lifter could land her by a mark: hemp line stretches with the damp, so a lifter cannot trust a mark on his rope. (8) Asked about boxes, a gallery, or where else the stage can be seen from: there are no boxes and no gallery. (9) Asked who works the lamp, whether the prompt desk has a switch for it, or what Mr. Rudd says of the lamp: Mr. Rudd: \"No switch at my desk for their lamp. Their man asked me for nothing on Monday.\" And nobody but Mr. Rudd was in the prompt corner during the act. (10) Asked when Mr. Pryce came out of the trap room or washed: Coates saw Mr. Pryce rinsing his hands at the tap \"about the end of the act\". He did not time it. Give no clock time for it, and say nothing of when Mr. Rudd shouted down beside it; asked when Mr. Rudd shouted down, you have nothing beyond exhibit 9. (11) Taken off the exhibits at the trim, and like the rest NOT PRINTED ON ANY EXHIBIT: give each when asked, saying whose word it is. Dr. Lund: the blade was about an inch wide; the wound rose through the liver to the great vein behind it; much bleeding within, little without; such a wound kills within a few minutes. Mr. Rudd knelt by the doctor with a hand lamp, and the doctor's handkerchief came away pink from his knees. The lap runs from 1 ft to 7 ft up. The slot behind the cloth is 30 ft by 8 ft, the cloth hanging 8 ft in front of the back wall. The door into the slot, in the prompt masking flat, has its bolt on the inside; the OP flat that closes the other end of the slot is screwed down to the stage. The manager's note in full: \"Stage Manager. Please tell Prof. Vane's people the machine in the Levitation is heard all over the circle. It must be stopped for the second house. H.H.\" Mr. Rudd kept it on his desk after showing it to the company's man, and gave it to the sergeant. Mr. Hargreaves, the manager: a circle patron complained of a \"clicking machine\" in the silent rise at the first house; Saturday's circle is full and quiet, weeknights it is not. Mr. Holt, circle, also said: \"In the rise you could have heard a pin drop.\" Mr. Ainsworth added of the groan: \"it's meant to take it out of him.\" Coates and Dobson: Mr. Pryce came down the cellar stairs at about 9:36 and looked over the finale's flash charge with Coates before he went in at 9:38; when Mr. Rudd called down, Coates went up the stairs and Mr. Pryce after him. Mr. Rudd: nobody but Joe used the prompt door until the police. Mr. Fennick: \"I follow her down with the stick.\"",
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
          line: "Under the valance, boss: a padded board, steel socket, pin. His painted mark behind the scroll, 14 inches from the cloth.",
          photo: 'scene/clue-5.png',
        },
        {
          clue: 1,
          yaw: -20,
          pitch: -52,
          label: 'Where he lay',
          line: "The chalk, boss: he lay here, in front of the couch, when the company reached him. The sergeant's notes have it.",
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
        { name: 'The chalk outline', detail: 'A chalk outline in front of the couch, nearer its head. The body has gone. No blood on the boards there.' },
        { name: 'The backcloth, from the front', detail: "The painted temple, three pillars, its foot on the boards 2 ft behind the couch; the OP pillar behind the couch's head. Paint and canvas." },
        { name: 'The tabs', detail: 'The front curtains, crimson plush, in since the end of the act. Nothing about them that helps.' },
        { name: 'The prompt corner', detail: "Mr. Rudd's prompt desk, the cellar stairs beside it; the door behind the cloth 6 ft off. Never say what works the company's lamp." },
        { name: 'The props table', detail: "In the prompt wing, the Hindu basket beside it. On its cloth lie the basket's daggers: eleven of them, real steel, sharp in the point." },
        { name: 'The OP wing', detail: 'Stage right: tall black masking flats from the cloth line about 16 ft downstage; the OP wing at their end, empty now.' },
        { name: 'The Bride trap', detail: 'A square trap downstage centre, shut, where the Vanishing Bride goes down at the finale. Nothing about it that helps.' },
        { name: 'The stage floor', detail: 'Worn, dark boards, a little dusty. Apart from the chalk, nothing on them that helps.' },
        { name: 'Overhead', detail: 'Borders, battens and the grid. Nothing hangs low, and nothing flew during the act.' },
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
          line: "The lap, boss: smeared brown, 2 ft 5 to 2 ft 9. A clean hole twenty inches along. Dagger in the pocket.",
          photo: 'scene2/clue-3.png',
        },
        {
          clue: 3,
          yaw: -82,
          pitch: -8,
          label: 'The winch',
          line: "The winch, boss, handle to the wall. Pawl down; sash cord hanging slipped from the lever. The bar's drawn back, smudged brown.",
          photo: 'scene2/clue-4.png',
        },
      ],
      extras: [
        { name: 'The frame and the carriage', detail: 'An upright frame a foot behind the lap, a pulley at its head, the counterweight box in it; the carriage at the top.' },
        { name: 'The lamp and its flex', detail: 'A hooded lamp over the winch, unlit; flex along the wall to a junction box by the door, then under the boards. Never say where.' },
        { name: 'The door', detail: 'The door in the prompt masking flat, shut, its bolt on the inside. A constable on the far side since 10:30.' },
        { name: 'The OP flat', detail: 'The flat closing this end of the slot, screwed down to the stage. Nothing more about it that helps.' },
        { name: 'The back wall', detail: 'Old brick painted a dirty cream, 8 ft behind the cloth, old pipes along its top; the winch is fixed to it.' },
        { name: 'The back of the cloth', detail: 'Raw, patched canvas, the back of the temple, its bottom pocket along the foot on the stage. Nothing else on it that helps.' },
        { name: 'The floor behind the cloth', detail: 'Plain worn boards, dusty and dark. What is under them, and whether any lifts, is for the carpenter. Never say if there is a trap.' },
        { name: 'Below the stage', detail: "The company's trap room is down there. It is not part of this walk, and nobody has been down. Never say what is in it." },
        { name: 'The light', detail: "No light back here but what we carry, boss: dark end to end, and up into the grid." },
      ],
    },
  ],
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    panels: [
      {
        image: 'finale/w3h8k-1.png',
        caption: 'Sole owner.',
        say: 'In January Gideon Pryce pledged the partnership\'s apparatus as sole owner. At twenty past four Vane told him: Burnley, Monday, the Superintendent.',
      },
      {
        image: 'finale/w3h8k-2.png',
        caption: 'An eye at a hole in the pillar.',
        say: "Every night Pryce stood in a trap behind the backcloth, his eye at a hole in the pillar. When the lady touched, he put out the lifter's lamp.",
      },
      {
        image: 'finale/w3h8k-3.png',
        caption: 'Bar twenty-eight.',
        say: 'At bar twenty-eight Vane knelt, his back to the cloth. Pryce reached through the overlap and struck. The house took the groan for the strain.',
      },
      {
        image: 'finale/w3h8k-4.png',
        caption: 'The last bar.',
        say: "On the last bar she touched. With a wet hand he put out the lamp and shut his trap. Nell felt it; Joe heard it. Then he washed.",
      },
      {
        image: 'finale/w3h8k-5.png',
        caption: 'Only the man at the hole.',
        say: 'The lifter could not see her and never let go. Only the man at the hole could land her, his hand already bloody: Gideon Pryce.',
      },
    ],
  },
  // The partner's one question, the owner's decision of 9 December 2026: once Joe has said he
  // cannot see her. Conan is given nothing else of the solution.
  partnerQuestion: {
    when: "Joe Marsh has actually told the detective that he cannot see the lady from his winch (\"I can't see her. Never have.\", or the same in other words); his refusal to talk about the back, his first account, or the detective's own guess does not count",
    ask: 'Then who saw her touch the couch?',
  },
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "In January Gideon Pryce, Silas Vane's partner for eighteen years, pledged the partnership's apparatus to Moss & Abel for £600 by a bill of sale, signing as sole owner, to pay betting debts. On Saturday afternoon Mr. Kershaw of Moss & Abel called on Vane, and from 4:20 to 4:30 Vane told Pryce he would go to the Superintendent at Burnley on Monday. Nobody in the company but Nell Haddon knew where Pryce stood during the Levitation: not below at the Bride, but on fixed steps under a trap behind the backcloth, his eye at a hole in the base of the OP pillar, landing the lady by a push that lit and put out the lifter's lamp. At 7:22, at the first house, he saw that the kneeling Professor's back would be within reach of his right hand. Kershaw refused £300 for time, and Pryce came back at 8:35 decided. At about 9:30 he took a basket dagger from the props table. At bar 28, 9:45:24, as Vane settled on his mark, Pryce reached through the lap, stabbed him low in the back and hid the dagger in the cloth's bottom pocket; on the last bar, as she touched, he put out the lamp with his bloody hand, shut his trap and went down. Eight hundred people saw it happen and thought it the act. Joe Marsh, winding blind with his pawl lever tied up against orders, never let go of her, so the soft landing could only have been given by the one man who could see her.",
    victim: {
      who: "Professor Silas Vane, 61, thirty years on the halls; the Levitation was his show, and his name was on the bill over Pryce's work. He was Agnes's husband, Nell Haddon's lover for two years, Joe Marsh's employer until tonight, and Gideon Pryce's partner for eighteen years.",
      perspective: "The file gives little of his own mind. He took the apparatus to be half his, and Pryce's pledge of it as a partner's betrayal: 'tried as if you were no partner of mine.' He would not have drink on his winch and said so before the company. He would not leave Agnes, and told Nell so on Tuesday. He believed, as the company did, that the house's man worked the lamp from the prompt corner; years ago Pryce had told him: 'The corner gives it. The less our people know, the less they can sell.' He did not know of Agnes's solicitor or Joe's cord; whether he knew of the drawings promised to Dacre the file does not say (Dacre took it that he did not).",
      emotions: "At 4:20 he shouted at Pryce about the apparatus and Moss & Abel; Pryce says he always shouts; Agnes says only that he was shouting. Agnes says he was red as a brick under the paint all week. Of what he felt on the stage the file has only the groan at bar 28.",
      motivations: "To make Pryce answer for the bill of sale: Burnley, Monday, the Superintendent. Pryce's claim that they would have settled it on Monday is Pryce's own; the file gives nothing from Vane beyond his words at 4:20 and the note on Kershaw's card.",
      fears: "The file is silent on what he feared.",
      lastHours: "At 4:00 Mr. Kershaw of Moss & Abel calls on him in the company's office and leaves at 4:15; Vane has been shown the bill of sale, and never says by whom. From 4:20 to 4:30 he tells Pryce he is going to the Superintendent at Burnley on Monday; Agnes hears it at the door. Kershaw's card ends up in his stage waistcoat with 'Burnley. Mon. Supt.' on its back in his hand; the file does not say when he wrote it. He plays the first house, his hands falling on bar 30 as every night. At about 9:40 the second-house Levitation begins; from 9:42:10 to 9:44:20 he takes the hoop down to A1, where Agnes examines it. In the last bars he kneels on his painted mark, his back to the lap. At 9:45:24, bar 28, he is stabbed through the lap; he jolts, groans and takes hold of Nell's wrist two bars early, and stays on his knees. At the chord he falls forward across her right shoulder, and at 9:45:44 comes down with her onto the stage in front of the couch. Dacre turns him over at 9:45:50, Dr. Lund reaches him at about 9:47, and he dies at about 9:50.",
      holds: [
        { over: "s_001", what: "The bill of sale. Vane had been shown it and meant to take it to the Superintendent at Burnley on Monday: in Pryce's own words, prison and the end of him in the trade." },
        { over: "s_002", what: "His job: a week's notice, given on Thursday in front of the company for beer on his breath, ending tonight. Joe answered: 'You'll want me before I want you.'" },
        { over: "s_003", what: "Her place in his act and in his life. Her lover for two years and her employer, he told her on Tuesday that he would not leave Agnes." },
        { over: "s_004", what: "The marriage and the money. She had seen Mr. Garside of Bolton twice about a separation with something to live on, and Vane did not know. She counts half the apparatus hers by right, with no paper for it." },
        { over: "s_005", what: "Nothing the file shows. The Levitation was Vane's act and Dacre was buying its drawings from Pryce behind his back; Dacre took it that Vane did not know. In ten days on the bill Vane said good evening to him twice." },
      ],
    },
    evidence: [
      { meaning: "The time of the blow. A wound that drops a man within a minute or so, and that he could not have made his passes and knelt with, was struck after he knelt, in the last bars. Low on the right of the back and rising: from behind and below, where the lap is, not from the crush in front of him.", points: ["s_001"] },
      { meaning: "He fell forward, away from the cloth, and lay in front of the couch, so the blood on Nell, Dacre and Agnes came from going to him: the fair false trail of the crush. Joe stood over him and did not touch him; his black is winch grease, and the doctor will not say what is under it. The grease leads to the winch and his cord.", points: ["s_002", "s_003", "s_004", "s_005"] },
      { meaning: "The way the blow came. The smear at 2 ft 5 in to 2 ft 9 in is where a hand went through the lap to the kneeling man's back; the fainter drag above it is the bar's shank riding up the lap after the pin, as Joe explains. The hole is Pryce's sight-hole, clean because no blade went through it. The dagger is the basket's twelfth, put in the pocket a foot from the lap, within reach of the trap 20 in prompt-side of it.", points: ["s_001", "s_002"] },
      { meaning: "The winch faces the wall, so Joe winds blind. The slipped sash cord is his secret: the pawl lever tied up, so nothing held her but his hand. The bar drawn back is his last act behind the cloth, done by feel. The lamp's flex runs to the box on the prompt flat, and on, beneath the boards, into Pryce's trap room.", points: ["s_002", "s_001"] },
      { meaning: "The board, socket and pin put to Nell end her trance. The mark 14 in from the cloth is where Vane knelt every night to hide the bar, his back to the lap and to the man nobody knew was there.", points: ["s_003", "s_001"] },
      { meaning: "Why Joe tied the lever: the manager's order to stop the clicking, given to him at 7:35 because Pryce was out. The silent second house shows the pawl was held off its ratchet.", points: ["s_002"] },
      { meaning: "Three links. Hands at bar 28, not 30, is the moment of the blow. A soft landing with no check means the lifter never let go. And the pit gives no cue to the back, so whoever gave Joe the stop saw her land himself.", points: ["s_001", "s_002"] },
      { meaning: "The house saw the murder. The groan and the putty face came while she was still coming down, so he was struck before she landed; Nell's hands were folded; the cloth stirred behind him as the arm went through. The veiled lady in A1 who ran for the side steps is Agnes, a gate on her secret.", points: ["s_001", "s_003", "s_004"] },
      { meaning: "Pryce alone in the trap room from 9:38, with nobody else in or out. The trap heard shutting near the end of the waltz is his sight-trap, and none after. 'Trap grease' was blood. Rudd's shout was the first word below, which leaves Pryce no reason to have gone back up. Rudd also places Joe in the slot and the door unused; Billy places Dacre beside him until the tabs.", points: ["s_001", "s_002", "s_005"] },
      { meaning: "The motive and the no-stranger fact. Kershaw's card with 'Burnley. Mon. Supt.' is Vane's intention to go to the police; Pryce out from 7:30 to 8:35 is his visit to Kershaw at the Station Hotel. No caller after 4:15. A1 marked 'Co.' is the company's seat, Agnes's.", points: ["s_001", "s_004"] },
    ],
    solution: {
      how: "Pryce took a basket dagger from the props table at about 9:30 and carried it under his dustcoat. At 9:38 he went into the trap room past Coates and Dobson, set the Bride, and at about 9:40 climbed his steps and opened the sight-trap behind the cloth. He gave Joe the lamp for the rise and again for the descent. At 9:45:24, bar 28, Vane knelt on his mark with his back to the lap, 20 in to Pryce's right; Pryce reached through the overlap, struck upward low on the right of his back and drew the blade out, the cloth wiping it. In bars 29 and 30 he pushed the dagger into the cloth's bottom pocket. On the last bar, at 9:45:33, when the board met the couch, he pressed the push with his wet right hand to put out Joe's lamp, pulled the trap shut by its ring and went down. He waited for the clapping and at 9:45:55 came out to the tap and washed.",
      why: "Vane had seen the bill of sale and meant to go to the police at Burnley on Monday. Pryce had pledged the partnership's apparatus as sole owner for gambling debts and was in default; at the Station Hotel Kershaw would not take £300 for time and told him Vane would see him in the dock whatever was paid. He came back at 8:35 decided, having watched at the first house how his partner's back came within reach of his hand, in a place nobody knew he stood.",
      proof: [
        "He was struck on the stage, in the last bars, before she landed. Fennick saw his hands fall at bar 28, not 30 (exhibit 7); Ainsworth heard the groan, Mrs. Lomax saw the putty face and the grip with the lady still coming down, Holt saw the cloth stir behind him (exhibit 8). Dr. Lund: such a wound drops a man within a minute or so, and he could not have stood making passes and knelt with it (exhibit 1). He was kneeling, his back to the cloth.",
        "The blow came through the cloth. Behind it the lap is smeared at 2 ft 5 in to 2 ft 9 in and a basket dagger lies in the bottom pocket (exhibit 3). He lay in front of the couch when the company reached him (exhibit 2): the blood on those who went to him came from the crush after, away from the lap.",
        "Joe is the obvious man: alone in the slot, sacked, grease on his hands (exhibits 2 and 4). Put the winch to him and he says he cannot see her and that the prompt desk gives his lamp. The slipped sash cord, put as the lever tied (exhibit 4, with the manager's note in exhibit 6 for the reason), opens him: nothing held her but his hand, and she came down soft with no check (exhibit 7), so he never let go. At bar 28 his hands were on a live handle. In the same answer he gives the knock under the stage, close behind him, the instant his lamp went out.",
        "Someone who could see her gave the stop. Joe cannot; Fennick sees her stop from the pit and gives no cue to the back (exhibit 7); Rudd has no switch at his desk and nobody else was in the prompt corner (Rudd, held fact 9). The hole in the pillar's base (exhibit 3), the trap by the OP pillar unbolted on Monday (Dobson, held fact 1) and the lamp's lead into the trap room (held fact 4, once Joe is open) all lead to the trap room, where only Pryce was (exhibit 9).",
        "Nell, once the board has been put to her (exhibit 5) and Joe's knock put to her as his, says Mr. Pryce lands her: he stands on steps in a trap behind the pillar and watches her through the hole, and she feels his trap shut through the couch the instant she touches, tonight once. She gives the jolt at bar 28, as if he had been shoved from behind, and names Mrs. Vane as the lady in A1.",
        "So Pryce's trap shut on the last bar, at the touch, before the chord: Nell's bump and Joe's knock are one trap at one instant, and Coates and Dobson heard one company trap shut near the end of the waltz and none after (exhibit 9). The push and the ring under that trap come away pink on Dr. Lund's handkerchief (held fact 2), and so does the inside of Pryce's right cuff, with no cut on his hands (held fact 3). His hand was bloody when it gave the stop, before anyone could know the Professor would not rise.",
        "His last story, that he put his hand through the lap after Vane failed to rise and then went back up after, to see, has no reason in it: he was down before the chord, nothing said on the stage carries to the cellar, and the first word below was Rudd's shout after the tabs (exhibit 9). Nobody else could reach the lap: Joe went round the slot and bolted the door, the OP flat is screwed down (held fact 11), Rudd watched the prompt door (exhibit 9).",
        "The motive. Nell's naming of Mrs. Vane, with the veiled lady in A1 (exhibit 8) or A1 marked 'Co.' (exhibit 10), opens Agnes: she saw him struck at bar 28, with nobody near him, saw Kershaw's card at 4:15 and heard the 4:20 quarrel. Kershaw's card with 'Burnley. Mon. Supt.' (exhibit 10) put with her words opens Pryce's secret: the £600 bill of sale signed as sole owner, Kershaw at the Station Hotel, and Dacre's £300 at Preston. Pryce's Preston words open Dacre, who confirms bar 28, the stir behind the right shoulder, and that whoever was on the winch never let go.",
        "The others are cleared. Nell lay in the light with her hands folded and his back to her (exhibit 8). Agnes was in A1, in front of the house. Dacre stood beside Billy Ashworth until the tabs (exhibit 9). Joe's hands were on a live handle at bar 28, and from the chord the Professor had fallen forward, out of his reach.",
      ],
    },
    continuity: [
      "What the hole shows. Pryce's own timeline says that through it he sees the board meet the couch 'from her waist to her knees'; Nell's timeline says he looks 'down along her to her waist', and she says the same in her playbook. Second reader's verdict: not a contradiction in the case. The view from the hole is Pryce's knowledge ('which only Pryce knows'; the backbone's ground rules: waist to knees, past the kneeling hip); Nell has never looked through it and lies with her eyes shut, so 'to her waist' is her own understanding, and nothing in the proof or any trigger turns on it. Her timeline states it flatly rather than as what she has been told; the lead may choose to mark it so.",
    ],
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
        "In January he pledged the partnership's apparatus for £600 to Moss & Abel by a bill of sale, signing as sole owner, for betting debts. He is in default. At Preston he agreed to sell Dacre the drawings for £300.",
      truthPayload:
        "All right. I owed on horses. In January I gave Moss and Abel a bill of sale on the apparatus, six hundred pounds, and I signed as sole owner. I'm behind with it. At Preston I'd agreed to sell Dacre the drawings of the Levitation, to pay them. He said, 'Three hundred, for the drawings.' I said, 'In a fortnight. Cash. Anybody can float a girl. Landing her true is what your three hundred buys.' Tonight I went to Kershaw at the Station Hotel and offered him three hundred for time; he wouldn't have it. Silas shouted. He always shouts. We'd have settled it Monday.",
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case20/GideonPryce.png',
      postGameReveal:
        "Gideon Pryce is the killer. He landed her from steps in a trap behind the cloth; at bar 28 he struck through the lap, and gave the stop with a bloody hand. Vane meant to report his bill of sale.",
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
      study: {
        perspective: "The act is his work, eighteen years of it under Vane's name, and the landing is the one secret in it worth money. He has never been on a stage. Vane is a man who shouts and threatens, and since 4:20 the man who would put him in the dock. Joe has good hands, a temper and a bottle; Nell is clever and keeps her counsel; Agnes keeps the books to the farthing; Dacre is always wanting to know how the other fellow does it.",
        emotions: "Quiet and contained; he grows quieter, not louder, when pressed. The file shows no remorse. Under questioning he guards the steps, the push and the moment his trap shut, and gives ground one step at a time.",
        motivations: "To get clear of the bill of sale: £600 pledged as sole owner, in default, and a partner going to the Superintendent on Monday. Before the murder he tried money: the drawings sold to Dacre for £300 in a fortnight, and £300 offered to Kershaw for time. Now, to keep the blow on the far side of the cloth and the stop given by a clean hand.",
        fears: "Prison and the end of him in the trade over the bill. Now, that anyone learns he stood behind the cloth an arm's length from the lap, or when his trap shut. The dagger still lies in the cloth's pocket; he has had no chance to move it, which is a private reason for his plea to the sergeant at 10:30.",
        whyTheyLie: "Below at the Bride all through the act is the company's own belief, and it puts him out of reach with the fireman at his door. It covers the steps, the hole and the push, which put him beside the kneeling man's back. Each retreat gives up only what has been proved and moves the moment his hand got wet to after the Professor failed to rise. The bill of sale he hides because it is false pretences and the reason Vane meant to go to the police.",
        truth: [
          { time: "January 1934", what: "Pledges the partnership's apparatus to Moss & Abel for £600 by a bill of sale, signing as sole owner, to pay betting debts. He falls into default." },
          { time: "Last week, Preston", what: "On the Thursday, Dacre offers £300 for the drawings; Pryce: 'In a fortnight. Cash. Anybody can float a girl. Landing her true is what your three hundred buys.'" },
          { time: "Monday, the get-in", what: "Rigs the trap room alone and sets his steps; Dobson unbolts the trap by the OP pillar. Wires the lamp to the junction box 'for the prompt desk', and the lead on below to the push." },
          { time: "4:20 to 4:30", what: "Vane tells him he will go to the Superintendent at Burnley on Monday. Pryce: 'Silas, for God's sake.' He knows Agnes heard them through the door." },
          { time: "7:22", what: "At the first house, his eye at the hole, he watches Vane settle on his mark and knows that at bar 28 his back will be in reach of his right hand." },
          { time: "7:30 to 8:35", what: "At the Station Hotel he offers Kershaw £300 for time; Kershaw refuses and says Vane will see him in the dock whatever is paid. He comes back at 8:35, decided." },
          { time: "About 9:30", what: "Takes a dagger from the props table and carries it point down inside his dustcoat, under his left arm. In the prompt wing at his gear until 9:36." },
          { time: "9:36 to 9:40", what: "Down the cellar stairs past Rudd; looks over the flash charge with Coates; into the trap room at 9:38; sets the Bride's catches, goes up the steps and opens the sight-trap at about 9:40." },
          { time: "9:41:30 to 9:44:30", what: "Gives the lamp for the rise; hears no click and guesses Joe has tied the pawl, and says nothing. At 9:44:30 lights the lamp again for the descent." },
          { time: "9:45:24, bar 28", what: "Vane settles on his mark. Pryce leans, slides his right hand into the lap, stabs upward into his back and draws the blade out; the overlap wipes it. His hand is wet from then on, and he knows it." },
          { time: "9:45:26 to 9:45:30", what: "Slides the dagger into the cloth's bottom pocket in front of his chest and goes back to the hole." },
          { time: "9:45:33, the last bar", what: "As she touches, presses the push with his wet right hand (lamp out), pulls the trap shut by its ring and goes down the steps." },
          { time: "9:45:34 to 9:45:55", what: "In the trap room he sees his right hand and cuff wet and dark, and waits for the clapping to cover his coming out." },
          { time: "9:45:55 to 9:46:20", what: "Rinses his hands at the tap: 'Trap grease.' At 9:46:20 Rudd shouts down; he goes up after Coates and is kept back." },
          { time: "10:05 to 11:40", what: "Sits in the manager's office with the constable, still in the dustcoat. At 10:30, with Agnes, asks the sergeant not to go behind the cloth." },
        ],
        gives: "What catches him: Nell's bump through the couch and Joe's knock close behind him, one trap at the instant the lamp went out, with blood on the push, the ring and his cuff. His last story, 'I went back up after, to see', has no reason in it: he was below before the chord and no word reached the cellar until Rudd's shout. Then he will say nothing more without a solicitor. Once Kershaw's card is put with Agnes's account of 4:20 he gives the bill of sale, the horses, Kershaw at the Station Hotel and the Preston words that open Dacre.",
        tell: "'Who says so?' to anything merely asserted; he hides behind the company's oath. Short, finished sentences, and quieter the harder he is pressed.",
      },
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
        "At 8:25, against Mr. Pryce's order, Joe tied the winch's pawl lever up with sash cord to silence the rise: all the way down nothing held her but his hand. On the last bar he stopped her with both hands.",
      truthPayload:
        "Right. I'd tied that pawl lever up with sash cord after the first house, against the guv'nor's orders, so she'd go up quiet: nowt held her but my hand. Last bar, my lamp went out and I held her with both hands, and that instant summat knocked under the stage, close behind me, same as every night. The manager's note, that's why. I never left that handle. One hand off and she'd have sunk onto the couch with a bump, and she never. After the pin I let the carriage up, and the bar goes up the edge of that lap, four foot or so, to the stop. Slipped the cord, let the pawl down, drew the bar back by the shank in the dark, and out. I know nowt of any trap by any pillar. That knock, mind: ask Nell. She's lying on that couch when it goes.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case20/JoeMarsh.png',
      postGameReveal:
        "Joe Marsh is innocent. He hid that he had tied the pawl lever up to silence the rise, so nothing held her but his hand; she never checked, so he never let go. The knock behind him was Pryce's trap.",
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
What breaks his secret, either of these, put to him: (a) the length of sash cord hanging slipped from the pawl lever, put to him as the lever having been tied up (tied, lashed, held off, made fast); or (b) Mr. Pryce's notion, put to him as Mr. Pryce's, that any lifter can let his pawl drop, step to the lap and be back before she has moved. Not: the sacking, his Thursday words, being the only man behind the cloth, the note or the silent rise without the cord, a guess that he did something to the winch; to those, the lines above. When it breaks he goes quiet, then in that same answer tells his whole admission, from "Right. I'd tied that pawl lever up" to "That knock, mind: ask Nell. She's lying on that couch when it goes." The knock under the stage close behind him the instant his lamp went out comes in his second sentence, straight after the tied lever, once and plainly: however he words or shortens the answer, the tied lever and the knock are both in it, and if anything is left out it is the rest, never the knock. He draws no conclusion from it: he says only where Nell is when it goes, never what it was or what she feels.
After that, asked: the note: "Rudd give me it at twenty-five to eight, off the manager, because the guv'nor were out. Heard all over the circle, it must be stopped for the second house. I give it him back and said it'd be seen to. So after the first house I tied the lever up." The lever on the last bar: "Every night, lamp out, I let the lever go and she's locked. Tonight I'd nowt to let go, so I held her with both hands till I felt her go down, and on through the chord and the tabs for the pin." The bar after the pin, or the mark up the lap: "When the carriage goes up the bar goes up with it, up the edge of that lap, four foot or so, to the stop. It always does." Anyone come by: "I went round the slot with my lamp at twenty-odd to ten, nobody, and bolted the door. Nobody come by me. In that slot you feel a man go by." Going out: "Over to the frame, right by that lap, drew the bar back with these hands in the dark. Heard her shout as I went, not the way she says it in the act, and out." What he heard on the last bar, or anything under the stage: "There's a bump from below on the last bar. Every night. Mr. Pryce at his traps." Where: "Under the stage, behind me. Close. The instant my lamp went out, same as every night. My lamp's just gone and both hands are full; I've never turned round for it." How close behind, with the Bride at the front: "Under the stage it all sounds near. I've never been in his trap room. Nobody has." Who puts out the lamp: "The prompt desk. Mr. Pryce wires it in Mondays. That's what I've always been told." Why not tell Mr. Pryce: "A sacked man, his last night, going to the guv'nor saying his machine's too loud? I'd see to it myself. I wanted his character, not his lecture." Why not before the first house: "The note come after the first house had done the Levitation. And I couldn't get at the winch till the first house come down, gone twenty past eight." Why hide the cord: "Because it's the one thing a lifter doesn't do. It gets about, I'm the man who nearly dropped her. Nobody'd have me after." Ever nearly dropped her: "Never. Not once in six year. Tonight's the nearest, and I didn't." Could he have let go once she was down: "Aye. She's on the couch and the pin's in; she's going nowhere. I could have walked off it. I never. You keep your hand on for the pin; that's the drill." His hands on the bar at the lap: "Every night. You draw it back by the shank, by feel. If there's owt on it, it's on my hands with the grease. I can't help that." Anything at the frame: "It's dark back there. I go by feel. Bar back, and out." A trap by the pillar: "Not that I know of. I've never seen one up back there." Did he lean before: "Not that I've felt. But I don't see owt, do I." Why sacked: "A pint at my dinner, Thursday. He smelt it on me before the first house and said in front of everybody he'd not have drink on his winch. Not a drop since." Who killed him: "I don't know. I've told you what I felt and what I heard. I were facing a wall."
He does not know: anything of a trap by the pillar, steps, a watcher, a push or a lead; who lands her or puts out his lamp; that the prompt desk has no switch; what happened on the stage at bar 28 (he faces the wall); Mr. Pryce's money, Kershaw, Mr. Dacre's offer; anything found behind the cloth by the police.`,
      study: {
        perspective: "Six years on the winch, never dropped her, never jerked her, and sacked for a pint at his dinner. Vane is the man who shamed him in front of the company; Pryce is the guv'nor who built it all, whose character he wants; Dacre is the other act, always watching theirs. He faces a wall the whole act and knows the lady only by the weight.",
        emotions: "Sullen, touchy about drink and quick to take offence; frightened, since the doctor, that the sacked man alone behind the cloth looks like the killer. He has had his cord on his mind all night and has not put the heavier load or the knock together with the wound.",
        motivations: "His money and a character for his next place, and to keep the one thing a lifter must never do from getting about.",
        fears: "Being known as the man who tied up his pawl and nearly dropped her: nobody would have him after. And hanging for a killing done while he faced the wall.",
        whyTheyLie: "'Pawl's in order' hides the sash cord. Handed the manager's order at 7:35 while the guv'nor was out, he silenced the rise between the houses by tying the lever up, against Pryce's standing order, and told nobody, because a sacked man on his last night will not go to the guv'nor saying his machine is too loud. Keeping it back also keeps back what clears him: with the lever tied, nothing held her but his hand, so he could not have left the handle.",
        truth: [
          { time: "Thursday", what: "Vane smells beer on him before the first house and gives him a week's notice in front of the company. Joe: 'You'll want me before I want you.'" },
          { time: "Monday, the get-in", what: "Carries Pryce's locked crate to the canvas door of the trap room and no further." },
          { time: "7:35", what: "Rudd gives him the manager's note because Pryce is out; Joe reads it and hands it back: 'Tell him it'll be seen to.'" },
          { time: "About 8:25", what: "With the first house down, ties the pawl lever up with sash cord so the rise will be silent." },
          { time: "9:37 to 9:40", what: "In by the prompt door past Rudd with his hand lamp; goes round the slot, nobody there; bolts the door inside and goes to his handle, facing the wall. Hears somebody moving below." },
          { time: "9:41:30 to 9:42:05", what: "Winds her up on the lamp in silence; through the hoop pass, 9:42:10 to 9:44:20, holds her on his hand alone." },
          { time: "9:44:30 to 9:45:22", what: "Lamp lit; turns back steadily, holding the tied lever, never leaving the handle. Nobody passes behind him." },
          { time: "A few bars from the end", what: "Feels the load come on heavier, as if the Professor had leaned on her; the lamp is lit, so he keeps turning at the same rate." },
          { time: "9:45:33, the last bar", what: "The lamp goes out; with no lever to let go he stops her dead with both hands, and the handle goes light. At that instant something knocks under the stage close behind him, as every night." },
          { time: "9:45:44 to 9:45:47", what: "The handle snatches as she rolls off; at 9:45:45 a knock up the rope as the pin comes out; he lets the carriage up, the bar riding up the edge of the lap, slips the cord, lets the pawl down and leaves the handle." },
          { time: "9:45:48 to 9:45:55", what: "Hears Nell cry 'Silas!'; at 9:45:49 draws the bar back by its shank, by feel; unbolts the door and comes out past Rudd at 9:45:55." },
          { time: "9:46:02", what: "Reaches the body round the end of the prompt masking and stands over him without touching him." },
          { time: "10:15", what: "In the green room the doctor's handkerchief comes away black from his hands and cuffs; there is no drink on him." },
        ],
        gives: "The tied lever, and so an unbroken descent: at bar 28 his hands were on a live handle. The heavier load a few bars from the end. The knock under the stage close behind him the instant his lamp went out, which opens Nell. Before that, that he cannot see her and believes the prompt desk gives his lamp, which brings the partner's question. And the drag up the lap: the bar riding up after the pin.",
        tell: "Short answers, and 'Pawl's in order' whenever he is cornered; he goes quiet just before he gives way.",
      },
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
        "Mr. Pryce, not Joe, lands her: he stands on steps in a stage trap behind the pillar, watching her through a hole, and she feels his trap shut through the couch as she touches. He swore her to say Joe.",
      truthPayload:
        "Mr. Pryce lands me, not Joe; Joe can't see me. And since it's all coming off, the lady in A1 who takes the hoop is Mrs. Vane; the whole company knows. Mr. Pryce stands on steps in a trap behind the cloth, by the pillar, and watches me down through a hole in the bottom of it, behind my shoulders. On the last bar, every night, the second I touch, I feel his trap shut: a bump through the couch, behind my shoulders. Tonight the same, once. That's what Joe heard. Before that, on bar twenty-eight, Silas jolted, like somebody'd shoved him from behind; his hands came down on my wrist, two bars early, then his weight on me. I came on down soft, no check. When the chord came he fell forward across my shoulder.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case20/NellHaddon.png',
      postGameReveal:
        "Nell Haddon is innocent. Sworn by Pryce, she hid that he, not Joe, lands her from a trap behind the pillar; she felt it shut the instant she touched. The blood came from his fall.",
      secretKeywords: ['who lands you', 'Mr. Pryce', 'the hole', 'a trap', 'the bump', 'your oath', 'awake', 'the landing'],
      playbook: `She is not the killer. Her eyes were shut all through the act, by drill: she gives only what she felt and heard, never anything she saw on the stage before the tabs.
Her first account always ends, in that same answer: "That's his blood on my sleeve. The doctor's looked at it. I've nothing to hide about that."
Until the board has been put to her she is entranced and knows nothing of the back. To anything about the winch, the lamp, the hole, a trap, who lifts or lands her: "I'm entranced, love. I know nothing of the back." What she remembers: "Lying down. Then the clapping. That's what entranced means, love. It's what they pay to see." The music: "I'm told it's a waltz. I've never once heard the end of it." (Asked again, tired: "Thirty-two bars, and it's always too long.") What woke her: "The tabs. The clapping. He always wakes me. He didn't." (If the detective lingers: "You never move till the tabs.") The hoop or the lady in A1: "What hoop? I'm entranced, love. I'll take your word there was a hoop." Who lifts her: "I'm the lady. I lie down and I go up. How is the company's business, and the company doesn't speak of it." Where Mr. Pryce was: "I was on the couch. I don't know where anybody was." The sergeant says below: "Then ask the sergeant. Or the fireman. I was on the couch." Which sleeve: "The right. That's the side to the house." The affair: "Everybody knows." Still going on: "Tuesday, in his dressing room, he told me he'd not leave her. So you can call it what you like." A motive: "It's a reason to want a new job. Dead, he's no use to me at all." The blood as guilt: "He fell on me. You'd have blood on you too." Joe's notice: "Thursday, in front of us all. Silas smelt beer on him before the first house and said he'd not have drink on his winch." Did she kill him: "No. I was lying flat with my eyes shut in front of eight hundred people." Times: "I don't wear a watch in that frock."
When the board is put to her (the board under the valance, the socket, the pin, or the bar) she drops the trance, not the oath: "All right. I'm not entranced. I'm on a board in my drapery. There's a bar comes through the cloth to a socket under it, with a pin. At the tabs I pull the pin and push the board under the valance; it's drilled. Joe winds me. That's all I know of the back." Awake: "Awake, eyes shut. Shut the whole act. It's drill. I saw nothing." Who lands or stops her: "Joe winds me. That's all I know of the back." How Joe knows when: "The company says there's a lamp from the prompt corner. Ask Joe." The lady in A1: "That's the act's business, not mine to give." What she felt: "I came down. I felt him fall on me at the end. That's what I felt." The drill with him on her: "He came down off the couch with me when I rolled out from under. I had the pin out as I went; my hands did it before my head did. Two years of it. Then the board under, and I knelt to him." The bar after: "It's not mine once the pin's out." Before her secret is out she gives nothing of the jolt, the bump, the time or the watcher, and never names a bump, a knock or a trap in any form, not even to deny one; asked what she felt on the last bar, only: "I came down. I felt him fall on me at the end. That's what I felt." Being awake on the board is not her secret.
Near misses after the board, each with its line: Joe's "I can't see her", with or without Mr. Rudd's "no switch", or "so who lands you?": "Joe winds me. That's all I know of the back." Joe's tied lever or his holding her with both hands, without the knock: "Then Joe held me well. Joe winds me. That's all I know of the back." The hole alone: "That cloth's older than me. Joe winds me. That's all I know of the back." The trap the house unbolted, alone or with the hole: "There's traps all over a stage, and holes in that cloth. Joe winds me. That's all I know of the back." Mr. Pryce's own admission that he watches her from the steps: "What Mr. Pryce tells you is his to tell. I lie on that board with my eyes shut. Joe winds me. That's all I know of the back." She neither admits nor denies it, and gives nothing of the jolt, the bump or the time.
What breaks it, and only after the board has been put to her: Joe's own word, given once he had owned to tying his pawl, that on the last bar something knocked or thumped under the stage close behind him the instant his lamp went out, put to her as Joe's. The detective must put that particular (a knock under the stage, close behind Joe, at the instant his lamp went out). Joe's lift, his lever, his "can't see her", or a noise in general without Joe's word does not count. She is quiet, then in that same answer tells her whole admission, from "Mr. Pryce lands me, not Joe" to "he fell forward across my shoulder.", naming the lady in A1 as Mrs. Vane in her second sentence, once and plainly, and the bump of his trap at the touch. She draws no conclusion.
After that, asked: what he sees from the hole: "He looks down along me to my waist, where I meet the couch. I'm drilled to lie square to it." The landing: "Soft. No check, no bump on the couch. You never move till the tabs." Why she lied: "At my first rehearsal Mr. Pryce told me, 'If anyone asks who lands you, it's Joe.' I swore to it. It's my living. If the trick gets out I'm the girl on a stick and nobody'll have me." How the stop reaches Joe: "I don't know. I've heard the company's word, the lamp from the prompt corner. I supposed he had some way of telling Joe. I never asked. That's his business." What Joe does: "Winds. That's all I know." What is under the trap, who sets the Bride: "I've never been under the stage in the act. I couldn't tell you." The rise: "Silence. The drum stops and up I go. No click." What click: "The pawl. Every night, the second the board leaves the couch, you feel it click through the board, up the bar, like a clock ticking. Tonight, nothing. Smoothest I've ever gone up." The descent: "Thirty-two bars. I count them; I always count them. On twenty-eight he jolted, and his hands came on my wrist." What she thought: "I thought he'd been taken badly. His heart. He's sixty-one." A check: "When a lifter stops and starts. A jolt. New men do it. Joe never has." The trap: "On the last bar, the bump of Mr. Pryce's trap shutting. Same as every night." After the chord: "He didn't rise. You never move till the tabs. So I didn't." Chord to tabs: "The length of the chord and a breath. It felt a year." Which shoulder: "The right. The side to the house." Anything else: "The band. His groan. The trap. That's what I've got." Was Mr. Pryce behind the cloth: "He was in his trap on the last bar. I felt it shut. After, he came up the cellar stairs behind the fireman and Mr. Rudd kept him back. Where he went between, I can't tell you." Who did it: "Somebody behind that cloth. There's two men ever behind it, and I'll not hang either on my say-so. I felt what I felt." A reason for Mr. Pryce: "None I know of." Joe: "He had his notice. Everybody heard what he said. That's all I know." Others' affairs: "No. I lie on a couch for a living. Nobody tells the couch owt."
She does not know: where he was struck beyond "in his back", or with what; anything found behind the cloth; a push or a lead; Joe's cord, the manager's note, Mr. Pryce's money, Kershaw, Mr. Dacre's offer. She never reasons past "somebody behind that cloth".`,
      study: {
        perspective: "His mistress for two years and his floating lady; on Tuesday he told her he would not leave Agnes. She would trust Pryce with her neck: the builder, never on a stage. Of the night she knows only what she felt through the board with her eyes shut.",
        emotions: "Frightened, and joking because of it. Since the doctor found the wound she has known it was done before the tabs, and that only two men are ever behind the cloth; she will not hang either on her say-so.",
        motivations: "Her living: the trick kept secret, so that she can go on working.",
        fears: "That if the trick gets out she is the girl on a stick and nobody will have her; and that the affair and the blood on her sleeve make her the one they suspect.",
        whyTheyLie: "First the trance, then the oath. At her first rehearsal Pryce told her that whoever asked who landed her was to hear it was Joe, and she swore to it. Saying Joe guards the landing, the one secret worth money and her living. She does not know it also hides where Pryce stood when the blow was struck; she knows no reason he would have.",
        truth: [
          { time: "Tuesday", what: "In his dressing room the Professor tells her he will not leave Agnes." },
          { time: "9:05 to 9:36", what: "The girl in the Hindu basket until 9:12, never touching the daggers; then upstairs changing with the Maidens' dresser." },
          { time: "9:38", what: "On the couch, the bar pinned under her drapery." },
          { time: "9:41:30 to 9:42:05", what: "The rise: no click through the board, the smoothest she has ever gone up." },
          { time: "9:45:24, bar 28", what: "He jolts as if shoved from behind; his hands come down on her wrist two bars early, then his weight; he groans under his breath. She thinks it is his heart." },
          { time: "9:45:24 to 9:45:33", what: "She keeps coming down steadily: no check, no hang." },
          { time: "9:45:33, the last bar", what: "Touches the couch soft; the same instant feels the bump of Pryce's trap shutting through the couch behind her shoulders, tonight once." },
          { time: "9:45:34 to 9:45:42", what: "At the chord he falls forward across her right shoulder; she lies still, eyes shut, as drilled, until the tabs." },
          { time: "9:45:44 to 9:45:50", what: "Rolls off the downstage side and he comes down with her; pulls the pin, shoves the board under the valance, kneels to him. At 9:45:48: 'Silas!' At 9:45:50 Dacre turns him over." },
          { time: "10:15", what: "The doctor's handkerchief comes away pink from her right sleeve and hem." },
        ],
        gives: "That Pryce, not Joe, lands her, from steps in a trap behind the pillar, watching through the hole; the bump of his trap at the instant she touched, tonight once; the jolt at bar 28 as if he had been shoved from behind; the silent rise; and that the lady in A1 is Mrs. Vane, which opens Agnes.",
        tell: "'Joe winds me. That's all I know of the back.' She calls the detective 'love', jokes when frightened, and goes flat and quiet just before she gives way.",
      },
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
        "All right. If Nell's said it, that's that: I'm the lady in A1, hat and veil, and I take the hoop. About twenty past four I came to the office door and heard Silas shouting at Mr. Pryce about the apparatus and Moss & Abel: 'Tried as if you were no partner of mine. Burnley, Monday, Gideon. The Superintendent.' Mr. Pryce said, 'Silas, for God's sake.' I'd seen a Mr. Kershaw's card on the office desk at a quarter past: Moss & Abel, Bills of Sale. Gideon had pledged the apparatus, Silas's half with his own, and Silas meant to go to the police. That's false pretences. That's prison. And tonight, from A1: at bar 28 his mouth came open, there was a sound like a groan, and his hands came down on her arm two bars early. She was still a hand above the couch. It was done then.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case20/AgnesVane.png',
      postGameReveal:
        "Agnes Vane is innocent. She hid that she is the veiled plant in A1 who examines the hoop, and saw him struck at bar 28; she kept back the 4:20 quarrel to keep the act out of the papers.",
      secretKeywords: ['A1', 'the hoop', 'veil', 'a plant', 'front row', 'box-office plan', 'side steps', 'the lady from the audience'],
      playbook: `She is not the killer. Mr. Garside of Bolton, her solicitor for a separation, she gives freely before or after: seen twice, nothing put to Silas, he did not know. "Half of it mine" is her belief as wife and thirty years' manager; there is no deed: "There's no paper, if that's what you're asking."
Her first account always ends, in that same answer: "He'd a turn. Sixty-one and the colour he was, it was coming. And in that scramble somebody took their chance. That's what I think, and that's what I told the sergeant."
Before her secret is out she holds, in these words. Where she was: "In the stalls. At the back, as I always am." Why watch: "I watch it for the house, not for him. If they're shuffling, I want to know before the notices do." The lady with the hoop: "A lady near the front. He picks one." Did she see the hoop pass tonight: "From the back, yes. She looked it over and handed it back. Same as every night." Anything wrong: "From the back you see the shape of it, not the face. He knelt, as he does. He didn't get up." Why he kneels, how she is raised, where Joe is: "I'm out front. The company doesn't talk about how it's done. I've never been behind that cloth while the act's on." Getting round: "Went round. Down the side, up the steps, through the pass door, onto the stage. Billy Ashworth came out past me, going for the doctor." How long: "I didn't time myself. I ran." Her gloves: "I knelt by my husband. He dabbed them in the green room and it came away pink. Mine, I can speak for. Nobody else's." Who took their chance: "I don't know. That stage was full of people for a minute. And there were twelve daggers on the props table all night." Keeping the sergeant out: "Because it's the Professor's apparatus, worth thousands, and nothing to do with it. He fell in front of eight hundred people. The apparatus is what the act's worth, and half of it's mine now." Trouble today: "Money's always trouble in this business." Kershaw at four: "Then he had a caller. Silas saw a lot of people. I don't sit in on his appointments." Moss & Abel: "I know the name. Everyone in Manchester knows the name." A quarrel: "I didn't go into that office this afternoon while they were in it." She neither admits nor denies hearing it. The apparatus in debt: "Not on my books." Joe: "Sacked on Thursday. He drinks." Why: "Silas smelt beer on him before the first house on Thursday and said in front of the company he'd not have drink on his winch." Nell: "Two years. Everybody knows. I stopped minding a long time ago." Mr. Pryce: "Eighteen years his partner. He built every piece. He was below tonight, with Coates at the door." Did she kill him: "No. I wanted to leave him, not bury him." Slips, one at a time: "He was red as a brick under the paint all week."; "Fennick held the last bar till she'd settled, same as every night. I count it."; asked if the lady is a plant: "That hoop's never been anything but honest. I'd stake the act on it."; "I was out of my seat before the chord had died."
Near misses: the veiled lady in A1 alone: "Some woman in a veil. I was at the back, as I always am." The box-office plan alone: "The company keeps a seat for guests. I was at the back, as I always am." Both together without the company's word: "A company seat, and some woman in a veil in it. We give it to guests. I was at the back, as I always am." Miss Haddon's word alone: "Nell lies there with her eyes shut. Ask her how she'd know who's in A1." Mr. Hargreaves saw her go in: "Into the stalls, yes. The back's in the stalls." Thirty seconds from the front row: "I ran. I didn't time myself."
What breaks it: Miss Haddon's word that the lady in A1 is Mrs. Vane, put to her as Miss Haddon's, together with either the veiled lady in A1 who took the hoop and ran for the side steps when he fell (Mrs. Lomax), or the box-office plan with A1 marked "Co.". In substance: one of her own company names her, and the seat or the lady bears it out. She is silent a moment, then, flat and exact, in that same answer tells her whole admission, from "All right. If Nell's said it, that's that" to "It was done then.", the 4:20 words in it word for word
After that, asked: why she hid A1: "The act's all I've got, and a plant makes it a cheat." Why she watches the last bars: "He kneels to cover the bar. It shows in the last four bars, nowhere else. I watch for it every night." Kershaw: "He called on Silas at four; the book has him four to a quarter past. When he'd gone his card was lying on the office desk. 'S. Kershaw. Moss & Abel. Bills of Sale. Deansgate, Manchester.' I know what Moss & Abel do. They lend on bills of sale." The law: "Half that apparatus was Silas's. Pledging your partner's half as your own isn't a debt, Inspector. It's false pretences." Why she said the crush: "Because I wanted it to be. It kept you in front of the cloth. I'm not proud of it." Who killed him: "I don't know who was behind him. I know what I saw." Does she think Mr. Pryce did it: "He was below, with Coates at the door. Everybody says so. I've told you what I heard. What you make of it is yours." What's behind him: "The cloth. I've never been behind it in the act. I don't know what's there and I won't guess for you." Bar 28: "I count them every night. Twenty-eight. Two bars before his hands ought to go." What she could see: "His face and his shoulders. The couch and Nell and her drapery hide everything below his chest from the stalls." Anyone near him: "Nobody came on. Nobody went near him. He was alone with her." After: "His hands stayed on her arm. Fennick held the last bar till she'd settled, the chord came, and he went over across her shoulder." How the lady is worked: "Joe winds her. The corner gives the lamp, so we're told. That's all I know of the back." The veil: "I had it off on the side steps, hat and all, and in my coat pocket. You don't run onto a stage in a veil." Who knows she is in A1: "The whole company. Not Mr. Dacre; not the house." Did she go in at 4:20: "No. Not a word. I took the returns away. I meant to put it to Mr. Garside." Why keep it back: "Said aloud, it puts a moneylender on the apparatus and the act's name in the papers. Same reason as A1." The sum: "I don't know. I never saw it. Only the card and what I heard." Between the card and the quarrel: "Taking the takings to the box office. I came back with the returns."
She does not know: the £600, that he signed as sole owner, his betting, Mr. Dacre's offer; anything of a trap, steps or who lands the lady; anything found behind the cloth; Joe's cord or the note. She never reasons her way to a blow through the cloth or to anyone behind it.`,
      study: {
        perspective: "His wife, and for thirty years the keeper of the company's books. She stopped minding Nell long ago and has been quietly planning to leave him. The act is all she has, and half the apparatus she counts hers by right. Since 4:20 she knows Gideon pledged it.",
        emotions: "Tired, sharp and dry; she will not cry in front of a policeman. She wants it to have been a turn and somebody taking their chance in the scramble, because the other answer puts the police behind the cloth and the act in the papers.",
        motivations: "Before tonight, a separation with something to live on, through Mr. Garside of Bolton. Now, the act and the apparatus kept whole and out of the papers.",
        fears: "That the plant in A1 comes out and makes the act a cheat; that the bill of sale puts a moneylender on the apparatus and the act's name in the papers.",
        whyTheyLie: "'At the back of the stalls' hides A1, where she sits veiled every night as the lady from the audience; a plant makes the act a cheat, and the act is all she has. It also hides that she saw him struck at bar 28 from the front row. She keeps back Kershaw's card and the 4:20 quarrel for the same reason, and her story of a turn and a crush keeps the detective in front of the cloth.",
        truth: [
          { time: "This spring", what: "Sees Mr. Garside of Bolton twice about a separation; nothing is put to Silas." },
          { time: "4:00 to 4:20", what: "At 4:15, after Kershaw has gone, sees his card on the office desk; takes the takings to the box office and comes back with the returns." },
          { time: "4:20 to 4:30", what: "At the office door hears Silas shouting at Pryce about the apparatus and Moss & Abel, 'Burnley, Monday, Gideon. The Superintendent.' She does not go in, and means to put it to Mr. Garside." },
          { time: "About 9:30", what: "Goes into the stalls and takes A1 in hat and veil." },
          { time: "9:42:10 to 9:44:20", what: "Takes the hoop, examines it and hands it back on the beat." },
          { time: "9:45:24, bar 28", what: "Sees his mouth come open, hears a sound like a groan, and sees his hands come down on Nell's arm two bars early, Nell still a hand above the couch. She thinks it a seizure." },
          { time: "9:45:34 to 9:46:14", what: "At the chord leaves A1 for the side steps; Billy passes her at 9:46:00; she stuffs hat and veil into her coat pocket and reaches the stage bareheaded at 9:46:14, and kneels by him." },
          { time: "10:15", what: "The doctor's handkerchief comes away pink from her gloves." },
          { time: "10:30", what: "With Pryce, asks the sergeant not to go behind the cloth." },
        ],
        gives: "Bar 28 from the front, with nobody near him; Kershaw's card at 4:15 and the 4:20 quarrel in its words, which with the card from his waistcoat opens Pryce's secret; and her reading of it, that pledging a partner's half as your own is false pretences.",
        tell: "'I was at the back, as I always am.' Her slips: Fennick held the last bar, 'I count it'; out of her seat before the chord had died. She goes flat and exact when she gives in.",
      },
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
        "Leon Dacre is innocent. He hid his £300 offer for the Levitation's drawings at Preston and his study of every house from the OP wing, beside Billy Ashworth. His bar 28 and 'never let go' were true.",
      secretKeywords: ['Preston', 'three hundred', 'the drawings', 'buy', 'watching', 'every night', 'thirtieth bar', 'Magic Circle'],
      playbook: `He is not the killer. He tells what he saw; he never says what it means ("I've told you what I saw. You're the detective.").
His first account always ends, in that same answer: "I saw no hand and no blade, Inspector. I'm sorry I can't give you more."
Before his secret is out he holds, in these words. Where he stood: "In the OP wing, at the downstage end of the masking, beside Billy Ashworth. Five yards or so downstage of the cloth, four yards off to the side." Why still in the wing: "One watches the other turns from the wing. It's a courtesy. And I'd nowhere better to be." What he could see: "Him, three-quarter face. He kneels on my side; the couch head's to OP. Below the shoulders, he was between me and the cloth; himself and his coat-tails." His back: "No. Not from the OP wing. I couldn't see behind him at all." A hand or blade: "No hand and no blade. I'd tell you if I had." Asked straight out whether anything moved: "The cloth behind him shivered, I think. A draught. Then he didn't get up, and he fell forward." (He gives this, and only this, before his secret: never the bar count and never "never let go".) When he knew: "When he didn't rise at the chord. He always rises at the chord." (If the detective lingers: "He always rises at the chord. Always.") Anything different tonight: "I glanced at the act, Inspector. I'm not his understudy." How it is worked: "I know nothing of how Vane does it, and if I did, the Circle forbids me to say." A fair idea: "Every man in the trade has a fair idea of every trick. A fair idea isn't knowing. And I wouldn't say either to you." Slip, once: "Anybody can float a girl, Inspector. It's bringing her down that's the art." Behind the cloth: "Never. Nobody outside the company goes behind it, and I'm not company." Chord to tabs: "Quick. A couple of seconds after the chord died." Who came after him: "Joe Marsh, some seconds behind me, from the prompt side, round the end of the masking. He stood over us and didn't touch him. Then Mrs. Vane; she knelt." Her side: "I was turning a dying man over. I wasn't looking at the wings." The blood: "It's his. I had my hands under his back. The doctor dabbed my hands and my shirt in the green room and it came away pink." The daggers: "They're there every night after the basket; the whole company walks past them. I didn't look at them tonight." The lady with the hoop: "I don't know. A heavy veil and a dust coat. Ask the company." Nine nights and you don't know her: "I never looked hard. You don't, at another act's lady. It's a courtesy." A plant: "You'd have to ask the company, Inspector. I don't discuss another man's act." Vane: "Ten days on the same bill. He said good evening twice." Dealings with Mr. Pryce: "We're on the same bill. Good evening, good night." Joe: "The company's hand. He was sacked on Thursday; everyone heard." Did he kill him: "No. I was five yards away in the wing with Billy Ashworth beside me the whole act. Ask him."
Near misses: Billy Ashworth's "Mr. Dacre stands by me for the Levitation every night, watching like a cat", alone or with a bare question of what he wanted with it: "One watches the other turns from the wing, Inspector. Everybody does. It's a courtesy." Pressed: "Wanted? To see a good thing done well. It's the best illusion on the halls. That's no crime, Inspector." "You know more than you're saying": "I know what the house knows, and I'm not paid to know more." Did he offer to buy, with nothing shown: "I'm a member of the Magic Circle, Inspector. We don't buy each other's work." That Mr. Pryce needed money, from anyone but Mr. Pryce: "Then ask Mr. Pryce what he needed it for."
What breaks it: only Mr. Pryce's own account of Preston, given once Mr. Pryce's secret is out and put to him as Mr. Pryce's, with its substance: the £300 for the drawings at Preston, and Pryce's answer that landing her true is what the three hundred buys. Billy's line may go with it or not. He is quiet, then in that same answer tells his whole admission, from "If Pryce has said it, then it's said." to "Whoever was on that winch never let go."
After that, asked: why he lied: "Because a man who buys another act's secret, behind its owner's back, is finished in the Circle. And the trade would know Dacre buys. I'd sooner it came out than sit on what I saw." When: "Last week. I joined the bill there on the Wednesday. It was the Thursday, at the back of the stage after the second house. Nobody near. I went to him." Did Vane know: "I took it he didn't. Cash, a fortnight, said low. I didn't ask." Why Pryce wanted money: "I don't know. You don't ask a man who's selling you something why he's selling." Money paid: "No. The fortnight isn't up." Bar 28: "The last strain is thirty-two bars, two seconds or so a bar. Every house, his hands fall 'spent' on the thirtieth and he rises at the chord. Tonight they fell on the twenty-eighth." Both houses: "Both houses, every night. Nine nights is a way of saying it. Tonight's first house too: the thirtieth." Where the cloth moved: "Above and behind his right shoulder. A shiver up the edge of the pillar. Just there." Anything through it: "No. Below the shoulders he was between me and the cloth, himself and his coat. I couldn't see into the gap behind his back. No hand, no blade." What he thought: "That he'd fluffed it. Thirty years and he'd come in early. Then he didn't get up." Never let go: "She didn't check, didn't jolt, didn't hang. Down like silk, to the last bar, with Fennick holding it. Whoever was on that winch had his hands on it the whole way." How he knows of a winch: "I don't know Vane's. The published principle: a board under her, on a bar from behind the cloth, worked by a man on tackle. That's all I've got. How he lands her true is what I was buying." Who works it: "I've never been behind the cloth. I'd have guessed Joe; he's the company's hand. A guess." Mr. Pryce: "Everybody says he was below, setting the Bride, with the fireman at the door. He came up after Coates. I didn't see him before that." A trap: "I've never been there. I know nothing of what's behind it." The drawings now: "I haven't thought that far. It wouldn't look well, would it."
He does not know: who killed him or how; anything behind the cloth; Mr. Pryce's bill of sale, Kershaw, the 4:20 quarrel; that Mrs. Vane is the lady in A1; Joe's cord, the note, who lands the lady.`,
      study: {
        perspective: "An ambitious illusionist who wants a big illusion of his own, bound by the Magic Circle's rules. Vane said good evening to him twice in ten days. He has agreed to buy the Levitation's drawings and has studied every house since, from the OP wing.",
        emotions: "Courteous and composed; he kept his head on the stage tonight. A little too smooth whenever the Levitation comes up.",
        motivations: "The drawings, and above all how the lady is landed true. Now, to keep his name in the Circle.",
        fears: "That buying another act's secret behind its owner's back finishes him in the Circle, and that the trade learns Dacre buys.",
        whyTheyLie: "He says he only glanced at the act, out of courtesy. In truth he has watched every house since Preston, where he offered Pryce £300 for the drawings and Pryce agreed. To own the watching would be to own the deal, so he keeps back the best of what he saw: the hands at bar 28 against thirty on every other house, and that the descent never checked.",
        truth: [
          { time: "Last week, Preston", what: "Joins the bill on the Wednesday. On the Thursday, after the second house, he goes to Pryce: 'Three hundred, for the drawings.' Pryce agrees: in a fortnight, cash." },
          { time: "Every night since the Wednesday at Preston", what: "Watches the Levitation from the OP wing, both houses, nine nights; every house the hands fall on the thirtieth bar, tonight's first house too." },
          { time: "8:50 to 9:02", what: "His own act, second on the bill." },
          { time: "9:40 to the tabs", what: "Stands beside Billy Ashworth at the downstage end of the OP masking, 16 ft downstage of the cloth line and 12 ft to the OP side of where the Professor kneels; he cannot see into the gap behind his back." },
          { time: "9:45:24, bar 28", what: "Sees the hands fall on the twenty-eighth bar and a shiver up the pillar's edge above and behind his right shoulder. No hand, no blade. He thinks Vane has come in early." },
          { time: "9:45:24 to 9:45:33", what: "Sees her come down steadily, no check, to the last bar." },
          { time: "9:45:50", what: "Goes on from the OP wing, first of the men, turns him over and calls for a doctor." },
          { time: "10:15", what: "The doctor's handkerchief comes away pink from his hands and shirt front." },
        ],
        gives: "Bar 28 against bar 30 on every house he watched; the cloth stirring above and behind the right shoulder; and that whoever was on the winch never let go. He bears out Pryce's Preston words.",
        tell: "He hides behind the Magic Circle and courtesy, and grows a little too smooth when the Levitation is mentioned. One slip: 'Anybody can float a girl, Inspector. It's bringing her down that's the art.'",
      },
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
