
import { Scenario } from '../types';

export const CASE_010: Scenario = {
  id: 'case_010',
  title: 'The Shogun\'s Shadow',
  era: 'Kyoto, Japan, 1600',
  difficulty: 'Hard',
  introText: `Kyoto, 1600. The cherry blossoms are falling, pink petals drifting on the wind like snow. The era of Warring States is drawing to a close, but peace is a fragile thing, often bought with blood. You are a Ronin, a masterless samurai with a reputation for solving riddles that steel cannot cut. You have been summoned to the estate of Lord Tanaka.

Lord Tanaka, a powerful Daimyo, has been found dead in his private tea house. He is seated in the meditative seiza position, his tea cup overturned. There is no blood, no wound. Just a trickle of black foam from his lips. Poison.

The tea house is on an island in the center of a lake, accessible only by a single wooden bridge guarded by his most loyal samurai. Only four people crossed that bridge today. The tea ceremony is a sacred ritual of harmony, respect, purity, and tranquility. Someone turned it into a ritual of death. In a society where honor is everything, the truth is often the most shameful thing of all.`,
  commonKnowledge: "Lord Tanaka was found dead in his private tea house on a garden island. Access to the island is strictly restricted via a single bridge guarded by his samurai. No physical injuries were found on the body.",
  summary: "Kyoto, 1600. A Daimyo poisoned in a guarded tea house. Meditate on honor and treason in the twilight of the Warring States.",
  tags: ["#FeudalJapan", "#Samurai", "#Ninja"],
  crimeScene: {
    victimName: 'Lord Tanaka',
    causeOfDeath: 'Poison (bitter herbal toxin in the matcha)',
    location: 'Tea House, Garden Island',
    timeOfDeath: 'Sunset',
    clues: [
      'Traces of a fine dark herbal powder on the bamboo whisk and nearby tatami, with a sharply bitter, medicinal smell.',
      'A haiku traced with a fingertip in the spilled matcha on the tatami: "Trust breaks like the cup..."',
      'A broken string from a Shamisen instrument.',
      'A single lacquered hairpin lies near the threshold of the tea house, its tip slightly bent, as if it had been driven into something hard.',
      'An empty compartment beneath the tatami mat, clearly meant to hide a scroll or document, now missing.',
      'A small fragment of parchment bearing the Shogun\'s crest, caught between the planks of the bridge post.',
      'A crumpled tally slip from a gambling den, stained with sake, near the veranda where visitors knelt.',
      'A half-burned letter in Tanaka\'s brazier, written in a threatening tone, demanding that he yield land or be exposed.'
    ],
    backgroundStory: 'Tanaka was planning to betray the Shogun and switch sides. He had hidden a land deed granting part of his land to a rival clan, but the hiding place beneath the tatami is now empty.'
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case10/Crimescene.jpeg',
  killerId: 's_003',
  // The cold open. It shows the discovery, never the poisoning, and nothing in it
  // points towards or away from any suspect.
  opening: [
    {
      image: 'open/01-kyoto.png',
      caption: 'Kyoto, 1600. The blossoms are falling.',
      say: 'Kyoto, sixteen hundred. The cherry blossoms are falling like snow. The age of Warring States is ending, but peace is a fragile thing, often bought with blood.',
    },
    {
      image: 'open/02-tanaka.png',
      caption: 'Lord Tanaka, a powerful daimyo.',
      say: 'Lord Tanaka is a powerful daimyo. He keeps a private tea house, for a ritual of harmony, respect, purity and tranquility.',
    },
    {
      image: 'open/03-bridge.png',
      caption: 'An island. A single bridge.',
      say: 'The tea house stands on an island in a lake. A single wooden bridge leads to it, and his samurai guard that bridge.',
    },
    {
      image: 'lineup',
      caption: "Five in the lord's shadow.",
      say: "Five people stand in the lord's shadow. His bodyguard. A geisha. His tea master. His son. And an emissary from a rival clan.",
    },
    {
      image: 'open/05-found.png',
      caption: 'Sunset. Dead at his own tea table.',
      say: 'By sunset, Lord Tanaka is dead, still on his knees, his tea cup overturned. No blood. No wound. Only a trickle of black foam at his lips.',
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'Poison. Someone turned the ceremony into a ritual of death. One of them did it. Here, honor hides the truth, detective. Cut through it.',
    },
  ],
  // The scene walk. Each hotspot is one exhibit; its line carries that exhibit's
  // facts and nothing more. Yaw and pitch are set from the finished panorama.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: -5, pitch: -12 },
    greeting: 'Here we are, boss. The tea house, just as it was found. Look around, and tap anything that catches your eye, or just ask me.',
    hotspots: [
      {
        clue: 0,
        yaw: 14,
        pitch: -22,
        label: 'Bamboo whisk',
        line: "The bamboo whisk, boss. There are traces of a fine dark powder on it, some herb, and on the tatami nearby. And the smell: sharply bitter, like medicine.",
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: -15,
        pitch: -62,
        label: 'Spilled matcha',
        line: "The spilled matcha, boss. Words have been traced in it with a fingertip, right there on the tatami. A haiku: 'Trust breaks like the cup...' And there it trails off.",
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: -93,
        pitch: -46,
        label: 'Loose string',
        line: "A length of string, boss. It's off a shamisen, the lute they play here. And it's broken.",
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: -146,
        pitch: -27,
        label: 'Hairpin',
        line: 'A lacquered hairpin, boss, just the one, lying near the threshold. And look at the tip: slightly bent, as if it had been driven into something hard.',
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: 146,
        pitch: -41,
        label: 'Lifted tatami mat',
        line: "There's a compartment under this mat, boss. Clearly meant to hide a scroll or a document. And it's empty. Whatever was kept in there is missing.",
        photo: 'scene/clue-5.png',
      },
      {
        clue: 5,
        yaw: -36,
        pitch: 0,
        label: 'Scrap on the bridge post',
        line: "A small fragment of parchment, boss, caught between the planks of the bridge post. And it bears a crest: the Shogun's.",
        photo: 'scene/clue-6.png',
      },
      {
        clue: 6,
        yaw: 57,
        pitch: -23,
        label: 'Crumpled slip',
        line: "A crumpled slip of paper, boss, near the veranda where visitors knelt. It's a tally slip from a gambling den. And it's stained with sake.",
        photo: 'scene/clue-7.png',
      },
      {
        clue: 7,
        yaw: 89,
        pitch: -28,
        label: 'Paper in the brazier',
        line: "A letter in Lord Tanaka's brazier, boss, half burned. What's left is written in a threatening tone. It demands that he yield land, or be exposed.",
        photo: 'scene/clue-8.png',
      },
    ],
    extras: [
      { name: 'The body', detail: 'Lord Tanaka, still on his knees, slumped across his low tea table. No blood and no wound on him, only a trickle of black foam at his lips. Poison: a bitter herbal toxin in the matcha. He died at sunset.' },
      { name: 'The tea bowl', detail: 'His tea bowl, overturned on the tatami, with the matcha spilled out of it.' },
      { name: 'The low table', detail: 'The tea table he fell across. Nothing on it but the whisk.' },
      { name: 'The bridge', detail: 'The only way onto the island: a single wooden bridge, guarded by his samurai. Only four people crossed it today.' },
      { name: 'The veranda and the lake', detail: 'The tea house is open to the veranda on this side, with the lake all round the island. Nothing about them that helps yet.' },
      { name: 'The doorway', detail: 'The way in to the tea house, with the threshold just inside it. Nothing about it that helps yet.' },
      { name: 'The paper screens, the alcove with its cherry twig, the low bench, the mats and the beams', detail: 'Plain and spare, as a tea house should be, and nothing out of place.' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_010-s4sic.mp3', cues: [0,12.42,21.44,33.22,41.35,49.96] },
    panels: [
      {
        image: 'finale/s4sic-1.png',
        caption: 'The fifth hour. The tea master arrives.',
        say: 'The fifth hour. Sato, the tea master, crosses the bridge to prepare the evening ceremony. Long ago, Lord Tanaka disgraced his clan and made servants of them. Sato has waited twenty years.',
      },
      {
        image: 'finale/s4sic-2.png',
        caption: 'Wolfsbane, kept for twenty years.',
        say: 'Only his hands may touch the utensils. He dusts the bamboo whisk with wolfsbane, a bitter poison, and lays everything out in perfect order.',
      },
      {
        image: 'finale/s4sic-3.png',
        caption: 'A quarter past. The son, and a scroll.',
        say: 'A quarter past five. Hiro comes to beg forgiveness. While his father meditates, eyes closed, he lifts the tatami and steals the hidden land deed, to pay his gambling debts.',
      },
      {
        image: 'finale/s4sic-4.png',
        caption: 'Sunset. He whisks the tea himself.',
        say: 'At sunset, alone, Lord Tanaka whisks the tea himself, and drinks. Dying, he traces a last line in the spilled matcha.',
      },
      {
        image: 'finale/s4sic-5.png',
        caption: 'Moonrise. The geisha, too late.',
        say: 'At moonrise, Hana the geisha creeps back to avenge her father, hairpin in hand. Someone has been there before her.',
      },
      {
        image: 'finale/s4sic-6.png',
        caption: 'The tea was bitter, like his life.',
        say: "Only one man prepared that whisk. Sato restored his family's honor with poison. The tea was bitter, he says. Like my life.",
      },
    ],
  },
  globalTimeline: [
    {
      time: "4:00 PM",
      description: "The Geisha performs for Tanaka in the tea house. A Shamisen string breaks; she later returns to the main house to fix it.",
      witnesses: ["s_002"]
    },
    {
      time: "4:30 PM",
      description: "The Bodyguard crosses the bridge to deliver a message, then returns to his post, watching who comes and goes.",
      witnesses: ["s_001"]
    },
    {
      time: "5:00 PM",
      description: "The Tea Master enters to prepare the ceremony. He coats the bamboo whisk with Wolfsbane. No one else touches the utensils.",
      witnesses: ["s_003"]
    },
    {
      time: "5:15 PM",
      description: "The Son visits to beg for forgiveness. While Tanaka meditates with eyes closed, the Son lifts the tatami and steals the hidden scroll.",
      witnesses: ["s_004"]
    },
    {
      time: "5:30 PM",
      description: "Tanaka begins the ceremony alone, whisks the poisoned tea, drinks, and dies.",
      witnesses: []
    },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Kenjiro',
      role: 'The Bodyguard',
      description: 'Scarred face, hand always on katana, stoic.',
      personality: 'Loyal, silent, intimidating; his eyes flicker at any mention of the Shogun.',
      timeline: 'Claims he never let the bridge go unwatched, and that no one crossed without his eyes on them.',
      motive: 'Tanaka ordered him to commit Seppuku for a past failure.',
      secret: 'He is actually a spy for the Shogun.',
      truthPayload: 'I serve the Shogun! I was sent to watch Tanaka. I reported his treason, but I am a samurai. I do not use poison. I guarded the bridge. Aside from me, only Hana, Sato, and Hiro crossed to the island today. The Emissary never set foot on the bridge, and after Sato entered the tea house at the fifth hour, only the boy Hiro went inside before Tanaka died.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case10/Kenjiro.png',
      postGameReveal: 'Kenjiro is innocent. He knew Tanaka was a traitor and reported him, but he did not poison him.',
      secretKeywords: ['spy', 'shogun', 'report', 'traitor', 'inform'],
      relationships: [{targetId: 's_005', type: 'Enemy', description: 'Despises the Emissary.  He also knows that war is coming.'}]
    },
    {
      id: 's_002',
      name: 'Hana',
      role: 'The Geisha',
      description: 'Beautiful kimono, white face paint, enigmatic smile.',
      personality: 'Graceful, witty, secretive; her eyes harden when talk turns to dead fathers and old grudges.',
      timeline: 'Claims she performed at 4:00 in the tea house, then returned to the main house to fix her broken string and later tried to sneak back to Tanaka.',
      motive: 'Tanaka killed her father years ago.',
      secret: 'She is an assassin, but someone beat her to the kill.',
      truthPayload: 'I came to kill him. Yes. With a hairpin. For my father! I left after the performance and planned to return under moonlight. But when I crept back to the tea house, the tea was already poured and the cup overturned. Even from the doorway, I could smell it — that harsh, bitter scent. Wolfsbane. Someone had poisoned him before I could. I was too late.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case10/Hana.png',
      postGameReveal: 'Hana is innocent. She planned to kill Tanaka with a hairpin later that night, but found him already dead.',
      secretKeywords: ['assassin', 'kill', 'knife', 'hairpin', 'father'],
      relationships: [{targetId: 's_004', type: 'Love', description: 'In love with the Son.'}]
    },
    {
      id: 's_003',
      name: 'Sato',
      role: 'The Tea Master',
      description: 'Elderly, bald, serene expression, trembling hands.',
      personality: 'Wise, humble, traditional.',
      timeline: 'Claims he prepared the tea and left.',
      motive: 'Tanaka disgraced Sato\'s family clan, reducing them to servants.',
      secret: 'He has kept the Wolfsbane for 20 years waiting for this moment.',
      truthPayload: 'The Wolfsbane... I have carried it for 20 years. My clan was dishonored! Only these hands may touch the whisk, and I prepared the tea as I always do. I served him what he deserved. That is all I will say.',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case10/Sato.png',
      postGameReveal: 'Sato is the killer. He poisoned the tea to restore his family\'s honor. "The tea was bitter, like my life."',
      secretKeywords: ['wolfsbane', 'wolfbane'],
      relationships: [{targetId: 's_001', type: 'Fear', description: 'Afraid Kenjiro will see through him.'}]
    },
    {
      id: 's_004',
      name: 'Hiro',
      role: 'The Son',
      description: 'Young, disheveled robes, smell of sake.',
      personality: 'Reckless, emotional, weak; he flinches whenever money, debts, or gambling are mentioned.',
      timeline: 'Claims he visited at the fifth hour to beg for forgiveness and then left while his father was still alive.',
      motive: 'Tanaka disowned him for gambling.',
      secret: 'He stole the hidden land deed scroll to sell it for gambling money.',
      truthPayload: 'I stole the scroll! The land deed he hid beneath the tatami. I needed to sell it to pay my debts. He was meditating, eyes closed, the tea bowl still empty. I took it when he wasn\'t looking. I am a coward, not a killer.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case10/Hiro.png',
      postGameReveal: 'Hiro is innocent. He stole the scroll to pay his debts, but he loved his father too much to kill him.',
      secretKeywords: ['scroll', 'steal', 'gamble', 'debt', 'money'],
      relationships: [{targetId: 's_002', type: 'Love', description: 'Wants to run away with Hana.'}]
    },
    {
      id: 's_005',
      name: 'The Emissary',
      role: 'Rival Clan Member',
      description: 'Dark robes, hood, hidden face, ink-stained fingers.',
      personality: 'Sly, political, manipulative; seems to delight in knowing others\' secrets and reminding them of it.',
      timeline: 'Claims he was waiting at the gate.',
      motive: 'To weaken Tanaka\'s clan before the war.',
      secret: 'He was blackmailing Tanaka.',
      truthPayload: 'I was blackmailing him. I knew about his treason. I wanted him alive to be my puppet. Dead men pay no coin. I never crossed your precious bridge; I stayed at the gate where all could see me.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case10/TheEmissary.png',
      postGameReveal: 'The Emissary is innocent. He preferred Tanaka alive to manipulate him.',
      secretKeywords: ['blackmail', 'threat', 'secret', 'control', 'power'],
      relationships: [{targetId: 's_001', type: 'Enemy', description: 'Mocks Kenjiro as the Shogun\'s dog, yet fears his loyalty.'}]
    }
  ]
};

/* 
GROUND TRUTH - CASE 010: The Shogun's Shadow

TIMELINE:

4:00 PM
- Hana (s_002) crosses the bridge to the garden island and performs music and dance for Lord Tanaka in the tea house.
- During the performance, a string on her shamisen snaps. She stops, apologizes, and leaves to return to the main house to mend it.
- SECRET: Hana is a hired assassin who intends to return later under cover of night and kill Tanaka with her lacquered hairpin to avenge her father.

4:30 PM
- Kenjiro (s_001) crosses the bridge to deliver a message and confirm the situation for his true master.
- SECRET: Kenjiro is actually a spy for the Shogun, sent to observe Tanaka’s suspected treason. He reports what he has learned and then returns to his post at the bridge.
- As he moves and stands watch, a small fragment of parchment bearing the Shogun’s crest is accidentally dislodged from his person and becomes lodged in the bridge railing near where he stands.

5:00 PM (The Fifth Hour)
- Sato (s_003), the Tea Master, crosses the bridge and enters the tea house to begin preparations for Lord Tanaka’s evening tea ceremony.
- SECRET: Sato has secretly kept a rare, deadly herb (wolfsbane, a bitter toxin) for twenty years, waiting for a chance to avenge the dishonor Tanaka brought upon his clan.
- While preparing the implements, Sato dusts a fine layer of the bitter herbal poison onto the bamboo whisk and nearby tatami. Only he touches the utensils during this preparation.
- Sato remains in the tea house arranging the ceremony until shortly before sunset, ensuring everything is in perfect order for Tanaka to perform the final whisking himself.

5:15 PM
- Hiro (s_004) crosses the bridge and enters the tea house to beg his father for forgiveness over his gambling debts.
- At this moment, Tanaka is meditating with eyes closed; the tea bowl is still empty, but the poisoned whisk has already been laid out.
- SECRET: Hiro knows that Tanaka has hidden a land-deed scroll beneath a tatami mat in the tea house and plans to steal it to sell and pay his debts.
- While Tanaka keeps his eyes closed, Hiro lifts the tatami, steals the land deed from the hidden compartment, and then leaves. Tanaka is still alive when Hiro departs; the tea has not yet been prepared.

Sunset (~5:30 PM)
- Alone in the tea house, Lord Tanaka performs the final steps of the tea ritual himself.
- He uses the pre-poisoned bamboo whisk to prepare the matcha. The bitter wolfsbane toxin dissolves into the tea.
- Tanaka drinks the tea, begins to feel its effects, and as he collapses he spills the bowl, tracing a short haiku in the spilled matcha on the tatami before dying.

Night (Moonrise)
- Hana returns, crossing the bridge again under cover of night to carry out her planned assassination with the lacquered hairpin.
- She reaches the threshold of the tea house and discovers the tea already poured and the cup overturned, matcha spilled across the tatami.
- From the doorway she smells the harsh, bitter scent of wolfsbane and realizes someone has already poisoned Tanaka.
- Shocked and defeated in her purpose, she withdraws; in the confusion, her lacquered hairpin ends up bent and lying near the tea house threshold.

Throughout the Day
- The Emissary (s_005) remains at or near the main gate, awaiting an audience.
- SECRET: The Emissary has been blackmailing Tanaka over his treason and wants him alive as a controllable puppet; a dead lord is less useful to him.
- He never crosses the bridge to the garden island at any point.
- Kenjiro spends the rest of his time at the bridge, watching who crosses. Aside from himself, only Hana, Sato, and Hiro cross the bridge to the island that day.

LOGIC CHECK:
- Bridge Access:
  - After his secret is unlocked, Kenjiro truthfully states that aside from himself, only Hana (s_002), Sato (s_003), and Hiro (s_004) crossed the bridge to the island; the Emissary (s_005) never did. Only those three had physical access to the tea house.
- Motives:
  - Hana: strong revenge motive (Tanaka killed her father) and a confessed intent to kill with the hairpin, but her own secret places her return well after sunset, when Tanaka is already dead.
  - Hiro: financial motive via gambling debts and inheritance; his secret shows he came to steal the land deed, not to kill, and that Tanaka was alive and the tea bowl empty when he left.
  - Sato: deep, long-nursed grievance over his clan’s dishonor and a rare deadly herb he has preserved for this very opportunity.
  - Emissary: political motive to weaken Tanaka, but he prefers Tanaka alive as a puppet and has a physical alibi at the gate.
- Means:
  - Cause of death is a bitter herbal toxin in the matcha. Physical traces of the powder are on the bamboo whisk and nearby tatami.
  - Only the Tea Master is allowed to handle the whisk and tea implements during preparation; Sato’s sleeves smell of bitter medicinal herbs.
- Opportunity:
  - Hana is on the island only around 4:00 PM and then does not return until night, long after the poisoning window.
  - Hiro arrives after Sato has already set the poisoned whisk, opens the tatami compartment while the bowl is still empty, and leaves his father alive.
  - Sato is present in the tea house from the fifth hour through sunset, preparing and presenting the tea, and is the only person with both legitimate authority and practical opportunity to contaminate the whisk.
- Red Herrings Resolved:
  - Hana’s hairpin and assassin confession explain the hairpin near the threshold and her motive, but her timeline and secret confirm she was too late to kill.
  - Hiro’s gambling slip and tsukkomi with the empty compartment explain the missing land deed without tying him to the poison.
  - The Emissary’s threatening letter and political maneuvering explain the half-burned letter, but his alibi and incentives argue against him as the killer.
- Conclusion:
  - Combining bridge access, timelines, motives, and the location of the poison, only Sato (s_003), the Tea Master, could have poisoned the whisk and thereby killed Lord Tanaka.
*/
