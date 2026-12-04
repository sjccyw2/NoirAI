
import { Scenario } from '../types';

export const CASE_001: Scenario = {
  id: 'case_001',
  title: 'The Midnight Whistle',
  era: 'Victorian London, 1885',
  difficulty: 'Medium',
  introText: `London, 1885. The city is a labyrinth of shadows and gaslight, choked by a pea-soup fog that tastes of coal dust and secrets. You are a detective of no small repute, having cut your teeth on the grimy streets of Whitechapel, but tonight’s affair calls for a touch more refinement—and considerably more discretion. Inspector Lestrade has summoned you urgently to King's Cross Station, where the magnificent "Silver Arrow," a locomotive of unparalleled luxury, sits hissing steam on the platform, delayed by a most grievous discovery.

Lord Alistair Blackwood, a railway tycoon whose ambition was rivaled only by his ruthlessness, has been found dead in his private carriage. The train was set to depart for Edinburgh at the stroke of midnight, carrying with it a party of Blackwood’s closest associates and bitterest rivals. Now, it is a steel coffin. Blackwood lies slumped over his mahogany desk, a half-finished glass of brandy spilling amber liquid across blueprints for a controversial new rail line—a line that would have bulldozed the homes of thousands.

His face is contorted, a mask of agony, and the air in the carriage is thick with the scent of bitter almonds: cyanide. The carriage opens only onto a single corridor door, which was kept closed and watched by a guard; visitors had to knock and be admitted one by one. Only five individuals had been granted audience with his Lordship in the hour preceding his demise. The snow has begun to fall outside, blanketing the station in silence, but inside the Silver Arrow, the temperature is rising. You must navigate a minefield of Victorian etiquette, hidden vices, and desperate lies. Everyone had a reason to want Blackwood dead, but only one had the nerve to strike before the whistle blew.`,
  commonKnowledge: "Lord Alistair Blackwood was found dead in his private carriage on the Silver Arrow train just before its scheduled midnight departure. Guests were present at the station and boarding the luxury locomotive during the hour preceding the discovery.",
  summary: "London, 1885. A ruthless tycoon poisoned on a luxury train amidst the Victorian fog. Decode alibis, etiquette, and lies before the midnight departure.",
  tags: ["#VictorianEra", "#LuxuryTrain", "#LockedCarriage"],
  crimeScene: {
    victimName: 'Lord Alistair Blackwood',
    causeOfDeath: 'Poisoning (Cyanide likely, almond scent present)',
    location: 'Private Carriage of the Silver Arrow Train, King\'s Cross Station',
    timeOfDeath: '11:30 PM',
    clues: [
      'A half-empty glass of brandy with a faint almond smell sits on the desk; no other drinking vessels are present.',
      'A preliminary report from the station surgeon: cyanide taken by mouth acts within minutes, and a lethal dose usually kills within 10–20 minutes. Given the state of the body, Blackwood likely ingested the poison between about 11:05 PM and 11:15 PM.',
      'Faint muddy female-sized footprints leading from the carriage door toward the window.',
      'A single gold cufflink lies under the desk, and it does not match the set on Blackwood\'s shirt.',
      'A crumpled IOU from the Golden Hart Gaming Club lies near the carriage entrance.',
      'The corridor guard reports that Dr. Vane\'s leather medical bag reeks faintly of a sweet, smoky odor.',
      'In a coat hanging in the nearby cloak compartment, there is a thick unsealed envelope stuffed with banknotes and a draft proposal to delay construction of Blackwood\'s new rail line.'
    ],
    backgroundStory: 'Lord Blackwood was celebrating the completion of his new rail line. He invited his closest associates and family for a pre-departure drink in his private carriage, which could only be accessed via the guarded corridor door.'
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case1/Crimescene.png',
  killerId: 's_003',
  // The cold open. It shows the discovery, never the murder, and nothing in it
  // points towards or away from any suspect.
  opening: [
    {
      image: 'open/01-station.png',
      caption: "London, 1885. King's Cross.",
      say: "London, eighteen eighty-five. King's Cross, an hour before midnight. The Silver Arrow sits at the platform, breathing steam into the fog.",
    },
    {
      image: 'open/02-blackwood.png',
      caption: 'Lord Alistair Blackwood, railway tycoon.',
      say: 'In his private carriage, Lord Alistair Blackwood is celebrating. His new line will make him richer. It will also flatten a thousand homes.',
    },
    {
      image: 'open/03-door.png',
      caption: 'One door. One guard.',
      say: 'The carriage has one door, and a guard on it. Nobody goes in without knocking.',
    },
    {
      image: 'lineup',
      caption: 'Five visitors in his last hour.',
      say: 'In his last hour, five people come to that door. His wife. His partner. His doctor. The maid. And his rival.',
    },
    {
      image: 'open/05-found.png',
      caption: '11:45 PM. Found dead.',
      say: 'At a quarter to midnight, the guard opens the door. Blackwood is slumped across his desk, and the air smells of bitter almonds.',
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'Cyanide. Five visitors. One of them did it. And this train is going nowhere, detective, until you say who.',
    },
  ],
  // The scene walk. Each hotspot is one exhibit; its line carries that exhibit's
  // facts and nothing more. Yaw and pitch are set from the finished panorama.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: -7, pitch: -10 },
    greeting: "Here we are, boss. Nobody's touched a thing. Look around, and tap anything that catches your eye, or just ask me.",
    hotspots: [
      {
        clue: 0,
        yaw: -34,
        pitch: -11,
        label: 'Brandy glass',
        line: "Brandy, half gone. And smell that, boss: bitter almonds. That's our poison. It's the only glass in here, too. Nothing else to drink from.",
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: 19,
        pitch: -5,
        label: "The surgeon's report",
        line: "The station surgeon's had a look at him. Cyanide by mouth works in minutes and kills in ten to twenty. He puts the fatal swallow between five past and a quarter past eleven.",
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: 85,
        pitch: -43,
        label: 'Muddy footprints',
        line: "Muddy prints, boss. Small ones, a woman's shoe, going from the door towards the window.",
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: -7,
        pitch: -61,
        label: 'Gold cufflink',
        line: "Under the desk: one gold cufflink. And it isn't his lordship's. Both of his are still on his shirt.",
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: 106,
        pitch: -38,
        label: 'Crumpled paper',
        line: 'A crumpled paper by the door. An IOU from the Golden Hart Gaming Club. Somebody here owes somebody money.',
        photo: 'scene/clue-5.png',
      },
      {
        clue: 5,
        yaw: 104,
        pitch: 15,
        label: 'The corridor guard',
        line: "The guard on the corridor noticed one thing. Doctor Vane's medical bag had a smell to it. Sweet and smoky, he says.",
        photo: 'scene/clue-6.png',
      },
      {
        clue: 6,
        yaw: 141,
        pitch: 8,
        label: 'Coat in the cloak compartment',
        line: "A coat, hanging in the cloak compartment. In the pocket, a fat envelope of banknotes, not even sealed, and a draft proposal to delay Blackwood's new line.",
        photo: 'scene/clue-7.png',
      },
    ],
    extras: [
      { name: 'The body', detail: 'Lord Blackwood, slumped across his desk, his face twisted. No wound on him. The surgeon has him down as poisoned.' },
      { name: 'The papers on the desk', detail: "Plans for Blackwood's new rail line, the one that goes straight through people's homes. He was working over them when it took him." },
      { name: 'The door', detail: 'The only way in or out, onto the corridor. The guard was on it all evening and let visitors in one at a time.' },
      { name: 'The window', detail: 'Shut. Fog and snow outside. Nothing about it that helps yet.' },
      { name: 'The lamps, curtains, chairs and carpet', detail: 'Expensive, and nothing out of place.' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    deductions: [
      {
        label: 'The poison was swallowed between 11:05 and 11:15',
        test: 'The detective says when the poison was taken: the surgeon puts it between about 11:05 and 11:15 PM, or equivalently that cyanide kills within ten to twenty minutes of a death at 11:30.',
      },
      {
        label: 'Dr. Vane was alone with Blackwood in those minutes',
        test: 'The detective says that Dr. Vane was the one in the carriage with Blackwood during that window (his check-up, from 11:00 to about 11:15), or that nobody else was with Blackwood then.',
      },
      {
        label: 'The sedative in water was a lie: the brandy was the only drink',
        test: 'The detective points out that the story of a sedative in water cannot be true, because there was no water glass, only the brandy; or that the brandy was untouched when Pendelton left at 11:00 and half drunk when the maid came in at 11:20.',
      },
      {
        label: 'Blackwood knew about the opium and held it over him',
        test: "The detective gives the motive: Blackwood knew of Vane's opium habit, or was threatening to expose him or have his medical licence taken away.",
      },
    ],
    panels: [
      {
        image: 'finale/x4m9t-1.png',
        caption: "11:00 PM. The doctor's visit.",
        say: "Eleven o'clock. Pendelton leaves, his lordship's brandy still waiting on the desk. Doctor Vane comes in for his lordship's check-up. For the next quarter of an hour, they are alone.",
      },
      {
        image: 'finale/x4m9t-2.png',
        caption: 'A sedative, he called it.',
        say: 'Blackwood knows about the opium, and means to ruin him for it. So the doctor prepares a sedative. It goes into the brandy. It is cyanide.',
      },
      {
        image: 'finale/x4m9t-3.png',
        caption: '11:15 PM. Out past the guard.',
        say: 'At a quarter past, he walks out past the guard, with a nod for the maid, calm as a Sunday.',
      },
      {
        image: 'finale/x4m9t-4.png',
        caption: '11:20 PM. Still breathing.',
        say: 'At twenty past, the maid finds his lordship slumped and breathing hard. One glass on the desk, half empty. No water. No sedative.',
      },
      {
        image: 'finale/x4m9t-5.png',
        caption: 'Only one man was alone with him.',
        say: 'By half past eleven, Lord Blackwood is dead. And the only man who was alone with him at the right time is Doctor Silas Vane.',
      },
    ],
  },
  globalTimeline: [
    { time: "10:00 PM", description: "Guests board the Silver Arrow. Drinks served in the Dining Car.", witnesses: ["all"] },
    { time: "10:30 PM", description: "Lady Eleanor argues with Blackwood in his carriage about money. She leaves shortly after the quarrel.", witnesses: ["s_001", "s_004"] },
    { time: "10:45 PM", description: "Arthur Pendelton enters Blackwood's carriage with documents. A heated discussion about finances ensues.", witnesses: ["s_002", "s_004"] },
    { time: "11:00 PM", description: "Arthur leaves. Dr. Vane enters for Blackwood's checkup.", witnesses: ["s_002", "s_003", "s_004"] },
    { time: "11:05 PM", description: "Arthur and Mary slip into a linen closet down the corridor, unseen by most. They remain together there until Mary leaves for her duties.", witnesses: [] },
    { time: "11:10 PM", description: "During the examination, Dr. Vane has Blackwood alone in the carriage. The poison is introduced under the guise of treatment.", witnesses: [] },
    { time: "11:15 PM", description: "Dr. Vane leaves. He nods to Mary the Maid in the corridor. The corridor guard, posted outside, sees Vane exit and notes the door closing.", witnesses: ["s_003", "s_004"] },
    { time: "11:20 PM", description: "Mary leaves the linen closet and enters the carriage to turn down the bed (and steal the watch). Blackwood is slumped at his desk, breathing heavily, but alive.", witnesses: ["s_004"] },
    { time: "11:25 PM", description: "Captain Sterling bangs on the door, gets no answer, assumes Blackwood is ignoring him, and leaves. The corridor guard later confirms Sterling never enters the carriage.", witnesses: ["s_005"] },
    { time: "11:30 PM", description: "Blackwood succumbs to the poison administered by Dr. Vane earlier.", witnesses: [] },
    { time: "11:35 PM", description: "The station surgeon later estimates, based on cyanide’s effects, that Blackwood ingested the poison between approximately 11:05 PM and 11:15 PM.", witnesses: [] },
    { time: "11:45 PM", description: "The Guard finds the body.", witnesses: ["all"] }
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Lady Eleanor Blackwood',
      role: 'The Estranged Wife',
      description: 'Elegant, cold, wearing mourning black already. Sharp features, pale skin.',
      personality: 'Haughty, defensive, intelligent; grows visibly tense and evasive when the topic of money, debts, or creditors is raised.',
      timeline: 'Claims she was in the dining car from 10:30 PM onwards, drinking tea and trying to calm her nerves.',
      motive: 'Blackwood cut her out of his will yesterday.',
      secret: 'She is heavily in debt to gambling dens.',
      truthPayload: 'I lied about the tea. I was on the platform meeting a loan shark. I have... considerable gambling debts. I stayed out there, arguing for more time, until the shouting started about Alistair\'s body. The conductor and the guard both saw me—ask them! But I didn\'t kill him!',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case1/LadyEleanorBlackwood.jpeg',
      postGameReveal: 'Lady Eleanor is innocent. She lied about the tea; she was meeting a loan shark on the platform to beg for time on her gambling debts, and did not return to the carriage before the body was found.',
      secretKeywords: ['gambling', 'debt', 'money', 'loan', 'wager', 'cards'],
      relationships: [
        { targetId: 's_002', type: 'Contempt', description: 'Thinks Arthur is a spineless worm.' },
        { targetId: 's_003', type: 'Client', description: 'Dr. Vane prescribes her "nerve tonics".' }
      ]
    },
    {
      id: 's_002',
      name: 'Arthur Pendelton',
      role: 'The Business Partner',
      description: 'Nervous, sweating, wearing a slightly ill-fitting suit. Round glasses.',
      personality: 'Anxious, stuttering, eager to please.',
      timeline: 'Says he was checking the cargo hold manifest until midnight.',
      motive: 'Blackwood was about to expose Pendelton\'s embezzlement.',
      secret: 'He is having an affair with the maid, Mary.',
      truthPayload: 'I wasn\'t in the cargo hold. I was... with Mary. In the linen closet down the corridor, from just after eleven until the commotion started. We are in love! I embezzled to run away with her. When I left Blackwood at eleven, his brandy was untouched—he said he\'d enjoy it after the doctor was done poking at him. And if you found a cufflink under his desk, it\'s probably mine. He grabbed my arm when we argued, and I didn\'t notice I\'d lost it.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case1/ArthurPendelton.jpeg',
      postGameReveal: 'Arthur is innocent. He wasn\'t in the cargo hold; he was with Mary in the linen closet during the crucial window and embezzled money to run away with her. The stray cufflink under the desk is his, dropped during an earlier argument with Blackwood.',
      secretKeywords: ['affair', 'maid', 'linen', 'mary', 'cheating', 'lover'],
      relationships: [
        { targetId: 's_004', type: 'Secret Lover', description: 'He loves Mary deeply but is afraid of society finding out.' },
        { targetId: 's_001', type: 'Fear', description: 'Terrified of Lady Eleanor.' }
      ]
    },
    {
      id: 's_003',
      name: 'Dr. Silas Vane',
      role: 'The Personal Physician',
      description: 'Tall, gaunt, carrying a leather medical bag. Greying hair, calm demeanor.',
      personality: 'Clinical, arrogant, precise; his hands tremble faintly, and he bristles if questioned about drugs or opium dens.',
      timeline: 'Claims he examined Blackwood at 11:00 PM, administered a mild sedative dissolved in water, warned him not to touch alcohol afterwards, and left immediately.',
      motive: 'Blackwood threatened to revoke his medical license over a botched surgery.',
      secret: 'He is an opium addict.',
      truthPayload: 'Fine. I have a... dependency. Opium. It steadies the hands. Blackwood found out and threatened to expose me, to have my license stripped if I did not remain... useful to him. He said tonight was my last chance to prove my loyalty.',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case1/Dr.SilasVane.jpeg',
      postGameReveal: 'Dr. Vane is the killer. He spiked the brandy with cyanide during the 11:00 PM checkup, masking it as a sedative. His opium addiction and Blackwood’s threats pushed him to murder during the only window when they were alone.',
      secretKeywords: ['opium', 'drug', 'addict', 'habit', 'morphine', 'sedative'],
      relationships: [
        { targetId: 's_001', type: 'Enabler', description: 'Supplies Eleanor with drugs to keep her quiet.' },
        { targetId: 's_005', type: 'Rival', description: 'Dislikes Sterling\'s loud nature.' }      ]
    },
    {
      id: 's_004',
      name: 'Mary O\'Connell',
      role: 'The Maid',
      description: 'Young, Irish, wearing a standard maid uniform. Frightened eyes.',
      personality: 'Timid, quiet, observational.',
      timeline: 'Says she was preparing the bed in the sleeper cabin next door.',
      motive: 'Blackwood fired her brother without cause.',
      secret: 'She stole a silver pocket watch from the desk.',
      truthPayload: 'I went into the carriage at 11:20 PM to turn down the bed. Before that, I was with Mr. Pendelton in the linen closet from just after eleven—we were talking about running away. I... I took his silver watch from the desk. He was slumped at the desk, breathing heavily, like he\'d had too much to drink, but he was alive. There was only the one glass of brandy on the desk, half empty—no water glass that I saw. I must have left those muddy marks by the window; my shoes were still wet from the platform.',
      isKiller: false,
      portraitUrl: "https://sjccyw.github.io/Mystery-Game/Case1/MaryO'Connell.jpeg",
      postGameReveal: 'Mary is innocent. She entered at 11:20 PM to steal the watch and turn down the bed. Blackwood was alive but groggy. Her muddy shoes explain the footprints by the window, and she shares a secret alibi with Arthur.',
      secretKeywords: ['watch', 'steal', 'pocket', 'theft', 'silver', 'took'],
      relationships: [
        { targetId: 's_002', type: 'Secret Lover', description: 'She loves Arthur and wants to run away with him.' },
        { targetId: 's_001', type: 'Employer', description: 'Scared of Lady Eleanor.' }
      ]
    },
    {
      id: 's_005',
      name: 'Captain James Sterling',
      role: 'The Rival Tycoon',
      description: 'Boisterous, large mustache, expensive tweed suit. Smells of cigars.',
      personality: 'Aggressive, loud, confident.',
      timeline: 'Was arguing with the conductor on the platform about departure times.',
      motive: 'Blackwood\'s new line would bankrupt Sterling\'s shipping company.',
      secret: 'He was trying to bribe Blackwood and failed.',
      truthPayload: 'I went to his carriage at 11:25 PM. I wanted to offer him a bribe to delay the rail line. I knocked, but he didn\'t answer. I thought he was ignoring me and stormed off. The blasted guard was right there—he can tell you I never set foot inside.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case1/CaptainJamesSterling.jpeg',
      postGameReveal: 'Captain Sterling is innocent. He went to the carriage at 11:25 PM to offer a final bribe. When Blackwood didn\'t answer, he left in a huff. The corridor guard confirms that Sterling never entered the carriage.',
      secretKeywords: ['bribe', 'offer', 'money', 'carriage', 'deal', 'pay'],
      relationships: [
        { targetId: 's_002', type: 'Disdain', description: 'Thinks Arthur is weak.' },
        { targetId: 's_003', type: 'Suspicion', description: 'Doesn\'t trust the doctor.' }
      ]
    }
  ]
};

/*
GROUND TRUTH - CASE 001: The Midnight Whistle (updated for airtight logic)

TIMELINE:
10:00 PM - Boarding completes.
10:30 PM - Lady Eleanor (s_001) argues with Blackwood. She leaves.
          - REALITY: She goes to the platform to meet a loan shark (Secret) and remains outside until after the body is found.
          - ALIBI: Claims she was drinking tea in the dining car.
10:45 PM - Arthur Pendelton (s_002) enters for business.
          - ACTION: They argue; Arthur drops a cufflink under the desk.
11:00 PM - Arthur leaves. Dr. Vane (s_003) enters for medical check.
          - OBSERVATION: When Arthur leaves, the brandy is untouched. Blackwood says he will drink it after the doctor is done.
11:05–11:15 PM - MURDER WINDOW: Vane has Blackwood alone. He spikes the brandy with cyanide, describing it as a sedative.
11:05–11:20 PM - Arthur and Mary (s_004) meet secretly in the linen closet down the corridor, giving each other an alibi.
11:15 PM - Vane leaves; the corridor guard sees him exit.
11:20 PM - Mary enters to turn down bed.
          - ACTION: She steals the pocket watch (Secret).
          - OBSERVATION: Blackwood is slumped, breathing heavily (already suffering cyanide effects). Only a half-empty glass of brandy is on the desk; she sees no water glass. Her wet shoes leave muddy prints near the window.
11:25 PM - Capt. Sterling (s_005) knocks on the door.
          - REALITY: Wants to offer bribe (Secret).
          - OBSERVATION: No answer. Assumes Blackwood is snubbing him. Leaves. The guard confirms he never enters the carriage.
11:30 PM - Blackwood dies from the poison administered by Dr. Vane earlier.
          - MEDICAL: Station surgeon later states cyanide taken orally kills in about 10–20 minutes, placing ingestion between roughly 11:05–11:15 PM.
11:45 PM - Body found by Guard.

LOGIC CHECK:
- Medical evidence fixes the poisoning window at roughly 11:05–11:15 PM.
- Only Vane is alone with Blackwood in that window, and he has a plausible reason to administer a “sedative”.
- When Arthur leaves at 11:00, the brandy is untouched; by 11:20, Mary sees it half-empty and notes no other drinking vessel, contradicting Vane’s claim of a sedative in water.
- Eleanor is on the platform (guard and staff can confirm), and cannot poison him within the medical window.
- Arthur and Mary have a shared alibi in the linen closet from just after 11:00 until Mary’s brief visit at 11:20, during which Blackwood is already symptomatic but alive.
- Sterling never enters the carriage; the guard sees him only at the door.

Conclusion: given the medical timing, physical clues, guard’s testimony, and revealed secrets, Dr. Vane is the only suspect who can fit all constraints without contradiction.
*/
