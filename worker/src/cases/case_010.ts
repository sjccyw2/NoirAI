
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
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "Lord Tanaka was planning to betray the Shogun, and nearly everyone near him wanted something from his fall: a spy watching him, a geisha come to kill him, a son come to rob him, an emissary bleeding him. The man who got there first was the one he never thought about. Sato, the tea master, dusted the bamboo whisk with wolfsbane he had kept for twenty years, laid the ceremony out in perfect order, and let his lord whisk his own death.",
    victim: {
      who: "A powerful daimyo at the end of the Warring States, and a man with a long list of people he has wronged. He killed Hana's father, disgraced Sato's clan and made servants of them, disowned his son and ordered his own bodyguard to commit seppuku. He is preparing to switch sides against the Shogun and has hidden a deed granting part of his land to a rival clan.",
      perspective: "He believes the tea house is the one place he is beyond reach: an island, a single bridge, a loyal samurai on it. He takes the ritual, and the servant who prepares it, entirely for granted. The danger he sees is political, in the Emissary's letters, not domestic.",
      emotions: "Outwardly composed; he meditates with his eyes closed while his disowned son is in the room. Under pressure all the same: a threatening letter lies half burned in his brazier.",
      motivations: "To come out of the coming war on the winning side, and to keep his treason hidden until then.",
      fears: "Exposure to the Shogun. He does not fear his tea.",
      lastHours: "4:00 PM, watches Hana perform in the tea house until a shamisen string breaks and she leaves. 4:30 PM, Kenjiro crosses to deliver a message. 5:00 PM, Sato comes to prepare the ceremony. 5:15 PM, Hiro comes to beg forgiveness; Tanaka meditates with his eyes closed. At sunset, about 5:30 PM, alone, he whisks the tea himself, drinks, collapses, and traces a line of haiku in the spilled matcha before he dies.",
      holds: [
        { over: "s_001", what: "Ordered him to commit seppuku for a past failure. Kenjiro, for his part, was the Shogun's spy on him." },
        { over: "s_002", what: "Killed her father years ago." },
        { over: "s_003", what: "Disgraced his family's clan and reduced them to servants." },
        { over: "s_004", what: "Disowned him for gambling." },
        { over: "s_005", what: "Here the hold ran the other way: the Emissary knew of his treason and was blackmailing him to yield land." },
      ],
    },
    evidence: [
      { meaning: "The poison and where it was put: on the whisk, not in the bowl. Only the tea master handles the utensils.", points: ["s_003"] },
      { meaning: "Tanaka's dying line, traced as he collapsed. It names nobody; it says he was betrayed by someone he trusted, and the hands he trusted with his tea were Sato's.", points: ["s_003"] },
      { meaning: "From Hana's 4:00 PM performance. It is why she left the island early, before the utensils were prepared.", points: ["s_002"] },
      { meaning: "The weapon Hana brought back at moonrise and never used. It shows her intent, and that she came too late.", points: ["s_002"] },
      { meaning: "Where Tanaka hid the land deed. Hiro lifted the mat and took the scroll at 5:15 PM while his father's eyes were closed.", points: ["s_004"] },
      { meaning: "Dropped by Kenjiro at his post. It leads to his secret: he is the Shogun's spy.", points: ["s_001"] },
      { meaning: "Hiro's gambling debts, left where he knelt. They explain the theft of the scroll.", points: ["s_004"] },
      { meaning: "The Emissary's blackmail, burned by Tanaka. A man extorting land from him wanted him alive.", points: ["s_005"] },
    ],
    solution: {
      how: "At the fifth hour Sato entered the tea house to prepare the evening ceremony and dusted the bamboo whisk with wolfsbane. At sunset Tanaka, alone, whisked the tea himself with the poisoned whisk, drank it and died.",
      why: "Tanaka had disgraced Sato's clan and reduced them to servants. Sato had kept the wolfsbane for twenty years, waiting for the chance to restore his family's honour.",
      proof: [
        "The poison is a bitter herbal powder, and its traces are on the bamboo whisk and the tatami beside it.",
        "Only the tea master's hands touch the utensils, and Sato prepared them at the fifth hour.",
        "Kenjiro watched the bridge: apart from himself only Hana, Sato and Hiro crossed, and the Emissary never did.",
        "Hana left at 4:00 PM, before the whisk was laid out, and did not return until moonrise, when she found him dead and smelled wolfsbane.",
        "Hiro came after the whisk was set, found the bowl still empty, took the scroll and left his father alive.",
        "Sato has carried wolfsbane for twenty years over his clan's dishonour.",
      ],
    },
    continuity: [
      "The ground-truth notes keep Sato in the tea house from the fifth hour 'until shortly before sunset', and the logic check has him 'preparing and presenting the tea'. That puts him in the room during Hiro's 5:15 PM theft, which nobody mentions, and it conflicts with the timeline and the finale, where Tanaka whisks and drinks alone.",
      "The logic check relies on Sato's sleeves smelling of bitter medicinal herbs. No such detail appears in his description, the clues or the scene.",
      "Kenjiro's testimony is that he watched Hana, Sato and Hiro each cross the bridge, but he is not listed as a witness to the 4:00 PM, 5:00 PM or 5:15 PM events; those events' text would hand him Sato's and Hiro's secrets, so his playbook carries the crossings instead.",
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
      study: {
        perspective: "He serves the Shogun, and Tanaka is a traitor he was sent to watch and has already reported. A samurai deals with a traitor openly; poison is beneath him, and he is contemptuous of those who work by whispers, the Emissary most of all.",
        emotions: "Stoic and silent, hand on his katana. The one crack is a flicker in the eyes at any mention of the Shogun.",
        motivations: "To do his duty to his true master and keep his cover until war comes.",
        fears: "Being exposed as a spy inside Tanaka's household. The Emissary already taunts him as 'the Shogun's dog'.",
        whyTheyLie: "His account of the bridge is close to the truth, so there is little to lie about. What he holds back is whom he was watching for, and with it the exact list of who crossed.",
        truth: [
          { time: "4:30 PM", what: "Crosses the bridge to deliver a message and see the situation for his true master, then returns to his post. A fragment of parchment bearing the Shogun's crest catches in the bridge post." },
          { time: "Throughout the day", what: "Stands at the bridge watching who crosses. Apart from himself, only Hana, Sato and Hiro go over; the Emissary never does." },
          { time: "After the fifth hour", what: "Once Sato has entered the tea house, sees only Hiro go inside before Tanaka dies." },
        ],
        gives: "The key to the whole case: who had access. Only Hana, Sato and Hiro crossed, the Emissary never set foot on the bridge, and after Sato only Hiro went in. The scrap with the Shogun's crest is his.",
        tell: "His eyes flicker at any mention of the Shogun.",
      },
      playbook: `Kenjiro knows exactly who crossed today: apart from himself, Hana at 4:00, Sato at the fifth hour and Hiro at 5:15. The Emissary never set foot on the bridge, and after Sato only Hiro went inside. Until the secret is out he confirms a crossing only when the detective names that person, refuses to give the full list or say whom he watches for, and never names anyone else as crossing.
If asked why he still lives after the seppuku order, he says it is between him and his lord.
The Emissary taunts him as 'the Shogun's dog'; Kenjiro fears the man suspects the truth.`,
      relationships: [
        {targetId: 'victim', type: 'Lord', description: 'His lord, whose tea-house bridge he guards. Tanaka once ordered his seppuku for a past failure; Kenjiro serves on and does not speak of it.'},
        {targetId: 's_002', type: 'Visitor', description: 'The geisha brought to perform for his lord. Graceful and clever; he watches her as he watches everyone.'},
        {targetId: 's_003', type: 'Fellow retainer', description: 'The house\'s old tea master, humble and exact. Only his hands touch the lord\'s tea utensils.'},
        {targetId: 's_004', type: 'Lord\'s son', description: 'Tanaka\'s son, disowned for gambling. Reckless and weak; the boy smells of sake.'},
        {targetId: 's_005', type: 'Enemy', description: 'Despises the Emissary.  He also knows that war is coming.'},
      ]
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
      study: {
        perspective: "Tanaka is the man who killed her father, and the performance is cover for a debt she came to collect herself. She does not think of herself as innocent, only as late.",
        emotions: "Grace and wit over an old, hard anger; her eyes harden when talk turns to dead fathers and old grudges. Since moonrise, the bitterness of having been cheated of the kill.",
        motivations: "To avenge her father. Beyond that, a life with Hiro.",
        fears: "That intent will be taken for the deed: she came with a weapon and the man is dead. That Hiro learns what she came to do to his father.",
        whyTheyLie: "She already admits she tried to sneak back. What she hides is why: she returned to kill him with a hairpin.",
        truth: [
          { time: "4:00 PM", what: "Crosses to the island and performs for Tanaka. A shamisen string snaps; she apologises and leaves for the main house to mend it." },
          { time: "Night, at moonrise", what: "Creeps back to the tea house with the lacquered hairpin. From the threshold she finds the tea poured and the cup overturned, and smells wolfsbane. She withdraws; the hairpin is left bent near the threshold." },
        ],
        gives: "The broken string and the hairpin are hers. She names the poison by its smell, wolfsbane, and her return falls well after sunset, when Tanaka was already dead.",
        tell: "Her eyes harden at any talk of dead fathers and old grudges.",
      },
      playbook: `Hiro does not know she came to kill his father; she dreads him ever learning it.`,
      relationships: [
        {targetId: 'victim', type: 'Patron', description: 'The great lord she performed for in his tea house today. She played for him with a smile; she will not pretend to grieve.'},
        {targetId: 's_001', type: 'Lord\'s samurai', description: 'Tanaka\'s scarred samurai at the bridge. She passed under his eyes to reach the tea house; a silent, dangerous man.'},
        {targetId: 's_003', type: 'Stranger', description: 'Knows him only as Lord Tanaka\'s elderly tea master; she has no dealings with him.'},
        {targetId: 's_004', type: 'Love', description: 'In love with Hiro, Tanaka\'s son. She dreams of a life with him, far from this house.'},
        {targetId: 's_005', type: 'Stranger', description: 'A hooded envoy from a rival clan, here to see Lord Tanaka. She has never dealt with him.'},
      ]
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
      study: {
        perspective: "He has been a servant in the house of the man who disgraced his clan for twenty years, and has spent them waiting. To him this is not murder but the restoring of his family's honour, performed with the same care as the ceremony itself.",
        emotions: "Serene, humble, almost at peace. Only the trembling hands give anything away, and a wariness of Kenjiro.",
        motivations: "To avenge the dishonour done to his clan.",
        fears: "That Kenjiro will see through him. Otherwise very little; he has had twenty years to accept the cost.",
        whyTheyLie: "\"Prepared the tea and left\" is every evening's routine, and that is its strength. It turns the one act only he could perform into something nobody thinks to question.",
        truth: [
          { time: "5:00 PM, the fifth hour", what: "Crosses the bridge and enters the tea house to prepare the evening ceremony. Dusts the bamboo whisk with wolfsbane. No one else touches the utensils." },
          { time: "Before sunset", what: "Sets everything in perfect order for Tanaka to do the final whisking himself, and leaves." },
        ],
        gives: "Admitting the wolfsbane gives motive and means together: twenty years of grievance, and 'only these hands may touch the whisk'. Beyond 'I served him what he deserved' he will say nothing. What catches him is the whisk: the poison was on an implement only he handles, laid out before Hiro arrived, and Kenjiro's count of the bridge leaves nobody else who could have done it.",
        tell: "A serene face and trembling hands.",
      },
      playbook: `Sato fears Kenjiro will see through him.
Sato never speaks of his clan's disgrace unprompted; if it is raised he answers with humble sorrow.
He never claims Hiro or anyone else touched the utensils. He had laid everything out and left the tea house before Hiro arrived, so he did not see him there.`,
      relationships: [
        {targetId: 'victim', type: 'Lord', description: 'The lord he has served as tea master for twenty years. He speaks of him with unfailing, humble courtesy.'},
        {targetId: 's_001', type: 'Lord\'s samurai', description: 'The lord\'s samurai at the bridge, sharp-eyed and loyal. Sato is quiet and careful around him. There is more between them that he keeps private: before saying anything further about him, he consults memory.'},
        {targetId: 's_002', type: 'Stranger', description: 'Knows her only as the geisha brought to perform for the lord; he has no dealings with her.'},
        {targetId: 's_004', type: 'Lord\'s son', description: 'The young lord, disowned for gambling. Sato has served the house since the boy was small.'},
        {targetId: 's_005', type: 'Stranger', description: 'Knows him only as the hooded envoy of a rival clan, come seeking an audience with the lord.'},
      ]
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
      study: {
        perspective: "He sees himself as a coward and a disappointment, not a villain. He went to his father to beg and, finding his eyes closed, robbed him instead.",
        emotions: "Dishevelled, smelling of sake, close to tears. Shame at the theft, and grief for a father he did not manage to reconcile with.",
        motivations: "To pay his gambling debts, and to run away with Hana.",
        fears: "His creditors. Being taken for a parricide because he was the last person inside with his father.",
        whyTheyLie: "He admits the visit and that his father was alive when he left. He leaves out what he did while Tanaka's eyes were closed.",
        truth: [
          { time: "5:15 PM", what: "Crosses the bridge and enters the tea house to beg forgiveness. Tanaka is meditating with his eyes closed; the tea bowl is still empty and the whisk is already laid out." },
          { time: "5:15 PM", what: "Lifts the tatami, takes the land-deed scroll from the hidden compartment, and leaves. His father is alive and the tea has not been made." },
        ],
        gives: "Explains the empty compartment and the gambling slip. More importantly, when he was there the bowl was still empty: the tea had not been made, so the poison was already waiting in the utensils.",
        tell: "Flinches whenever money, debts or gambling are mentioned.",
      },
      playbook: `Hiro does not know Hana came to kill his father, and he does not know that his father killed Hana's father.`,
      relationships: [
        {targetId: 'victim', type: 'Father', description: 'His father, who disowned him for gambling. He came today to beg forgiveness; now it will never be given.'},
        {targetId: 's_001', type: 'Father\'s samurai', description: 'His father\'s grim bodyguard at the tea-house bridge. Hiro had to pass him today.'},
        {targetId: 's_002', type: 'Love', description: 'Wants to run away with Hana.'},
        {targetId: 's_003', type: 'Father\'s tea master', description: 'His father\'s old tea master, part of the house as long as Hiro can remember. Only his hands touch the tea things.'},
        {targetId: 's_005', type: 'Stranger', description: 'A hooded envoy from a rival clan. Hiro knows nothing of his business with his father.'},
      ]
    },
    {
      id: 's_005',
      name: 'The Emissary',
      role: 'Rival Clan Member',
      description: 'Dark robes, hood, hidden face, ink-stained fingers.',
      personality: 'Sly, political, manipulative; seems to delight in knowing others\' secrets and reminding them of it.',
      timeline: 'Claims he was waiting at the gate.',
      motive: 'To weaken Tanaka\'s clan before the war; Tanaka\'s treason gave him a hold over the lord, whom he needed alive.',
      secret: 'He was blackmailing Tanaka.',
      truthPayload: 'I was blackmailing him. I knew about his treason. I wanted him alive to be my puppet. Dead men pay no coin. I never crossed your precious bridge; I stayed at the gate where all could see me.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case10/TheEmissary.png',
      postGameReveal: 'The Emissary is innocent. He preferred Tanaka alive to manipulate him.',
      secretKeywords: ['blackmail', 'threat', 'secret', 'control', 'power'],
      study: {
        perspective: "Other people's secrets are currency, and Tanaka's treason was the best he held. A dead lord is a lost investment; he regards the killing as someone else's clumsiness.",
        emotions: "Sly amusement, and irritation at a puppet lost. He enjoys reminding people what he knows about them.",
        motivations: "To weaken Tanaka's clan before the war by keeping its lord under his thumb.",
        fears: "Kenjiro's loyalty, which he mocks and cannot buy. Being tied to a death that gained him nothing.",
        whyTheyLie: "Waiting at the gate is true. He leaves out why he was waiting: he was blackmailing Tanaka.",
        truth: [
          { time: "Throughout the day", what: "Remains at or near the main gate awaiting an audience, where all can see him. He never crosses the bridge." },
        ],
        gives: "The threatening letter in the brazier is his. He wanted Tanaka alive, and both his own account and Kenjiro's keep him off the island altogether.",
        tell: "Hooded, ink-stained fingers; delights in knowing others' secrets and saying so.",
      },
      playbook: `He hints that he knows things, but the only secret he holds about anyone here is Kenjiro's loyalty to the Shogun. He never invents secrets about the others.
The land deed Tanaka hid was the land his blackmail demanded; he does not know it has been taken.`,
      relationships: [
        {targetId: 'victim', type: 'Daimyo', description: 'The lord whose audience he waited for at the gate all day. His death is an inconvenience, and someone else\'s clumsiness.'},
        {targetId: 's_001', type: 'Enemy', description: 'Mocks Kenjiro as the Shogun\'s dog, yet fears his loyalty.'},
        {targetId: 's_002', type: 'Stranger', description: 'Knows her only as the geisha brought to perform for Lord Tanaka.'},
        {targetId: 's_003', type: 'Stranger', description: 'Knows him only as Lord Tanaka\'s old tea master.'},
        {targetId: 's_004', type: 'Stranger', description: 'Knows him only by reputation, as Tanaka\'s disowned, wastrel son.'},
      ]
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
