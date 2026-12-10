
import { Scenario } from '../types';

export const CASE_007: Scenario = {
  id: 'case_007',
  title: 'The Silicon Silence',
  era: 'San Francisco, 2024',
  difficulty: 'Medium',
  introText: `San Francisco, 2024. The fog rolls over the Golden Gate Bridge, but in Silicon Valley, the only thing thicker than the fog is the ambition. You are standing in the underground parking garage of "Nebula Corp," the world's leading AI startup. The air is sterile, smelling of electric charging stations and unwashed hoodies.

Miles Thorne, the visionary CEO of Nebula and the "poster boy of the singularity," has been found dead inside the prototype of his new autonomous vehicle, the "Nebula Pod." The car is locked from the inside. The windows are bulletproof. Miles is slumped in the passenger seat with his face blue.

The official cause of death is suffocation—the car's climate control system sucked out all the oxygen. But the Nebula Pod is unhackable. Or so they claimed. Miles was about to announce a breakthrough that would make human coding obsolete. Did his own creation turn on him? Or did one of the people he stepped on to get to the top find a way to override the ultimate safety feature?`,
  commonKnowledge: "Miles Thorne, CEO of Nebula Corp, was found dead inside the Nebula Pod prototype in the company garage. The vehicle was found sealed, and initial reports indicated the air supply system had malfunctioned, leading to oxygen deprivation.",
  summary: "San Francisco, 2024. An AI visionary suffocated in his unhackable car. Debug the code of ambition in the foggy heart of Silicon Valley.",
  tags: ["#Tech", "#SiliconValley", "#AutonomousVehicle"],
  crimeScene: {
    victimName: 'Miles Thorne',
    causeOfDeath: 'Asphyxiation (Oxygen deprivation)',
    location: 'Nebula Pod Prototype, Parking Garage',
    timeOfDeath: '11:00 PM',
    clues: [
      'A USB drive found in the cup holder containing an offline backup of the pod\'s safety-system code and recent patches.',
      'The car\'s internal logs show a "Manual Override" at 10:55 PM, issued by the system master account "NEBULA_ROOT" from a device on Nebula\'s secure internal admin network.',
      'A forensic report notes deep scratches around the pod\'s emergency door-release handle. The logs show no corresponding "manual release" event, suggesting the mechanism failed.',
      'A text message from Elena at 10:12 PM on his phone: "We need to talk. Now."',
      'The internal server logs show a partially rolled-back safety-system update labeled "DOOR_RELEASE_FAILSAFE_PATCH", initiated at 10:30 PM.',
      'On Miles\' laptop, there is an unsent email draft to the board titled "Data breach & illegal sale of user data".',
      'Near a concrete pillar facing the pod, investigators found a camera lens cap.'
    ],
    backgroundStory: 'Miles was known for his "crunch culture" management style and had recently fired half the board.'
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case7/Crimescene.jpeg',
  killerId: 's_002',
  // The cold open. It shows the discovery, never the killing, and nothing in it
  // points towards or away from any suspect.
  opening: [
    {
      image: 'open/01-fog.png',
      caption: 'San Francisco, 2024. Fog.',
      say: 'San Francisco, twenty twenty-four. Fog rolls in over the Golden Gate. But in this town, the only thing thicker than the fog is ambition.',
    },
    {
      image: 'open/02-miles.png',
      caption: 'Miles Thorne, CEO of Nebula Corp.',
      say: "Miles Thorne runs Nebula Corp, the world's leading A.I. startup. He is about to announce a breakthrough that will make human coding obsolete.",
    },
    {
      image: 'open/03-pod.png',
      caption: 'The Nebula Pod. Unhackable.',
      say: 'Down in the company garage waits his newest creation. The Nebula Pod, a car that drives itself. Bulletproof windows. Unhackable. Or so they claim.',
    },
    {
      image: 'lineup',
      caption: 'Five people in his orbit.',
      say: 'Around him, five people. His lead engineer. His co-founder. A tech journalist. His brother. And a security guard.',
    },
    {
      image: 'open/05-found.png',
      caption: 'Dead in a locked car.',
      say: 'Tonight, Miles Thorne is found in the passenger seat of the pod, dead. The car is locked from the inside. Its climate control has sucked out all the oxygen.',
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'Did his own creation turn on him? Or did somebody override it? Five people. One of them did it. Go and debug this one, detective.',
    },
  ],
  // The scene walk. Each hotspot is one exhibit; its line carries that exhibit's
  // facts and nothing more. Yaw and pitch are set from the finished panorama.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: 8, pitch: -6 },
    greeting: "Here we are, boss. Nebula's garage, and the pod itself. Look around, and tap anything that catches your eye, or just ask me.",
    hotspots: [
      {
        clue: 0,
        yaw: -6,
        pitch: -13,
        label: 'USB drive',
        line: "A USB drive, boss, sitting in the cup holder. It holds an offline backup of the pod's safety-system code, and the recent patches to it.",
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: -13,
        pitch: -4,
        label: 'Dashboard screen',
        line: "The pod's own logs, boss, up on the dash. A manual override at five to eleven that night. Issued by the system master account, Nebula Root, from a device on Nebula's secure internal admin network.",
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: 36,
        pitch: -10,
        label: 'Door-release handle',
        line: 'Forensics flagged this, boss. Deep scratches all round the emergency door-release handle. But the logs show no manual release event to go with them. That suggests the mechanism failed.',
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: -122,
        pitch: -25,
        label: 'His phone',
        line: "His phone, boss. There's a text on it from Elena, sent at twelve minutes past ten that night. It says: we need to talk. Now.",
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: 90,
        pitch: 5,
        label: 'Wall terminal',
        line: "This terminal reads Nebula's internal server logs, boss. They show a safety-system update, partly rolled back. It's labelled door release failsafe patch, and it was started at half past ten that night.",
        photo: 'scene/clue-5.png',
      },
      {
        clue: 5,
        yaw: -156,
        pitch: -21,
        label: 'Laptop',
        line: "Miles's laptop, boss. There's an email draft on it, never sent, addressed to the board. The title: data breach and illegal sale of user data.",
        photo: 'scene/clue-6.png',
      },
      {
        clue: 6,
        yaw: -83,
        pitch: -57,
        label: 'Lens cap',
        line: 'By this concrete pillar, boss, the one facing the pod: a lens cap, off a camera. The investigators found it lying right here.',
        photo: 'scene/clue-7.png',
      },
    ],
    extras: [
      { name: 'The body', detail: 'Miles Thorne, CEO of Nebula Corp, slumped in the passenger seat of the pod, his face blue. No wound on him. Asphyxiation: oxygen deprivation. Time of death, eleven at night.' },
      { name: 'The pod', detail: "The Nebula Pod, the prototype of his new self-driving car. It was found sealed, locked from the inside, and its windows are bulletproof. First reports say the air supply system malfunctioned. The door has been opened since to get to him." },
      { name: 'The folding table', detail: "The forensic team's table. His laptop and his phone are laid out on it." },
      { name: 'The charging posts', detail: 'Electric car chargers along the wall. Nothing about them that helps yet.' },
      { name: 'The steel door and the ramp', detail: 'A steel door in the wall, shut, and the ramp up to the street. Nothing about them that helps yet.' },
      { name: 'The police tape, the pillars, the lights and the floor', detail: "A company parking garage, taped off. Concrete, strip lights and old oil stains. Nothing out of place." },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_007-y32az.mp3', cues: [0,10.8,20.14,29.54,39.6,47.43] },
    panels: [
      {
        image: 'finale/y32az-1.png',
        caption: '10:15 PM. Through the glass.',
        say: "A quarter past ten. Elena Vance confronts Miles through the pod's window. He knows she sells user data to the government. He will lock her out, and go public.",
      },
      {
        image: 'finale/y32az-2.png',
        caption: '10:30 PM. A bug, quietly patched.',
        say: "Half past ten. Upstairs, Dev Patel patches in secret. His bug can jam the pod's emergency door release, and he wants it gone before launch.",
      },
      {
        image: 'finale/y32az-3.png',
        caption: '10:45 PM. A lens behind the pillar.',
        say: 'A quarter to eleven. Sarah Jenkins, trespassing for a scoop, shoots from behind a pillar and drops her lens cap. The guard is dozing.',
      },
      {
        image: 'finale/y32az-4.png',
        caption: '10:55 PM. NEBULA_ROOT.',
        say: 'Five to eleven. From her office, Elena logs in as Nebula Root, the master key only she and Miles hold. She overrides the climate control. The pod drains its air.',
      },
      {
        image: 'finale/y32az-5.png',
        caption: 'The release never opens.',
        say: "Miles claws at the emergency release. Dev's bug holds it shut. By eleven o'clock, he is dead.",
      },
      {
        image: 'finale/y32az-6.png',
        caption: 'Two master keys. One was in the pod.',
        say: 'The pod was never hacked. It obeyed. Two people held the master key. One was locked inside. The other was Elena Vance.',
      },
    ],
  },
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "The Nebula Pod was never hacked; it did what its master account told it to. Miles Thorne had found out that his co-founder was selling user data to the government and told her he would lock her out and go public. Forty minutes later Elena Vance logged in as NEBULA_ROOT from her office and had the pod drain its own air, and an engineer's unpatched bug kept the emergency release from opening.",
    victim: {
      who: "The visionary CEO of Nebula Corp, the 'poster boy of the singularity', known for a crunch-culture management style. He has recently fired half the board and is about to announce a breakthrough that would make human coding obsolete.",
      perspective: "He believes the company is his and that he is the one holding the cards. He has the evidence against Elena drafted to the board and thinks telling her so settles it. He reminds her himself that only the two of them hold the master override codes.",
      emotions: "Confident and unyielding. He hears Elena out through the pod's window and does not move.",
      motivations: "To launch the pod, to take sole control of Nebula, and to cut out the co-founder who has been selling user data behind his back.",
      fears: "None that the file shows. He sits alone inside a sealed car that answers to the person he has just threatened.",
      lastHours: "10:00 PM, enters the garage to test the pod alone. 10:12 PM, receives Elena's text: 'We need to talk. Now.' 10:15 PM, argues with her through the car window and tells her he will lock her out and go public. 10:55 PM, the climate control is overridden; he claws at the emergency door release and it does not open. 11:00 PM, he is dead.",
      holds: [
        { over: "s_001", what: "Stole Dev's code and claimed it was AI-generated." },
        { over: "s_002", what: "Was forcing her out of the company she helped build, knew she was selling user data to the government, and threatened to lock her out and go public." },
        { over: "s_003", what: "Sued her for libel and ruined her career." },
        { over: "s_004", what: "His brother, and the one who inherits the company if Miles dies. The file gives nothing Miles held over him." },
        { over: "s_005", what: "Fired him yesterday, effective tomorrow." },
      ],
    },
    evidence: [
      { meaning: "Shows the pod's safety system had recently been patched. It leads to Dev's door-release bug. The file never says who left the drive in the cup holder.", points: ["s_001"] },
      { meaning: "The killing itself. The override was issued by the master account from inside Nebula's admin network, and only Miles and Elena held that account.", points: ["s_002"] },
      { meaning: "Miles tried to get out by hand and the emergency release did not work. That is Dev's bug, not a second attacker.", points: ["s_001"] },
      { meaning: "Elena was urgently after Miles less than an hour before he died, which contradicts her board dinner and leads to the 10:15 PM confrontation.", points: ["s_002"] },
      { meaning: "Dev's remote session at 10:30 PM: his attempt to fix the door-release bug before launch. It is twenty-five minutes before the override and a different kind of access.", points: ["s_001"] },
      { meaning: "Miles had found out about the sale of user data and was about to tell the board. It is the motive for whoever was doing the selling.", points: ["s_002"] },
      { meaning: "Sarah Jenkins was hiding behind the pillar taking photographs at 10:45 PM. She was trespassing, not killing.", points: ["s_003"] },
    ],
    solution: {
      how: "At 10:55 PM Elena Vance, in her office, logged in as NEBULA_ROOT and overrode the pod's climate control remotely so that it drew out the oxygen. Miles tried the emergency door release, which failed because of Dev's bug, and he was dead by 11:00 PM.",
      why: "Miles was forcing her out of the company she helped build. He had discovered she was selling user data to the government and told her at 10:15 PM that he would lock her out and go public.",
      proof: [
        "The pod's log shows a manual override at 10:55 PM from NEBULA_ROOT, on Nebula's secure internal admin network.",
        "Elena herself says only she and Miles hold the master override codes, and Miles was locked inside the pod.",
        "Her text at 10:12 PM and the unsent email to the board show the quarrel and what it was about.",
        "Marcus saw a glow in her office and heard her slam her tablet down at about 10:55 PM, when she claims to have been at a board dinner.",
        "Dev's access at 10:30 PM was a patch, and he does not have the master account; his bug explains the failed release and the scratches, not the override.",
        "Sarah was behind a pillar with a camera and Kenji was asleep at the front desk; neither holds the master account the log names.",
      ],
    },
    continuity: [
      "What Dev did at 10:30 PM is described three ways: the timeline says he accessed the car logs 'to delete his mistake', his post-game reveal says he was 'hacking the car logs to cover up his bug', and his admission and the ground-truth notes say he was patching the bug.",
      "The server logs show the failsafe patch as 'partially rolled-back', but nothing in the file says who rolled it back or why.",
      "Sarah says she was shooting at 10:45 PM 'when the pod lights came on', though Miles had been in the pod since 10:00 PM.",
      "Kenji's story places him at the front desk, yet he is the timeline's witness to a figure sneaking behind a pillar in the garage at 10:45 PM; nothing says how he saw it from there.",
    ],
  },
  globalTimeline: [
    { time: "10:00 PM", description: "Miles enters the garage to test the Pod alone.", witnesses: ["s_005"] },
    { time: "10:15 PM", description: "Elena (Co-founder) argues with Miles through the car window.", witnesses: ["s_002"] },
    { time: "10:30 PM", description: "Dev (Engineer) remotely accesses the car logs to delete his mistake.", witnesses: [] },
    { time: "10:45 PM", description: "A figure sneaks behind a pillar in the garage.", witnesses: ["s_005"] },
    { time: "10:55 PM", description: "Elena uses her master key code to override the climate control remotely.", witnesses: [] },
    { time: "11:00 PM", description: "Miles dies.", witnesses: [] }
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Dev Patel',
      role: 'Lead Engineer',
      description: 'Hoodie, tired eyes, Red Bull can in hand.',
      personality: 'Nervous, brilliant, burnt out; keeps muttering about how busy he has been fixing bugs.',
      timeline: 'Claims he was coding at his desk upstairs.',
      motive: 'Miles stole Dev\'s code and claimed it was AI-generated.',
      secret: 'He accidentally introduced a bug in the pod\'s safety protocol that sometimes disables the emergency door-release.',
      truthPayload: 'I introduced a bug! The safety protocol sometimes disabled the emergency door-release. I was remote-patching it at 10:30 to cover my tracks before the launch, but I swear I wasn\'t in the system at 10:55 when that Manual Override hit, and I don\'t even have the master override account "NEBULA_ROOT".',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case7/DevPatel.png',
      postGameReveal: 'Dev is innocent. He was hacking the car logs to cover up his bug that trapped Miles, but he didn\'t kill him.',
      secretKeywords: ['bug', 'error', 'code', 'mistake', 'glitch', 'patch'],
      study: {
        perspective: "He sees himself as the person who actually built the thing Miles took the credit for. The bug is his own mistake, and he has been trying to get it fixed quietly before anyone learns it was there.",
        emotions: "Burnt out and jumpy. Resentment about the stolen code, and a growing horror that his bug is the reason Miles could not get out.",
        motivations: "To patch the door-release bug before launch and keep his name off it.",
        fears: "That the failed emergency release makes him responsible for the death. Being blamed for an override he had no rights to issue.",
        whyTheyLie: "Coding at his desk upstairs is nearly true. What he leaves out is what he was coding: a remote patch at 10:30 PM to cover a safety bug he introduced.",
        truth: [
          { time: "10:30 PM", what: "Remotely accesses the pod's systems to patch the bug that sometimes disables the emergency door release." },
          { time: "10:55 PM", what: "Not in the system when the manual override is issued. He does not have the NEBULA_ROOT account." },
        ],
        gives: "The reason Miles could not escape: a bug that disables the emergency door release, which explains the scratched handle and the half-finished failsafe patch. He also establishes that the override needed the master account, which he does not hold.",
        tell: "Keeps muttering about how busy he has been fixing bugs.",
      },
      playbook: 'Dev knows Marcus has been crashing in the office and doubts the Ibiza story. He says so only if asked directly where Marcus really is.',
      relationships: [
        { targetId: 'victim', type: 'Boss', description: 'Nebula\'s CEO and his boss. Ran the place on crunch culture and passed Dev\'s code off as AI-generated. Dev resented him; now he\'s just rattled.' },
        { targetId: 's_002', type: 'Boss', description: 'Thinks Elena is the only sane one left and keeps pestering her to sign off his safety-patch for a "bug".' },
        { targetId: 's_003', type: 'Stranger', description: 'Never met her. Knows her only as the journalist Miles sued for libel.' },
        { targetId: 's_004', type: 'Friend', description: 'Miles\'s brother. Keeps hitting Dev up for cash. There is more about Marcus that he keeps private: before saying anything further about him, he consults memory.' },
        { targetId: 's_005', type: 'Night guard', description: 'The guard on the front desk at night. Dev works late a lot, so they nod to each other as he passes.' }
      ]
    },
    {
      id: 's_002',
      name: 'Elena Vance',
      role: 'The Co-Founder',
      description: 'Power suit, sharp bob cut, icy demeanor.',
      personality: 'Calculated, ambitious, ruthless.',
      timeline: 'Claims she was at a board dinner.',
      motive: 'Miles was forcing her out of the company she helped build.',
      secret: 'She has been secretly selling user data to the government.',
      truthPayload: 'I sell data to the NSA. Miles found out and threatened to expose me. I was there at 10:15 trying to reason with him. He reminded me that only he and I have the master override codes for the pod. He said if I didn\'t stop, he\'d lock me out and go public.',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case7/ElenaVance.png',
      postGameReveal: 'Elena is the killer. She used her exclusive admin access ("NEBULA_ROOT") to suffocate him in the pod. She knew Dev\'s bug might prevent him from escaping manually.',
      secretKeywords: ['data', 'sell', 'government', 'nsa', 'privacy'],
      study: {
        perspective: "She regards Nebula as the company she built and Miles as the man taking it from her. The data deals are, in her view, business she handled personally; his threat to go public left her one window in which her access still worked.",
        emotions: "Icy control. Marcus heard the one crack in it: a tablet slammed down in her office at five to eleven.",
        motivations: "To keep her place in the company and keep the government data sales from reaching the board.",
        fears: "Exposure of the data sales and being locked out. In the room, the log line that names an account only two people held.",
        whyTheyLie: "A board dinner puts her out of the building. It hides both the confrontation at the pod at 10:15 PM and her presence in her office at 10:55 PM.",
        truth: [
          { time: "10:12 PM", what: "Texts Miles: 'We need to talk. Now.'" },
          { time: "10:15 PM", what: "Argues with him through the pod's window. He knows about the data sales and threatens to lock her out and go public. She leaves the garage." },
          { time: "10:55 PM", what: "In her office, uses the NEBULA_ROOT master account to override the pod's climate control remotely. She slams her tablet down and leaves the building." },
        ],
        gives: "Admitting the data sales gives the detective the motive and the quarrel at 10:15 PM, and she states herself that only she and Miles hold the master override codes. What catches her is the log: the 10:55 PM override came from NEBULA_ROOT on the internal admin network, Miles was locked inside the pod, and Marcus puts her in her office at that minute.",
        tell: "Insists on handling all 'sensitive data' and government partnership deals personally.",
      },
      relationships: [
        { targetId: 'victim', type: 'Co-founder', description: 'They built Nebula together. He took the spotlight, and lately he was pushing her out of the company she helped build. In public she mourns a partner.' },
        { targetId: 's_001', type: 'Tool', description: 'Uses Dev\'s skills but despises his weakness. He keeps pestering her to sign off a safety patch; she hasn\'t. Handles all "sensitive data" deals personally.' },
        { targetId: 's_003', type: 'Enemy', description: 'Thinks Sarah twists their government partnerships into wild privacy-conspiracy headlines.' },
        { targetId: 's_004', type: 'Partner\'s brother', description: 'Miles\'s brother, charming and idle. He is the one who inherits the company if anything happens to Miles.' },
        { targetId: 's_005', type: 'Night guard', description: 'One of the building\'s guards. She barely registers him.' }
      ]
    },
    {
      id: 's_003',
      name: 'Sarah Jenkins',
      role: 'Tech Journalist',
      description: 'Disheveled, holding a voice recorder, cynical.',
      personality: 'Nosy, aggressive, truth-seeker.',
      timeline: 'Claims she was interviewing a source at a coffee shop.',
      motive: 'Miles sued her for libel and ruined her career.',
      secret: 'She was trespassing in the garage to photograph the prototype.',
      truthPayload: 'I snuck in! I was taking photos from behind a pillar at 10:45 when the pod lights came on and I dropped my lens cap. I wanted the scoop on the pod\'s failure.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case7/SarahJenkins.png',
      postGameReveal: 'Sarah is innocent. She was innocent of murder. She was hiding in the garage taking photos for her exposé.',
      secretKeywords: ['trespass', 'photos', 'spy', 'garage', 'sneak'],
      study: {
        perspective: "She believes Nebula is hiding secret data deals behind talk of 'government partnerships' and that Miles ruined her for getting close. Breaking in is, to her, the only way left to do her job.",
        emotions: "Cynical and combative, with an old grudge about the libel suit. Uneasy that she was hiding a few yards from a man as he died.",
        motivations: "To get the scoop on the pod and rebuild the career Miles's lawsuit destroyed.",
        fears: "Being charged with trespass, or worse, being the stranger found in the garage with a motive.",
        whyTheyLie: "A source at a coffee shop keeps her out of the garage, where she had no right to be.",
        truth: [
          { time: "10:45 PM", what: "Sneaks into the garage and hides behind a concrete pillar facing the pod to take photographs. She drops her lens cap." },
        ],
        gives: "The lens cap by the pillar is hers. She was in the garage with a camera, taking pictures, at 10:45 PM; her suspicions about secret government data deals point towards Elena.",
        tell: "Nosy and aggressive; she asks more questions than she answers.",
      },
      playbook: 'She has used Kenji\'s dozing to slip past security.',
      relationships: [
        { targetId: 'victim', type: 'Nemesis', description: 'The CEO who sued her for libel and ruined her career. She was sure he was hiding something. She won\'t pretend to mourn him.' },
        { targetId: 's_001', type: 'Stranger', description: 'Knows him only by name, as Nebula\'s lead engineer. Has never spoken to him.' },
        { targetId: 's_002', type: 'Enemy', description: 'Believes Nebula is hiding secret data deals behind vague talk of "government partnerships", and blames Elena as the polished public face who stonewalls her questions.' },
        { targetId: 's_004', type: 'Stranger', description: 'Never met him. Knows him only by reputation, as Miles\'s playboy brother.' },
        { targetId: 's_005', type: 'Informant', description: 'Kenji sells her tips, and he\'s notorious for dozing off on night shifts. There is more to their dealings that she keeps private: before saying anything further about him, she consults memory.' }
      ]
    },
    {
      id: 's_004',
      name: 'Marcus Thorne',
      role: 'The Brother',
      description: 'Casual wear, expensive watch, carefree smile.',
      personality: 'Lazy, entitled, charming.',
      timeline: 'Claims he was partying in Ibiza (via video call with a suspiciously static background).',
      motive: 'He inherits the company if Miles dies.',
      secret: 'He is not actually in Ibiza; he is broke and squatting in the office.',
      truthPayload: 'I\'m not in Ibiza. I\'m broke! I\'ve been sleeping in the server room. I was there all night. Around 10:55 I saw a glow from Elena\'s office window and heard her slam her tablet down. She left the building right after.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case7/MarcusThorne.png',
      postGameReveal: 'Marcus is innocent. He lied about his location because he is ashamed of being broke. He witnessed Elena\'s anger at the time of the murder.',
      secretKeywords: ['broke', 'money', 'squatting', 'office', 'fake'],
      study: {
        perspective: "He sees himself as the charming brother who never needed to try, and cannot bear anyone knowing that he is sleeping in the server room. Inheriting the company looks like a motive to others; to him it is an embarrassment.",
        emotions: "A carefree front over shame. He would rather look like a suspect in Ibiza than a squatter in the office.",
        motivations: "To keep up the appearance of money, and to keep a roof over his head.",
        fears: "Being exposed as broke. Being the obvious heir with no real alibi.",
        whyTheyLie: "The Ibiza video call, with its suspiciously static background, hides that he is broke and living in the building.",
        truth: [
          { time: "All night", what: "In the server room at Nebula, where he has been sleeping." },
          { time: "Around 10:55 PM", what: "Sees a glow from Elena's office window and hears her slam her tablet down. She leaves the building right after." },
        ],
        gives: "The witness who breaks Elena's board-dinner story: she was in her office at the moment of the override, and left straight afterwards.",
        tell: "The background of his video call never moves. He borrows money from Dev constantly.",
      },
      relationships: [
        { targetId: 'victim', type: 'Brother', description: 'His brother, the driven one; Marcus never had to try. He\'ll miss him, and he knows the inheritance makes him look bad.' },
        { targetId: 's_001', type: 'Friend', description: 'Borrows money from Dev constantly.' },
        { targetId: 's_002', type: 'Brother\'s co-founder', description: 'Miles\'s co-founder. Cool, ambitious and all business; she has never had much time for him.' },
        { targetId: 's_003', type: 'Stranger', description: 'Never met her. Knows the name: she\'s the journalist Miles sued.' },
        { targetId: 's_005', type: 'Night guard', description: 'The company\'s night guard. Marcus barely knows him.' }
      ]
    },
    {
      id: 's_005',
      name: 'Kenji',
      role: 'Security Guard',
      description: 'Uniform, bored expression, watching phone, seems tired.',
      personality: 'Apathetic, observant, bribable.',
      timeline: 'Claims he was at the front desk.',
      motive: 'Miles fired him yesterday effective tomorrow.',
      secret: 'He was sleeping on the job during the murder.',
      truthPayload: 'I was asleep! I was nodding off on and off after 10:45. I saw the CEO go into the garage around 10, and later I think I saw someone sneaking around a pillar, but by 10:50 I was out cold. I didn\'t see or hear anything at 10:55. Don\'t tell my boss.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case7/Kenji.png',
      postGameReveal: 'Kenji is innocent. He missed the murder because he was asleep.',
      secretKeywords: ['sleep', 'nap', 'doze', 'missed', 'tired'],
      study: {
        perspective: "He has already been fired and sees no reason to care much about a company that is done with him. His only stake now is not being caught asleep.",
        emotions: "Bored and tired, with a flicker of worry about his boss finding out.",
        motivations: "To get through his final shifts without trouble, and to keep selling tips to Sarah.",
        fears: "His boss learning he slept through a death on his watch.",
        whyTheyLie: "He was at the front desk, as he says. He hides that he was asleep at it.",
        truth: [
          { time: "Around 10:00 PM", what: "Sees Miles go into the garage." },
          { time: "10:45 PM", what: "Nodding off; thinks he sees someone sneaking around a pillar." },
          { time: "10:50 PM", what: "Out cold. He sees and hears nothing at 10:55 PM." },
        ],
        gives: "He fixes Miles going into the garage at about ten and confirms a figure by the pillar at 10:45 PM, which fits Sarah. His sleeping explains how she got in and why nobody watched the garage at the end.",
        tell: "Watches his phone and looks half asleep.",
      },
      relationships: [
        { targetId: 'victim', type: 'Boss', description: 'The CEO. Fired Kenji yesterday, effective tomorrow. Kenji figures he owes the company nothing now.' },
        { targetId: 's_001', type: 'Staff', description: 'The lead engineer who\'s always in late with a Red Bull. They nod to each other.' },
        { targetId: 's_002', type: 'Boss', description: 'The ice-cold co-founder. Never says hello to the guards.' },
        { targetId: 's_003', type: 'Informant', description: 'Sells tips to Sarah.' },
        { targetId: 's_004', type: 'Boss\'s brother', description: 'The CEO\'s brother. Kenji knows him by sight, nothing more.' }
      ]
    }
  ]
};

/*
GROUND TRUTH - CASE 007: The Silicon Silence

TIMELINE:
10:00 PM - Miles enters pod for testing.
10:12 PM - Elena sends text: "We need to talk. Now."
10:15 PM - Elena (s_002) confronts Miles.
          - ARGUMENT: He knows she sold data to NSA. He threatens to revoke her access.
          - ACTION: She leaves physically but plans to use her access before it is revoked.
10:30 PM - Dev (s_001) remotely accesses logs.
          - INTENT: Patching a bug that disables the manual door release. He fears the launch failure.
10:45 PM - Sarah (s_003) sneaks in to take photos. Kenji spots her before dozing off.
10:55 PM - Elena (s_002) is in her 12th-floor office (Witnessed by Marcus).
          - ACTION: She uses her "NEBULA_ROOT" master account to override the climate control remotely via Wi-Fi.
          - MURDER: Miles tries to use the emergency release, but it fails due to Dev's bug (scratches found). He suffocates.
11:00 PM - Miles dies.

LOGIC CHECK:
- The log shows "NEBULA_ROOT" initiated the override. Elena admits she and Miles are the only ones with master codes.
- Dev has a bug history, explaining why Miles couldn't escape manually, but Dev lacks the admin rights to initiate the override command.
- Marcus places Elena in her office (Wi-Fi range) at the exact moment of the override.
- Text message confirms Elena's urgent motive.
*/
