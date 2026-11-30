
import { Scenario } from '../../types';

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
