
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
  globalTimeline: [
    { time: "10:00 PM", description: "Miles enters the garage to test the Pod alone.", witnesses: ["s_005"] },
    { time: "10:15 PM", description: "Elena (Co-founder) argues with Miles through the car window.", witnesses: ["s_002"] },
    { time: "10:30 PM", description: "Dev (Engineer) remotely accesses the car logs to delete his mistake.", witnesses: [] },
    { time: "10:45 PM", description: "Sarah (Journalist) hides behind a pillar to snap photos.", witnesses: ["s_005"] },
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
      relationships: [
        { targetId: 's_002', type: 'Subordinate', description: 'Thinks Elena is the only sane one left and keeps pestering her to sign off his safety-patch for a "bug".' },
        { targetId: 's_004', type: 'Friend', description: 'Marcus keeps hitting him up for cash and crashing on the office couch; Dev suspects he hasn\'t seen Ibiza in years.' }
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
      relationships: [
        { targetId: 's_001', type: 'Tool', description: 'Uses Dev\'s skills but despises his weakness; insists on personally handling all "sensitive data" and hush-hush government partnership deals.' },
        { targetId: 's_003', type: 'Enemy', description: 'Thinks Sarah twists their government partnerships into wild privacy-conspiracy headlines.' }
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
      secret: 'She was trespassing in the garage to steal a prototype.',
      truthPayload: 'I snuck in! I was taking photos from behind a pillar at 10:45 when the pod lights came on and I dropped my lens cap. I wanted the scoop on the pod\'s failure.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case7/SarahJenkins.png',
      postGameReveal: 'Sarah is innocent. She was innocent of murder. She was hiding in the garage taking photos for her exposé.',
      secretKeywords: ['trespass', 'photos', 'spy', 'garage', 'sneak'],
      relationships: [
        { targetId: 's_002', type: 'Enemy', description: 'Believes Nebula is hiding secret data deals behind vague talk of "government partnerships", and blames Elena as the polished public face who stonewalls her questions.' },
        { targetId: 's_005', type: 'Informant', description: 'Kenji sells her tips and is notorious for dozing off on night shifts, making it easy to slip past security.' }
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
      relationships: [{targetId: 's_001', type: 'Friend', description: 'Borrows money from Dev constantly.'}]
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
      relationships: [{targetId: 's_003', type: 'Informant', description: 'Sells tips to Sarah.'}]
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
