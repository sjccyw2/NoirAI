
import { Scenario } from '../types';

export const CASE_001: Scenario = {
  id: 'case_001',
  title: 'The Midnight Whistle',
  era: 'Victorian London, 1885',
  difficulty: 'Medium',
  introText: `London, 1885. The city is a labyrinth of shadows and gaslight, choked by a pea-soup fog that tastes of coal dust and secrets. You are a detective of no small repute, having cut your teeth on the grimy streets of Whitechapel, but tonight’s affair calls for a touch more refinement—and considerably more discretion. Inspector Lestrade has summoned you urgently to King's Cross Station, where the magnificent "Silver Arrow," a locomotive of unparalleled luxury, sits hissing steam on the platform, delayed by a most grievous discovery.

Lord Alistair Blackwood, a railway tycoon whose ambition was rivaled only by his ruthlessness, has been found dead in his private carriage. The train was set to depart for Edinburgh at the stroke of midnight, carrying with it a party of Blackwood’s closest associates and bitterest rivals. Now, it is a steel coffin. Blackwood lies slumped over his mahogany desk, a half-finished glass of brandy spilling amber liquid across blueprints for a controversial new rail line—a line that would have bulldozed the homes of thousands.

His face is contorted, a mask of agony, and the air in the carriage is thick with the scent of bitter almonds: cyanide. The carriage opens only onto a single corridor door, which was kept closed and watched by a guard; visitors had to knock and be admitted one by one. Only five individuals had been granted audience with his Lordship in the hour preceding his demise. The snow has begun to fall outside, blanketing the station in silence, but inside the Silver Arrow, the temperature is rising. You must navigate a minefield of Victorian etiquette, hidden vices, and desperate lies. Everyone had a reason to want Blackwood dead, but only one had the nerve to strike before the whistle blew.`,
  commonKnowledge: "Lord Alistair Blackwood was found dead in his private carriage on the Silver Arrow train just before its scheduled midnight departure. Guests were present at the station and boarding the luxury locomotive during the hour preceding the discovery.",
  summary: "London, 1885. A ruthless tycoon poisoned on a luxury train amidst the Victorian fog. Decode alibis, etiquette, and lies before the midnight departure.",
  tags: ["#VictorianEra", "#LuxuryTrain", "#LockedCarriage"],
  crimeScene: {
    victimName: 'Lord Alistair Blackwood',
    causeOfDeath: 'Poisoning (Cyanide likely, almond scent present)',
    location: 'Private Carriage of the Silver Arrow Train, King\'s Cross Station',
    timeOfDeath: '11:30 PM',
    clues: [
      'A half-empty glass of brandy with a faint almond smell sits on the desk; no other drinking vessels are present.',
      'A preliminary report from the station surgeon: cyanide taken by mouth acts within minutes, and a lethal dose usually kills within 10–20 minutes. Given the state of the body, Blackwood likely ingested the poison between about 11:05 PM and 11:15 PM.',
      'Faint muddy female-sized footprints leading from the carriage door toward the window.',
      'A single gold cufflink lies under the desk, and it does not match the set on Blackwood\'s shirt.',
      'A crumpled IOU from the Golden Hart Gaming Club lies near the carriage entrance.',
      'The corridor guard reports that Dr. Vane\'s leather medical bag reeks faintly of a sweet, smoky odor.',
      'In a coat hanging in the nearby cloak compartment, there is a thick unsealed envelope stuffed with banknotes and a draft proposal to delay construction of Blackwood\'s new rail line.'
    ],
    backgroundStory: 'Lord Blackwood was celebrating the completion of his new rail line. He invited his closest associates and family for a pre-departure drink in his private carriage, which could only be accessed via the guarded corridor door.'
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case1/Crimescene.png',
  killerId: 's_003',
  // The cold open. It shows the discovery, never the murder, and nothing in it
  // points towards or away from any suspect.
  opening: [
    {
      image: 'open/01-station.png',
      caption: "London, 1885. King's Cross.",
      say: "London, eighteen eighty-five. King's Cross, an hour before midnight. The Silver Arrow sits at the platform, breathing steam into the fog.",
    },
    {
      image: 'open/02-blackwood.png',
      caption: 'Lord Alistair Blackwood, railway tycoon.',
      say: 'In his private carriage, Lord Alistair Blackwood is celebrating. His new line will make him richer. It will also flatten a thousand homes.',
    },
    {
      image: 'open/03-door.png',
      caption: 'One door. One guard.',
      say: 'The carriage has one door, and a guard on it. Nobody goes in without knocking.',
    },
    {
      image: 'lineup',
      caption: 'Five visitors in his last hour.',
      say: 'In his last hour, five people come to that door. His wife. His partner. His doctor. The maid. And his rival.',
    },
    {
      image: 'open/05-found.png',
      caption: '11:45 PM. Found dead.',
      say: 'At a quarter to midnight, the guard opens the door. Blackwood is slumped across his desk, and the air smells of bitter almonds.',
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'Cyanide. Five visitors. One of them did it. And this train is going nowhere, detective, until you say who.',
    },
  ],
  // The scene walk. Each hotspot is one exhibit; its line carries that exhibit's
  // facts and nothing more. Yaw and pitch are set from the finished panorama.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: -7, pitch: -10 },
    greeting: "Here we are, boss. Nobody's touched a thing. Look around, and tap anything that catches your eye, or just ask me.",
    hotspots: [
      {
        clue: 0,
        yaw: -34,
        pitch: -11,
        label: 'Brandy glass',
        line: "Brandy, half gone. And smell that, boss: bitter almonds. That's our poison. It's the only glass in here, too. Nothing else to drink from.",
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: 19,
        pitch: -5,
        label: "The surgeon's report",
        line: "The station surgeon's had a look at him. Cyanide by mouth works in minutes and kills in ten to twenty. He puts the fatal swallow between five past and a quarter past eleven.",
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: 85,
        pitch: -43,
        label: 'Muddy footprints',
        line: "Muddy prints, boss. Small ones, a woman's shoe, going from the door towards the window.",
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: -7,
        pitch: -61,
        label: 'Gold cufflink',
        line: "Under the desk: one gold cufflink. And it isn't his lordship's. Both of his are still on his shirt.",
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: 106,
        pitch: -38,
        label: 'Crumpled paper',
        line: 'A crumpled paper by the door. An IOU from the Golden Hart Gaming Club. Somebody here owes somebody money.',
        photo: 'scene/clue-5.png',
      },
      {
        clue: 5,
        yaw: 104,
        pitch: 15,
        label: 'The corridor guard',
        line: "The guard on the corridor noticed one thing. Doctor Vane's medical bag had a smell to it. Sweet and smoky, he says.",
        photo: 'scene/clue-6.png',
      },
      {
        clue: 6,
        yaw: 141,
        pitch: 8,
        label: 'Coat in the cloak compartment',
        line: "A coat, hanging in the cloak compartment. In the pocket, a fat envelope of banknotes, not even sealed, and a draft proposal to delay Blackwood's new line.",
        photo: 'scene/clue-7.png',
      },
    ],
    extras: [
      { name: 'The body', detail: 'Lord Blackwood, slumped across his desk, his face twisted. No wound on him. The surgeon has him down as poisoned.' },
      { name: 'The papers on the desk', detail: "Plans for Blackwood's new rail line, the one that goes straight through people's homes. He was working over them when it took him." },
      { name: 'The door', detail: 'The only way in or out, onto the corridor. The guard was on it all evening and let visitors in one at a time.' },
      { name: 'The window', detail: 'Shut. Fog and snow outside. Nothing about it that helps yet.' },
      { name: 'The lamps, curtains, chairs and carpet', detail: 'Expensive, and nothing out of place.' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_001-x4m9t.mp3', cues: [0,9.82,19.41,25.49,34.98] },
    panels: [
      {
        image: 'finale/x4m9t-1.png',
        caption: "11:00 PM. The doctor's visit.",
        say: "Eleven o'clock. Pendelton leaves, his lordship's brandy still waiting on the desk. Doctor Vane comes in for his lordship's check-up. For the next quarter of an hour, they are alone.",
      },
      {
        image: 'finale/x4m9t-2.png',
        caption: 'A sedative, he called it.',
        say: 'Blackwood knows about the opium, and means to ruin him for it. So the doctor prepares a sedative. It goes into the brandy. It is cyanide.',
      },
      {
        image: 'finale/x4m9t-3.png',
        caption: '11:15 PM. Out past the guard.',
        say: 'At a quarter past, he walks out past the guard, with a nod for the maid, calm as a Sunday.',
      },
      {
        image: 'finale/x4m9t-4.png',
        caption: '11:20 PM. Still breathing.',
        say: 'At twenty past, the maid finds his lordship slumped and breathing hard. One glass on the desk, half empty. No water. No sedative.',
      },
      {
        image: 'finale/x4m9t-5.png',
        caption: 'Only one man was alone with him.',
        say: 'By half past eleven, Lord Blackwood is dead. And the only man who was alone with him at the right time is Doctor Silas Vane.',
      },
    ],
  },
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "Lord Blackwood had something on everyone who came to his carriage that night, and he used it on all of them. His physician was the only one left alone with him inside the window the poison allows. Dr. Vane put cyanide in the brandy and called it a sedative, walked out past the guard at 11:15 PM, and let four other people's lies do the rest.",
    victim: {
      who: "A railway tycoon whose ambition is matched only by his ruthlessness. His new line makes him richer and flattens the homes of thousands, and he is celebrating it. He runs the people around him the same way he runs the railway: by knowing what each of them cannot afford to lose.",
      perspective: "He believes he is the one person on the train who is safe. Everyone who knocks tonight wants something from him or is afraid of him, and he reads that as control. He sees the doctor as a tool he owns, not as a man with a bag full of drugs and nothing left to lose.",
      emotions: "Triumphant and contemptuous. He quarrels with his wife and his partner inside half an hour and is not shaken by either; he sets his brandy aside to enjoy after the doctor has finished.",
      motivations: "To finish the line, and to keep every dependant in his debt. He has cut Eleanor out of his will, is about to expose Pendelton's embezzlement, and is holding Vane's licence over him so that the doctor stays 'useful'.",
      fears: "None that show, and that is what kills him. He takes a drink prepared by a man he has just threatened with ruin.",
      lastHours: "10:30 PM, quarrels with Lady Eleanor about money. 10:45 PM, a heated argument with Pendelton over the accounts; he grabs Pendelton's arm and a cufflink falls. 11:00 PM, admits Dr. Vane for his check-up, his brandy still untouched. Between 11:05 and 11:15 PM he drinks what the doctor has prepared. By 11:20 PM he is slumped and breathing hard. By 11:30 PM he is dead.",
      holds: [
        { over: "s_001", what: "Cut her out of his will yesterday, while she is deep in debt to gambling dens." },
        { over: "s_002", what: "Was about to expose his embezzlement." },
        { over: "s_003", what: "Knew about the opium and threatened to have him struck off unless he stayed useful. Tonight was his 'last chance'." },
        { over: "s_004", what: "Fired her brother without cause; she still has to wait on him." },
        { over: "s_005", what: "His new line would bankrupt Sterling's shipping company, and he would not be bought off." },
      ],
    },
    evidence: [
      { meaning: "The murder weapon. Because it is the only vessel in the carriage, there was no sedative in water: whatever Blackwood was given, he was given in the brandy.", points: ["s_003"] },
      { meaning: "Fixes the poisoning between 11:05 and 11:15 PM. Only one person was alone with him then.", points: ["s_003"] },
      { meaning: "Mary's wet shoes, from her visit at 11:20 PM. They put her in the carriage, where she stole the watch and saw him still alive.", points: ["s_004"] },
      { meaning: "Arthur's, lost when Blackwood grabbed his arm during the 10:45 PM argument, before the brandy had been touched.", points: ["s_002"] },
      { meaning: "Lady Eleanor's gambling debts, the thing her dining-car story is hiding.", points: ["s_001"] },
      { meaning: "Opium smoke. It leads to the doctor's addiction, and through that to the hold Blackwood had over him.", points: ["s_003"] },
      { meaning: "Captain Sterling's bribe, which he never got to offer. It shows he came to buy Blackwood, not to kill him.", points: ["s_005"] },
    ],
    solution: {
      how: "During the 11:00 PM check-up Dr. Vane added cyanide to the brandy Blackwood had been saving and presented it as a sedative. He left at 11:15 PM; Blackwood was dead by 11:30 PM.",
      why: "Blackwood had found out about Vane's opium habit and threatened to have his licence stripped unless he remained useful. He told him tonight was his last chance.",
      proof: [
        "The surgeon puts the fatal swallow between 11:05 and 11:15 PM.",
        "Arthur saw the brandy untouched at 11:00 PM; Mary saw it half empty at 11:20 PM, with Blackwood already slumped.",
        "Between those two times only Dr. Vane was in the carriage, and the guard saw him leave at 11:15 PM.",
        "Vane says he gave a sedative in water and left immediately. There is no water glass, and he was there for a quarter of an hour.",
        "Eleanor was on the platform in front of the staff, Arthur and Mary were together in the linen closet, and Sterling never got through the door.",
      ],
    },
    continuity: [],
  },
  globalTimeline: [
    { time: "10:00 PM", description: "Guests board the Silver Arrow. Drinks served in the Dining Car.", witnesses: ["all"] },
    { time: "10:30 PM", description: "Lady Eleanor argues with Blackwood in his carriage about money. She leaves shortly after the quarrel.", witnesses: ["s_001", "s_004"] },
    { time: "10:45 PM", description: "Arthur Pendelton enters Blackwood's carriage with documents. A heated discussion about finances ensues.", witnesses: ["s_002", "s_004"] },
    { time: "11:00 PM", description: "Arthur leaves. Dr. Vane enters for Blackwood's checkup.", witnesses: ["s_002", "s_003", "s_004"] },
    { time: "11:05 PM", description: "Arthur and Mary slip into a linen closet down the corridor, unseen by most. They remain together there until Mary leaves at a quarter past to fetch fresh linen.", witnesses: [] },
    { time: "11:10 PM", description: "During the examination, Dr. Vane has Blackwood alone in the carriage. The poison is introduced under the guise of treatment.", witnesses: [] },
    { time: "11:15 PM", description: "Dr. Vane leaves. The corridor guard, posted outside, sees Vane exit and notes the door closing. Mary, just out of the linen closet for fresh linen, passes Dr. Vane in the corridor, and the doctor nods to her.", witnesses: ["s_003", "s_004"] },
    { time: "11:20 PM", description: "Mary enters the carriage to turn down the bed (and steal the watch). Blackwood is slumped at his desk, breathing heavily, but alive.", witnesses: ["s_004"] },
    { time: "11:25 PM", description: "Captain Sterling bangs on the door, gets no answer, assumes Blackwood is ignoring him, and leaves. The corridor guard later confirms Sterling never enters the carriage.", witnesses: ["s_005"] },
    { time: "11:30 PM", description: "Blackwood succumbs to the poison administered by Dr. Vane earlier.", witnesses: [] },
    { time: "11:35 PM", description: "The station surgeon later estimates, based on cyanide’s effects, that Blackwood ingested the poison between approximately 11:05 PM and 11:15 PM.", witnesses: [] },
    { time: "11:45 PM", description: "The Guard finds the body.", witnesses: ["all"] }
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Lady Eleanor Blackwood',
      role: 'The Estranged Wife',
      description: 'Elegant, cold, wearing mourning black already. Sharp features, pale skin.',
      personality: 'Haughty, defensive, intelligent; grows visibly tense and evasive when the topic of money, debts, or creditors is raised.',
      timeline: 'Claims she was in the dining car from 10:30 PM onwards, drinking tea and trying to calm her nerves.',
      motive: 'Blackwood cut her out of his will yesterday.',
      secret: 'She is heavily in debt to gambling dens.',
      truthPayload: 'I lied about the tea. I was on the platform meeting a loan shark. I have... considerable gambling debts. I stayed out there, arguing for more time, until the shouting started about Alistair\'s body. The conductor and the guard both saw me—ask them! But I didn\'t kill him!',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case1/LadyEleanorBlackwood.jpeg',
      postGameReveal: 'Lady Eleanor is innocent. She lied about the tea; she was meeting a loan shark on the platform to beg for time on her gambling debts, and did not return to the carriage before the body was found.',
      secretKeywords: ['gambling', 'debt', 'money', 'loan', 'wager', 'cards'],
      study: {
        perspective: "She regards the marriage as over in all but name and Alistair's death as an inconvenience that has come a day too late: the will was changed yesterday. To her the scandal worth hiding is the gambling, not the quarrel.",
        emotions: "Cold fury held under perfect manners. No grief; she is already in black. Real fear only shows when money, debts or creditors come up.",
        motivations: "To keep her debts out of sight and her standing intact, and to buy time from the men she owes.",
        fears: "Exposure as a gambler, and ruin now that the will has cut her off. A loan shark who will not wait.",
        whyTheyLie: "The tea in the dining car covers a meeting with a loan shark on the platform. She would sooner be suspected of murder than be known to owe money to a gaming club.",
        truth: [
          { time: "10:30 PM", what: "Argues with Blackwood in his carriage about money, and leaves." },
          { time: "After 10:30 PM", what: "On the platform with a loan shark, arguing for more time on her debts. The conductor and the guard both see her there." },
          { time: "11:45 PM", what: "Still on the platform when the shouting starts about the body. She never returns to the carriage." },
        ],
        gives: "An alibi the staff can confirm, which puts her outside for the whole of the poisoning window. The IOU from the Golden Hart Gaming Club by the carriage door is hers.",
        tell: "Grows tense and evasive the moment money, debts or creditors are raised.",
      },
      playbook: 'Eleanor knows nothing of Mary\'s or Arthur\'s private lives.',
      relationships: [
        { targetId: 'victim', type: 'Husband', description: 'Her husband in name only; the marriage was over. She feels no grief, is already in black, and does not pretend otherwise.' },
        { targetId: 's_002', type: 'Contempt', description: 'Thinks Arthur is a spineless worm.' },
        { targetId: 's_003', type: 'Client', description: 'Dr. Vane prescribes her "nerve tonics".' },
        { targetId: 's_004', type: 'Servant', description: 'A maid in the Blackwood household. Staff, nothing more; Eleanor has never given her a second thought.' },
        { targetId: 's_005', type: 'Husband\'s rival', description: 'Alistair\'s business rival; the new line threatens his shipping company. A loud man she knows only socially.' }
      ]
    },
    {
      id: 's_002',
      name: 'Arthur Pendelton',
      role: 'The Business Partner',
      description: 'Nervous, sweating, wearing a slightly ill-fitting suit. Round glasses.',
      personality: 'Anxious, stuttering, eager to please.',
      timeline: 'Says he was checking the cargo hold manifest until midnight.',
      motive: 'Blackwood was about to expose Pendelton\'s embezzlement.',
      secret: 'He is having an affair with the maid, Mary.',
      truthPayload: 'I wasn\'t in the cargo hold. I was... with Mary. In the linen closet down the corridor, from just after eleven. She went off to see to his lordship\'s bed, and I stayed there until the commotion started. We are in love! I embezzled to run away with her. When I left Blackwood at eleven, his brandy was untouched—he said he\'d enjoy it after the doctor was done poking at him. And if you found a cufflink under his desk, it\'s probably mine. He grabbed my arm when we argued, and I didn\'t notice I\'d lost it.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case1/ArthurPendelton.jpeg',
      postGameReveal: 'Arthur is innocent. He wasn\'t in the cargo hold; he was with Mary in the linen closet during the crucial window and embezzled money to run away with her. The stray cufflink under the desk is his, dropped during an earlier argument with Blackwood.',
      secretKeywords: ['affair', 'maid', 'linen', 'mary', 'cheating', 'lover'],
      study: {
        perspective: "He sees himself as a decent man in love who took a wrong turn for a good reason. Blackwood is the bully who was about to end him; Mary is the life he stole the money for.",
        emotions: "Close to panic. Guilt about the embezzlement, dread of exposure, and a tenderness for Mary he cannot stop himself defending.",
        motivations: "To run away with Mary, and to keep both the affair and the embezzlement from coming out.",
        fears: "Society learning about a maid; Lady Eleanor, who terrifies him; prison for the money. Above all, dragging Mary down with him.",
        whyTheyLie: "The cargo hold covers the linen closet. Admitting where he was means admitting who he was with.",
        truth: [
          { time: "10:45 PM", what: "Enters the carriage with documents. A heated argument about the finances; Blackwood grabs his arm and a gold cufflink falls under the desk." },
          { time: "11:00 PM", what: "Leaves as Dr. Vane arrives. The brandy is untouched; Blackwood says he will enjoy it after the doctor has finished." },
          { time: "11:05 PM", what: "In the linen closet down the corridor with Mary, talking about running away. She leaves at a quarter past for her duties; he stays there until the commotion starts." },
        ],
        gives: "The brandy was untouched at eleven, which starts the clock on the poisoning. He owns the cufflink, and he and Mary cover each other from just after eleven to a quarter past, which is the whole of the poisoning window.",
        tell: "Stutters, sweats and tries to please. He cannot hear Mary's name without reacting.",
      },
      playbook: 'Arthur and Mary are secret lovers and plan to run away together; this stays hidden until his secret is earned. Mary left the linen closet around a quarter past eleven for her duties; Arthur stayed there alone until the commotion.',
      relationships: [
        { targetId: 'victim', type: 'Business partner', description: 'His partner in the railway business, and a bully who could ruin him with a word. Arthur is shaken, and frightened.' },
        { targetId: 's_004', type: 'Maid', description: 'The Blackwood maid; a kind, quiet girl. He gets flustered whenever her name comes up. There is more between them that he keeps private: before saying anything further about her, he consults memory.' },
        { targetId: 's_001', type: 'Partner\'s widow', description: 'Arthur is terrified of her.' },
        { targetId: 's_003', type: 'Acquaintance', description: 'Blackwood\'s personal physician. Arthur passed him at the door at eleven as the doctor came in for the check-up.' },
        { targetId: 's_005', type: 'Partner\'s rival', description: 'Blackwood\'s rival in shipping; the new line would ruin him. Loud, and plainly thinks Arthur weak.' }
      ]
    },
    {
      id: 's_003',
      name: 'Dr. Silas Vane',
      role: 'The Personal Physician',
      description: 'Tall, gaunt, carrying a leather medical bag. Greying hair, calm demeanor.',
      personality: 'Clinical, arrogant, precise; his hands tremble faintly, and he bristles if questioned about drugs or opium dens.',
      timeline: 'Claims he examined Blackwood at 11:00 PM, administered a mild sedative dissolved in water, warned him not to touch alcohol afterwards, and left immediately.',
      motive: 'Blackwood held a threat over his medical licence and told him he must stay "useful"; tonight was his "last chance".',
      secret: 'He is an opium addict.',
      truthPayload: 'Fine. I have a... dependency. Opium. It steadies the hands. Blackwood found out and threatened to expose me, to have my license stripped if I did not remain... useful to him. He said tonight was my last chance to prove my loyalty.',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case1/Dr.SilasVane.jpeg',
      postGameReveal: 'Dr. Vane is the killer. He spiked the brandy with cyanide during the 11:00 PM checkup, masking it as a sedative. His opium addiction and Blackwood’s threats pushed him to murder during the only window when they were alone.',
      secretKeywords: ['opium', 'drug', 'addict', 'habit', 'morphine', 'sedative'],
      study: {
        perspective: "He considers himself the superior man in the room, a physician reduced to a servant by a patient who owns his secret. In his own account the murder is a clinical necessity: Blackwood left him one way out.",
        emotions: "Outward calm, contempt for the questions, and a tremor in the hands he cannot hide. Underneath, the cornered resentment of a man told that tonight was his last chance.",
        motivations: "To keep his licence and his supply, and to be free of the man holding both over him.",
        fears: "Exposure of the opium habit, being struck off, and the detail he cannot explain away: there is no water glass.",
        whyTheyLie: "His account turns a quarter of an hour alone with the victim into a brief routine visit. A sedative in water, a warning against alcohol, and leaving 'immediately' together make the brandy somebody else's business.",
        truth: [
          { time: "11:00 PM", what: "Enters for the check-up as Pendelton leaves. The brandy is on the desk, untouched." },
          { time: "11:05 to 11:15 PM", what: "Alone with Blackwood. Puts cyanide in the brandy and presents it as a sedative." },
          { time: "11:15 PM", what: "Leaves. The corridor guard sees him go and notes the door closing." },
        ],
        gives: "Admitting the opium gives the detective his motive and explains the smell on his bag, but never the crime. What catches him is the room: one glass, no water, brandy untouched at eleven and half gone by twenty past, and a guard and a maid who saw him leave at a quarter past, not 'immediately'.",
        tell: "Bristles at any mention of drugs or opium dens; his hands tremble faintly.",
      },
      relationships: [
        { targetId: 'victim', type: 'Patient', description: 'His most important patient: rich, demanding, and in the habit of treating his doctor like a servant. Vane speaks of him with clinical detachment.' },
        { targetId: 's_001', type: 'Patient', description: 'He prescribes Lady Eleanor her \'nerve tonics\' and keeps her calm.' },
        { targetId: 's_005', type: 'Rival', description: 'Dislikes Sterling\'s loud nature.' },
        { targetId: 's_002', type: 'Patient\'s partner', description: 'Blackwood\'s business partner, a nervous, sweating man. Vane passed him leaving as he went in at eleven.' },
        { targetId: 's_004', type: 'Household maid', description: 'The Blackwood maid. He knows her by sight from his visits and has nothing to say about her.' }
      ]
    },
    {
      id: 's_004',
      name: 'Mary O\'Connell',
      role: 'The Maid',
      description: 'Young, Irish, wearing a standard maid uniform. Frightened eyes.',
      personality: 'Timid, quiet, observational.',
      timeline: 'Says she was preparing the bed in the sleeper cabin next door.',
      motive: 'Blackwood, her master, fired her brother without cause, and she must still wait on him.',
      secret: 'She stole a silver pocket watch from the desk.',
      truthPayload: 'I went into the carriage at 11:20 PM to turn down the bed. Before that, I was with Mr. Pendelton in the linen closet from just after eleven—we were talking about running away. I came out at a quarter past for fresh linen, and the doctor was just leaving his lordship\'s door; he nodded to me. I... I took his silver watch from the desk. He was slumped at the desk, breathing heavily, like he\'d had too much to drink, but he was alive. There was only the one glass of brandy on the desk, half empty—no water glass that I saw. I must have left those muddy marks by the window; my shoes were still wet from the platform.',
      isKiller: false,
      portraitUrl: "https://sjccyw.github.io/Mystery-Game/Case1/MaryO'Connell.jpeg",
      postGameReveal: 'Mary is innocent. She entered at 11:20 PM to steal the watch and turn down the bed. Blackwood was alive but groggy. Her muddy shoes explain the footprints by the window, and she shares a secret alibi with Arthur.',
      secretKeywords: ['watch', 'steal', 'pocket', 'theft', 'silver', 'took'],
      study: {
        perspective: "She sees the household from below and misses very little. Blackwood is the master who put her brother out of work for nothing; Arthur is the one kind thing in her life.",
        emotions: "Frightened, of the police, of Lady Eleanor and of what she saw at twenty past eleven. Ashamed of the watch.",
        motivations: "To get away with Arthur, to keep her place until she can, and not to hang for a theft.",
        fears: "Being taken for a thief and so for a murderer; losing her position; Lady Eleanor finding out about Arthur.",
        whyTheyLie: "The sleeper cabin next door covers two things at once: the linen closet with Arthur, and the silver watch she took from a dying man's desk.",
        truth: [
          { time: "10:30 to 11:00 PM", what: "In and around the corridor at her duties; she is aware of the quarrels with Lady Eleanor and with Arthur, and of the doctor going in." },
          { time: "11:05 PM", what: "In the linen closet with Arthur." },
          { time: "11:15 PM", what: "Leaves the closet for fresh linen and passes Dr. Vane in the corridor as he comes out of the carriage. The doctor nods to her." },
          { time: "11:20 PM", what: "Enters the carriage to turn down the bed. Blackwood is slumped at the desk, breathing heavily, alive. One glass of brandy, half empty, and no water glass. She takes the silver pocket watch. Her wet shoes leave muddy prints towards the window." },
        ],
        gives: "The doctor leaving at a quarter past, not 'immediately'; the last sight of Blackwood alive, already suffering, at 11:20 PM; and the fact that breaks the doctor's story: one half-empty brandy glass and nothing else to drink from. The footprints are hers.",
        tell: "Timid and quiet; she watches more than she speaks.",
      },
      playbook: 'She loves Arthur and wants to run away with him; she hides it as long as she hides the watch. If asked about her brother\'s name or work, she won\'t talk about it.',
      relationships: [
        { targetId: 'victim', type: 'Master', description: 'The master she waits on; a hard man who dismissed her brother without cause. She was afraid of him.' },
        { targetId: 's_002', type: 'Master\'s partner', description: 'Mr. Pendelton, the master\'s business partner. He has always been kind to her. There is more between them that she keeps private: before saying anything further about him, she consults memory.' },
        { targetId: 's_001', type: 'Employer', description: 'Scared of Lady Eleanor.' },
        { targetId: 's_003', type: 'Household physician', description: 'The master\'s doctor. She saw him go in for the check-up at eleven.' },
        { targetId: 's_005', type: 'Guest', description: 'One of the master\'s guests. She doesn\'t know the gentleman and has never spoken to him.' }
      ]
    },
    {
      id: 's_005',
      name: 'Captain James Sterling',
      role: 'The Rival Tycoon',
      description: 'Boisterous, large mustache, expensive tweed suit. Smells of cigars.',
      personality: 'Aggressive, loud, confident.',
      timeline: 'Was arguing with the conductor on the platform about departure times.',
      motive: 'Blackwood\'s new line would bankrupt Sterling\'s shipping company.',
      secret: 'He was trying to bribe Blackwood and failed.',
      truthPayload: 'I went to his carriage at 11:25 PM. I wanted to offer him a bribe to delay the rail line. I knocked, but he didn\'t answer. I thought he was ignoring me and stormed off. The blasted guard was right there—he can tell you I never set foot inside.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case1/CaptainJamesSterling.jpeg',
      postGameReveal: 'Captain Sterling is innocent. He went to the carriage at 11:25 PM to offer a final bribe. When Blackwood didn\'t answer, he left in a huff. The corridor guard confirms that Sterling never entered the carriage.',
      secretKeywords: ['bribe', 'offer', 'money', 'carriage', 'deal', 'pay'],
      study: {
        perspective: "He is a man of business who assumes every problem has a price. Blackwood was a rival to be bought, and the idea that he would be suspected of anything subtler than a bribe offends him.",
        emotions: "Loud indignation, wounded pride at a door that did not open, and real worry about his company under the bluster.",
        motivations: "To delay the rail line and save his shipping company.",
        fears: "Bankruptcy, and being known as a man who tried to buy a rival and was not even let in.",
        whyTheyLie: "The argument with the conductor covers a visit to the carriage door with an envelope of banknotes. Bribery is not murder, but it is not something a gentleman admits.",
        truth: [
          { time: "11:25 PM", what: "Bangs on the carriage door to offer a bribe to delay the line. No answer; he takes it for a snub and leaves. The corridor guard sees that he never goes in." },
        ],
        gives: "The envelope of banknotes and the draft proposal in the cloak compartment are his. By 11:25 PM Blackwood can no longer answer the door, and the guard confirms Sterling never entered.",
        tell: "Gets louder when challenged.",
      },
      playbook: 'He did not notice Lady Eleanor on the platform or anywhere else tonight. His distrust of the doctor is instinct about a cold man, nothing concrete.',
      relationships: [
        { targetId: 'victim', type: 'Business rival', description: 'His great rival. Blackwood\'s new line would sink Sterling\'s shipping company, and the man would not be reasoned with.' },
        { targetId: 's_002', type: 'Disdain', description: 'Thinks Arthur is weak.' },
        { targetId: 's_003', type: 'Suspicion', description: 'Doesn\'t trust the doctor.' },
        { targetId: 's_001', type: 'Rival\'s wife', description: 'Blackwood\'s wife. He knows her only from society and has no quarrel with her.' },
        { targetId: 's_004', type: 'Rival\'s maid', description: 'Blackwood\'s maid. Never paid her any mind.' }
      ]
    }
  ]
};

/*
GROUND TRUTH - CASE 001: The Midnight Whistle (updated for airtight logic)

TIMELINE:
10:00 PM - Boarding completes.
10:30 PM - Lady Eleanor (s_001) argues with Blackwood. She leaves.
          - REALITY: She goes to the platform to meet a loan shark (Secret) and remains outside until after the body is found.
          - ALIBI: Claims she was drinking tea in the dining car.
10:45 PM - Arthur Pendelton (s_002) enters for business.
          - ACTION: They argue; Arthur drops a cufflink under the desk.
11:00 PM - Arthur leaves. Dr. Vane (s_003) enters for medical check.
          - OBSERVATION: When Arthur leaves, the brandy is untouched. Blackwood says he will drink it after the doctor is done.
11:05–11:15 PM - MURDER WINDOW: Vane has Blackwood alone. He spikes the brandy with cyanide, describing it as a sedative.
11:05–11:15 PM - Arthur and Mary (s_004) meet secretly in the linen closet down the corridor, giving each other an alibi.
11:15 PM - Vane leaves; the corridor guard sees him exit. Mary, leaving the closet for fresh linen, passes him in the corridor and the doctor nods to her. Arthur stays in the closet.
11:20 PM - Mary enters to turn down bed.
          - ACTION: She steals the pocket watch (Secret).
          - OBSERVATION: Blackwood is slumped, breathing heavily (already suffering cyanide effects). Only a half-empty glass of brandy is on the desk; she sees no water glass. Her wet shoes leave muddy prints near the window.
11:25 PM - Capt. Sterling (s_005) knocks on the door.
          - REALITY: Wants to offer bribe (Secret).
          - OBSERVATION: No answer. Assumes Blackwood is snubbing him. Leaves. The guard confirms he never enters the carriage.
11:30 PM - Blackwood dies from the poison administered by Dr. Vane earlier.
          - MEDICAL: Station surgeon later states cyanide taken orally kills in about 10–20 minutes, placing ingestion between roughly 11:05–11:15 PM.
11:45 PM - Body found by Guard.

LOGIC CHECK:
- Medical evidence fixes the poisoning window at roughly 11:05–11:15 PM.
- Only Vane is alone with Blackwood in that window, and he has a plausible reason to administer a “sedative”.
- When Arthur leaves at 11:00, the brandy is untouched; by 11:20, Mary sees it half-empty and notes no other drinking vessel, contradicting Vane’s claim of a sedative in water.
- Eleanor is on the platform (guard and staff can confirm), and cannot poison him within the medical window.
- Arthur and Mary have a shared alibi in the linen closet from just after 11:00 until 11:15, the whole of the poisoning window. Mary then passes Vane leaving and makes her brief visit at 11:20, during which Blackwood is already symptomatic but alive.
- Sterling never enters the carriage; the guard sees him only at the door.

Conclusion: given the medical timing, physical clues, guard’s testimony, and revealed secrets, Dr. Vane is the only suspect who can fit all constraints without contradiction.
*/
