
import { Scenario } from '../types';

export const CASE_013: Scenario = {
  id: 'case_013',
  title: 'Synergy to Die For',
  era: 'San Francisco, 2025 (QKO Week)',
  difficulty: 'Medium',
  introText: `SkyLattice is the kind of high-flying B2B SaaS company that claims it “operationalizes trust” and “turns compliance into revenue.” Nobody fully understands it. Everyone pretends they do.

For weeks, rumors have swirled: anonymous X accounts hinting SkyLattice is “doing something fishy,” and reporters asking oddly specific questions. One name keeps getting thrown around as the alleged source: “Orchid Capital,” an activist short-seller firm.

Yesterday afternoon, Ethan Rourke, SkyLattice’s founder/CEO and beloved “boy genius”, warned the executive team that the board update today would include an “Integrity Reset.” Everyone understood what that meant: someone would be named the scapegoat.

This morning is QKO (Quarterly Kickoff). At 9:18 AM, Ethan collapses dead in the 34th-floor War Room in front of a whiteboard that reads “Q4 DOMINATION.”

No weapon. No blood. Just five executives with five very good reasons to keep their jobs.`,
  commonKnowledge: "CEO Ethan Rourke collapsed and died in the 34th-floor War Room at 9:18 AM during a Quarterly Kickoff (QKO) prep session. He was seen sweating and irritable shortly before his collapse, which was initially attributed to stress.",
  summary: "San Francisco, 2025. A tech CEO collapses before a Quarterly Kickoff. Navigate corporate buzzwords, hidden debts, and scapegoat panic in a high-flying SaaS startup.",
  tags: ["#Tech", "#Corporate", "#Poison"],
  crimeScene: {
    victimName: 'Ethan Rourke',
    causeOfDeath: 'Sudden cardiac arrest (fatal arrhythmia caused by poisoning)',
    location: 'SkyLattice HQ, 34th Floor “War Room” (Executive QKO Prep Room)',
    timeOfDeath: '9:18 AM',
    clues: [
      'The War Room whiteboard reads “Q4 DOMINATION” and “RESET: TRUST (Board)” with one line underlined: “Single throat to choke.”',
      'A printed screenshot of an anonymous X post reads: “Orchid Capital said SkyLattice is cooking the books AND cooking the data” and scattered negative news clippings on SkyLattice.',
      'A finished small bottle of thick green “wellness juice” sits on the conference table.',
      'An empty espresso cup with a faint crema ring sits near Ethan’s seat; it’s still warm.',
      'A half-finished plastic water bottle is on the table.',
      'A communal snack table has multiple opened drink powders and “biohacker” snacks.',
      'A partially eaten “biohacker” snack bar sits on a napkin near Ethan’s notebook; additional drink powder wrappers are in the trash.',
      'Security badge logs show multiple executives passed by the executive pantry corridor that morning.',
      'In Celeste’s HR office: a confidential HR folder labeled “FOR CAUSE TERMINATION” sits on her desk.',
      'The printer log shows that a file named “Finance Exceptions” was printed at 8:20 AM under Arjun\'s badge.'
    ],
    backgroundStory:
      'SkyLattice’s CEO, Ethan Rourke, warned the exec team that today’s board deck would name a scapegoat amid weeks of “Orchid Capital” short-attack rumors. Minutes later, he died during QKO prep – before anyone could find out who Ethan planned to sacrifice.'
  },

  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case13/Crimescene.jpeg',
  killerId: 's_005',

  // The cold open. Public facts only, and it favours nobody.
  opening: [
    {
      image: 'open/01-tower.png',
      caption: 'San Francisco, 2025. QKO week.',
      say: 'San Francisco, twenty twenty-five. SkyLattice is a high-flying software company that says it operationalizes trust. Nobody fully understands it. Everyone pretends they do.',
    },
    {
      image: 'open/02-ethan.png',
      caption: 'Ethan Rourke, founder and boy genius.',
      say: 'Its founder is Ethan Rourke, the beloved boy genius. For weeks, rumors have swirled of something fishy at SkyLattice. The alleged source: Orchid Capital, a short-seller.',
    },
    {
      image: 'open/03-reset.png',
      caption: 'An "Integrity Reset."',
      say: "Yesterday, Ethan warned his executives. Today's board update would include an integrity reset. Everyone understood. Someone would be named the scapegoat.",
    },
    {
      image: 'lineup',
      caption: 'Five executives. Five jobs to keep.',
      say: 'Five people heard him. The head of sales. The head of HR. The technology chief. The finance chief. And the executive assistant.',
    },
    {
      image: 'open/05-found.png',
      caption: '9:18 AM. Dead in the War Room.',
      say: 'This morning, at eighteen past nine, Ethan collapses in the War Room, in front of a whiteboard that reads Q four domination. He is dead.',
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'No weapon. No blood. Just poison, and five very good reasons to keep a job. One of them did it. The board wants a name, detective. Give them the right one.',
    },
  ],
  // The scene walk. Each hotspot is one exhibit; its line carries that exhibit's
  // facts and nothing more. Yaw and pitch are set from the finished panorama.
  // Exhibit 8 (the folder in Celeste's HR office) is not in this room and has no hotspot.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: 40, pitch: -25 },
    greeting: 'Here we are, boss. The War Room, thirty-fourth floor, just as they left it. Look around, and tap anything that catches your eye, or just ask me.',
    hotspots: [
      {
        clue: 0,
        yaw: -75,
        pitch: 10,
        label: 'Whiteboard',
        line: 'The whiteboard, boss. Q four domination. Under that, reset, trust, with board in brackets. And one line is underlined: single throat to choke.',
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: -66,
        pitch: -55,
        label: 'Printouts and clippings',
        line: 'A printed screenshot of an anonymous X post, boss. It reads: Orchid Capital said SkyLattice is cooking the books and cooking the data. And scattered round it, negative news clippings on SkyLattice.',
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: 5,
        pitch: -48,
        label: 'Small green bottle',
        line: "A small bottle of wellness juice, boss, here on the conference table. Thick green stuff. And it's finished.",
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: 28,
        pitch: -49,
        label: 'Espresso cup',
        line: "An espresso cup, boss, near Ethan's seat. Empty, with a faint ring of crema. And it's still warm.",
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: -23,
        pitch: -40,
        label: 'Water bottle',
        line: 'A plastic water bottle on the table, boss. Half finished.',
        photo: 'scene/clue-5.png',
      },
      {
        clue: 5,
        yaw: -118,
        pitch: -13,
        label: 'Snack table',
        line: 'The communal snack table, boss. Several drink powders, all opened, and a spread of biohacker snacks.',
        photo: 'scene/clue-6.png',
      },
      {
        clue: 6,
        yaw: 78,
        pitch: -62,
        label: 'Snack bar on a napkin',
        line: "A biohacker snack bar, boss, on a napkin near Ethan's notebook. Partly eaten. And there are more drink powder wrappers in the trash.",
        photo: 'scene/clue-7.png',
      },
      {
        clue: 7,
        yaw: 125.5,
        pitch: 1,
        label: 'Badge reader',
        line: 'The security badge logs, boss. They show that several of the executives passed by the executive pantry corridor this morning.',
        photo: 'scene/clue-8.png',
      },
      {
        clue: 9,
        yaw: -159,
        pitch: -5,
        label: 'Printer',
        line: "The printer log, boss. A file named Finance Exceptions was printed at eight twenty this morning, under Arjun's badge.",
        photo: 'scene/clue-10.png',
      },
    ],
    extras: [
      { name: 'The body', detail: 'Ethan Rourke, founder and chief executive, on his back on the carpet in his tipped-over chair. No wound, no blood, no weapon. Sudden cardiac arrest: a fatal arrhythmia brought on by poison. He collapsed at nine eighteen, during prep for the quarterly kickoff. He was seen sweating and irritable shortly before, and at first it was put down to stress.' },
      { name: 'The conference table and chairs', detail: 'Where the kickoff prep was held. Apart from the exhibits, there are only closed laptops and a speakerphone on the table. Nothing that helps yet.' },
      { name: "Ethan's notebook", detail: 'Open by his seat, next to the snack bar. Nothing in it that helps yet.' },
      { name: 'The door', detail: 'The door out to the thirty-fourth floor corridor. Nothing wrong with it.' },
      { name: 'The windows', detail: 'Floor to ceiling, thirty-four floors up. San Francisco outside under a grey sky. Nothing about them that helps yet.' },
      { name: 'The wood panelling, the cabinets, the picture at the far end, the carpet and the ceiling lights', detail: 'Expensive, and nothing out of place.' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_013-1dwyo.mp3', cues: [0,13.55,23.66,34.69,44.03] },
    panels: [
      {
        image: 'finale/1dwyo-1.png',
        caption: 'For weeks, she fed the rumors.',
        say: 'Nobody ever proved Orchid Capital exists. For weeks, Stephanie Rowley has fed the rumors to reporters herself, to make the board replace Ethan. Her stock, three million dollars, only vests when she retires at sixty.',
      },
      {
        image: 'finale/1dwyo-2.png',
        caption: '7:05 PM. Her name on the letter.',
        say: 'The evening before the kickoff, through the glass wall of the HR office, she sees a termination letter, for cause, with her name on it. Fired for cause, she loses it all.',
      },
      {
        image: 'finale/1dwyo-3.png',
        caption: "7:25 AM. The founder's green juice.",
        say: "Next morning, at twenty-five past seven, alone in the executive pantry, she prepares Ethan's green wellness juice, as always. Nobody else ever touches it. Today, it is poisoned.",
      },
      {
        image: 'finale/1dwyo-4.png',
        caption: '8:50 AM. He finishes the bottle.',
        say: 'In the War Room, Ethan has an espresso, some water, a few bites of a snack bar. And he finishes his green juice. At eighteen past nine, he collapses.',
      },
      {
        image: 'finale/1dwyo-5.png',
        caption: 'Only one person made his juice.',
        say: "Everyone could reach the coffee and the snacks. Only one person made Ethan's juice, every morning, alone. The quiet one everybody underestimated. Stephanie Rowley.",
      },
    ],
  },

  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "Ethan Rourke told his executives that today's board update would name a scapegoat, and all five had something that could make it them. The one who knew for certain was his assistant: the evening before, Stephanie Rowley saw a 'for cause' termination letter with her name on it, which would wipe out the stock that is her entire retirement. At 7:25 AM, alone in the executive pantry, she poisoned the green wellness juice that nobody but her ever prepares, and he finished it at 8:50 AM.",
    victim: {
      who: "Founder and CEO of SkyLattice, the beloved 'boy genius' of a B2B SaaS company nobody fully understands. He runs it by keeping every executive compromised and then deciding who pays: his whiteboard reads 'Single throat to choke'. He is picky and routine-driven, and helpless without the assistant who makes his juice and prepares his documents.",
      perspective: "He treats the rumours as a problem that one sacrificed executive will solve. In Celeste's words he likes having the paperwork ready before the story. He does not think of the person who hands him his drink every morning as someone with anything at stake.",
      emotions: "In command and enjoying it. He has a brief, tense exchange with each executive and leaves every one of them thinking they are the one. From 9:05 AM he is sweating and irritable, and everyone puts it down to stress and caffeine.",
      motivations: "To get through the board update with his own position intact by naming someone else in an 'Integrity Reset'.",
      fears: "The short-seller rumours and the board. Not the green juice.",
      lastHours: "The day before at 4:30 PM he warns the executive team that the board deck will include an 'Integrity Reset'. At 6:45 PM he has Celeste draft and print a 'for cause' termination letter for Stephanie, saying he will add the cause later. At 8:35 AM he arrives on the 34th floor and opens the 'RESET: TRUST' deck. At 8:45 AM he has tense words with each executive. At 8:50 AM he takes an espresso, some water, a few bites of a snack bar, and finishes his green juice. At 9:05 AM he begins to sweat. At 9:18 AM he collapses.",
      holds: [
        { over: "s_001", what: "Brad's sales organisation runs on borderline-illegal tactics, partner slush funds and signature 'accidents', which make him an obvious fall person. In Brad's own words, Ethan owned him." },
        { over: "s_002", what: "She carried out his questionable 'for cause' terminations, pregnant employees among them, so the paper trail for his decisions has her name on it." },
        { over: "s_003", what: "Arjun signed off on ethically grey data 'visibility' under Ethan, and Ethan knew that losing the job would cost him his H-1B status and his place in the green card queue." },
        { over: "s_004", what: "Finance is the classic place to lay blame for cooked books, and her self-approved expenses would ruin her if they surfaced." },
        { over: "s_005", what: "Had a 'for cause' termination letter drafted in her name, cause to be added later. Fired for cause, she forfeits roughly $3M of stock that only vests when she retires at 60." },
      ],
    },
    evidence: [
      { meaning: "Ethan's plan in his own hand: one person will pay for the rumours. It gives all five a motive and so, on its own, singles out nobody.", points: [] },
      { meaning: "The rumour campaign. Nobody has shown that Orchid Capital exists; the source of the stories is Stephanie.", points: ["s_005"] },
      { meaning: "How the poison reached him. It is the one thing on the table that only Ethan drinks and only Stephanie prepares.", points: ["s_005"] },
      { meaning: "One of four things he consumed at 8:50 AM. Anyone in the room could have reached it, which is why it proves nothing.", points: [] },
      { meaning: "The same again: taken in the War Room in front of everyone.", points: [] },
      { meaning: "The communal powders and snacks, Brad's sort of thing. It makes the room look full of suspect substances; Ethan did not drink Brad's mixes.", points: ["s_001"] },
      { meaning: "A few bites of a communal snack bar, the third of the four things he took. Open to everyone and tied to nobody.", points: [] },
      { meaning: "Opportunity looks broad. Arjun passed the pantry corridor at 8:10 AM, but the juice had been made at 7:25 AM, before anyone else arrived.", points: ["s_003"] },
      { meaning: "Celeste's secret, the 'for cause' firings she handled for Ethan, and inside it the letter drafted for Stephanie. It is the reason Stephanie could not wait for the board.", points: ["s_002", "s_005"] },
      { meaning: "Arjun's audit trail on Vivian's personal spending, his way out of being scapegoat. It explains his tension and exposes her.", points: ["s_003", "s_004"] },
    ],
    solution: {
      how: "Stephanie arrived at 7:10 AM, before anyone else, and at 7:25 AM prepared Ethan's green wellness juice in the executive pantry with a poison that brings on a fatal arrhythmia. Ethan finished the bottle in the War Room at 8:50 AM, began sweating at 9:05 AM and collapsed at 9:18 AM.",
      why: "Her stock, about $3M and her whole retirement, only vests when she retires at 60, and termination for cause forfeits it. She had been leaking rumours to get Ethan replaced; when she saw the 'for cause' draft with her name on it at 7:05 PM the evening before, she realised he could remove her first. Killing him before the board update was the one way to be sure he could not name her.",
      proof: [
        "All five could have been the scapegoat, so motive alone does not separate them.",
        "Ethan took four things at 8:50 AM. The espresso, the water and the snack bar were in a room everyone shared; the green juice is made every morning by Stephanie alone.",
        "She made it at 7:25 AM. Brad did not arrive until 7:40 AM and Celeste until 7:55 AM.",
        "Each of the others' suspicious acts is accounted for: Brad's packet was cocaine, Celeste's morning was paperwork, Vivian's parcel was a watch, and Arjun's printout was an audit trail on Vivian.",
        "Arjun had a way to survive the meeting without violence, and Celeste needed Ethan alive to learn the name.",
        "Celeste confirms Ethan ordered a 'for cause' letter for Stephanie at 6:45 PM and left it printed in a glass-walled office. Stephanie's motive was the only one with a deadline.",
      ],
    },
    continuity: [
      "The background story says Ethan warned the executives and 'minutes later' died during QKO prep. Everywhere else the warning is given at 4:30 PM the day before.",
      "Stephanie's post-game reveal says the draft made her realise Ethan knew she was leaking to the press. The timeline, Celeste's admission and the notes say only that the cause was blank and to be added later; nothing shows Ethan knew about the leaks.",
      "No exhibit establishes which of the four things Ethan consumed carried the poison. The notes concede that opportunity in the War Room was broad, so the case against Stephanie rests on her sole control of the juice and on her deadline, not on any test of the bottle.",
      "Stephanie's relationship entry says she saw Arjun printing something that was not the demo, but the 8:20 AM timeline entry lists Arjun as its only witness.",
    ],
  },
  globalTimeline: [
    {
      time: 'DAY BEFORE — 4:30 PM',
      description:
        'Ethan calls the exec team and warns tomorrow’s board deck will include an “Integrity Reset” because Orchid Capital\'s (rumored to be a short-selling firm) media attack on the firm. Everyone understands: one person will be named the scapegoat.',
      witnesses: ['all']
    },
    {
      time: 'DAY BEFORE — 6:00 PM',
      description:
        'Executives separately panic, delete messages, and prep defenses. Each knows they have borderline-illegal exposure that could make them the fall person.',
      witnesses: ['all']
    },
    {
      time: 'DAY BEFORE — 6:45 PM',
      description:
        'Ethan instructs Celeste to draft/print a “FOR CAUSE” termination letter for Stephanie but tells her he will “add the cause later.” Celeste prints the draft and keeps it in her office, which has glass walls.',
      witnesses: ['s_002']
    },
    {
      time: 'DAY BEFORE — 7:05 PM',
      description:
        'Stephanie, finishing end-of-day QKO setup, passes Celeste’s office and sees the “FOR CAUSE TERMINATION” draft with her name on it. The “Cause” section is blank / marked “TBD.” She leaves shaken, realizing Ethan may be planning to forfeit her retirement stock.',
      witnesses: ['s_005']
    },
    {
      time: 'DAY BEFORE — 9:30 PM',
      description:
        'Arjun quietly exports a finance audit trail (expense approvals + vendor invoices) showing Vivian used company funds for personal luxury purchases. He saves it as “Finance Exceptions.”',
      witnesses: ['s_003']
    },
    {
      time: '7:10 AM',
      description:
        'Stephanie arrives early to set up QKO rooms, print the "Q4 Board Decks", and prep the executive pantry for Ethan’s routine.',
      witnesses: ['s_005']
    },
    {
      time: '7:25 AM',
      description: 'Ethan’s green “wellness juice” kit is prepared in the executive pantry.',
      witnesses: ['s_005']
    },
    {
      time: '7:40 AM',
      description:
        'Brad arrives, loudly rehearses “motivational” lines, and mixes a neon nootropic drink. He looks unusually jittery.',
      witnesses: ['s_001']
    },
    {
      time: '7:55 AM',
      description:
        'Celeste sees Brad receiving a small packet from a shady person near the lobby entrance when she arrived at the company.',
      witnesses: ['s_001', 's_002']
    },
    {
      time: '7:58 AM',
      description:
        'Celeste spends the morning frantically covering her tracks on prior “for cause” terminations (including pregnant employees), pulling and re-filing paperwork and printing policies to look “compliant” before the board update.',
      witnesses: ['s_002']
    },
    {
      time: '8:05 AM',
      description: 'Vivian receives a courier delivery and hides it quickly.',
      witnesses: ['s_004']
    },
    {
      time: '8:10 AM',
      description:
        'Arjun passes near the pantry corridor, asks Stephanie about deck order, then returns to demo prep. He seems unusually tense.',
      witnesses: ['s_003', 's_005']
    },
    {
      time: '8:20 AM',
      description:
        'Arjun prints a thin packet labeled “Finance Exceptions” then slips it into his laptop bag. Vivian doesn’t notice.',
      witnesses: ['s_003']
    },
    {
      time: '8:35 AM',
      description:
        'Ethan arrives on the 34th floor and opens the “RESET: TRUST” deck.',
      witnesses: ['all']
    },
    {
      time: '8:40 AM',
      description:
        'Brad, Celeste, Arjun, Vivian, and Stephanie enter the War Room.',
      witnesses: ['all']
    },
    {
      time: '8:45 AM',
      description:
        'Ethan has brief, tense exchanges with each executive. Everyone leaves convinced they might be the scapegoat.',
      witnesses: ['all']
    },
    {
      time: '8:50 AM',
      description:
        'During QKO prep, Ethan consumes a quick espresso, several swigs of water, a few bites of a snack bar, and finishes his usual green wellness juice.',
      witnesses: ['all']
    },
    {
      time: '9:05 AM',
      description:
        'Ethan begins sweating and becomes unusually irritable shortly after finishing his food and drinks. It’s written off as QKO stress and caffeine.',
      witnesses: ['all']
    },
    {
      time: '9:18 AM',
      description:
        'Ethan collapses in the War Room minutes after finishing the espresso/water/snack/green juice sequence. No obvious trauma. Immediate chaos and narrative control attempts begin.',
      witnesses: ['all']
    },
    {
      time: '9:30 AM',
      description:
        'Executives argue about messaging. Orchid Capital is blamed aloud despite no verified evidence Orchid exists. Executives all think Orchid Capital somehow assassinated Ethan.',
      witnesses: ['all']
    }
  ],

  suspects: [
    {
      id: 's_001',
      name: 'Brad Kline',
      role: 'SVP of Sales',
      description: 'Loudly confident, painfully “LinkedIn.” Talks in bullet points. Always “closing.”',
      personality:
        'Bombastic and performative. Posts like a r/linkedinlunatics mascot. Secretly fragile and validation-starved; terrified of being named scapegoat.',
      timeline:
        'Claims he arrived at 7:40 AM, rehearsed his QKO speech, mixed his nootropic drink, then stayed in the bullpen until he joined the War Room at 8:40 AM.',
      motive:
        'Brad knows one exec will be scapegoated. His sales org has multiple borderline-illegal tactics (partner slush funds, signature “accidents”), making him an obvious fall person if Ethan chooses.',
      secret:
        'That morning packet? Cocaine. He uses it to pump himself up because he’s terrified of being scapegoat. His family thinks he’s a loser who submits to Ethan, and he can’t handle the shame.',
      truthPayload:
        'Yes, I got a packet. And no, it wasn’t poison — it was cocaine. I was scared out of my mind I’d be the scapegoat. You think I’m confident? My wife and kids think I’m pathetic. Ethan owned me. I did shady sales things, sure — partner funds, pressure tactics. But I didn’t poison him. If I wanted him gone, I’d leak him, not kill him.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case13/BradKline.png',
      postGameReveal:
        'Brad is innocent. His “shady packet” is a red herring: cocaine, not poison. He had access to communal drinks and carried questionable substances, but Ethan did not consume Brad’s mixes. Brad’s secret explains motive and panic without matching the controlled poison path.',
      secretKeywords: [
        'cocaine',
        'packet',
        'drugs',
        'dealer',
        'partner fund',
        'slush',
        'forge',
        'bribes',
        'bribe',
        'bribery',
        'corruption'
      ],
      study: {
        perspective: "He presents himself as the closer who carries the company. Privately he knows Ethan owned him and that his own family thinks he is a loser for it. He takes Celeste for 'HR cosplay' out to frame Sales and Vivian for 'anti-growth'.",
        emotions: "Performed confidence over real panic and shame. He was unusually jittery all morning.",
        motivations: "To avoid being the scapegoat, and to look like a winner to his wife and children.",
        fears: "Being named in the board deck; the packet being taken for poison; how much Stephanie knows about him.",
        whyTheyLie: "His account of rehearsing and then staying in the bullpen leaves out a trip to the lobby entrance, where he took a small packet from a shady person. It was cocaine, to pump himself up.",
        truth: [
          { time: "7:40 AM", what: "Arrives, loudly rehearses his motivational lines and mixes a neon nootropic drink." },
          { time: "7:55 AM", what: "Takes a small packet of cocaine from a shady person near the lobby entrance. Celeste sees it as she arrives." },
          { time: "8:40 AM", what: "Enters the War Room with the others. At 8:45 AM he has his tense exchange with Ethan." },
        ],
        gives: "The packet was cocaine, not poison, and Ethan never drank Brad's mixes. He admits the shady sales tactics that made him a candidate for scapegoat, and says that if he had wanted Ethan gone he would have leaked on him, not killed him.",
        tell: "Talks in bullet points and gets louder and more 'LinkedIn' the more frightened he is.",
      },
      relationships: [
        {
          targetId: 's_002',
          type: 'Distrust',
          description: 'Celeste Wynn (CHRO): Calls her “HR cosplay” and thinks she’s out to frame Sales.'
        },
        {
          targetId: 's_003',
          type: 'Colleague',
          description: 'Arjun Mehta (CTO): Thinks he is slow and always talking about "technical debt" when Brad needs features.'
        },
        {
          targetId: 's_004',
          type: 'Conflict',
          description: 'Vivian Cho (CFO): Hates her expense scrutiny—calls her “anti-growth.”'
        },
        {
          targetId: 's_005',
          type: 'Dependence',
          description: 'Stephanie Rowley (EA): Needs her to make him look good; fears she knows too much about him.'
        }
      ]
    },

    {
      id: 's_002',
      name: 'Celeste Wynn',
      role: 'CHRO',
      description:
        'Thinks she’s a mastermind. Speaks in smug HR euphemisms. Everyone else exchanges looks.',
      personality:
        'Overconfident and calculating in her own mind; sloppy and transparent in reality. In scapegoat season, she panics and makes herself look worse.',
      timeline:
        'Claims she spent the morning “protecting the company,” cleaning up HR documentation until she joined the War Room at 8:40 AM.  She claimed she never touched any food/drinks. Says she only spoke to Ethan briefly about “culture.”',
      motive:
        'Celeste knows one exec will be scapegoated. HR is always a convenient villain, and Celeste has helped Ethan fire multiple employees “for cause” under questionable circumstances — making her a perfect fall person.',
      secret:
        'She has helped Ethan execute questionable “for cause” terminations (including pregnant women), and she spent the morning frantically covering paper trails. The day before, Ethan ordered her to draft a “for cause” termination letter for Stephanie.',
      truthPayload:
        'I was being… proactive. I’m not stupid –  I knew someone would be blamed. HR always gets blamed.\n\nYes, I’ve helped Ethan terminate people for cause to save on severance costs. Sometimes it was pregnant women. And yes – I spent this morning cleaning up paper trails on prior “for cause” terminations, because I knew the board update could turn into a witch hunt.\n\nAnd about Stephanie: Ethan did have me prepare a “for cause” letter for her yesterday. He told me to draft it, print it, and that he’d “add the cause later.” That’s what he does – he likes having the paperwork ready before the story.\n\nBut I didn’t poison him. I needed him alive to tell me who he planned to sacrifice.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case13/CelesteWynn.png',
      postGameReveal:
        'Celeste is innocent. Her “mastermind cleanup” makes her look extremely suspicious, but it’s defensive behavior tied to past HR misconduct. The termination draft for Stephanie was ordered by Ethan the day before and did not require Celeste to handle Ethan’s founder-routine green juice.',
      secretKeywords: [
        'termination',
        'severance',
        'fire',
        'pregnant',
        'discrimination',
        'paper trail',
        'cleanup',
        'retaliation',
        'draft'
      ],
      study: {
        perspective: "She believes she is the smartest person in the building and that HR is always blamed, so she must get ahead of it. She would like to pin everything on Sales, thinks Arjun soft, and regards Stephanie as replaceable.",
        emotions: "Smug on the surface and panicking underneath. The harder she works to look compliant, the worse she looks.",
        motivations: "To survive the board update, and to find out who Ethan meant to sacrifice.",
        fears: "Her past 'for cause' terminations, pregnant women included, coming to light, and being cast as the villain for decisions that were Ethan's.",
        whyTheyLie: "'Protecting the company' is a euphemism for cleaning up her own paper trail. It also leaves out the letter Ethan had her prepare for Stephanie the day before.",
        truth: [
          { time: "Day before, 6:45 PM", what: "On Ethan's instruction, drafts and prints a 'for cause' termination letter for Stephanie, cause to be added later. She keeps it in her office, which has glass walls." },
          { time: "7:55 AM", what: "Arrives and sees Brad taking a small packet from a shady person near the lobby entrance." },
          { time: "7:58 AM", what: "Spends the morning pulling and re-filing paperwork on earlier 'for cause' terminations and printing policies, to look compliant before the board update." },
          { time: "8:40 AM", what: "Enters the War Room with the others." },
        ],
        gives: "The key to the case: Ethan ordered a 'for cause' letter for Stephanie the day before, and the printed draft sat in a glass-walled office. She also saw Brad's packet, and she needed Ethan alive to learn who he planned to name.",
        tell: "Speaks in smug HR euphemisms while everyone else exchanges looks.",
      },
      relationships: [
        {
          targetId: 's_001',
          type: 'Rivalry',
          description: 'Brad Kline (SVP Sales): Wants to pin everything on Sales because it’s politically easy.'
        },
        {
          targetId: 's_003',
          type: 'Dismissive',
          description: 'Arjun Mehta (CTO): Thinks he is soft and easily manipulated.'
        },
        {
          targetId: 's_004',
          type: 'Colleague',
          description: 'Vivian Cho (CFO): Respects her ruthlessness but views her as a liability if the books are opened.'
        },
        {
          targetId: 's_005',
          type: 'Threat',
          description: 'Stephanie Rowley (EA): Sees Stephanie as replaceable—useful until she isn’t.'
        }
      ]
    },

    {
      id: 's_003',
      name: 'Arjun Mehta',
      role: 'CTO',
      description:
        'Always talking about “alignment” and “we’re in this together.” Smiles like a keynote slide.',
      personality:
        'Warm, team-first talk, but privately hyper self-preservative. In scapegoat season, he becomes rigid and anxious — but he’s not reckless.',
      timeline:
        'Claims he spent the morning finalizing the QKO demo and coordinating livestream tech until he joined the War Room at 8:40 AM. Says he only passed the pantry corridor to ask Stephanie about deck sequencing.',
      motive:
        'Arjun knows one exec will be scapegoated. Tech can easily be blamed for “privacy shortcuts,” and he has signed off on ethically gray data “visibility” under Ethan. If he loses this job, his H-1B status and years of green card progress may collapse.',
      secret:
        'He cannot lose this job: he is on H-1B and losing his role likely forces him back to India, destroying years of green card progress. But instead of killing Ethan, Arjun has a survival plan: he has compiled proof Vivian used company funds for personal luxury spending, and he intends to steer the scapegoat spotlight onto her during the board update. Vivian does not know he has this proof.',
      truthPayload:
        'I can’t be the scapegoat. I literally can’t. If I lose this job, I’m out of the country — I will lose my place in the green card line. Ethan knew that.\n\nBut I didn’t poison him. I had another way. I have proof Vivian’s been using company money like her personal Amex. Approvals, invoices, the whole audit trail. If Ethan tried to pin this on me, I was going to redirect the blame in the meeting.\n\nAnd before you ask — no, Vivian doesn’t know I know.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case13/ArjunMehta.png',
      postGameReveal:
        'Arjun is innocent. He had the strongest “need-to-survive” motive due to visa status, but he also had a credible non-murder plan: he prepared evidence to pin Vivian as scapegoat during the board update. That alternative path reduces his incentive to poison Ethan, and he lacked the unique access to Ethan’s founder-routine green juice.',
      secretKeywords: [
        'h-1b',
        'visa',
        'green card',
        'deport',
        'self-preservative',
        'data backdoor',
        'client visibility',
        'finance exceptions',
        'audit trail'
      ],
      study: {
        perspective: "He talks about alignment and being in this together, and privately looks after himself first. He cannot afford to be the one who falls, so he has made sure someone else can be: Vivian, who has no idea.",
        emotions: "Warm in manner, rigid and anxious underneath. Tense, but not reckless.",
        motivations: "To keep the job that keeps him in the country, by any means short of violence.",
        fears: "Losing his H-1B status and years of green card progress, and being blamed for the data shortcuts he signed off.",
        whyTheyLie: "Demo prep and livestream tech are true as far as they go. He leaves out the audit trail on Vivian that he exported the night before and printed that morning, because it is a weapon he meant to use by surprise.",
        truth: [
          { time: "Day before, 9:30 PM", what: "Quietly exports a finance audit trail of expense approvals and vendor invoices showing Vivian spent company funds on personal luxuries. Saves it as 'Finance Exceptions'." },
          { time: "8:10 AM", what: "Passes the pantry corridor, asks Stephanie about the order of the decks, and goes back to demo prep." },
          { time: "8:20 AM", what: "Prints a thin packet labelled 'Finance Exceptions' and slips it into his laptop bag. Vivian does not notice." },
          { time: "8:40 AM", what: "Enters the War Room with the others." },
        ],
        gives: "He explains the printer log and his pass by the pantry, and exposes Vivian's spending. His plan to redirect the blame in the meeting shows he had a way out that did not need Ethan dead. He also knows what everyone knows: only Stephanie makes Ethan's juice.",
        tell: "Keynote smile and team-first phrases that tighten when visas or the printout come up.",
      },
      relationships: [
        {
          targetId: 's_001',
          type: 'Frustration',
          description: 'Brad Kline (SVP Sales): Always overpromising features Arjun has to build.'
        },
        {
          targetId: 's_002',
          type: 'Caution',
          description: 'Celeste Wynn (CHRO): Knows she tracks everything and is careful around her.'
        },
        {
          targetId: 's_004',
          type: 'Leverage',
          description:
            'Vivian Cho (CFO): Has proof Vivian used company funds for personal luxury spending and plans to pin her as scapegoat; Vivian doesn’t know he has it.'
        },
        {
          targetId: 's_005',
          type: 'Observation',
          description:
            'Stephanie Rowley (EA): Everyone knows Ethan is helpless without her: Stephanie makes his juice, prepares documents for him, and does whatever he needs.'
        }
      ]
    },

    {
      id: 's_004',
      name: 'Vivian Cho',
      role: 'CFO',
      description:
        'Speaks in “prudence,” “runway,” and “discipline.” Her accessories cost more than the office furniture.',
      personality:
        'Cold, crisp “responsible” voice. Privately impulsive, lavish, and cornered. In scapegoat season, she’s ruthless about narrative control.',
      timeline:
        'Claims she handled a courier issue and finance prep, then joined the War Room at 8:40 AM. Says she never went near Ethan’s drink.',
      motive:
        'Vivian knows one exec will be scapegoated. Finance is a classic fall bucket (“cook the books,” “misclassified spend”), and her expense practices would ruin her if surfaced.',
      secret:
        'She preaches discipline but lives lavishly and is in severe private debt. She is expensing meals and business class, 5-star hotel trips using the company’s budget and she approves her own spending as the CFO. The courier delivered a Rolex Daytona watch to her that morning (that she bought online).',
      truthPayload:
        'Yes, I have debt. Yes, I was expensing the company’s funds on some items. I received the Rolex Daytona I ordered this morning. That doesn’t make me a killer. And if a scapegoat was coming, I needed leverage, not chaos. Also: Ethan didn’t eat the communal junk. He had his gross founder shot. That’s not my domain.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case13/VivianCho.png',
      postGameReveal:
        'Vivian is innocent. She’s desperate and has motive to avoid being scapegoated, but her opportunity does not align with Ethan’s constrained consumption path. She also does not realize Arjun has a prepared audit trail against her.',
      secretKeywords: ['debt', 'lavish', 'expense', 'luxury', 'company budget', 'rolex', 'daytona'],
      study: {
        perspective: "She speaks the language of prudence and lives the opposite. She assumes Arjun is trapped and compliant, thinks Brad a lawsuit risk and Celeste someone who tries too hard, and resents that an assistant holds stock worth millions.",
        emotions: "Cold and crisp in public. Privately impulsive and cornered by debt.",
        motivations: "To keep her expenses buried and to control the story if a scapegoat is coming. In her words she needed leverage, not chaos.",
        fears: "The books being opened: her debts, the self-approved spending and the watch.",
        whyTheyLie: "'A courier issue' is a Rolex Daytona she ordered online, delivered to the office and hidden at once. Explaining it means explaining how a CFO in severe private debt pays for it.",
        truth: [
          { time: "8:05 AM", what: "Receives a courier delivery, the Rolex Daytona, and hides it quickly." },
          { time: "8:40 AM", what: "Enters the War Room with the others." },
        ],
        gives: "The courier parcel was a watch, not a poison. She points at the right object, Ethan's 'gross founder shot', as something outside her domain, and from the shareholder list she knows Stephanie owns stock worth millions.",
        tell: "Says 'prudence', 'runway' and 'discipline' while wearing accessories that cost more than the office furniture.",
      },
      relationships: [
        {
          targetId: 's_001',
          type: 'Disdain',
          description: 'Brad Kline (SVP Sales): Thinks Brad’s tactics create lawsuit risk and quarter-to-quarter volatility.'
        },
        {
          targetId: 's_002',
          type: 'Colleague',
          description: 'Celeste Wynn (CHRO): Useful for handling personnel issues, but Vivian thinks she tries too hard.'
        },
        {
          targetId: 's_003',
          type: 'Underestimation',
          description:
            'Arjun Mehta (CTO): Assumes Arjun is trapped and compliant; doesn’t realize he has an audit trail ready to pin her as scapegoat.'
        },
        {
          targetId: 's_005',
          type: 'Envy',
          description: 'Stephanie Rowley (EA): Can see the shareholder list and knows Stephanie owns millions worth of stock.'
        }
      ]
    },

    {
      id: 's_005',
      name: 'Stephanie Rowley',
      role: 'Executive Assistant',
      description: 'Quiet, precise, humble. Knows everyone’s calendar. Everyone underestimates her.',
      personality:
        'Unassuming and calm. The quiet observer. She knows everyone’s secrets because she’s always there and never “matters”, until she does.',
      timeline:
        'Claims she arrived early to set up QKO rooms, prepared Ethan’s green wellness juice exactly as always, and spent the morning printing "Board Decks" (not the finance reports) until she enters the War Room at 8:40 AM. She frames Orchid as an external activist short-seller smear campaign.',
      motive:
        'Stephanie knows one exec will be scapegoated, and she has reason to believe it will be her: she saw a “FOR CAUSE” termination draft with her name on it the day before. If Ethan fires her for cause, she loses her entire retirement.',
      secret:
        'Stephanie has a bizarre legacy vesting term: her stock only vests when she retires at 60. It’s worth ~$3M and is her entire retirement plan. If she’s terminated “for cause,” she loses it. For weeks she has been feeding rumors to journalists and anonymous X accounts to force the board to replace Ethan with a competent CEO so the company survives long enough for her to retire and vest.',
      truthPayload:
        'I didn’t want him dead. I wanted him replaced. A good CEO, a course correction — so my stock is still worth something when I retire in ten years. My shares only vest at 60. It was a weird early-days term.\n\nYes, I’ve talked to reporters. I’ve nudged rumors. People kept quoting “Orchid Capital,” so I let them. I thought public pressure would force the board to act.',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case13/StephanieRowley.png',
      postGameReveal:
        'Stephanie is the killer. She seeded the Orchid rumor to remove Ethan and protect her retirement vesting, but when she saw the “FOR CAUSE” termination draft with her name on it the day before, she realized Ethan knew she was leaking rumors to the press, and her entire retirement could be wiped out if she is fired. She used the only uncontested window: the early-morning founder-routine green juice prep in the executive pantry. Everyone had access to communal food and drinks; only Stephanie controlled Ethan’s consistent, private consumption path.',
      secretKeywords: ['orchid capital', 'stock', 'retire', 'vesting', 'vest', 'for cause', 'retirement', 'millions'],
      study: {
        perspective: "She has been there since the early days, always in the room and never counted. She thinks the company needs a competent CEO if it is to last the ten years until her stock vests, and she has spent weeks trying to make the board see that. After the letter, Ethan is no longer a problem for the company but a man who can erase her retirement whenever he chooses.",
        emotions: "Calm and precise on the surface. Shaken since 7:05 PM the evening before, and by morning the panic has hardened into a decision.",
        motivations: "To keep her stock alive until she retires at 60. First by having Ethan replaced, then by making sure he could not name her.",
        fears: "Termination for cause, and anyone connecting her to the Orchid rumours or learning that she saw the draft.",
        whyTheyLie: "Almost everything she says about her morning is true, which is its strength: she arrived early, set up the rooms, printed the decks and made the juice 'exactly as always'. What she hides is that she is the source of the rumours she calls an outside smear, and that she knew what was waiting for her.",
        truth: [
          { time: "For weeks", what: "Feeds rumours to journalists and anonymous X accounts, letting the name 'Orchid Capital' stand, to push the board into replacing Ethan." },
          { time: "Day before, 7:05 PM", what: "Passing Celeste's glass-walled office, sees the 'FOR CAUSE TERMINATION' draft with her name on it and the cause left blank. Leaves shaken." },
          { time: "7:10 AM", what: "Arrives early, sets up the QKO rooms, prints the Q4 Board Decks and prepares the executive pantry for Ethan's routine." },
          { time: "7:25 AM", what: "Alone in the pantry, prepares Ethan's green wellness juice and poisons it." },
          { time: "8:10 AM", what: "Answers Arjun's question about the order of the decks near the pantry corridor." },
          { time: "8:40 AM", what: "Enters the War Room with the others. At 8:50 AM Ethan finishes the juice." },
        ],
        gives: "Admitting the secret gives the detective the vesting term, the $3M at stake and the truth about Orchid: she wanted Ethan replaced, not dead. What catches her is the letter and the routine. Celeste's draft, seen through the glass the evening before, made her motive urgent in a way nobody else's was, and of the four things Ethan consumed only the juice passed through one pair of hands, hers, before anyone else had arrived.",
        tell: "Quiet, humble and exact. She knows a private fact about every person in the room.",
      },
      relationships: [
        {
          targetId: 's_001',
          type: 'Observation',
          description: 'Brad Kline (SVP Sales): Knows his family thinks he’s a loser who submits to Ethan.'
        },
        {
          targetId: 's_002',
          type: 'Observation',
          description: 'Celeste Wynn (CHRO): Knows Celeste thinks she’s brilliant, and she has fired some pregnant employees for Ethan.'
        },
        {
          targetId: 's_003',
          type: 'Observation',
          description: 'Arjun Mehta (CTO): Knows Arjun is self-preservative and saw him printing something that wasn\'t the demo.'
        },
        {
          targetId: 's_004',
          type: 'Observation',
          description: 'Vivian Cho (CFO): Once saw Vivian carrying a Birkin in a mall while preaching “discipline.”'
        }
      ]
    }
  ]
};

/*
GROUND TRUTH — CASE 013: Synergy to Die For

WHAT REALLY HAPPENED:
- Ethan dies from a fast-acting arrhythmia poison delivered via his personal “green wellness juice” shot.
- On QKO mornings, Ethan is routine-driven but not exclusive: he often has a small espresso, water, a quick snack, and his usual green wellness juice.
- He does not rely on communal coffee/snacks/supplements in any consistent way, but he consumed multiple items right before death.

KILLER:
- Stephanie Rowley (s_005)

WHY STEPHANIE DID IT:
- Stephanie’s legacy stock only vests when she retires at 60 (about 10 years away). It’s worth ~$3M and is her entire retirement plan.
- The day before QKO, Ethan orders Celeste to draft/print a “FOR CAUSE” termination letter for Stephanie but says he will “add the cause later.”
- Stephanie sees the printed draft with her name on it before she leaves the office that evening (the “Cause” section is blank / “TBD”). She realizes Ethan can terminate her “for cause” at any moment.
- “For cause” would forfeit Stephanie’s unvested retirement stock.
- Stephanie has been feeding rumors to journalists and anonymous X accounts for weeks to pressure the board into replacing Ethan with a competent CEO (so the company survives long enough for her to retire and vest).
- When Stephanie realizes Ethan may remove her before any board-driven CEO replacement happens (and before she can safely retire and vest), she panics and chooses the only action that guarantees he cannot name her scapegoat: she kills him before the board update.

METHOD / OPPORTUNITY:
- Stephanie arrives early (7:10 AM) and prepares Ethan’s green wellness juice kit in the executive pantry at 7:25 AM.
- She adulterates Ethan’s juice (or swaps in a laced ingredient) before anyone else is fully present, exploiting her uncontested access to his founder routine.
- Ethan is picky and relies on Stephanie for the founder routine: no one touches his green juice sludge except Stephanie.
- Ethan collapses minutes after finishing the espresso/water/snack/green juice sequence.

KEY RED HERRINGS (WHY THE OTHERS LOOK GUILTY):
- Brad’s “packet from a shady person” is real — but it’s cocaine, not poison. He took it because he feared being scapegoat.
- Celeste’s frantic HR “cleanup” is real — but it’s about covering paper trails for prior questionable “for cause” terminations (including pregnant employees), not murdering Ethan.
- Arjun’s motive is extreme (visa/green card), but he has a non-murder survival plan: he intends to redirect scapegoat blame onto Vivian using an audit trail of her personal luxury spending on company funds (saved as “Finance Exceptions” and printed at 8:20 AM).
- Vivian has private debt and questionable corporate expenses (including a Rolex delivery), but she lacks the controlled access to Ethan’s consistent intake path.

LOGIC CHECK (AIRTIGHTNESS):
1) Motive:
   - ALL five have motive because all five could be scapegoated and all five have borderline-illegal exposure.
2) Means:
   - Many questionable substances exist in the environment (nootropics, powders, “biohacker” snacks, cocaine).
   - The death mechanism is targeted poison delivery.
3) Opportunity:
   - Opportunity is broad: multiple consumables were present and consumed during the meeting; each suspect had proximity/access in the War Room window.
   - However, only Stephanie is documented preparing the founder kit in the pantry at 7:25 AM.
   - Ethan relies on Stephanie for the founder routine: no one touches his green juice except Stephanie.
4) Incentive structure:
   - Arjun has a strong motive to survive, but also a viable “boardroom weapon” (Finance Exceptions proof against Vivian), making murder less necessary for him.
   - Stephanie’s incentive is uniquely time-critical: a “for cause” termination would forfeit her entire retirement vesting, pushing her toward a desperate, immediate act.

Conclusion:
- When motive is universal, opportunity + time-critical incentive becomes the discriminator.
- The only suspect with motive + method + unique opportunity aligned to Ethan’s actual consumption is Stephanie Rowley.
*/
