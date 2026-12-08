
import { Scenario } from '../types';

export const CASE_009: Scenario = {
  id: 'case_009',
  title: 'Frostbite Protocol',
  era: 'Arctic Research Station, 2040',
  difficulty: 'Hard',
  introText: `Station Zero, Antarctica, 2040. The wind howls outside the geodesic dome at 100 miles per hour, a white noise that never ends. You are the station's AI psychologist, tasked with maintaining the mental health of the crew during the six-month darkness. But now, you have a physical problem.

Dr. Aris Thorne, the lead climatologist, has been found dead outside the airlock. He is frozen solid, his face a mask of terror. The airlock log shows it was opened from the inside at 04:00 AM. Thorne didn't have a suit on. Someone pushed him out into the -60°C night and locked the door.

Thorne had just discovered something deep in the ice core samples—something that scared him. He had initiated the "Protocol Omega" to incinerate the samples, but the order was overridden. The crew is trapped by the storm. One of them is a killer, and potentially, a traitor to humanity.`,
  commonKnowledge: "Dr. Aris Thorne was found dead outside the station's exterior airlock. He was found frozen without a protective suit. Station logs confirm that Airlock 4 was opened from the inside at 04:00 AM during a massive Antarctic storm.",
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
      relationships: [
        { targetId: 's_004', type: 'Friend', description: 'Shares vodka with the Cook; teases him about trading "shiny rocks" from the core samples for a ride home.' },
        { targetId: 's_002', type: 'Reluctant Associate', description: 'Dr. Li keeps hinting about flying some "special cargo" out when the storm breaks. I tell her I\'m not risking my license for her science experiments.' }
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
      relationships: [{targetId: 's_001', type: 'Planned Accomplice', description: 'Needs Sarah to fly the sample out and assumes she can be pressured into helping.'}]
    },
    {
      id: 's_003',
      name: 'Commander Rex',
      role: 'Station Chief',
      description: 'Military bearing, scar, no nonsense.',
      personality: 'Authoritative, stressed, rigid; with a haunted look whenever past missions or the storm are mentioned.',
      timeline: 'Claims he was in Command Ops, but admits his memory between 03:20 and 04:10 is "foggy".',
      motive: 'Thorne defied his direct orders to lock down.',
      secret: 'He has PTSD and blackouts; he isn\'t sure if he did it.',
      truthPayload: 'I... I blacked out. I have episodes. PTSD. I woke up in Ops at 4:30. I don\'t know where I was at 4:00.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case9/CommanderRex.png',
      postGameReveal: 'Rex is innocent. He was having a panic attack in the Ops room.',
      secretKeywords: ['blackout', 'ptsd', 'panic', 'episode', 'scared', 'pills', 'meds', 'anxiety'],
      relationships: [{targetId: 's_002', type: 'Suspicion', description: 'Thinks Li is dangerous; once overheard her talking about the virus as a "perfect weapon".'}]
    },
    {
      id: 's_004',
      name: 'Boris',
      role: 'The Cook',
      description: 'Large, bearded, stained apron; a faint smell of ozone and solder clings to him, unusual for a cook.',
      personality: 'Jovial, gossip, observant; always somehow up to date on "news from the Motherland" despite official channels being down in the storm.',
      timeline: 'Claims he was baking bread for breakfast.',
      motive: 'Thorne insulted his borscht.',
      secret: 'He has a clandestine radio and is leaking weather and logistics data to a rival nation, but has been explicitly warned not to interfere with the station\'s biological research.',
      truthPayload: 'I have a radio set in the kitchen. I only send weather and supply data to the Motherland, nothing about Thorne\'s petri dishes. I was transmitting at 4:00. On my way back, I saw Dr. Li coming from the airlock corridor, looking pale, but I said nothing.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case9/Boris.png',
      postGameReveal: 'Boris is innocent. He saw Li leave the airlock but was too busy spying on the radio to intervene.',
      secretKeywords: ['radio', 'spy', 'leak', 'transmit', 'antenna', 'news', 'Motherland'],
      relationships: [{targetId: 's_001', type: 'Drinking Buddy', description: 'Best friends with Sarah; shares contraband vodka and mysterious "news from home" no one else seems to get.'}]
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
      relationships: []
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
