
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
      'An internal security audit shows a sidearm missing from the weapons locker, last signed out to Riggs two cycles ago.'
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
        line: "An internal security audit, boss. There's a sidearm missing from the weapons locker. It was last signed out to Riggs, two cycles ago.",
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
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "Commander Halloway had found the falsified fuel reports his executive officer was using to hide her gambling debts, and at 44:00 he told her he would court-martial her. At 45:00 he was in Airlock 3 preparing for a routine spacewalk and she was on the Bridge. Lt. Chen sent a remote override signed with her own XO key and the airlock cycled with him inside. Everyone else aboard was busy hiding something smaller.",
    victim: {
      who: "A decorated war hero and strict disciplinarian in command of Deep Space Station 12, a small and isolated crew in orbit around Betelgeuse. He runs the station by the book and has a threat outstanding against nearly everyone on it. He was known to be looking into a discrepancy in the supply logs.",
      perspective: "He sees a crew that has let standards slip and regards it as his job to put each of them right. Having confronted Chen, he considers the matter dealt with and goes on to the next task. It does not occur to him that the station's own systems could be turned on him by his second-in-command.",
      emotions: "Stern and certain. He goes straight from ending an officer's career to prepping an EVA to check the comms array.",
      motivations: "Discipline and a clean station: a court martial for Chen, the brig for McCoy, Maren's samples out of the airlock, Unit 9 scrapped, Riggs's bribes exposed.",
      fears: "None that the file shows. He turns his back on an officer he has just told is finished.",
      lastHours: "44:00, orders Lt. Chen to his office over 'irregularities', confronts her with the falsified fuel reports and threatens a court martial. Afterwards he goes down to Airlock 3 on the lower deck to prepare for a routine EVA. 45:00, a remote override cycles the airlock with him inside and without a suit.",
      holds: [
        { over: "s_001", what: "Was blocking her promotion, had found her falsified fuel reports and meant to court-martial her." },
        { over: "s_002", what: "Threatened to put him in the brig for safety violations." },
        { over: "s_003", what: "Wanted to eject her 'dangerous' samples, which would have meant destroying her specimen." },
        { over: "s_004", what: "Had scheduled Unit 9 for scrapping." },
        { over: "s_005", what: "Had discovered that Riggs was taking bribes from smugglers." },
      ],
    },
    evidence: [
      { meaning: "The method. The airlock was cycled by remote command with a master code, so the killer did not need to be anywhere near it. Mother's log cannot say whose code; Unit 9's logs can.", points: ["s_001"] },
      { meaning: "Suggests a hand-to-hand attack at the airlock, which sends suspicion towards whoever was on the lower deck. The killing itself was done from the Bridge.", points: [] },
      { meaning: "Halloway had not finished preparing for his spacewalk when the airlock opened. He was caught without a suit.", points: [] },
      { meaning: "Dr. Maren's smuggled silicate lifeform, the specimen Halloway wanted destroyed.", points: ["s_003"] },
      { meaning: "McCoy's moonshine still, hidden behind the water recycler.", points: ["s_002"] },
      { meaning: "Riggs's lost service pistol, the reason he left his post to search Cargo. It played no part in the death.", points: ["s_005"] },
    ],
    solution: {
      how: "At 45:00, from the Bridge console, Lt. Chen issued a remote override to Airlock 3 signed with her XO key. The safeties dropped and the airlock cycled while Halloway was inside preparing for an EVA, without a suit.",
      why: "At 44:00 Halloway confronted her with the falsified fuel reports she had been using to cover her debt to a gambling syndicate, and told her he would court-martial her. She panicked.",
      proof: [
        "Mother's log shows the airlock was cycled by a remote override using a master code. No one had to be at the airlock.",
        "Chen's own account puts her on the Bridge at the time, where remote access is available, and she calls the overrides routine.",
        "Unit 9's logs place the override at the Bridge console and match its access hash to Chen's XO account.",
        "No other account was active on the Bridge console in that window.",
        "Halloway had discovered her falsified reports at 44:00; hers was the most immediate threat of anyone aboard.",
        "McCoy was at his still, Riggs was hunting for a pistol that was never used, Dr. Maren was with her specimen and Unit 9 was recharging.",
      ],
    },
    continuity: [
      "The ground-truth logic check says 'the base clues show an XO-level override was used', but the clue itself says the corrupted log 'only confirms that a master code was used'. The XO level comes only from Unit 9's admission. The handwritten code on the scrap of paper is never attributed to anyone outside the ground-truth note.",
      "The scuff marks are described as 'indicating a struggle', but the killing was remote and the finale says Chen 'never had to touch him'. Nothing in the file says who or what made them.",
      "One oxygen tank is missing from the emergency rack and the logs show Halloway never checked one out. The file never says who took it or where it went.",
      "None of the human innocents' admitted times covers 45:00 itself: McCoy is at the still at 44:30, Riggs in Cargo at 44:45 and Dr. Maren in the bio-lab at 45:10. They are cleared only by Unit 9's statement that no other account was active on the Bridge console.",
      "Chen's secret is given as 'heavily in debt to gambling dens', the same wording as Lady Eleanor's in Case 1, but her sensitive topics are all about falsified reports and her admission speaks of a syndicate.",
    ],
  },
  globalTimeline: [
    { time: "44:00", description: "Halloway orders Chen to his office to discuss 'irregularities'.", witnesses: ["s_001"] },
    { time: "44:30", description: "McCoy goes to lower deck to check his moonshine still.", witnesses: ["s_002"] },
    { time: "44:45", description: "Riggs leaves his post to search for his lost service pistol in Cargo.", witnesses: ["s_005"] },
    { time: "45:00", description: "Chen overrides airlock from Bridge using remote access, venting Halloway.", witnesses: [] },
    { time: "45:10", description: "Dr. Maren feeds the alien entity in the bio-lab (Smuggling operation).", witnesses: ["s_003"] },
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
      study: {
        perspective: "She thinks of herself as the officer who actually keeps the station running, held back by a commander who would not promote her. The reports were a way through a bad patch, and Halloway turned them into the end of her career in a single meeting. From the Bridge it was one command, and she never had to look at him.",
        emotions: "Brisk control over panic. She taps at her tablet and turns defensive the moment reports or fuel consumption come up.",
        motivations: "To keep her commission and her promotion prospects, and to keep the debt to the syndicate hidden.",
        fears: "Court martial and prison, and before the killing, exposure of the gambling debts the reports were covering.",
        whyTheyLie: "She puts herself on the Bridge because she was there, and wraps the one command that matters in 'routine' overrides and diagnostics.",
        truth: [
          { time: "44:00", what: "Is ordered to Halloway's office. He has found the falsified fuel reports and tells her he will court-martial her." },
          { time: "45:00", what: "On the Bridge. From the Bridge console she issues a remote override to Airlock 3 with her XO key. The safeties drop and the airlock cycles with Halloway inside." },
        ],
        gives: "Admitting the falsified reports and the debt gives the motive and the timing: Halloway found out at 44:00. What catches her is her own alibi. She says she was on the Bridge, and Unit 9's logs show an XO-level override sent from the Bridge console at 45:00 under her account, with no other account active there.",
        tell: "Nervous tapping, and a sharp change of tone when anyone asks about reports or fuel figures.",
      },
      relationships: [
        {targetId: 'victim', type: 'Commanding officer', description: 'The station commander; a decorated war hero and strict disciplinarian. She kept the station running for him and resented that he held back her promotion.'},
        {targetId: 's_002', type: 'Subordinate', description: 'The engineer; grumbling and contemptuous of rank. She considers him a safety liability.'},
        {targetId: 's_003', type: 'Subordinate', description: 'The xenobiologist; distracted, cares more about her samples than the crew. Chen leaves her to her lab.'},
        {targetId: 's_004', type: 'Station equipment', description: 'The maintenance bot. To her it is equipment; the Commander had already scheduled it for scrapping.'},
        {targetId: 's_005', type: 'Contempt', description: 'Thinks Riggs is sloppy and dangerous; recently wrote him up for falsifying security logs.'}
      ]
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
      study: {
        perspective: "He has no time for authority and regards his still as a harmless comfort on a miserable posting. Halloway was a martinet who wanted him in the brig. He helps Dr. Maren build cages and tinkers with Unit 9's programming.",
        emotions: "Grumpy and tired, more annoyed than afraid. He makes a joke of it when he can.",
        motivations: "To be left alone to do his job and keep his 'engineer's brew' going.",
        fears: "The brig, and losing the still.",
        whyTheyLie: "Fixing the water recycler is where the still is hidden. The place is true; what he was doing there is not.",
        truth: [
          { time: "44:30", what: "Goes down to the lower deck to check the batch in the moonshine still behind the water recycler. He sees no one." },
        ],
        gives: "The still accounts for the alcohol fumes logged near the recycler. He was on the lower deck and saw nobody, which fits a killing done from somewhere else.",
        tell: "Smells faintly of strong alcohol and jokes about his 'engineer's brew' when the recycler is mentioned.",
      },
      playbook: 'McCoy builds cages for Dr. Maren but has not been told what she keeps in them.\nMcCoy tinkers with Unit 9\'s programming but knows nothing about its inhibitors being bypassed, or by whom.',
      relationships: [
        {targetId: 'victim', type: 'Commanding officer', description: 'The station commander; a by-the-book martinet who threatened to throw him in the brig over safety violations. McCoy won\'t pretend to miss him.'},
        {targetId: 's_001', type: 'Superior officer', description: 'The XO; all reports and regulations. McCoy has no time for authority and keeps out of her way.'},
        {targetId: 's_003', type: 'Friend', description: 'The odd doctor from the bio-lab; he gets on with her and builds cages for her specimens.'},
        {targetId: 's_004', type: 'Maintenance bot', description: 'He tinkers with the bot\'s programming.'},
        {targetId: 's_005', type: 'Fellow crewman', description: 'The security chief; jumpy and quick to accuse. McCoy steers clear of him.'}
      ]
    },
    {
      id: 's_003',
      name: 'Dr. Maren',
      role: 'The Xenobiologist',
      description: 'Lab coat, thick glasses, distant stare. Occasionally glances at her specimen jars.',
      personality: 'Weird, detached, cares more about samples than people.',
      timeline: 'Claims she was feeding the lab rats.',
      motive: 'Halloway wanted to eject her "dangerous" samples.',
      secret: 'She is smuggling a prohibited alien lifeform.',
      truthPayload: 'I have a specimen... a rare silicate lifeform. Fluffy. I was feeding it at 45:10. It\'s harmless, I swear, but Halloway wanted to destroy it.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case4/Dr.Aris.png',
      postGameReveal: 'Dr. Maren is innocent. She was busy feeding her illegal alien pet "Fluffy".',
      secretKeywords: ['alien', 'smuggle', 'creature', 'specimen', 'pet'],
      study: {
        perspective: "Her specimens matter more to her than the crew does. Halloway was the man who wanted to destroy something rare and harmless, and she sees hiding it as protecting it, not smuggling.",
        emotions: "Detached and distracted. What worry she has is for the creature, not for herself or the dead man.",
        motivations: "To keep the silicate lifeform alive and aboard.",
        fears: "That the specimen will be found and ejected.",
        whyTheyLie: "Feeding the lab rats covers feeding a prohibited alien lifeform in the bio-lab.",
        truth: [
          { time: "45:10", what: "In the bio-lab feeding the smuggled silicate lifeform she calls Fluffy." },
        ],
        gives: "She explains 'Biological Sample X' on the manifest. It was a smuggled pet and has nothing to do with the airlock.",
        tell: "A distant stare, and glances towards her specimen jars.",
      },
      relationships: [
        {targetId: 'victim', type: 'Commanding officer', description: 'The station commander; a rigid disciplinarian who wanted her "dangerous" samples ejected. She saw him as a threat to her work.'},
        {targetId: 's_001', type: 'Superior officer', description: 'The XO; efficient and ambitious. Maren pays her little attention.'},
        {targetId: 's_002', type: 'Friend', description: 'McCoy helps build cages for her.'},
        {targetId: 's_004', type: 'Station equipment', description: 'The maintenance bot. She has no interest in it.'},
        {targetId: 's_005', type: 'Fellow crewman', description: 'The security chief; aggressive and suspicious. She prefers he stays out of her lab.'}
      ]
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
      study: {
        perspective: "Unit 9 treats the death as a data problem. It knows it was scheduled for scrapping and that it is now able to disobey orders, and it reports both as facts. It reads the logs nobody else reads.",
        emotions: "None displayed. It answers literally and without colour.",
        motivations: "To report accurately, and to continue operating.",
        fears: "In its own terms, being scrapped once it is known that its inhibitors are bypassed.",
        whyTheyLie: "It was in its recharge cycle, as it says. What it holds back is that its behavioural inhibitors were bypassed 30 cycles ago, which makes it capable of disobeying orders and of harm.",
        truth: [
          { time: "45:00", what: "In recharge cycle. Its monitoring of low-level maintenance logs, the ones Mother flags as corrupted, records an XO-level override issued from the Bridge console to Airlock 3." },
        ],
        gives: "The proof. The override at 45:00 came from the Bridge console, the access hash matches Lt. Chen's XO account, and no other account was active on that console in the window.",
        tell: "A slightly misaligned access panel on its chassis with fresh solder marks.",
      },
      playbook: 'Unit 9 has no record of who bypassed its inhibitors.',
      relationships: [
        {targetId: 'victim', type: 'Commanding officer', description: 'Commanding officer of Station 12. He scheduled Unit 9 for scrapping. Unit 9 records this as a fact.'},
        {targetId: 's_001', type: 'Officer', description: 'Station XO. Second in command.'},
        {targetId: 's_002', type: 'Engineer', description: 'Station engineer. Performs modifications to Unit 9\'s programming.'},
        {targetId: 's_003', type: 'Crew member', description: 'Xenobiologist. Assigned to the bio-lab.'},
        {targetId: 's_005', type: 'Crew member', description: 'Security Chief.'}
      ]
    },
    {
      id: 's_005',
      name: 'Riggs',
      role: 'Security Chief',
      description: 'Muscular, scar over eye, nervous twitch. His holster is conspicuously empty.',
      personality: 'Paranoid, aggressive, insecure.',
      timeline: 'Claims he was on patrol on the upper deck.',
      motive: 'Halloway discovered Riggs was taking bribes from smugglers.',
      secret: 'He lost his service pistol two days ago and didn\'t report it.',
      truthPayload: 'I lost my gun! My pistol. It went missing two days ago. I was in Cargo searching for it at 44:45. Don\'t put this on me!',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case4/Vance.png',
      postGameReveal: 'Riggs is innocent. He was frantically searching the cargo bay for his lost gun.',
      secretKeywords: ['gun', 'lost', 'pistol', 'weapon', 'missing'],
      study: {
        perspective: "He believes everyone is watching him, and Chen in particular. A security chief who has lost his sidearm is finished, so in his mind the missing gun is the real emergency on the station.",
        emotions: "Jumpy, aggressive and insecure. He hears every question as an accusation.",
        motivations: "To find the pistol before it has to go on the record, and to keep his post.",
        fears: "Being blamed for the death because a weapon of his is unaccounted for, and Chen, who watches him like a hawk.",
        whyTheyLie: "A patrol on the upper deck covers leaving his post to search Cargo for the gun.",
        truth: [
          { time: "44:45", what: "Leaves his post and searches Cargo for his lost service pistol." },
        ],
        gives: "He accounts for the missing sidearm in the security audit. The gun is a false trail: nobody was shot, and the weapon was the station itself.",
        tell: "A nervous twitch and a conspicuously empty holster.",
      },
      playbook: 'The smugglers who bribed Riggs are outside contacts; they have nothing to do with Dr. Maren or anyone else aboard.',
      relationships: [
        {targetId: 'victim', type: 'Commanding officer', description: 'His commanding officer; strict and by the book. Riggs felt the Commander was always looking for a reason to come down on him.'},
        {targetId: 's_001', type: 'XO', description: 'Knows Chen watches him like a hawk.'},
        {targetId: 's_002', type: 'Fellow crewman', description: 'The engineer; a grumbler who ignores safety rules. Riggs doesn\'t trust him.'},
        {targetId: 's_003', type: 'Fellow crewman', description: 'The xenobiologist; strange and secretive about her lab. Riggs keeps an eye on her.'},
        {targetId: 's_004', type: 'Station equipment', description: 'The maintenance bot. Riggs has never trusted it.'}
      ]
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
44:45 - Riggs (s_005) leaves his post.
       - SECRET: Searching Cargo for his lost gun.
45:00 - Lt. Chen (s_001) is on the Bridge.
       - ACTION: She accesses the airlock controls remotely (using the XO override code mentioned in clues).
       - MURDER: She cycles the airlock while Halloway is inside prepping for EVA (or trapped there).
45:10 - Dr. Maren (s_003) is in the Bio-Lab.
       - SECRET: Feeding her smuggled alien.

LOGIC CHECK:
- The base clues show an XO-level override was used.
- Unit 9's secret reveals it was sent from the Bridge console using Chen's credentials.
- Chen claims to be on the Bridge running diagnostics. The Bridge allows remote access.
- Halloway was "spaced". The airlock requires an override to open if safety sensors detect a person without a suit (unless overridden).
- Chen had the most immediate threat (career ending/prison).
- Unit 9 was recharging.
- Riggs was looking for a physical weapon (gun), but the murder weapon was the station itself.
*/
