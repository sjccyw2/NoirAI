
import { Scenario } from '../types';

export const CASE_005: Scenario = {
  id: 'case_005',
  title: 'The Vineyard Vendetta',
  era: 'Tuscany, 2024',
  difficulty: 'Medium',
  introText: `Tuscany, Italy, 2024. The sun sets over the rolling hills of the Rossi Estate, painting the vineyards in blood orange. The Rossi family has produced the finest Chianti for five generations, but beneath the rustic charm lies a rotting core of betrayal, debt, and simmering hatred. You are a private investigator hired by the family lawyer, but you arrive too late to prevent a tragedy.

Giovanni Rossi, the tyrannical patriarch of the family, has been found dead in the family's ancient wine cellar. A single gunshot wound to the chest ended his reign. The cellar is cool and smells of oak and fermentation, but tonight, it also smells of gunpowder. Giovanni was a man who ruled his family with an iron fist, pitting his children against each other and refusing to modernize.

The villa is isolated, the gates locked. The killer is one of the family members or staff currently sipping espresso in the library, feigning shock. Was it the prodigal son? The neglected wife? Or the brother who was cheated out of his inheritance decades ago? The vintage is ruined, but justice must be served.`,
  commonKnowledge: "Giovanni Rossi, the patriarch of the Rossi family, was found dead in the estate's wine cellar shortly before a planned family dinner. A single gunshot was heard echoing from the lower levels of the villa.",
  summary: "Tuscany, 2024. A patriarch shot in his ancient wine cellar. Uncork a vintage blend of family betrayal, debt, and simmering hatred.",
  tags: ["#Italy", "#Vineyard", "#WealthyFamily"],
  crimeScene: {
    victimName: 'Giovanni Rossi',
    causeOfDeath: 'Gunshot wound to chest (9mm)',
    location: 'Wine Cellar',
    timeOfDeath: '7:00 PM',
    clues: [
      'A shattered bottle of 1945 Barolo near the body.',
      'A single 9mm casing rolled under a barrel.',
      'Muddy boot prints (large, right heel heavily worn) leading from the garden entrance into the cellar.',
      'A revised will sitting on the tasting table, unsigned.',
      'A leather-bound ledger with a printed email complaining about a recently sold Rossi bottle being "obviously counterfeit".',
      'A crumpled betting slip from a Siena bookmaker.',
      'A row of wine barrels near the back of the cellar smell faintly of vinegar.'
    ],
    backgroundStory: 'Giovanni had gathered the family to announce a "major change" to the business and his will. Dinner was to be served at 7:30 PM.'
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case5/Crimescene.png',
  killerId: 's_005',
  // The cold open. It shows the discovery, never the murder, and nothing in it
  // points towards or away from any suspect.
  opening: [
    {
      image: 'open/01-estate.png',
      caption: 'Tuscany, 2024. The Rossi Estate.',
      say: 'Tuscany, twenty twenty-four. The sun sets over the Rossi Estate and paints the vineyards blood orange. Five generations of the finest Chianti.',
    },
    {
      image: 'open/02-giovanni.png',
      caption: 'Giovanni Rossi, the patriarch.',
      say: 'Giovanni Rossi rules his family with an iron fist. Tonight he has gathered them all. Dinner is at half past seven, and he has a major change to announce: to the business, and to his will.',
    },
    {
      image: 'open/03-gates.png',
      caption: 'An isolated villa. Locked gates.',
      say: 'The villa stands alone in the hills, and its gates are locked.',
    },
    {
      image: 'lineup',
      caption: 'Five people inside the gates.',
      say: 'Inside them are five people. The daughter. The son. The wife. The winemaker. And the uncle.',
    },
    {
      image: 'open/05-found.png',
      caption: '7:00 PM. A shot in the wine cellar.',
      say: "At seven o'clock, a single gunshot echoes from below. Giovanni Rossi lies dead in his ancient wine cellar, shot once in the chest. The air smells of oak, and of gunpowder.",
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'Nobody came in. Nobody left. One of them did it. The vintage is ruined, detective. But justice can still be served.',
    },
  ],
  // The scene walk. Each hotspot is one exhibit; its line carries that exhibit's
  // facts and nothing more. Yaw and pitch are set from the finished panorama.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: -5, pitch: -22 },
    greeting: "Here we are, boss. The Rossi wine cellar, just as they found it. Look around, and tap anything that catches your eye, or just ask me.",
    hotspots: [
      {
        clue: 0,
        yaw: -54,
        pitch: -44,
        label: 'Broken bottle',
        line: 'A wine bottle, boss, shattered on the floor right by the body. And not just any bottle. Barolo, nineteen forty-five.',
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: 62,
        pitch: -19,
        label: 'Shell casing',
        line: "Under this barrel, boss: a spent casing. Nine millimetre. Just the one, and it's rolled right underneath.",
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: 96,
        pitch: -30,
        label: 'Muddy boot prints',
        line: 'Muddy boot prints, boss. Big ones. They lead from the garden entrance into the cellar. And look at the right heel: heavily worn.',
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: -103,
        pitch: -10,
        label: 'Paper under the lamp',
        line: "On the tasting table, boss: a will. A revised one. And nobody's signed it.",
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: -122,
        pitch: -19,
        label: 'Leather ledger',
        line: "A leather-bound ledger, boss, and with it a printed email. Somebody complaining that a Rossi bottle, sold not long ago, is 'obviously counterfeit'. Their words.",
        photo: 'scene/clue-5.png',
      },
      {
        clue: 5,
        yaw: -148,
        pitch: -26,
        label: 'Crumpled slip',
        line: 'A crumpled betting slip, boss. From a bookmaker in Siena.',
        photo: 'scene/clue-6.png',
      },
      {
        clue: 6,
        yaw: -80,
        pitch: 3,
        label: 'Barrels at the back',
        line: "This row of barrels, boss, near the back of the cellar. Have a sniff. It's faint, but it's there: vinegar.",
        photo: 'scene/clue-7.png',
      },
    ],
    extras: [
      { name: 'The body', detail: 'Giovanni Rossi, on his back on the cellar floor. A single gunshot wound to the chest, nine millimetre. Time of death, seven in the evening.' },
      { name: 'The garden door', detail: 'The garden entrance to the cellar. The muddy boot prints come in this way. Nothing else about it that helps yet.' },
      { name: 'The stairs', detail: 'Stone steps up into the villa. Nothing on them that helps yet.' },
      { name: 'The tasting table and its lamp', detail: 'An old wooden tasting table with a brass lamp. The will, the ledger and the betting slip are all that is on it.' },
      { name: 'The other barrels', detail: "Oak barrels of the estate's wine, row on row. Apart from the row near the back, nothing odd about them." },
      { name: 'The walls, the lamps and the floor', detail: 'Old stone, iron lamps, worn flagstones. Cool down here, and it smells of oak and gunpowder. Nothing else out of place.' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_005-d7r10.mp3', cues: [0,12.87,29.02,36.65,41.97] },
    panels: [
      {
        image: 'finale/d7r10-1.png',
        caption: 'Thirty years of humiliation.',
        say: "Thirty years ago, Giovanni Rossi took his brother's share of the inheritance. For thirty years, Dante lived with the humiliation. And with an old army pistol, nine millimetre, unregistered, locked in his wardrobe.",
      },
      {
        image: 'finale/d7r10-2.png',
        caption: 'Just before seven. Boots on the path.',
        say: 'Just before seven. Marco is in his room, pleading with his bookie. Isabella and Luca are shut in the pantry. Sofia is in the garden, glued to her phone. She barely looks up as a pair of big muddy boots walks past, toward the cellar.',
      },
      {
        image: 'finale/d7r10-3.png',
        caption: '7:00 PM. The garden door.',
        say: "Seven o'clock. Dante comes in through the garden entrance, tracking mud across the stone. His brother is alone among the barrels.",
      },
      {
        image: 'finale/d7r10-4.png',
        caption: 'One shot.',
        say: 'After thirty years, he finally snaps. One shot, to the chest.',
      },
      {
        image: 'finale/d7r10-5.png',
        caption: 'The worn right heel was his.',
        say: 'By ten past seven he is back on the terrace, finishing his cigar. But the mud remembers. Large boots, the right heel worn down. Only Dante Rossi wears boots like that.',
      },
    ],
  },
  globalTimeline: [
    { time: "6:30 PM", description: "Isabella and Luca slip into the pantry together and stay there, unseen, until just after 7:00 PM (Affair alibi).", witnesses: ["s_003", "s_004"] },
    { time: "6:45 PM", description: "Marco argues with Giovanni about selling the land, then storms to his room and stays on the phone with his bookie from 6:45 to 7:05 PM.", witnesses: ["s_002", "s_001"] },
    { time: "6:50 PM", description: "Sofia goes to the garden to take selfies and upload fake wine listings; she stays there, glued to her phone, until about 7:05 PM.", witnesses: ["s_001"] },
    { time: "7:00 PM", description: "Dante enters the cellar from the garden with muddy boots, shoots Giovanni.", witnesses: ["s_005"] },
    { time: "7:10 PM", description: "Dante returns to the terrace to smoke a cigar.", witnesses: ["s_005"] },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Sofia Rossi',
      role: 'The Daughter',
      description: 'Fashionable, phone in hand, expensive jewelry, wearing delicate sandals.',
      personality: 'Spoiled, shallow, obsessed with image; wants to "monetizing her followers".',
      timeline: 'Claims she was in the garden taking photos for her followers.',
      motive: 'Giovanni threated to cut off her allowance.',
      secret: 'She is selling fake vintage wine to collectors.',
      truthPayload: 'I was checking my sales on the dark web! I sell fake vintage bottles. Counterfeits. I was in the garden from 6:50 to 7:05, taking selfies and uploading the listings. My phone\'s geotagged photos and upload timestamps will prove it. I barely looked up, but I did see a pair of big muddy boots walk past toward the cellar – only Uncle Dante wears boots like that.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case5/SofiaRossi.png',
      postGameReveal: 'Sofia is innocent. She was indeed in the garden, too busy with her phone to kill anyone.',
      secretKeywords: ['fake', 'wine', 'counterfeit', 'sell', 'fraud', 'bottles'],
      relationships: [{targetId: 's_002', type: 'Sibling', description: 'Feel Marco is a useless drain on the family and mocks him for his constant "loser bets".'}]
    },
    {
      id: 's_002',
      name: 'Marco Rossi',
      role: 'The Son',
      description: 'Rugged, unshaven, smells of stables.',
      personality: 'Emotional, volatile, desperate; flinching whenever money, debts, or "odds" are mentioned.',
      timeline: 'Claims he was in his room cooling off after the argument, shouting about "losing everything on a stupid bet".',
      motive: 'He wants to sell the vineyard to pay his debts.',
      secret: 'He has massive gambling debts to the local mafia.',
      truthPayload: 'I owe money to bad people. A lot of money. I was in my room from 6:45 to 7:05 on the phone with my bookie, begging for another week. You can check the call log if you don\'t believe me – I never left that room during the time Papa was shot.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case5/MarcoRossi.png',
      postGameReveal: 'Marco is innocent. He was in his room begging his bookie for more time.',
      secretKeywords: ['gambling', 'debt', 'mafia', 'money', 'bet', 'owe'],
      relationships: [{targetId: 's_005', type: 'Uncle', description: 'Looks up to Dante more than his own father; Dante used to show him war souvenirs in his room, including the old pistol Marco knows is kept in the wardrobe.'}]
    },
    {
      id: 's_003',
      name: 'Isabella Rossi',
      role: 'The Wife',
      description: 'Glamorous, aging gracefully, cold eyes that soften whenever Luca is nearby.',
      personality: 'Manipulative, composed, secretive; with a habit of instinctively stepping closer to Luca when she feels threatened.',
      timeline: 'Claims she was supervising dinner prep in the kitchen.',
      motive: 'She wanted control of the estate.',
      secret: 'She is having an affair with the winemaker, Luca.',
      truthPayload: 'I was with Luca. In the pantry. We have been lovers for years. Giovanni didn\'t satisfy me. We were together from 6:20 until the staff started banging on the door around 7:10 because dinner was late.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case5/IsabellaRossi.png',
      postGameReveal: 'Isabella is innocent. She was with Luca in the pantry, but not killing anyone.',
      secretKeywords: ['affair', 'luca', 'lover', 'sleeping', 'cheating'],
      relationships: [{targetId: 's_004', type: 'Lover', description: 'Secretly in love with Luca for years.'}]
    },
    {
      id: 's_004',
      name: 'Luca Moretti',
      role: 'The Winemaker',
      description: 'Wearing a stained apron, rough hands, smelling faintly of vinegar. Intense stare.',
      personality: 'Proud, passionate, protective; bristling defensively when anyone questions the quality of this year\'s vintage.',
      timeline: 'Claims he was in the barn checking the barrels.',
      motive: 'Giovanni was going to fire him and ruin his reputation.',
      secret: 'He has been sabotaging the latest batch to lower the estate value.',
      truthPayload: 'I put vinegar in the barrels! I sabotaged the batch this afternoon around five. I wanted the estate value to drop so Isabella could afford to buy it out. From 6:20 until after 7:00 I was in the pantry with Isabella – the staff kept knocking around 7:10 because we were still in there.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case5/LucaMoretti.png',
      postGameReveal: 'Luca is innocent. He was sabotaging the wine vats, a petty crime but not murder.',
      secretKeywords: ['sabotage', 'wine', 'ruin', 'batch', 'spoil'],
      relationships: [{targetId: 's_003', type: 'Lover', description: 'Would do anything for Isabella.'}]
    },
    {
      id: 's_005',
      name: 'Dante Rossi',
      role: 'The Uncle',
      description: 'Old suit, silver hair, heavy old riding boots with a worn right heel, smoking a cigar, with a faded army lapel pin on his jacket.',
      personality: 'Bitter, quiet, observant; occasionally dropping dark war stories about "settling scores with a pistol".',
      timeline: 'Claims he was smoking on the terrace.',
      motive: 'Giovanni stole his share of the inheritance 30 years ago.',
      secret: 'He owns an unregistered 9mm pistol that some family members know about.',
      truthPayload: 'I have a gun, yes. An old 9mm from the war. I kept it locked in my wardrobe, loaded with six bullets. Marco has seen it before, and he knows where I keep it – he always begged to see my war souvenirs. A few days ago it was still there. Now it\'s gone.',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case5/DanteRossi.png',
      postGameReveal: 'Dante is the killer. He finally snapped after 30 years of humiliation. He shot Giovanni and returned to the terrace to finish his cigar.',
      secretKeywords: ['gun', 'pistol', 'weapon', 'shoot', 'firearm'],
      relationships: [{targetId: 's_002', type: 'Nephew', description: 'Uses Marco to get information on Giovanni.'}]
    }
  ]
};

/*
GROUND TRUTH - CASE 005: The Vineyard Vendetta

TIMELINE:
6:30 PM - Isabella (s_003) and Luca (s_004) have already slipped into the pantry together (since ~6:20) and remain there until just after 7:00 PM.
         - SECRET: Affair. Luca also admits to sabotaging wine (vinegar) earlier in the afternoon (~5 PM), not during the murder window.
6:45 PM - Marco (s_002) argues with Giovanni.
         - ACTION: Marco storms to his room and stays on the phone with his bookie from 6:45 to 7:05 PM (phone logs can confirm).
         - SECRET: Massive gambling debts; he is desperate for money but not violent yet.
6:50 PM - Sofia (s_001) is in the garden from 6:45 to 7:05 PM.
         - SECRET: Uploading fake wine listings and taking selfies; phone geotags and upload timestamps confirm her location. She notices large muddy boots heading toward the cellar that she later recognizes as Dante's.
7:00 PM - Dante (s_005) enters the wine cellar from the garden entrance.
         - EVIDENCE: Muddy boot prints (large, right heel heavily worn) match Dante's old riding boots. Sofia is in the garden, mostly distracted by her phone, but glimpses the same boots passing toward the cellar.
         - WEAPON: 9mm pistol (Dante's unregistered war pistol, kept in his wardrobe and now missing). Marco knows exactly where it is kept and once handled it, making him a plausible alternative user of the gun until his alibi and secret clear him.).
         - MURDER: Shoots Giovanni.
7:10 PM - Dante exits to the terrace to smoke, composing himself.

LOGIC CHECK:
- The muddy prints lead from the garden and are uniquely consistent with Dante's large, worn-heel riding boots. Sofia is in the garden but in sandals and only sees those boots pass toward the cellar.
- The 9mm casing matches Dante's unregistered war pistol, which he kept locked and which is now missing; no one else knew about it.
- Isabella and Luca are each other's alibi from ~6:20 to just after 7:00 PM (staff knocking around 7:10 confirms they stayed in the pantry).
- Marco is on the phone in his room from 6:45 to 7:05 PM (call logs can prove this).
- Dante has the oldest grudge (30 years), no alibi at 7:00 PM, the only matching boots, and the specific weapon type.
*/
