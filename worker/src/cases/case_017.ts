import { Scenario } from '../types';

export const CASE_017: Scenario = {
  id: 'case_017',
  title: 'Five Letters',
  era: 'Station K, Farley Park, England, the night of 9 to 10 November 1943',
  difficulty: 'Medium',
  introText: `Station K, Farley Park, England: the small hours of Wednesday, 10 November 1943. You are a detective, called to the station before dawn with your partner, and you carry the Commander's written authority: every question about persons and movements is to be answered. It does not cover how the work is done. Everyone here has signed the Official Secrets Act, and nobody may say what their work is, even to the next room of the same hut.

Hut 9 is a wooden hut with one corridor and matchboard walls. Its head, Dr. Ambrose Pike, a Cambridge mathematician, worked all night at the machine on his desk, between the result slips the runner carried over from the Bombe room across the yard. At 3:42 the runner, Leading Wren Hargreaves, screamed in his office. Dr. Pike was pitched forward over his machine, dead of a blow to the back of the head, and the poker was standing in the coals of the corridor stove. Under the fingers of his right hand lay a strip of tape with five letters on it. The Squadron Leader read it aloud: "Lisle. He's typed the man's name." Hargreaves said Dr. Pike had been alive at five past three, because he signed her slip. Mr. Lisle was not in the hut; at 3:52 he was brought back from the main gate under escort.

The Squadron Leader's report to the Commander says that Dr. Pike was struck from behind at his machine some time after five past three, that dying he typed his killer's name, and that Mr. Lisle was taken at the main gate trying to leave the station. At eight o'clock the Commander must telephone London and name a man. Before he does, he wants each of the five questioned. The night's books and statements are waiting for you in Dr. Pike's office.`,
  commonKnowledge:
    "At 3:42 this morning Leading Wren Hargreaves screamed in Dr. Ambrose Pike's office: Dr. Pike, head of Hut 9, was pitched forward over the machine on his desk, dead of a blow to the back of the head, with the poker standing in the coals of the corridor stove and a strip of tape under his right hand that reads LISLE. The Squadron Leader's report to the Commander says he was struck from behind at his machine some time after five past three and typed his killer's name dying, and that Mr. Lisle was taken at the main gate trying to leave the station; at eight the Commander must telephone London and name a man. Everyone in the hut has signed the Official Secrets Act, and nobody may say what their work is.",
  summary:
    'England, 1943: the head of a secret hut lies dead over his machine, and a strip of tape under his hand names one of the night watch.',
  tags: ['#WartimeEngland', '#SecretHut', '#DyingMessage'],
  crimeScene: {
    victimName: 'Dr. Ambrose Pike',
    causeOfDeath: 'One blow to the base of the skull',
    location: "Dr. Pike's office, at the north end of Hut 9, Station K, Farley Park",
    timeOfDeath:
      "Some time after five past three, by the Squadron Leader's report. Hargreaves screamed in his office at 3:42, and the medical officer saw him at four.",
    clues: [
      'The body. Dr. Pike in his chair, pitched forward over the machine, his head and left forearm on the keys. One blow to the base of the skull. His cup is on its side by his left elbow. What was in it ran across the left side of the desk and has dried to a brown film. Across the film runs a darker line: two straight edges that meet in a square corner, about three inches each way. Nothing else lies on that side of the desk. His right hand lies half-curled on the dry side of the desk, at the mouth of the machine; a pencil is on the floor under it. The medical officer\'s note: "Dead when I saw him at four, and not long dead. One blow. Whether he could have moved a hand after it I cannot say."',
      'The strip. A strip of paper tape, torn at both ends, with five letters: L I S L E. It was found under the fingertips of his right hand, face up. It is now pinned to the head of the Squadron Leader\'s report to the Commander. Beneath it, in his hand: "Found under deceased\'s right hand, 0343. R.C." The back of the strip is glossy.',
      'The machine. A keyboard, wheels under a lid, and a small window with a number in it: 0212. Its paper tape has been torn off short at the mouth, on the right-hand side. The waste basket just inside the door is empty.',
      'Dr. Pike\'s worksheet, on the desk to the right of the machine, headed "Slip 7". Each line has a number at its head and two rows of letters, one above the other, letter under letter.\n0188.\nUpper row: Q X A M V K T R B E Z U.\nLower row: W E T T E R V O R H E R.\n0200.\nUpper row: N D R L P O H W S F M K.\nLower row: S A G E B I S K A Y A X.\n0212. Nothing is written under it.',
      'Slip 7. A result slip from the Bombe room, lying beside the worksheet. Across the corner, in Dr. Pike\'s hand: "A.P. 0305".',
      'The corridor stove. The poker is standing in the coals; its hook on the wall is empty. In the ash pan is a curl of charred paper tape. The last letters on it can still be read: A Y A X.',
      'A signal from the Admiralty, on pink paper, in the tray at the back of the desk. Marked in the corner "RECD 0150 E.M."\nFROM ADMIRALTY O.I.C. TO STATION K HUT 9. PERSONAL FOR PIKE. CONVOY TX 12 ATTACKED 0140/5 BY GROUP ON PATROL LINE GIVEN IN YOUR SIGNAL OF 4 NOV. HMS PELHAM AND FOUR MERCHANT SHIPS LOST. YOUR SIGNAL BEARS TIME OF DECODE 1405 AND WAS RECEIVED HERE 2115. EXPLAIN DELAY.',
      'The teleprinter room\'s file for the night.\nOn top, a signal form. Pinned to it is a sheet in Dr. Pike\'s hand, headed "IMMEDIATE" and initialled "A.P."; there is no time on it. One lower corner of the sheet is stained brown, about three inches along each edge, and has dried cockled:\nYOUR 0150/10. DELAY DELIBERATE. USE OF THIS MATERIAL WITHOUT COVER WOULD HAVE COST THE SOURCE. ONE ESCORT AND FOUR SHIPS IS A PRICE I SHOULD PAY AGAIN. PIKE.\nPasted beneath it is the operator\'s office copy on tape, with the same words, trimmed square with scissors, and a rubber stamp: "SENT 0327 E.M."\nThe operator\'s log for the watch, a line for each signal with the minute it was finished. From midnight there is one every three to nine minutes. The entries from two o\'clock:\n0204\n0209\n0215\n0221\n0226\n0229\n0238\n0244\n0303\n0309\n0327\n0333\n0339\nAgainst 0244 she has written "tea".',
      'Three copies of one decrypt, on the desk to the right of the machine, clipped together, each headed "Trans. J.L." and marked "copy 1 of 3: signals", "copy 2 of 3: registry", "copy 3 of 3: translator\'s file". They are word for word the same, except for one comma. On copies 1 and 2 it has been struck out in pencil. On copy 3 it stands, ringed in the same pencil, with a cross in the margin.',
      'A folder cover, on the right of the desk under the three copies, labelled "Discipline: W.R.N.S.: L/Wren B. Hargreaves". Under the label, in pencil: "2 sheets. To D.O. 0800." It is empty.',
      'The night\'s books and statements, collected by the security sergeant.\nThe registry door book, in Miss Pym\'s hand: "Dr. Wolski in 0255. Out 0335. M.P."\nThe Bombe room run sheet: "Slip 7 out by runner 0304. Runner back 0308. Menu on 0312 B.H./D.T. Stop 0331, checked B.H./D.T. Slip 8 out by runner 0336."\nThe switchboard\'s night sheet, sent over from the main house:\n0242. Ext. 9D (Duty Officer, Hut 9) to Main Gate. One minute.\n0255. Ext. 9D books scrambler call: Air Ministry, Directorate of Postings, night duty officer.\n0302. Connected. 0336. Cleared.\n0304. Main Gate to 9D. Engaged. Told 9D a call waiting. "Let it wait."\n0315. Main Gate to 9D. Engaged. Told 9D. "Let it wait."\n0327. Main Gate to 9D. Engaged. Told 9D. "Let it wait."\n0337. Main Gate to 9D. One minute.\n0344. 9D to Main Gate. One minute.\nMiss Pym\'s statement: "I was in the registry all night, but for the stove. I make up the corridor stove at a quarter past every hour; nobody else is to touch it. At a quarter past three I raked it, burnt the Doctor\'s waste as I do each hour, shut its door and hung the poker on its hook. His door was ajar, as he keeps it for the runner; I took his basket from inside it and put it back, and he was at his machine, working, with his back to me. He did not look round; he never does. At half past two I had heard raised voices from his end of the hut. I could not hear words; there is a room between. Dr. Wolski came in at five to three and left at twenty-five to four; it is in my book. The teleprinter next door stopped a little before ten past three and was quiet a long while. I noticed, because when she is at her machine it is never quiet. Once it gave a short rattle and stopped again. It started properly before half past. I heard the scream and went along."\nWren Tate\'s statement: "Leading Wren Hargreaves went across with slip 7 at four minutes past three and was back at eight minutes past. We put a menu on together at 3:12 and checked a stop together at 3:31. She took slip 8 across at 3:36. I did not leave the Bombe room."\nThe gate book is not here. The Squadron Leader has it in his safe.',
    ],
    backgroundStory:
      "Station K, Farley Park, England; Hut 9, the night watch, which runs from midnight to eight, in the small hours of Wednesday 10 November 1943. Everyone has signed the Official Secrets Act: nobody may say what their work is, even to the next room of the same hut, and people know their own table and little else. Every clock on the station is set by the time signal at midnight; the hut clock hangs in the corridor. The records: the guard corporal at the main gate keeps a gate book; the switchboard in the main house logs every call; the registry clerk keeps a door book of who comes in and who goes out; the Bombe room keeps a run sheet, initialled by both Wrens on duty; the teleprinter operator logs every signal received and sent, by the minute it was finished, and when she is at her machine it is seldom quiet: a signal every few minutes. Hut 9 is a wooden hut with one corridor. From the door at the south end, going north: the Duty Officer's room; the watch room; the cipher room, which is locked at night; the registry; the teleprinter room; and at the north end Dr. Pike's office. A coke stove stands in the corridor at the north end, between the teleprinter-room door and Dr. Pike's door, with its poker on a hook beside it. Miss Pym makes it up at a quarter past every hour, and nobody else is to touch it; on the same round she burns the secret waste from Dr. Pike's basket. The partitions are matchboard and sound carries from one room to the next; the duty room alone is lined with fibreboard, for the scrambler telephone. The hut door has a spring lock: at night it opens from inside, or with one of two keys, the Duty Officer's and the Bombe runner's; anyone else rings the bell and the Duty Officer lets them in. The windows are blacked out and screwed shut. The Bombe room is a brick building across the yard, one minute's walk from the hut door; all night the runner carries result slips from it to Dr. Pike's desk, and he writes his initials and the time on each. The main gate is half a mile down the drive, ten minutes on foot in the blackout, and nobody leaves the station except past the guard. The canteen is across the yard; the night staff may take a quarter of an hour's tea break there, and Miss Pym keeps a kettle in the registry. The machine on Dr. Pike's desk has a keyboard, wheels under a lid, and a paper tape that comes out at its right-hand side; Dr. Pike works at it all night, between the runner's slips; only he and Dr. Wolski use it, and what it does is not discussed. The teleprinter in the teleprinter room carries the hut's signals to the Admiralty and brings the Admiralty's back; the room is locked whenever the operator goes to her tea, and there is one key at night, which she carries. The people: Dr. Ambrose Pike, 49, the dead man, a Cambridge mathematician and head of Hut 9; Miss Enid Marlowe, 27, the night teleprinter operator, a civilian, two years in the hut; Mr. Julian Lisle, 31, a German scholar from Cambridge, the hut's translator on the night watch, whose desk is in the watch room and who lodges in the village; Squadron Leader Rupert Carrington, 38, the hut's duty and security officer; Leading Wren Betty Hargreaves, 22, a Bombe operator and the night runner; Dr. Tadeusz Wolski, 44, a Polish mathematician, whose desk is in the watch room. Others, not suspects: Miss Muriel Pym, 58, the registry clerk; Wren Doris Tate, Hargreaves's partner in the Bombe room; Corporal Hobbs and the sentry at the main gate. The night as all of them know it: the watch began at midnight, Dr. Pike in his office, Miss Marlowe in the teleprinter room, Miss Pym in the registry, Mr. Lisle and Dr. Wolski in the watch room, the Squadron Leader in the duty room, and Hargreaves coming and going with slips. From two o'clock on, the hut bell rang once: at three, Miss Marlowe back from her tea, let in by the Squadron Leader. At 3:42 Hargreaves screamed in Dr. Pike's office; Miss Marlowe, Dr. Wolski and Miss Pym came to the door, and the Squadron Leader a minute later. Dr. Pike was in his chair, pitched forward over the machine, his head and left forearm on the keys, dead of a blow to the back of the head. His cup lay on its side by his left elbow and the tea had run across that side of the desk. His right hand lay on the desk at the mouth of the machine, and under the fingers was a strip of tape. The poker was not on its hook: it was standing in the coals of the corridor stove, and the stove door was ajar. The Squadron Leader read the strip aloud, \"Lisle. He's typed the man's name,\" took it up from under the fingers and kept it; it is now pinned to the head of his written report, which the Commander has had put back in Dr. Pike's office with the night's books. Hargreaves said, \"He was alive at five past three, sir. He signed my slip.\" The Squadron Leader said, \"You're upset, Hargreaves. Sit down.\" Mr. Lisle was not in the hut; at 3:52 he was brought back from the main gate under escort, and he is held in the duty room. The medical officer came at four and the Commander a quarter of an hour later; the security sergeant took statements from Miss Pym and Wren Tate and collected the night's books. The Squadron Leader's report to the Commander, known to all: Dr. Pike was struck from behind at his machine some time after five past three; dying, he typed his killer's name; the strip under his hand reads LISLE; Mr. Lisle was taken at the main gate trying to leave the station. The Commander must telephone London at eight o'clock and name a man. Before he does, he has asked a detective to speak to each of the five. The detective carries the Commander's written authority: every question about persons and movements is to be answered. It does not cover how the work is done.",
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case17/Crimescene.png',
  killerId: 's_005',
  // The cold open, read by the narrator. Public facts only. By the owner's ruling it shows the
  // strip under the dead man's hand, and so names one of the five, without comment.
  opening: [
    {
      image: 'open/01-hut.png',
      caption: 'Station K. Hut 9. November 1943.',
      say: 'England, November nineteen forty-three. In a wooden hut on a country estate, people work all night at things they may never speak of. Not even to the next room.',
    },
    {
      image: 'open/02-pike.png',
      caption: 'Dr. Ambrose Pike, head of Hut 9.',
      say: 'Dr. Ambrose Pike, a Cambridge mathematician, ran Hut 9. All night he worked at the machine on his desk.',
    },
    {
      image: 'lineup',
      caption: 'Five on the night watch.',
      say: 'Five will answer for this night. The translator. The duty officer. The runner. The Polish mathematician. And the teleprinter operator.',
    },
    {
      image: 'open/04-scream.png',
      caption: 'Eighteen minutes to four. A scream.',
      say: 'At eighteen minutes to four the runner screamed. Dr. Pike lay over his machine, struck once from behind. The poker stood in the coals of the corridor stove.',
    },
    {
      image: 'open/05-strip.png',
      caption: 'Under his hand, a strip of tape.',
      say: "Under his right hand lay a strip of paper tape with five letters. L. I. S. L. E. The Squadron Leader read it aloud: 'Lisle. He's typed the man's name.'",
    },
    {
      image: 'open/06-telephone.png',
      caption: 'Eight o\'clock. London.',
      say: 'At eight the Commander must telephone London and name a man. First, he wants each of the five questioned.',
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'You have until eight, detective.',
    },
  ],
  // One place to walk: Dr. Pike's office, with the corridor stove seen through the open door.
  // The Squadron Leader's report (with the strip), the teleprinter room's file and the night's
  // books lie on the side table. Exhibits 5 (slip 7) and 10 (the folder cover) have no hotspot.
  // Yaw and pitch are measured on the finished panorama.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: 8, pitch: -24 },
    greeting: "Dr. Pike's office, boss, at the north end of Hut 9, with the stove just through the open door. The night's papers are on the side table. Look around, or ask me.",
    hotspots: [
      {
        clue: 0,
        yaw: -22,
        pitch: -10,
        label: 'Dr. Pike at his desk',
        line: "Dr. Pike, boss, pitched over his machine, head and left forearm on the keys. One blow to the base of the skull. His cup's on its side by his left elbow; the tea's dried brown across that side, with a darker square-cornered line in it.",
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: -76,
        pitch: -7,
        label: "Squadron Leader's report",
        line: "The strip, boss, pinned to the head of the Squadron Leader's report. Paper tape, torn at both ends, five letters: L I S L E. Found face up under his right fingertips. Under it: 'Found under deceased's right hand, 0343. R.C.' The back is glossy.",
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: 6,
        pitch: -4,
        label: 'The machine',
        line: 'His machine, boss: a keyboard, wheels under a lid, and a small window with a number in it, 0212. Its paper tape has been torn off short at the mouth, on the right-hand side. The waste basket just inside the door is empty.',
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: 36,
        pitch: -20,
        label: 'Worksheet',
        line: "Dr. Pike's worksheet, boss, on the desk to the right of the machine. It's headed 'Slip 7', with numbered lines and two rows of letters to each. It's in the case file to read through.",
        photo: 'scene/clue-4.png',
        unread: true,
      },
      {
        clue: 5,
        yaw: 85,
        pitch: -5,
        label: 'Corridor stove',
        line: 'The corridor stove, boss, through the open door. The poker is standing in the coals, and its hook on the wall is empty. In the ash pan, a curl of charred paper tape; the last letters can still be read: A Y A X.',
        photo: 'scene/clue-6.png',
      },
      {
        clue: 6,
        yaw: 26,
        pitch: -6,
        label: 'Pink paper in the tray',
        line: "A signal from the Admiralty, boss, on pink paper, in the tray at the back of the desk. It's in the case file to read through.",
        photo: 'scene/clue-7.png',
        unread: true,
      },
      {
        clue: 7,
        yaw: -101,
        pitch: -11,
        label: "Teleprinter room's file",
        line: "The teleprinter room's file for the night, boss, laid on the side table: a signal form on top, and the operator's log. It's in the case file to read through.",
        photo: 'scene/clue-8.png',
        unread: true,
      },
      {
        clue: 8,
        yaw: 56,
        pitch: -18,
        label: 'Clipped papers',
        line: "Three copies of one decrypt, boss, clipped together, each headed 'Trans. J.L.': signals, registry, translator's file. Word for word the same but one comma: struck out in pencil on copies 1 and 2; on copy 3 ringed, with a cross in the margin.",
        photo: 'scene/clue-9.png',
      },
      {
        clue: 10,
        yaw: -136,
        pitch: -17,
        label: "Night's books and statements",
        line: "The night's books and statements, boss, collected by the security sergeant and laid on the side table: the registry door book, the Bombe room run sheet, the switchboard's night sheet, and Miss Pym's and Wren Tate's statements. It's in the case file to read through.",
        photo: 'scene/clue-11.png',
        unread: true,
      },
    ],
    extras: [
      { name: 'The desk and the chair', detail: "A plain wooden desk with the machine in the middle of it, and Dr. Pike still in his chair. Apart from what's on the desk and Dr. Pike himself, nothing about them that helps." },
      { name: 'The left side of the desk', detail: "His cup on its side by his left elbow and the tea dried across that side of the desk: that's part of Dr. Pike, boss, as I told you. Nothing else lies on that side." },
      { name: 'The rest of the right side of the desk', detail: "Besides the worksheet and the clipped papers there's a result slip beside the worksheet and a folder under the clipped papers. Both are logged in the case file for you to read, boss." },
      { name: 'The tray', detail: 'A wire tray at the back of the desk. Apart from the pink signal, nothing in it that helps.' },
      { name: 'The waste basket', detail: "Dr. Pike's waste basket, just inside the door. Empty." },
      { name: 'The side table', detail: "A plain trestle table along the left wall, with a chair pushed under it, where the Squadron Leader's report, the teleprinter room's file and the night's books have been laid out for you. Apart from those, nothing on it that helps." },
      { name: 'The window', detail: 'One window, blacked out and screwed shut, as every window in the hut is at night. Nothing about it that helps.' },
      { name: 'The door and the corridor', detail: "The office door stands open onto the corridor. Just outside is the stove, with the empty hook on the wall beside it where the poker hangs; next along is the teleprinter-room door, and the corridor runs on south to the hut door. Nothing more out there that helps." },
      { name: 'The walls and the room next door', detail: "Bare matchboard partitions, with a row of coat hooks on the left wall beyond the trestle table. The teleprinter room is the next room, on the other side of the partition. Nothing on the walls that helps." },
      { name: 'The coat and hat', detail: 'A dark overcoat and a brown trilby on the hooks on the left wall. Nothing about them or in them that helps.' },
      { name: 'The filing cabinet', detail: 'A grey steel filing cabinet by the door, shut. Nothing on it or about it that helps.' },
      { name: 'The teleprinter room', detail: "Next door, through the matchboard. It isn't ours to walk, boss: its file and log are here on the trestle table." },
      { name: 'The coke scuttle', detail: "Miss Pym's coke scuttle, by the stove in the corridor. Nothing about it that helps." },
      { name: 'The lamp', detail: 'A shaded lamp on the desk and a bulb overhead. Nothing about them that helps.' },
      { name: 'The floor', detail: 'Bare boards. Apart from the pencil under his right hand, nothing on the floor that helps.' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    panels: [
      {
        image: 'finale/h9tlw-1.png',
        caption: 'Seven hours.',
        say: "Six days before, Dr. Pike held a decoded U-boat order for seven hours. That night HMS Pelham was lost. Enid Marlowe's brother Tom was in her.",
      },
      {
        image: 'finale/h9tlw-2.png',
        caption: 'It goes as written.',
        say: "At 3:17 she laid his answer to the Admiralty by his cup. 'My brother was in Pelham.' He did not turn. 'I should do the same tomorrow. It goes as written.'",
      },
      {
        image: 'finale/h9tlw-3.png',
        caption: 'The poker from the stove.',
        say: 'She took the poker from its hook and struck once. His cup went over; the tea ran under a corner of his sheet. She took it up.',
      },
      {
        image: 'finale/h9tlw-4.png',
        caption: 'Five letters, on her own machine.',
        say: 'She had heard every word through the wall at half past two. On her own teleprinter, line off, she typed LISLE, laid it under his hand and burned his tape.',
      },
      {
        image: 'finale/h9tlw-5.png',
        caption: 'Nobody had ever told her.',
        say: 'Nobody had told her what his machine does: it never prints the key that is pressed. Her strip was gummed. His tea was on the sheet she had held since 3:06. Only Enid Marlowe.',
      },
    ],
  },
  partnerQuestion: {
    when: 'a suspect has actually told the detective something about the window of the machine (what its number does) or about the two rows of the worksheet (what each row is); a refusal to talk about the machine or the work does not count',
    ask: 'Has anyone told you what that machine prints when you press a key?',
  },
  globalTimeline: [
    // ---- What everyone knows ----
    {
      time: 'Before tonight',
      description:
        "Station K, Farley Park; Hut 9 reads secret traffic and its night watch runs from midnight to eight. Everyone has signed the Official Secrets Act: nobody may say what their work is, even to the next room of the same hut. Every clock is set by the time signal at midnight; the hut clock hangs in the corridor. Records: the gate book at the main gate; the switchboard's log of every call; Miss Pym's registry door book; the Bombe room's run sheet, initialled by both Wrens; the teleprinter operator's log of every signal by the minute it was finished. Hut 9, from the door at the south end going north: the duty room, the watch room, the cipher room (locked at night), the registry, the teleprinter room, and Dr. Pike's office at the north end. A coke stove stands in the corridor between the teleprinter-room door and Dr. Pike's door, with its poker on a hook; Miss Pym makes it up at a quarter past every hour and burns Dr. Pike's secret waste on the same round, and nobody else is to touch it. The partitions are matchboard and sound carries; the duty room alone is lined with fibreboard for the scrambler telephone. The hut door has a spring lock; at night it opens from inside or with the Duty Officer's key or the Bombe runner's; anyone else rings the bell and the Duty Officer lets them in. The windows are blacked out and screwed shut. The Bombe room is across the yard, a minute's walk; the runner carries result slips to Dr. Pike, who writes his initials and the time on each. The main gate is half a mile down the drive, ten minutes on foot in the blackout. The canteen is across the yard; night staff may take a quarter of an hour's tea there, and Miss Pym keeps a kettle in the registry. The machine on Dr. Pike's desk has a keyboard, wheels under a lid and a paper tape out of its right-hand side; only he and Dr. Wolski use it, and what it does is not discussed. The teleprinter room is locked whenever the operator goes to her tea; there is one key at night and she carries it.",
      witnesses: ['all'],
    },
    {
      time: 'Before tonight',
      description:
        "The night staff of Hut 9: Dr. Ambrose Pike, 49, head of the hut; Miss Enid Marlowe, 27, the teleprinter operator; Mr. Julian Lisle, 31, translator, at a desk in the watch room, who lodges in the village; Squadron Leader Rupert Carrington, 38, duty and security officer; Dr. Tadeusz Wolski, 44, a Polish mathematician, at a desk in the watch room; Miss Muriel Pym, 58, the registry clerk. In the Bombe room: Leading Wren Betty Hargreaves, the runner, and Wren Doris Tate. At the gate: Corporal Hobbs and a sentry.",
      witnesses: ['all'],
    },
    {
      time: '00:00',
      description:
        'The watch begins. Dr. Pike in his office, Miss Marlowe in the teleprinter room, Miss Pym in the registry, Mr. Lisle and Dr. Wolski in the watch room, the Squadron Leader in the duty room; Hargreaves comes and goes with slips.',
      witnesses: ['all'],
    },
    {
      time: '03:00',
      description: 'From two o\'clock on the hut bell rings once: at three, Miss Marlowe, back from her tea, is let in by the Squadron Leader.',
      witnesses: ['all'],
    },
    {
      time: '03:42 to 03:52',
      description:
        "At 03:42 Hargreaves screams in Dr. Pike's office. Miss Marlowe, Dr. Wolski and Miss Pym come to the door; the Squadron Leader a minute later. Dr. Pike is in his chair, pitched forward over the machine, head and left forearm on the keys, dead of a blow to the back of the head; his cup on its side by his left elbow, the tea run across that side of the desk; his right hand at the mouth of the machine with a strip of tape under the fingers; the poker standing in the coals of the corridor stove, its door ajar. The Squadron Leader reads the strip aloud: \"Lisle. He's typed the man's name,\" takes it up and keeps it. Hargreaves: \"He was alive at five past three, sir. He signed my slip.\" The Squadron Leader: \"You're upset, Hargreaves. Sit down.\" Mr. Lisle is not in the hut; at 03:52 he is brought back from the main gate under escort and held in the duty room.",
      witnesses: ['all'],
    },
    {
      time: '04:00 to 05:30',
      description:
        "The medical officer comes at four; the Commander about a quarter past. The security sergeant takes statements from Miss Pym and Wren Tate and collects the night's books. The Squadron Leader's report, known to all: Dr. Pike was struck from behind at his machine some time after five past three; dying, he typed his killer's name; the strip reads LISLE; Mr. Lisle was taken at the main gate trying to leave the station. The strip is pinned to the head of the report. The Commander must telephone London at eight and name a man; he has asked a detective to question the five, with written authority covering persons and movements, not how the work is done.",
      witnesses: ['all'],
    },
    // ---- Before tonight: private ----
    {
      time: 'Before tonight',
      description:
        "Enid Marlowe's parents are dead; she brought up her brother Tom, twenty, a telegraphist in the escort destroyer HMS Pelham. She is a Post Office-trained operator, two years in Hut 9. After two years she no longer hears her own machine. Night traffic is nearly all outward, a signal every few minutes, and her log gives the minute each was finished. After a plain-language signal her machine stands in letters; at the end of every signal she runs the space bar six or seven times to bring the last letters out to the tearing edge. With the line key up the teleprinter sends to the Admiralty; with it down it prints locally and sends nothing. Her tape is gummed: she tears off her office copy, trims it square with scissors and pastes it on the signal form, and the trimmings go in her basket, a night's worth together. Dr. Pike never puts a time on his signals; her stamp is the time.",
      witnesses: ['s_005'],
    },
    {
      time: 'Before tonight',
      description:
        "What Enid Marlowe supposes of the machine on Dr. Pike's desk (nobody has ever told her, and she has never asked): he types out the German that the Bombe room finds, to read it over, and the wheels under the lid are its works. The words she has seen on his tape, bringing him signals, were always German, because, she supposes, he types German. It prints what is typed, like hers. She has never touched it. She knows his tapes go in his basket and into the stove on Miss Pym's round.",
      witnesses: ['s_005'],
    },
    {
      time: 'Before tonight',
      description:
        "Dr. Pike never looks up when he is counting. He forgets his tea: his cup stands at his left elbow until it grows a skin. He sharpens his own pencils to a fine point, and from the teleprinter room you can hear him do it through the wall.",
      witnesses: ['s_003', 's_005'],
    },
    {
      time: 'Thursday 4 November, 14:05 to 21:15',
      description:
        'Pike has the U-boat patrol order decoded at 14:05. To act on it at once, with no aircraft sighting to explain it, would tell the enemy his cipher is read. The decision is the Admiralty\'s, not his; he makes it anyway, stamps the signal HOLD, and releases it at 21:15, when a Coastal Command sighting can be claimed.',
      witnesses: [],
    },
    {
      time: 'Thursday 4 November, 14:20 to 21:15',
      description:
        "Last week Miss Marlowe and Hargreaves are both on the day watch. On Thursday a naval signal sits in Miss Marlowe's HOLD tray under Dr. Pike's HOLD stamp from 14:20 until 21:15, when he releases it and she sends it. Seven hours.",
      witnesses: ['s_005'],
    },
    {
      time: 'Last week',
      description: 'Miss Marlowe and Leading Wren Hargreaves are both on the day watch last week.',
      witnesses: ['s_003', 's_005'],
    },
    {
      time: 'Friday 5 November, 01:40',
      description: 'Convoy TX 12 is attacked on the U-boat patrol line. The escort destroyer HMS Pelham and four merchant ships are lost.',
      witnesses: [],
    },
    {
      time: 'Monday 8 November',
      description:
        "The telegram comes to Miss Marlowe's lodgings: Tom lost at sea on the 5th. She keeps it in a drawer there. She comes on watch as usual and means to tell nobody at the station. Hargreaves is the only person at the station she ever tells; the Squadron Leader does not know she had a brother.",
      witnesses: ['s_005'],
    },
    {
      time: 'Monday night, 8 to 9 November',
      description:
        "In the canteen queue Miss Marlowe comes up beside Hargreaves, white as paper, and says, \"My brother was in Pelham.\" Then she asks, \"What time did you have Thursday's out?\" Hargreaves answers before she thinks: \"By two. It was out of our machine by two.\" Dr. Pike comes up behind them in the queue; neither knows how much he heard.",
      witnesses: ['s_003', 's_005'],
    },
    {
      time: 'Monday night, 8 to 9 November',
      description:
        "Hargreaves does not know what Pelham is, only from Miss Marlowe's face that something bad happened to it, and that Miss Marlowe had a telegram about her brother. She cried. At the end of that watch Dr. Pike says to her, \"I shall have to report that, Hargreaves.\" She does not sleep, and does not write home on Tuesday.",
      witnesses: ['s_003'],
    },
    {
      time: 'Monday night, 8 to 9 November',
      description:
        "From Hargreaves's answer Miss Marlowe understands that the seven hours were not the machines' doing; it gives her the picture that the big machines across the yard do the decoding.",
      witnesses: ['s_005'],
    },
    {
      time: 'Monday night, 8 to 9 November',
      description: 'Pike reaches the canteen queue after Miss Marlowe\'s first words and hears only her question and the runner\'s answer. He does not know she had a brother.',
      witnesses: [],
    },
    {
      time: 'Tuesday 9 November',
      description:
        "Dr. Pike tells Squadron Leader Carrington that a Wren, Hargreaves, has been talking shop in the canteen; a written report recommending her discharge will be on his desk at eight on Wednesday morning. Carrington does not know what she said or to whom. He does nothing and waits for the paper.",
      witnesses: ['s_002'],
    },
    {
      time: 'Before tonight',
      description:
        "What Hargreaves has seen at Dr. Pike's desk, hundreds of times (nobody ever told her what the machines are for): he types a message into his machine and German comes out on the tape if the slip was a good one; everything she ever saw come out of it was German, never English, never a name. The little window is a row of numbers that goes up as he types, like the mileage on a motor car, and he writes the number at the head of each line of his worksheet. His worksheet has two rows to each line: the upper row is what he presses, the lower is what comes out, copied off the tape. His tape is thin dull paper, like a bus-ticket roll, the same both sides; it hangs out of the right side of the machine, he tears bits off, and Miss Pym burns it every hour with his waste. When she comes back with the next slip his sheet is usually full.",
      witnesses: ['s_003'],
    },
    {
      time: 'Before tonight',
      description:
        "Hargreaves wears the runner's key on a bootlace round her neck, under her collar; the Squadron Leader gave it to her and made her swear never to lend it. On wet nights she has waited just inside the teleprinter-room door while Dr. Pike tried a slip, and heard him sharpen a pencil through the wall; Miss Marlowe always knows he is coming, says \"There's his chair,\" and a second later his door goes. The watch-room door is usually shut.",
      witnesses: ['s_003'],
    },
    {
      time: 'Before tonight',
      description:
        "Squadron Leader Carrington knows the keys: the hut door, two keys at night, his and the Bombe runner's; the teleprinter room, locked when Miss Marlowe goes to her tea, one key at night which she carries, and the spare in the Commander's key press in the main house, not in the hut. He never goes up to the north end at night; the stove and the coke are Miss Pym's. He has never before closed the gate to the hut. He knows nothing of Miss Marlowe's family. He does not know what the machine on Dr. Pike's desk does: to him it has a keyboard and puts out a tape.",
      witnesses: ['s_002'],
    },
    {
      time: 'Since spring 1942',
      description:
        "Julian Lisle has passed copies of decrypts to a Soviet contact in London, believing an ally is being starved of what it needs. The hut types three copies of each decrypt: copy 1 for signals, from which the text goes to the Admiralty by teleprinter; copy 2 for the registry; copy 3 for the translator's own file, which he takes home. Forty flimsies are under a floorboard in his lodgings in the village. He renders a certain German phrase with a comma nobody else would put there; for two years Pike has struck it out of copies 1 and 2 before they are issued. He has asthma; his stramonium powders are at his lodgings and he keeps none in his desk.",
      witnesses: ['s_001'],
    },
    {
      time: 'Before tonight',
      description:
        "Lisle has stood at Pike's desk with a rendering a hundred times while Pike or Wolski worked the machine: one letter is pressed and another prints. He has never understood more than that, and he does not work it.",
      witnesses: ['s_001'],
    },
    {
      time: 'Before tonight',
      description:
        "Most nights, as soon as Lisle goes out to his tea, Wolski is off up the corridor to the registry, and his chair is still empty when Lisle comes back. Whether he went tonight Lisle cannot say.",
      witnesses: ['s_001'],
    },
    {
      time: 'March 1943',
      description: 'Wolski corrects Lisle on a naval indicator in a rendering, quite casually. A mathematician on his side of the work has no business knowing it.',
      witnesses: ['s_001', 's_004'],
    },
    {
      time: 'Before tonight',
      description:
        "Tadeusz Wolski worked on the German machine in Warsaw before the war and carried what he knew to England through Romania and France. As an alien he is not cleared for naval traffic; Pike keeps him on Army and air keys, by the rule, and once told him it was not personal. Wolski believes he could break the naval key faster by his own method. Most nights, when Lisle is out of the room, he goes to the registry and Miss Pym, who thinks the rule foolish, lets him sit with the naval binder; his pencil ticks are in its margins. Lisle is the one man who knows his habit. He fears being sent to the Polish forces in Scotland, and Miss Pym losing her place for him. He counts things without meaning to.",
      witnesses: ['s_004'],
    },
    {
      time: 'Before tonight',
      description:
        "What Wolski knows of the machine on Pike's desk, which he and Pike alone work: it never prints the key that is pressed; press L and it prints any letter but L. The window is a counter that goes up by one at every key pressed, forward only; it cannot be set back. It takes one clean key at a time; a hand or arm lying across the keys locks it, and it prints nothing and counts nothing. To make it print a chosen word a man must press the word's letters to learn which keys give them, set the wheels back, and press those: ten keys for five letters, and the counter would show them. Its tape is plain paper, thin and dull, the same on both sides; they read it, copy it onto the worksheet and throw it in the basket, which Miss Pym burns every hour, so there is never more of it in the room than the piece hanging from the machine. Pike writes the counter reading at the head of each line of his worksheet. A slip takes Pike a quarter of an hour; the first lines go slowly while he finds the setting.",
      witnesses: ['s_004'],
    },
    // ---- Tonight ----
    {
      time: '00:00',
      description: 'The watch-room door, usually shut, stands open tonight.',
      witnesses: ['s_001', 's_003', 's_004', 's_005'],
    },
    {
      time: '01:50',
      description:
        "The one signal the Admiralty sends the hut tonight prints under Miss Marlowe's hands, personal for Pike: \"CONVOY TX 12 ATTACKED 0140/5 BY GROUP ON PATROL LINE GIVEN IN YOUR SIGNAL OF 4 NOV. HMS PELHAM AND FOUR MERCHANT SHIPS LOST. YOUR SIGNAL BEARS TIME OF DECODE 1405 AND WAS RECEIVED HERE 2115. EXPLAIN DELAY.\" She reads every word as it comes up the tape, as she always does, logs it, marks it \"RECD 0150 E.M.\" and takes it in to him. He says, \"Thank you, Miss Marlowe,\" without looking up. Nothing else comes in on the line all night. From then until half past two she goes on with her tray; her hands do the work.",
      witnesses: ['s_005'],
    },
    {
      time: '02:29',
      description: 'Miss Marlowe finishes a routine signal (logged 0229).',
      witnesses: ['s_005'],
    },
    {
      time: '02:30 to 02:36',
      description:
        "Pike puts his head round the watch-room door, which he never does, and calls Lisle up to his office. On the desk are three copies of one decrypt, clipped together: Lisle's comma struck out of copies 1 and 2 in pencil, and on copy 3 left standing, ringed, with a cross in the margin. Pike: \"Copy three of three, Julian. It came back from London with your comma in it.\" Lisle: \"You can't prove where a comma went, Ambrose.\" Pike: \"I have told no one. I wanted to hear you say it first.\" \"You have until eight. Then we go to the Commander together.\" He says a spy who confesses can be used and one who is arrested can only be hanged, and he wants Lisle at his desk until the watch ends. Lisle denies everything. Pike begins quietly; it is Lisle who begins to shout, and by the end they are both shouting. The teleprinter next door, seldom quiet for more than a few minutes, stops dead at \"copy three\" and does not start again while Lisle is in the room; Pike hears it stop too, glances at the wall and goes on. Lisle supposes Pike chose his own office because the only other private room is the Squadron Leader's, and he did not want the Squadron Leader to have the name.",
      witnesses: ['s_001'],
    },
    {
      time: '02:30 to 02:36',
      description:
        "Through the matchboard Miss Marlowe hears every word between Dr. Pike and Mr. Lisle, and stops typing to listen for the whole of it, five or six minutes. Pike: \"Copy three of three, Julian. It came back from London with your comma in it.\" Lisle: \"You can't prove where a comma went, Ambrose.\" Pike: \"I have told no one. I wanted to hear you say it first.\" \"You have until eight. Then we go to the Commander together.\" Lisle denies it; by the end they are both shouting. She understands that Mr. Lisle has been passing papers to someone, that Dr. Pike has caught him, that nobody else knows, and that he has until eight.",
      witnesses: ['s_005'],
    },
    {
      time: '02:30 to 02:36',
      description:
        "Pike chose the small hours because the watch is thin, and his own office because the only other private room is the Duty Officer's and he would not trust Carrington with the name. He heard the teleprinter stop and set it down as one more thing to speak to Miss Marlowe about: a Post Office girl under the Act was a smaller risk than a spy who might be gone by morning. Between slips tonight he is also finishing a report recommending that Leading Wren Hargreaves be discharged for careless talk.",
      witnesses: [],
    },
    {
      time: '02:36',
      description: 'Lisle leaves Pike alive at his desk and goes back to the watch room, white and shaking, and sits at his desk. Wolski is at his and says nothing; one does not ask, in this hut.',
      witnesses: ['s_001', 's_004'],
    },
    {
      time: '02:38',
      description: 'Miss Marlowe finishes a routine signal (logged 0238).',
      witnesses: ['s_005'],
    },
    {
      time: '02:40',
      description:
        "Through the open watch-room door Pike is seen to walk past, south, into the duty room and shut its door. The Duty Officer's telephone is used while he is in there: from the watch room one hears the bell and a murmur through the fibreboard, never words.",
      witnesses: ['s_001', 's_004'],
    },
    {
      time: '02:40 to 02:44',
      description:
        "Pike comes into the duty room and shuts the door. \"There is a leak in this hut. I shall name him to the Commander at eight. Until then nobody from this hut passes the gate.\" Carrington: \"Who?\" Pike: \"No. You'd have him in irons and the whole Park talking by four.\" At 02:42, with Pike standing by, Carrington rings the main gate and gives the order: nobody from Hut 9 passes out before eight. Pike leaves at about 02:44 without a word. Carrington does nothing else: tells nobody, searches nothing, watches nobody, and sits thinking what a spy in his hut will do to him. He takes Pike's \"him\" to mean a man. With the door shut he sees nobody pass.",
      witnesses: ['s_002'],
    },
    {
      time: 'About 02:40',
      description: "Miss Marlowe hears Dr. Pike's steps go down the corridor and come back a few minutes later. She does not know where he went.",
      witnesses: ['s_005'],
    },
    {
      time: '02:40 to 02:53',
      description:
        "Lisle reasons that \"I have told no one\" was true at half past two and not at twenty to three: Pike has changed his mind and gone to the Squadron Leader, and the telephone is the Commander or London; eight o'clock has become now. That settles it: he must get to his lodgings and burn the flimsies before they come for them; after that, brazen it out or bargain. From then he does not watch the door and cannot say whether or when Pike went back past it.",
      witnesses: ['s_001'],
    },
    {
      time: '02:44',
      description: 'Pike comes out of the duty room and goes back up the corridor.',
      witnesses: ['s_004'],
    },
    {
      time: '02:44 to 03:00',
      description:
        "Miss Marlowe finishes a signal at 02:44 and writes \"tea\" against it. At 02:45 she locks her room, as one must, and goes across to the canteen with the key in her pocket. The canteen woman serves her; nobody else from the hut is there. She does not hear the hut door while she is out and does not see Mr. Lisle.",
      witnesses: ['s_005'],
    },
    {
      time: '02:45',
      description: 'Miss Marlowe passes the open watch-room door, going out to her tea.',
      witnesses: ['s_004'],
    },
    {
      time: '02:50',
      description: 'Hargreaves brings slip 6. The watch-room door stands open, and Mr. Lisle and Dr. Wolski are both at their desks. Dr. Pike initials the slip.',
      witnesses: ['s_003'],
    },
    {
      time: '02:53',
      description:
        "Lisle puts on his bicycle clips, goes out by the hut door, takes his bicycle from the rack beside it and walks it down the drive in the blackout; it has no lamp. He meets nobody he knows of. He does not think he said anything to Wolski, who looked up.",
      witnesses: ['s_001'],
    },
    {
      time: '02:53',
      description: 'Wolski sees Lisle put on his bicycle clips and go out of the hut. Lisle says nothing of where he is going.',
      witnesses: ['s_004'],
    },
    {
      time: 'A little before 02:55',
      description: 'From the duty room Carrington hears the hut door go: the spring lock and the door banging to, and no bell. He takes it for the runner going across to the Bombe room and does not look out.',
      witnesses: ['s_002'],
    },
    {
      time: '02:55 to 03:35',
      description:
        "Wolski signs into the registry at 02:55; Miss Pym writes the time in her door book. He sits with the naval binder for the whole forty minutes, Miss Pym beside him; they talk a little, on and off, of the cold, her garden and a Polish word she wanted. The registry door is shut, and with it shut the stove is not heard.",
      witnesses: ['s_004'],
    },
    {
      time: '02:55',
      description: 'Carrington books a scrambler call to Wing Commander Fenwick, his wife\'s cousin, night duty officer at the Directorate of Postings, Air Ministry.',
      witnesses: ['s_002'],
    },
    {
      time: '03:00',
      description: 'Miss Marlowe, back from her tea, rings the hut bell, and the Squadron Leader lets her in himself.',
      witnesses: ['s_002', 's_005'],
    },
    {
      time: '03:00',
      description: "Carrington goes straight back to his desk to wait for his call, without looking up the corridor. The bell is over his door; from two o'clock it rang only this once, and he would have heard any other.",
      witnesses: ['s_002'],
    },
    {
      time: '03:00',
      description:
        "Going up the corridor Miss Marlowe passes the open watch-room door and sees both desks empty. She thinks nothing of it: the men are in and out of the registry all night. She unlocks her room and sits down at her machine.",
      witnesses: ['s_005'],
    },
    {
      time: '03:00',
      description: 'In the registry Wolski hears no bell; the door is shut and he is reading. Soon after, the teleprinter is going again through the wall; when she is at her machine it does not stop, like rain.',
      witnesses: ['s_004'],
    },
    {
      time: '03:02',
      description:
        "Lisle reaches the main gate. Corporal Hobbs: \"Sorry, sir. Duty Officer's order: nobody from Hut 9 passes out before eight.\" And: \"First time I've had that order in two years on this gate.\" Lisle says he needs his asthma powders from his digs and asks for the Duty Officer. The order closes the gate on the whole hut, not on him by name. He sits by the brazier in the guard hut under the corporal's eye, and leaves his bicycle there.",
      witnesses: ['s_001'],
    },
    {
      time: '03:02 to 03:36',
      description:
        "Carrington's call is connected at 03:02 and he talks until 03:36, asking to be posted before the week is out; he cannot say why, and Fenwick promises nothing and twice asks whether he is \"in some sort of bother, Rupert\". Three times, at 03:04, 03:15 and 03:27, the exchange operator breaks in to say a call is waiting; each time he says, \"Let it wait,\" and does not ask who.",
      witnesses: ['s_002'],
    },
    {
      time: '03:03',
      description: 'Miss Marlowe finishes a routine signal (logged 0303) and begins another.',
      witnesses: ['s_005'],
    },
    {
      time: 'About 03:04, 03:15 and 03:27',
      description: 'By the guard-hut clock Corporal Hobbs rings the Duty Officer three times; each time the line is engaged. Lisle sits by the brazier the whole time, and the corporal watches him.',
      witnesses: ['s_001'],
    },
    {
      time: '03:04 to 03:05',
      description:
        "Hargreaves leaves the Bombe room with slip 7 at 03:04 by its clock. Coming up the corridor, the watch-room door is open and there is nobody at either desk. She does not notice the poker one way or the other.",
      witnesses: ['s_003'],
    },
    {
      time: '03:05',
      description:
        "At Dr. Pike's desk. He is alive and working, and writes \"A.P. 0305\" on slip 7. On the right of the desk, under some clipped papers, lies a folder with her name on it, \"Discipline: W.R.N.S.: L/Wren B. Hargreaves\", and under it in his pencil, \"2 sheets. To D.O. 0800.\" She reads it as going to the Squadron Leader at eight. His cup stands at his left elbow, half full, cold, a skin on it; the desk is dry. She remembers every bit of that desk because she stood staring at her own name. Without looking up he holds out a folded sheet: \"Give this to Miss Marlowe as you go. At once.\" It is clean and dry in her hand; she would have felt a wet corner. She sees IMMEDIATE at the top and does not read it. Slips 6 and 7 stay on his desk. She does not notice the pink signal.",
      witnesses: ['s_003'],
    },
    {
      time: 'A little before 03:05',
      description: 'Pike writes his answer to the Admiralty by hand, headed IMMEDIATE, initialled A.P., with no time on it. At 03:05 he initials slip 7 and sends the answer next door by the runner. His tea stands at his left elbow, half drunk and cold, with a skin on it.',
      witnesses: [],
    },
    {
      time: '03:06',
      description:
        "By the corridor clock Hargreaves puts her head in at the teleprinter-room door: \"From Dr. Pike. At once, he says.\" She does not go in. Miss Marlowe takes the folded sheet, in his hand and headed IMMEDIATE, reads the top of it and sits down without a word. (She always says thank you; tonight she does not.)",
      witnesses: ['s_003', 's_005'],
    },
    {
      time: '03:08 to 03:36',
      description:
        "Hargreaves is back in the Bombe room at 03:08 and thinks of nothing but the folder. She and Wren Tate put a menu on together at 03:12 and check a stop together at 03:31, both initialling the run sheet. At 03:36 she leaves with slip 8; Tate writes it on the run sheet.",
      witnesses: ['s_003'],
    },
    {
      time: '03:09 to 03:15',
      description:
        "The routine signal on the line finishes at 03:09; Miss Marlowe's machine stops. She reads Dr. Pike's answer through: \"YOUR 0150/10. DELAY DELIBERATE. USE OF THIS MATERIAL WITHOUT COVER WOULD HAVE COST THE SOURCE. ONE ESCORT AND FOUR SHIPS IS A PRICE I SHOULD PAY AGAIN. PIKE.\" Then she sits with it. Her machine is silent.",
      witnesses: ['s_005'],
    },
    {
      time: 'A little before 03:10',
      description: 'Through the registry wall Wolski hears the teleprinter stop. One does not hear it until it stops.',
      witnesses: ['s_004'],
    },
    {
      time: '03:15',
      description:
        "Miss Pym goes out on her round: she rakes the corridor stove, burns Dr. Pike's waste, shuts the stove door and hangs the poker on its hook; through his door, ajar for the runner, she sees him at his machine, working, his back to her. She is back in the registry within the minute.",
      witnesses: [],
    },
    {
      time: '03:15',
      description: 'Wolski hears the scuttle as Miss Pym makes up the stove; she is back beside him within the minute.',
      witnesses: ['s_004'],
    },
    {
      time: '03:15',
      description:
        "Miss Marlowe hears Miss Pym at the stove, raking it and burning Dr. Pike's waste, as every hour; then the registry door shuts again. She knows his tapes go into that stove. That breaks her stillness. After Miss Pym's round nobody is due at that end but the runner, who came at five past; Miss Pym will not be back till a quarter past four.",
      witnesses: ['s_005'],
    },
    {
      time: '03:17',
      description:
        "Miss Marlowe goes next door with his sheet; she does not lock her own door. He is at his machine with his back to the door and does not turn. She lays the sheet on the desk at his left, beside his cup, half full of cold tea with a skin on it, where he must see it. \"Dr. Pike. This signal.\" \"It goes as written, Miss Marlowe.\" \"My brother was in Pelham.\" \"Then I am sorry for it. I should do the same tomorrow. It goes as written.\" He never looks at her or at the sheet.",
      witnesses: ['s_005'],
    },
    {
      time: '03:18',
      description:
        "She goes out, takes the poker from its hook by the stove, comes back and strikes him once at the base of the skull. He pitches forward and to the left, his head and left forearm on the keys of his machine; his left arm sweeps the cup over, and the cold half cup runs across the left of the desk and under one corner of his sheet. His right hand lies half-curled on the desk at the mouth of the machine. There is no blood on her that she can see. She stands, she does not know how long, some seconds; when the tea has stopped running she takes the sheet up. She does not look back at the desk to see what mark it left. Standing in his doorway she listens: nothing moves in the corridor.",
      witnesses: ['s_005'],
    },
    {
      time: '03:18',
      description: 'Pike had just written the counter reading, 0212, at the head of a new line of his worksheet. Falling across the keys, his arm locks the machine: no key registers, and the counter does not move.',
      witnesses: [],
    },
    {
      time: '03:18 to 03:20',
      description:
        "Perhaps a minute of thinking. She is the only person in the next room, she was alone, and by morning anyone may learn about Tom; the inquiry must stop at somebody else within the hour. One man in the hut has every reason to want Pike dead tonight, and nobody alive knows it but that man and her: Mr. Lisle. She believes he is somewhere in the hut, on watch until eight and told by Pike to stay; his desk was empty at three. She cannot be the one to say so: to repeat what she heard is to tell them how well she hears through that wall, and to be the only source. But if the dead man names him, they will look at Lisle and find what he is. Handwriting can be compared; type is nobody's hand; Pike died at a typing machine with his hand at the tape. His head and arm lie on his keys and she cannot bring herself to shift him, so she will not use his machine.",
      witnesses: ['s_005'],
    },
    {
      time: '03:20',
      description:
        "Back in her room with his sheet she presses the wet corner in her handkerchief, which is still in her sleeve. The sheet must go: it is in his hand and cannot be rewritten, the runner knows she was given it, and the Admiralty is waiting on its question and will ask again. A tea stain on a paper from that desk is the most ordinary thing in the hut. Her door stays unlocked from 03:17 to 03:25; nobody comes.",
      witnesses: ['s_005'],
    },
    {
      time: '03:21',
      description:
        "Line key down, so that nothing is sent. The machine stands in letters after the last signal, so no shift is needed. She types L I S L E, runs the space bar six or seven times to bring it out to the tearing edge, as at the end of every signal, and tears it off. She does not think of the sound; she has not heard her own machine in two years.",
      witnesses: ['s_005'],
    },
    {
      time: '03:21',
      description:
        "By Miss Pym's clock the teleprinter through the wall makes five keys, then the space bar six or seven times, as it does before she tears a signal off; but no signal has gone, for there was no run before it. Then nothing again. Wolski hears it and counts.",
      witnesses: ['s_004'],
    },
    {
      time: '03:22 to 03:25',
      description:
        "In his office she works from the right of his chair; his body and the machine are between her and the spilt tea, only a wet patch then. She tears off the tape that hangs from his machine, short at the mouth, so that hers will look like the last thing printed. In her fingers it is plain paper, with no gum: she sees then that her strip is the wrong paper, and goes on: a strip lies face up, and nobody turns it over. She slides her strip under the half-curled fingertips of his right hand, on the dry side of the desk, without lifting them. At 03:23 she puts his tape in the stove, where his tapes go every hour, and stands the poker in the coals: she could not hang it back on its hook with blood and hair on it, and fire cleans iron. She leaves the stove door ajar. At 03:25 she is back at her machine; she meets nobody in the corridor.",
      witnesses: ['s_005'],
    },
    {
      time: '03:23',
      description: 'One curl of the burning tape falls through into the ash pan; its last letters, A Y A X, are the end of the last line on Pike\'s worksheet. The open stove door makes the fire roar.',
      witnesses: [],
    },
    {
      time: '03:26 to 03:39',
      description:
        "At about 03:26 she puts the line key up and sends his answer word for word; it is finished at 03:27 and stamped \"SENT 0327 E.M.\" She pastes her office copy on the form and pins his sheet to it, as always with a signal handed in written. Then she sends the two routine signals that waited in her tray, finished at 03:33 and 03:39.",
      witnesses: ['s_005'],
    },
    {
      time: 'About 03:26',
      description: 'Through the registry wall the teleprinter begins again and runs as usual. Wolski hears no doors but the registry\'s own when Miss Pym went to the stove, and nothing from Pike\'s office, a room further off.',
      witnesses: ['s_004'],
    },
    {
      time: '03:00 to 03:42',
      description: "Through the other wall, from the registry, Miss Marlowe hears Miss Pym's kettle and, on and off, a man's voice with Dr. Wolski's accent; she could not swear to any minute of it.",
      witnesses: ['s_005'],
    },
    {
      time: '03:35 to 03:36',
      description:
        "Wolski signs out of the registry at 03:35 and Miss Pym writes the time. Opening the registry door he hears the stove roaring behind him at the north end, thinks Miss Pym has overfed it, turns south and does not look. For that minute, to his desk, he is alone. At 03:36 he is at his desk; Lisle's chair is empty; the Squadron Leader's murmur is going behind the fibreboard, the telephone is put down and then rings again.",
      witnesses: ['s_004'],
    },
    {
      time: '03:37',
      description:
        "Carrington puts the telephone down at 03:36; at 03:37 it rings: \"Corporal Hobbs, main gate, sir. I've a Mr. Lisle of Hut 9 here wanting out. Been here since two minutes past three.\" The corporal says he rang three times and found the line engaged. \"Hold him. I'm coming down.\" Carrington understands that those were the calls he told the operator to let wait, and that Lisle is the man. He sits a moment, pleased; then gets into his greatcoat and looks for his torch, and is reaching for his cap when the Wren screams.",
      witnesses: ['s_002'],
    },
    {
      time: '03:37',
      description: "Lisle hears the corporal get through: \"Corporal Hobbs, main gate, sir. I've a Mr. Lisle of Hut 9 here wanting out. Been here since two minutes past three.\" He does not hear the other end.",
      witnesses: ['s_001'],
    },
    {
      time: '03:37',
      description:
        "Hargreaves lets herself in with the runner's key and, passing the duty-room door, hears the Squadron Leader's telephone ring; no words. The watch-room door is open, Dr. Wolski alone at his desk, Mr. Lisle's desk empty. The teleprinter-room door is shut and the machine clattering behind it. At the stove: the poker gone from its hook, the stove door ajar and the fire roaring, twenty minutes after Miss Pym's round, which struck her.",
      witnesses: ['s_003'],
    },
    {
      time: '03:37',
      description: 'The Wren passes the watch-room door, going up the corridor.',
      witnesses: ['s_004'],
    },
    {
      time: '03:38 to 03:42',
      description:
        "Hargreaves walks into Dr. Pike's office and finds him dead: in his chair, pitched forward, his head and left forearm on the keys; his cup on its side by his left elbow and the tea run across the left of the desk; his right hand on the dry side at the mouth of the machine, a strip of tape under the fingers, LISLE readable without touching it; the tape that always hangs from the machine gone, torn off short at the mouth; only two lines done under slip 7; a pink Admiralty signal on the desk, which she does not read; her folder where it was. She can see the back of his head; she does not touch him. She goes straight to the folder, opens it, and reads the two sheets in his hand, twice. At about 03:41 a chair scrapes in the teleprinter room, just through the matchboard; she thinks someone is coming, pushes the sheets inside her tunic (no time for the cover, and she never thinks of the stove), and at 03:42 screams, because she cannot be found standing silent beside him. Slip 8 is in her other hand the whole time, and is in her pocket now, unsigned.",
      witnesses: ['s_003'],
    },
    {
      time: '03:38 to 03:42',
      description:
        "Pike's report, which Hargreaves now has inside her tunic: \"On the night of 8 to 9 November, in the canteen, L/Wren Hargreaves told Miss E. Marlowe of the teleprinter room the hour at which a naval key was recovered. Miss Marlowe had asked. Neither has any business with the other's work. I recommend that Hargreaves be discharged from the station. Miss Marlowe to be spoken to.\"",
      witnesses: ['s_003'],
    },
    {
      time: '03:39 to 03:42',
      description:
        "Her signal finished, her machine quiet, Miss Marlowe hears through the wall that someone is in his room and has not cried out. She does not know who, or when they came; her machine had been running. She listens three minutes. At about 03:41 she can bear it no longer and stands, to go and see; her chair scrapes; she stops at her own door: she must not be the one who finds him. Then Hargreaves screams, and being nearest she is first to his door.",
      witnesses: ['s_005'],
    },
    {
      time: '03:42 to 03:43',
      description:
        "At the scream Wolski goes up the corridor; Miss Marlowe is at the office door before him, and Miss Pym comes out of the registry as he passes. He looks, as he always does, at the counter in the machine's window: 0212. On the worksheet beside it the last number in Pike's hand is 0212, with nothing written under it. The machine's own tape has been torn off short at the mouth. The poker is standing in the coals and the stove door is ajar. He does not hold the strip.",
      witnesses: ['s_004'],
    },
    {
      time: '03:43',
      description:
        "Carrington reaches the office a minute after the others: Pike over his machine, the back of his head stove in, the cup on its side by his left elbow and the tea across that side, the right hand on the dry side with a strip under the fingers, the poker in the coals and the stove door ajar. He takes the strip up into his pocket-book. It is shiny on the back; he does not study it. He has just heard \"since two minutes past three\" from the gate, and Hargreaves's five past three strikes him at once; he chooses not to hear it.",
      witnesses: ['s_002'],
    },
    {
      time: '03:44 to 03:52',
      description:
        "At 03:44 Carrington telephones the gate: bring Lisle up under escort, and send the gate book up with the escort. At 03:52 both arrive; he puts Lisle in the duty room and locks the gate book in his safe. It shows his order at 02:42, Lisle at the gate at 03:02 and the corporal's three calls to him. He has not shown it to the Commander.",
      witnesses: ['s_002'],
    },
    {
      time: '03:44 to 03:52',
      description:
        "A few minutes after 03:37 the guard-hut telephone rings again and the corporal stands between Lisle and the door. At 03:52 an escort marches him back to the hut; he is told Pike is dead and that his name is on a strip under the dead man's hand. He has not seen the strip. He is held in the duty room.",
      witnesses: ['s_001'],
    },
    {
      time: 'About 04:15 to 04:20',
      description:
        "The Commander comes. Carrington makes his report by word of mouth in the duty room, with Lisle sitting there hearing every word; he does not give the minute Lisle reached the gate. Lisle learns there that Hargreaves said Pike was alive at five past three because he signed her slip.",
      witnesses: ['s_001', 's_002'],
    },
    {
      time: 'About 04:20',
      description:
        "Carrington writes the report up, pins the strip to the head of the sheet and writes under it, \"Found under deceased's right hand, 0343. R.C.\" The Commander, with Hargreaves's slip in his hand, makes him put in that Pike was struck \"some time after five past three\"; he puts it in and still says the girl is muddled. The Commander tells him to leave Lisle for the detective, and he has not questioned him. He believes nobody will pull the switchboard's night sheet before eight; he does not know the exchange supervisor sent it straight to the Commander.",
      witnesses: ['s_002'],
    },
    {
      time: 'Since 03:42',
      description: 'Hargreaves has not been alone for a minute: the Squadron Leader, the medical officer, the Commander, the sergeant, and then the Wrens kept together in the watch room. Nobody has searched her. The two sheets are still inside her tunic.',
      witnesses: ['s_003'],
    },
    {
      time: 'Since 03:42',
      description: 'Miss Marlowe learns only now that Mr. Lisle was not in the hut; she sees him brought in under escort at 03:52 and does not know when he went out. The sergeant has collected her log and the signal forms with the night\'s books. Her handkerchief is still in her sleeve.',
      witnesses: ['s_005'],
    },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Julian Lisle',
      role: 'The Translator',
      description:
        "Thirty-one, a German scholar from Cambridge and the hut's translator on the night watch; his desk is in the watch room and he lodges in the village. Tall, thin and pale, dark hair falling over his forehead, in a worn corduroy jacket and a wine-red knitted tie, with a scholar's stoop. Held in the duty room since he was brought back from the main gate.",
      personality:
        'Clever, ironic and articulate, and badly frightened under it; asthmatic, his breath short when he is upset. He answers fluently and a little too readily, and argues like a scholar. Tells: he says "Ambrose" for Pike once and corrects himself to "Dr. Pike", answers questions about the quarrel with a joke about commas, and goes stiff and formal whenever the machine or the work comes up.',
      timeline:
        "Says that at half past two Dr. Pike put his head round the watch-room door and called him up to his office, and they had words over a rendering: Pike was forever striking out a comma of his, tonight he had found one he'd missed and ringed it, and they both raised their voices, which he now regrets more than he can say. He left Pike at his desk at about twenty-five to three, alive and cross with him, and went back to the watch room. His chest was bad, as it gets when he is upset, and his powders are at his lodgings in the village; at seven or eight minutes to three he put his clips on, took his bicycle from the rack and walked it down the drive, as it has no lamp. He reached the main gate at two minutes past three. Corporal Hobbs said: 'Sorry, sir. Duty Officer's order: nobody from Hut 9 passes out before eight.' And: 'First time I've had that order in two years on this gate.' So he asked for the Duty Officer and sat by the brazier in the guard hut while the corporal tried to ring through, and was there until they came for him. Ask the corporal; ask the Squadron Leader for the gate book.",
      motive:
        "At half past two Pike caught him: a comma he alone puts in a rendering had come back from London on copy 3 of a decrypt, the copy he keeps. Pike gave him until eight before they went to the Commander together. His name is on the strip, and he was stopped at the gate trying to leave.",
      secret:
        "He is the leak: since the spring of 1942 he has passed copies of decrypts to a Soviet contact in London, and at half past two Pike caught him by his comma on copy 3. He saw Pike go to the duty room at 02:40, took it that he had been reported, and ran for his lodgings to burn forty flimsies under a floorboard.",
      truthPayload:
        "All right. You've put the two together, and there's no pedantry that explains it. He had three copies clipped together on his desk. My comma struck out of the signals copy and the registry copy, and left standing on the third, my file copy, ringed, with a cross in the margin. He said: 'Copy three of three, Julian. It came back from London with your comma in it.' I said: 'You can't prove where a comma went, Ambrose.' He said: 'I have told no one. I wanted to hear you say it first.' And: 'You have until eight. Then we go to the Commander together.' He said a spy who confesses can be used, and one who is arrested can only be hanged, and he wanted me at my desk until the watch ended. I denied all of it. He began quietly. It was I who began to shout. We were both shouting by the end. And while we talked the teleprinter next door stopped dead, at 'copy three'. It didn't start again while I was in that room. The partition is matchboard. He heard it stop as well as I did; he glanced at the wall and went on. Why, I can't tell you. Then, four minutes after he'd given me until eight, I saw him walk past the open door of the watch room and into the duty room, and I heard the telephone bell. You get a murmur through that fibreboard, never words. He'd told me he'd told no one. I thought he'd changed his mind and eight o'clock had become now. That settled it. I was gone at seven minutes to three. There are papers in my lodgings I meant to burn before eight. You'll find them now; I never got there. What I did and why, I'll say to the Commander, with someone from London in the room. Pike told me a man who confesses can be used. I'm holding him to it. But I was at that gate from two minutes past three, and I did not kill him.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case17/JulianLisle.png',
      postGameReveal:
        "Julian Lisle is innocent of the murder, and a traitor: since the spring of 1942 he had passed copies of decrypts to a Soviet contact in London, and at half past two Pike caught him by a comma on copy 3 and gave him until eight. He ran for his lodgings to burn forty flimsies and was stopped at the main gate at 03:02, where he sat under the corporal's eye until 03:52. Everything he said of the gate was true; the quarrel was never about a comma.",
      secretKeywords: ['copy three', 'leak', 'London', 'lodgings', 'flimsies', 'floorboard', 'Commander', 'confess'],
      playbook: `He holds to his first account. He gives the gate at once, with the time and both of the corporal's remarks, and Hargreaves's five past three, which he has been told: "At five past three I was sitting under the corporal's nose." Before his secret is out he never says what Pike charged him with, which copy the comma was on, "I have told no one", that the teleprinter stopped, that he began the shouting, why he was really leaving, or anything about Wolski's nights in the registry or the March indicator.
His words when pressed:
- The quarrel: "A comma. You'll laugh. There's a German phrase I render with a comma nobody else would put there. Ambrose struck it out every time, for two years. Tonight he'd found one he'd missed on my copy, and ringed it, and neither of us would give way." Shouting over a comma: "At half past two in the morning, in the fourth year of a war? Yes. You haven't worked in this hut."
- Why Pike fetched him himself: "Impatience. He couldn't wait for a slip to go down the corridor."
- Why he was leaving: "My asthma powders. Stramonium; I burn them and breathe the smoke. I keep them at my digs and I hadn't any in my desk. I meant to be back within the hour." Why not the medical officer: "There's no one at the sick bay at night who'd have them, and I wasn't going to wake a doctor for my own carelessness."
- The gate: two minutes past three, ten minutes walking the bicycle; the corporal rang at about four past, quarter past and twenty-seven past, engaged each time, and got through at twenty-three minutes to four: "I heard him say I'd been there since two minutes past three."
- When he last saw Pike: "I left him in his office at about twenty-five to three. I saw him once more, about twenty to three, going past the watch-room door towards the duty room. The door was open." What for: "I've no idea. You can't hear a word through that fibreboard. Ask the Squadron Leader." He never says it made him leave.
- His name on the strip: "I can't. I haven't seen it. I translate; I don't work the machines. If he was typing my name, perhaps he was making himself a note about our disagreement. He made notes about everything."
- What the machine does, before his secret is out: "It isn't discussed. You'll have the Commander's paper on that; it doesn't run to how the work is done. I'd say the same to the Commander."
- The others: Wolski "very able; Pike kept the best of the work for himself and Wolski knew it. A courteous man; I wouldn't call him a happy one"; he was at his desk when Lisle came back and when he left. Miss Marlowe: "She runs the teleprinter next to Pike's office. Neat, quiet. I hardly know her beyond good evening." The Squadron Leader: his order shut the gate, the corporal had never had it before, and his line was engaged from four past three to after twenty-five past: "You might ask him who he was talking to." Hargreaves: "If she says he was alive at five past three, I'd believe her, and I'd thank her." Pike: "My chief. A better scholar than I'll ever be, and a worse colleague than he knew. I liked him more than I let him see."
What breaks him: the three copies from Pike's desk (comma struck from copies 1 and 2, ringed on copy 3, the translator's file) put to him together with the Squadron Leader's account that at 02:40 Pike told him there was a leak in the hut and he would name the man to the Commander at eight, in any words and in either order in this conversation. The copies alone: "Pike was always striking my comma out. Tonight he'd found one he had missed." The Squadron Leader's account alone: "A leak? Then find him." With both he gives way and, in that same answer, tells it all, from "All right. You've put the two together" to "I did not kill him."
After that, when asked: why Pike's own office: "I suppose because the only other private room in the hut is the Squadron Leader's, and he didn't want the Squadron Leader to have my name." The gate order: it shut the gate on the whole hut, not on him by name; "I'd guess Pike gave Carrington a leak and kept the name for eight o'clock." From 02:36 to 02:53: "Sat at my desk and shook. Dr. Wolski was at his and said nothing. Then I saw Pike go by to the duty room. I wasn't watching the door after that." The strip: "I haven't seen it. I was at the gate. Why would I kill a man and then walk to a guarded gate?" Only if asked what happens when Pike presses a key, or what the machine prints: "One letter is pressed and another prints. I've seen it a hundred times at his desk, standing there with a rendering, and I never understood more than that." Asked what Wolski does at night, about the registry, or why he suspects him: "Most nights, as soon as I go out to my tea, he's off to the registry, and he's still there when I come back. I see him go up the corridor as I go out of the door, and his chair's empty when I come in. And in March he corrected me on a naval indicator in a rendering, as easily as you'd correct a spelling. He has no business knowing it. I'm telling you what I've seen. I'm not telling you what it means." Whether Wolski went tonight: "I can't say. I was at the gate." Who did it: "This is a guess, and you should weigh it as one. Dr. Wolski. He's the only man left who can work that machine, and Pike had shut him out. He watched me leave at seven minutes to three." The details of what he passed he keeps for the Commander. Of Miss Marlowe, only after: "You notice her machine when it stops," and he changes the subject.
Slips, one at a time: "Ambrose", then "Dr. Pike". "He'd missed it on my copy." "I hadn't any in my desk," then "I don't usually need them on watch." "If he'd named me, the corporal would have done more than say sorry."
He does not know what Pike said in the duty room, where anyone was after 02:53, or what is on the strip beyond his name; of Miss Marlowe's tea and the bell at three he knows only what everyone has been told.`,
      relationships: [
        { targetId: 's_004', type: 'Unease', description: 'His neighbour in the watch room: courteous, bitter, very able. Pike kept him off the best work, and he knew it.' },
        { targetId: 's_002', type: 'Dislike', description: 'A man who likes forms and dislikes clever civilians, and Lisle is a clever civilian.' },
        { targetId: 's_003', type: 'Liking', description: 'A cheerful girl, in and out with slips all night, who says "Evening, Mr. Lisle" at two in the morning as if it were a tea party.' },
      ],
    },
    {
      id: 's_002',
      name: 'Squadron Leader Rupert Carrington',
      role: 'The Duty Officer',
      description:
        "Thirty-eight, a regular officer of the RAF and the hut's duty and security officer, whose room is by the hut door. Upright and well pressed in RAF blue, with a clipped moustache and a pencil he taps against his teeth.",
      personality:
        'Brisk, vain and not clever; careful of his career, and he sees what suits him. Quick to decide and fond of a tidy report; he dislikes clever civilians. Tells: he answers in short, clipped sentences and says "That\'s all you need" when he wants a subject closed, grabs the first excuse to hand, and grows stiff and exact when cornered.',
      timeline:
        "Says he will be brief, the facts are brief. He was in the duty room the whole watch, from midnight. At 02:42 he rang the main gate and closed it to the hut until eight: a spot precaution, he does it some nights; it keeps the guard awake and people honest. At three Miss Marlowe rang, back from her tea, and he let her in; from then on he was on the telephone on a Service matter. At 03:42 one of the Wrens screamed and he was in Pike's office a minute later: Pike over his machine, struck from behind, the poker in the stove, and under his right hand a strip of tape. He read it out: 'Lisle. He's typed the man's name.' A dying man, and he used his last strength to tell them who. Lisle was not in the hut; he was at the main gate trying to get off the station, and the order held him there. He had him brought back under escort at 03:52, and he is in the duty room now. That's flight, and that's a name; he doesn't see what more is wanted.",
      motive:
        "Pike thought him a doorman with a rank. At 02:40 Pike told him there was a leak in his hut and would not give him the name, and on Tuesday he had warned him of a Wren talking shop; he sat on both, and at eight Pike's word would have shown it.",
      secret:
        "At 02:40 Pike told him there was a leak in the hut, to be named to the Commander at eight, and had him close the gate; on Tuesday Pike had told him a report recommending Hargreaves's discharge would be on his desk at eight. He did nothing about either, spent 03:02 to 03:36 on the telephone asking his wife's cousin for a posting, and has locked in his safe the gate book that shows Lisle at the gate from 03:02.",
      truthPayload:
        "Very well. Facts, then, and you may write them down. At twenty to three Pike came into my room and shut the door. He said: 'There is a leak in this hut. I shall name him to the Commander at eight. Until then nobody from this hut passes the gate.' I said, 'Who?' He said: 'No. You'd have him in irons and the whole Park talking by four.' He would not give me the name. 'Him' is all I had. I rang the gate at 02:42 while he stood there. There was no spot precaution. I have never closed that gate before. He left at about 02:44. Then I did nothing. I told nobody, I searched nothing, I watched nobody. That's one. On Tuesday Pike told me a Wren, Hargreaves, had been talking shop in the canteen, and that his written report would recommend her discharge and be on my desk at eight this morning. I did nothing and waited for the paper. I don't know what she said or to whom. That's two. I know it. The telephone call. Wing Commander Fenwick, my wife's cousin, night duty officer at the Directorate of Postings. Booked at 02:55; connected at 03:02; I rang off at 03:36. I asked to be posted before the week was out. He promised nothing. The operator broke in at 03:04, 03:15 and 03:27: a call waiting. Three times I told her to let it wait. I didn't ask who. At 03:37 it rang again: 'Corporal Hobbs, main gate, sir. I've a Mr. Lisle of Hut 9 here wanting out. Been here since two minutes past three.' He'd rung me three times and found me engaged. I said, 'Hold him. I'm coming down.' Lisle reached that gate at 03:02, by the corporal's own words and by the guard's book. The book came up with the escort at 03:52 and it's in my safe: my order at 02:42, Lisle at 03:02, the three calls. I've not shown it to the Commander. You may have it now. The times don't fit. I know they don't fit. I told myself the girl was wrong.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case17/RupertCarrington.png',
      postGameReveal:
        "Squadron Leader Carrington is innocent. Pike told him of a leak at 02:40, and on Tuesday of a report on Hargreaves, and he sat on both; he spent 03:02 to 03:36 on the telephone asking his wife's cousin for a posting, and locked away the gate book that put Lisle at the gate from 03:02. What he said of the bell, the keys and the stove was true, and he never knew what the machine does.",
      secretKeywords: ['leak', 'warned', 'Fenwick', 'posting', 'gate book', 'safe', 'switchboard', 'Let it wait'],
      playbook: `He holds to his first account, crisply. He never offers the minute Lisle reached the gate, the gate book's contents, the three calls, Pike's words at 02:40, Tuesday's warning, or whom he was telephoning. He cannot work the machine and does not know what it does: he reads the strip as he would read a typewriter's.
His words when pressed:
- Where from half past two: "In the duty room. Door shut. I don't wander about the hut; my place is by the door. I got up once, at three, to let Miss Marlowe in. I never go up to the north end at night."
- Why he closed the gate: "Spot precaution. I do it some nights. One doesn't announce these things in advance or they're no use." He gives no count.
- Whom he was telephoning: "A Service matter. Air Ministry business, and nothing to do with Hut 9. You may take it from me it has no bearing."
- Did Pike speak to him: "He looked in. About the coke ration, if you must know. The stove at his end eats it. He was out again in a minute or two." Told Miss Pym keeps the coke, he sees it is a poor story and does not mend it: "I said what I said."
- When Lisle reached the gate: "He was taken at the gate. That's all you need." Pressed: "The guard's book will go to the proper authority." Where the book is: "Secure. I had it sent up as a matter of course. It will go to the proper authority."
- The Wren's five past three: "The Wren had just found a man with his head broken in. You heard her; I sat her down. Pike scribbled on a great many slips in a night. I shouldn't hang anything on the minute." His report's "some time after five past three": "The Commander had her slip in his hand and made me put it in. I still say the girl's muddled."
- The machine: "Not my department, and not yours either; your paper doesn't run to it. It has a keyboard and it puts out a tape. He typed on it and the tape says LISLE. I don't need to be a professor to read a name."
- Who could get in: "Nobody from outside. Spring lock. At night it opens from inside or with a key, and there are two keys: mine and the Bombe runner's. Anyone else rings, and I let them in. From two o'clock the bell rang once: Miss Marlowe at three, back from her tea. I'd have heard any other; it's over my door. So it was somebody already in here. And one of them went out."
- Did he hear anyone leave: "I heard the door go a little before three, before I booked my call. No bell. Took it for the runner going over to the Bombe room. I didn't look out. Why should I?"
- The teleprinter: "Nobody but Miss Marlowe. The room's locked when she goes to her tea. One key at night, and she carries it. The spare is in the Commander's key press in the main house, not in this hut."
- The stove: "Miss Pym's. At a quarter past every hour she rakes it, makes it up and burns Pike's secret waste in it. Nobody else is to touch it."
- The strip: "Under his fingers, right hand. I took it up and put it in my pocket-book. It's pinned to the head of my written report now." Its paper or its back: "Shiny on the back. I didn't study it."
- The fibreboard: "You can't make out a word through it. That's the point of it." Lisle: not questioned, on the Commander's order; he heard the spoken report.
- Miss Marlowe: "First-class. Never a minute late, never a complaint. Wish I had ten of her. I know nothing of her people." Hargreaves: "Excitable. A good enough runner. She holds the other key to the door." Her empty folder: "Pike kept a folder on every Wren who came to his desk. An empty one is a clean sheet." The pencil note on it: "Then he hadn't sent it yet. I've had nothing." Wolski: "Very correct. Very polite. He and Pike were the only two who worked that machine. He was at the door before me." Pike: "He thought me a doorman. I thought him a great brain with no notion how to run a hut. We rubbed along."
What breaks him: the switchboard's night sheet (the 02:42 order, then thirty-four minutes to the Directorate of Postings, and the gate's engaged calls) put to him together with either of two things, in any words and in either order in this conversation: Dr. Wolski's word that Pike went into the duty room at 02:40 and came out at 02:44, so the order went while Pike stood there; or Corporal Hobbs's remark to Lisle, "First time I've had that order in two years on this gate". Alone, each gets its brush-off above: the sheet, "A Service matter"; Wolski, the coke ration; the corporal, "The corporal has a short memory." With the sheet and either one he goes stiff and exact and, in that same answer, gives it all, from "Very well. Facts, then" to "I told myself the girl was wrong."
After that, when asked: "Never. Not once. 'Some nights' was a lie. Hobbs is right." The coke: "There was no coke ration. Miss Pym keeps the coke. I said the first thing that came." The door before three: "If it was Lisle, I sat there and let him walk out." Whether Lisle killed Pike: "I don't know how he could have. I still think he's in it somewhere. Pike said 'him', and Lisle ran. But I can't tell you how." The strip and the machine: "I can't work that machine. I don't know what it does. I read the strip as I'd read a typewriter's. Somebody typed a name." Who else: "I've no theory. I'll give you facts." Why he hid it: "Because with the strip I was the officer who caught a spy and a murderer within the hour. Without it I was the officer who was told of a spy and telephoned for a posting."
Slips, one at a time: "Kept it in my pocket-book till I'd a sheet to put it on. A tidy report's a good report." "Hobbs is a good man. He'd not have let the Archbishop out after that order." "Commander's to telephone London at eight. Pike said eight as well, you know," covered at once: "Everyone in this hut lives by eight o'clock." "I was on the telephone the best part of the hour."`,
      relationships: [
        { targetId: 's_001', type: 'Distrust', description: 'A Cambridge type, too pleased with his own German, who lodges in the village, off the station every day, where nobody knows whom he talks to.' },
        { targetId: 's_005', type: 'Approval', description: 'The best of them: quiet, punctual, never a complaint. Wish he had ten of her. He knows nothing of her people.' },
        { targetId: 's_003', type: 'Impatience', description: 'Excitable; a good enough runner. She holds the only other key to the hut door.' },
      ],
    },
    {
      id: 's_003',
      name: 'Leading Wren Betty Hargreaves',
      role: 'The Runner',
      description:
        "Twenty-two, a Leading Wren: a Bombe operator and the night runner between the Bombe room and Dr. Pike's desk; a chief petty officer's daughter from Chatham. Small, quick and freckled, with copper-red hair pinned up, in Wren's navy uniform with the Leading Wren's anchor on her sleeve; she found the body.",
      personality:
        'Warm, quick and chatty; she talks before she thinks and runs on when she is nervous, then catches herself. Tells: she says "sir" to everyone, goes quiet and formal at any question about the work or about Dr. Pike\'s desk, answers "No, sir" too quickly when asked whether he ever had cause to complain of her, and keeps a hand near her tunic.',
      timeline:
        "Says she is the runner: she takes the slips from the Bombe room to Dr. Pike all night. She was with him at five past three with slip 7, and he was right as rain, working away, and wrote 'A.P. 0305' on her slip; you can see it. He gave her a paper for Miss Marlowe and she put it in to her at her door on her way out, then went straight back across to the Bombe room and was there with Wren Tate until she came over with slip 8. She let herself in with her key; the Squadron Leader's telephone was ringing as she went by; up the corridor the watch-room door was open and Dr. Wolski at his desk on his own; the poker wasn't on its hook, the stove door was open and the fire was roaring. She went in and he was lying over his machine, his cup knocked over. She didn't touch him; she didn't touch anything; she just screamed. Miss Marlowe came, and Dr. Wolski and Miss Pym, and then the Squadron Leader. She told the Squadron Leader he was alive at five past three, and he told her to sit down. She is upset, but she knows what time it was.",
      motive:
        "Pike had written a report recommending her discharge for careless talk, due on the Duty Officer's desk at eight; she saw it on his desk at five past three, and she was alone with him for four minutes before she screamed.",
      secret:
        "She saw the folder with her discharge report on Pike's desk at 03:05; at 03:38 she spent four minutes reading it beside his body, pushed the two sheets inside her tunic when a chair scraped next door, and screamed. The report says she told Miss Marlowe, who had asked, the hour a naval key was recovered.",
      truthPayload:
        "It's here. I took it. I didn't do anything else, I swear on my mother. It says: 'On the night of 8 to 9 November, in the canteen, L/Wren Hargreaves told Miss E. Marlowe of the teleprinter room the hour at which a naval key was recovered. Miss Marlowe had asked. Neither has any business with the other's work. I recommend that Hargreaves be discharged from the station. Miss Marlowe to be spoken to.' Monday night, in the canteen queue, Miss Marlowe came up beside me, white as paper. She said, 'My brother was in Pelham.' Then she asked, 'What time did you have Thursday's out?' We'd been on days together last week, so she knew I'd have been on. And I was sorry for her, and I said, 'By two. It was out of our machine by two.' I didn't think. Dr. Pike came up behind us. I don't know how much he heard. Enough. At the end of the watch he said, 'I shall have to report that, Hargreaves.' She'd had a telegram, sir. Her brother. He was in Pelham, whatever that was; something happened to it, you could see from her face. She wasn't spying. She was grieving. I first saw the folder at five past three, on the right of his desk under some clipped papers, my name on the label and under it in his pencil, '2 sheets. To D.O. 0800.' I remember that desk because I was staring at my own name and trying not to. His cup at his left elbow, half full, cold, with a skin on it; he always forgets it. The desk was dry. And the sheet he gave me for Miss Marlowe was clean and dry; I had it in my hand, I'd have felt a wet corner. When I came back and found him I went straight to the folder. I'd thought of nothing else for half an hour. I read it twice. Then a chair went in the teleprinter room, just through the wall, and I thought someone was coming, and I pushed the sheets in my tunic. There wasn't time for the cover. Then I screamed. It was a real scream, sir. It just came late.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case17/BettyHargreaves.png',
      postGameReveal:
        "Leading Wren Betty Hargreaves is innocent. She found Dr. Pike at 03:38 and spent four minutes reading the report recommending her discharge before she screamed, and hid it in her tunic. What she said of five past three was true: he was alive, his cup stood half full on a dry desk, and the sheet she carried to Miss Marlowe was clean.",
      secretKeywords: ['folder', 'report', 'discharge', 'tunic', 'four minutes', 'canteen', 'careless talk', 'search'],
      playbook: `She holds to her first account: she brought slip 8, walked in, found him and screamed, and touched nothing. She tells freely, because it costs her nothing: he was alive at 03:05 and signed her slip; the IMMEDIATE for Miss Marlowe and handing it in at 03:06; how Miss Marlowe took it; the watch-room door open each time (02:50 both gentlemen at their desks, 03:05 nobody, 03:37 Dr. Wolski alone); the Squadron Leader's telephone ringing at 03:37; the teleprinter clattering behind its shut door at 03:37; the stove at 03:37; what everybody saw at the end; what you hear through the teleprinter-room wall; the runner's key. Before her secret is out she never mentions the folder, the report, the canteen, Pelham or the four minutes, never describes the desk at 03:05, and never talks about the machine, the window, the worksheet or the tape.
Her words when pressed:
- When she last saw him alive: "Five past three. He wrote it on the slip himself, 'A.P. 0305', he always puts his initials and the time. I'd left our room at four minutes past by our clock, and it's a minute across."
- The signal: "A folded sheet. He held it out without looking up and said, 'Give this to Miss Marlowe as you go. At once.' It said IMMEDIATE at the top. I put my head in at the teleprinter door at six minutes past by the corridor clock and said, 'From Dr. Pike. At once, he says.' I didn't go in." How Miss Marlowe took it: "She read the top of it and sat down. She didn't say anything. She always says thank you, even if you only hold the door."
- Was the sheet marked or stained: "It was folded. I didn't look at it, sir. I don't read things."
- His desk at 03:05, his cup, wet or dry: "I only looked at my slip, sir."
- Slip 8: "Tate wrote it on the run sheet. Half past three, or after." Shown 03:36: "If Tate wrote it, it was." Between: "Working, with Tate. We put a menu on together at twelve minutes past and checked a stop together at thirty-one minutes past. It's all on the run sheet, both our initials."
- What she saw coming in at the end: "The Squadron Leader's telephone rang as I passed his door. I couldn't hear what he said; that room's lined. Then the watch room, with Dr. Wolski on his own. The teleprinter door was shut and the machine going like mad behind it. Then the stove: poker gone off its hook, the door ajar, and the fire roaring. Miss Pym makes it up and burns his waste at a quarter past, and nobody else is to touch it. It's never roaring like that twenty minutes after."
- The room: "Him. Bent over the machine. His cup on its side by his left elbow and the tea run across that side of the desk. His right hand was over on the dry side, with a bit of tape under the fingers." Did she touch anything: "No, sir. Nothing. I couldn't have." The poker at 03:05: "I didn't notice, sir. You don't, do you?"
- The machine, the window, the worksheet, the tape, what comes out: "We're not to talk about the work, sir." Pressed: "I'm sorry, sir. I know you've the Commander's paper. It doesn't say the work. Ask Dr. Wolski."
- The teleprinter-room wall: "Everything. You can hear him sharpen a pencil through that wall. Miss Marlowe always knows he's coming because she hears his chair; she says 'There's his chair' and then his door goes." Was she in that room tonight: "No, sir. Only my head round the door at six minutes past. It's locked when she goes to her tea; she has the key."
- Search me / turn out your pockets: "You'd want a Wren officer for that, sir."
- The folder cover: "I don't know what he kept in his folders." Nothing more: she never says she did or did not take anything, and never mentions sheets. The times (left 03:36, screamed 03:42): "I don't know. I stood there. I couldn't make a sound." Both together, she still holds with the same words.
- Miss Marlowe: "She's nice. She's kind to us Wrens. We were on days together last week. She's not been well lately, she's been very white. She'd never hurt anybody." Dr. Pike: "He never said thank you, but he never shouted either. He was fair. Exact." Had he cause to complain of her: "No, sir," too quickly.
What breaks her: the folder cover ("2 sheets", empty) put together with the Squadron Leader's word that on Tuesday Pike told him the report on her would recommend her discharge and be on his desk at eight, in any words and in either order in this conversation. She goes red, then white, unbuttons her tunic, takes out two folded sheets and, in that same answer, tells it all, from "It's here. I took it" to "It just came late."
After that, when asked, each in its own answer: why she took it: "Because he was dead and nobody else knew. If it was gone, it was over. I'll be sent home now anyway, won't I?" Why she didn't get rid of it: "I never thought of the stove. And I haven't been on my own since." The room at 03:38, before anyone else came: his head and left arm on the keys; cup on its side by his left elbow, tea across the left of the desk; right hand on the dry side at the mouth of the machine, the strip under the fingers, LISLE readable without touching it; the tape that always hangs out of the machine gone, torn off short at the mouth; a pink Admiralty signal she didn't read; her folder where it had been; nobody else had come in yet. How far he'd got with slip 7: "Only two lines. By the time I'm back with the next slip his sheet's usually full." The little window: "It's numbers. They go up as he types, like the mileage on a motor car. He writes the number at the head of each line of his worksheet." The worksheet: "Two rows to a line. The top row's what he presses. The bottom row's what comes out; he copies it off the tape." What comes out: "German. Always German, when the slip was a good one." Only if asked whether she ever saw English, or a name, come out of it: "Never. Not once." His tape: "Thin dull paper, like a bus-ticket roll, the same both sides. It hangs out of the side and he tears bits off. Miss Pym burns it every hour with his waste. Tonight it was torn off short, right at the mouth." Why not before: "Because that's the work, sir, and talking about the work is what that paper's about." What the IMMEDIATE said: "I don't know. I didn't read it. I hope it wasn't about her." Whether Miss Marlowe could have done it: "No! No. Miss Marlowe? She says thank you to the tea urn." Who did it: "I don't know, sir. I'm only telling you what I saw." Slip 8: "It's still in my pocket. He never signed it."
Slips, one at a time: "Miss Marlowe didn't even say thank you." "The watch-room door was open all night. It's never open; they're like oysters in there." "You never hear anything out of the duty room, it's padded."
She draws no conclusion from the chair, the stove, the tape or the strip, and accuses nobody.`,
      relationships: [
        { targetId: 's_005', type: 'Fondness', description: 'Older, a civilian and a bit prim, but she let Betty warm her hands inside her door on wet nights and always says thank you. They were on days together last week.' },
        { targetId: 's_002', type: 'Fear', description: 'Smart and cold, always tapping a pencil on his teeth. He gave her the runner\'s key and made her swear never to lend it.' },
        { targetId: 's_004', type: 'Liking', description: 'Polish and ever so polite; he calls her "Miss Hargreaves" and once gave her and Tate a bar of chocolate from a parcel.' },
      ],
    },
    {
      id: 's_004',
      name: 'Dr. Tadeusz Wolski',
      role: 'The Polish Mathematician',
      description:
        "Forty-four, a Polish mathematician who came to England when Poland fell; his desk is in the watch room. Short, stocky and grave, with round spectacles and a clipped grey-flecked moustache, in a worn dark suit and bow tie, a cigarette that looks borrowed between his fingers.",
      personality:
        'Proud, dry and exact; courteous to everyone and close to no one. He counts things without meaning to and answers precisely what he is asked, never the next thing. Tells: he gives times to the minute in words, smokes more when a question comes near what he reads, and retreats into "I may not discuss that" with relief.',
      timeline:
        "Says he was at his desk in the watch room until five to three, with the door open. At twenty-four minutes to three Mr. Lisle came back into the room, white and shaking, and said nothing; one does not ask here. At twenty to three he saw Dr. Pike go into the duty room and shut it; the telephone was used while he was in there; at sixteen minutes to three he came out and went back up the corridor. At a quarter to three Miss Marlowe went out to her tea. At seven minutes to three Mr. Lisle put on his bicycle clips and went out of the hut. At five to three he went to the registry and stayed until twenty-five to four, reading Army files: the light is better there, and Miss Pym has a kettle. At 03:36 he was back at his desk, and Mr. Lisle's chair was empty. At eighteen minutes to four the Wren screamed. Dr. Pike was dead over his machine, and the Squadron Leader had decided.",
      motive:
        "Pike kept him, as an alien, off the naval work he believes he could break faster than anyone, and he resented it most nights. He is the only other person who can work the machine on Pike's desk.",
      secret:
        'What he read in the registry, from 02:55 to 03:35 and most nights, was the naval binder an alien is barred from, not Army files, with Miss Pym\'s leave (being in the registry is not secret: her book shows it). He knows the machine never prints the key that is pressed, that its counter stood at 0212, and that the teleprinter made five keys and the space bar at 03:21, and has said none of it.',
      truthPayload:
        "My pencil marks are in the margins of the naval binder. Your sergeant would find them in a minute, and then I should be a liar as well. So. From five to three until twenty-five to four I sat in the registry with the naval binder, not Army files. I do it most nights, when Mr. Lisle is out of the room. I believe I could break that key faster than anyone in this hut by my own method, and as an alien I am not permitted to look at it. Miss Pym let me. The fault is mine. Miss Pym thinks the rule is foolish; she is a kind woman and an old one, and she should not lose her place for my vanity. Write that down, please, exactly as I say it. I lied because Dr. Pike went to the Duty Officer and the gate was closed. Something was being hunted tonight, and an alien with naval papers is the answer to every hunt. I have broken one rule tonight already, and an innocent man is being held on something I know to be impossible. So I will break another, a little. Ask me a question about that machine, or about what I heard through the registry wall, and I will answer the question. Exactly the question.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case17/TadeuszWolski.png',
      postGameReveal:
        "Dr. Tadeusz Wolski is innocent. He was in the registry with Miss Pym from 02:55 to 03:35, reading the naval binder an alien is barred from, and that is what he hid. He knew the machine never prints the key that is pressed, saw its counter at 0212, and heard the teleprinter make five keys and the space bar at 03:21, and he said none of it until his own secret was out.",
      secretKeywords: ['naval binder', 'naval', 'registry', 'March', 'indicator', 'Miss Pym', 'alien', 'pencil marks'],
      playbook: `He holds to his first account, which is true in every time: Miss Pym's book is exact and the sergeant has it. Asked where he was, or for his account of the night, he gives in that same answer every time in his timeline, in order: Mr. Lisle back white at twenty-four minutes to three; Dr. Pike into the duty room at twenty to three, the telephone used, out at sixteen minutes to; Miss Marlowe out to her tea at a quarter to; Mr. Lisle's bicycle clips at seven minutes to; the registry from five to three until twenty-five to four; his desk at 03:36. The one lie is what he read: "Army files." Before his secret is out he never says what the machine does, never mentions the counter, the worksheet, the tape or the strip, and never says what he heard through the wall beyond that one hears the teleprinter. He already understands what the five keys mean, and he will not point at an Englishwoman on an alien's inference while he has something of his own to hide.
His words when pressed:
- Where: "At my desk until five to three. In the registry from five to three until twenty-five to four, with Miss Pym. At my desk again at 03:36. It is all in her book." How long: "Forty minutes. Miss Pym's book will say so to the minute."
- Did he leave the registry: "No. Miss Pym left it once, at a quarter past, on her round: she rakes the stove and burns Dr. Pike's waste, every hour. I heard the scuttle. She was back within the minute."
- The bell at three: "I heard no bell. I was reading."
- What he was doing there: "Army files. The light is better there, and Miss Pym has a kettle." Pressed: "I am a slow reader of Army files; they are badly written." Every night: "Often. The light is better." No more.
- Leaving the registry: "When I opened the registry door I heard the stove roaring behind me. I thought Miss Pym had overfed it. I turned south, to my desk, and did not look." Alone: "From twenty-five to four until I sat down. One minute, in the corridor."
- Lisle: "Twenty-four minutes to three, he came in white and said nothing. Seven minutes to three, bicycle clips, out of the door. When I came back at 03:36 his chair was empty. Where he went I do not know."
- Pike tonight: at twenty to three he passed the open watch-room door and went into the duty room; the Duty Officer's telephone was used while he was in there; out at sixteen minutes to three and back up the corridor; "That is the last I saw of him alive." What was said: "I do not know. That room is lined with fibreboard. One hears the Squadron Leader as a murmur, and the bell. Never words."
- Did he hear anything: "From Dr. Pike's office, nothing. The teleprinter one hears through that wall whenever she is at her machine." Did it run the whole time: "I was reading."
- The strip: "The Squadron Leader read it to us. You heard what he read." Pressed, or the machine, the window, the worksheet: "I may not discuss that machine with you. Ask the Commander what an alien is permitted to say. Your paper from the Commander says persons and movements. That machine is neither."
- Miss Marlowe: "A very good operator. She went out to her tea at a quarter to three, past my door. She was at Dr. Pike's door before me when the Wren screamed. Beyond that I know her as one knows a sound through a wall." The Squadron Leader: at 03:36 his murmur, the telephone put down and ringing again; "He is a quick man. I prefer slow men in my profession." Hargreaves: passed the watch-room door at 03:37; "Dr. Pike initialled and timed every slip. If she says five past three, I would look for the slip before I told her to sit down." Pike: "The best man in this country at his work, and he knew it. He kept me on Army and air keys because I am an alien, and that is the rule. I owe him my desk. It is not the same as liking a man."
What breaks him: what Mr. Lisle has told the detective about him, put to him in any words: that most nights, as soon as Lisle goes out to his tea, he is off to the registry and still there when Lisle comes back (with or without the naval indicator Lisle says he corrected in March). The door book alone does not move him: it shows only that he was there, and he has said so. On Lisle's word he does not deny it and, in that same answer, says it all, from "My pencil marks are in the margins" to "Exactly the question."
After that he answers exactly what is asked, as observations, one answer to one question, and never the next thing:
- Generally about the strip or the machine: "Ask me a question about it and I will answer the question."
- What it prints when a key is pressed, or does pressing L give L: "It has never once printed the key that was pressed." Asked to explain: "Press L and it will print any letter but L. That is the whole of what I will say about how it works."
- The window: "It counts keys. One at every key pressed. Forward only; it cannot be set back. It stood at 0212 when I looked."
- How it could be made to spell a word: "A man would press five keys to learn which five to press, set the wheels back, and press those. Ten keys, and the counter would show them."
- Whether a man falling on the keys would register: "An arm across the keys locks it. It prints nothing and counts nothing."
- His tape: "Plain paper, thin and dull, the same on both sides. We read it, copy it and throw it in the basket, and Miss Pym burns the basket every hour. There is never more of it in the room than the piece hanging from the machine." Pike's own tape: "Torn off short at the mouth." The worksheet: "His last number, in his own hand, was 0212. Nothing written under it."
- What he heard through the registry wall: "The teleprinter. When she is at her machine it does not stop; one hears it like rain. A little before ten past three it stopped. One does not hear it until it stops. At about twenty-six minutes past it began again and ran as usual." Only if asked whether the silence was complete, or whether he heard anything in it: "At 03:21 by Miss Pym's clock it made five keys, and then the space bar, six or seven times, as it does before she tears a signal off. But no signal had gone. Then nothing again."
- Anyone move: "No doors but ours, when Miss Pym went to the stove at a quarter past. The registry door was shut, and I was not listening for doors." From Pike's office: "Nothing at all. It is a room further off."
- Himself under suspicion: "Miss Pym was beside me for forty minutes, but for one at a quarter past, when she was at the stove. From twenty-five to four until I sat down I was alone, one minute. I say so myself, before you have to."
- Who made the strip, or who killed him: "I am a guest in this country. I tell you what the machine can do and what I heard. The addition is yours." He never names Miss Marlowe.
- Who was at the teleprinter, or who could have made it do that: "I heard a machine, not a hand. The addition is yours." He never mentions the key to that room or its operator.
- Why he did not speak sooner: "Because I am the last man who can afford to break that rule. And because I told myself Mr. Lisle will not hang on a strip of paper. I am less sure of that than I was at four o'clock."
Slips, one at a time: "One does not hear the rain until it stops." "Miss Pym would write the true time on the Day of Judgment." "I smoke more when I am reading something I should not... something difficult, I mean."
He knows nothing of brothers, convoys, the Admiralty's signals, the report on the Wren, or what Pike said to Lisle or the Squadron Leader.`,
      relationships: [
        { targetId: 's_002', type: 'Wariness', description: 'A security officer, therefore a man who has decided before he looks. A quick man; Wolski prefers slow men in his profession.' },
        { targetId: 's_001', type: 'Coolness', description: 'A clever, nervous man whose German is better than his own, which he does not let him forget.' },
        { targetId: 's_003', type: 'Kindness', description: 'Young and frightened; the Squadron Leader told her she was upset and to sit down.' },
      ],
    },
    {
      id: 's_005',
      name: 'Miss Enid Marlowe',
      role: 'The Teleprinter Operator',
      description:
        "Twenty-seven, the night teleprinter operator: a civilian trained by the Post Office, two years in Hut 9; her room is next to Dr. Pike's office. Slim, upright and neat, in a heather-blue cardigan over a plain white blouse, her dark hair rolled back; quiet, exact and well thought of.",
      personality:
        'Quiet, composed and exact; she answers precisely what she is asked and no more, in short, correct sentences, and never raises her voice. Tells: she says "One does" to close a subject, keeps her hands very still, and goes even quieter and more formal, not less, when a question comes close.',
      timeline:
        "Says she came on watch at midnight, as she always does. The teleprinter room is next to Dr. Pike's office; she sends the hut's signals to the Admiralty, takes theirs as they come in, and logs each one by the minute it is finished. It was an ordinary watch. At about half past two there were raised voices in Dr. Pike's office, gentlemen's voices, and she stopped until it was over; one does. A little later she heard his steps go down the corridor and come back. She took her tea at a quarter to three; she rang at three and the Squadron Leader let her in. Hargreaves brought her a signal of Dr. Pike's at six minutes past three; her log has it out at 0327, and two routine signals after it. Through the other wall she could hear Miss Pym's kettle and Dr. Wolski's voice in the registry, on and off, though she couldn't swear to any minute. She never left her room, and nobody came in. At eighteen minutes to four Hargreaves screamed; she was nearest, so she was first to the door. She is sorry; she doesn't know what else is wanted of her.",
      motive:
        "On 4 November Pike held a decoded U-boat order for seven hours to protect the source; that night the convoy ran onto the U-boat line and HMS Pelham was lost with her brother Tom. Tonight she read the Admiralty's demand to explain the delay, and his answer: the delay was deliberate, and he would pay that price again.",
      secret:
        "Her brother Tom, twenty, a telegraphist, was lost in HMS Pelham on 5 November. She knew the signal had been held seven hours, because it sat in her HOLD tray, and on Monday she asked Hargreaves when Thursday's had come out; she read the Admiralty's signal and Pike's answer.",
      truthPayload:
        "Tom. He was twenty. A telegraphist in Pelham. Our parents died when he was small and I brought him up. The telegram came to my lodgings on Monday: lost at sea on the 5th. I came on watch that night. I told nobody here but Hargreaves, and I hadn't meant to tell her. We were both on the day watch last week. On Monday I asked her when Thursday's had come out of their machine. She said by two. It went out of my room at a quarter past nine. It had sat in my HOLD tray since twenty past two that afternoon, under his stamp. Seven hours. I knew that before I asked her. I wanted to know whose seven hours they were. Yes, I read the Admiralty's signal at ten to two. Every word, as it came up under my hands. 'HMS Pelham and four merchant ships lost.' 'Explain delay.' I logged it and took it in to him, and he said, 'Thank you, Miss Marlowe.' I read his answer too. 'Delay deliberate.' 'One escort and four ships is a price I should pay again.' I sat down when I'd read the top of it. I read everything; I said I didn't because it is what one says. I sent his answer as he wrote it. Every word. Ask the Admiralty. There was nobody to complain to. That is what the Act is for.",
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case17/EnidMarlowe.png',
      postGameReveal:
        "Enid Marlowe is the killer. Her brother Tom was lost in HMS Pelham after Dr. Pike held the U-boat order back seven hours; at 03:17 she took his answer, 'a price I should pay again', back to his desk, and at 03:18 struck him with the poker from the corridor stove, and his tea ran under a corner of the sheet she then took up and sent. Having heard Lisle accused through the wall at half past two, she typed LISLE on her own teleprinter at 03:21 and laid it under his hand, never knowing that his machine never prints the key that is pressed. What she said of her brother was true; that she never left her room was not.",
      secretKeywords: ['brother', 'Pelham', 'Tom', 'telegram', 'canteen', 'Thursday', 'HOLD', 'seven hours'],
      playbook: `She never confesses and never concedes a fact before the thing that forces it has been put to her by the detective. She answers the question asked and no more. She never volunteers tape, gum, the machine's window or typing a name; never names Mr. Lisle ("It is not for me to say. They say his name was on the tape."); never says who else uses Dr. Pike's machine; never says what she heard through the wall from 03:39; never steers the inquiry at anyone. She does not know what Dr. Pike's machine does, and never says even what she supposes of it. Before 03:52 she did not know Mr. Lisle had left the hut.
Her words, before her secret is out and after:
- Her first account, whenever she is asked for it or where she was, always ends, in that same answer: "Hargreaves brought me a signal of his at six minutes past three; my log has it out at 0327. I never left my room, and nobody came in."
- From three o'clock: "At my machine. The Squadron Leader let me in at three and I went straight to my room. I never left my room, and nobody came in. Hargreaves put her head in at the door at six minutes past; that's all."
- Why his signal did not go until 0327: "A routine signal was on the line when it came. His hand is not easy to read. An IMMEDIATE over Dr. Pike's name, I type fair and read through twice before it goes. Hargreaves will tell you when she brought it. My log has it out at 0327." Pressed again on the minutes, before her secret is out: "I sat with it." No more.
- Did she read it, take it back, query it, did it leave her room: "I typed it. I send what I am given. I don't take it in; one can't, and do this work. No, I didn't take it back. It didn't leave my hands, or my room, until it went."
- The Admiralty's signal: "I logged it and took it in to him. Number, time, addressee. He said, 'Thank you, Miss Marlowe.' That was the whole of our conversation tonight."
- Half past two: "Voices. Dr. Pike and another gentleman, raised. Not words. I stop when gentlemen shout. One does. It went on five or six minutes, and then it stopped."
- The wall to his office: "It's matchboard. One hears that someone is there. I don't listen." Nothing of his chair or his pencil.
- The registry: Miss Pym's kettle, more than once, and a man's voice with Dr. Wolski's accent, on and off; she couldn't swear to any minute, or say what about.
- His machine, his tape, what a strip from it looks like, its paper, before her secret is out or after: "I have never touched it. He types on it and reads the tape." She never says what his tape is made of or what it feels like, and never what it prints.
- Her own tape: "Gummed tape. I paste the office copy of each signal on its form. That's how it's done everywhere."
- HMS Pelham, or a brother, or her family, before her secret is out: "The names go through my hands every night. I send what I am given." She neither admits nor denies having a brother or any family.
- Told that five keys is the length of a name, or of LISLE: "I don't remember striking them." Nothing more, and no question back.
- Asked for her handkerchief, or what is on it: "It's a handkerchief. You may have it." Nothing more; she agrees to nothing said about it.
- Her machine silent, then five keys at about twenty past three: "When the line has stood idle I run the keys, to see the tape is feeding. I don't remember doing it. I don't remember much of those minutes except his sheet."
- The strip is gummed, glossy, teleprinter tape: "My tape is on every signal form in this hut. I paste a hundred a night and the ends go in the basket. I can't say how a piece of it came under his hand."
- The tea stain on his sheet: "Dr. Pike has his tea at his elbow. His papers often come marked." Then, told the runner saw his cup standing and the sheet clean, or shown the mark on the desk the corner fits: "I can't tell you how that came there." The same words to anything more on it.
- Just before the scream, her chair: "I'd finished a signal. I stood up. Then she screamed."
- Who was in the watch room at three, only if asked: "Nobody. Both desks were empty."
- Her tea: "I lock the room when I go. That's the rule. I rang at three and the Squadron Leader let me in."
- Lisle: "He works in the watch room. He says good evening. I don't know him beyond that." Hargreaves: "She comes and goes with the slips all night. She was very upset. She said he was alive at five past three. I only know she was at my door at six minutes past." The Squadron Leader: "He let me in at three. He came a minute behind the rest of us and read the strip out. He's always been correct with me." Dr. Pike: "The head of the hut. I took his signals in and he said, 'At once, Miss Marlowe.' In two years I don't suppose he said two hundred words to me. I've no complaint of him."
What breaks her secret, and nothing else: what Leading Wren Hargreaves says of Monday night in the canteen, put to her in any words: that Miss Marlowe told her "My brother was in Pelham", or that she asked the runner what time Thursday's was out. The Admiralty's signal alone, or a guess at a brother with nothing from Hargreaves, gets "I send what I am given." On Hargreaves's account she gives way, quietly, and in that same answer tells it all, from "Tom. He was twenty" to "That is what the Act is for."
After her secret is out, every staged answer about the night still stands, word for word: she never left her room after three and nobody came in; his signal never left her hands or her room until it went; voices at half past two, not words (pressed hard: "It's matchboard. One hears that someone is there. I don't listen to gentlemen's business."); the keys run to see the tape is feeding; her tape on every signal form; his papers come marked, and "I can't tell you how that came there."; her chair. The minutes from 03:17 to 03:25, the poker, the strip, his tape and what she felt of it, her handkerchief, what she heard through the wall at half past two and from 03:39, and what she thought of Mr. Lisle are all part of the killing: she says nothing of them, before her secret is out or after. Whether Dr. Pike knew about her brother: "I told him nothing. Dr. Pike was behind us in the canteen queue on Monday. I don't know if he heard." Whether she left her room: "No. I never left my room." Whether she killed him: "No," and nothing further unless asked something further. Whether she hated him: "I don't know what I felt. I sent his signal." Why the IMMEDIATE went at 0327: "A routine signal was on the line when it came. His hand is hard to read. An IMMEDIATE over his name I type fair and read through twice before it goes. And I had read what it said. I sat with it. Then I sent it."
Slips, one at a time: she knows the quarrel lasted five or six minutes, was two gentlemen, and that she stopped typing for all of it; she mentions Dr. Pike's steps going down the corridor at about twenty to three and coming back as an ordinary thing; once, before she has admitted reading it, she may quote the Admiralty's signal exactly, "attacked 0140/5", and go on as if she had not.`,
      relationships: [
        { targetId: 's_001', type: 'Indifference', description: 'Pleasant and idle: the sort who says good evening to the operator as if she were a person, and means it, and forgets her before he reaches his desk. He hums the same few bars in the corridor and never the end of the tune.' },
        { targetId: 's_003', type: 'Fondness', description: 'A good girl, quick and warm, too young for three in the morning. They were on the day watch together last week.' },
        { targetId: 's_002', type: 'Regard', description: 'Decent, heavy, likes things settled. He has never once come into her room without knocking.' },
      ],
    },
  ],
};

/*
GROUND TRUTH: CASE 017, Five Letters

THE TRICK
A strip of paper tape under the dead man's hand reads LISLE, and everyone takes it for his last act. But the
machine on Pike's desk is a copy of the enemy's cipher machine: it never prints the key that is pressed, its
counter goes up by one at every key and never back, and its tape is plain, dull paper. Enid Marlowe, who in two
years was never told what it does, took it for a machine that prints what is typed. She typed the five letters
on her own teleprinter, line key down, on gummed tape, and laid the strip under his hand. The secrecy that
protects the work is what undid her.

TIME (24-hour clock, by the hut clock)
Thu 4 Nov 14:05-21:15  U-boat order decoded; Pike stamps it HOLD; it sits in Enid's tray from 14:20; sent 21:15.
Fri 5 Nov 01:40        Convoy TX 12 attacked; HMS Pelham (Tom Marlowe aboard) and four merchant ships lost.
Mon 8 Nov              Telegram to Enid. Canteen: "My brother was in Pelham." "What time did you have Thursday's
                       out?" "By two. It was out of our machine by two." Pike behind them: "I shall have to report
                       that, Hargreaves."
Tue 9 Nov              Pike tells Carrington a report on a Wren will be on his desk at 0800 Wednesday.
01:50  Admiralty signal (exhibit 7) in; Enid reads it, logs it, takes it to Pike.
02:30-02:36 Pike to Lisle: "Copy three of three, Julian..." "I have told no one..." "You have until eight." Teleprinter
       silent (log 0229, 0238); Enid hears every word through the matchboard.
02:40-02:44 Pike to Carrington: "There is a leak in this hut..." 02:42 gate closed (switchboard). Wolski and Lisle
       see Pike go in.
02:45-03:00 Enid's tea, room locked. 02:50 slip 6. 02:53 Lisle leaves. 02:55 Wolski into registry; Carrington books
       his call. 03:00 bell: Enid let in; watch room empty.
03:02  Lisle at the gate (Hobbs: "First time I've had that order in two years on this gate"). Call connected.
03:04  Betty out with slip 7; gate rings 9D, engaged.
03:05  "A.P. 0305". Cup half full at his left elbow; desk dry; IMMEDIATE handed to Betty, clean and dry.
03:06  "From Dr. Pike. At once, he says." Enid reads the top and sits down.
03:09  Enid's routine signal ends; silence. She reads his answer.
03:15  Miss Pym at the stove: poker hung on its hook; Pike at his machine, working. Gate rings 9D, engaged.
03:17  Enid lays the sheet at his left by the cup. "My brother was in Pelham." "I should do the same tomorrow."
03:18  One blow with the poker. Arm across the keys (no key registers; counter stays 0212). Cup over; tea under one
       corner of the sheet. She takes the sheet up.
03:20  Back in her room; wet corner pressed in her handkerchief (still in her sleeve).
03:21  Line key down: L I S L E and the space bar six or seven times. Wolski counts it; Miss Pym hears a rattle.
03:22-03:25 Tears off Pike's tape (plain, no gum); strip under his right fingertips on the dry side; his tape in the
       stove (a curl reading AYAX falls into the ash pan); poker in the coals; stove door ajar.
03:26-03:27 Sends his answer word for word: "SENT 0327 E.M." Gate rings 9D, engaged. 03:33, 03:39 routine signals.
03:35  Wolski out of the registry; stove roaring. 03:36 Carrington's call ends; Betty out with slip 8.
03:37  Hobbs gets through: "Been here since two minutes past three." Betty in; poker gone, stove roaring.
03:38-03:42 Betty with the body, reading her report; ~03:41 Enid's chair scrapes; 03:42 scream.
03:43  Carrington reads and takes the strip. "He was alive at five past three, sir." "Sit down."
03:44  Carrington rings the gate. 03:52 Lisle back under escort; gate book locked in the safe.
04:00 MO. 04:15 Commander. ~04:20 written report, strip pinned, "some time after five past three". 05:30 detective.

THE TWO PROOFS (both are needed; neither is enough alone)

1. WHO MADE THE STRIP: it did not come out of his machine; it is teleprinter tape; the teleprinter room was hers.
   - The machine never prints the key pressed: worksheet (4), 24 columns, never the same letter above and below;
     Betty once open (upper row pressed, lower comes out); Wolski once open, as a law; Lisle once open, as seen.
   - The counter stands at 0212, the number heading the line Pike never began: no key was pressed after his last
     line, and a word takes ten keys (3, 4; Betty: the window goes up as he types; Wolski: forward only).
   - His own tape was torn off and burnt; the charred curl reads AYAX, the end of line 0200 (3, 4, 6; Betty).
   - The back of the strip is glossy (2; Carrington: "Shiny on the back"); Pike's tape is thin dull paper the same
     both sides (Betty, Wolski once open; none left in the room); the teleprinter prints what is typed, on tape
     pasted to the form (8; Enid: "Gummed tape").
   - Her room is locked at her tea and she carries the key (public; Carrington); she says she never left it after
     three and nobody came in (Enid); her machine was silent from 0309 to 0327 but for one short rattle (log in 8;
     Miss Pym in 11; Wolski once open: five keys and the bar at 03:21, no signal sent); she held an IMMEDIATE from
     03:06 and sent it at 03:27 (Betty; Enid; 8).

2. WHO CAME BACK TO THE DESK: his handwritten answer has his tea on it.
   - Alive at 03:15, poker on its hook (Pym in 11; Wolski heard the scuttle).
   - At 03:05 the cup stood half full at his left elbow and the desk was dry (Betty once open); it lies on its side
     by his left elbow: it went over when he fell (1).
   - The sheet's corner is stained brown, about three inches each edge (8), and the dried tea on the desk has a
     line in it with a square corner, about three inches each way; nothing else lay on that side (1).
   - The sheet was clean and dry in the runner's hand (Betty once open), was in Miss Marlowe's hands from 03:06,
     and went from her room at 03:27 (8). So it lay on his desk when he fell and was taken up afterwards, by the
     one person who had it, who says neither she nor it left her room.

WHY THAT NAME: Lisle was accused at 02:30 through a matchboard wall; Pike told nobody and would not give Carrington
the name (Lisle once open: the teleprinter stopped dead at "copy three"; Carrington once open; Betty: you can hear
him sharpen a pencil through that wall).
WHY: exhibits 7 and 8 (HMS Pelham lost; "a price I should pay again"); Betty once open (the canteen, Pelham, the
report "Miss Marlowe had asked"); Enid once open (Tom; the HOLD tray).

ORDER OF OPENING
Start: exhibits, first accounts (Lisle gives the corporal's remark; Wolski gives Pike in the duty room 02:40-02:44;
Betty gives 03:05 and 03:06). First layer: Carrington (switchboard sheet + Wolski's sighting or Hobbs's remark).
Second layer: Lisle (three copies + Carrington's account of the leak) and Betty (folder cover + Carrington's word
on Tuesday's warning): the desk at 03:05, the clean sheet, the machine as she has seen it, his tape, the canteen.
Both proofs and the motive close here. Third layer: Enid's secret (Betty's account of the canteen) and Wolski
(Lisle's word on the registry and the March indicator): the law of the machine and the count of keys.

ELIMINATION
Lisle: at the gate from 03:02 to 03:52; Pike alive at 03:05 and 03:15. Wolski: in the registry with Miss Pym
02:55-03:35, at his desk 03:36, seen 03:37. Betty: with Wren Tate 03:08-03:36; the poker was in the coals before she
came, and the stained sheet was never in her hands after 03:06. Carrington: on a connected call 03:02-03:36, the
operator speaking to him at 03:04, 03:15, 03:27; never had the name, never in the teleprinter room. Enid: alone
with the only machine that prints what is typed, the only person who had the sheet, the only one who heard the name.
A separate killer and forger is ruled out by sense: someone would have had to strike in the minute between her
leaving the sheet and coming back for it, unheard through that wall, and she would have had to forge rather than
cry out.
*/
