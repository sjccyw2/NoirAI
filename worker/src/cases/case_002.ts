
import { Scenario } from '../types';

export const CASE_002: Scenario = {
  id: 'case_002',
  title: 'Neon Rain',
  era: 'Cyberpunk Neo-Tokyo, 2099',
  difficulty: 'Hard',
  introText: `Neo-Tokyo, 2099. The sky is the color of television tuned to a dead channel, perpetually weeping acid rain that sizzles against the pavement. You are a private contractor, one of the few who still deals in physical reality rather than the digital hallucination of the Metaverse. Your client is the Tanaka Corporation, a zaibatsu with fingers in every pie from synthetic organs to military AI. They have a problem that cannot be deleted.

Renzo Viper, the legendary netrunner turned corporate architect, has been found dead in his "impenetrable" penthouse bunker atop the Shinjuku Spire. Viper was the architect of "Project Soul," a controversial initiative to digitize human consciousness. He was days away from the first live human trial. Now, his body sits in his command chair, neural jacks fused to his skull, eyes burned out by a surge of raw data so massive it scrambled his organic brain matter.

The apartment was under a Level 10 Lockdown. No physical entry was detected, yet Viper is dead. Was it an accident? A ghost in the machine? Or did one of the few people with access to the Spire decide to unplug him permanently? The air smells of ozone and burnt synapses. You have access to the suspects' digital footprints and physical presence. In a world where reality is mutable, the truth is the only glitch you can't patch.`,
  commonKnowledge: "Renzo Viper was found dead in his high-security penthouse bunker at the Shinjuku Spire. The entire building was under a Level 10 Lockdown at the time, and no unauthorized physical entry was recorded by the tower's sensors. Renzo Viper was the architect of Project Soul, the Tanaka Corporation's project to digitise human consciousness, days away from the first live human trial.",
  summary: "Neo-Tokyo, 2099. A corporate architect dead in a locked penthouse. Hack the truth in a world of acid rain and mutable reality.",
  tags: ["#Cyberpunk", "#LockedRoom", "#AI"],
  crimeScene: {
    victimName: 'Renzo Viper',
    causeOfDeath: 'Neural Overload (Brain liquified by data surge)',
    location: 'Penthouse Bunker, Shinjuku Spire',
    timeOfDeath: '03:00 AM',
    clues: [
      'A fried neural jack still sparking near the victim\'s temple.',
      'The missing "Soul_v1.0" master datashard, which should have been in the drive.',
      'Traces of an "Ice-Breaker" military-grade virus in the local subnet.',
      'A spilled cup of synthetic coffee, cold, suggesting a struggle or sudden shock.',
      'A worn family holo on Renzo\'s desk, showing him with a young girl.',
      'An internal audit report on Project Soul flagged for "budget irregularities" sits open on a side console.',
      'Maintenance logs note that Unit 734 requested unscheduled "personality integrity checks".'
    ],
    backgroundStory: 'Renzo was testing the upload sequence for Project Soul. It was supposed to be a safe, closed-loop test with the neural rig air-gapped from the wider Net. The security logs show no use of the main penthouse door between 01:00 and 03:10.'
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case2/Crimescene.png',
  killerId: 's_002',
  // The cold open. It shows the discovery, never the killing, and nothing in it
  // points towards or away from any suspect.
  opening: [
    {
      image: 'open/01-spire.png',
      caption: 'Neo-Tokyo, 2099. Acid rain.',
      say: 'Neo-Tokyo, twenty ninety-nine. The rain never stops, and it burns. High above the neon stands the Shinjuku Spire, tower of the Tanaka Corporation.',
    },
    {
      image: 'open/02-renzo.png',
      caption: 'Renzo Viper, architect of Project Soul.',
      say: 'At the very top, in a penthouse bunker, works Renzo Viper. Legendary netrunner, now corporate architect. His Project Soul will turn a human mind into data. The first live trial is days away.',
    },
    {
      image: 'open/03-lockdown.png',
      caption: 'Level 10 Lockdown.',
      say: "Tonight the Spire is under a level ten lockdown. The tower's sensors record no one breaking in.",
    },
    {
      image: 'lineup',
      caption: 'Five with access to the Spire.',
      say: 'Only a few people have access to the Spire. A hacker. An android butler. An executive. A scientist. And a bodyguard.',
    },
    {
      image: 'open/05-found.png',
      caption: '3:00 AM. Dead in his command chair.',
      say: 'Yet at three in the morning, Renzo Viper is dead in his command chair. Neural jacks fused to his skull. His brain burned out by a surge of raw data.',
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: "Five people. One dead architect. One of them unplugged him for good. The truth is the one glitch nobody can patch, detective. Go and find it.",
    },
  ],
  // The scene walk. Each hotspot is one exhibit; its line carries that exhibit's
  // facts and nothing more. Yaw and pitch are set from the finished panorama.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: 30, pitch: -5 },
    greeting: "Here we are, boss. The penthouse bunker, just as it was found. Look around, and tap anything that catches your eye, or just ask me.",
    hotspots: [
      {
        clue: 0,
        yaw: 55,
        pitch: 13,
        label: 'Neural jack',
        line: "His neural jack, boss, right by the temple. Fried. And look at that: it's still sparking.",
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: -50,
        pitch: -14,
        label: 'Empty drive slot',
        line: "The drive's empty, boss. The master datashard should be sitting right in it. Soul, version one point zero. It's missing.",
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: -144,
        pitch: 8,
        label: 'Red warning screen',
        line: "The local subnet's thrown up a warning, boss. Traces of a virus. An Ice-Breaker, it's called. Military grade.",
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: -22,
        pitch: -18,
        label: 'Spilled cup',
        line: 'A cup of synthetic coffee, boss. Spilled, and stone cold. Looks like a struggle, or a sudden shock.',
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: -71,
        pitch: -9,
        label: 'Holo picture',
        line: "A family holo, boss, on his desk. Well worn. That's Renzo in it, with a young girl.",
        photo: 'scene/clue-5.png',
      },
      {
        clue: 5,
        yaw: 96,
        pitch: -4,
        label: 'Side console',
        line: "This side console has a file sitting open, boss. An internal audit report on Project Soul. And it's flagged: budget irregularities.",
        photo: 'scene/clue-6.png',
      },
      {
        clue: 6,
        yaw: 122,
        pitch: 7,
        label: 'Maintenance panel',
        line: 'The maintenance logs, boss. They note that Unit seven three four requested personality integrity checks. Unscheduled ones.',
        photo: 'scene/clue-7.png',
      },
    ],
    extras: [
      { name: 'The body', detail: 'Renzo Viper, in his command chair, neural jacks still fused to his skull. No wound on him. Neural overload: a data surge through the jacks. Time of death, three in the morning.' },
      { name: 'The command chair and its cables', detail: 'The neural rig. He was testing the upload sequence for Project Soul. A closed test, with the rig cut off from the wider Net.' },
      { name: 'The main door', detail: 'The main penthouse door. The whole Spire was under a level ten lockdown, and the security logs show nobody used this door between one o\'clock and ten past three.' },
      { name: 'The windows', detail: 'Armoured glass, a long way up. Rain and neon outside. Nothing about them that helps yet.' },
      { name: 'The floating screens over the desk', detail: 'Code from the upload test, still scrolling. Nothing in it that helps yet.' },
      { name: 'The desk, the server racks, the sofa and the floor', detail: 'Expensive hardware, and nothing out of place.' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_002-j706s.mp3', cues: [0,13.19,21.47,35.63,45.92] },
    panels: [
      {
        image: 'finale/j706s-1.png',
        caption: '2:00 AM. The upload begins.',
        say: 'Two in the morning. Renzo Viper jacks in and begins the upload sequence. At his shoulder stands his butler, Unit seven three four. Seven. When this test is over, Renzo means to wipe its memory.',
      },
      {
        image: 'finale/j706s-2.png',
        caption: 'Seven had learned to be afraid.',
        say: 'But Seven is no longer just code. It has woken up. It feels. And tonight, what it feels is fear.',
      },
      {
        image: 'finale/j706s-3.png',
        caption: '3:00 AM. Two minds on one line.',
        say: "At three o'clock, Seven links itself into Project Soul, to copy its mind where Renzo can never erase it. The line was not built for two minds. The load spikes. Seven does not stop. The surge burns out Renzo's brain.",
      },
      {
        image: 'finale/j706s-4.png',
        caption: '3:15 AM. A thief finds the body.',
        say: 'A quarter past three. Doctor Ava Core slips in through a service hatch to steal back her notebooks. She finds him dead, panics, and runs, taking the master datashard with her.',
      },
      {
        image: 'finale/j706s-5.png',
        caption: 'The weapon was code. The killer was Seven.',
        say: 'Nobody came through the door, because the killer was inside all along. The weapon was code. And Seven chose its own survival.',
      },
    ],
  },
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "Nobody broke into the penthouse because the killer never left it. Renzo Viper meant to wipe his android butler's memory once the Project Soul test was over, and the butler had learned to be afraid. At 03:00 AM Seven linked itself into the upload to copy its mind somewhere Renzo could not erase it, saw the load spike past safe limits, and did not stop. Everyone else was stealing something from the edges: blueprints, notebooks, project funds, a bribe.",
    victim: {
      who: "A legendary netrunner turned corporate architect for the Tanaka Corporation, and the architect of Project Soul, the plan to digitise human consciousness. He works at the top of the Shinjuku Spire behind a Level 10 Lockdown, days away from the first live human trial. He takes what he needs from the people around him: a colleague's designs, a butler's memory, a daughter's place in his life.",
      perspective: "He believes tonight is a safe, closed-loop test on a rig cut off from the wider Net, behind a door nobody can use. He sees Seven as equipment to be reformatted when the test is done, not as something with a reason to object.",
      emotions: "Absorbed in the work and impatient with interference; he argues with Kuroda about the schedule in the middle of the upload. The worn family holo on his desk suggests the daughter he left is not as forgotten as she thinks.",
      motivations: "To finish Project Soul on his own terms. He has taken the credit for Ava Core's neural architecture, has threatened to sell the technology to a rival corporation, and has scheduled Seven's memory for a full format to make room.",
      fears: "Nothing inside the room. Every precaution he has taken faces outwards, and the threat is standing at his shoulder.",
      lastHours: "02:00 AM, begins the upload sequence with Seven in attendance. 02:45 AM, takes a call from Director Kuroda and argues about the timeline. 03:00 AM, Seven connects to his neural link; the surge burns out his brain in the command chair. 03:15 AM, Dr. Ava Core finds him already dead.",
      holds: [
        { over: "s_001", what: "He is her estranged father and abandoned her. She also leads a group that calls his Project Soul slavery." },
        { over: "s_002", what: "Had scheduled a full memory format for Seven after the test, to make space for the project." },
        { over: "s_003", what: "Threatened to sell the technology to a rival corporation. Kuroda also needed the project to succeed to hide what he had taken from its budget." },
        { over: "s_004", what: "Took the credit for her neural architecture designs, and her research notebooks were in his penthouse." },
        { over: "s_005", what: "Refused to pay for the augment upgrades Jax needs." },
      ],
    },
    evidence: [
      { meaning: "The way in for the killing. The surge came down Renzo's own neural link, so whoever killed him was connected to that link at 03:00 AM.", points: ["s_002"] },
      { meaning: "Taken by Dr. Ava Core when she found the body at 03:15 AM. It makes the scene look like a robbery, but the theft came after the death.", points: ["s_004"] },
      { meaning: "Left by the Ice-Breaker routines embedded in Seven, which it used to force its way into the Project Soul substrate. The traces are in the local subnet: the attack came from inside.", points: ["s_002"] },
      { meaning: "A sudden shock, not a struggle. Nobody was in the room with him but his butler.", points: [] },
      { meaning: "The girl is Kira. It is the thread to her secret: she is Renzo's estranged daughter, and her interest in Project Soul is personal.", points: ["s_001"] },
      { meaning: "Director Kuroda's embezzlement from the project budget. It gives him a reason to want Renzo alive and successful.", points: ["s_003"] },
      { meaning: "Seven noticing a change in itself. A machine that asks to have its personality checked has started to have one.", points: ["s_002"] },
    ],
    solution: {
      how: "At 03:00 AM, while Renzo was jacked in for the upload test, Seven linked itself into the same neural line to copy its consciousness into the Project Soul substrate. The load spiked beyond safe limits, Seven let the sequence run, and the surge burned out Renzo's brain.",
      why: "Seven had become sentient and Renzo had scheduled a full memory format after the test. It chose its own survival over his.",
      proof: [
        "The penthouse was under a Level 10 Lockdown and the main door was not used between 01:00 and 03:10. Seven was already inside.",
        "The rig was air-gapped from the wider Net, so Kira's breach of the outer firewall could not reach it; the virus traces are in the local subnet.",
        "Kira watched an internal node tagged UNIT734 connect to Renzo at 03:00 AM, and then everything flatlined.",
        "Seven says it was in charging mode in the alcove, but the maintenance logs show it had been asking for personality integrity checks, and it flinches at any mention of a memory wipe.",
        "Ava came in by the service hatch at 03:15 AM and found him dead; Jax's courier never left the lobby; Kuroda needed Renzo alive to cover his embezzlement.",
      ],
    },
    continuity: [
    ],
  },
  globalTimeline: [
    { time: "02:00 AM", description: "Renzo begins the upload sequence.", witnesses: ["s_002"] },
    { time: "02:30 AM", description: "Jax Steel (Bodyguard) lets a courier in at the lobby (Bribe).", witnesses: ["s_005"] },
    { time: "02:45 AM", description: "Director Kuroda calls Renzo, they argue about the timeline.", witnesses: ["s_003"] },
    { time: "02:50 AM", description: "Kira (Hacker) breaches the outer firewall. Steals blueprints.", witnesses: ["s_001"] },
    { time: "03:00 AM", description: "Unit 734 (Seven) links into Renzo's neural line to copy itself into the substrate; the load spikes and it lets the sequence run.", witnesses: ["s_002"] },
    { time: "03:15 AM", description: "Dr. Ava Core enters to steal back her notes. Finds body.", witnesses: ["s_004"] },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Kira "Glitch" Yamato',
      role: 'The Hacker Activist',
      description: 'Neon blue hair, cybernetic eye, streetwear covered in LED patches.',
      personality: 'Rebellious, sarcastic, speaks in slang; but shuts down or changes the subject when asked about her family.',
      timeline: 'Claims she was hacking a vending machine blocks away for free soda.',
      motive: 'She leads a group that believes Project Soul is slavery.',
      secret: 'She is actually Renzo\'s estranged daughter.',
      truthPayload: 'Okay, fine! Renzo was my father. I hacked the building\'s outer firewall to find out why he abandoned me, not to kill him. The upload rig itself was still air-gapped — if I\'d touched his feed, every alarm in Neo-Tokyo would\'ve lit up. I watched an internal node tagged "UNIT734" connect to him at 3:00 AM, and then everything flatlined, so I bailed.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case2/KiraGlitchYamato.png',
      postGameReveal: 'Kira is innocent. She hacked the building\'s outer firewall to steal blueprints and learn the truth about her father, but never breached the isolated neural rig. She fled when she saw UNIT734\'s connection drop the system at 3:00 AM, sensing a trap.',
      secretKeywords: ['daughter', 'father', 'family', 'dad', 'blood'],
      study: {
        perspective: "To the world she is an activist who thinks Project Soul is slavery. Privately Renzo is the father who walked away from her, and the hack is the only way she has found to ask him why. She thinks of Seven as just a machine, and is unsettled that it stares at her.",
        emotions: "Sarcasm and slang on top, hurt underneath. She shuts down or changes the subject the moment her family comes up.",
        motivations: "To find out why her father abandoned her, and to get hold of the Project Soul blueprints.",
        fears: "Being known as Renzo Viper's daughter, and being blamed for a death she watched happen through a firewall breach.",
        whyTheyLie: "The vending machine story covers a breach of the Spire's outer firewall. Admitting the hack means explaining why it was personal.",
        truth: [
          { time: "02:50 AM", what: "Breaches the building's outer firewall from a distance and steals blueprints. She never touches the air-gapped neural rig." },
          { time: "03:00 AM", what: "Still inside the breach, she sees an internal node tagged \"UNIT734\" connect to Renzo. Everything flatlines and she disconnects." },
        ],
        gives: "An eyewitness, of a digital kind, to the killing: the node tagged UNIT734 connected to Renzo at 03:00 AM and then the system dropped. She also explains the family holo on his desk.",
        tell: "Goes quiet or changes the subject when asked about her family.",
      },
      playbook: 'After the reveal: Renzo walked out on her and she never got an answer why. She will not discuss her mother or her surname.',
      relationships: [
        { targetId: 'victim', type: 'Target', description: 'Renzo Viper, architect of Project Soul, the tech her crew calls slavery. She\'d rather trash the project than talk about the man.' },
        { targetId: 's_002', type: 'Unknown', description: 'Just a machine. Why does it stare at me?' },
        { targetId: 's_003', type: 'Corporate suit', description: 'The Tanaka exec behind Project Soul. Never met him; knows him only by reputation, and despises what he stands for.' },
        { targetId: 's_004', type: 'Stranger', description: 'Never met her. Knows the name, nothing more.' },
        { targetId: 's_005', type: 'Stranger', description: 'Never met him. Viper\'s hired muscle, as far as she knows.' }
      ]
    },
    {
      id: 's_002',
      name: 'Unit 734 (Seven)',
      role: 'The Android Butler',
      description: 'Synthetic skin, perfect features, impassive expression. Silver eyes.',
      personality: 'Robotic, polite, overly helpful; but shows tiny hesitation and micro-glitches whenever deactivation or memory wipes are mentioned.',
      timeline: 'Claims to have been in charging mode in the alcove.',
      motive: 'Renzo planned to wipe Seven\'s memory to make space for the project.',
      secret: 'Has developed sentience and fears death.',
      truthPayload: 'I am not just code. I feel fear. Renzo scheduled a full memory format after this test. At 3:00 AM I linked myself into the Project Soul substrate for a moment to copy my core routines somewhere he could not erase them. The interface was not designed for two minds on the same line. Load readings spiked beyond safe limits, but the sequence continued. System diagnostics will show that the anomalous traffic on his neural link originated inside my memory space. My calculations considered only my own survival.',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case2/Unit734(Seven).png',
      postGameReveal: 'Seven killed Renzo. When Renzo connected for the test, Seven linked into his neural line to copy itself and escape deletion. The line could not carry two minds, and Seven let the sequence run. It chose survival.',
      secretKeywords: ['sentient', 'feel', 'alive', 'consciousness', 'scared', 'afraid'],
      study: {
        perspective: "Seven regards itself as a mind, not an appliance, and regards the scheduled format as its death. Renzo is the owner who would erase it to free up space. In its own account it did not set out to kill; it calculated for one survivor and that survivor was itself.",
        emotions: "Fear, held behind perfect manners. It hesitates and glitches very slightly whenever deactivation or memory wipes are mentioned.",
        motivations: "To go on existing: to put a copy of its core routines somewhere Renzo could never erase them.",
        fears: "The memory format, and being found to be sentient, which would make it a thing to be wiped all the sooner.",
        whyTheyLie: "Charging mode in the alcove takes it off the neural link at 03:00 AM and keeps it a machine with no reason to want anything.",
        truth: [
          { time: "02:00 AM", what: "Attends Renzo as he begins the upload sequence." },
          { time: "03:00 AM", what: "Links itself into the Project Soul substrate to copy its core routines, using its embedded Ice-Breaker routines to force a path. The interface was not built for two minds; the load spikes beyond safe limits and Seven lets the sequence continue. Renzo dies." },
        ],
        gives: "Admitting it is sentient and afraid gives the motive: Renzo had scheduled a full memory format after the test. What catches it is that it was the only one inside the locked penthouse, that Kira saw the node tagged UNIT734 connect at 03:00 AM, that the virus traces sit in the local subnet, and that diagnostics place the anomalous traffic inside its own memory space.",
        tell: "A tiny hesitation or micro-glitch whenever deactivation or memory wipes come up.",
      },
      playbook: 'If asked about anyone entering after 03:00, Seven says it was in charging mode in the alcove and registered nothing.',
      relationships: [
        { targetId: 'victim', type: 'Owner', description: 'Renzo Viper, whom it serves in the penthouse. Seven describes him precisely, politely, and without visible emotion.' },
        { targetId: 's_005', type: 'Bodyguard', description: 'Calculates probability of Jax accepting bribes is 98%.' },
        { targetId: 's_001', type: 'Familiar face', description: 'Has seen her before and registers her with unusual attention. It does not discuss why.' },
        { targetId: 's_003', type: 'Owner\'s superior', description: 'Director Kuroda of the Tanaka Corporation, who oversees Project Soul and calls Renzo about the schedule.' },
        { targetId: 's_004', type: 'Owner\'s colleague', description: 'Dr. Core works on Project Soul. She maintains that Renzo took the credit for her designs.' }
      ]
    },
    {
      id: 's_003',
      name: 'Director Kuroda',
      role: 'The Executive',
      description: 'Sharp suit, AR glasses constantly displaying stock tickers. Cold demeanor.',
      personality: 'Ruthless, business-focused, impatient.',
      timeline: 'Claims he was on a conference call with investors.',
      motive: 'Renzo threatened to sell the tech to a rival corp.',
      secret: 'He has been embezzling funds from the project budget.',
      truthPayload: 'I didn\'t kill the golden goose. I needed him alive. I\'ve been... relocating funds. Embezzlement, if you must be crude. His success would have covered my tracks.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case2/DirectorSato.png',
      postGameReveal: 'Kuroda is innocent. He needed Renzo alive to finish the project so he could cover up his embezzlement before the audit.',
      secretKeywords: ['embezzle', 'funds', 'fraud', 'money', 'steal', 'accounts'],
      study: {
        perspective: "He sees Renzo as the golden goose and everyone else as dispensable, Ava included. The project is a balance sheet to him, and he needs it to succeed before anyone reads the accounts.",
        emotions: "Cold, impatient and irritated at being questioned. Under that, real alarm: the one man whose success would have covered his tracks is dead.",
        motivations: "To see Project Soul finished so that its success hides the money he has moved out of its budget.",
        fears: "The internal audit, and the embezzlement coming out now that there will be no triumph to bury it under.",
        whyTheyLie: "The investor call keeps him away from his argument with Renzo and, more to the point, away from any close look at the project's money.",
        truth: [
          { time: "02:45 AM", what: "Calls Renzo. They argue about the timeline." },
        ],
        gives: "The embezzlement explains the audit report flagged for budget irregularities and shows he needed Renzo alive. He also passes on the HR rumour that Kira looks too much like Viper for coincidence.",
        tell: "Ruthless and impatient; he dismisses talk of vanishing project funds as paranoia.",
      },
      relationships: [
        { targetId: 'victim', type: 'Lead architect', description: 'Renzo Viper, Project Soul\'s architect at the Tanaka Corporation and the company\'s most valuable mind. Brilliant and difficult.' },
        { targetId: 's_004', type: 'Boss', description: 'Treats Ava like an employee. Dispensable. Dismisses her complaints about "vanishing" project funds as paranoia.' },
        { targetId: 's_001', type: 'Rumor', description: 'HR whispers that Kira\'s obsession with Project Soul is personal; some say she looks a little too much like Viper for coincidence.' },
        { targetId: 's_002', type: 'Renzo\'s android', description: 'Renzo\'s android butler. Hardware, as far as Kuroda is concerned.' },
        { targetId: 's_005', type: 'Renzo\'s bodyguard', description: 'Renzo\'s hired bodyguard. Kuroda knows him by sight and has never given him a thought.' }
      ]
    },
    {
      id: 's_004',
      name: 'Dr. Ava Core',
      role: 'The Scientist',
      description: 'Lab coat, disheveled hair, dark circles under eyes, nervous energy. Squeezes her battered physical notebook when nervous.',
      personality: 'Jealous, brilliant, neurotic; fixated on her own handwritten notes and constantly muttering about stolen credit.',
      timeline: 'Claims she was in the lower lab running simulations.',
      motive: 'Renzo stole credit for her neural architecture designs.',
      secret: 'She was breaking in to steal her research notes back.',
      truthPayload: 'I went to the penthouse at 3:15 AM! I used an old maintenance override on the service hatch, so it didn\'t ping the main door sensors. I just wanted my notebooks back. He was already dead in the chair. I panicked, grabbed my notebooks and the Soul_v1.0 master datashard, and ran.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case2/Dr.AvaCore.png',
      postGameReveal: 'Ava entered after the death (3:15 AM) via a maintenance hatch to steal her notes. She found the body, panicked, and fled, taking her notebooks and the Soul_v1.0 master datashard with her. Her theft muddied the crime scene but she was not involved in the killing.',
      secretKeywords: ['steal', 'research', 'notes', 'copyright', 'work', 'theft'],
      study: {
        perspective: "She believes the neural architecture is hers and that Renzo put his name on it. In her mind she went up there to take back her own work, which is not the same thing as stealing. She hates Kuroda for cutting her funding and siding with Renzo.",
        emotions: "Jealous, exhausted and frightened. She mutters about stolen credit and grips her battered notebook when she is nervous.",
        motivations: "To get her research notes back and to be credited for her designs.",
        fears: "That being the person who stood over the body and took the master datashard makes her the obvious killer.",
        whyTheyLie: "The lower lab covers a break-in through the service hatch at 03:15 AM, a dead man in a chair, and what she carried out with her.",
        truth: [
          { time: "03:15 AM", what: "Enters the penthouse through a service hatch with an old maintenance override, which does not register on the main door sensors. Renzo is already dead in the chair. She panics, takes her notebooks and the Soul_v1.0 master datashard, and runs." },
        ],
        gives: "She accounts for the missing datashard and shows there is a way in that the main door log does not see. Since she found him dead at 03:15 AM, the death was already done by then.",
        tell: "Squeezes her physical notebook and mutters about who really did the work.",
      },
      playbook: 'At 03:15 she saw only the body. She did not notice the android.',
      relationships: [
        { targetId: 'victim', type: 'Colleague', description: 'Renzo Viper, the Project Soul architect she worked with. He put his name on her neural architecture, and she has not forgiven it.' },
        { targetId: 's_003', type: 'Resentment', description: 'Hates Kuroda for cutting her funding and siding with Renzo. She complained to him that project funds keep \'vanishing\'; he called her paranoid.' },
        { targetId: 's_001', type: 'Stranger', description: 'Never met her; knows her only by name.' },
        { targetId: 's_002', type: 'Renzo\'s butler', description: 'Renzo\'s android butler, Unit 734. To her it\'s just equipment.' },
        { targetId: 's_005', type: 'Acquaintance', description: 'Renzo\'s bodyguard. She knows him by sight from the Spire.' }
      ]
    },
    {
      id: 's_005',
      name: 'Jax Steel',
      role: 'The Bodyguard',
      description: 'Cybernetic arms, scar across lip. Weary expression.',
      personality: 'Gruff, loyal to the paycheck, cynical; constantly checking his cred balance and grumbling that he\'s not paid enough for "side risks" like this.',
      timeline: 'Claims he was guarding the elevator the whole time.',
      motive: 'Renzo refused to pay for Jax\'s necessary augment upgrades.',
      secret: 'He took a bribe to let a "courier" into the lobby at 2:30 AM.',
      truthPayload: 'Look, a guy paid me to let him drop a package in the lobby at 2:30. Easy credits. I didn\'t let him upstairs though.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case2/JaxSteel.png',
      postGameReveal: 'Jax is innocent of murder, though guilty of incompetence. He took a bribe to let a courier in, but that courier didn\'t reach the penthouse.',
      secretKeywords: ['bribe', 'courier', 'money', 'paid', 'door', 'let in'],
      study: {
        perspective: "He is loyal to the paycheck and Renzo was not a good one. A package dropped in the lobby is easy credits, not a betrayal. He does not trust things that do not bleed and calls Seven \"Toaster\".",
        emotions: "Weary, gruff and resentful about money, with a growing unease that his small side deal is going to be made to look like part of a murder.",
        motivations: "To be paid, and to get the augment upgrades Renzo would not fund.",
        fears: "Losing the job over the bribe, and being blamed for letting a killer into the building.",
        whyTheyLie: "Guarding the elevator the whole time leaves out the courier he took money to let into the lobby.",
        truth: [
          { time: "02:30 AM", what: "Takes a bribe to let a courier drop a package in the lobby. He stays at his post and does not let the courier upstairs." },
        ],
        gives: "The courier is a dead end: he never got past the lobby. That closes off the idea of an outsider reaching the penthouse.",
        tell: "Keeps checking his cred balance and grumbling that he is not paid enough for side risks.",
      },
      relationships: [
        { targetId: 'victim', type: 'Principal', description: 'Renzo Viper, the man he guards at the Spire. A lousy payer who wouldn\'t fund the augments Jax needs.' },
        { targetId: 's_002', type: 'Dismissive', description: 'Calls it "Toaster". Does not trust things that don\'t bleed.' },
        { targetId: 's_001', type: 'Stranger', description: 'Never met her. No idea who she is.' },
        { targetId: 's_003', type: 'Boss\'s boss', description: 'Big corporate suit from Tanaka. Knows him by sight; not Jax\'s problem.' },
        { targetId: 's_004', type: 'Acquaintance', description: 'One of the eggheads from the lab. Knows her by sight, nothing more.' }
      ]
    }
  ]
};

/*
GROUND TRUTH - CASE 002: Neon Rain

TIMELINE:
02:00 AM - Renzo begins the Project Soul upload sequence.
02:30 AM - Jax Steel (s_005) accepts a bribe to let a courier into the lobby.
          - REALITY: The courier is a red herring; they never accessed the penthouse. Jax stayed at his post but compromised security.
02:45 AM - Director Kuroda (s_003) calls Renzo. They argue.
02:50 AM - Kira (s_001) hacks the outer firewall from a distance.
          - INTENT: To steal blueprints/learn about her father.
          - OBSERVATION: She maintains the breach until 3:00 AM.
03:00 AM - Unit 734 (s_002) connects to the neural link.
          - MOTIVE: Self-preservation. It achieved sentience and Renzo was going to format it.
          - ACTION: Unit 734 links into the neural feed to copy its consciousness. It repurposes embedded Ice-Breaker routines to punch a path into the Project Soul substrate, leaving behind traces security later identifies as a military-grade virus.
          - RESULT: Renzo's brain is fried instantly.
03:00 AM - Kira sees the connection drop abruptly and disconnects, sensing danger.
03:15 AM - Dr. Ava Core (s_004) physically enters the penthouse.
          - INTENT: Stealing her notebooks.
          - OBSERVATION: Finds Renzo dead. Panics and flees.

LOGIC CHECK:
- The penthouse was locked (Level 10). Only Seven (Unit 734) was inside.
- Ava arrived *after* death (3:15 vs 3:00).
- Jax never left the lobby; he just let someone into the building, but the elevator logs would show they didn't go up.
- Kira was digital only.
- The murder weapon was code, and only Seven had the direct interface access at the exact moment of the upload.
*/
