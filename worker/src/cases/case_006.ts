
import { Scenario } from '../types';

export const CASE_006: Scenario = {
  id: 'case_006',
  title: 'The Phantom Aria',
  era: 'Paris, 1890',
  difficulty: 'Hard',
  introText: `Paris, 1890. The Opera Garnier is the jewel of the city, a palace of velvet and gold where the rich come to be seen and the poor come to dream. Tonight was the premiere of "The Queen of the Night," featuring the legendary soprano, Madame Carlotta. But the final aria ended in a silence more deafening than applause.

In the middle of her high C, Carlotta collapsed on stage, clutching her throat. By the time the curtain fell, she was dead. The police have sealed the theater. The cause of death is immediate and brutal: Arsenic poisoning, administered via her throat spray kept on the vanity table.

The backstage area is a snake pit of jealousy and ambition. Everyone envied Carlotta's voice, her wealth, or her influence. At the top of this fragile world sits Monsieur Andre, the Opera Director who controls both the productions and the purse, forever dependent on Baron de Chagny, the wealthy patron who bankrolls the house. The killer is still in the building, hiding behind a mask of grief. Was it the understudy who craved the spotlight? The costume designer she humiliated? Or the mysterious patron who watched from Box 5? The show must go on, but first, you must find out who dropped the curtain on Madame Carlotta.`,
  commonKnowledge: "Madame Carlotta collapsed on stage at the Opera Garnier during her performance of 'The Queen of the Night'. She was seen clutching her throat before falling. The performance was immediately halted and the theater sealed.",
  summary: "Paris, 1890. A legendary soprano poisoned on stage at the Opera Garnier. Unmask the killer hiding behind the velvet curtains of ambition.",
  tags: ["#OperaHouse", "#Paris", "#PerfomanceGoneWrong"],
  crimeScene: {
    victimName: 'Madame Carlotta',
    causeOfDeath: 'Arsenic Poisoning (Throat Spray)',
    location: 'Main Stage / Dressing Room',
    timeOfDeath: '9:30 PM',
    clues: [
      'A bottle of throat spray tainted with arsenic.',
      'A sandbag that "accidentally" fell near her earlier.',
      'A threatening letter signed "The Phantom" (Fake), pinned to Carlotta\'s mirror with a delicate silver hairpin set with tiny lily motifs.',
      'A torn contract for a world tour.',
      'Carlotta\'s performance gown shows a freshly altered hem with slightly mismatched thread compared to the rest of the costume.',
      'A crumpled overdue bank notice bearing Baron de Chagny\'s name found in a wastebasket near the dressing rooms.',
      'A ticket-sales ledger full of scratched-out figures and fresh ink corrections.'
    ],
    backgroundStory: 'Carlotta was a tyrant. She fired staff on whims and humiliated her co-stars. She jealously guarded her private dressing room—normally only Elise and her personal guests were ever allowed inside. Tonight was her big comeback.'
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case6/Crimescene.jpeg',
  killerId: 's_001',
  opening: [
    {
      image: 'open/01-opera.png',
      caption: 'Paris, 1890. The Opera Garnier.',
      say: 'Paris, eighteen ninety. The Opera Garnier is the jewel of the city, a palace of velvet and gold.',
    },
    {
      image: 'open/02-carlotta.png',
      caption: 'Madame Carlotta, legendary soprano.',
      say: 'Tonight is the premiere of The Queen of the Night, and the comeback of the legendary soprano, Madame Carlotta.',
    },
    {
      image: 'open/03-wings.png',
      caption: 'Backstage, a snake pit.',
      say: 'Backstage is a snake pit of jealousy and ambition. Everyone envies her voice, her wealth, or her influence.',
    },
    {
      image: 'lineup',
      caption: 'Five in the house tonight.',
      say: 'Five of them are in the house tonight. The understudy. The patron. The costume designer. The stage manager. And the director.',
    },
    {
      image: 'open/05-found.png',
      caption: '9:30 PM. The final aria.',
      say: 'At half past nine, in the middle of her high C, Carlotta clutches her throat and falls. By the time the curtain comes down, she is dead.',
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'Arsenic, in the throat spray she kept on her vanity table. The theatre is sealed, and the killer is still in the building. One of them did it. The show must go on, detective. But first, tell us who.',
    },
  ],
  // The scene walk. Each hotspot is one exhibit; its line carries that exhibit's
  // facts and nothing more. Yaw and pitch are set from the finished panorama.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: 0, pitch: -22 },
    greeting: "Here we are, boss. The great stage, and nobody's touched a thing. Look around, and tap anything that catches your eye, or just ask me.",
    hotspots: [
      {
        clue: 0,
        yaw: 130,
        pitch: -3,
        label: 'Bottle on the vanity',
        line: "Her throat spray, boss, on the vanity table where she kept it. And the bottle's been tainted. Arsenic.",
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: -124,
        pitch: -40,
        label: 'Fallen sandbag',
        line: 'A sandbag, boss. It came down earlier this evening and landed near Madame Carlotta. By accident, they say.',
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: 123,
        pitch: 16,
        label: 'Note on the mirror',
        line: "A threatening letter, pinned to her mirror, and signed The Phantom. It's a fake, boss. And look what's holding it up: a delicate silver hairpin, set with tiny lilies.",
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: 98,
        pitch: -40,
        label: 'Torn papers',
        line: 'Torn papers, boss. It was a contract, for a world tour. Somebody has ripped it up.',
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: -64,
        pitch: -53,
        label: 'Hem of her gown',
        line: "Her performance gown, boss. Look at the hem. It's been freshly altered, and the thread doesn't quite match the rest of the costume.",
        photo: 'scene/clue-5.png',
      },
      {
        clue: 5,
        yaw: 153,
        pitch: -34,
        label: 'Wastebasket',
        line: "A wastebasket, here by the dressing rooms. And in it, crumpled up, a bank notice. Overdue. The name on it is Baron de Chagny's.",
        photo: 'scene/clue-6.png',
      },
      {
        clue: 6,
        yaw: -91,
        pitch: 0,
        label: 'The gendarme',
        line: "The gendarme has something for you, boss. The ticket-sales ledger. It's full of scratched-out figures, with fresh ink corrections on top.",
        photo: 'scene/clue-7.png',
      },
    ],
    extras: [
      { name: 'The body', detail: 'Madame Carlotta, lying on the stage where she fell in the middle of her final aria, one hand still at her throat. No wound on her. Arsenic poisoning. Time of death, half past nine.' },
      { name: 'Her pearls', detail: 'Strings of pearls, part of the costume, and all still on her. Nothing about them that helps yet.' },
      { name: 'The dressing room, the vanity table and the mirror', detail: "Madame Carlotta's private dressing room, straight off the wings. The vanity table is where she kept her throat spray." },
      { name: 'The auditorium, the boxes and the chandelier', detail: 'Empty now. The police have sealed the theatre. Nothing out there that helps yet.' },
      { name: 'The curtain and the footlights', detail: 'The house curtain and the footlights. Nothing out of place.' },
      { name: 'The ropes, the pulleys and the hanging sandbags', detail: 'The stage rigging, for flying the scenery. The bags still hanging are where they belong.' },
      { name: 'The gendarme himself', detail: 'One of the police who sealed the theatre. He is minding the evidence. He saw nothing himself.' },
      { name: 'The lamp, the hand mirror, the powder puff, the jewel box and the lace on the vanity table', detail: "Madame Carlotta's own things. Nothing out of place." },
      { name: 'The chair and the shawl', detail: 'Her chair at the vanity table, with a dark shawl over the back. Nothing about them that helps yet.' },
      { name: 'The painted night sky at the back, and the stage floor', detail: "Scenery for tonight's opera, and bare boards. Nothing out of place." },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_006-1g697.mp3', cues: [0,8.84,19.82,26.22,32.34] },
    panels: [
      {
        image: 'finale/1g697-1.png',
        caption: '8:45 PM. The diva is at warm-ups.',
        say: 'A quarter to nine. Carlotta is away at her warm-ups. Her understudy, Elise Daaé, slips alone into the private dressing room, as she has for weeks.',
      },
      {
        image: 'finale/1g697-2.png',
        caption: 'A crooked hem. A forged threat.',
        say: "She has been spoiling the diva's costumes, seam by seam. Tonight she alters the hem of the gown, and pins a forged Phantom letter to the mirror with her own lily hairpin.",
      },
      {
        image: 'finale/1g697-3.png',
        caption: 'Then, the little bottle.',
        say: 'Then she turns to the throat spray. Carlotta uses it before every act. Elise laces it with arsenic.',
      },
      {
        image: 'finale/1g697-4.png',
        caption: '9:15 PM. Only Elise is watching.',
        say: 'A quarter past nine. Carlotta takes up the spray before she goes on. Only Elise is there to see it.',
      },
      {
        image: 'finale/1g697-5.png',
        caption: 'The understudy wanted the spotlight.',
        say: 'At half past nine, on her high note, Carlotta falls. Elise Daaé knew she would never shine in that shadow. So the understudy dropped the curtain on Madame Carlotta.',
      },
    ],
  },
  globalTimeline: [
    { time: "8:00 PM", description: "Carlotta screams at the Costume Designer about a hemline.", witnesses: ["s_003", "s_004"] },
    { time: "8:30 PM", description: "The Patron visits Carlotta's room, she laughs at his proposal.", witnesses: ["s_002"] },
    { time: "8:45 PM", description: "Elise (Understudy) sneaks into the dressing room while Carlotta is at warm-ups and poisons the spray.", witnesses: [] },
    {
      time: "9:00 PM",
      description: "From his office, Andre has Elise deliver a harsh ultimatum about Carlotta's salary; their shouting match echoes from the dressing room.",
      witnesses: ["s_001", "s_004", "s_005"]
    },
    { time: "9:15 PM", description: "Carlotta uses the spray before heading to stage.", witnesses: ["s_001"] },
    { time: "9:30 PM", description: "Carlotta dies on stage.", witnesses: ["all"] }
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Elise Daaé',
      role: 'The Understudy',
      description: 'Young, beautiful, innocent-looking wide eyes; a silver hairpin shaped like tiny lilies tucked into her hair.',
      personality: 'Meek, supportive, secretly ambitious; when nervous, she absentmindedly picks at loose threads on costumes.',
      timeline: 'Claims she was practicing her scales alone in the rehearsal room, saying she had "just finished helping with a hem".',
      motive: 'She wanted the lead role and Carlotta blocked her career.',
      secret: 'She has been sneaking into Carlotta\'s private dressing room to sabotage her costumes for weeks, including tonight at 8:45 PM.',
      truthPayload: 'Fine… I\'ll tell you everything. I\'ve been slipping into her dressing room for weeks, letting out seams, dusting itching powder on her corsets—little tricks to make her look ridiculous. I even forged that stupid "Phantom" letter and pinned it to her mirror with my own lily hairpin, hoping she\'d panic and refuse to go on. Tonight, at 8:45, I went into her room while she was at warm-ups. I was crouched by her gown, fussing with the hem, my hands all over her things on the table—the mirror, her jewels, that little bottle she always clung to before the final aria. I wanted to do something, anything, that would stop her singing, just once. But in the end I only meddled with her costume and ran. When she collapsed out there onstage… I knew I had been in the one place no one else was supposed to be, at exactly the wrong moment.',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case6/EliseDaae.png',
      postGameReveal: 'Elise is the killer. She realized she would never shine in Carlotta\'s shadow. She poisoned the spray, knowing Carlotta used it before every act.',
      secretKeywords: [
        'sabotage', 'costume', 'needle', 'hem', 'thread',
        'spray', 'poison', 'phantom', 'hairpin', 'dress', 'gown'
      ],
      relationships: [
        { targetId: 's_005', type: 'Protégé', description: 'The Director promised her a chance "one day".' },
        { targetId: 's_003', type: 'Mother', description: 'Madame Giry is her mother; they keep it quiet, but Elise trusts her more than anyone.' }
      ]
    },
    {
      id: 's_002',
      name: 'Baron de Chagny',
      role: 'The Patron (Primary Financier)',
      description: 'Top hat, monocle, once-opulent but slightly frayed attire.',
      personality: 'Entitled, romantic, foolish; grows defensive when money, debts, or banks are mentioned.',
      timeline: 'Claims he was in his private box the entire time.',
      motive: 'Carlotta publicly rejected his romantic advances.',
      secret: 'He is bankrupt and was hoping to marry Carlotta for her money.',
      truthPayload: 'I am destitute! I have no money left. I needed to marry her for her fortune. I begged her in her dressing room at 8:30 and she laughed at me, threw me out. I went straight to my box after that—I needed her alive on that stage, not dead.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case6/BarondeChagny.png',
      postGameReveal: 'The Baron is innocent. He needed Carlotta alive to marry her and save his fortune.',
      secretKeywords: ['bankrupt', 'money', 'poor', 'broke', 'debts', 'bank', 'notice'],
      relationships: [{targetId: 's_005', type: 'Investor', description: 'Once funded the opera house generously, but lately has delayed payments.'}]
    },
    {
      id: 's_003',
      name: 'Madame Giry',
      role: 'Costume Designer',
      description: 'Severe black dress, pins in her mouth, measuring tape; pockets bulging with oddly fine scraps of silk.',
      personality: 'Stern, protective, overworked; snaps when asked about missing materials or the fabric budget.',
      timeline: 'Claims she was sewing a tear in the chorus line dresses.',
      motive: 'Carlotta slapped Elise during rehearsal last week; Giry wanted revenge on the diva who hurt her daughter.',
      secret: 'She has been stealing fabric to sell on the black market.',
      truthPayload: 'I steal scraps of silk! To feed my family. The wages here are starvation. I bundle the finest pieces and sell them in secret. I was in the costume shop at 9:00, hiding the silk, not killing. Carlotta never let me into her private dressing room—I altered her costumes in the workroom, never in her room. And that crooked hem on her gown tonight? That was not my stitching. The thread did not even match. Someone else meddled with her dress inside that room. And Elise… she is my daughter. I would protect her with everything I have—but I did not help her kill.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case6/MadameGiry.png',
      postGameReveal: 'Madame Giry is innocent. She hated Carlotta but wouldn\'t risk her job. She was busy hiding the stolen silk.',
      secretKeywords: ['steal', 'stolen', 'fabric', 'silk', 'scraps', 'sell', 'market'],
      relationships: [{
        targetId: 's_001',
        type: 'Mother',
        description: 'Secretly Elise\'s mother; to the others she only seems to fuss over the girl and slip her "spare" silk scraps for her dresses.'
      }]
    },
    {
      id: 's_004',
      name: 'Jean-Claude',
      role: 'The Stage Manager',
      description: 'Harried, sweating, carrying a clipboard; responsible for cues, props, and scenery.',
      personality: 'Stressed, loud, efficient.',
      timeline: 'Claims he was in the rafters fixing a stuck sandbag.',
      motive: 'Carlotta threatened to expose his incompetence.',
      secret: 'He accidentally dropped the sandbag earlier due to negligence.',
      truthPayload: 'The sandbag... it was me. I didn\'t secure it properly. It was an accident! I was up in the rafters the whole time trying to fix the mess. I was terrified she would get me fired.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case6/Jean-Claude.png',
      postGameReveal: 'Jean-Claude is innocent. He was terrified of being fired for the sandbag incident, not plotting murder.',
      secretKeywords: ['sandbag', 'bag', 'drop', 'accident', 'negligence', 'fall', 'rigging', 'rope'],
      relationships: [{targetId: 's_005', type: 'Employee', description: 'Terrified of the Director.'}]
    },
    {
      id: 's_005',
      name: 'Monsieur Andre',
      role: 'The Opera Director',
      description: 'Pompous, waxed mustache, nervous twitch; oversees both the productions and the budget.',
      personality: 'Greedy, bureaucratic, anxious; obsessed with counting ticket stubs, clutching his ledger, and muttering about "rounding errors" in the books.',
      timeline: 'Claims he was counting ticket sales in the office.',
      motive: 'Carlotta demanded triple her salary or she would walk, and earlier she tore up the lucrative world-tour contract he had arranged.',
      secret: 'He has been forging ticket sales numbers to skim money.',
      truthPayload: 'I cook the books! I take a little off the top from ticket sales. I was in my office adjusting the ledger at 9:00. Carlotta never let me into her dressing room—she made me send messages through Elise.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case6/MonsieurAndre.png',
      postGameReveal: 'Andre is innocent. He was busy cooking the books in his office.',
      secretKeywords: ['books', 'ticket', 'tickets', 'sales', 'money', 'skim', 'fraud', 'ledger', 'numbers'],
      relationships: [{targetId: 's_002', type: 'Sycophant', description: 'Sucks up to the Baron for funding, yet keeps pressing him for more money despite sold-out performances.'}]
    }
  ]
};

/* 
GROUND TRUTH - CASE 006: The Phantom Aria

TIMELINE:
7:30 PM
- The opera house prepares for the evening performance.
- Jean-Claude (s_004), rushing stage prep, improperly secures a sandbag in the rafters.
- SECRET: Jean-Claude's negligence with the rigging will cause the sandbag incident later; it is not an attempted murder.

8:00 PM
- In a backstage corridor, Carlotta viciously berates Madame Giry (s_003) over a hemline on her gown, in front of others.
- This public humiliation deepens Giry’s resentment but she still focuses on keeping her job and protecting Elise (s_001).

8:15–8:20 PM
- The unsecured sandbag slips and crashes down near Carlotta on or near the stage.
- Carlotta screams and threatens to have Jean-Claude fired and “exposed” for incompetence.
- Jean-Claude spends the rest of the pre-show period up in the rafters trying to fix the mess.
- SECRET: The sandbag fall is purely accidental; Jean-Claude never intends harm.

8:30 PM
- Baron de Chagny (s_002) is admitted as a personal guest into Carlotta’s private dressing room.
- He effectively proposes, hoping to marry her and use her fortune to cover his growing debts.
- Carlotta laughs at him and throws him out.
- An overdue bank notice in his name is discarded near the dressing rooms.
- SECRET: The Baron is bankrupt; he needs Carlotta alive and successful to save his finances.

8:45 PM
- With Carlotta away at vocal warm-ups, Elise Daaé (s_001) sneaks alone into Carlotta’s private dressing room.
- She alters the hem of Carlotta’s gown herself, producing a fresh seam with mismatched thread that a professional like Giry would never use.
- She forges the “Phantom” threat letter and pins it to the mirror using her distinctive silver lily hairpin as theatrical misdirection.
- Knowing Carlotta always uses her throat spray before the big aria, Elise poisons the throat spray bottle on the vanity with arsenic, intending to make Carlotta too sick to sing rather than thinking through the lethality.
- SECRET: Elise has been sabotaging Carlotta’s costumes for weeks (itching powder, loose seams, etc.); tonight is the first time she escalates to poisoning the spray.

8:55–9:00 PM
- Elise slips back into the general backstage flow.
- In his office, Monsieur Andre (s_005), furious about Carlotta demanding triple salary and tearing up the lucrative world-tour contract, dictates a harsh salary ultimatum.
- He sends Elise, as usual, to deliver the message; he does not go to the dressing room himself.

9:00 PM
- From his office, Andre has Elise deliver the ultimatum to Carlotta in her dressing room.
- A loud shouting match erupts between Carlotta and Elise on Andre’s behalf; their raised voices echo through the backstage area.
- Jean-Claude (s_004) hears the row from the rafters; others backstage can also hear the heated exchange.
- SECRET: During this time Andre is also “adjusting” the ticket-sales ledger, cooking the books to skim money.

9:05–9:15 PM
- Carlotta finishes dressing and calming herself in the privacy of her room.
- Madame Giry continues work in the costume shop / backstage but does not enter Carlotta’s private dressing room at any point this evening.
- Jean-Claude remains in the rafters managing rigging and cues, nowhere near the vanity or dressing room.
- Baron de Chagny retires to his private box to watch the performance.
- Andre stays in his office focused on ticket sales and the ledger.

9:15 PM
- In her dressing room, Carlotta performs her familiar pre-performance ritual.
- She stands at the vanity and uses her personal throat spray, which is now secretly laced with arsenic.
- This moment is witnessed only by Elise (s_001), who sees her use the bottle she tampered with.

9:20–9:30 PM
- The performance proceeds; the audience, Baron, and staff watch as normal.
- Elise remains backstage / in a rehearsal room, listening, hoping Carlotta will be too ill to sing and that she might eventually get her chance on stage.

9:30 PM
- In the middle of her climactic high note, Carlotta’s poisoned throat seizes; she collapses on stage and dies in front of the audience.
- Later examination confirms arsenic poisoning; the contaminated throat spray on the vanity in her private dressing room is identified as the delivery mechanism.

LOGIC CHECK:
- Cause of death is arsenic poisoning delivered via Carlotta’s personal throat spray, which is kept on the vanity in her fiercely guarded private dressing room.
- Access to the dressing room that night is tightly controlled: Baron (s_002) briefly at 8:30 as a guest, then Elise (s_001) at 8:45 and again at 9:00; Andre (s_005), Giry (s_003), and Jean-Claude (s_004) are all kept out.
- Baron (s_002) has a strong financial motive but needs Carlotta alive to marry her; after being rejected at 8:30, he returns to his box and there is no evidence he touches the spray.
- Madame Giry (s_003) never enters the dressing room; she works only in the costume shop and later can attest that the fresh, sloppy hem on Carlotta’s gown is not her stitching, implying someone else (not Giry) meddled with the dress inside the private room.
- Jean-Claude (s_004) is in the rafters during the critical window; the sandbag incident is confirmed as negligence, not an attempt on Carlotta’s life, and he never comes near the vanity or spray.
- Monsieur Andre (s_005) is cooking the books in his office and, by his own secret, never breaches Carlotta’s rule about her private dressing room; he always sends Elise as his messenger.
- Elise Daaé (s_001) is the only person who:
  - Has a personal, escalating grudge and ambition motive (sabotage history, blocked career).
  - Is alone in Carlotta’s private dressing room at 8:45 with time to alter the hem, plant the Phantom letter, and reach the vanity.
  - Knows Carlotta’s ritual reliance on the throat spray and witnesses her use it at 9:15.
- Forensics (arsenic in the spray) plus the dressing-room access pattern and timing make it logically inevitable that Elise is the one who poisoned the spray, even though in dialogue she only admits to sabotage, entering the room, and handling items on the vanity rather than explicitly confessing to the poisoning. 
*/
