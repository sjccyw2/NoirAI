import { Scenario } from '../types';

export const CASE_016: Scenario = {
  id: 'case_016',
  title: 'A Slave Went In',
  era: 'Pompeii, the day before the elections, March AD 79',
  difficulty: 'Medium',
  introText: `Pompeii, March, AD 79: the day before the elections. You are a detective visiting the town with your partner, and the surviving duumvir, who trusts you, has given you until sunset. Here a slave's word is evidence only under torture, and when a master is murdered, the slaves who were with him and did not save him are put to the question.

Gnaeus Marcius Felix, a freedman's son grown rich on fish sauce and loans, was standing for duumvir against Publius Cassius Varro. This morning in the forum he said to Varro, in front of his people, "After the vote, Cassius, we settle everything," and asked him to the baths. He had hired the whole of Marcia Hedone's baths for the first hour after the bell, and nobody else was admitted. The party came half an hour before the bell and exercised in the yard. At the bell they went into the changing room: his gladiator Ferox went on into the cold room, and his freedman Januarius and his physician Demetrios through to the benches in the warm room. Felix always took the hot room alone for the first half hour.

A little after the half hour his secretary, Nicias, screamed in the hot room. Felix lay face down in the hot plunge. Demetrios felt him: "Hot as a loaf. He died this moment." Januarius said, "Hold the slave." The bath-keeper cried out that the boy had never left the changing room; the boy said he had been out of the house on his master's business. The duumvir's clerk has found that Felix went in with his slave a little after the bell, that the slave came out and later went in again, and that a slave who kills goes out by the back and comes in by the front. He has had what his men gathered carried into the hot room, and has read none of it.`,
  commonKnowledge:
    "Gnaeus Marcius Felix, who had hired Marcia Hedone's baths for his party for the first hour after the bell, was found face down in the hot plunge a little after the half hour, when his secretary Nicias screamed; the physician Demetrios felt him and said he had only just died. The duumvir's clerk has found that Felix went into the hot room with his slave a little after the bell, that the slave came out and later went in again; Nicias is to be put to the question at sunset, and Ferox, as the dead man's slave, is held with him.",
  summary:
    'Pompeii, AD 79, election eve: a rich candidate lies drowned in the hot plunge of a hired bathhouse, and his slave goes to the question at sunset.',
  tags: ['#Pompeii', '#RomanBaths', '#ElectionEve'],
  crimeScene: {
    victimName: 'Gnaeus Marcius Felix',
    causeOfDeath: 'Drowned in the hot plunge',
    location: 'The hot room of the baths of Marcia Hedone, Pompeii',
    timeOfDeath: 'Not stated. He was found a little after the half hour, and the physician, feeling the body then, said he had only just died.',
    clues: [
      'The body, lifted from the hot plunge. Bruises on both shoulders, as from hands pressing down from behind. Shreds of skin under the nails of the right hand. A heavy gold ring on the left hand.',
      'The hot plunge. The water is hotter than blood, as hot as a man can sit in.',
      "A plain clay oil flask with the baths' stamp, on the rim of the plunge. Full.",
      "In the doorway, where Nicias dropped them: Felix's own bronze ring of strigils and his own oil flask, marked with his name. The flask is full and stoppered.",
      'The towel basket, carried in from the changing room, where it stands beside the warm-room door: six towels, soaked through, every one.',
      'Felix\'s clothes from his niche. The seal-thread of his belt-case is broken. Inside, one small tablet in his hand: "Januarius: Varro loan, 250 out, 300 written. Ask him."',
      'Two halves of a wax tablet, pulled out by the stoker when the cold-room drain backed up after the ninth hour, and carried in with the things from the counter. The sale of the gladiator Ferox to Lentulus, agent of a Capuan school, eight thousand, sealed by Felix this day.',
      "Found on Nicias: an empty satchel; a wax tablet in Felix's hand listing twelve names and sums, with a fresh seal pressed beside each name; and twenty-four denarii sewn into the hem of his tunic. His tunic is dry. His feet are grey with street dust.",
      'Hedone\'s tally board, taken from the counter by the clerk after the ninth hour. A line for each half hour by the water clock, and against it whoever passed the street door:\nHalf an hour before the bell: the party, in.\nJust after the bell: "Felicio out."\nThen: "Felicio in."\nAt the half hour: "Nicias in."\nNowhere on the board is there a mark for Nicias going out.',
      'A cup of honeyed wine, found standing in a clothes niche in the changing room. Untouched.',
      'The clerk\'s record of the two free witnesses.\nJanuarius: "I lay on the bench from just after the bell. Felix went through with his slave. The slave came out. Later the slave went in again, and screamed."\nDemetrios: "I was on the far bench. Felix passed with a slave carrying towels; I did not look at his face. Which slave? The secretary, I took it. The slave came out when Syrus had finished the freedman\'s back and begun on his legs. A good while later the slave went in again, dressed now, with the strigils. The freedman never left his bench. When I touched the body it was hot as a loaf; he died that moment."\nThe men idling at the street door, free men of the town: "Nobody went out by this door after the bell but the bath boy, and he came back with a cup. Nobody was in the yard after they all went in; we were waiting to see the gladiator come out. At about the half hour the dead man\'s secretary ran in from the street, dusty."\nThe clerk\'s note: "The bath-keeper, a freedwoman of the dead man, says the slave sat in the changing room from the bell to the half hour. The slave says he was out of the house, and he was seen to run in from the street. So the woman is wrong or lying. But nobody can say when he went out, and two free men saw him go in with his master a little after the bell. A slave who kills goes out by the back and comes in by the front."',
    ],
    backgroundStory:
      "Pompeii, the baths of Marcia Hedone, the day before the elections, March AD 79. Nobody here tells the time by a clock: the only clock is the water clock on Hedone's counter, and people speak of 'the bell', 'a little after the bell' and 'the half hour'. The bell that opens the hot room rings at the eighth hour; 'the quarter' is a quarter of an hour after it, 'the half hour' half an hour after it, and the ninth hour an hour after it. Gnaeus Marcius Felix, 52, a freedman's son rich from fish sauce and loans, was standing for duumvir against Publius Cassius Varro; he had no children, and his heir is a brother's son at Puteoli. In the forum this morning he said to Varro, in front of his people, 'After the vote, Cassius, we settle everything,' and asked him to the baths. He hired the whole house for his party for the first hour after the bell; nobody else was admitted, and he always takes the hot room alone for the first half hour after the bell. The house: the street door, where idlers stood to watch the gladiator; Hedone's counter, with the water clock and her tally board, which looks into the yard and at the door of the changing room but not into the room; the yard, with a small open pool. The changing room has clothes niches, pillars and the attendants' shelf of towels and house oil flasks, and four ways out and no more: the door to the yard; the cold room; the warm room; and a back door straight onto the furnace yard and the lane, which the stoker keeps barred on his side and opens only when told. There is no passage. The warm room is dim, with two benches on the right of the way through; the masseur works at the nearer one, standing on its far side, between the benches. The hot room, with its hot plunge, is reached only through the warm room, by a heavy door kept shut for the heat. The towel basket stands in the changing room beside the warm-room door. The routine: on bath days Nicias carries towels and his master's own flask in behind Felix, settles him, leaves the flask on the rim of the plunge, comes out, and goes in again at the half hour with his master's strigils to scrape him. Attendants in the hot rooms wear a towel knotted at the hips and nothing else. The baths stand on the long street that runs down to the Stabian gate, shop after shop. A man of equestrian rank wears the gold ring; a slave wears none. A slave's word is evidence only under torture; when a master is murdered, the slaves who were with him and did not save him are put to the question and may die for it. Today the party came half an hour before the bell: Felix, Januarius, Nicias, Ferox and Demetrios; Varro came on foot with one slave, who waited at the street door. Until the bell they exercised in the yard: Nicias oiled his master, Varro and Demetrios threw the ball in their tunics, the gladiator stripped and lifted stones, Januarius sat with his tablets; nobody wrestled. At the bell they went to the changing room; Ferox went into the cold room, as he does the day before a fight; Januarius and Demetrios went through to the benches in the warm room. A little after the half hour Nicias screamed in the hot room and everyone ran in: Felix lay face down in the hot plunge. Demetrios felt the body and said, 'Hot as a loaf. He died this moment.' Januarius said, 'Hold the slave.' Hedone cried out, before the slave had said a word, 'He never left the changing room. I had him under my eye from the bell.' Nicias, as they took him, said, 'I was out of the house, on my master's business.' The duumvir's clerk took the statements of the two free men who were in the warm room, Januarius and Demetrios, and his man asked the idlers at the street door: nobody out by that door after the bell but the bath boy, nobody in the yard, and the secretary running in from the street at the half hour. His finding, known to all: Felix went into the hot room with his slave a little after the bell; the slave came out; later the slave went in again, and Felix was dead; the physician says he had only just died. Nicias says he was out of the house all that time but will not say where. The bath-keeper says he sat in the changing room the whole time. The clerk has written that the woman is wrong or lying, since the boy was seen to run in from the street, but that nobody can say when he went out, and a slave who kills goes out by the back and comes in by the front. Two free men saw the slave go in, and for him that ends it: he has had everything his men gathered carried into the hot room, Hedone's tally board with it, and read none of it. Nicias is to be put to the question at sunset, and Ferox, as the dead man's slave, is held with him. Others in the house, not suspects: Demetrios, 30, Felix's Greek physician, a free man and a guest, who wears sandals and no ring; Syrus the masseur, Felicio the cloakroom boy, who is ten, and Glaucus the stoker, Hedone's slaves.",
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case16/Crimescene.png',
  killerId: 's_003',
  // The cold open, read by the narrator. Public facts only; it says nothing that
  // points towards or away from anyone, and no clock time.
  opening: [
    {
      image: 'open/01-pompeii.png',
      caption: 'Pompeii, AD 79. The eve of the elections.',
      say: 'Pompeii, in March of the year seventy-nine. Tomorrow the town chooses its magistrates, and one of the two candidates is already dead.',
    },
    {
      image: 'open/02-baths.png',
      caption: 'The baths of Marcia Hedone.',
      say: "Gnaeus Marcius Felix, rich from fish sauce and loans, had hired Marcia Hedone's baths for his party, and asked his rival along as his guest.",
    },
    {
      image: 'lineup',
      caption: 'Five who were in the house.',
      say: 'Five will answer for this afternoon. His body slave. The bath-keeper. His rival. His freedman. And his gladiator.',
    },
    {
      image: 'open/04-bell.png',
      caption: 'The bell. The hot room opens.',
      say: 'At the bell the hot room opened. Felix always took it alone for the first half hour.',
    },
    {
      image: 'open/05-scream.png',
      caption: 'A little after the half hour. A scream.',
      say: "A little after the half hour his secretary went in, and screamed. Felix lay face down in the hot plunge. 'Hot as a loaf,' said the physician. 'He died this moment.'",
    },
    {
      image: 'open/06-clerk.png',
      caption: "The clerk's finding.",
      say: "The duumvir's clerk has his finding: the slave went in with his master, came out, and went in again. At sunset the boy is to be put to the question.",
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'You have until sunset, detective.',
    },
  ],
  // One place to walk: the hot room, with the doorway to the warm room. Exhibits 1 to 4 lie
  // where they were found; exhibits 5 to 9 stand on (or, for the basket, beside) the trestle
  // table the clerk had set up against the hot-room wall beside the doorway. Exhibits 10 and 11
  // have no hotspot. Yaw and pitch are measured on the finished panorama.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: -5, pitch: -15 },
    greeting: "The hot room, boss, and what a heat. The clerk's had what his men found carried in and set out on his table. Look around, or ask me.",
    hotspots: [
      {
        clue: 0,
        yaw: 12,
        pitch: -30,
        label: 'Beside the plunge',
        line: 'Felix, boss, lifted out of the hot plunge. Bruises on both shoulders, as from hands pressing down from behind. Shreds of skin under the nails of his right hand. A heavy gold ring on his left.',
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: -12,
        pitch: -12,
        label: 'Hot plunge',
        line: "The hot plunge, boss. The water's hotter than blood: as hot as a man can sit in.",
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: -33,
        pitch: -10,
        label: 'Flask on the rim',
        line: "A plain clay oil flask with the baths' stamp, boss, on the rim of the plunge. Full.",
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: -129,
        pitch: -50,
        label: 'In the doorway',
        line: "In the doorway, where Nicias dropped them, boss: Felix's own bronze ring of strigils and his own oil flask, marked with his name. The flask is full and stoppered.",
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: -40,
        pitch: -28,
        label: 'Towel basket',
        line: 'The towel basket, boss, carried in from the changing room, where it stands beside the warm-room door. Six towels in it, soaked through, every one.',
        photo: 'scene/clue-5.png',
      },
      {
        clue: 5,
        yaw: -54,
        pitch: -11,
        label: "Felix's clothes",
        line: 'Felix\'s clothes from his niche, boss. The seal-thread of his belt-case is broken. Inside, one small tablet in his own hand: "Januarius: Varro loan, 250 out, 300 written. Ask him."',
        photo: 'scene/clue-6.png',
      },
      {
        clue: 6,
        yaw: -72,
        pitch: -16,
        label: 'Broken wax tablet',
        line: 'Two halves of a wax tablet, boss, pulled out by the stoker when the cold-room drain backed up after the ninth hour, and brought in from the counter. The sale of Ferox to Lentulus, agent of a Capuan school: eight thousand, sealed by Felix today.',
        photo: 'scene/clue-7.png',
      },
      {
        clue: 7,
        yaw: -90,
        pitch: -19,
        label: 'Satchel, tablet and coins',
        line: "Found on Nicias, boss: an empty satchel; a wax tablet in Felix's hand with twelve names and sums, a fresh seal by each name; and twenty-four denarii sewn into his tunic hem. His tunic is dry; his feet are grey with street dust.",
        photo: 'scene/clue-8.png',
      },
      {
        clue: 8,
        yaw: -104,
        pitch: -7,
        label: 'Tally board',
        line: "Hedone's tally board from her counter, boss: who passed the street door, half hour by half hour. The clerk took it after the ninth hour. It's in the case file to read through.",
        photo: 'scene/clue-9.png',
        unread: true,
      },
    ],
    extras: [
      { name: 'Where Felix lies', detail: "The clerk's men lifted him out of the plunge and laid him on the floor beside it, under a sheet drawn up over his shoulders. Nothing more about him that helps." },
      { name: 'The steps and the rim of the plunge', detail: "Two broad marble steps lead down into the water, and a knee-high marble kerb runs along the near side. Apart from the flask standing on the rim, nothing about them that helps." },
      { name: 'The basin', detail: "A round marble basin on a fluted pedestal, by the wall at the door end, with a trickle of cool water running into it for splashing the face. Nothing in it that helps." },
      { name: 'The floor and the heat', detail: "White mosaic with black bands, wet and hot underfoot from the furnace beneath: that's what the bath clogs are for, boss. The air is thick with steam. Apart from Felix, the basket and the things in the doorway, nothing on the floor that helps." },
      { name: 'The vault and the light', detail: "A vaulted ceiling, stained with steam. The only light is the sun through one round opening at the top of the vault, over the plunge; the corners are dim. Nothing up there that helps." },
      { name: 'The walls', detail: "Plaster painted in red and yellow panels over a black base, sweating with the steam, and one small empty niche in the right-hand wall. Nothing on them that helps." },
      { name: 'The bench', detail: 'A low marble bench along the right-hand wall, for sitting out the heat. Empty. Nothing on it that helps.' },
      { name: 'The heavy door', detail: 'The only way in or out of the hot room: a heavy wooden door, kept shut for the heat, standing open now. Beyond it is the warm room, dim, with two benches on the right of the way through, and beyond that the changing room.' },
      { name: "The clerk's table", detail: 'A wooden trestle table the clerk had set up against the wall beside the doorway, to hold what his men carried in from the rest of the house; the towel basket stands on the floor at its end. Apart from what is on it, nothing about it that helps.' },
      { name: 'The rest of the house', detail: "Not in this room, boss: the warm room, the changing room, the cold room, the yard and Hedone's counter are all out through that door. Whatever else was found there is in the case file." },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    panels: [
      {
        image: 'finale/q7m3c-1.png',
        caption: 'The forum. A word in the ear.',
        say: "In the forum Felix whispered to Varro: Januarius lends what I give him to lend. Varro's campaign ran on Felix's money, and Felix meant to settle after the vote.",
      },
      {
        image: 'finale/q7m3c-2.png',
        caption: 'The bell. A slave sent away.',
        say: 'At the bell Varro heard Felix send his slave out by the furnace yard. He sent the house boy for wine.',
      },
      {
        image: 'finale/q7m3c-3.png',
        caption: 'A slave went in.',
        say: "Felix called for towels without turning. Varro slid off his ring, knotted a towel at his hips, shouldered five more, took a house flask and followed. Nobody looks at a slave's face.",
      },
      {
        image: 'finale/q7m3c-4.png',
        caption: 'The hot plunge.',
        say: 'Felix sat in the plunge and held a hand back for the oil. Varro put him under. In that heat the body stayed warm.',
      },
      {
        image: 'finale/q7m3c-5.png',
        caption: 'Red to the chest.',
        say: 'Red to the chest, his ring back on, Varro told the gladiator: we have been here together since the bell.',
      },
      {
        image: 'finale/q7m3c-6.png',
        caption: 'Only one man could have been there.',
        say: "A ring's white band. Boot-white feet. A sword-cut on the back. Not in the changing room, the cold room or the yard. Only Varro.",
      },
    ],
  },
  timekeeping:
    "The bell that opens the hot room rings at the eighth hour, 2:00 PM; 'half an hour before the bell' is 1:30 PM, 'the quarter' is 2:15 PM, 'the half hour' is 2:30 PM, and the ninth hour, an hour after the bell, is 3:00 PM. Nobody in the case uses a clock time: the only clock is the water clock on the bath-keeper's counter.",
  globalTimeline: [
    // ---- Before today ----
    {
      time: 'Before today',
      description:
        "Gnaeus Marcius Felix, 52, a freedman's son rich from fish sauce and loans, stands for duumvir against Publius Cassius Varro; the vote is tomorrow. He has no children; his heir is a brother's son at Puteoli. Varro is of an old family of the town and served in Judaea as a military tribune. A man of equestrian rank wears the gold ring; a slave wears none. A slave's word is evidence only under torture, and when a master is murdered the slaves who were with him and did not save him are put to the question and may die for it.",
      witnesses: ['all'],
    },
    {
      time: 'Before today',
      description:
        "The house of Marcia Hedone: the street door; her counter, with the water clock and her tally board, looking into the yard and at the door of the changing room but not into the room; the yard with its small open pool. The changing room has clothes niches, pillars and the attendants' shelf of towels and house oil flasks, and four ways out: the yard door, the cold room, the warm room, and a back door onto the furnace yard and the lane, barred by the stoker on his side and opened only when he is told. There is no passage. The warm room is dim, with two benches on the right of the way through; the masseur works at the nearer, standing on its far side between the benches. The hot room, with its hot plunge, is reached only through the warm room, by a heavy door kept shut for the heat. The towel basket stands in the changing room beside the warm-room door. The baths stand on the long street that runs down to the Stabian gate.",
      witnesses: ['all'],
    },
    {
      time: 'Before today',
      description:
        "The routine: on bath days Nicias carries towels and his master's own flask in behind Felix, settles him, leaves the flask on the rim of the plunge, comes out, and goes in again at the half hour with his master's strigils to scrape him. Attendants in the hot rooms wear a towel knotted at the hips and nothing else. Felix always takes the hot room alone for the first half hour after the bell, when it is fiercest.",
      witnesses: ['all'],
    },
    {
      time: 'Before today',
      description:
        "Hedone's rule against clothes thieves: nobody leaves her house except past her counter. The back door is barred on Glaucus the stoker's side and he opens it only when told. Through the wall behind her counter she hears his shovel at the furnace all day. She marks on her tally board, by the half hour of the water clock, whoever passes the street door, in and out.",
      witnesses: ['s_002'],
    },
    {
      time: 'Before today',
      description:
        "Marcia Hedone, 41, was Felix's slave; he freed her fifteen years ago. She keeps the baths, and Felix holds the mortgage on them.",
      witnesses: ['s_001', 's_002', 's_004'],
    },
    {
      time: 'Before today',
      description:
        "Nicias, 19, is Hedone's son. She bore him in Felix's house before she was freed, so he stayed Felix's. Felix has named a price for him three times, and raised it each time. Hedone keeps the boy's savings in her strongbox; he brings them a little at a time from what passes through his hands, and she knows where they come from. Hardly anyone knows she is his mother.",
      witnesses: ['s_001', 's_002'],
    },
    {
      time: 'Before today',
      description:
        "Januarius has known all Nicias's nineteen years that Hedone is his mother: he was in the house when she carried him. He has never said it aloud. Hedone and Nicias both know that he knows.",
      witnesses: ['s_001', 's_002', 's_004'],
    },
    {
      time: 'Before today',
      description:
        'Felix has promised Nicias his freedom three times and raised the price each time; everyone in his household knows it.',
      witnesses: ['s_001', 's_002', 's_003', 's_004'],
    },
    {
      time: 'Before today',
      description:
        "Gnaeus Marcius Januarius, 50, Felix's freedman, has been his man of business for thirty years; every coin of Felix's passes through his hands. He taught Nicias his letters. Nicias, Felix's Greek body slave and secretary, keeps the true account book in his own hand. Januarius draws up all of Felix's bonds. Until the heir comes from Puteoli, Januarius has the keys; the heir has never seen the books.",
      witnesses: ['s_001', 's_004'],
    },
    {
      time: 'Before today',
      description:
        "For three years Januarius has helped himself to Felix's money. The largest piece is Varro's campaign: it runs on Felix's money, lent in Januarius's name, because a candidate cannot be seen borrowing from his rival. Two hundred and fifty thousand sesterces went out; Januarius wrote the bond for three hundred thousand, and the fifty is his. He fears the true book, which Nicias keeps and which says 250. He does not know whether Felix has looked.",
      witnesses: ['s_004'],
    },
    {
      time: 'Before today',
      description:
        "Nicias's true book: Varro's whole campaign runs on a loan of 250,000 sesterces of Felix's money, written as 300,000 in Januarius's name. The extra fifty is Januarius helping himself; it is entered nowhere in the book, as interest or as anything else. Felix found it himself, by laying Varro's bond beside the book; Nicias never had to tell him, and does not know what Felix meant to do about it. Januarius knows Nicias knows. The bond can be called on demand. Nicias has seen the bond.",
      witnesses: ['s_001'],
    },
    {
      time: 'Before today',
      description:
        "Varro is bankrupt. He has quietly sold his household off one by one; his father went to the baths in a litter with twelve slaves. His campaign runs on a bond for 300,000 sesterces in the name of the freedman Januarius: he received 250,000 and signed for 300,000. If it is called he falls below the equestrian census and loses the gold ring. Until this morning he thought he owed a freedman who could be managed.",
      witnesses: ['s_003'],
    },
    {
      time: 'Before today',
      description:
        "Varro carries an old sword-cut across the back of his left shoulder blade from Judaea, got when he turned to pull a man out of the press. A wound in the back needs explaining, and he does not show it; asked, he says 'the shoulder'.",
      witnesses: ['s_003'],
    },
    {
      time: 'Before today',
      description:
        "Ferox, 26, is a gladiator Felix owns and shows off. The brand of the Capuan school is on his right shoulder, and the whip and the sand have marked his back; the town knows his back. Felix promised him the wooden sword, his freedom from the arena, after tomorrow's games.",
      witnesses: ['s_001', 's_003', 's_004', 's_005'],
    },
    {
      time: 'Before today',
      description:
        "Ferox can write his name and nothing more; paper means nothing to him unless he sees it go in somewhere. He knows bodies and blades. On the sand at noon he has seen men killed in the morning still warm at evening: a man who dies in the heat stays warm.",
      witnesses: ['s_005'],
    },
    {
      time: 'Before today',
      description:
        "Januarius knows the feet of the house: Nicias's are brown, in sandals; Ferox's are as brown and broad as a farm cart; Demetrios goes in sandals and wears no ring; Januarius himself wears no ring.",
      witnesses: ['s_004'],
    },
    {
      time: 'Before today',
      description:
        "When Nicias is not there to carry his towels, Felix calls for the house boy without turning round. He never looks at whoever carries his towels.",
      witnesses: ['s_001'],
    },
    // ---- The morning ----
    {
      time: 'Morning',
      description:
        "In the forum Felix says to Varro, aloud, in front of his people: \"After the vote, Cassius, we settle everything,\" and asks him to the baths this afternoon.",
      witnesses: ['all'],
    },
    {
      time: 'Morning',
      description:
        "In the forum, after the public words, Felix leans to Varro's ear and says: \"Januarius lends what I give him to lend.\" He asks him to the baths: \"Let the town see what friends we are.\" Varro understands that the money was never the freedman's, and that Felix owns him whether he wins or loses. He knows that if he refused to come, the town would read it as fear.",
      witnesses: ['s_003'],
    },
    {
      time: 'Morning',
      description:
        "In the forum Felix leans in and says something low into Varro's ear. Nicias and Januarius, standing by, see it and do not catch the words.",
      witnesses: ['s_001', 's_004'],
    },
    {
      time: 'Morning',
      description:
        "At the whisper Januarius sees Varro's face go still, the way a soldier's does. He guesses that Felix told him the money is Felix's, not his, and keeps the guess to himself.",
      witnesses: ['s_004'],
    },
    {
      time: 'Morning',
      description:
        "In the forum Felix sells Ferox to Lentulus, agent of a Capuan school, for eight thousand, laughing about it, after promising him the wooden sword. Januarius draws up the sale tablet; Nicias stands by; Felix seals it, ties the seal-thread of his belt-case over it and puts it in the case. Ferox stands there and watches it done. Nicias later enters the sale in the book.",
      witnesses: ['s_001', 's_004', 's_005'],
    },
    {
      time: 'Morning',
      description: 'In the forum Varro hears Felix laughing with his people that he has sold his gladiator Ferox to Lentulus, the agent of a Capuan school, the same man he had promised his freedom.',
      witnesses: ['s_003'],
    },
    {
      time: 'Morning',
      description:
        "After the forum Felix has Nicias draw up the demand on Varro's bond, dated for the day after the vote.",
      witnesses: ['s_001'],
    },
    {
      time: 'Morning',
      description:
        "Felix writes himself a note on a small tablet and keeps it in his belt-case: \"Januarius: Varro loan, 250 out, 300 written. Ask him.\" He has not yet asked.",
      witnesses: [],
    },
    {
      time: 'Morning',
      description:
        "Felix comes to Hedone's door about hiring the house. On his way out he says to her: \"After the vote I take the baths. You may keep the counter.\" Then he laughs and goes.",
      witnesses: ['s_002'],
    },
    {
      time: 'Before the party comes',
      description: "Hedone sets the house flasks on the attendants' shelf and the towels in their stacks, and counts them, as she does every day.",
      witnesses: ['s_002'],
    },
    // ---- The afternoon ----
    {
      time: 'Half an hour before the bell (about 1:30 PM)',
      description:
        "The party arrives: Felix, Januarius, Nicias, Ferox and Demetrios the physician. Varro comes on foot with one slave, who waits at the street door among the usual idlers come to see the gladiator. Felix has the whole house; nobody else is admitted.",
      witnesses: ['all'],
    },
    {
      time: 'Half an hour before the bell (about 1:30 PM)',
      description:
        "Hedone marks the party in on her board. She notices that Varro comes on foot with one slave behind him, where his father came in a litter with twelve; and that he wears the gold ring and a gentleman's closed boots.",
      witnesses: ['s_002'],
    },
    {
      time: 'From half an hour before the bell to the bell (about 1:35 to 2:00 PM)',
      description:
        "The yard. Felix strips, keeping his gold ring on, and Nicias oils him for exercise. Varro and Demetrios throw the ball, both in their tunics. Ferox strips and lifts stones for the idlers at the street door, who cheer him. Januarius sits with his tablets. Nobody wrestles.",
      witnesses: ['all'],
    },
    {
      time: 'From half an hour before the bell to the bell (about 1:35 to 2:00 PM)',
      description:
        "Only Felix and Ferox strip in the yard. Ferox does not see Varro's back. Some of the idlers stay on at the street door after the bell, hoping to see him come out.",
      witnesses: ['s_005'],
    },
    {
      time: 'From half an hour before the bell to the bell (about 1:35 to 2:00 PM)',
      description: "Varro keeps his tunic on in the yard; nobody in the house has seen his back today before the bell. His own slave waits among the idlers at the street door.",
      witnesses: ['s_003'],
    },
    {
      time: 'At the bell (about 2:00 PM)',
      description:
        'They all go into the changing room. Ferox goes on into the cold room and the cold plunge, as he does the day before a fight. Januarius and Demetrios go through to the benches in the warm room.',
      witnesses: ['all'],
    },
    {
      time: 'At the bell (about 2:00 PM)',
      description:
        "In the changing room Felix gives Nicias a satchel of twelve purses and a wax tablet of names and sums, and says low: \"Go now, by the furnace yard. Back by the half hour.\" The twelve are the men who deliver the districts tomorrow; Felix has warned each to be at his door. The gentleman Varro is undressing at the next niche; Nicias does not know whether he heard. Januarius, walking through to the warm room, is near enough to see the satchel pass and to see Nicias go to the back door; Nicias sees him see. Nicias never undresses. His master's bronze strigils stay in the niche, as they always do until the half hour, and his master's own flask, marked with his name, stays beside them, because there is nobody to carry it in. Nicias knocks at the back door; Glaucus the stoker opens it from the furnace-yard side, lets him out and bars it again behind him.",
      witnesses: ['s_001'],
    },
    {
      time: 'At the bell (about 2:00 PM)',
      description:
        "Undressing at the niche next to Felix's, Varro hears Felix give Nicias a satchel and say low: \"Go now, by the furnace yard. Back by the half hour.\" He sees Nicias go out by the back door onto the furnace yard. On election eve he takes a satchel like that for purses of vote money: an errand no slave can explain, and nobody at the front saw him go. He sees the gladiator go into the cold room, and Januarius and the physician go through to the warm room.",
      witnesses: ['s_003'],
    },
    {
      time: 'At the bell (about 2:00 PM)',
      description:
        "Varro decides at once. If he wins tomorrow, Felix owns the duumvir; if he loses, Felix calls the debt and he loses the ring. With Felix dead his only rival is gone; but a rival's death points at the other candidate, so it must be the slave's work. If the slave is blamed, the slave who keeps the true book dies, and whatever he says of a gentleman's debts under torture is a slave's slander. The heir at Puteoli has never seen the books, and Januarius, who took fifty thousand on this very loan, will make the book agree with the bond. With Nicias gone, Felix will call for the house boy to carry his towels; if the house boy is not there, whoever answers is the boy. Afterwards he will need somewhere to cool off: the cold room, with a slave in it, and a slave says what he is told.",
      witnesses: ['s_003'],
    },
    {
      time: 'At the bell (about 2:00 PM)',
      description:
        "Passing through the changing room, Januarius sees Felix hand Nicias a satchel and send him to the back door, the one onto the furnace yard. He does not hear the words. He undresses and goes straight through to the warm room with Demetrios. From the bell he knows the boy is out of the house, or on his way.",
      witnesses: ['s_004'],
    },
    {
      time: 'At the bell (about 2:00 PM)',
      description: 'Ferox sees Nicias in the changing room in the first moments, then goes into the cold room and gets into the cold plunge. He means to wait there for the changing room to empty.',
      witnesses: ['s_005'],
    },
    {
      time: 'At the bell (about 2:00 PM)',
      description:
        "Through the wall behind her counter Hedone hears Glaucus's shovel stop, just once, right at the bell, for about as long as it takes to lift a bar and drop it again. She thinks nothing of it: he drinks. It does not stop again all the hour. After the bell she does not see Nicias again until the half hour.",
      witnesses: ['s_002'],
    },
    {
      time: 'From the bell to the half hour (about 2:00 to 2:30 PM)',
      description:
        "Nicias runs the round down the long street from the baths to the Stabian gate. Each of the twelve is waiting at his door, takes his purse and presses his seal in the wax beside his name, in this order: Sittius the innkeeper at the corner by the baths; Fuficius the felt-maker; Gavius who hires out mules; Rusticus the baker; Paquius at the cook-shop; Verus the garland-seller; Statius the smith; Aelius who runs the porters; Primus the carpenter; Sabinus the oil-seller; Lollius the potter; and last, Crescens the fuller, by the Stabian gate. From each purse Nicias keeps two denarii, as he has done before: twenty-four, sewn into the hem of his tunic. He is late by the end.",
      witnesses: ['s_001'],
    },
    {
      time: 'From the bell to the half hour (about 2:00 to 2:30 PM)',
      description:
        "Nobody is in the yard or at the pool. Nobody comes in or goes out by the street door except the cloakroom boy Felicio, out and back. Some of the idlers stay at the street door the whole hour, hoping to see the gladiator come out. Hedone cannot see into the changing room, the cold room or the warm room.",
      witnesses: ['s_002'],
    },
    {
      time: 'Just after the bell (about 2:02 PM)',
      description:
        "Januarius lies face down on the nearer bench, on the right of the way through, his cheek on his arm, facing the way through. Syrus the masseur stands on the far side of his bench, between the two benches, bent over his back. Demetrios takes the far bench. Nothing stands between Januarius's eyes and the way through. He does not leave the bench again until the scream. There is no clock in the warm room; he reckons time by where Syrus has got to.",
      witnesses: ['s_004'],
    },
    {
      time: 'A little after the bell (about 2:03 PM)',
      description:
        "In the changing room Varro sends Felicio the cloakroom boy to the cookshop at the corner for honeyed wine, \"not the house wine\", and tells him: \"Set it by my clothes.\" He wants no boy there to see what he takes from the shelf, and no boy to answer when Felix calls. The changing room is empty but for Felix and him.",
      witnesses: ['s_003'],
    },
    {
      time: 'A little after the bell (about 2:03 PM)',
      description: 'From the water of the cold plunge Ferox hears the gentleman out in the changing room sending the cloakroom boy for honeyed wine: "Set it by my clothes." He does not see it.',
      witnesses: ['s_005'],
    },
    {
      time: 'A little after the bell (about 2:03 PM)',
      description:
        "Felicio comes past Hedone's counter and says the gentleman has sent him to the cookshop at the corner for honeyed wine, \"not the house wine\". She takes it as an insult to her wine, lets him go, and marks \"Felicio out\" on her board.",
      witnesses: ['s_002'],
    },
    {
      time: 'A little after the bell (about 2:05 PM)',
      description:
        "Felix, his own slave gone, calls over his shoulder without looking, \"Boy! Towels and oil,\" and walks to the warm room. Varro slides his gold ring off his left hand into his folded toga, knots one towel at his hips as the attendants do, puts five more on his right shoulder beside his face with his right hand up to steady them, takes a plain house flask from the attendants' shelf and carries it low in his left hand, and follows a pace behind with his eyes down. He does not look back at the cold-room door. If anyone knew him on the way in, nothing had happened yet: it would be a joke about carrying Felix's towels.",
      witnesses: ['s_003'],
    },
    {
      time: 'A little after the bell (about 2:05 PM)',
      description:
        "From the cold plunge Ferox hears his master call, \"Boy! Towels and oil,\" and steps going. He comes to the cold-room doorway and sees two backs going into the warm room, a few steps, no more: his master, and a man with a towel knotted at his hips the way the attendants wear it and towels up on his right shoulder. The second back has no brand and no stripes: clean skin, and one old sword-cut across the left shoulder blade, clear of the towels, made by a blade and well healed. Nobody else is in the changing room. Ferox takes him for some house man answering for the boy who has gone for wine, supposes the gentleman has gone out to the yard, and thinks no more about it: the room is empty and he has his chance.",
      witnesses: ['s_005'],
    },
    {
      time: 'A little after the bell (about 2:06 PM)',
      description:
        "Varro passes the benches with the towels on his right shoulder between his face and the men on them: Januarius face down on the nearer bench, the masseur on its far side, the physician on the other. Nobody speaks to him, and as far as he sees nobody looks up.",
      witnesses: ['s_003'],
    },
    {
      time: 'A little after Januarius lay down (about 2:06 PM)',
      description:
        "Januarius, cheek on his arm, sees what passes at the height of a bench and no higher. Felix walks through to the hot room. A pace behind him comes a man with a stack of towels on his right shoulder, his right hand up to steady them, a flask hanging low in his left hand, swinging a little, and a towel knotted at his hips as attendants wear it. The man says nothing, not a word; the boy usually chatters at his master. The towels hide his face from Syrus and Demetrios. Januarius sees his feet, white to the ankle bone, the feet of a man who lives in closed boots, with grey hair on the shins; and past his knees, on the ring finger of the left hand, a broad white band, the band of a heavy ring worn for years. They are not Nicias's feet, and he did not need the feet to know it. Within a minute he believes he knows whose they are: two gold rings came into the house today, and one of them was walking in front; the other, with a gentleman's boots, is Cassius Varro's. He is not certain: he saw no face, and he will never say whose. He says nothing and lies still. The heavy door opens and shuts behind them.",
      witnesses: ['s_004'],
    },
    {
      time: 'A little after the bell (about 2:06 to 2:10 PM)',
      description:
        "With the changing room empty, Ferox gets out of the cold plunge, goes to Felix's niche, breaks the seal-thread of the belt-case and takes the sale tablet, which he knows because he saw it go in. There is another small tablet in the case; he leaves it, and leaves the case lying open in the niche with the thread hanging. He snaps the sale tablet in two over his knee, goes back into the cold room, pushes the halves down the drain and gets back into the water. He is out of the plunge about four minutes. Nobody is in the changing room the whole time, and he does not look at anyone else's niche.",
      witnesses: ['s_005'],
    },
    {
      time: 'A little after the bell (about 2:07 to 2:11 PM)',
      description:
        "In the hot room Felix lowers himself into the plunge and reaches a hand back for the oil without turning. Varro sets the house flask on the rim. Still on the rim, he takes Felix by the shoulders and puts him under, then goes into the water after him, to the chest, and holds him there. Felix claws back over his shoulder and scores Varro's right forearm: three lines on the inside. Varro holds on until he stops.",
      witnesses: ['s_003'],
    },
    {
      time: 'A little after the bell (about 2:07 to 2:11 PM)',
      description:
        "Through the heavy door Januarius hears water thrown about, the way Felix always wallowed. He thinks nothing of it at the time. Then nothing but the furnace, and Syrus breathing over him.",
      witnesses: ['s_004'],
    },
    {
      time: 'A little after the bell (about 2:11 to 2:16 PM)',
      description:
        "Varro's forearm is bleeding onto the towels. He plunges the whole stack to rinse the blood out and wrings them; that is why all six end up soaked. He waits to be sure, and lets his breath come back so as not to walk past the benches breathing like a man who has been fighting. He is red to the chest from the water.",
      witnesses: ['s_003'],
    },
    {
      time: 'Before the quarter (about 2:12 PM)',
      description:
        "The cloakroom boy puts his head into the cold room with a cup, looking for the gentleman. Ferox, alone in the cold plunge, says: \"Not here.\" The boy goes.",
      witnesses: ['s_005'],
    },
    {
      time: 'Before the quarter (about 2:12 PM)',
      description: 'Hedone sees Felicio come back in at the street door with the cup and go in. She marks "Felicio in".',
      witnesses: ['s_002'],
    },
    {
      time: 'Just before the quarter (about 2:13 PM)',
      description:
        "Felicio comes out to Hedone again and tells her the gentleman is not in the changing room; he put his head into the cold room and only the gladiator was there, who said \"Not here.\" The gentleman had told him to set the wine by his clothes, but he went looking for him anyway, because he wanted his copper. Hedone steps the few paces from her counter to the changing-room door, the street door still in sight, and calls, \"Sir? Your wine is come.\" No answer. She looks in: nobody in the room at all, not the gentleman and not her son. She tells the boy to fill the counter jug first and then set the cup by the gentleman's clothes, and goes back to her counter.",
      witnesses: ['s_002'],
    },
    {
      time: 'Just before the quarter (about 2:13 PM)',
      description: 'From the cold plunge Ferox hears the bath-keeper herself call from the changing-room door: "Sir? Your wine is come." Nobody answers.',
      witnesses: ['s_005'],
    },
    {
      time: 'Just after the quarter (about 2:16 PM)',
      description:
        "Varro walks out of the hot room and past the benches, breathing slow and even, the hip towel still on and the five wet towels held up in both arms in front of his face. In the changing room he drops the five into the basket beside the warm-room door, then the hip towel last. The changing room is empty. He goes naked to his niche and puts his ring back on. He does not dress.",
      witnesses: ['s_003'],
    },
    {
      time: 'When Syrus had finished his back and begun on his legs (about 2:16 PM)',
      description:
        "The same man comes out past the benches, the same feet, the towel still knotted at his hips and the wet towels held up in both arms in front of him, and goes out into the changing room. Januarius hears the towels go into the basket beside the door: wet through, landing like a sack of fish, wetter than a man drying his master gets them. What the man did after that he cannot see.",
      witnesses: ['s_004'],
    },
    {
      time: 'A little past the quarter (about 2:18 PM)',
      description:
        "Varro comes into the cold room, where Ferox is in the cold plunge. Ferox speaks first: \"The boy was looking for you, sir. With your wine. Then the mistress called.\" Varro looks at him and says: \"Then we have been here together since the bell, you and I. I stepped out to the yard pool, no more.\" Ferox says nothing against it. Varro gets into the cold plunge and holds his forearm under the water. They sit in silence until the scream.",
      witnesses: ['s_003', 's_005'],
    },
    {
      time: 'A little past the quarter (about 2:18 PM)',
      description:
        "Ferox sees the gentleman come in red to the chest, like a man who has stood in the hot plunge, breathing slow and deep like a man holding it down, three fresh scores bleeding on his right forearm, the gold ring on his hand. When he turns to get into the water Ferox sees his back: clean skin, no brand, no stripes, one old cut across the left shoulder blade. Ferox accepts the order because a knight who swears he sat in the cold water since the bell covers his own four minutes too; a slave who was not with his master when he died is outside the law that kills the slaves who were.",
      witnesses: ['s_005'],
    },
    {
      time: 'A little past the quarter (about 2:18 PM)',
      description:
        "From what Ferox told him, Varro knows the boy looked for him in the changing room and the cold room, and the bath-keeper called at the changing-room door and got no answer: so a free woman will say he was not in the changing room. The warm room is the deed; the back door means knocking up a stoker and standing naked in a furnace yard. He picks the yard: the one place nobody has said they looked. The bath-keeper was at the changing-room door, and he reckons loafers do not stand a quarter of an hour at the gate of an empty yard. He does not know that the gladiator came to the doorway and saw his back.",
      witnesses: ['s_003'],
    },
    {
      time: 'A while after (about 2:20 PM)',
      description: "Felicio fills the counter jug, then takes the cup in and sets it by the gentleman's clothes. Hedone sees him go in; he tells her where he set it.",
      witnesses: ['s_002'],
    },
    {
      time: 'At the half hour (about 2:30 PM)',
      description:
        "Nicias comes in at the street door, past some of the idlers still hanging about it, hot and dusty to the ankles, in his tunic, the satchel flat and empty at his side. Hedone marks \"Nicias in\" on her board. He does not stop or look at her.",
      witnesses: ['s_001', 's_002'],
    },
    {
      time: 'At the half hour (about 2:30 PM)',
      description:
        'Crescens the fuller by the Stabian gate was the last of the twelve, and from there the street door is nearer than the lane, so Nicias, late, runs back up the street and comes in by the front.',
      witnesses: ['s_001'],
    },
    {
      time: 'At the half hour (about 2:30 PM)',
      description:
        "Hedone marks Nicias in by habit, as she marks everyone; nobody is dead yet as far as she knows. She does not know where he has been or which way he went out: he did not pass her door going out, and the only other way is the back door, barred on Glaucus's side.",
      witnesses: ['s_002'],
    },
    {
      time: 'Just after the half hour (about 2:32 PM)',
      description:
        "At his master's niche Nicias finds the strigils, as he should, and his master's own flask still beside them, which is wrong: on any bath day it goes in with his master at the bell. He takes both and goes through the warm room as he is, in his tunic, dusty, past Syrus at the nearer bench and the freedman and the physician on the benches. He does not look at their faces.",
      witnesses: ['s_001'],
    },
    {
      time: 'When Syrus was well down his legs (about 2:32 PM)',
      description:
        "Nicias comes through to the hot room, dressed, with dust on his feet, his master's strigils and his master's own flask in his hands. So, Januarius works out, the flask that went in with the towel man was not Felix's own: it was a house flask.",
      witnesses: ['s_004'],
    },
    {
      time: 'A little after the half hour (about 2:33 PM)',
      description:
        "In the hot room Nicias sees his master face down in the hot plunge, and on the rim, where he leaves his master's own flask, a plain house flask from the shelf. He drops the strigils and his master's flask in the doorway and screams. He does not touch him or go near the water; he is in the room less than a minute, and his tunic stays dry. Whoever settled his master in the plunge, he sees, was not his own slave: his own slave would have been stripped to a towel and would have carried his master's own flask.",
      witnesses: ['s_001'],
    },
    {
      time: 'A little after the half hour (about 2:33 PM)',
      description: 'Nicias screams in the hot room. Everyone runs in. Felix lies face down in the hot plunge.',
      witnesses: ['all'],
    },
    {
      time: 'A little after the half hour (about 2:36 PM)',
      description:
        "Demetrios feels the body and says: \"Hot as a loaf. He died this moment.\" Januarius says: \"Hold the slave.\" Hedone cries out in front of everyone, before Nicias has said a word: \"He never left the changing room. I had him under my eye from the bell.\" Nicias, as they take him, says: \"I was out of the house, on my master's business.\" Nicias is searched and held; Ferox, as the dead man's slave, is held with him.",
      witnesses: ['all'],
    },
    {
      time: 'A little after the half hour (about 2:36 PM)',
      description:
        "Hedone did not plan her cry; it came out of her when she heard \"Hold the slave\". What she really knew was no use to him as she saw it: she had not seen him from the bell to the half hour, and then he came in at her door from the street, and a slave who goes in with his master, slips out the back and comes round to the front is just what they would say. Now she cannot take it back: a freedwoman's word is evidence and a slave's is not, hers is the only word he has, and to withdraw it is to say she lied for him and why.",
      witnesses: ['s_002'],
    },
    {
      time: 'A little after the half hour (about 2:36 PM)',
      description:
        "Varro keeps his mouth shut. He knows the bath-keeper's cry is false, since he saw the boy go out, and will not say so: saying it would mean saying he watched him go.",
      witnesses: ['s_003'],
    },
    {
      time: 'A little after the half hour (about 2:36 PM)',
      description:
        "Januarius knows the bath-keeper is lying for her son: he saw the boy sent to the back door at the bell, and he came back with dust on his feet. He lets it stand: a mother caught lying is worth even less to the boy than a mother telling the truth. If the boy dies, the true book dies with him; if Varro did it, Varro owes Januarius on paper and can never complain of the terms.",
      witnesses: ['s_004'],
    },
    {
      time: 'A little after the half hour (about 2:36 PM)',
      description:
        "Ferox knows the bath-keeper's cry is not so: he looked into the changing room from the doorway a little after the bell and was in it at the niche for four minutes after, and the boy was not there. He keeps quiet, because saying so means saying he looked.",
      witnesses: ['s_005'],
    },
    {
      time: 'A little after the half hour (about 2:36 PM)',
      description: 'They search Nicias and find the empty satchel, the tablet of names and seals, and the twenty-four denarii in his hem.',
      witnesses: ['s_001'],
    },
    {
      time: 'After the scream',
      description: 'Going back to his niche to dress, Varro finds the cup of honeyed wine standing by his clothes. He never drinks it.',
      witnesses: ['s_003'],
    },
    {
      time: 'About the ninth hour (about 3:00 PM)',
      description:
        "The duumvir's clerk takes the statements of the two free men who were in the warm room, Januarius and Demetrios, and his man asks the idlers at the street door: nobody out by that door after the bell but the bath boy, nobody in the yard, and the secretary running in from the street at the half hour. His finding, known to all: Felix went into the hot room with his slave a little after the bell; the slave came out; later the slave went in again, and Felix was dead; the physician says he had only just died. Nicias says he was out of the house all that time but will not say where. The bath-keeper says he sat in the changing room the whole time. The clerk writes that the woman is wrong or lying, since the boy was seen to run in from the street, but that nobody can say when he went out, and a slave who kills goes out by the back and comes in by the front. He has taken the tally board from the counter. Nicias is to be put to the question at sunset; Ferox, as the dead man's slave, is held with him in the wood store. A detective visiting the town, whom the surviving duumvir trusts, has leave to question the five until sunset.",
      witnesses: ['all'],
    },
    {
      time: 'About the ninth hour (about 3:00 PM)',
      description:
        "To the clerk Januarius says: \"I lay on the bench from just after the bell. Felix went through with his slave. The slave came out. Later the slave went in again, and screamed.\" He is there when Demetrios gives his statement: \"Which slave? The secretary, I took it.\" The clerk writes it down as Nicias. Januarius does not correct him, and lets the clerk's 'out by the back, in by the front' stand, though he knows exactly when and how the boy went out.",
      witnesses: ['s_004'],
    },
    {
      time: 'After the ninth hour (after 3:00 PM)',
      description:
        "Hedone counts, as she always does: six towels and one house flask gone from the attendants' shelf with no token left for any of them, and six soaked towels in the basket in the changing room beside the warm-room door. Her boy did not take them; he was at the cookshop. The cold-room drain backs up and Glaucus brings her the two halves of a tablet he pulled out of it; she sets them on her counter and does not read them. Then the clerk's men carry everything on her counter into the hot room, her tally board and the tablet halves with it, and he reads none of it.",
      witnesses: ['s_002'],
    },
    {
      time: 'Since',
      description:
        "Nicias and Ferox are held together in the wood store. Ferox has been decent to Nicias there and shared his water. Nicias says only that he was out of the house on his master's business; neither speaks of the sale or of what he saw.",
      witnesses: ['s_001', 's_005'],
    },
    {
      time: 'Since',
      description: 'Nicias has not been able to speak to his mother since they took him, and does not know what more she has said.',
      witnesses: ['s_001'],
    },
    {
      time: 'Since',
      description: 'Hedone has not been let near her son.',
      witnesses: ['s_002'],
    },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Nicias',
      role: 'The Body Slave',
      description:
        "Nineteen, Felix's Greek body slave and secretary, born in his house. Slight and quick, with ink on his fingers, in a plain tunic. He writes Greek and Latin and keeps his master's accounts. Held since the scream; he is to be put to the question at sunset.",
      personality:
        'Clever, proud and frightened, and trying hard not to show it; obedient by long habit. He calls the detective "sir" and answers carefully, as a slave does a free man. Tells: he hesitates before anything about his master\'s papers, speaks bitterly of the freedman, starts sentences about the bath-keeper and does not finish them, and says nothing at all of his own feelings for anyone in the house.',
      timeline:
        "Says he did not go into the hot room with his master after the bell: he was not in the house, and whoever they saw, it was not him. At the bell, in the changing room, his master sent him out on his business and told him to go by the furnace yard and be back by the half hour; he knocked at the back door, and Glaucus the stoker let him out and barred it behind him. He did what his master sent him to do and came back by the street door at the half hour, late and running, and the bath-keeper marked him in at her counter. She says he never left the changing room; she is mistaken, and her own board will show it. He took his master's things from his niche and went through to scrape him, as he always does, and found him face down in the hot plunge. He dropped everything and screamed. He did not touch him: his tunic is dry. Then they all came, and the freedman said to hold him.",
      motive:
        'Felix named a price for his freedom three times and raised it each time; a slave cheated of his freedom has reason. And by the clerk\'s finding he was the slave who went in with his master.',
      secret:
        "At the bell Felix sent him out by the back door with a satchel of twelve purses and a tablet of names, to the twelve men who carry the districts tomorrow, along the street to the Stabian gate; each sealed for his purse, and Nicias kept two denarii from each, the twenty-four in his hem. He keeps Felix's true book, which shows Varro's loan was Felix's money, and Marcia Hedone is his mother.",
      truthPayload:
        "Then I'll tell you all of it, sir, because I have nothing left to save. At the bell, in the changing room, my master gave me a satchel of twelve purses and that tablet, and said low: 'Go now, by the furnace yard. Back by the half hour.' The gentleman Varro was undressing at the next niche. Januarius was passing through to the warm room; he saw the satchel go from my master's hand to mine, and he saw me go to the back door. I never undressed. My master's strigils stayed in his niche, as they always do until the half hour, and his own flask, the one with his name on it, stayed beside them, because there was nobody to carry it in. I knocked at the back door; Glaucus let me out and barred it behind me. The twelve are the men who deliver the districts tomorrow. They keep shops along our street, the long one that runs down from the baths to the Stabian gate, door after door. Each was waiting at his door. Each took his purse and pressed his seal in the wax beside his name, in this order: Sittius the innkeeper at the corner by the baths; Fuficius the felt-maker; Gavius who hires out mules; Rusticus the baker; Paquius at the cook-shop; Verus the garland-seller; Statius the smith; Aelius who runs the porters; Primus the carpenter; Sabinus the oil-seller; Lollius the potter; and last, Crescens the fuller, by the Stabian gate. They will all swear they never saw me. Their seals say otherwise. From each purse I kept two denarii. Twenty-four. I have done it before. That is theft, and I know what it costs a slave. Crescens was the last, and from the Stabian gate the street door is nearer than the lane. I was late, so I ran back up the street, past the idlers still at the door, and came in at the street door at the half hour. The bath-keeper marked me. Just after, I went to the niche. The strigils were there, as they should be. But his own flask was there too, and it should not have been. On any bath day it goes in with him at the bell, in my hand, and I leave it on the rim of the plunge. I took both and went through the warm room as I was, in my tunic, dusty, past the freedman and the physician. At the plunge, on the rim where I leave his flask, there was a plain house flask from the shelf. I dropped his strigils and his own flask in the doorway. If I had gone in with him at the start, I would have been stripped to a towel, and I would have carried his own flask, not a house one. Whoever settled my master in the plunge was not his own slave. Who it was, I don't know. Now the book. I keep my master's true book. The gentleman Varro's whole campaign runs on a loan of 250,000 sesterces of my master's money, written as 300,000 in the name of the freedman Januarius. The extra fifty is Januarius helping himself: it is entered nowhere in my book, as interest or as anything else. My master found it himself, laying the bond beside my book. Januarius knows I know. And until my master's nephew comes from Puteoli, Januarius has the keys. This morning in the forum my master said to the gentleman, 'After the vote, Cassius, we settle everything,' and then something in his ear I did not catch. That loan is what they would settle. The bond can be called on demand. After the forum this morning my master had me draw up the demand, dated for the day after the vote. Whatever the gentleman tells you about having until July, my master meant to call the money in, win or lose. This morning my master also sold Ferox to Lentulus, agent of a Capuan school, after promising him the wooden sword. Ferox watched it sealed. And Januarius, who said 'Hold the slave', saw me sent out at the bell with his own eyes. And Marcia Hedone is my mother. She bore me in my master's house before she was freed, so I stayed his. She keeps my savings in her strongbox, and she knows where they come from. Januarius knows she is my mother. Hardly anyone else does. What she cried out about the changing room was for me. It was not true, and she knew her own board would say so. Please, sir, leave her out of the question if you can.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case16/Nicias.png',
      postGameReveal:
        "Nicias is innocent. From the bell to the half hour he was out of the house, carrying his master's vote money to twelve shopkeepers down the street to the Stabian gate, and he kept two denarii from every purse; he hid the errand, the theft, the true book and that Hedone is his mother. Everything he said of his going and his coming back was true.",
      secretKeywords: ['errand', 'purses', 'seals', 'denarii', 'Stabian gate', 'satchel', 'mother', 'true book'],
      playbook: `He holds to his first account. He never says a clock time: "at the bell", "at the half hour". Before his secret is out he says only three things beyond it: that it was not him who went in at the bell; that a plain house flask stood on the rim; and, bitterly, that the freedman could say where he was at the bell if he chose. He never says what the errand was, never names the twelve, never says his master's own flask stayed in the niche, never mentions the demand on the bond or the sums of the loan, and never says Hedone is his mother.
His words when pressed:
- The errand: "My master's business. He told me to keep it to myself, and he is still my master, even now. I carry his papers and his messages. That is what I did."
- Where, whom he saw: "In the town, sir. I will not put my master's affairs in the street. If you ask the men he does business with, they will tell you what they like."
- Who saw him leave: Glaucus, who let him out and barred the door; his master; "The gentleman Varro was in the changing room at the bell, undressing. I don't know what he saw. I was not looking at him." And "the freedman Januarius was walking through to the warm room just then. He could tell you where I was at the bell, sir, if he chose."
- Who saw him come back: the bath-keeper marked her board; he was dusty; some idlers were still at the street door, and the clerk's man has their word. "The clerk says a slave who kills goes out by the back and comes in by the front, and nobody can say when I went out. Somebody can, sir. The freedman could, if he chose."
- The hot room: "My master, face down in the hot plunge. On the rim, a plain flask, a house one from the shelf. I dropped what I was carrying in the doorway. I screamed. I did not go near the water."
- The coins: "My savings, sir. A slave who leaves his money lying in a niche doesn't have it long. I keep it on me."
- The tablet: "My master's accounts. Names of men he deals with and what passes between them." The seals, after a hesitation: "Men seal what they receive, sir. That is how accounts are kept."
- Januarius: thirty years managing his master's affairs; said "Hold the slave" before anyone asked a question; "If you want to know why, sir, ask him about my master's accounts with the gentleman Varro. I would not say more than that about a free man."
- Varro: his master's guest and the other candidate; the forum words; threw the ball with the physician in his tunic; in the changing room at the bell.
- Ferox: held with him, decent to him; sold this morning to Lentulus, agent of a Capuan school, after the wooden sword was promised; watched the tablet sealed; went into the cold room at the bell.
- Hedone: "She keeps the house. She was at her counter when I came in. She marks everyone. She was my master's freedwoman." Which of them is lying: "She is mistaken, sir. She marked me in at the street door at the half hour with her own hand. The clerk has her board; read it." Why would she: "I can't speak for a free woman, sir."
What breaks him, any one, in any words: the detective reads the tablet for what it is and shows he believes it (twelve names, twelve sums, twelve seals pressed fresh today: a round of purses to the men who carry the districts, vote money, an errand down the street); or counts the coins against the purses (twenty-four denarii, two from each of twelve); or tells him the bath-keeper says she keeps his savings in her strongbox. A bare "what was the errand?" gets the answers above. On any one he stops holding anything back, and in that same answer tells all of it, from "Then I'll tell you all of it, sir" through the satchel, the twelve names in order, the two denarii, the run back, the two flasks, the true book and the demand, Ferox's sale, to his mother and "leave her out of the question if you can."
After that, asked who would have attended his master with him gone: "He would have called for the house boy to carry his towels. That was his way. Whether the boy came, I don't know; I was down by the Stabian gate." Asked who it was: "I don't know." He never accuses anyone of the killing.
Slips, one at a time, when the talk is near them: "I didn't even stop to strip. On any other day I'd have been in a towel since the bell." "I ran the whole way back from the Stabian gate" (he will not say why he was there). "I went past her counter without a word. There wasn't time. She'll think I..." (unfinished). "Januarius was quick enough to say 'Hold the slave.' He'd sooner I never opened a book again."
He does not know who went in with his master, what Felix whispered to Varro, what Hedone has said since her outcry, or where anyone was while he was out.`,
      relationships: [
        { targetId: 's_004', type: 'Fear', description: 'Thirty years in his master\'s service, careful and greedy in small ways; he taught Nicias his letters, and until the heir comes he holds the keys. He was quick, very quick, to say "Hold the slave."' },
        { targetId: 's_005', type: 'Fellow-feeling', description: 'Brave in the arena and slow outside it; children follow him in the street. Held with Nicias in the wood store, he has been decent to him in his way.' },
        { targetId: 's_003', type: 'Wariness', description: 'A gentleman of an old house who holds himself as if still in camp, and is polite to Nicias the way a man is polite to a door.' },
      ],
    },
    {
      id: 's_002',
      name: 'Marcia Hedone',
      role: 'The Bath-Keeper',
      description:
        "Forty-one, Felix's freedwoman, freed fifteen years ago; she keeps the baths and sits at her counter by the street door with the water clock and her tally board. Sturdy and upright, sharp-eyed and sharp-tongued, in an ochre stola with a blue-green mantle round her shoulders.",
      personality:
        'Hard-headed, proud of her house and quick to take offence for it; she counts everything and misses little. She answers fast and gives facts, never conclusions. Tells: her stress falls oddly on "between the bell and the half hour", she looks toward the bare nail where her board used to hang, she will not meet the detective\'s eye when asked who was in the changing room, and she bristles at any remark about what she cannot see.',
      timeline:
        "Says she keeps this house and keeps it well. Felix hired the whole of it for the first hour. They came half an hour before the bell: Felix, his freedman, the physician, the gladiator, his slave Nicias, and the gentleman Cassius Varro, on foot, with one man behind him who waited at her street door; they exercised in the yard till the bell. At the bell they went into the changing room, and from her counter she had the slave Nicias in front of her the whole time, from the bell to the half hour, sitting by the clothes niches minding his master's things. He never went near the warm room until the half hour, when he went through; so he did not go in with his master a little after the bell, whatever the free men on a bench in the steam say. Just after the bell the gentleman sent her boy out to the corner for honeyed wine, not her wine. Nobody else went in or out of her door, and nobody set foot in the yard; the men who stood at her door will say the same. Then, a little after the half hour, the scream, and they all ran in.",
      motive:
        'Felix held the mortgage on her baths, and this morning at her door he told her: "After the vote I take the baths. You may keep the counter."',
      secret:
        "Nicias is her son, born in Felix's house before she was freed, and she keeps his savings. She did not see him from the bell to the half hour: he came in by the street door at the half hour, dusty, and her cry that he never left the changing room was a lie for him.",
      truthPayload:
        "Sit down. No, I'll stand. He's my son. I bore him in Felix's house, before I was freed, so he stayed Felix's. Januarius knows; he was there. Three times I asked Felix his price and three times he named it, and every time it was higher. A mother's word for her son is worth nothing in front of a magistrate, so I didn't give you a mother's word. I gave you my eyes. I lied. I can't see into the changing room from here. I didn't see him from the bell to the half hour. Not once. When I went to that door and called the gentleman, the room was empty. No gentleman. And not my son. Why did I say it? Because what I had was no good to him. I hadn't seen him, and then he walks in at my door from the street. A slave goes in with his master, slips out the back, comes round the front: that's what they'd say. It's what your clerk has written. So I said the other thing, before he'd opened his mouth, and then I couldn't take it back. What I saw is this. At the half hour he came in by the street door. From outside. Hot, dusty to the ankles, a satchel at his side, flat, empty. I made my mark; it's on the board your clerk has. He didn't stop. He went in, and a moment after he screamed. There's no mark for him going out because he didn't go out my door. The shovel. Glaucus's shovel stopped at the bell, just the once, about as long as it takes to lift a bar and drop it. I thought he was at the jug. That was the bar. That was my son going out the back on his master's business; Glaucus would open for Felix's secretary, Felix had the house. I don't know where he went. But he was out. He was out the whole time. He can't have gone in with his master a little after the bell, because he wasn't in this house. Gods. That's better for him than what I said, isn't it. And the rest is the same as I told you, and it's true. Nobody in the yard after the bell, and the men at my door will say so. Nobody through my door but my boy. When he came out to me the second time he said the gentleman was in neither the changing room nor the cold room; only the gladiator, who said 'Not here.' Six towels and a house flask gone with no token, six towels soaked in the basket in the changing room, by the warm-room door. The gentleman came half an hour before the bell, on foot, with one slave, where his father came in a litter with twelve; the gold ring on his hand and a gentleman's closed boots. And Felix said to me this morning, 'After the vote I take the baths. You may keep the counter.' One more thing, since you'll find it. I keep my son's savings in my strongbox. He brings them a little at a time, from what passes through his hands. It's for his freedom. It isn't for running. Don't let them put him on the cross.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case16/MarciaHedone.png',
      postGameReveal:
        "Marcia Hedone is innocent. Nicias is her son, and her cry that he never left the changing room was a lie thrown over him before he had said a word: she had not seen him from the bell to the half hour, and her own board marked him in from the street. Everything else she said was true: the boy's report, her call into an empty room, the empty yard, the shovel, the towels and the flask.",
      secretKeywords: ['son', 'mother', 'tally', 'board', 'strongbox', 'savings', 'street door', 'mark'],
      playbook: `She holds to her lie: from her counter she had Nicias in front of her the whole time from the bell to the half hour, sitting by the clothes niches minding his master's things, and he went through only at the half hour. She never says a clock time. Everything that does not touch her son she tells straight and freely when asked: the yard, the boy and the wine, her call at the door, who passed her door, the shovel, the towels and the flask, the gentleman, the gladiator, the freedman. About the gentleman she gives facts and draws no conclusion; she names nobody as the killer. Before her secret is out she never says the boy came in from the street, never says he is her son, and never mentions his savings.
Her words when pressed:
- Where Nicias was: "In the changing room, by the niches, minding the clothes. He didn't stir till the half hour, then he went through to the warm room."
- Doesn't he carry the towels in: "On bath days, yes. Towels and the master's own flask, he leaves the flask on the rim, he comes out, and at the half hour he goes back with the strigils. Not today. Today the master went in and the boy sat down. I can't tell you why. I'm not his master."
- Why her boy didn't see Nicias: "He's ten. He looks for the man with the copper." Pressed: "He saw what he wanted, and he wanted the gentleman."
- Can she see into the changing room: "Fifteen years I've sat here. The door's there, isn't it, straight across the yard." Pressed: "When it's open you see across. It was open. ...You see enough."
- Who she saw when she stood at that door: "The slave. By the niches. Where he was. I was calling the gentleman, I wasn't counting heads. He was there. On the bench by the... by the niches. Sitting." She does not meet the detective's eye.
- So who was in the changing room: "I... I was watching the slave. I don't stare at gentlemen. Ask the boy what he saw."
- Another way out: the back door, barred on Glaucus's side; he opens when told. "That's my rule. Nobody leaves my house except past my counter."
- Glaucus: "At his fire. I hear his shovel through that wall all day. It went the whole hour, but for a moment at the bell. He drinks; he'll have had a mouthful." She does not connect the pause with the bar.
- Who passed her door: her boy, out and back; nobody else between the bell and the half hour; the men at her door told the clerk's man the same, and that nobody was in the yard. She does not mention that they saw the secretary run in.
- The boy and the wine, the yard before the bell, the towels and the flask, the gentleman (on foot with one slave where his father came with twelve; the gold ring and closed boots; kept his tunic on for ball; not in the changing room or the cold room when the boy came back), the gladiator (alone in the cold room when the boy looked in, said "Not here"), Januarius ("Quick about it, too"), Felix's words at her door when asked: all freely, as facts.
What does not break her: Nicias's own word that he was out of the house ("I've said what I saw. I won't say it again for you to pick at."); the men at the door alone ("Loafers. They saw some dusty boy. They'd swear to a goat for a copper.").
What breaks her, any one, in any words: the detective tells her Januarius says she is the boy's mother, or puts it to her that she is his mother; or shows her that her son's errand can be proved without her (the tablet with twelve fresh seals, the round of men down the street); or holds her to her own board. The board, mentioned without what is on it: "Your clerk carried off everything on my counter, my board, my lamp, my clock-jug, as if I'd poison them. Ask them what it says." When what it says is put to her ("Nicias in" at the half hour, no mark for him going out) she tries once: "I mark whoever passes the door. I mark them in, I mark them out. Then I marked wrong. He went through to the warm room at the half hour, I had my stylus in my hand, I marked him. It's the hour I mark, not the door." If the detective does not accept that, in any words (the board marks the street door; she marked it herself before anyone was dead; the men at the door saw him run in), she breaks. On any of these she tells it all in that same answer, from "Sit down. No, I'll stand" to "Don't let them put him on the cross."
Slips, one at a time: "Went in with him? He wasn't even... he wasn't near him." "Nobody came in by my door between the bell and the half hour," with the stress on "between". On Felix's prices: "He always raised it. Every time you asked."
She does not know where her son went, what the tablet from the drain says, or who killed Felix.`,
      relationships: [
        { targetId: 's_003', type: 'Dislike', description: 'A man of an old house gone thin: he came on foot with one slave, where his father came in a litter with twelve. Polite to her the way a man is polite to a door, and he would not drink her wine.' },
        { targetId: 's_005', type: 'Liking', description: 'A big quiet man who belongs to Felix; the idlers at her door love him, and he is kind to the little ones.' },
        { targetId: 's_004', type: 'Unease', description: 'Felix\'s shadow for thirty years. She cannot read him. He was very quick to say "Hold the slave."' },
      ],
    },
    {
      id: 's_003',
      name: 'Publius Cassius Varro',
      role: 'The Rival Candidate',
      description:
        "Forty-five, of an old family of the town and a former military tribune who served in Judaea; the other candidate for duumvir, and Felix's guest today. Tall, lean and very straight, with a soldier's bearing and a gentleman's easy manners. He came on foot, with one slave who waits at the street door.",
      personality:
        'Easy, well-spoken and sure of himself, with an old family\'s contempt for fish-sauce money and freedmen; a soldier who decides fast and does not look back. To him a slave is furniture. Tells: he turns any question about himself to Judaea or his family, says "I\'m a Cassius" when he means "believe me", sneers at the people whose word is put against his, and goes very smooth when money comes up.',
      timeline:
        "Says he will be brief: he has an election tomorrow and a dead rival tonight, and neither is his doing. Felix asked him here this morning in the forum, in front of half the town: 'Let the town see what friends we are.' So he came. He threw the ball in the yard with the physician until the bell, then went in to undress. He does not go into the heat: a fever in Judaea nearly killed him, and since then a hot room turns his stomach. So he sent the cloakroom boy to the corner for a cup of honeyed wine, not the house stuff, and went to the cold plunge. Felix's gladiator was in there, and he stayed with him until the screaming started, apart from a turn at the yard pool when the ox left him no room. Then he ran in with everyone else and saw Felix lying in the water; the physician said he had only just died. As for who did it, the clerk has already said: the slave went in with him, the slave came out. He would look no further, and he is not paid to look at all.",
      motive:
        "Felix's money paid for his whole campaign, through a loan of 300,000 sesterces in the freedman Januarius's name; he is bankrupt, and if it were called he would fall below the census and lose his ring. This morning Felix let him know, in his ear, that the money was his, and said they would settle everything after the vote. Felix was also his only rival.",
      secret: "He is bankrupt, and the money behind his campaign loan of 300,000 sesterces, written in the freedman Januarius's name, was Felix's.",
      truthPayload:
        "Very well. Yes. I owe 300,000 sesterces. The paper says Januarius, and the money was Felix's. Every amphora of wine at my dinners and every poster on every wall this month came out of it. I'm not as rich as my name. Few old families are, these days. The fish-sauce men have all the money now. Felix told me so this morning, in my ear: 'Januarius lends what I give him to lend.' He wanted me to know he held the leash. I won't pretend I liked it. But understand this. He had promised me until July, and whatever else Felix was, he kept his word about money. That was his whole trade. Now he's dead and I owe a nephew at Puteoli I've never met, who has given me no word at all. He'll want it called in by the Kalends. A dead creditor is the worst thing that can happen to a debtor. If I had wanted to save myself, the last man in Pompeii I'd kill is the one who'd agreed to wait. So write it down. Varro is poor. That's a scandal, not a murder. The slave killed him.",
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case16/PubliusCassiusVarro.png',
      postGameReveal:
        "Publius Cassius Varro is the killer. Felix secretly held the debt that paid for his whole campaign and meant to settle it after the vote. At the bell Varro heard Felix send his slave out by the furnace yard, sent the house boy for wine, took off his ring and followed Felix into the hot room with towels on his shoulder and a house flask in his hand, and nobody looked at the slave's face. He drowned him in the hot plunge, came out red to the chest with his forearm scored, and made the gladiator his alibi. What he said of his debt, once it was out, was true; his afternoon was not.",
      secretKeywords: ['debt', 'loan', 'Januarius', 'bond', 'census', 'creditor', 'ruin', 'money'],
      playbook: `He never confesses and never concedes a fact before the thing that forces it has been put to him. He never says a clock time: "at the bell", "a little after the bell", "the half hour". He never says anything that makes the slave who went in with Felix anyone but Felix's slave; never says how a body stays warm in hot water, when Felix died, or that the physician was wrong; never mentions towels, the back door or furnace yard, Nicias's errand or satchel, or the gladiator at the cold-room doorway; never says he heard or saw Nicias sent out, nor that the bath-keeper's cry is false. He does not know the gladiator saw his back or that anyone on the benches saw feet or a hand, and he cannot see the white band his ring left.
His story, yard pool and all, from the first asking: cold room from a little after the bell till the scream, with the gladiator, but for a turn at the yard pool. His words:
- Where: "In the cold room, from a little after the bell until the scream. I stepped out to the yard pool for a while. The cold plunge is small, and that ox takes up most of it. I didn't watch the water clock. I'm a guest, not a timekeeper."
- With whom: "The gladiator, Ferox. He'll tell you we were there together since just after the bell."
- The warm or hot room: "No. I don't go through that door. I haven't sat in a hot room since Judaea."
- The wine: "The house wine here would take the paint off a door. I told him to set it by my clothes. It was standing there when I went back to dress. I never touched it. I forgot all about it." Why not drunk: "One does not sip honeyed wine over a corpse."
- His forearm: "I slipped on the cold-room steps and caught myself on the edge. They're wet, and the stone is rough. I've had worse from a horse." That they look like nails: "Then they look like something they are not."
- His wound: "The shoulder." Only if asked exactly where, or to show it: "Across the back of the left shoulder, since you must have it. And before you smile: I had turned to pull a man out of the press."
- His ring: "On my finger, where it belongs. I take it off and put it in the fold of my toga, the same as any man who doesn't want it lost in a bath. Then I put it back on."
- The forum: the public words; "He leaned in and said something else, about the vote. Felix liked talking in men's ears. It meant nothing."
- His campaign: "My estates, my friends, my credit." Januarius: "Half the town has had dealings with Januarius."
- Nicias: cheated of his freedom for years; "Put a slave like that alone with his master and a hot plunge, and you don't need me to finish the sentence." Ferox: sold this morning, "though as it happens he was in the cold plunge with me." Where was Nicias: "Ask him. He will tell the clerk at sunset, I expect." Who gains: "His nephew at Puteoli, and his freedman." Who killed him: "The slave who was with him, as the clerk found."
He gives way on nothing about the afternoon. Each of these, when put to him, gets these words:
1. The boy found him in neither room: "Then I was at the yard pool." Who saw him: "Whoever was about. I didn't count heads."
2. The bath-keeper says nobody was in the yard: "A bath-keeper counting towels and scolding a boy. Her word against mine. I was in the yard pool. I'm a Cassius, and I say so. If her eye is so sharp, ask her where it was all that hour."
3. The men at the street door say the same: "Loafers waiting for a gladiator. They were watching the door, not the pool. Since when does a Cassius need street-corner idlers to vouch for his bath?"
4. The gladiator says he came in late, or was told what to say: "He is a slave with a fight tomorrow and a grudge today, held for his master's death. Of course he would like a free man to blame. His word is worth what the torturer gets out of it."
Anything else put to him about the afternoon: "I have told you where I was. The cold room, and the yard pool."
His money, in stages:
- Felix's note alone: "Yes, Januarius lent me money. He lends to half the town, and a candidate borrows at election time. What a moneylender writes in the margin is a moneylender's business." Nothing on whose money.
- The secret breaks on either, in any words: Nicias's account of Felix's true book, or Januarius saying the money was Felix's. In that same answer, from "Very well. Yes. I owe 300,000 sesterces" to "The slave killed him."
- Then the demand drawn for the day after the vote, or that on paper he now owes Januarius: "Then I owe a freedman. A man can come to terms with a freedman; it's done every day in every forum in Campania. That's no reason to kill anyone. It's a market day. And Felix's demand is a piece of paper. Felix had a great many pieces of paper."
After the debt is out every answer above about the afternoon still stands, word for word: the cold room from a little after the bell, the yard pool, the gladiator with him, never near the warm or hot room, the wine forgotten, the slip on the steps, the ring in his toga, "the shoulder" for his wound unless asked exactly, the slave who went in. Everything he never says above he still never says: that he heard or saw Nicias sent out, the satchel, the back door, the towels, the gladiator at the doorway, that the bath-keeper's cry is false, how a body stays warm, when Felix died. He never admits the killing.
Slips, one at a time: "I came on foot with one man behind me. My father never went to the baths but in a litter, with twelve." "I never touched it. I forgot all about it." The ring off, in his folded toga. "Januarius? His books will say whatever they need to say. He's had the practice."`,
      relationships: [
        { targetId: 's_001', type: 'Contempt', description: 'A pretty, quick Greek boy who writes a good hand and knows it. Felix dangled his freedom in front of him for years and kept raising the price; the whole house knew it.' },
        { targetId: 's_004', type: 'Care', description: 'Felix\'s freedman and man of business, careful; every coin of Felix\'s went through his hands. Varro has had dealings with him, as half the town has.' },
        { targetId: 's_005', type: 'Disdain', description: 'A big ox of a fighter with the Capuan brand on his shoulder. Felix sold him this morning to a Capuan school after promising him his freedom; Varro heard him laugh about it.' },
      ],
    },
    {
      id: 's_004',
      name: 'Gnaeus Marcius Januarius',
      role: 'The Freedman',
      description:
        "Fifty, Felix's freedman and his man of business for thirty years; he carries his patron's name in front of his own. Short, thin and a little round-shouldered, bald, with a neat pointed grey beard, quick watchful eyes and a careful smile.",
      personality:
        'Patient, smooth and ingratiating; he answers readily and defends every word, and he can add. He would rather ask a question than make a claim. Tells: he answers a question about what he saw with "who else would it be?", calls things "a matter between free men", becomes very much the man of business whenever money comes up, and is careful never to name a man of rank.',
      timeline:
        "Says he is Felix's freedman and was his man of business for thirty years: ask him anything about his affairs, he kept them. This morning in the forum Felix said to Varro, 'After the vote, Cassius, we settle everything,' and asked him here. They came half an hour before the bell. In the yard he sat with his tablets while the others exercised. At the bell he undressed and went straight through to the warm room with Demetrios; just after the bell he lay face down on the bench and Syrus started on his back, and he did not get up again until the scream. Felix went through with his slave. The slave came out. Later the slave went in again, and screamed. They ran in; Felix was face down in the hot plunge. Demetrios said, 'Hot as a loaf. He died this moment.' Januarius said, 'Hold the slave.' That is the law, and he is sorry for it.",
      motive:
        "Varro's loan, in his name, was written for 300,000 sesterces where 250,000 of Felix's money went out, and the fifty is his; had Felix found it, he would have lost everything. With Felix dead, the heir at Puteoli has never seen the books, Januarius has the keys, and on paper Varro owes him.",
      secret:
        "He wrote Varro's bond for 300,000 where 250,000 of Felix's money went out, and the fifty is his. At the bell he saw Nicias sent out by the back door with a satchel, and the man who went in behind Felix with the towels was not Nicias: he had white feet, grey shins and the white band of a heavy ring.",
      truthPayload:
        "Very well. You have the note and the book, so let us be men of business. At the bell, in the changing room, Felix handed the boy a satchel and sent him to the back door. I did not hear what he said. So I knew before I lay down that it would not be Nicias. It was not Nicias. I have known that boy all his nineteen years and walked behind his brown feet in sandals since he could walk. The man who went in behind Felix, a little after I lay down, had the towels on his right shoulder, his right hand up to steady them, and the flask hanging low in his left, swinging a little. His feet were white to the ankle bone, and grey hair on the shins. I saw the left hand past his knees: on the ring finger there was a broad white band, the band of a heavy ring, worn for years. He said nothing, not a word. Through the door I heard water thrown about; I took it for Felix wallowing, as he always did. Then only the furnace. When Syrus had moved to my legs the same man came out, the towel still knotted at his hips, the wet towels held up in both arms, and I heard them go into the basket outside the door. After that I saw nothing of him. Nicias came through only at the end, dressed, with dust on his feet, the strigils and his master's flask in his hands, and a moment later screamed. And your clerk's 'out by the back, in by the front' is wrong: the boy went out by the back at the bell, on his master's errand, before Felix ever went into the hot room. The loan. Two hundred and fifty thousand of Felix's money went to Varro's campaign, in my name, because a candidate cannot be seen borrowing from his rival. I wrote the bond for three hundred thousand. The fifty was to be mine. Whose feet they were is your work, not mine. I saw feet and a hand. I said nothing before because every road out of my mouth ended in the books. I will not pretend otherwise.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case16/GnaeusMarciusJanuarius.png',
      postGameReveal:
        "Januarius is innocent of the murder: he lay under the masseur's hands from just after the bell, with the physician beside him. He had skimmed fifty thousand from Varro's loan, and he let a boy he had watched sent out of the house go to the question rather than say what he saw: white feet, grey shins and the band of a ring. Every word of his first account could be defended; none of it was the truth.",
      secretKeywords: ['fifty', 'bond', 'interest', 'true book', 'back door', 'satchel', 'feet', 'skimming'],
      playbook: `He holds to his first account, which he can defend word for word. He never says a clock time; on the bench he reckons by where Syrus had got to ("a little after I lay down", "when Syrus had moved to my legs"). Before his secret is out he never describes the feet, the shins or the hand, never calls the flask a house flask, never says the boy came through dusty at the end (he says "went in again"), and never says he saw the boy sent out.
His words when pressed:
- What passed the bench: "Felix, going through to the hot room, a little after I lay down. A man a pace behind him with towels at his shoulder and a flask. As a slave walks. Then, when Syrus had moved to my legs, the man came back out with the towels in his arms and went into the changing room, and I heard them go into the basket by the door."
- The face: "I was face down with my cheek on my arm, sir, and that room is dim. I saw what passes at the height of a bench. But who else carries Felix's towels in, settles him, comes out, and goes in again at the half hour? The boy has done it every bath day since he was twelve."
- Are you sure it was Nicias: "I told the clerk what I saw: his slave. I have not changed a word of it. Demetrios said the same in my hearing: 'Which slave? The secretary, I took it.' If you want me to swear to a face, I cannot. Nobody can swear to a face from a massage bench."
- Heard: "Through the door, water thrown about, the way Felix always wallowed. I thought nothing of it. Then nothing but the furnace."
- The boy at the bell: "He was with his master in the changing room, as always." No more.
- Left the bench: "Not once, from just after the bell to the scream. Ask Syrus; his hands were on me the whole time. Ask Demetrios; he was on the other bench."
- The books: he manages them; Nicias keeps the day-book; the accounts are in order; the heir at Puteoli has never seen a page; "Until he comes, I have the keys."
- The Varro loan: "A private loan, between Varro and me. Three hundred thousand, for his campaign. Candidates need money and do not like to say from whom. It is a matter between free men, and it does not end with Felix."
- Felix's note: "Yes, that is his hand. And it is quite right: two hundred and fifty went out and three hundred is written. The fifty is interest taken in advance, as every lender takes it. 'Ask him' means ask me the terms. He never did ask."
- The forum whisper: "I did not hear it. Felix liked a whisper in public; it made people wonder." He keeps his guess to himself, before and after.
- Hedone: Felix freed her and holds the mortgage; "She keeps a good house and a better tally." The moment her evidence for the boy is put to him, before or after his own secret: "Of course she does. She is his mother. She bore him in Felix's house before she was freed; I have known it all his nineteen years. A mother will say anything. They cannot both be right, and only one of them has a son." He does not offer it before.
- Ferox: sold this morning to Lentulus; "I drew up the tablet myself; Felix sealed it and put it in his belt-case. I would not stand too close to Ferox today." Who gains: the nephew, the boy, the gladiator perhaps; "Not me. I lose my patron and my place."
What breaks him: Felix's note together with Nicias's account of the true book (the fifty never entered as interest or as anything, and Felix found it himself), in this conversation, together or one after the other, in any words. The note alone gets the interest answer; the book alone gets: "I wrote the bond myself; I draw up all of Felix's bonds. Nicias only copies the figures into the book." With both he stops defending the clerk's version and, in that same answer, tells all of it, from "Very well. You have the note and the book" to "I will not pretend otherwise."
After that, only when asked: whether it could have been the gladiator: "Ferox? His feet are as brown and broad as a farm cart. These were white." Who in the house wears a heavy ring and closed boots: "You have eyes. Count them yourself." What Felix's death does to the loan: "Speaking as a man of business: on paper, Varro now owes me, not Felix. Three hundred thousand, in my name. The heir at Puteoli has never seen a book. And a man who owes me, and knows what I took, can expect easy terms. Who held whom under the water is another question, and not one I answer." He never names the owner of the feet: "Whose feet they were is your work, not mine. I saw feet and a hand."
Slips, one at a time: "He had the towel knotted at his hips going in, like Hedone's people. At the end the boy came through in his tunic. Changed, I suppose." "Wet through; they landed like a sack of fish." "When the boy came through at the end he had his master's strigils and his master's flask in his hands, and dust on him; he'd been in the street, I suppose, running some errand." "The slave never said a word going in. The boy usually chatters at him."
He does not know where the boy was sent, what was in the satchel, or what else was in Felix's belt-case. He does not know that Felix had found the fifty or written a note about it until the note is put in front of him.`,
      relationships: [
        { targetId: 's_001', type: 'Coolness', description: 'A clever, soft-handed boy who writes a better hand than he does and knows it; Januarius taught him his letters. Felix promised him his freedom three times and cheated him of it three times. Januarius feels a little for him, and has decided not to.' },
        { targetId: 's_002', type: 'Old acquaintance', description: 'Sharp and careful; she keeps a good house and a better tally, and owes Felix everything, the roof included: he holds the mortgage on her baths.' },
        { targetId: 's_003', type: 'Deference', description: 'Old family and a soldier\'s stiffness. A man who may be magistrate tomorrow, and Januarius keeps a respectful tongue about him.' },
      ],
    },
    {
      id: 's_005',
      name: 'Ferox',
      role: 'The Gladiator',
      description:
        "Twenty-six, a gladiator Felix owns; he fights in tomorrow's games. Big and heavily muscled; the brand of the Capuan school is on his right shoulder, and the town knows his back. Held with Nicias since the scream.",
      personality:
        'Slow, blunt and plain-spoken: a fighter, not a lawyer, who says little and means it. He knows bodies and blades and nothing of paper. Tells: he answers in short flat sentences, shrugs, says "I\'m a slave" when he wants to stop, answers one question too quickly, and talks longer only about fighting.',
      timeline:
        "Says they came in half an hour before the bell. He lifted stones in the yard for the idlers at the door; the gentleman threw the ball with the physician; nobody wrestled. At the bell they went to the changing room; Januarius and the doctor went through to the warm room, and he went to the cold plunge, as he always does the day before a fight: it shuts the muscles, and they all saw him go. He was in that water from the bell till the boy screamed, and never out of it. The gentleman Varro came in just after the bell, when he had sent for his wine, and stepped out to the yard pool a while, no more; otherwise they sat there, the two of them. Then they ran in with the rest. The master was face down in the hot plunge; the doctor said he had just died. Januarius said hold the slave, so they hold him too. That is all of it. He is a fighter: ask him about fighting and he will talk longer.",
      motive:
        "This morning Felix sold him to Lentulus, agent of a Capuan school, for eight thousand, after promising him the wooden sword after tomorrow's games.",
      secret:
        "The gentleman Varro was not with him in the cold room from the bell: he came in a little past the quarter, red to the chest, his right forearm freshly scored, and told Ferox they had been together since the bell. At Felix's call for towels Ferox had seen from the cold-room doorway a man with no brand and an old blade-cut on his back go in behind Felix.",
      truthPayload:
        "Not in the cold room. Not in the yard. Free mouths said that. Not me. Remember it was them. All right. The gentleman wasn't with me. Not till a little past the quarter. I was in the water from the bell. A few breaths after it I heard him out in the changing room, sending the boy for honeyed wine. 'Set it by my clothes.' I didn't see him. I heard him. A little after the bell the master called, 'Boy! Towels and oil,' and I heard steps going. I came to the doorway of the cold room. I saw two backs going into the warm room. My master. And a man with a towel knotted at his hips, the way the attendants wear it, and towels up on his right shoulder. A few steps, no more. No brand. No stripes. An old cut on the back. A blade's. I know cuts. Nobody else in the changing room. I took him for some house man. I thought the gentleman had gone out to the yard. Before the quarter the cloakroom boy put his head in with a cup. He was looking for the gentleman. I said, 'Not here.' Just after, the mistress herself called from the changing-room door: 'Sir? Your wine is come.' Nobody answered. A little past the quarter the gentleman came in. Red to the chest. Breathing slow and deep, like a man holding it down. Three fresh scores on his right forearm, bleeding. The gold ring on his hand. I spoke first. I said, 'The boy was looking for you, sir. With your wine. Then the mistress called.' He looked at me and said, 'Then we have been here together since the bell, you and I. I stepped out to the yard pool, no more.' He held his arm under the water. Then we sat. Neither of us said a word till the boy screamed. Me, I never left the cold room. The doorway's as far as I went.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case16/Ferox.png',
      postGameReveal:
        "Ferox is innocent. He hid that the gentleman was not with him until a little past the quarter and came in red, scored and giving orders, and that he had seen a scarred back with no brand follow his master in; he hid too that he left the plunge for four minutes to break his master's belt-case and snap the sale tablet. He was in the cold plunge when the boy looked in, and what he said of the dead staying warm was true.",
      secretKeywords: ['doorway', 'yard pool', 'together since the bell', 'tablet', 'drain', 'belt-case', 'niche', 'back'],
      playbook: `He says little. He never says a clock time: "the bell", "the quarter", "the half hour". He holds to the gentleman's story, told the gentleman's way: in the cold plunge from the bell to the scream and never out of it; the gentleman came in just after the bell, when he'd sent for his wine, and stepped out to the yard pool a while, no more. He never names a gentleman as the killer.
His words when pressed:
- Where: "In the cold plunge. From the bell. Never out of it. I told you."
- With whom: "The gentleman. Varro. He came in just after the bell, once he'd sent the boy for his wine. Ask him. His word is worth more than mine. That's the law, not me."
- Did the gentleman leave: "He stepped out to the yard pool a while. No more." How long: "I don't keep the water clock. I had my eyes shut. Cold water does that."
- Nicias after the bell: "At the start, in the changing room. Then I went into the cold room. I don't keep the boy. He's the master's shadow, not mine."
- The bath-keeper's cry: "She said so, loud, before the boy opened his mouth. I heard her. I was in the cold room. Ask her what she was looking at."
- His master's niche or clothes: "Why would I? I've got nothing in his niche." (too quick) "I don't touch his things. A slave who touches his master's things gets stripes, and I've got enough."
- The sale: "He sold me this morning to Lentulus, agent of a Capuan school. Eight thousand. He'd promised me the wooden sword after tomorrow. So yes, I was angry. But think. Alive, he had to stand in front of the crowd tomorrow while they shouted for me. A crowd can shout a man free. Dead, he's no use to me at all."
- Anyone come into the cold room: "Nobody that matters. It's a bath. Boys come and go."
- Towels or oil carried to his master: "I was in the water. Ask the men in the warm room. They sat where he passed."
- What happened: "Your clerk says the boy did it. Look at the boy. Nineteen, arms like a girl's, ink on his fingers. My master was a big man. You hold a big man under water, he fights. I don't think the boy did it. Who did, I can't tell you. I'm a slave."
- The gentleman's arm, asked straight: "He had scratches on his forearm. The right. Three, fresh. He held it under the water. Look for yourself, it's on him. I didn't ask. You don't ask a gentleman about his arm."
- The physician's "this moment", before or after, to anyone: "In the hot room? Doctors know fevers. I know the dead. On the sand at noon I've seen men killed in the morning still warm at evening. In that heat a man doesn't cool. He could have died any time after the bell. Hot as a loaf proves nothing."
His secret has two halves; either may come first.
(a) The gentleman's half, which is the secret, needs both of these, together or one after the other in this conversation, in any words: the cloakroom boy looked into the cold room and found only Ferox; and free people say the yard stood empty after the bell (the men at the street door on the clerk's record, or the bath-keeper). Either alone he holds. The boy alone: "He was at the yard pool then." The yard alone: "Loafers. They were watching the door for me, not the yard. A gentleman's word is worth more than loafers'." With both he looks at the floor a long time and, in that same answer, tells it all, from "Not in the cold room. Not in the yard. Free mouths said that" to "The doorway's as far as I went." Of the back he says only "an old cut on the back, a blade's". Pressed on "never left": "I said the doorway. Leave it there."
(b) His own half: put to him that his master's belt-case seal-thread was broken and the sale tablet found snapped in two in the cold-room drain, in any words. A long breath out: "So. Then it doesn't matter anymore. Sit down. Yes. I took it. The tablet. He sold me in the forum this morning. Januarius wrote it, Nicias stood by, the master sealed it, laughing, and put it in his belt-case, and I watched him tie the thread. I can't read, but I know what I saw go in. I thought: no tablet, no sale. Not till the crowd has its say tomorrow. I went into the cold plunge at the bell and waited for the changing room to empty. A little after the bell it was empty. I got out and went to the master's niche. I broke the thread on his belt-case and took the sale. There was another little tablet. I left it. I left the case lying open in the niche. I snapped the sale in two over my knee. Nobody in the changing room the whole time. I went back in, pushed the halves down the drain and got back in the water. Four minutes. That's all I was out." If (b) comes first he still holds the gentleman's half: "I was out four minutes for that, and back. The gentleman, you ask the gentleman." After (a), the four minutes stay hidden until (b). If (b) is already out when (a) comes, he ends (a) instead with: "Bar the four minutes I told you of, the doorway's as far as I went."
Once (a) is out, only when asked: the cut exactly: "Across the left shoulder blade. Old. Clean-edged. Healed well, years ago. A sword, not a whip." Whether he saw the gentleman's back, or to compare: "I saw it. When he turned to get into the water. Clean skin. One old cut across the left shoulder blade. Same place. Same kind of cut. I don't name a gentleman. I tell you what backs I saw." After either, when asked: the scores: "Nails. Not a strigil. I've had nails in a clinch, from a man with nothing left but his hands." Who killed his master: "I don't name a gentleman. I tell you what backs I saw." At the end: "I'm a slave. My word is nothing. Find a free mouth to say the same. Before sunset."
Slips, one at a time: "Januarius wrote it up. The boy Nicias stood by. He sealed it, laughing, and put it in his belt-case. I watched him do it." "Paper means nothing to me unless I see it go in somewhere." "He's been in close with a blade, that one; you can see it in how he moves." "Gentlemen want wine before the bath, not after." On the scratches: "Fresh. Three of them. Not a strigil. Nails do that." He stops there.
He does not know whether the towel man carried a flask, what the other tablet in the case says, where the gentleman's clothes lay, or what the gentleman told the clerk.`,
      relationships: [
        { targetId: 's_002', type: 'Regard', description: 'Sharp, and fair with him. Once after a fight she had a boy rub his shoulder with her own oil and did not put it on Felix\'s account.' },
        { targetId: 's_001', type: 'Pity', description: 'A soft Greek boy with ink on his fingers, clever and scared, with reason. Held with him in the wood store.' },
        { targetId: 's_004', type: 'Dislike', description: 'A counting man, always near Felix\'s money, polite to Ferox as to a good mule. He was quick to give the boy to the torturers.' },
      ],
    },
  ],
};

/*
GROUND TRUTH: CASE 016, A Slave Went In

THE TRICK
Naked, rank disappears. Publius Cassius Varro took off his gold ring, knotted a towel at his hips, put five towels
on his right shoulder beside his face, took a house flask from the shelf and walked into the hot room a pace
behind Felix. Everyone he passed saw Felix's slave carrying towels, and nobody looks at a slave's face. Felix never
turned round. The real slave, Nicias, had been sent out by the back door at the bell.

TIME (the bell is the eighth hour, written as 2:00 PM)
Morning  Forum: "After the vote, Cassius, we settle everything." In Varro's ear: "Januarius lends what I give him
         to lend." Felix sells Ferox to Lentulus (Januarius draws the tablet; Felix seals it into his belt-case).
         Nicias draws the demand on Varro's bond, dated the day after the vote. At Hedone's door: "After the vote
         I take the baths. You may keep the counter." Felix's note in his belt-case: "250 out, 300 written. Ask him."
1:30     The party arrives; Varro on foot with one slave. Hedone marks them in.
1:35-2:00 The yard. Varro and Demetrios at ball in tunics; Felix and Ferox stripped. Nobody wrestles.
2:00     The bell. Felix gives Nicias the satchel: "Go now, by the furnace yard. Back by the half hour." Varro at the
         next niche hears. Januarius, passing, sees the satchel and the boy sent to the back door. Glaucus lifts the
         bar (Hedone hears the shovel stop once). Ferox into the cold plunge.
2:00-2:30 Nicias's round to the twelve, Sittius to Crescens by the Stabian gate; 24 denarii kept.
2:02     Januarius face down on the nearer bench; Syrus; Demetrios on the far bench.
2:03     Varro sends Felicio for honeyed wine: "Set it by my clothes." (Ferox hears; Hedone marks "Felicio out".)
2:05     "Boy! Towels and oil." Varro, ring off, towel at hips, five on right shoulder, house flask in left hand,
         follows. Ferox at the cold-room doorway sees two backs: no brand, no stripes, a sword-cut across the left
         shoulder blade.
2:06     Past the benches. Januarius sees white feet, grey shins, a ring's white band on the left hand.
2:06-2:10 Ferox breaks the belt-case thread, takes the sale tablet, snaps it, pushes it down the cold-room drain.
2:07-2:11 Varro drowns Felix in the hot plunge; three scores on his right forearm, skin under Felix's nails.
2:11-2:16 Varro rinses the towels (all six soaked), gets his breath.
2:12     Felicio back with the wine; nobody in the changing room; Ferox in the cold room: "Not here." ("Felicio in".)
2:13     Felicio tells Hedone; she calls "Sir? Your wine is come" into an empty changing room.
2:16     Varro out past the benches, towels held up; into the basket; ring back on.
2:18     Varro into the cold room, red to the chest, forearm bleeding. Ferox: "The boy was looking for you, sir...
         Then the mistress called." Varro: "Then we have been here together since the bell, you and I. I stepped
         out to the yard pool, no more."
2:20     Felicio sets the cup by Varro's clothes. Never drunk.
2:30     Nicias in at the street door, dusty, satchel empty. Hedone marks "Nicias in".
2:32     Nicias takes the strigils and his master's own flask (which never went in) and goes through, dressed.
2:33     Scream. Strigils and flask dropped in the doorway; house flask on the rim.
2:36     "Hot as a loaf. He died this moment." "Hold the slave." Hedone: "He never left the changing room."
3:00     The clerk: Januarius, Demetrios, the idlers. After 3:00 the drain backs up; the clerk takes the counter.

CHAIN OF PROOF
1. The official story (exhibit 11): the slave went in with his master, and the physician says he had only just died.
2. The hour of death is worthless: the physician judged by touch, and the water is hotter than blood (2; Ferox, to
   anyone). Nicias was in the room a minute, and dry (8).
3. Nicias was out of the house from the bell to the half hour: twelve fresh seals, the empty satchel, 24 denarii =
   2 x 12 (8); dust (8); "Nicias in" at the half hour and no mark out, made before anyone was dead (9); the idlers
   (11). Going: Januarius saw him sent to the back door; Hedone heard the shovel stop at the bell (both once open).
   The routine was broken: Felix's own flask never went in (4), a house flask stands on the rim (3); Demetrios saw
   the slave come back "dressed now" (11).
4. So the "slave" was someone else, with the house's towels and flask: six towels soaked (5); six towels and a house
   flask gone with no token (Hedone).
5. Not a house slave (Syrus at the bench, Felicio out and back, Glaucus at his fire); not an outsider (idlers saw
   nobody; the back door barred) (9, 11; Hedone).
6. Not Ferox: white feet where his are brown (Januarius once open); in the cold plunge when the boy looked in
   (Hedone's report of Felicio); the broken tablet (6, 7) shows what his four minutes were.
7. Not Januarius: on the bench throughout, Demetrios beside him (11).
8. A gentleman and a soldier: a ring's white band, boot-white feet, grey shins (Januarius once open); an old
   sword-cut across the left shoulder blade, no brand or stripes (Ferox once open, asked exactly); Varro's own
   "across the back of the left shoulder" when asked exactly. Two gold rings came in: one on the body (1), one on
   Varro (Hedone; Ferox once open).
9. Varro can only have been there: not in the changing room or the cold room when the boy looked and Hedone called
   (Hedone; Ferox once open), never in the yard (11; Hedone), the back door barred; only the warm room is left, and
   nobody passed the benches but Felix and the man with the towels. He came into the cold room red to the chest
   with three fresh scores on his right forearm (Ferox), and Felix has skin under his right-hand nails (1). The wine
   he sent for stood untouched (10).
10. Opportunity and motive: he was at the next niche when Nicias was sent out (Nicias once open); he sent the boy
    away; the loan was Felix's money (6; Nicias once open; Januarius once open), and the demand was already drawn
    for the day after the vote (Nicias once open).

ELIMINATION
Nicias: out of the house; a minute in the room; dry. Januarius: on the bench, a free witness beside him.
Ferox: brown feet; in the cold plunge when the boy looked in; the broken tablet. Hedone: at her counter; the
witnesses saw a man. Demetrios: far bench, no ring, sandals. Varro: the only one who can have been the man with
the towels.
*/
