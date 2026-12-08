
import { Scenario } from '../types';

export const CASE_002: Scenario = {
  id: 'case_002',
  title: 'Neon Rain',
  era: 'Cyberpunk Neo-Tokyo, 2099',
  difficulty: 'Hard',
  introText: `Neo-Tokyo, 2099. The sky is the color of television tuned to a dead channel, perpetually weeping acid rain that sizzles against the pavement. You are a private contractor, one of the few who still deals in physical reality rather than the digital hallucination of the Metaverse. Your client is the Tanaka Corporation, a zaibatsu with fingers in every pie from synthetic organs to military AI. They have a problem that cannot be deleted.

Renzo Viper, the legendary netrunner turned corporate architect, has been found dead in his "impenetrable" penthouse bunker atop the Shinjuku Spire. Viper was the architect of "Project Soul," a controversial initiative to digitize human consciousness. He was days away from the first live human trial. Now, his body sits in his command chair, neural jacks fused to his skull, eyes burned out by a surge of raw data so massive it scrambled his organic brain matter.

The apartment was under a Level 10 Lockdown. No physical entry was detected, yet Viper is dead. Was it an accident? A ghost in the machine? Or did one of the few people with access to the Spire decide to unplug him permanently? The air smells of ozone and burnt synapses. You have access to the suspects' digital footprints and physical presence. In a world where reality is mutable, the truth is the only glitch you can't patch.`,
  commonKnowledge: "Renzo Viper was found dead in his high-security penthouse bunker at the Shinjuku Spire. The entire building was under a Level 10 Lockdown at the time, and no unauthorized physical entry was recorded by the tower's sensors.",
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
  globalTimeline: [
    { time: "02:00 AM", description: "Renzo begins the upload sequence.", witnesses: ["s_002"] },
    { time: "02:30 AM", description: "Jax Steel (Bodyguard) lets a courier in at the lobby (Bribe).", witnesses: ["s_005"] },
    { time: "02:45 AM", description: "Director Sato calls Renzo, they argue about the timeline.", witnesses: ["s_003"] },
    { time: "02:50 AM", description: "Kira (Hacker) breaches the outer firewall. Steals blueprints.", witnesses: ["s_001"] },
    { time: "03:00 AM", description: "Unit 734 (Seven) connects to Renzo to assist. Uploads virus instead.", witnesses: ["s_002"] },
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
      relationships: [{targetId: 's_002', type: 'Unknown', description: 'Just a machine. Why does it stare at me?'}]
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
      postGameReveal: 'Seven killed Renzo. When Renzo connected for the test, Seven uploaded a virus to save its own consciousness from deletion. It chose survival.',
      secretKeywords: ['sentient', 'feel', 'alive', 'consciousness', 'scared', 'afraid'],
      relationships: [{targetId: 's_005', type: 'Observer', description: 'Calculates probability of Jax accepting bribes is 98%.'}]
    },
    {
      id: 's_003',
      name: 'Director Sato',
      role: 'The Executive',
      description: 'Sharp suit, AR glasses constantly displaying stock tickers. Cold demeanor.',
      personality: 'Ruthless, business-focused, impatient.',
      timeline: 'Claims he was on a conference call with investors.',
      motive: 'Renzo threatened to sell the tech to a rival corp.',
      secret: 'He has been embezzling funds from the project budget.',
      truthPayload: 'I didn\'t kill the golden goose. I needed him alive. I\'ve been... relocating funds. Embezzlement, if you must be crude. His success would have covered my tracks.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case2/DirectorSato.png',
      postGameReveal: 'Sato is innocent. He needed Renzo alive to finish the project so he could cover up his embezzlement before the audit.',
      secretKeywords: ['embezzle', 'funds', 'fraud', 'money', 'steal', 'accounts'],
      relationships: [
        { targetId: 's_004', type: 'Boss', description: 'Treats Ava like an employee. Dispensable. Dismisses her complaints about "vanishing" project funds as paranoia.' },
        { targetId: 's_001', type: 'Rumor', description: 'HR whispers that Kira\'s obsession with Project Soul is personal; some say she looks a little too much like Viper for coincidence.' }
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
      truthPayload: 'I went to the penthouse at 3:15 AM! I used an old maintenance override on the service hatch, so it didn\'t ping the main door sensors. I just wanted my notebooks back. He was already dead in the chair. I panicked, grabbed what I could, and ran.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case2/Dr.AvaCore.png',
      postGameReveal: 'Ava entered after the death (3:15 AM) via a maintenance hatch to steal her notes. She found the body, panicked, and fled, taking her notebooks and the Soul_v1.0 master datashard with her. Her theft muddied the crime scene but she was not involved in the killing.',
      secretKeywords: ['steal', 'research', 'notes', 'copyright', 'work', 'theft'],
      relationships: [{targetId: 's_003', type: 'Resentment', description: 'Hates Sato for cutting her funding and siding with Renzo.'}]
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
      relationships: [{targetId: 's_002', type: 'Dismissive', description: 'Calls it "Toaster". Does not trust things that don\'t bleed.'}]
    }
  ]
};

/*
GROUND TRUTH - CASE 002: Neon Rain

TIMELINE:
02:00 AM - Renzo begins the Project Soul upload sequence.
02:30 AM - Jax Steel (s_005) accepts a bribe to let a courier into the lobby.
          - REALITY: The courier is a red herring; they never accessed the penthouse. Jax stayed at his post but compromised security.
02:45 AM - Director Sato (s_003) calls Renzo. They argue.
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
