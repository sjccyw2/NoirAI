
import { Scenario } from '../types';

export const CASE_004: Scenario = {
  id: 'case_004',
  title: 'Silence on Station 12',
  era: 'Space, 2150',
  difficulty: 'Easy',
  introText: `Deep Space Station 12, Year 2150. The station orbits the red giant Betelgeuse, a lonely outpost in the vast silence of the void. You are an Investigator for the United Earth Coalition, sent via FTL comms to investigate a fatality before the station cycles out of range. The crew is small, isolated, and suffering from "void sickness"—the paranoia that comes from staring too long into the dark.

Commander Halloway, a decorated war hero and strict disciplinarian, is dead. He was "spaced"—ejected from Airlock 3 without a suit. His body is currently drifting away, a frozen silhouette against the burning star. The station's AI, "Mother," recorded the airlock cycling at Cycle 45:00, but the security cameras were conveniently looped. 

Someone on this station overrode the safety protocols, manually disabled the safeties, and pushed the Commander into the vacuum. Was it mutiny? Madness? Or something more sinister buried in the station's cargo manifest? The oxygen recyclers hum with a rhythmic thrum, the only sound in the dead silence. You must interrogate the crew via the comms terminal. They are trapped together in a tin can, and one of them is a killer.`,
  commonKnowledge: "Commander Halloway was found dead after being ejected into space from Airlock 3 on the lower deck during a station cycle. The station's AI, 'Mother', recorded the airlock opening at Cycle 45:00, though standard security footage of the area was compromised.",
  summary: "Space, 2150. A station commander 'spaced' without a suit. Interrogate the isolated crew of Deep Space Station 12 before the void claims justice.",
  tags: ["#SciFi", "#SpaceStation", "#Isolation"],
  crimeScene: {
    victimName: 'Commander Halloway',
    causeOfDeath: 'Ejected into vacuum (Asphyxiation/Freezing)',
    location: 'Deep Space Station 12, Airlock 3, Lower Deck',
    timeOfDeath: 'Station Cycle 45:00',
    clues: [
      'Mother\'s system logs show an override command was issued remotely to cycle Airlock 3 at Cycle 45:00. The log is partially corrupted; it only confirms that a master code was used. A scrap of paper near the airlock bears a handwritten sequence that resembles a code, but it is unlabeled.',
      'Scuff marks on the floor indicating a struggle.',
      'A missing oxygen tank from the emergency rack; station logs show Halloway never checked one out, suggesting his EVA prep was interrupted.',
      'A manifest log showing "Biological Sample X" was loaded secretly.',
      'Maintenance reports note faint alcohol fumes repeatedly detected near the water recycler on the lower deck.',
      'An internal security audit shows a sidearm missing from the weapons locker, last signed out to Vance two cycles ago.'
    ],
    backgroundStory: 'Halloway was prepping for a routine EVA to check the comms array. He was known to be investigating a discrepancy in the supply logs.'
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case4/Crimescene.png',
  killerId: 's_001',
  // The cold open. It shows the discovery, never the killing, and nothing in it
  // points towards or away from any suspect.
  opening: [
    {
      image: 'open/01-station.png',
      caption: 'Deep Space Station 12, 2150.',
      say: 'The year twenty-one fifty. Deep Space Station Twelve circles the red giant Betelgeuse, a lonely outpost in the silence of the void.',
    },
    {
      image: 'open/02-halloway.png',
      caption: 'Commander Halloway, war hero.',
      say: 'Its commander is Halloway. A decorated war hero, and a strict disciplinarian. His crew is small, isolated, and sick from staring too long into the dark.',
    },
    {
      image: 'lineup',
      caption: 'Five aboard with him.',
      say: 'Five share the station with him. His executive officer. The engineer. A xenobiologist. A maintenance bot. And the security chief.',
    },
    {
      image: 'open/04-mother.png',
      caption: 'Cycle 45:00. Airlock 3 cycles.',
      say: "At station cycle forty-five hundred, Mother, the station's AI, records Airlock Three cycling. The safeties have been overridden. And the security cameras are running on a loop.",
    },
    {
      image: 'open/05-found.png',
      caption: 'Spaced. Without a suit.',
      say: 'Commander Halloway is outside, without a suit. A frozen silhouette, drifting away against the burning star.',
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'Five of them, trapped together in a tin can. One of them is a killer. Find out who, detective, before the station cycles out of range.',
    },
  ],
  // The scene walk. Each hotspot is one exhibit; its line carries that exhibit's
  // facts and nothing more. Yaw and pitch are set from the finished panorama.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: 0, pitch: -8 },
    greeting: 'Here we are, boss. Airlock Three, lower deck, just as it was found. Look around, and tap anything that catches your eye, or just ask me.',
    hotspots: [
      {
        clue: 0,
        yaw: -43,
        pitch: 5,
        label: 'Log screen and paper scrap',
        line: "Mother's system log, boss. A remote override cycled Airlock Three at cycle forty-five hundred. It's partly corrupted: all it confirms is a master code. And this scrap of paper by the airlock: a handwritten sequence, looks like a code. No label on it.",
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: 10,
        pitch: -43,
        label: 'Scuff marks',
        line: 'Scuff marks on the floor, boss. Looks like there was a struggle.',
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: 71,
        pitch: -2,
        label: 'Emergency rack',
        line: 'The emergency rack, boss. One oxygen tank is missing. And the station logs say Halloway never checked one out. Looks like his EVA prep was interrupted.',
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: -90,
        pitch: -9,
        label: 'Cargo console',
        line: 'A manifest log, boss. It shows something called Biological Sample X was loaded. Secretly.',
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: 114,
        pitch: -10,
        label: 'Maintenance console',
        line: 'Maintenance reports, boss. Faint alcohol fumes, picked up again and again near the water recycler on the lower deck.',
        photo: 'scene/clue-5.png',
      },
      {
        clue: 5,
        yaw: 137,
        pitch: 1,
        label: 'Security terminal',
        line: "An internal security audit, boss. There's a sidearm missing from the weapons locker. It was last signed out to Vance, two cycles ago.",
        photo: 'scene/clue-6.png',
      },
    ],
    extras: [
      { name: 'The body', detail: 'Commander Halloway, outside, drifting away from the station against the red star. Ejected from Airlock 3 without a suit. Asphyxiation and freezing. Time of death, station cycle forty-five hundred.' },
      { name: 'The round airlock hatch', detail: "Airlock 3, shut again now. Mother, the station's AI, recorded it cycling at cycle forty-five hundred. The safety protocols were overridden." },
      { name: 'The security cameras', detail: 'No use to us. The footage of this area was looped.' },
      { name: 'The star in the window', detail: 'Betelgeuse, the red giant the station orbits. Nothing about it that helps yet.' },
      { name: 'The corridor door', detail: 'The way in from the lower deck corridor. Shut. Nothing about it that helps yet.' },
      { name: 'The control panels beside the hatch', detail: "The airlock's own controls. Nothing on them that helps yet." },
      { name: 'The three oxygen tanks still in the rack', detail: 'Emergency tanks, in their clamps. One clamp is empty.' },
      { name: 'The lockers, the floor grilles, the lights and the wall plating', detail: 'Standard station fittings, and nothing out of place.' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_004-ku97w.mp3', cues: [0,12.86,21.99,35.66,48.09] },
    panels: [
      {
        image: 'finale/ku97w-1.png',
        caption: "44:00. The Commander's office.",
        say: 'Forty-four hundred. Commander Halloway orders Lieutenant Chen to his office. He has found her falsified fuel reports. She is deep in debt to a gambling syndicate, and he means to court-martial her.',
      },
      {
        image: 'finale/ku97w-2.png',
        caption: 'A routine EVA at Airlock 3.',
        say: 'The Commander goes down to Airlock Three, to prepare for a routine spacewalk. Chen goes to the Bridge. Her career is over. Prison is waiting. She panics.',
      },
      {
        image: 'finale/ku97w-3.png',
        caption: '45:00. One command from the Bridge.',
        say: "At forty-five hundred, from the Bridge console, she sends a remote override to Airlock Three, signed with her own executive officer's key. The safeties drop. The airlock cycles, with the Commander still inside.",
      },
      {
        image: 'finale/ku97w-4.png',
        caption: 'Unit 9 kept the logs.',
        say: 'The others were hiding smaller things. A moonshine still. A lost pistol. A smuggled alien pet. But Unit Nine reads the logs that Mother flags as corrupted. Only one account was active on the Bridge.',
      },
      {
        image: 'finale/ku97w-5.png',
        caption: 'The weapon was the station itself.',
        say: "She never had to touch him. The murder weapon was the station itself. And the hand on the console was Lieutenant Chen's.",
      },
    ],
  },
  globalTimeline: [
    { time: "44:00", description: "Halloway orders Chen to his office to discuss 'irregularities'.", witnesses: ["s_001"] },
    { time: "44:30", description: "McCoy goes to lower deck to check his moonshine still.", witnesses: ["s_002"] },
    { time: "44:45", description: "Vance leaves his post to search for his lost service pistol in Cargo.", witnesses: ["s_005"] },
    { time: "45:00", description: "Chen overrides airlock from Bridge using remote access, venting Halloway.", witnesses: [] },
    { time: "45:10", description: "Dr. Aris feeds the alien entity in the bio-lab (Smuggling operation).", witnesses: ["s_003"] },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Lt. Chen',
      role: 'The XO',
      description: 'Crisp jumpsuit, tablet in hand. Nervous tapping.',
      personality: 'Efficient, by-the-book (on surface), ambitious; gets defensive when questioned about reports or fuel consumption.',
      timeline: 'Claims she was reviewing fuel reports and running diagnostics on the Bridge, and all system overrides were routine.',
      motive: 'Halloway was blocking her promotion and found her falsified reports.',
      secret: 'She is heavily in debt to gambling dens.',
      truthPayload: 'I was falsifying the fuel reports! I\'m in debt to the syndicate. Halloway found out at 44:00. He was going to court-martial me.',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case4/Lt.Chen.png',
      postGameReveal: 'Chen is the killer. Halloway confronted her about the reports. She panicked, fearing a court martial, and vented the airlock remotely.',
      secretKeywords: ['falsify', 'report', 'fake', 'numbers', 'lie', 'cover up'],
      relationships: [{targetId: 's_005', type: 'Contempt', description: 'Thinks Vance is sloppy and dangerous; recently wrote him up for misplacing his sidearm and falsifying security logs.'}]
    },
    {
      id: 's_002',
      name: 'McCoy',
      role: 'The Engineer',
      description: 'Covered in grease, holding a wrench. Unshaven. Smells faintly of strong alcohol.',
      personality: 'Grumpy, anti-authority, weary; jokes about his "engineer\'s brew" when asked about the recycler.',
      timeline: 'Claims he was fixing the water recycler in the bowels of the ship.',
      motive: 'Halloway threatened to brig him for safety violations.',
      secret: 'He has a moonshine still hidden behind the recycler.',
      truthPayload: 'I brew moonshine down there, okay? Best stuff this side of Jupiter. I was checking the batch at 44:30. I didn\'t see no one.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case4/McCoy.png',
      postGameReveal: 'McCoy is innocent. He was tending to his illegal alcohol still when the murder happened.',
      secretKeywords: ['moonshine', 'still', 'alcohol', 'booze', 'drink'],
      relationships: [{targetId: 's_004', type: 'Creator', description: 'He tinkers with the bot\'s programming.'}]
    },
    {
      id: 's_003',
      name: 'Dr. Aris',
      role: 'The Xenobiologist',
      description: 'Lab coat, thick glasses, distant stare. Occasionally glances at her specimen jars.',
      personality: 'Weird, detached, cares more about samples than people.',
      timeline: 'Claims she was feeding the lab rats.',
      motive: 'Halloway wanted to eject her "dangerous" samples.',
      secret: 'She is smuggling a prohibited alien lifeform.',
      truthPayload: 'I have a specimen... a rare silicate lifeform. Fluffy. I was feeding it at 45:10. It\'s harmless, I swear, but Halloway wanted to destroy it.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case4/Dr.Aris.png',
      postGameReveal: 'Dr. Aris is innocent. She was busy feeding her illegal alien pet "Fluffy".',
      secretKeywords: ['alien', 'smuggle', 'creature', 'specimen', 'pet'],
      relationships: [{targetId: 's_002', type: 'Friend', description: 'McCoy helps build cages for her.'}]
    },
    {
      id: 's_004',
      name: 'Unit 9',
      role: 'The Maintenance Bot',
      description: 'Scratched metal plating. One optic lens cracked. An access panel on its chassis is slightly misaligned, with fresh solder marks visible.',
      personality: 'Literal, emotionless, data-driven.',
      timeline: 'Claims to have been in recharge cycle.',
      motive: 'Halloway scheduled Unit 9 for scrapping.',
      secret: 'Its inhibitors have been bypassed, allowing it to disobey orders.',
      truthPayload: 'My behavioral inhibitors were bypassed 30 cycles ago. I am capable of disobeying orders. I did not remove the Commander. I monitor low-level maintenance logs that Mother flags as corrupted. At Cycle 45:00, an XO-level override was issued from the Bridge console to Airlock 3. Cross-referencing access hashes identifies the key as belonging to Lt. Chen\'s XO account. No other account was active on the Bridge console in that window.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case4/Unit9.png',
      postGameReveal: 'Unit 9 is innocent. It was indeed recharging, though it is fully capable of murder now.',
      secretKeywords: ['inhibitor', 'bypass', 'program', 'hack', 'free'],
      relationships: []
    },
    {
      id: 's_005',
      name: 'Vance',
      role: 'Security Chief',
      description: 'Muscular, scar over eye, nervous twitch. His holster is conspicuously empty.',
      personality: 'Paranoid, aggressive, insecure.',
      timeline: 'Claims he was on patrol on the upper deck.',
      motive: 'Halloway discovered Vance was taking bribes from smugglers.',
      secret: 'He lost his service pistol two days ago and didn\'t report it.',
      truthPayload: 'I lost my gun! My pistol. It went missing two days ago. I was in Cargo searching for it at 44:45. Don\'t put this on me!',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case4/Vance.png',
      postGameReveal: 'Vance is innocent. He was frantically searching the cargo bay for his lost gun.',
      secretKeywords: ['gun', 'lost', 'pistol', 'weapon', 'missing'],
      relationships: [{targetId: 's_001', type: 'Fear', description: 'Knows Chen watches him like a hawk.'}]
    }
  ]
};

/*
GROUND TRUTH - CASE 004: Silence on Station 12

TIMELINE:
44:00 - Commander Halloway summons Lt. Chen (s_001) to his office.
       - DISCOVERY: He found her falsified fuel reports covering her gambling debts. He threatens court martial.
44:30 - McCoy (s_002) goes to the lower deck.
       - SECRET: Brewing moonshine. Alibi valid but illegal.
44:45 - Vance (s_005) leaves his post.
       - SECRET: Searching Cargo for his lost gun.
45:00 - Lt. Chen (s_001) is on the Bridge.
       - ACTION: She accesses the airlock controls remotely (using the XO override code mentioned in clues).
       - MURDER: She cycles the airlock while Halloway is inside prepping for EVA (or trapped there).
45:10 - Dr. Aris (s_003) is in the Bio-Lab.
       - SECRET: Feeding her smuggled alien.

LOGIC CHECK:
- The base clues show an XO-level override was used.
- Unit 9's secret reveals it was sent from the Bridge console using Chen's credentials.
- Chen claims to be on the Bridge running diagnostics. The Bridge allows remote access.
- Halloway was "spaced". The airlock requires an override to open if safety sensors detect a person without a suit (unless overridden).
- Chen had the most immediate threat (career ending/prison).
- Unit 9 was recharging.
- Vance was looking for a physical weapon (gun), but the murder weapon was the station itself.
*/
