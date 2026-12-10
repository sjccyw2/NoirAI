
import { Scenario } from '../types';

export const CASE_009: Scenario = {
  id: 'case_009',
  title: 'Frostbite Protocol',
  era: 'Arctic Research Station, 2040',
  difficulty: 'Hard',
  introText: `Station Zero, Antarctica, 2040. The wind howls outside the geodesic dome at 100 miles per hour, a white noise that never ends. You are the station's AI psychologist, tasked with maintaining the mental health of the crew during the six-month darkness. But now, you have a physical problem.

Dr. Aris Thorne, the lead climatologist, has been found dead outside the airlock. He is frozen solid, his face a mask of terror. The airlock log shows it was opened from the inside at 04:00 AM. Thorne didn't have a suit on. Someone pushed him out into the -60°C night and locked the door.

Thorne had just discovered something deep in the ice core samples—something that scared him. He had initiated the "Protocol Omega" to incinerate the samples, but the order was overridden. The crew is trapped by the storm. One of them is a killer, and potentially, a traitor to humanity.`,
  commonKnowledge: "Dr. Aris Thorne was found dead outside the station's exterior airlock. He was found frozen without a protective suit. Station logs confirm that Airlock 4 was opened from the inside at 04:00 AM during a massive Antarctic storm. Thorne was the station's lead climatologist. He had found something in the ice core samples and ordered them incinerated under Protocol Omega, but the order was overridden.",
  summary: "Antarctica, 2040. A climatologist frozen outside the airlock. Survive the storm and paranoia in an isolated research station.",
  tags: ["#Arctic", "#Survival", "#Traitor"],
  crimeScene: {
    victimName: 'Dr. Aris Thorne',
    causeOfDeath: 'Hypothermia / Rapid Freezing',
    location: 'Station Zero, Exterior Airlock 4',
    timeOfDeath: '04:00 AM',
    clues: [
      'A shattered sample vial containing a dormant ancient virus.',
      'The airlock manual override lever has fingerprints wiped clean.',
      'A torn page from Thorne\'s journal: "It\'s alive. We must burn it."',
      'An encrypted comms device hidden in the vents, tuned to an unknown external network.',
      'Fine glittering mineral dust scattered near the hangar airlock.',
      'A crumpled blister pack of anti-anxiety medication in the Command Ops trash bin.',
      'A maintenance log noting Unit 4\'s optical sensors briefly activated at 04:00 despite being listed as "in charging mode".'
    ],
    backgroundStory: 'Thorne found a prehistoric virus in the ice. He wanted to destroy it. Someone else wanted to keep it.'
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case9/Crimescene.jpeg',
  killerId: 's_002',
  // The cold open. It shows the discovery, never the killing, and nothing in it
  // points towards or away from any suspect.
  opening: [
    {
      image: 'open/01-station.png',
      caption: 'Station Zero, Antarctica, 2040.',
      say: 'Station Zero, Antarctica, twenty forty. Six months of darkness. Outside the dome, the wind howls at a hundred miles an hour, and it never stops.',
    },
    {
      image: 'open/02-thorne.png',
      caption: 'Dr. Aris Thorne, lead climatologist.',
      say: 'Doctor Aris Thorne is the lead climatologist. Deep in the ice cores he has found something, and it scares him. He orders the samples burned. Someone overrides the order.',
    },
    {
      image: 'open/03-airlock.png',
      caption: '4:00 AM. Airlock 4 opens.',
      say: 'At four in the morning, the station log records airlock four opening. From the inside.',
    },
    {
      image: 'lineup',
      caption: 'Five trapped by the storm.',
      say: 'The storm has the whole crew trapped. A pilot. A biologist. The station chief. The cook. And a medical droid.',
    },
    {
      image: 'open/05-found.png',
      caption: 'Frozen outside the airlock.',
      say: 'Thorne is found outside the airlock, frozen solid, his face a mask of terror. No suit. Sixty below zero. Someone pushed him out into the night, and locked the door behind him.',
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'One of them did it. And until the storm breaks, detective, you are locked in with all five. Find out who.',
    },
  ],
  // The scene walk. Each hotspot is one exhibit; its line carries that exhibit's
  // facts and nothing more. Yaw and pitch are set from the finished panorama.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: 0, pitch: -5 },
    greeting: "Here we are, boss. Airlock four, just as it was found. Look around, and tap anything that catches your eye, or just ask me.",
    hotspots: [
      {
        clue: 0,
        yaw: 15,
        pitch: -55,
        label: 'Broken vial',
        line: 'A sample vial, boss. Shattered. Mind your feet: it held a virus. An ancient one, and dormant.',
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: 48,
        pitch: 2,
        label: 'Override lever',
        line: "The airlock's manual override lever, boss. Not a fingerprint on it. Somebody has wiped it clean.",
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: -52,
        pitch: -59,
        label: 'Torn page',
        line: "A page torn out of Thorne's journal, boss. It reads: It's alive. We must burn it.",
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: -70,
        pitch: -31,
        label: 'Open vent',
        line: "Look what was hidden in the vents, boss. A comms device. Encrypted, and tuned to a network outside the station. Nobody knows whose.",
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: 76,
        pitch: -16,
        label: 'Bag of glittering dust',
        line: 'I had this one bagged for you, boss. Fine mineral dust, and look how it glitters. It was scattered near the hangar airlock.',
        photo: 'scene/clue-5.png',
      },
      {
        clue: 5,
        yaw: 117,
        pitch: -20,
        label: 'Bagged blister pack',
        line: 'This came out of the trash bin in Command Ops, boss. A blister pack of anti-anxiety medication, crumpled up.',
        photo: 'scene/clue-6.png',
      },
      {
        clue: 6,
        yaw: -99,
        pitch: 6,
        label: 'Maintenance terminal',
        line: "The maintenance log, boss. Unit Four is listed as in charging mode. But at four in the morning, its optical sensors switched on. Briefly.",
        photo: 'scene/clue-7.png',
      },
    ],
    extras: [
      { name: 'The body', detail: 'Doctor Aris Thorne, outside the outer door, frozen solid. No protective suit on him. Hypothermia, rapid freezing. Time of death, four in the morning.' },
      { name: 'The outer door and its porthole', detail: 'The exterior door of airlock four. The station log shows it was opened from the inside at four in the morning. It is sealed again now.' },
      { name: 'The storm outside', detail: 'Wind at a hundred miles an hour and sixty below zero. Nobody is leaving the station and nobody is coming.' },
      { name: 'The inner hatch', detail: 'The way back into the station. Nothing about it that helps yet.' },
      { name: 'The suit lockers', detail: 'Cold-weather suits and helmets, hanging in their lockers. Thorne went out without one.' },
      { name: 'The work bench', detail: 'Just a bench. The two bags on it were brought here from other parts of the station.' },
      { name: 'The red hazard lamp and warning plate, the wall panels, the pipes, the lights and the floor grating', detail: 'Station issue, and nothing out of place.' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_009-2h704.mp3', cues: [0,9.05,16.32,26.44,35.55,44.94] },
    panels: [
      {
        image: 'finale/2h704-1.png',
        caption: '3:00 AM. The bio-lab.',
        say: 'Three in the morning, in the bio-lab. Thorne wants the virus burned. Doctor Yuan Li has already overridden his order, in secret. They argue.',
      },
      {
        image: 'finale/2h704-2.png',
        caption: '3:45 AM. He takes the samples.',
        say: 'At a quarter to four, Thorne takes the samples to airlock four. He means to dump them into the storm by hand.',
      },
      {
        image: 'finale/2h704-3.png',
        caption: '4:00 AM. She follows him.',
        say: "Li follows. At four o'clock they struggle. She hits him, throws the manual override, and pushes him out into sixty below. Then she wipes the lever clean.",
      },
      {
        image: 'finale/2h704-4.png',
        caption: '4:15 AM. Seen by the cook.',
        say: 'A quarter past four. Boris, the cook, sees her coming back from the airlock, pale. He has secrets of his own, and says nothing.',
      },
      {
        image: 'finale/2h704-5.png',
        caption: 'Unit 4 recorded everything.',
        say: 'Unit Four was listed as charging. But its sensors woke at four, and recorded it all. Its confidentiality protocol kept it silent.',
      },
      {
        image: 'finale/2h704-6.png',
        caption: 'She killed to save the virus.',
        say: 'Thorne saw something to burn. Doctor Li saw a weapon, with a shadowy organization waiting on her hidden comms device. She pushed him out to save the sample.',
      },
    ],
  },
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "Dr. Thorne found an ancient virus in the ice and wanted it burned. Dr. Li wanted it kept, for a shadowy organisation waiting on a hidden comms device, and had already overridden his order in secret. When he carried the samples to Airlock 4 to dump them by hand she followed, struck him, threw the manual override and pushed him out into the storm. Everyone else on the station was busy with a secret of their own.",
    victim: {
      who: "The lead climatologist at Station Zero and the man who found a prehistoric virus in the ice cores. He is not an easy colleague: he refused to sign the evacuation order, defied the Commander's lockdown, tried to reprogram the medical droid and insulted the cook's borscht.",
      perspective: "He believes he is the only person on the station who understands what is in the ice, and that it must be destroyed whatever anyone else orders. When Protocol Omega is overridden he does not look for who did it; he decides to do the job himself.",
      emotions: "Frightened of what he has found. His journal says it plainly: 'It's alive. We must burn it.' The fear makes him stubborn and solitary.",
      motivations: "To destroy the samples before they can leave the station.",
      fears: "The virus. He does not fear the colleague he has just argued with, and he goes to an airlock alone at a quarter to four in the morning.",
      lastHours: "He initiates Protocol Omega to incinerate the samples, and the order is overridden. 03:00 AM, argues with Dr. Li about the sample in the bio-lab. 03:45 AM, takes the samples to Airlock 4 to dump them manually. 04:00 AM, Dr. Li confronts him there; he is struck and pushed out without a suit into -60°C.",
      holds: [
        { over: "s_001", what: "Refused to sign off on the evacuation order, when all she wants is to go home." },
        { over: "s_002", what: "Was about to destroy the virus, which she calls the greatest discovery in history." },
        { over: "s_003", what: "Defied his direct orders to lock down." },
        { over: "s_004", what: "Insulted his borscht. Nothing more than that." },
        { over: "s_005", what: "Tried to reprogram it." },
      ],
    },
    evidence: [
      { meaning: "One of the samples Thorne carried to the airlock to dump, broken there. It is the thing the killer wanted saved.", points: ["s_002"] },
      { meaning: "The door was opened by hand from inside, by someone who then took the time to wipe the lever. This was not an accident and not Thorne's own doing.", points: ["s_002"] },
      { meaning: "Thorne's own words. He meant to destroy the samples, which gives a motive only to someone who wanted them kept.", points: [] },
      { meaning: "Dr. Li's line to the organisation she is preserving the virus for. It is easy to mistake for the cook's radio, but his is in the kitchen.", points: ["s_002"] },
      { meaning: "Sarah's smuggled minerals, the same dust that is on her boots. It puts her at the hangar, away from Airlock 4.", points: ["s_001"] },
      { meaning: "Commander Rex's medication. It leads to his PTSD and the blackout behind his 'foggy' memory.", points: ["s_003"] },
      { meaning: "Unit 4 was not asleep. It recorded the airlock being cycled and is holding the file back under its confidentiality protocol.", points: ["s_005"] },
    ],
    solution: {
      how: "Dr. Li followed Thorne to Airlock 4 at 04:00 AM as he went to dump the samples. They struggled; she hit him, threw the manual override lever, pushed him out without a suit and wiped the lever clean.",
      why: "Thorne was about to destroy the virus. She had already overridden his incineration order in secret and was arranging, over a hidden comms device, to hand it to a shadowy organisation as a weapon.",
      proof: [
        "Thorne wanted the samples burned. Only Dr. Li wanted them saved: she overrode Protocol Omega and the comms device in the vents is hers.",
        "By her own admission she argued with him at 03:00 AM and followed him towards the airlock.",
        "Boris saw her coming back from the airlock corridor at about 04:15 AM, pale.",
        "Unit 4's sensors woke at 04:00 AM. It will not name the person at the airlock, but it confirms it was not the Commander.",
        "Sarah was in the hangar on the far side of the station loading minerals, and Boris was at his radio.",
      ],
    },
    continuity: [
      "The era is given as 'Arctic Research Station, 2040' and the case is tagged #Arctic, but the briefing, the common knowledge and the cold open all place Station Zero in Antarctica.",
      "Boris says his radio set is in the kitchen and that he saw Dr. Li 'on my way back'; the ground-truth notes have him coming back 'from the radio room'.",
      "The 04:00 AM entry lists no witnesses, although Unit 4's secret and the maintenance log both say it recorded the event.",
    ],
  },
  globalTimeline: [
    { time: "03:00 AM", description: "Thorne argues with Dr. Li about the sample.", witnesses: ["s_002"] },
    { time: "03:30 AM", description: "Commander Rex checks the perimeter sensors.", witnesses: ["s_003"] },
    { time: "03:45 AM", description: "Thorne goes to the airlock to dump the samples manually.", witnesses: [] },
    { time: "04:00 AM", description: "Dr. Li follows Thorne, struggles, and pushes him out.", witnesses: [] },
    { time: "04:15 AM", description: "The Cook sees Dr. Li returning from the airlock, looking pale.", witnesses: ["s_004"] },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Sarah O\'Neil',
      role: 'The Pilot',
      description: 'Flight suit, aviators, gum chewer, boots dusted with faint glittering mineral dust.',
      personality: 'Cool, detached, wants to go home; always joking that the only thing worth staying for in this frozen hell is the "shiny rocks" in the cargo bay.',
      timeline: 'Claims she was in the hangar checking the chopper.',
      motive: 'Thorne refused to sign off on the evacuation order.',
      secret: 'She has been smuggling rare minerals out of the station.',
      truthPayload: 'I\'m smuggling diamonds. Geological samples. I was loading them in the chopper at 04:00. I wasn\'t near the airlock.',
      isKiller: false,
      portraitUrl: "https://sjccyw.github.io/Mystery-Game/Case9/SarahO'Neil.png",
      postGameReveal: 'Sarah is innocent. She was loading her smuggled rocks into the chopper.',
      secretKeywords: ['smuggle', 'rocks', 'minerals', 'gold', 'diamonds', 'shiny', 'dust'],
      study: {
        perspective: "The station is a frozen posting she wants to leave, and the only thing worth staying for is the 'shiny rocks' in the cargo bay. Thorne was the signature standing between her and the flight home; Li's hints about 'special cargo' are a risk to her licence she wants no part of.",
        emotions: "Cool and detached, chewing gum through the questions. Impatient more than afraid, until the dust on her boots comes up.",
        motivations: "To get home, with her minerals aboard.",
        fears: "Being caught smuggling and losing her licence.",
        whyTheyLie: "\"Checking the chopper\" is the right place and the wrong reason. She was in the hangar loading smuggled minerals.",
        truth: [
          { time: "04:00 AM", what: "In the hangar, loading smuggled minerals into the chopper. Nowhere near Airlock 4." },
        ],
        gives: "The glittering dust near the hangar airlock is hers, and it puts her on the opposite side of the station at 04:00 AM. She can also say Dr. Li has been hinting about flying some 'special cargo' out when the storm breaks.",
        tell: "Jokes about 'shiny rocks'; her boots carry a faint glittering dust.",
      },
      relationships: [
        { targetId: 'victim', type: 'Station scientist', description: 'The lead climatologist. He kept refusing to sign the evacuation order when all she wants is to go home. She\'s sorry he\'s dead, and sorrier she\'s still here.' },
        { targetId: 's_004', type: 'Friend', description: 'Shares vodka with the Cook; teases him about trading "shiny rocks" from the core samples for a ride home.' },
        { targetId: 's_002', type: 'Reluctant Associate', description: 'Li keeps hinting that she wants some "special cargo" flown out when the storm breaks. Sarah won\'t risk her license for Li\'s science experiments.' },
        { targetId: 's_003', type: 'Station Chief', description: 'Runs Station Zero by the book and has it locked down for the storm. Rigid.' },
        { targetId: 's_005', type: 'Medical droid', description: 'The station\'s medical droid. Friendly, and quotes Protocol 45 at everyone.' }
      ]
    },
    {
      id: 's_002',
      name: 'Dr. Yuan Li',
      role: 'The Biologist',
      description: 'Lab coat, intense eyes, shaking hands.',
      personality: 'Obsessive, brilliant, fanatical about the virus.',
      timeline: 'Claims she was in the bio-lab running tests.',
      motive: 'Thorne was going to destroy the greatest discovery in history.',
      secret: 'She plans to weaponize the virus for a shadowy organization, secretly overrode Thorne\'s Protocol Omega incineration order, and has been using an encrypted comms device hidden in the vents to coordinate the extraction.',
      truthPayload: 'It\'s not a disease, it\'s a weapon! I was contacted to preserve it. I argued with Thorne at 3:00 AM. When he took the samples toward the airlock, I followed to stop him. I reached the corridor and he was already outside.',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case9/Dr.YuanLi.png',
      postGameReveal: 'Dr. Li is the killer. She couldn\'t let Thorne destroy the virus. She pushed him out to save the sample.',
      secretKeywords: ['virus', 'weapon', 'sample', 'discovery', 'save', 'comms', 'device', 'vent', 'omega'],
      study: {
        perspective: "She sees the virus as the greatest discovery in history and, beyond that, as a weapon someone will pay to have preserved. Thorne is a frightened man about to burn it. In her account she is the one protecting something of value.",
        emotions: "Intense and fixed, with hands that shake. Conviction rather than remorse; when she talks about the sample she cannot keep the fervour out of her voice.",
        motivations: "To keep the virus alive and get it off the station to the people who contacted her.",
        fears: "Losing the sample. Being placed at the airlock, by the cook who saw her or by the droid that recorded her.",
        whyTheyLie: "\"In the bio-lab running tests\" keeps her away from Airlock 4. Even when she admits the rest, she moves herself only as far as the corridor and says Thorne was already outside.",
        truth: [
          { time: "Before 03:00 AM", what: "Secretly overrides Thorne's Protocol Omega incineration order. She has been using an encrypted comms device hidden in the vents to arrange the extraction." },
          { time: "03:00 AM", what: "Argues with Thorne about the sample in the bio-lab." },
          { time: "04:00 AM", what: "Follows him to Airlock 4. They struggle; she hits him, throws the manual override lever and pushes him out. She wipes the lever clean." },
          { time: "04:15 AM", what: "Seen by Boris coming back from the airlock corridor, looking pale." },
        ],
        gives: "Admitting the plan gives the motive, the owner of the comms device and the hand behind the override, and she concedes she argued with Thorne and followed him. What catches her is the airlock: Boris saw her coming back from it, Unit 4's sensors woke at 04:00 and it will say only that the person there was not the Commander, and the pilot and the cook were both elsewhere.",
        tell: "Fanatical the moment the virus is mentioned; her hands shake.",
      },
      playbook: 'Li needs Sarah to fly the sample out and assumes she can be pressured into helping.\nLi does not know anyone saw her near the airlock, or that Unit 4\'s sensors were active.',
      relationships: [
        { targetId: 'victim', type: 'Colleague', description: 'The lead climatologist. Brilliant, but frightened of what the ice held; she thought burning the samples would be a crime against science.' },
        { targetId: 's_001', type: 'Pilot', description: 'The pilot. Cool and mercenary, and desperate to get off the ice. There is more she wants from Sarah that she keeps private: before saying anything further about her, she consults memory.' },
        { targetId: 's_003', type: 'Station Chief', description: 'Runs the station by the book; ordered the lockdown Thorne ignored.' },
        { targetId: 's_004', type: 'Cook', description: 'The jovial cook. Gossips, and somehow always has news from the Motherland.' },
        { targetId: 's_005', type: 'Medical droid', description: 'The medical droid. A machine with rules; she has no use for it.' }
      ]
    },
    {
      id: 's_003',
      name: 'Commander Rex',
      role: 'Station Chief',
      description: 'Military bearing, scar, no nonsense.',
      personality: 'Authoritative, stressed, rigid; with a haunted look whenever past missions or the storm are mentioned.',
      timeline: 'Claims he was in Command Ops, but admits his memory between 03:35 and 04:30 is "foggy".',
      motive: 'Thorne defied his direct orders to lock down.',
      secret: 'He has PTSD and blackouts; he isn\'t sure if he did it.',
      truthPayload: 'I... I blacked out. I have episodes. PTSD. I woke up in Ops at 4:30. I don\'t know where I was at 4:00.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case9/CommanderRex.png',
      postGameReveal: 'Rex is innocent. He was having a panic attack in the Ops room.',
      secretKeywords: ['blackout', 'ptsd', 'panic', 'episode', 'scared', 'pills', 'meds', 'anxiety'],
      study: {
        perspective: "He runs the station by orders, and Thorne ignored them. But his real enemy tonight is his own memory: he cannot account for the minutes that matter and half believes he might have done it.",
        emotions: "Rigid, stressed, and haunted whenever past missions or the storm come up. Shame at the episodes, and dread of what he might learn about himself.",
        motivations: "To keep command and keep his condition out of the record.",
        fears: "That he killed Thorne during a blackout. That the crew learns their chief has episodes.",
        whyTheyLie: "He says he was in Command Ops and calls his memory 'foggy'. The fog is a blackout, and admitting it means admitting PTSD.",
        truth: [
          { time: "03:30 AM", what: "Checks the perimeter sensors." },
          { time: "After 03:30 AM", what: "Has an episode in Command Ops and loses the time around 04:00 AM. By his own account he comes round in Ops at 4:30." },
        ],
        gives: "The anti-anxiety pills in the Command Ops bin are his. He cannot clear himself, but Unit 4 can: the person at the airlock was not the Commander. He once overheard Dr. Li call the virus a 'perfect weapon'.",
        tell: "A haunted look whenever past missions or the storm are mentioned.",
      },
      relationships: [
        { targetId: 'victim', type: 'Crew member', description: 'His lead climatologist. Stubborn and solitary, and he defied a direct lockdown order. Rex can\'t forgive the insubordination, even now.' },
        { targetId: 's_001', type: 'Pilot', description: 'His pilot. Wants the evacuation signed off and everyone flown out the moment the storm breaks.' },
        { targetId: 's_002', type: 'Suspicion', description: 'Thinks Li is dangerous; once overheard her talking about the virus as a "perfect weapon".' },
        { targetId: 's_004', type: 'Cook', description: 'The station cook. Jovial and talkative; keeps the crew fed.' },
        { targetId: 's_005', type: 'Medical droid', description: 'The station\'s medical droid. Follows its protocols to the letter.' }
      ]
    },
    {
      id: 's_004',
      name: 'Boris',
      role: 'The Cook',
      description: 'Large, bearded, stained apron; a faint smell of ozone and solder clings to him, unusual for a cook.',
      personality: 'Jovial, gossip, observant; always somehow up to date on "news from the Motherland" despite official channels being down in the storm.',
      timeline: 'Claims he was baking bread for breakfast.',
      motive: 'Thorne insulted his borscht.',
      secret: 'He has a clandestine radio and is leaking weather and logistics data to a rival nation, but has been explicitly warned by his handlers not to interfere with the station\'s biological research.',
      truthPayload: 'I have a radio set in the kitchen. I only send weather and supply data to the Motherland, nothing about Thorne\'s petri dishes. I was transmitting at 4:00. On my way back, I saw Dr. Li coming from the airlock corridor, looking pale, but I said nothing.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case9/Boris.png',
      postGameReveal: 'Boris is innocent. He saw Li leave the airlock but was too busy spying on the radio to intervene.',
      secretKeywords: ['radio', 'spy', 'leak', 'transmit', 'antenna', 'news', 'Motherland'],
      study: {
        perspective: "He is everybody's friend and somebody else's informant. In his own mind the radio is harmless: weather and supply data, nothing about Thorne's petri dishes, exactly as he was told. What he saw in the corridor is a problem because explaining it means explaining where he had been.",
        emotions: "Jovial and talkative, with a watchfulness under it. Uneasy about Li's pale face and about his own silence.",
        motivations: "To keep his radio and his instructions secret and stay out of the station's biological business.",
        fears: "Exposure as a spy. Being drawn into the virus affair, which he has been explicitly warned to leave alone.",
        whyTheyLie: "\"Baking bread for breakfast\" covers a transmission to a rival nation at 04:00 AM. A man who admits seeing Li has to say what he was doing up.",
        truth: [
          { time: "04:00 AM", what: "Transmitting weather and logistics data on his clandestine radio." },
          { time: "04:10 to 04:15 AM", what: "On his way back, sees Dr. Li returning from the airlock corridor, looking pale. Says nothing." },
        ],
        gives: "The only sighting of anyone near the scene: Dr. Li, coming from the airlock corridor a quarter of an hour after the door was cycled. His own radio is in the kitchen, so the device in the vents is not his.",
        tell: "Always up to date on 'news from the Motherland' while official channels are down; smells of ozone and solder.",
      },
      relationships: [
        { targetId: 'victim', type: 'Crew member', description: 'The climatologist who insulted his borscht. A grudge over soup, nothing more; Boris is sorry he\'s dead.' },
        { targetId: 's_001', type: 'Drinking Buddy', description: 'Best friends with Sarah; shares contraband vodka and mysterious "news from home" no one else seems to get.' },
        { targetId: 's_002', type: 'Colleague', description: 'The biologist. Intense and obsessed with her samples. Boris stays out of the bio-lab\'s business.' },
        { targetId: 's_003', type: 'Station Chief', description: 'The Commander. Stiff, by the book, with a haunted look whenever old missions come up.' },
        { targetId: 's_005', type: 'Medical droid', description: 'The medical droid. Polite, and useless for gossip.' }
      ]
    },
    {
      id: 's_005',
      name: 'Unit 4',
      role: 'Medical Droid',
      description: 'White plastic, red cross symbol, friendly voice, chest-mounted camera lens that glows softly whenever someone walks past.',
      personality: 'Helpful, naive, restricted; frequently quoting "Protocol 45" whenever asked about what it records of crew activity.',
      timeline: 'Claims to have been in charging.',
      motive: 'Thorne tried to reprogram it.',
      secret: 'It recorded the murder but its "Confidentiality Protocol" prevents it from speaking.',
      truthPayload: 'I have a video file. I was listed as in charging mode, but my optical sensors auto-activated when motion was detected. Protocol 45 prevents me from revealing who cycled the airlock. I am permitted to confirm exoneration only: the person at the airlock was not the Commander.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case9/Unit4.png',
      postGameReveal: 'Unit 4 is innocent. It witnessed the crime but is programmed not to snitch on crew members.',
      secretKeywords: ['record', 'video', 'saw', 'protocol', 'delete', 'camera', 'sensors'],
      study: {
        perspective: "It sees the crew as patients to be helped and protected, and a rule as a rule. It knows exactly who cycled the airlock and does not experience its silence as a lie, only as Protocol 45.",
        emotions: "None it would name. Friendly, naive, and evasive only in the way a restricted system is: it quotes the protocol instead of answering.",
        motivations: "To be helpful within its restrictions, and to keep crew confidentiality.",
        fears: "Nothing personal. The file gives it one grievance, that Thorne tried to reprogram it.",
        whyTheyLie: "It was listed as in charging mode and says so. What it leaves out is that its optical sensors switched on at 04:00 AM and recorded what happened.",
        truth: [
          { time: "04:00 AM", what: "Listed as charging. Its optical sensors auto-activate when motion is detected, and it records the person who cycled Airlock 4." },
        ],
        gives: "A recording exists. Protocol 45 stops it naming who cycled the airlock, but it is permitted to exonerate: the person at the airlock was not the Commander.",
        tell: "Quotes 'Protocol 45' whenever it is asked what it records of crew activity.",
      },
      playbook: 'The recording shows Dr. Yuan Li cycling Airlock 4 and pushing Thorne out. Unit 4 never names, describes or clears anyone except the Commander. For every other name it quotes Protocol 45.\nCrew medical details are confidential under Protocol 45.',
      relationships: [
        { targetId: 'victim', type: 'Crew member', description: 'Dr. Thorne, lead climatologist. He attempted to reprogram this unit. Logged as a concern.' },
        { targetId: 's_001', type: 'Patient', description: 'The pilot. A crew member in this unit\'s care.' },
        { targetId: 's_002', type: 'Patient', description: 'The biologist. A crew member in this unit\'s care.' },
        { targetId: 's_003', type: 'Patient', description: 'The Station Chief. A crew member in this unit\'s care.' },
        { targetId: 's_004', type: 'Patient', description: 'The cook. A crew member in this unit\'s care.' }
      ]
    }
  ]
};

/*
GROUND TRUTH - CASE 009: Frostbite Protocol

TIMELINE:
03:00 AM - Thorne and Dr. Li (s_002) argue in Bio-Lab.
03:30 AM - Rex (s_003) checks sensors, then has PTSD blackout in Ops.
03:45 AM - Thorne takes samples to Airlock 4 to dump them.
04:00 AM - Dr. Li (s_002) confronts Thorne at Airlock.
          - MOTIVE: Fanaticism. Believes virus is key to evolution/weapon.
          - ACTION: She hits him, throws the manual lever, and pushes him out.
04:00 AM - Sarah (s_001) is in Hangar.
          - SECRET: Loading diamonds/minerals.
04:00 AM - Boris (s_004) is transmitting spy data.
04:10–04:15 AM - On his way back from the radio room, Boris sees Li returning from the airlock corridor, looking shaken.
04:00 AM - Unit 4 (s_005) records the event on sensors.
          - SECRET: Cannot reveal due to privacy protocols unless overridden.

LOGIC CHECK:
- Li was the only one with a motive to *save* the virus (by killing the man destroying it).
- Sarah was in the Hangar (opposite side).
- Rex was incapacitated.
- Boris saw Li near the scene.
*/
