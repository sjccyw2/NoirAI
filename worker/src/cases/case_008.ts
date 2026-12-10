
import { Scenario } from '../types';

export const CASE_008: Scenario = {
  id: 'case_008',
  title: 'The Dead Man\'s Hand',
  era: 'Wild West, 1870',
  difficulty: 'Easy',
  introText: `Deadwood, Dakota Territory, 1870. The Gem Saloon is a place where fortunes are won on the turn of a card and lost at the barrel of a gun. The piano plays a jaunty tune to cover the sound of breaking glass and angry shouts. You are a U.S. Marshal passing through, but your rest is cut short by a gunshot from upstairs.

Sheriff "Iron" Bill Cody has been found dead in the poker room above the saloon. He is slumped over a table, a bullet in his back. On the table lies a winning hand—a Royal Flush. But Iron Bill was known for two things: his terrible luck at cards and his lightning-fast draw. He never sat with his back to the door, and tonight is no different. His chair faces the door; his back is to the window.

The room has only one door, and it was guarded. The window opens to a sheer drop. The only people in the room were the players. The air smells of gunpowder, cheap whiskey, and fear. The town is on edge; a lynch mob is forming outside. You need to find the killer before they hang the wrong man.`,
  commonKnowledge: "Sheriff 'Iron' Bill Cody was found dead in the poker room above the Gem Saloon. He had been shot in the back while seated at a poker table. A single gunshot was heard throughout the saloon, and the town is now in a state of high tension.",
  summary: "Deadwood, 1870. A sheriff shot in the back holding a Royal Flush. Deal with outlaws and card sharps in a high-stakes Wild West saloon.",
  tags: ["#WildWest", "#Saloon", "#Poker"],
  crimeScene: {
    victimName: 'Sheriff Bill Cody',
    causeOfDeath: 'Gunshot wound to the back (Derringer)',
    location: 'Private Poker Room, The Gem Saloon',
    timeOfDeath: '10:00 PM',
    clues: [
      'A Derringer pistol hidden inside a beaded lady\'s reticule; the clasp is bent, as if it was forced open in a hurry.',
      'Five aces found in the deck (Cheating).',
      'The Sheriff is seated facing the door; a chair pushed back behind him suggests someone was standing at his back. The entry wound on his vest is ringed with powder burns, indicating a close-range shot from directly behind.',
      'Ace of spades is slightly bent and smudged at the corner.',
      'A crumpled court ruling from a land dispute: The "signature" is just a shaky letter "J".'
    ],
    backgroundStory: 'The Sheriff was playing a high-stakes game to win back the deed to his family ranch, land rumored to sit on a rich gold vein.'
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case8/Crimescene.png',
  killerId: 's_003',
  // The cold open. It shows the discovery, never the murder, and nothing in it
  // points towards or away from any suspect.
  opening: [
    {
      image: 'open/01-deadwood.png',
      caption: 'Deadwood, Dakota Territory, 1870.',
      say: 'Deadwood, Dakota Territory, eighteen seventy. At the Gem Saloon, fortunes are won on the turn of a card, and lost at the barrel of a gun.',
    },
    {
      image: 'open/02-sheriff.png',
      caption: 'Sheriff "Iron" Bill Cody.',
      say: 'Upstairs, Sheriff Iron Bill Cody sits down to a high-stakes game. He is known for two things: terrible luck at cards, and a lightning-fast draw.',
    },
    {
      image: 'open/03-chair.png',
      caption: 'One door, guarded. One window, a sheer drop.',
      say: 'He never sits with his back to the door. Tonight his chair faces it. There is one door, and it is guarded. Behind him, the window opens onto a sheer drop.',
    },
    {
      image: 'lineup',
      caption: 'Five in the room with him.',
      say: 'Five people are in the room with him. The gambler. The saloon girl. The lawman. The rancher. And the outlaw.',
    },
    {
      image: 'open/05-found.png',
      caption: '10:00 PM. A single shot.',
      say: "At ten o'clock, one gunshot. The Sheriff is slumped over the table, a bullet in his back. Under his hand, a royal flush.",
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'Outside, a lynch mob is forming. One of them did it. Find out who, detective, before the town hangs the wrong man.',
    },
  ],
  // The scene walk. Each hotspot is one exhibit; its line carries that exhibit's
  // facts and nothing more. Yaw and pitch are set from the finished panorama.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: -8, pitch: -12 },
    greeting: "Here it is, boss. The poker room, just as it was when the shot was fired. Look around, and tap anything that catches your eye, or just ask me.",
    hotspots: [
      {
        clue: 0,
        yaw: -74,
        pitch: -13,
        label: 'Beaded purse',
        line: "A lady's beaded reticule, boss. And hidden inside it, a Derringer pistol. See the clasp? It's bent, as if somebody forced it open in a hurry.",
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: 38,
        pitch: -50,
        label: 'Deck of cards',
        line: "I've been through the deck, boss. There are five aces in it. Somebody at this table was cheating.",
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: -20,
        pitch: -8,
        label: "The Sheriff's back",
        line: "He's seated facing the door, boss. That chair pushed back behind him says someone was standing at his back. And the hole in his vest is ringed with powder burns: a close shot, from directly behind.",
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: -44,
        pitch: -50,
        label: 'Ace of spades',
        line: 'The ace of spades, boss. Slightly bent, and smudged at the corner.',
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: 86,
        pitch: -38,
        label: 'Crumpled paper',
        line: 'A crumpled paper, boss. A court ruling from a land dispute. And where the signature should be, there is just one shaky letter: a J.',
        photo: 'scene/clue-5.png',
      },
    ],
    extras: [
      { name: 'The body', detail: "Sheriff Bill Cody, slumped over the poker table in his chair. One gunshot, in the back, at about ten o'clock." },
      { name: 'The cards under his hand', detail: "The Sheriff's last hand, face up: a royal flush. The winning hand." },
      { name: 'The door', detail: "The only door into the room, and it was guarded. The Sheriff's chair faces it." },
      { name: 'The window', detail: "Behind the Sheriff's chair, one side of it standing open. It opens onto a sheer drop." },
      { name: 'The poker table, chips and coins', detail: 'A high-stakes game, stopped dead. Nothing else about it that helps yet.' },
      { name: 'The whiskey bottles and glasses', detail: "Cheap whiskey, the players' drinks. Nothing odd about them." },
      { name: 'The lamps, curtains and the other chairs', detail: 'Saloon furnishings, and nothing out of place among them.' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_008-2r3xs.mp3', cues: [0,11.05,18.06,27.89,36.92] },
    panels: [
      {
        image: 'finale/2r3xs-1.png',
        caption: "9:30 PM. Kitty's Derringer is gone.",
        say: "Deputy Clay takes Black Jack's money, and Sheriff Cody is getting curious. By half past nine, Miss Kitty's Derringer is gone from her purse. It is in the deputy's boot.",
      },
      {
        image: 'finale/2r3xs-2.png',
        caption: '9:55 PM. "Guarding" the Sheriff.',
        say: "At five to ten he walks into the poker room and stands directly behind the Sheriff's chair. Guarding him, he says.",
      },
      {
        image: 'finale/2r3xs-3.png',
        caption: '10:00 PM. Every eye on the cards.',
        say: "Ten o'clock. The final card is dealt, and every eye goes to the Sheriff's royal flush. The deputy draws the Derringer and fires once, into his back.",
      },
      {
        image: 'finale/2r3xs-4.png',
        caption: '10:05 PM. Black Jack grabs for the pot.',
        say: "Black Jack lunges for the pot. In the uproar the deputy blends in, and the Derringer goes back into Miss Kitty's purse, to frame her.",
      },
      {
        image: 'finale/2r3xs-5.png',
        caption: 'Only one man stood behind him.',
        say: 'He wanted the badge, the town, and the gold-rich deed in that pot. But the shot came from behind, and only one man stood behind Iron Bill Cody: his own deputy.',
      },
    ],
  },
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "Sheriff Cody sat down to win back his family ranch with his chair facing the door, as he always did. The danger was not at the door. His own deputy, on the outlaw's payroll and afraid of being found out, stood at his back with a Derringer taken from Miss Kitty's purse, fired once while every eye was on a royal flush, and put the gun back to hang her.",
    victim: {
      who: "\"Iron\" Bill Cody, the law in Deadwood, known for two things: terrible luck at cards and a lightning-fast draw. He has made an enemy of nearly everyone at the table: he arrested the gambler, threatened the saloon, ruled against the rancher and killed the outlaw's brother.",
      perspective: "He trusts one rule: never sit with your back to the door. To him the threat comes through the door or from across the table, and a deputy standing behind his chair is order being kept. He has started to wonder where Clay's extra coin comes from, and his answer is to keep the man close.",
      emotions: "Intent on the game and for once ahead in it. The table is tense from the first hand, and when Jed accuses him of cheating a fight nearly breaks out.",
      motivations: "To win back the deed to his family ranch, land rumoured to sit on a rich gold vein.",
      fears: "Losing the ranch for good. He does not fear the man behind him, and the powder burns on his vest show how close that man was allowed to stand.",
      lastHours: "9:00 PM, the game begins. 9:45 PM, Old Man Jed accuses him of cheating and a fight nearly breaks out. 9:55 PM, on his orders, Deputy Clay comes to stand directly behind his chair. 10:00 PM, the final card is dealt, he shows a royal flush, and he is shot once in the back.",
      holds: [
        { over: "s_001", what: "Arrested him for fraud in the last town." },
        { over: "s_002", what: "Threatened to shut down the saloon." },
        { over: "s_003", what: "Was getting curious about where his deputy's extra coin came from, and kept him on his feet behind the chair for this game." },
        { over: "s_004", what: "Ruled against him in a land dispute." },
        { over: "s_005", what: "Killed his brother." },
      ],
    },
    evidence: [
      { meaning: "The murder weapon. It is Kitty's, but it was taken from her purse by 9:30 PM and pushed back in afterwards; the bent clasp is the hurry.", points: ["s_002", "s_003"] },
      { meaning: "Ace's cheating. It explains his nerves and has nothing to do with the shooting.", points: ["s_001"] },
      { meaning: "The whole case. The Sheriff faced the door, so the shot came from behind him at arm's length, and only one man was standing at his back.", points: ["s_003"] },
      { meaning: "The palmed card: handled, bent and smudged by the gambler who was cheating with it.", points: ["s_001"] },
      { meaning: "The ruling the Sheriff gave against Jed, signed by a man who can only make the first letter of his name. It leads to Jed's illiteracy, not to murder.", points: ["s_004"] },
    ],
    solution: {
      how: "Clay took Miss Kitty's Derringer from her purse by 9:30 PM and kept it in his boot. At 9:55 PM he took his place directly behind the Sheriff's chair, and at 10:00 PM, with every eye on the royal flush, he shot him in the back at close range. When Black Jack lunged for the pot he put the gun back in Kitty's purse.",
      why: "He was taking Black Jack's money and Cody was getting curious about it. With the Sheriff dead he would have the badge, the town's protection racket and the gold-rich ranch deed in the pot.",
      proof: [
        "The Sheriff sat facing the door and was shot in the back, with powder burns: the shooter stood directly behind him, close.",
        "Only Deputy Clay was standing behind the chair. The players were seated across from the Sheriff or to the side.",
        "Kitty was by the door with the tray, and Black Jack, sitting opposite, saw the shot come from behind Cody.",
        "The Derringer is Kitty's, but it was gone from her purse at 9:30 PM and its clasp was forced.",
        "Clay says he was by the door. By his own later account he was 'right at his back', and he had the bribes to protect.",
      ],
    },
    continuity: [
      "The Derringer is out of Kitty's purse by 9:30 PM and in Clay's boot, but Clay does not enter the poker room until 9:55 PM and Kitty is 'always clutching' the purse. The file never says when or how he took it.",
    ],
  },
  globalTimeline: [
    { time: "9:00 PM", description: "The game begins. Tension is high.", witnesses: ["all"] },
    { time: "9:30 PM", description: "Miss Kitty serves drinks. Slips a note to the Gambler.", witnesses: ["s_002", "s_001"] },
    { time: "9:45 PM", description: "The Rancher accuses the Sheriff of cheating. A fight nearly breaks out.", witnesses: ["s_001", "s_002", "s_004", "s_005"] },
    { time: "9:55 PM", description: "The Deputy enters and, on the Sheriff’s orders, stands directly behind his chair, saying he's 'guarding' him.", witnesses: ["s_001", "s_002", "s_004", "s_005", "s_003"] },
    { time: "10:00 PM", description: "The final card is dealt. Everyone looks at the Sheriff’s winning hand. A shot rings out from directly behind him.", witnesses: ["s_001", "s_002", "s_004", "s_005", "s_003"] },
    { time: "10:05 PM", description: "The Outlaw tries to grab the pot and run.", witnesses: ["s_001", "s_002", "s_003", "s_004", "s_005"] },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Ace Maverick',
      role: 'The Gambler',
      description: 'Slicked hair, fancy vest, card up his sleeve.',
      personality: 'Charming, slippery, deceitful.',
      timeline: 'Claims he was shuffling the deck.',
      motive: 'The Sheriff arrested him for fraud in the last town.',
      secret: 'He was cheating with the extra ace.',
      truthPayload: 'I was palming an Ace! I cheated. But that\'s it. I didn\'t shoot him, I just wanted the pot.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case8/AceMaverick.png',
      postGameReveal: 'Ace is innocent. He was cheating at cards, but he didn\'t shoot the Sheriff.',
      secretKeywords: ['cheat', 'ace', 'sleeve', 'card', 'deck'],
      study: {
        perspective: "He is a professional and a card game is something to be worked. The Sheriff is an old nuisance who arrested him once already; the plan tonight was the pot, split quietly with Kitty, and nothing more.",
        emotions: "Easy charm over real nerves. A fifth ace in the deck is a small sin on most nights and a hanging matter in a room with a dead sheriff.",
        motivations: "To take the pot and get out of town with his winnings.",
        fears: "Being shown up as a cheat with a lynch mob forming outside, and having a fraud arrest turned into a motive for murder.",
        whyTheyLie: "\"Shuffling the deck\" keeps his hands innocent. The truth is that he was palming an ace.",
        truth: [
          { time: "9:00 PM", what: "At the table when the game begins." },
          { time: "9:30 PM", what: "Miss Kitty, serving drinks, slips him a note about their split of the pot." },
          { time: "During the game", what: "Palms an extra ace to cheat for the pot." },
          { time: "10:00 PM", what: "In his seat when the final card is dealt and the shot comes from behind the Sheriff." },
        ],
        gives: "Explains the five aces in the deck and the bent, smudged ace of spades, and takes the cheating out of the murder. He was seated at the table, not behind the Sheriff.",
        tell: "Slick and slippery; there is a card up his sleeve.",
      },
      playbook: 'The note Kitty slipped him at 9:30 was a signal about their split of the pot. It had nothing to do with the Sheriff.',
      relationships: [
        { targetId: 'victim', type: 'Old nemesis', description: 'The Sheriff who arrested him for fraud in the last town. Lousy luck at cards and the fastest draw around. Ace doesn\'t pretend to miss him.' },
        { targetId: 's_002', type: 'Partner', description: 'Splits winnings with Kitty.' },
        { targetId: 's_003', type: 'Deputy', description: 'Cody\'s deputy. Sweats, keeps a hand on his holster, and has a coin purse that jingles loudly.' },
        { targetId: 's_004', type: 'Mark', description: 'The old rancher whose cows Ace won off him last week; Jed signed the papers. A loud, sore loser.' },
        { targetId: 's_005', type: 'Feared', description: 'The outlaw whose brother the Sheriff killed; everyone knows it. Sat opposite Cody all game and said almost nothing.' }
      ]
    },
    {
      id: 's_002',
      name: 'Miss Kitty',
      role: 'The Saloon Girl',
      description: 'Red feather boa, heavy makeup, sharp eyes, always clutching a small beaded purse.',
      personality: 'Flirty, street-smart, tough.',
      timeline: 'Claims she was by the door, pouring drinks for the players.',
      motive: 'The Sheriff threatened to shut down the saloon.',
      secret: 'She owns the Derringer but claims it was stolen.',
      truthPayload: 'The gun is mine. My Derringer. But it was stolen from my purse! I looked for it at 9:30 and it was gone. At ten I was by the door with the tray when the shot went off behind the Sheriff.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case8/MissKitty.png',
      postGameReveal: 'Kitty is innocent. The Deputy stole her gun earlier to frame her.',
      secretKeywords: ['gun', 'pistol', 'stolen', 'purse', 'derringer', 'shoot', 'shot', 'revolver'],
      study: {
        perspective: "She knows how the Gem really runs and who is paid by whom; she has watched Clay take envelopes of cash from Black Jack in dark corners. She also knows what a lady's pistol found in a lady's purse will look like to a mob.",
        emotions: "Tough and flirtatious on the surface, frightened underneath: of the rope, and of the deputy she knows to be corrupt.",
        motivations: "To keep the saloon open, keep her arrangement with Ace quiet, and not be hanged for a gun that was taken from her.",
        fears: "That owning the Derringer is all anyone will need to hear. And Clay.",
        whyTheyLie: "Her account of where she stood is true. What she keeps back is that the gun is hers, because the stolen-pistol story sounds like exactly what a guilty woman would say.",
        truth: [
          { time: "9:30 PM", what: "Serves drinks and slips a note to Ace about their split of the pot. Looks for the Derringer in her purse and finds it gone." },
          { time: "10:00 PM", what: "By the door with the tray when the shot goes off behind the Sheriff." },
        ],
        gives: "The Derringer was missing from her purse half an hour before the shot, so the weapon was taken in advance. She was by the door, in front of the Sheriff, and she can say Clay has been taking money from Black Jack.",
        tell: "Always clutching the small beaded purse.",
      },
      playbook: 'Kitty has seen Clay take envelopes of cash from Black Jack in dark corners of the saloon. She tells it when asked about Clay\'s money or loyalties, or once she feels safe.\nKitty and Ace run small cheating schemes together, and she quietly takes a share of his winnings. She keeps this to herself unless confronted with the extra ace, her 9:30 note or Ace\'s own admission.\nHer 9:30 note to Ace was a signal about their split of the pot. It had nothing to do with the Sheriff.',
      relationships: [
        { targetId: 'victim', type: 'Sheriff', description: 'The Sheriff who threatened to shut down the saloon. Bad at cards, quick on the draw. She wanted him out of her business.' },
        { targetId: 's_001', type: 'Card player', description: 'Plays her tables most nights, and she keeps an eye on his game. There is more between them that she keeps private: before saying anything further about him, she consults memory.' },
        { targetId: 's_003', type: 'Deputy', description: 'Knows the Deputy is crooked and is afraid of him. There is more she has seen of him that she keeps private: before saying anything further about him, she consults memory.' },
        { targetId: 's_004', type: 'Customer', description: 'Grumpy old rancher at tonight\'s table. Loud and honest; she poured his whiskey.' },
        { targetId: 's_005', type: 'Dangerous customer', description: 'The outlaw whose brother the Sheriff killed. Quiet and scarred; she keeps clear of him.' }
      ]
    },
    {
      id: 's_003',
      name: 'Deputy Clay',
      role: 'The Lawman',
      description: 'Shiny badge, nervous sweat, hand on holster, and a coin purse that jingles loudly.',
      personality: 'Cowardly, ambitious, corrupt.',
      timeline: 'Claims he was standing by the door, guarding the room.',
      motive: 'He wanted to be Sheriff and run the town\'s protection racket.',
      secret: 'He has been taking bribes from the Outlaw gang.',
      truthPayload: 'I take money on the side, alright. Black Jack pays me to keep the heat off his boys. Cody was getting too curious about where my extra coin was coming from, so he made me stay on my feet this game, said I was to "stand behind him and keep order." I was right at his back, close enough to see every card and every chip on that table.',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case8/DeputyClay.png',
      postGameReveal: 'Deputy Clay is the killer. He shot the Sheriff in the back to take his job and control the gold mine deed.',
      secretKeywords: ['bribe', 'money', 'gang', 'protection', 'racket', 'envelope'],
      study: {
        perspective: "The badge is a way to be paid, and Cody is the one man in a position to stop the payments. He does not see himself as a murderer so much as a deputy who took the chance in front of him: a room looking the other way and somebody else's gun.",
        emotions: "Nervous sweat and a hand that stays on his holster. Fear passed off as authority.",
        motivations: "To be Sheriff, run the town's protection racket, and get control of the gold-rich deed in the pot.",
        fears: "Cody following the extra coin back to Black Jack. Being remembered as the man who was standing behind the chair.",
        whyTheyLie: "\"By the door, guarding the room\" moves him from behind the Sheriff to in front of him. A shot in the back cannot come from the door.",
        truth: [
          { time: "By 9:30 PM", what: "Has Miss Kitty's Derringer out of her purse and hidden in his boot." },
          { time: "9:55 PM", what: "Enters the poker room and, on Cody's orders, stands directly behind the Sheriff's chair, saying he is 'guarding' him." },
          { time: "10:00 PM", what: "As the final card is dealt and everyone looks at the Sheriff's hand, draws the Derringer and fires once into his back." },
          { time: "10:05 PM", what: "Uses the chaos of Black Jack lunging for the pot to blend in. The Derringer goes back into Kitty's purse to frame her." },
        ],
        gives: "Admitting the bribes gives the motive: Black Jack pays him, and Cody was getting curious. In the same breath he puts himself 'right at his back'. What catches him is position: a close shot from directly behind a man who faced the door, and only one person standing there, with Kitty and Black Jack both placing the shot behind the Sheriff.",
        tell: "Sweats, keeps a hand on his holster, and carries a coin purse that jingles loudly.",
      },
      playbook: 'Black Jack pays Clay protection money; extra coin turns up whenever Black Jack rides into town. Cody had started asking where Clay\'s coin came from.\nClay took Kitty\'s Derringer from her purse before he came up, kept it in his boot, and slipped it back into her purse while Black Jack lunged for the pot. He never admits this; he may point at whose gun it is.',
      relationships: [
        { targetId: 'victim', type: 'Boss', description: 'Cody, the Sheriff he serves as deputy. Bad luck at cards, lightning draw, never sat with his back to the door. A hard man to work for.' },
        { targetId: 's_001', type: 'Known cheat', description: 'A card sharp. The Sheriff arrested him for fraud in the last town.' },
        { targetId: 's_002', type: 'Saloon girl', description: 'Works the Gem, flirts with everyone, and never lets go of that beaded purse.' },
        { targetId: 's_004', type: 'Local', description: 'Old rancher the Sheriff ruled against in a land dispute. All bluster.' },
        { targetId: 's_005', type: 'Outlaw', description: 'The outlaw whose brother Cody killed. In public, Clay keeps his distance. There is more to their dealings that he keeps private: before saying anything further about him, he consults memory.' }
      ]
    },
    {
      id: 's_004',
      name: 'Old Man Jed',
      role: 'The Rancher',
      description: 'Weather-beaten face, dusty clothes, angry.',
      personality: 'Grumpy, honest, loud; covers up confusion with bluster when asked to read or count.',
      timeline: 'Claims he was staring at his bad hand.',
      motive: 'The Sheriff ruled against him in a land dispute.',
      secret: 'He is illiterate and didn\'t know what cards he held.',
      truthPayload: 'I can\'t read! I don\'t know numbers neither. I was just holding the cards hoping they were good.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case8/OldManJed.png',
      postGameReveal: 'Jed is innocent. He couldn\'t read the cards, let alone plan a murder.',
      secretKeywords: ['read', 'illiterate', 'letters', 'words', 'dumb'],
      study: {
        perspective: "An honest man who believes paper keeps robbing him. A court ruled against him over land, and he lost his cows to Ace after signing papers he could not read; a card table is one more place where other people know what the marks mean.",
        emotions: "Loud anger, and under it the humiliation of not knowing whether his own hand was good.",
        motivations: "To get back something of what he has lost, and to keep anyone from finding out he cannot read or count.",
        fears: "Being exposed as illiterate in front of the men who have already taken his land and his cattle.",
        whyTheyLie: "\"Staring at his bad hand\" claims a judgment he could not make. He did not know what cards he held.",
        truth: [
          { time: "9:00 PM", what: "Sits down to a game he cannot follow, holding his cards and hoping they are good." },
          { time: "9:45 PM", what: "Accuses the Sheriff of cheating. A fight nearly breaks out." },
          { time: "10:00 PM", what: "In his seat when the shot comes from behind the Sheriff." },
        ],
        gives: "Explains the court ruling signed with a single shaky 'J', and shows his quarrel with the Sheriff was bluster. He was seated when the shot was fired.",
        tell: "Covers confusion with bluster whenever he is asked to read or count.",
      },
      relationships: [
        { targetId: 'victim', type: 'Sheriff', description: 'The Sheriff who ruled against him in a land dispute. Jed was sure Cody was cheating tonight and said so to his face.' },
        { targetId: 's_001', type: 'Swindler', description: 'Lost his cows to Ace last week after signing some papers.' },
        { targetId: 's_002', type: 'Saloon girl', description: 'Pours the whiskey at the Gem. Sharp-eyed, quick with a smile.' },
        { targetId: 's_003', type: 'Deputy', description: 'Cody\'s deputy. Nervous and sweaty, always fingering his holster.' },
        { targetId: 's_005', type: 'Outlaw', description: 'The outlaw whose brother Cody killed; everyone knows it. Sat across the table glaring all night.' }
      ]
    },
    {
      id: 's_005',
      name: 'Black Jack',
      role: 'The Outlaw',
      description: 'Black hat, scar, menacing silent type.',
      personality: 'Dangerous, quiet, violent.',
      timeline: 'Claims he was seated opposite the Sheriff, watching the game.',
      motive: 'The Sheriff killed his brother.',
      secret: 'He was actually there to rob the winner, not kill the Sheriff.',
      truthPayload: 'I was going to rob the pot. I don\'t kill for free. I was sitting across from Cody, waiting for the last card. When the shot came, it was from behind him, not from my side.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case8/BlackJack.png',
      postGameReveal: 'Black Jack is innocent. He drew his gun to rob the pot, but the Deputy fired first.',
      secretKeywords: ['rob', 'steal', 'money', 'pot', 'thief'],
      study: {
        perspective: "Violence is his trade and he does not give it away: 'I don't kill for free.' The Sheriff killed his brother, and everyone knows it, but tonight he came for the money on the table.",
        emotions: "Cold and quiet. No sorrow for Cody; what shows is contempt for a shot fired from behind.",
        motivations: "To rob the winner when the last card fell.",
        fears: "That a dead brother is motive enough for a town that wants someone to hang tonight.",
        whyTheyLie: "His seat opposite the Sheriff is the truth. What he leaves out is why he was watching the game so closely: he was waiting to rob the pot.",
        truth: [
          { time: "9:00 PM", what: "Seated opposite the Sheriff, waiting for the last card." },
          { time: "10:00 PM", what: "Facing Cody when the shot comes from behind him, not from Black Jack's side of the table." },
          { time: "10:05 PM", what: "Tries to grab the pot and run." },
        ],
        gives: "From the seat opposite he had the clearest view in the room: the shot came from behind the Sheriff. He is also the source of the money Clay has been taking.",
        tell: "Says very little, and says it menacingly.",
      },
      playbook: 'Black Jack pays Clay to keep the heat off his boys. He admits it only when confronted with it, or after his own secret is out.',
      relationships: [
        { targetId: 'victim', type: 'Enemy', description: 'The Sheriff who killed his brother. No tears for him, and no respect for whoever shot him in the back.' },
        { targetId: 's_001', type: 'Card sharp', description: 'Slick gambler at the table. Too slick by half.' },
        { targetId: 's_002', type: 'Saloon girl', description: 'Pours the drinks. Minds her purse.' },
        { targetId: 's_003', type: 'Lawman', description: 'Cody\'s deputy. Black Jack has no use for lawmen. There is more to their dealings that he keeps private: before saying anything further about him, he consults memory.' },
        { targetId: 's_004', type: 'Rancher', description: 'Loud old rancher. Harmless.' }
      ]
    }
  ]
};

/*
GROUND TRUTH - CASE 008: The Dead Man's Hand

TIMELINE:
9:30 PM - Miss Kitty (s_002) notices her Derringer is gone from her purse.
9:45 PM - Argument breaks out. Sheriff has a Royal Flush.
9:55 PM - Deputy Clay (s_003) enters room and stands directly behind the Sheriff "guarding" him.
         - POSITION: Sheriff faces the door, back to the window (blocked drop) or wall. Clay is the only one behind him.
         - WEAPON: He has the stolen Derringer in his boot.
10:00 PM - As the final cards are revealed, Clay draws and shoots the Sheriff in the back.
         - MOTIVE: He wants to take over the town and the ranch deed in the pot, now known to sit on a rich gold vein.
         - WITNESSES: Everyone sees the shot come from behind the Sheriff, where only Clay stood.
10:05 PM - Black Jack (s_005) lunges for the money, causing chaos that Clay uses to blend in.

LOGIC CHECK:
- Shot in the back. The Sheriff faced the door, so the shooter was behind him.
- Only the Deputy was standing behind the Sheriff. The other players were seated across from him or to the side.
- Kitty was by the door serving drinks.
- Weapon was a Derringer (ladies' gun). Kitty owned it, but Clay stole it to frame her.
- Ace was cheating but non-violent.
- Jed was illiterate and didn't even know he was losing.
*/
