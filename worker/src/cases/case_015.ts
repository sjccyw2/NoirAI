import { Scenario } from '../types';

export const CASE_015: Scenario = {
  id: 'case_015',
  title: 'The Hour Twice',
  era: 'The airship Aurora, over the South Atlantic, 1936',
  difficulty: 'Medium',
  introText: `The airship Aurora, Frankfurt to Recife and Rio, 1936, the third night out.

Viktor Brandt, a Zurich financier, did not come down to the bar for the Captain's toast on crossing the Line at half past one. All five you will question were there: his wife, his metallurgist, a retired air officer, a correspondent, the bar steward. At twenty past two the night steward found Brandt dead in his cabin, No. 11, stabbed with a paper knife from the writing room.

You and your partner are passengers. Settle it before Recife.`,
  commonKnowledge:
    "Viktor Brandt was found dead in his cabin, No. 11, by the night steward at twenty past two this morning, stabbed with one of the paper knives from the writing room; the Captain has said nothing more. Flying west, the ship's clocks are put back one hour every night at two, which becomes one. All five were in the bar for the Captain's toast at half past one, after the clocks had been put back, and the party broke up at a quarter past two.",
  summary:
    "1936. The airship Aurora, third night out over the Atlantic: a Zurich financier is found stabbed in his cabin after the Captain's toast for crossing the Line.",
  tags: ['#Airship', '#CrossingTheLine', '#ImpossibleCrime'],
  crimeScene: {
    victimName: 'Viktor Brandt',
    causeOfDeath: 'Stabbed with one of the paper knives from the writing room',
    location: 'His cabin, No. 11, on the upper deck of the airship Aurora',
    timeOfDeath: 'Not stated. He was found dead at 2:20 AM.',
    clues: [
      "The body by the desk, a crested paper knife under the left shoulder blade. Nothing in the cabin overturned or broken but his watch.",
      'His wristwatch: glass splinters on the desk edge and under the body; hands jammed at 1:40.',
      'Wedged in the door at the latch, a radiogram he never opened, stamped 02:55 Greenwich: "YOUR INQUIRY STOP FRANK HALLORAN PITTSBURGH DIED 1929 LEFT ONE DAUGHTER STOP PRESENT NAME AND WHEREABOUTS NOT KNOWN STOP PINKERTON NEW YORK"',
      'On his desk, an unfinished letter beside his pen: "Dear Keller, My wife has this night told me that she means to leave me. You will therefore strike"',
      'Under the bunk, his sample case, unforced; his key on his ring. Typed in the lid: "6 ingots. Folder A: drawings, 14 sheets." Six ingots; no folder.',
      'His passenger list, from his pocket: a pencil mark by Sir H. Calloway, London.',
      'The purser\'s notice: "Tonight at 2:00 AM ship\'s clocks will be put back one hour. The bar will remain open for the Captain\'s toast on crossing the Line at 1:30."',
      'The bar register, as written:\n11:50 Señor Ortega\'s party of four in, cards.\n12:05 round, Sr. Ortega.\n12:30 Sir H. Calloway in. 12:32 whisky.\n12:50 round, Sr. Ortega.\n1:15 whisky, Sir H.\n1:20 round, Sr. Ortega.\n1:45 round, Sr. Ortega.\n1:50 whisky, Sir H.\n(a ruled line across the page)\n1:08 Miss Hale in. Brandy. 1:09 brandy.\n1:10 Mrs. Brandt in.\n1:12 to 1:24 fourteen others in, by name.\n1:25 Dr. Roth in.\n1:27 Captain in. 1:30 toast.\n1:35 whisky, Sir H.\n1:40 round for the room, Miss Hale.\n1:50 Captain out.\n2:15 all out.\nTicks in the margin by some drinks.',
      "The night steward's sheet, as written:\n12:55 No. 11, mineral water.\n1:00 round. No. 11, raised voices.\n1:30 round. Mrs. B. at piano. Writing room dark. No. 11 light, cough.\n1:33 bell, No. 12.\n1:35 No. 12, headache powder. No. 11 has company, talking. Talking stopped; a heavy fall, a crack. Piano still going, same piece. Knocked No. 11, no answer.\n2:00 round. Clocks.\n1:05 radiogram No. 11. No answer. Left in door.\n1:30 round. No. 11 light.\n2:00 round. No. 11 light.\n2:20 No. 11 light still on, radiogram still in door. Entered. Found.",
      "Dr. Lang, 2:30: 'Dead half an hour to about two hours. One wound, from behind; it would have dropped him where he stood.'",
      "Writing room: a rack for six paper knives, five in it. Miss Hale's typewriter on the desk, covered.",
      'Herr Vogt\'s note: "His watch broke in his fall at 1:40. At 1:40, by the register and the Captain, all five were in the bar. Señor Ortega\'s party say Sir Hugh never left his chair all night, nor Lindner his counter."',
    ],
    backgroundStory:
      "The airship Aurora, Frankfurt to Recife and Rio de Janeiro, 1936, the morning after the third night out, just south of the Line; about thirty passengers. Flying west, the ship's clocks are put back one hour every night at 2:00 AM, which becomes 1:00; the purser's notice is on every dinner table, stewards change the public clocks, and passengers change their own watches when they think of it. The navigators and the radio room keep Greenwich time and never change it. The bar and smoking room are on the lower deck behind an air-lock door that only the bar steward may work; it passes one person or party at a time, a minute or two apart, there is one way in and out, past his counter, and a washroom opens off the bar inside the air-lock. If he leaves his counter nobody can pass the door, and those inside are shut in. He keeps a register of everyone who passes the door and of every drink. Matches and lighters were taken from the passengers at Frankfurt and the bags searched; the ship is lifted by hydrogen, and the only light for a pipe is the electric lighter chained in the smoking room. The night steward, Huber, has a pantry at the head of the stairs on the upper deck; he walks the deck every half hour and answers bells, and a message nobody answers he wedges in the door jamb at the latch. On the second night Mr. Brandt complained to Herr Vogt that Huber disturbed him by knocking, and Herr Vogt told Huber to leave No. 11 alone unless rung for. Huber, who found him, ashamed that he had not gone in sooner, reported only the finding and has gone off watch; his sheet is with the night's papers, and Herr Vogt wrote his summary at dawn from the watch, the bar register and the Captain's word without going through it. On the upper deck the cabins are windowless, one door each, with walls of fabric over foam, and sound carries: Mr. Brandt had No. 11, Dr. Roth No. 12 next to it, Mrs. Brandt No. 14 opposite, Miss Hale No. 9, Sir Hugh No. 6. The lounge, with its piano, is at the end of the corridor; nothing aboard plays music by itself and there is no gramophone. The writing room opens off the lounge through an arch and has its own door to the corridor; on its desk are a rack of paper knives with the ship's crest and Miss Hale's typewriter, which she has used there every evening. At meals Mr. and Mrs. Brandt, Dr. Roth and Miss Hale shared a table of four; Sir Hugh sat alone at the next. Last night Mr. Brandt held forth in the lounge from eleven until a quarter past twelve. The Captain asked the passengers to the bar for a toast on crossing the Line at half past one, after the clocks had been put back. By about twenty-five past one Sir Hugh, Miss Hale, Mrs. Brandt and Dr. Roth were all there, with Señor Ortega and his three Argentine friends at their cards and about fourteen other passengers, and Kurt Lindner behind his counter. The Captain came in a little before half past and gave the toast; afterwards Miss Hale bought a round for the room; the Captain left soon after, and the party broke up at a quarter past two. Mr. Brandt did not come down. At twenty past two the night steward, seeing his light still on, went into No. 11, found him and fetched Herr Vogt, the chief steward; those in the corridor were sent to their cabins, and Herr Vogt told Mrs. Brandt there and then. At breakfast the Captain told the passengers only that Mr. Brandt had been found dead by the night steward at twenty past two, stabbed with one of the paper knives from the writing room, and asked the detective to look into it before Recife. Others aboard, not suspects: the Captain; Herr Vogt; Huber; Dr. Lang, the ship's doctor; Señor Ortega and his friends.",
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case15/Crimescene.png',
  killerId: 's_004',
  // The cold open, read by the narrator. Public facts only; it says nothing that
  // points towards or away from anyone, and nothing about the time of death.
  opening: [
    {
      image: 'open/01-airship.png',
      caption: '1936. The airship Aurora.',
      say: 'Nineteen thirty-six. The airship Aurora, Frankfurt to Rio, three nights out over the Atlantic. Not a match aboard: she is lifted by hydrogen.',
    },
    {
      image: 'open/02-lounge.png',
      caption: 'Viktor Brandt, financier of Zurich.',
      say: 'Viktor Brandt, a financier of Zurich, going to Rio on business. Rich, sharp-tongued, and not liked. After dinner he held forth in the lounge until a quarter past twelve.',
    },
    {
      image: 'lineup',
      caption: 'Five to be questioned.',
      say: 'Five will answer for last night. His wife. The metallurgist who travelled on his business. A retired air officer. A newspaper correspondent. And the bar steward.',
    },
    {
      image: 'open/04-bar.png',
      caption: 'A toast on crossing the Line.',
      say: 'The Captain asked everyone down to the bar for a toast on crossing the Line at half past one. All five were there. Mr. Brandt did not come down.',
    },
    {
      image: 'open/05-door.png',
      caption: '2:20 AM. Cabin No. 11.',
      say: 'At twenty past two the night steward saw his light still burning, opened his door, and found him dead. Stabbed with a paper knife from the writing room.',
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'The Captain wants it settled before Recife. Over to you, detective.',
    },
  ],
  // One place to walk: Mr. Brandt's cabin. Each hotspot is one exhibit; its line
  // carries that exhibit's facts and nothing more. Yaw and pitch are measured on
  // the finished panorama. Exhibits 7, 10 and 11 have no hotspot.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: 0, pitch: -15 },
    greeting: "Mr. Brandt's cabin, boss. Herr Vogt left the night's papers on the bunk. Look around, or ask me.",
    hotspots: [
      {
        clue: 0,
        yaw: -7,
        pitch: -33,
        label: 'Beside the desk',
        line: "Mr. Brandt, boss. A crested paper knife under the left shoulder blade. Nothing here overturned or broken but his watch.",
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: -38,
        pitch: -44,
        label: 'Broken wristwatch',
        line: "His watch, boss. Glass splinters on the desk edge and under him. The hands are jammed at 1:40.",
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: -105,
        pitch: 1,
        label: 'Radiogram in the door',
        line: "A radiogram at the latch, boss, unopened. Stamped 02:55 Greenwich. Frank Halloran, Pittsburgh, died 1929, left one daughter. Pinkerton, New York.",
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: -80,
        pitch: -16,
        label: 'Unfinished letter',
        line: "Unfinished, boss: \"Dear Keller, My wife has this night told me that she means to leave me. You will therefore strike\"",
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: 47,
        pitch: -51,
        label: 'Sample case',
        line: "His sample case, boss, not forced; his key on his ring. The lid lists Folder A, drawings. No folder.",
        photo: 'scene/clue-5.png',
      },
      {
        clue: 5,
        yaw: 2,
        pitch: 4,
        label: 'Passenger list',
        line: "The passenger list from his pocket, boss. One pencil mark, by Sir H. Calloway, London.",
        photo: 'scene/clue-6.png',
      },
      {
        clue: 7,
        yaw: 101,
        pitch: -27,
        label: 'Bar register',
        line: "The bar register, boss: the air-lock door and every drink, with a line ruled partway down. It's in the case file.",
        photo: 'scene/clue-8.png',
        unread: true,
      },
      {
        clue: 8,
        yaw: 67,
        pitch: -15,
        label: "Night steward's sheet",
        line: "The night steward's sheet, boss: his rounds and bells, in the order written. It's in the case file.",
        photo: 'scene/clue-9.png',
        unread: true,
      },
      {
        clue: 11,
        yaw: 46,
        pitch: -8,
        label: "Herr Vogt's summary",
        line: "Herr Vogt's note for you, boss, about the watch and the five. It's in the case file.",
        photo: 'scene/clue-12.png',
        unread: true,
      },
    ],
    extras: [
      { name: 'The desk, the stool and the lamp', detail: "A birch desk fixed to the wall, a wall lamp over it, still lit, a stool, and a carafe of water and a glass on a tray. Apart from the letter, the pen and the splinters of watch glass at the desk's edge, nothing on it that helps." },
      { name: 'The bunk', detail: 'The lower bunk is made up under a grey blanket; the upper is folded away against the wall. Herr Vogt has laid three papers on the blanket for you, and the sample case has been drawn out from under it and lies open on the carpet by its foot, six ingots in green baize in its bottom tray. Nothing else there that helps.' },
      { name: 'The floor', detail: 'Dark blue carpet. Apart from Mr. Brandt and the watch glass under him, nothing on it that helps. Little blood: the knife was left in.' },
      { name: 'The washstand and the mirror', detail: 'A folding washstand, shut, with a round mirror over it. The passenger list from his pocket is lying on it. Nothing else that helps.' },
      { name: 'The wardrobe', detail: 'A niche behind a dark blue curtain. His clothes and his luggage. Nothing in it that helps.' },
      { name: 'The door', detail: 'The only way in or out, onto the corridor, with its latch. Coat hooks, a light switch and a bell push beside it. The radiogram was wedged in the jamb at the latch: the night steward leaves a message nobody answers that way. Nothing else about it that helps.' },
      { name: 'The walls and the ceiling', detail: "Fabric over foam, and sound carries through them. No window: no cabin on this deck has one. Dr. Roth's No. 12 is through the wall. The ceiling light is on." },
      { name: 'The corridor outside', detail: "The upper-deck corridor. Dr. Roth's No. 12 is next door, Mrs. Brandt's No. 14 opposite, Miss Hale's No. 9 and Sir Hugh's No. 6 along the same corridor, the lounge at the end, and the night steward's pantry at the head of the stairs." },
      { name: 'The writing room', detail: 'Off the lounge, not in this cabin, boss. What was found there is in the case file.' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_015-r4kz8.mp3', cues: [0,11.89,19.21,30.3,40.17] },
    panels: [
      {
        image: 'finale/r4kz8-1.png',
        caption: 'Pittsburgh, 1929. A daughter.',
        say: 'She was born Dorothy Halloran; Viktor Brandt ruined her father in 1929. On the first night aboard, Brandt knew her eyes. On the third, he said a telegram was coming.',
      },
      {
        image: 'finale/r4kz8-2.png',
        caption: 'The night before. Two o\'clock.',
        say: 'The night before, she watched the barman turn the clock back. So we get that hour twice? Every night, Miss, going west.',
      },
      {
        image: 'finale/r4kz8-3.png',
        caption: '1:40. The first time.',
        say: 'Last night, before the clocks went back, she took a paper knife from the dark writing room. In his cabin he turned his back on her. His watch broke in his fall at twenty to two.',
      },
      {
        image: 'finale/r4kz8-4.png',
        caption: '1:40. The second time.',
        say: 'The clocks went back. At twenty to two again, with the Captain looking on in the bar, she asked the time aloud and bought a round. Her watch said twenty to three.',
      },
      {
        image: 'finale/r4kz8-5.png',
        caption: 'Only one was alone.',
        say: 'At the first twenty to two, the steward was with Dr. Roth, Mrs. Brandt at the piano, Sir Hugh and the barman behind the air-lock. Only Dorothy Hale was alone.',
      },
    ],
  },
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "On the third night out, the night the airship's clocks went back from two to one, Dorothy Hale, born Dorothy Halloran, killed the financier who had ruined her father. Brandt had known her face at dinner on the first night and had told her on the third that a telegram about her was coming. In the hour from one to two before the clocks went back she took a paper knife from the dark writing room, talked her way into No. 11 at 1:34 by the old time and stabbed him at 1:40 when he turned his back on her; his watch broke on the desk edge as he fell. In the same hour come round again she sat in the bar, and at twenty to two by the bar clock she asked the steward the time and bought the room a round with the Captain looking on, so that whoever read the dead man's watch would find her in company. Four others, each hiding something of their own, were caught up in it: the wife who had quarrelled with him not long before, the metallurgist who had robbed him that evening, the airman who had come aboard to kill him, and the barman he had caught stealing.",
    victim: {
      who: "Viktor Brandt, a Zurich financier going to Rio to sell the licence for Dr. Roth's light alloy, which he owned by Roth's contract. In 1929 he took his Pittsburgh partner Frank Halloran's company by a clause in their partnership deed, and Halloran shot himself; in 1930 his firm's gas valves were in the British airship in which Sir Hugh's son died. Rich, sharp-tongued and not liked.",
      perspective: "He looked on the people round him as things he owned or had found out. He knew Miss Hale by her eyes and wired New York to be sure; he kept Sir Hugh's letter as a curiosity, his 'fan letter'; he enjoyed catching the bar steward and telling his wife about it. The law had always been on his side, and nothing in the file shows him thinking that any of them could hurt him.",
      emotions: "Amusement, mostly, and relish. He laughed when his wife shouted at him and looked at her 'as if she were a fly'; he found Miss Hale funny; he let her into his cabin amused and talked to her, by Dr. Roth's ear, very pleased with himself, the way he talked when he had the upper hand.",
      motivations: "The sale at Rio, and the pleasure of other people's helplessness: telling Miss Hale he knew who she was, cutting his wife off the minute she said she would leave, promising the bar steward and Dr. Roth what was coming to them.",
      fears: "The file shows none. The only things he guarded against were being disturbed by a knocking steward and, for his business, a pencil mark against a name on his passenger list. He turned his back on the one person aboard with the best reason to kill him.",
      lastHours: "From 11:00 PM to 12:15 AM he holds forth in the lounge. About 12:15 AM he is back in No. 11, moving about and coughing. At 12:55 AM the night steward brings him mineral water. From 12:58 to 1:05 AM, before the clocks went back, his wife tells him she is leaving him; he says he is writing to Keller that minute, shows her the page and laughs at her. At 1:30 AM, still before the change, the steward on his round notes his light and a cough. At 1:34 AM Miss Hale knocks, 'Five minutes, Mr. Brandt, or I print it', and he lets her in. He tells her he knows who she is and has wired New York, turns his back, sits down and takes up his pen. At 1:40 AM by the old time she stabs him; he falls against the desk and his watch breaks. At 1:55 AM, before the clocks went back (02:55 Greenwich), the radiogram that would have named her father is received; at 1:05 AM after the change it is wedged unopened in his door. At 2:20 AM the night steward finds him.",
      holds: [
        { over: "s_001", what: "She had no money of her own. When she told him she would leave him at Rio he began a letter to Keller, his Zurich lawyer, to cut her off, and she would have been left in a foreign country with nothing." },
        { over: "s_002", what: "By Roth's contract he owned the alloy that is eleven years of Roth's life, and was taking it to Rio to sell, leaving Roth his salary and his fare home: 'you, Doctor, will get what your contract gives you.'" },
        { over: "s_003", what: "His firm made the gas valves of the airship in which Sir Hugh's son Peter died in 1930. He never answered the father's letter, 'You killed my boy', kept it as a curiosity and showed it to his wife, laughing. He had put a pencil mark by Sir Hugh's name on his passenger list." },
        { over: "s_004", what: "He had ruined her father in 1929 and driven him to his death. On this voyage he recognised her, wired New York, and told her at dinner a telegram about her was coming: within a day he would have her real name, and she would be watched and very likely put off at Recife." },
        { over: "s_005", what: "On the second night he watched the bar steward pocket Señor Ortega's money and told him, smiling, 'I shall speak to your company at Rio': the end of his post and his trade." },
      ],
    },
    evidence: [
      { meaning: "One blow from behind, the knife left in, and nothing in the cabin disturbed but the watch: there was no struggle, and he had turned his back on someone he did not fear. It is also the reason the watch cannot have been set by hand afterwards: the only thing broken broke in the fall.", points: ["s_004"] },
      { meaning: "The watch is true. Its glass lies on the desk edge where it struck and under the body where it fell, and the hands are jammed. It stopped at the first 1:40, before the clocks went back; Brandt died before the change and never had the chance to put it back. Read as the second 1:40, it puts every suspect in the bar, which is what the killer counted on.", points: ["s_004"] },
      { meaning: "The motive, arriving too late. It was received at 1:55 AM before the clocks went back, after he was dead, and wedged in his door at 1:05 AM after the change; he never read it. It names Frank Halloran's daughter but not her present name, so it reaches Miss Hale only when Brandt's dinner lines, or Dr. Roth's account, are put beside it. It also shows that nobody answered the door after the clocks went back.", points: ["s_004"] },
      { meaning: "Mrs. Brandt's motive and the thing she hides: her visit from 12:58 to 1:05 AM, before the clocks went back, when she told him she was leaving and he began cutting her off. A false trail for the murder: he was alive at his desk when she left, and the page runs a few words past the one sentence he showed her. Put to her, it breaks her.", points: ["s_001"] },
      { meaning: "Dr. Roth's theft. He built the case and kept a key; at 11:30 PM, while Brandt held forth in the lounge, he opened it, took the folder of drawings and locked it again. The missing folder and the unforced lock are what break him. It explains his fear and nothing about the death.", points: ["s_002"] },
      { meaning: "Brandt had marked Sir Hugh's name, so he knew who the man at the next table was. It breaks Sir Hugh's 'I knew of him, no more', and opens the motive and the revolver he never fired. A false trail for the murder: he never left the smoking room.", points: ["s_003"] },
      { meaning: "The key to the trick in a passenger's own hands: at two the clocks went back to one, and the toast was set for half past one after the change. Every time between one and two that night happened twice.", points: [] },
      { meaning: "Read in the order written, the book has two twenty-to-twos. Above the ruled line, from 12:30 until the clock was turned, nobody came through the door but Sir Hugh, with the Argentines already at cards and Lindner at his counter. Below it, Miss Hale is the first through the door at 1:08 after the change, and her round at 1:40 after the change is the second twenty to two. The ticks in the margin are Lindner's thefts, which he hides and which have nothing to do with the death.", points: ["s_003", "s_005", "s_004"] },
      { meaning: "The exhibit that settles it, which Herr Vogt never read. Before 'Clocks' it records the raised voices of Mrs. Brandt's quarrel at one, Mrs. Brandt at the piano and the writing room dark at half past, the steward in No. 12 with Dr. Roth while No. 11 had company, the talking stopping, a heavy fall and a crack with the piano still playing the same piece, and his unanswered knock. After 'Clocks' it begins again at 1:05 with the radiogram. It fixes the fall in the first hour and clears Dr. Roth and Mrs. Brandt.", points: ["s_002", "s_001", "s_004"] },
      { meaning: "One wound from behind that dropped him where he stood: the heavy fall the steward and Dr. Roth heard was the death itself. The doctor's span of time fits either twenty to two and decides nothing on its own.", points: [] },
      { meaning: "Where the knife came from: the room where Miss Hale types every evening and knows the desk by feel. Her typewriter sat covered last night. Mrs. Brandt, at the piano through the arch, heard its corridor door click at about a quarter past one before the clocks went back, with no light put on.", points: ["s_004", "s_001"] },
      { meaning: "The impossibility the killer built, written down by a man who read one twenty to two and not the other. What it says of Sir Hugh and Lindner is true for both hours, and clears them; what it says of the other three is true only of the second.", points: ["s_003", "s_005"] },
    ],
    solution: {
      how: "She used the hour the westward clocks gave back. Before the change, while Mrs. Brandt's piano covered the corridor, she waited in the dark writing room with a paper knife, let the night steward's half-past round go by, and at 1:34 AM got herself let into No. 11. When Brandt turned his back to go on with his letter she struck him under the left shoulder blade; he fell against the desk, and his watch broke at 1:40 AM by the old time. She left the knife in, went back to No. 9 at 1:45 AM and left her own watch unchanged. After the clocks went back she was first into the bar at 1:08 AM, and at the second twenty to two she asked Lindner the time aloud and stood the room a round in the Captain's presence, to tie herself to the minute on the watch.",
      why: "Brandt had taken her father's company in 1929 and her father had shot himself; she had spent six years unable to print what he was. Aboard, he recognised her and told her a telegram about her was on its way. Once her name came out she would be watched and put off at Recife; it was the last night she could reach him, and since her motive could not be hidden for long, she needed an alibi that would hold.",
      proof: [
        "Herr Vogt's note (exhibit 12) sets the watch at 1:40 and all five in the bar at 1:40. As it stands, nobody can have done it.",
        "Dr. Roth says he was in No. 12 with the night steward at twenty to two and heard the fall next door; the register (exhibit 8) has him coming into the bar at 1:25 after the clocks went back. Pressed, he says both are true: he had not put his travelling clock back.",
        "The purser's notice (exhibit 7), the ruled line in the register (exhibit 8), and the night steward's sheet, where '2:00 round. Clocks.' is followed by 1:05 (exhibit 9), show that the clocks went back at two and both books began the hour again. There were two twenty-to-twos.",
        "Which is on the watch? Before 'Clocks', the sheet has company in No. 11, the talking stopping, a heavy fall and a crack, and no answer to the steward's knock (exhibit 9). Nothing in the cabin is overturned or broken but the watch (exhibit 1); its glass lies on the desk edge and under the body, and the hands are jammed (exhibit 2); the one wound would have dropped him where he stood (exhibit 10). The fall was the death and the watch broke in it: the first twenty to two, before the clocks went back. Dr. Roth heard the same by his unchanged clock.",
        "At that first twenty to two, Sir Hugh and Lindner were behind the air-lock (the register above the line, and Señor Ortega's party in exhibit 12); Dr. Roth was in No. 12 with the night steward (exhibit 9); Mrs. Brandt was at the piano, seen there on the half-past round and playing the same piece at the fall (exhibit 9, and Dr. Roth), and nothing aboard plays by itself. Miss Hale, by her own account once the first hour is put to her, was alone in her cabin, and she was the first through the bar door after the line (exhibit 8).",
        "The knife came from the writing room (exhibit 11), where she types every evening. Mrs. Brandt, once she talks, says its corridor door clicked at about a quarter past one before the clocks went back, and nobody put on a light.",
        "She knew the hour came twice: on the second night she asked the bar steward 'So we get that hour twice?' with Sir Hugh in his chair, as both say once their own secrets are out. At the second twenty to two she asked the time aloud with a watch on her own wrist that said twenty to three (Sir Hugh read it; Lindner saw it), and bought the round in front of the Captain.",
        "Why: the radiogram (exhibit 3) names Frank Halloran's daughter; Mrs. Brandt, Dr. Roth and Sir Hugh give Brandt's dinner lines, her father's eyes and the telegram he expected about her; Dr. Roth, once pressed, repeats that Brandt told him she was Halloran's daughter; and she then admits who she is, though never the killing.",
        "The others are cleared. Sir Hugh sat in the smoking room from 12:30 behind a door he cannot work (the register, the Argentines, Lindner). Lindner cannot leave his counter without shutting the passengers in (the Argentines, Sir Hugh). Dr. Roth was with the night steward while the visitor talked and when Brandt fell (exhibit 9), and a later killing with the hands set is shut out by the fourth step. Mrs. Brandt was at the piano through the fall, and a killing on her way for her wrap after the clocks went back is shut out the same way.",
      ],
    },
    continuity: [],
  },
  partnerQuestion: {
    when: 'a suspect has actually told the detective that their own clock or watch was not put back that night, or that the hour between one and two came round twice; that the ship puts its clocks back, said by itself, does not count, and nor does anything in the exhibits',
    ask: 'Which twenty to two is on his watch?',
  },
  globalTimeline: [
    {
      time: '1929 to 1931',
      description:
        "In 1929 Viktor Brandt stripped Frank Halloran of Pittsburgh of their joint company by a clause in the partnership deed his partner had signed without reading twice. Halloran shot himself in a hotel room; his wife died two years later. Their daughter Dorothy took her mother's name, Hale, became a reporter, and spent six years being told by editors, \"Bring me a document.\"",
      witnesses: ['s_004'],
    },
    {
      time: '1930',
      description:
        "Flight Lieutenant Peter Calloway, Sir Hugh's son, dies in the loss of a British airship. Brandt's firm made her gas valves; the inquiry blames the weather. Sir Hugh writes Brandt one letter, \"You killed my boy.\" Brandt never answers it.",
      witnesses: ['s_003'],
    },
    {
      time: 'Before the voyage',
      description:
        "In Zurich Brandt keeps a letter received in 1930, signed \"Hugh Calloway\", which says: \"You killed my boy.\" He keeps it as a curiosity, calls it his fan letter, and once shows it to Greta, laughing. Greta has been his second wife five years, has no money of her own, and wants to leave him with something to live on.",
      witnesses: ['s_001'],
    },
    {
      time: 'Before the voyage',
      description:
        "Dr. Roth has spent eleven years on a light alloy; by his contract it belongs to Brandt, who is taking it to Rio to sell the licence and has brought Roth along to demonstrate it, for his salary and his fare home. Roth built the sample case for the ingots and drawings, typed the inventory pasted in its lid, and kept a key to it when he built it.",
      witnesses: ['s_002'],
    },
    {
      time: 'Before the voyage',
      description: "Brandt has told his wife many times that he owns Dr. Roth's alloy on paper and means to sell it in Rio. Greta can see in Roth's face that he hates him for it.",
      witnesses: ['s_001'],
    },
    {
      time: 'Before the voyage',
      description:
        "Dr. Roth knows, as public record, that Brandt's firm made the gas valves for the British airship lost in 1930, in which a young officer named Calloway died; the inquiry blamed the weather. He does not know whether Sir Hugh is that officer's father.",
      witnesses: ['s_002'],
    },
    {
      time: 'Before the voyage',
      description:
        "Sir Hugh reads a notice of the Rio venture with Brandt's name in it and books the passage to kill him. His service revolver is in his bag, wrapped in his pyjamas. At Frankfurt the searchers look for matches and do not unroll the pyjamas.",
      witnesses: ['s_003'],
    },
    {
      time: 'Before the voyage',
      description:
        "Dorothy books passage on the Aurora because Brandt is on it, and arranges with Herr Vogt, the chief steward, to be put at Brandt's table, saying she wants to interview him.",
      witnesses: ['s_004'],
    },
    {
      time: 'Before the voyage and every night',
      description:
        "Kurt Lindner, bar steward, nine years behind counters and three with the company, sells some of the ship's stock across his counter for his own pocket and puts a tick in the register's margin for each, his own count of what he must make good before the stock is counted at Rio. He has two cases of champagne in the bar store to sell at Rio. He owns no watch and lives by the bar clock. Every night at two he turns the bar clock back to one and rules a line across the register.",
      witnesses: ['s_005'],
    },
    {
      time: 'At Frankfurt',
      description: 'Matches and lighters are taken from every passenger and the bags are searched for them. The ship is lifted by hydrogen.',
      witnesses: ['all'],
    },
    {
      time: 'Every night aboard',
      description:
        "Flying west, the ship's clocks are put back one hour at 2:00 AM, which becomes 1:00. The purser's notice is on every dinner table. Stewards change the public clocks; passengers change their own watches when they think of it.",
      witnesses: ['all'],
    },
    {
      time: 'Every night aboard',
      description:
        "Dr. Roth sets his travelling clock, twenty years old in a leather case, by the ship's clocks each night; on the first two nights he puts it back with them.",
      witnesses: ['s_002'],
    },
    {
      time: 'Every night aboard',
      description:
        "Sir Hugh cannot sleep, and sits in the smoking room in the chair nearest the counter. At two he watches the steward turn the bar clock back and rule his line, and puts his own watch back with it. He knows ship's time is a courtesy to passengers and the navigators keep Greenwich: before the third night's change the ship is one hour behind Greenwich, after it two. He has not spoken one word to Brandt aboard.",
      witnesses: ['s_003'],
    },
    {
      time: 'First day, boarding',
      description: 'Greta sees the name Sir Hugh Calloway on the passenger list and knows it at once from the letter. She says nothing to anyone. Sir Hugh never speaks to Brandt and sits alone at the next table.',
      witnesses: ['s_001'],
    },
    {
      time: 'First day, boarding',
      description: 'Dr. Roth sees the name Sir Hugh Calloway on the passenger list and knows the name at once.',
      witnesses: ['s_002'],
    },
    {
      time: 'First day',
      description: "Sir Hugh comes to the bar counter and asks Lindner which cabin is Mr. Brandt's. Lindner tells him No. 11. Sir Hugh thanks him and says nothing more about it. Lindner thinks nothing of it then.",
      witnesses: ['s_003', 's_005'],
    },
    {
      time: 'First night, dinner',
      description:
        "At the table of four (Brandt, Mrs. Brandt, Dr. Roth, Miss Hale) Brandt looks at Miss Hale, drops his fork and says: \"You have your father's eyes.\" Miss Hale goes still and does not answer. Mrs. Brandt looks at her plate. From then on Brandt refuses Miss Hale any interview and seems to find her funny.",
      witnesses: ['s_001', 's_002', 's_004'],
    },
    {
      time: 'First night, after dinner',
      description: 'In the corridor Greta asks her husband what he meant about Miss Hale\'s father. He will not explain. He laughs.',
      witnesses: ['s_001'],
    },
    {
      time: 'First night, over brandy',
      description:
        "Alone with Dr. Roth, Brandt says: \"That girl is Frank Halloran's daughter or I'm a Dutchman. I have wired New York. And you, Doctor, will get what your contract gives you.\" He has told Roth the Halloran story his way: a Pittsburgh partner who in 1929 \"had not the stomach for a bad year\" and shot himself.",
      witnesses: ['s_002'],
    },
    {
      time: 'First night, smoking room',
      description: "Sir Hugh buys a bottle of hock from Lindner for cash across the counter. Sir Hugh sees that the money does not go in the book. He asks no questions.",
      witnesses: ['s_003', 's_005'],
    },
    {
      time: 'First night, smoking room',
      description: 'Lindner does not enter the hock and puts a tick in the margin for it.',
      witnesses: ['s_005'],
    },
    {
      time: 'First night, in his cabin',
      description:
        'Sir Hugh faces what he has always known: nobody fires a revolver inside a ship lifted by hydrogen with sixty souls in her. He decides to do it on the landing field at Rio.',
      witnesses: ['s_003'],
    },
    {
      time: 'Second night, in the bar',
      description:
        "Señor Ortega pays Lindner for a round and Lindner puts the money in his pocket without ringing it. Brandt, at the counter, sees it, smiles and says: \"I shall speak to your company at Rio.\" Miss Hale, two stools along, sees it too. She never tells anyone, not even Lindner.",
      witnesses: ['s_004', 's_005'],
    },
    {
      time: 'Second night',
      description: 'Lindner is afraid, and grateful to Miss Hale for keeping quiet, and does not understand why she does.',
      witnesses: ['s_005'],
    },
    {
      time: 'Second night',
      description:
        "Brandt tells Greta in private, with relish, that he has caught the bar steward stealing and will \"speak to the company at Rio\". He does not say what was taken.",
      witnesses: ['s_001'],
    },
    {
      time: 'Second night',
      description:
        "Brandt complains to Herr Vogt that Huber, the night steward, disturbed him by knocking twice, and swears at Huber. Herr Vogt tells Huber to leave No. 11 alone unless rung for.",
      witnesses: [],
    },
    {
      time: 'Second night, 2:00 by the bar clock',
      description:
        "Miss Hale, sitting at the bar, watches Lindner turn the bar clock back to one and rule a line across his register. She asks: \"So we get that hour twice?\" He says: \"Every night, Miss, going west.\" Sir Hugh is in his chair nearest the counter, within hearing.",
      witnesses: ['s_003', 's_004', 's_005'],
    },
    {
      time: 'Second night',
      description: 'That exchange is where Dorothy\'s plan begins.',
      witnesses: ['s_004'],
    },
    {
      time: 'Third night, dinner',
      description:
        "Brandt says across the table: \"Miss Hale, I am expecting a telegram about you. We must have a talk when it comes.\" Miss Hale says nothing. Mrs. Brandt and Dr. Roth are at the table; Sir Hugh, at the next table, hears it.",
      witnesses: ['s_001', 's_002', 's_003', 's_004'],
    },
    {
      time: 'Third night, after dinner',
      description:
        "Dorothy understands that Brandt will have her name within a day and the Captain an hour after, and that she will be watched and put off at Recife. Her motive cannot stay hidden, so only an alibi will serve. Her plan: a quiet killing nobody hears, between one and two before the clocks go back; his watch stopped at that minute; herself in the bar at the same minute of the hour after the change, with the Captain there. The register already shows whoever is in the bar, but it is the book of a thief Brandt was about to report, so she wants a minute the Captain himself will remember, marked for him. She knows it is a gamble.",
      witnesses: ['s_004'],
    },
    {
      time: '11:00 PM to 12:15 AM',
      description: 'After dinner Mr. Brandt holds forth in the lounge to most of the company.',
      witnesses: ['all'],
    },
    {
      time: '11:00 PM to 12:15 AM',
      description: 'Greta sits in the lounge with her drink and lets him talk. Dr. Roth is there. Sir Hugh sits in a far corner.',
      witnesses: ['s_001', 's_002', 's_003'],
    },
    {
      time: '11:30 PM',
      description:
        "While Brandt holds forth, Dr. Roth leaves the lounge, goes along the corridor to No. 11, pulls the sample case from under the bunk and opens it with the key he kept. He takes the folder of drawings, forces nothing, locks the case again and pushes it back. In No. 12 he puts the folder in his own portfolio among his working papers. He is back in the lounge within ten minutes, shaking, holding his glass in both hands.",
      witnesses: ['s_002'],
    },
    {
      time: '11:30 PM',
      description: 'Greta sees Dr. Roth get up and leave the lounge. He comes back about ten minutes later, white, and sits down without a word.',
      witnesses: ['s_001'],
    },
    {
      time: '11:50 PM to 12:05 AM, by the bar clock',
      description: "Señor Ortega and his three friends come through the air-lock and sit down to cards; they stay to the end. At 12:05 a round for their table.",
      witnesses: ['s_005'],
    },
    {
      time: '12:00 AM',
      description: 'Dr. Roth leaves the lounge for his cabin, No. 12. Brandt is still talking.',
      witnesses: ['s_001', 's_002'],
    },
    {
      time: '12:15 AM',
      description: "The lounge breaks up. Sir Hugh goes to his cabin, No. 6; at half past he goes down, meeting nobody.",
      witnesses: ['s_003'],
    },
    {
      time: '12:15 AM',
      description: "Greta goes to her cabin, No. 14, sits on the bunk and makes up her mind to tell her husband she is leaving him. She does not see where he goes.",
      witnesses: ['s_001'],
    },
    {
      time: "About 12:15 AM, by Dr. Roth's travelling clock",
      description: 'Through the wall Dr. Roth hears Brandt come back to No. 11 and move about, coughing, alone as far as he can hear, until about one.',
      witnesses: ['s_002'],
    },
    {
      time: '12:30 AM, by the bar clock',
      description:
        'Sir Hugh comes through the air-lock and Lindner writes him in; Señor Ortega and his friends are already at cards. Sir Hugh takes the chair nearest the counter. 12:32, a whisky.',
      witnesses: ['s_003', 's_005'],
    },
    {
      time: '12:30 to 2:00 AM, by the bar clock, before it is turned back',
      description:
        'In the smoking room: whiskies for Sir Hugh at 1:15 and 1:50, at his chair. Nobody else comes through the door and nobody goes out. Lindner does not leave his counter; he cannot, since the door opens only when he works it and the gentlemen inside would be shut in. Sir Hugh does not leave the room.',
      witnesses: ['s_003', 's_005'],
    },
    {
      time: '12:50 to 1:45 AM, by the bar clock, before it is turned back',
      description:
        'Rounds for the Argentine table at 12:50, 1:20 and 1:45. At 1:20 Señor Ortega pays cash and Lindner does not ring all of it; he puts a tick in the margin.',
      witnesses: ['s_005'],
    },
    {
      time: "12:55 AM, by Dr. Roth's travelling clock",
      description: "Through the wall Dr. Roth hears the night steward bring something to No. 11: a knock, Brandt's \"Come\", the door, a glass set down, and the steward going away.",
      witnesses: ['s_002'],
    },
    {
      time: '12:58 to 1:05 AM, by her travelling clock in No. 14',
      description:
        "Greta crosses the empty corridor to No. 11 and tells her husband she will leave him at Rio. He says: \"Then you leave as you came. I am writing to Keller this minute,\" and shows her the page he has begun: Keller's name, his lawyer in Zurich, and one sentence. She raises her voice; he laughs and puts down his pen. She leaves at 1:05 with him alive at his desk, looking at her as if she were a fly, and shuts the door behind her without locking it. Nobody is in the corridor.",
      witnesses: ['s_001'],
    },
    {
      time: "About 1:00 AM, by Dr. Roth's travelling clock",
      description: "Through the wall Dr. Roth hears a woman's voice raised in No. 11, angry, and Brandt laughing. He cannot make out the words. It lasts a few minutes.",
      witnesses: ['s_002'],
    },
    {
      time: '1:00 AM',
      description: "The night steward, on his round, hears raised voices at No. 11 and notes them on his sheet.",
      witnesses: [],
    },
    {
      time: '1:05 AM, by the lounge clock',
      description:
        "Greta goes straight to the lounge and plays one piece, a Chopin nocturne, over and over, and does not stop for anything. Nobody else is in the lounge. Behind her, through the arch, the writing room is dark, with Miss Hale's typewriter on the desk under its cover. Over the piano she hears nothing from the cabins.",
      witnesses: ['s_001'],
    },
    {
      time: "Soon after 1:00 AM, by Dr. Roth's travelling clock",
      description: 'Dr. Roth hears the piano begin in the lounge: one piece, over and over. It goes through his head like a nail. He counts the repeats; from then on it does not stop once until about two.',
      witnesses: ['s_002'],
    },
    {
      time: 'About 1:05 AM, before the clocks went back',
      description:
        "In her cabin, No. 9, in evening dress and evening gloves, Dorothy hears the piano start in the lounge and knows Mrs. Brandt's playing. She has not put her watch back and will not.",
      witnesses: ['s_004'],
    },
    {
      time: '1:15 AM, before the clocks went back',
      description:
        "Dorothy goes into the dark writing room by its corridor door. The latch clicks once; she leaves the door ajar so it will not click again. She takes a paper knife from the rack on the desk by feel, and stands behind the door watching the corridor through the gap. The piano goes on through the arch and covers her.",
      witnesses: ['s_004'],
    },
    {
      time: 'About 1:15 AM, by the lounge clock',
      description:
        "At the piano Greta hears the corridor door of the writing room click behind her. Nobody puts on a light and nobody comes through the arch. She thinks the steward has looked in, and does not turn round.",
      witnesses: ['s_001'],
    },
    {
      time: '1:30 AM, by the lounge clock',
      description: 'Huber, the night steward, passes on his round and nods to Greta at the piano.',
      witnesses: ['s_001'],
    },
    {
      time: '1:30 AM, before the clocks went back',
      description:
        "As the night steward's steps come along the corridor on his half-hour round, Dorothy eases the writing-room door to and stands still in the dark. When his steps have died away toward his pantry she opens it again: he will not be round for another half hour.",
      witnesses: ['s_004'],
    },
    {
      time: "1:33 AM, by Dr. Roth's travelling clock",
      description: 'Dr. Roth, with a headache, rings for the night steward.',
      witnesses: ['s_002'],
    },
    {
      time: '1:34 AM, before the clocks went back',
      description:
        "Dorothy crosses and knocks at No. 11 and says, low, under the piano: \"Five minutes, Mr. Brandt, or I print it.\" He lets her in, amused. She has her say. He tells her he knows who she is and has wired New York. Then he turns his back on her, sits down at his desk and takes up his pen to go on with a letter. She hears nothing through the wall from No. 12 and has no reason to listen for it.",
      witnesses: ['s_004'],
    },
    {
      time: "About 1:34 AM, by Dr. Roth's travelling clock",
      description: "Alone, before the steward comes, Dr. Roth hears a knock next door, a low voice he cannot say is a man's or a woman's, and Brandt letting someone in.",
      witnesses: ['s_002'],
    },
    {
      time: "1:35 AM, by Dr. Roth's travelling clock",
      description:
        "Huber comes into No. 12 and mixes Dr. Roth a headache powder at his washstand. Next door Brandt is talking, pleased with himself, the way he talks when he has the upper hand; no words can be made out, and the piano is still going. Huber looks at the wall and says: \"He has company.\" Huber did not hear the knock, which was before he came in.",
      witnesses: ['s_002'],
    },
    {
      time: '1:40 AM, before the clocks went back',
      description:
        "With his back to her, Dorothy strikes Brandt with the paper knife under the left shoulder blade. He falls against the desk and to the floor; his wristwatch breaks on the desk edge. She looks: it has stopped at 1:40. She tries the hands; they are jammed. She leaves the knife in him, so the blood stays in the wound and off her. Her gloves are on.",
      witnesses: ['s_004'],
    },
    {
      time: "1:40 AM, by Dr. Roth's travelling clock",
      description:
        "With Huber beside him, Dr. Roth hears Brandt's voice break off in the middle of a sentence, then a heavy fall next door and a sharp crack, small and hard, like glass on wood. He looks at his clock: twenty to two. The piano is still playing.",
      witnesses: ['s_002'],
    },
    {
      time: "1:40 to 1:42 AM, by Dr. Roth's travelling clock",
      description:
        "Huber says he had better see, goes out, and knocks next door: \"Mr. Brandt? Shall I take the glass, sir?\" Nobody answers, neither Brandt nor his visitor. Huber comes back for his tray and explains that on the night before, Mr. Brandt swore at him for knocking twice, so he will not knock again. He leaves at 1:42.",
      witnesses: ['s_002'],
    },
    {
      time: '1:42 AM, before the clocks went back',
      description:
        "Standing over the body, Dorothy hears a knock and the steward's voice: \"Mr. Brandt? Shall I take the glass, sir?\" She stands still and he goes away. His voice was bored and he did not try the handle; she judges he heard nothing. The plan still stands.",
      witnesses: ['s_004'],
    },
    {
      time: '1:45 AM, before the clocks went back',
      description:
        "Dorothy goes back along the corridor to No. 9 and shuts herself in. Under the lamp her gloves are clean; she puts them at the bottom of her case all the same, and later goes down without gloves. She deliberately does not put her wristwatch back.",
      witnesses: ['s_004'],
    },
    {
      time: "About 1:45 AM, by Dr. Roth's travelling clock",
      description:
        "Three minutes after Huber has gone, Dr. Roth hears the door of No. 11 open and close, softly. After that, nothing from next door at all. He thinks the visitor has gone and Brandt is sulking over something knocked over, takes his powder and lies down.",
      witnesses: ['s_002'],
    },
    {
      time: '1:55 AM (02:55 Greenwich)',
      description: 'A radiogram for Mr. Brandt is received in the radio room and stamped 02:55 Greenwich.',
      witnesses: [],
    },
    {
      time: '2:00 AM, by the bar clock',
      description: 'Lindner turns the bar clock back to 1:00 and rules his line across the register, as every night. Sir Hugh watches him do it.',
      witnesses: ['s_003', 's_005'],
    },
    {
      time: '2:00 AM, by the bar clock',
      description: 'Sir Hugh puts his own watch back to one with the bar clock.',
      witnesses: ['s_003'],
    },
    {
      time: '2:00 AM, by the lounge clock',
      description:
        "The night steward comes along changing the clocks and calls through the lounge that they have gone back and the bar has its hour again for the toast. Greta stops playing and goes to No. 14 for a wrap.",
      witnesses: ['s_001'],
    },
    {
      time: "About 2:00 AM, by Dr. Roth's travelling clock",
      description: "Lying down, Dr. Roth hears the steward in the corridor, and the piano stops. It has not stopped once since it began.",
      witnesses: ['s_002'],
    },
    {
      time: 'About 2:00 AM, before the clocks went back',
      description: 'In No. 9 Dorothy hears the steward come along the corridor changing the clocks and call into the lounge that the bar has its hour again. The piano stops.',
      witnesses: ['s_004'],
    },
    {
      time: '1:05 AM, after the clocks went back',
      description: 'The night steward knocks at No. 11 with the radiogram, gets no answer, and wedges it in the jamb at the latch.',
      witnesses: [],
    },
    {
      time: 'About 1:05 AM, by the clocks as they now stood',
      description:
        "A few minutes after the steward called the clocks, while Greta is in No. 14 looking for her wrap, she hears a knock across the way, at her husband's door, and steps going on along the corridor. She thinks nothing of it and does not look out.",
      witnesses: ['s_001'],
    },
    {
      time: "About 2:05 AM, by Dr. Roth's travelling clock",
      description: "Lying down, Dr. Roth hears a knock at No. 11 again. No answer. Paper pushed into the door, a slither, then the steward's steps going on along the corridor. He thinks nothing of it then.",
      witnesses: ['s_002'],
    },
    {
      time: 'About 1:05 AM, after the clocks went back',
      description:
        "From No. 9 Dorothy hears the steward knock at No. 11 again and go on. It frightens her more than the first knock, but no alarm follows, and she takes it for a message left. She does what she planned, to the letter.",
      witnesses: ['s_004'],
    },
    {
      time: 'About 1:08 AM, after the clocks went back',
      description: 'Dorothy goes down to the bar. Mrs. Brandt is a few steps behind her on the stairs.',
      witnesses: ['s_004'],
    },
    {
      time: 'A few minutes after the clocks were called',
      description:
        'Greta goes down. Miss Hale is a few steps ahead of her on the stairs, coming from the cabin corridor; Greta cannot say from which cabin. Miss Hale goes through the air-lock about two minutes before her.',
      witnesses: ['s_001'],
    },
    {
      time: '1:08 AM, by the bar clock',
      description:
        'Miss Hale comes through the air-lock, the first after the ruled line, and Lindner writes her in. A brandy, and at 1:09 another, one straight after the other. Her hand is steady.',
      witnesses: ['s_003', 's_005'],
    },
    {
      time: '1:08 AM, by the bar clock',
      description:
        'Dorothy comes through the air-lock and Lindner writes her in. Sir Hugh is in his chair and the Argentines are at cards. A brandy, and at 1:09 another, one straight after the other.',
      witnesses: ['s_004'],
    },
    {
      time: '1:10 AM, by the bar clock',
      description: 'Mrs. Brandt comes through the air-lock. It is ten past one by the bar clock. Miss Hale is on her second brandy, the first glass empty beside it.',
      witnesses: ['s_001', 's_003', 's_004', 's_005'],
    },
    {
      time: '1:12 to 1:24 AM, by the bar clock',
      description: 'About fourteen other passengers come down for the toast; Lindner writes each one in by name and time.',
      witnesses: ['s_001', 's_003', 's_004', 's_005'],
    },
    {
      time: "2:25 AM, by Dr. Roth's travelling clock",
      description:
        "Dr. Roth remembers the Captain's toast and goes down, meeting nobody in the corridor or on the stairs; he holds the rail, for his head. The bar clock says 1:25. He remembers the purser's notice: the clocks go back at two, and he has not put his clock back.",
      witnesses: ['s_002'],
    },
    {
      time: '1:25 AM, by the bar clock',
      description: 'Dr. Roth comes through the air-lock and Lindner writes him in.',
      witnesses: ['s_001', 's_002', 's_003', 's_004', 's_005'],
    },
    {
      time: '1:27 to 1:30 AM, by the bar clock',
      description: 'The Captain comes in at 1:27 and at 1:30 gives the toast for crossing the Line. Sir Hugh stands for it at his chair.',
      witnesses: ['s_001', 's_002', 's_003', 's_004', 's_005'],
    },
    {
      time: '1:35 AM, by the bar clock',
      description: 'A whisky for Sir Hugh, at his chair.',
      witnesses: ['s_003', 's_005'],
    },
    {
      time: '1:40 AM, by the bar clock',
      description:
        "With the Captain in the room, Miss Hale says at the counter: \"Kurt, what time do you make it?\" Lindner: \"Twenty to two, Miss.\" Miss Hale: \"Twenty to two? Then another round for everybody, on me.\" She says it loud enough for the room. Lindner writes the round in his register.",
      witnesses: ['s_001', 's_002', 's_003', 's_004', 's_005'],
    },
    {
      time: '1:40 AM, by the bar clock',
      description: 'Miss Hale has a wristwatch on her own wrist. Lindner sees it when she signs the round to her cabin; he does not read it.',
      witnesses: ['s_005'],
    },
    {
      time: '1:40 AM, by the bar clock',
      description: 'From his chair, the nearest to the counter, Sir Hugh sees that Miss Hale has a watch on her own wrist and that it says twenty to three. She has not put it back.',
      witnesses: ['s_003'],
    },
    {
      time: '1:40 AM, after the clocks went back',
      description: 'Her own unchanged watch says twenty to three when Dorothy asks the time. She asked it to have the minute marked in front of the Captain.',
      witnesses: ['s_004'],
    },
    {
      time: '1:50 AM, by the bar clock',
      description: 'The Captain leaves; Lindner works the door for him. He is the only one to go out before the end.',
      witnesses: ['s_001', 's_002', 's_003', 's_004', 's_005'],
    },
    {
      time: '2:15 AM, by the bar clock',
      description:
        'The party breaks up. The air-lock passes one person or party at a time, so they come up over the next few minutes; Lindner works the door for each and writes them out.',
      witnesses: ['s_001', 's_002', 's_003', 's_004', 's_005'],
    },
    {
      time: '2:15 AM, by the bar clock',
      description:
        'Sir Hugh leaves his chair only now; he has not left it since he came in at 12:30. Lindner writes the last of them out and shuts up.',
      witnesses: ['s_003', 's_005'],
    },
    {
      time: '2:20 AM',
      description:
        "The night steward, seeing Mr. Brandt's light still on, goes into No. 11, finds him dead and fetches Herr Vogt, the chief steward. Those in the corridor are asked to go to their cabins.",
      witnesses: ['all'],
    },
    {
      time: '2:20 AM',
      description: 'The night steward goes in because the light is still on and the radiogram is still in the door.',
      witnesses: [],
    },
    {
      time: 'About 2:20 AM',
      description:
        "Reaching the corridor, Greta finds Huber and Herr Vogt at the open door of No. 11, opposite her own. Herr Vogt stops her before she can get near it, tells her her husband is dead, and takes her into No. 14. She does not go into No. 11 and sees nothing in it. Nobody tells her when he died or what was found.",
      witnesses: ['s_001'],
    },
    {
      time: 'About 2:20 AM',
      description: 'Coming up from the bar, Dr. Roth, Sir Hugh and Miss Hale see the night steward and Herr Vogt at the door of No. 11 and are sent to their cabins.',
      witnesses: ['s_002', 's_003', 's_004'],
    },
    {
      time: 'About 2:20 AM',
      description:
        "Sent straight into No. 12, Dr. Roth says nothing to Herr Vogt of what he heard: there is no moment for it, and Brandt's drawings are in his portfolio a yard from the wall. In his cabin he puts his travelling clock back an hour.",
      witnesses: ['s_002'],
    },
    {
      time: '2:30 AM',
      description: "Dr. Lang, the ship's doctor, examines the body: dead not less than half an hour and not more than about two hours.",
      witnesses: [],
    },
    {
      time: 'Dawn',
      description: "Herr Vogt writes his summary for the detective from the watch, the bar register and the Captain's word. He has not been through Huber's sheet. Huber, ashamed of not going in at 1:42, has reported only the finding and gone off watch.",
      witnesses: [],
    },
    {
      time: 'Before breakfast',
      description: 'Herr Vogt tells Lindner that Mr. Brandt is dead and that the Captain will speak to the passengers. Lindner feels relief first, and then fear that it shows.',
      witnesses: ['s_005'],
    },
    {
      time: 'Breakfast',
      description:
        "The Captain tells the passengers that Mr. Brandt was found dead in his cabin by the night steward at twenty past two, stabbed with one of the paper knives from the writing room. He says nothing more: not when it happened, nor what was found. He asks a detective among the passengers, travelling with a partner, to look into it before Recife.",
      witnesses: ['all'],
    },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Greta Brandt',
      role: 'The Wife',
      description:
        "Thirty-four, the dead man's second wife, an American from Chicago, five years married; she kept a separate cabin. Proud carriage, blunt and quick; she would rather give an honest answer than a pretty one.",
      personality:
        "Proud, impulsive and blunt: she acts first and thinks afterwards, and would rather give an honest answer than a pretty one. When she is upset she plays the piano. Tells: her fingers move on the table as if on keys, she says \"I didn't see anything\" once too often, and she flinches whenever anyone mentions how sound carries through the walls.",
      timeline:
        "Says her husband talked at dinner and then in the lounge, from eleven until a quarter past twelve, to anyone who could not get away. When it broke up she went to her cabin, No. 14, but could not sleep. At about one she went to the lounge and played the piano until the night steward came by changing the clocks and called that they had gone back and the bar was open again for the toast. She fetched a wrap from her cabin, went down, and was in the bar with everybody else until it broke up at a quarter past two. Viktor did not come. Coming up at about twenty past two she found Huber and Herr Vogt at his open door, opposite hers; Herr Vogt stopped her, told her he was dead and took her into her own cabin. She did not go in and has been told nothing more. The last time she spoke to her husband was at dinner.",
      motive:
        'She meant to leave him at Rio, and that night he told her he was writing to his lawyer in Zurich to cut her off: she would be left with nothing in a foreign country. Dead before the letter went, he left her his widow.',
      secret:
        'At 12:58 she went to her husband in No. 11 and told him she was leaving him at Rio; he said he was writing to Keller, his lawyer, that minute to cut her off, she shouted and he laughed. She left him alive at his desk at 1:05.',
      truthPayload:
        "All right. Yes. I went to him. At two minutes to one I crossed the corridor to No. 11. I told him I was going to leave him at Rio. He said, 'Then you leave as you came. I am writing to Keller this minute.' Keller is his lawyer in Zurich. He held up the page he had started: Keller's name and one sentence. That was enough. He was cutting me off. I'd be in Rio with a trunk and nothing in it. I shouted at him. He laughed. That's what he did when you shouted. I walked out at five past one. He was alive. He was at his desk. He put the pen down and looked at me as if I'd been a fly. I shut the door behind me; I didn't lock it. There was nobody in the corridor, not when I went in and not when I came out. I went straight to the lounge and played from five past one until the steward called the hour, the same Chopin over and over, and I didn't stop. I didn't stop when the writing-room door clicked at a quarter past, I didn't stop when Huber went by at half past and nodded. I played until he called that the clocks had gone back, at two by the lounge clock. Then I went to my cabin for a wrap. While I was looking for it, a few minutes after he'd called, I heard a knock across the way, at Viktor's door, and steps going on down the corridor. I thought nothing of it. I didn't look out. Then I went down. Miss Hale was a few steps ahead of me on the stairs, coming from the cabin corridor, and she went through the air-lock just before me. It was ten past one by the bar clock when I came in. She was on her second brandy, the first glass empty beside it. At about twenty to two she asked Kurt the time and bought a round. I didn't tell you because it looks like what it looks like: I was the last one to see him, and I had a reason. But I'd rather you have it. He was alive when I left him, and from then on I was at that piano, and someone came into that dark writing room behind me while I played.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case15/GretaBrandt.png',
      postGameReveal:
        "Greta Brandt is innocent. She hid that she had quarrelled with her husband in his cabin from 12:58 to 1:05, when he told her he was writing to his lawyer to cut her off. She left him alive and played the piano without a break until the clocks went back: the night steward saw her there at half past one, and she was still playing when he fell.",
      secretKeywords: ['Keller', 'lawyer', 'leave him', 'cut off', 'quarrel', 'raised voices', 'his cabin', 'letter'],
      playbook: `She holds to her first account. She hides only the visit to No. 11 from 12:58 to 1:05, the quarrel and the letter to Keller; the rest she tells straight when asked, because it points away from her. She says every time as the clock she looked at said it, and she has worked nothing out about the clocks. Before her secret is out she says she began playing "about one", never five past.
Her words when pressed:
- Last saw him: "In the lounge, about a quarter past twelve, when he'd finished his performance. I didn't say goodnight. We didn't, much."
- Where he went: "I didn't watch him. His cabin, I suppose. He liked to write letters late."
- Twenty to two: "In the bar. Miss Hale had just bought everybody a round, and I was drinking it."
- Only if asked about before the clocks went back: "Then? At the piano. I didn't stop playing for anything."
- Did you leave the piano: "No. Ask the steward. He came past on his round at half past one and nodded to me. I was there when he came, I was there when he called the clocks."
- Anyone else there: "Nobody. Just me and the piano. The whole corridor must have heard me, I'm sorry to say." A gramophone? "It was me. There's nothing else on this ship that makes a noise like that." What: "Chopin. One nocturne, over and over, the whole time."
- Anyone in the corridor: "Nobody. The doors were all shut." Dr. Roth after the lounge: "Not from midnight, when he left the lounge, until the bar."
- Anything from his cabin: "With the piano going? Nothing." When he died: "No. Nobody's told me. Do you?"
- The paper knives: "They're always there in their rack. I didn't look at them. I had my back to the room." Her marriage: "Five years. He enjoyed other people being helpless, and I was the most convenient. Am I sorry he's dead? I'm sorry it happened on a ship where I can't get off. That's an honest answer, and I'd rather you had an honest answer than a pretty one."
- A quarrel, a motive, guessed without one of the three things below: "The last time I spoke to my husband was at dinner."
She gives freely, when asked about each: the writing room dark behind her, Miss Hale's typewriter under its cover, and about a quarter past one its corridor door clicking, no light, nobody through the arch ("I thought it was the steward looking in. Now I don't know. He came round properly at half past."). Miss Hale: the fork and "You have your father's eyes" (he laughed and would not say what he meant), the telegram line word for word, Miss Hale ahead of her on the stairs from the cabin corridor (which cabin she cannot say), through the air-lock just before her, on her second brandy with the first glass empty. The round, only if asked about it: "About twenty to two by the bar clock. She asked Kurt the time first, and then she bought for the whole room." Dr. Roth: Viktor owned his alloy on paper and meant to sell it in Rio; at half past eleven Roth left the lounge and came back ten minutes later white as a sheet. Sir Hugh: never spoke to Viktor aboard; pressed, the 1930 letter signed "Hugh Calloway", "You killed my boy", kept as a curiosity, and that she saw the name on the list the first day and said nothing. The bar steward: Viktor told her on the second night he had caught him stealing and would "speak to the company at Rio"; he did not say what was taken. Who did it: "I go back and forth. Dr. Roth most. Then Miss Hale. I may be wrong about both."
What breaks her, any one, in any words: she is shown or read the unfinished letter from his desk ("Dear Keller", his wife means to leave him, "you will therefore strike"); or told Dr. Roth heard a woman's raised voice in No. 11 at about one; or told the night steward's sheet has raised voices at No. 11 on his one o'clock round. She stops, sits still a moment, and tells it all in that same answer, from "All right. Yes. I went to him" through the visit, the piano, the click, Huber's nod, the clocks, the knock at Viktor's door while she found her wrap, Miss Hale on the stairs and ten past one by the bar clock, to Miss Hale asking Kurt the time and buying a round.
Slips, one at a time: "He'd put his pen down and he looked at me... at dinner, I mean, he was talking about writing letters." "He was writing to Zurich, I expect. He was always writing to Zurich when he was angry with me." "It was ten past one by the bar clock when I came in, and Miss Hale had come in just ahead of me." "You can hear everything through these walls. That's what I hate about this ship."
She does not know when he died, anything about his watch, the radiogram in his door, or what is in his cabin.`,
      study: {
        perspective: "Five years married to a man who enjoyed other people being helpless, with herself the most convenient. She meant to leave him with something to live on, and is sorry chiefly that he died on a ship she cannot get off. She sees herself as what she is, the last person known to have seen him alive with a reason to want him dead, and that is exactly why she hides it.",
        emotions: "No grief that the file shows; anger at him, and under questioning a proud, frightened defiance. When she is upset she plays, and she played without stopping for the whole of the hour he died. Once the quarrel is out she is almost relieved, and talks freely.",
        motivations: "To leave him at Rio with enough to live on; now, not to be taken for his killer.",
        fears: "Being left penniless in a foreign country, and being hanged for a quarrel. She flinches at any talk of the walls, because she knows the quarrel was heard.",
        whyTheyLie: "Her account is true except for seven minutes. It moves her last words with her husband back to dinner, so that nobody learns she was in his cabin from 12:58 to 1:05 before the clocks went back, shouting, on the night he began a letter to his lawyer to leave her nothing. Pride and panic: told straight, it makes her the obvious answer.",
        truth: [
          { time: "11:00 PM to 12:15 AM", what: "Sits in the lounge with her drink and lets him talk. At 11:30 PM she sees Dr. Roth leave and come back about ten minutes later, white." },
          { time: "12:15 AM", what: "Goes to No. 14, sits on the bunk and makes up her mind to tell him she is leaving." },
          { time: "12:58 to 1:05 AM, before the clocks went back", what: "Crosses to No. 11 and tells him she will leave him at Rio. He says he is writing to Keller that minute and shows her the page; she raises her voice and he laughs. She leaves him alive at his desk and shuts the door without locking it." },
          { time: "1:05 AM, before the clocks went back", what: "Goes straight to the lounge and plays one Chopin nocturne over and over, with the dark writing room behind her through the arch." },
          { time: "About 1:15 AM, before the clocks went back", what: "Hears the writing room's corridor door click behind her; no light, nobody through the arch. Thinking it the steward, she does not turn round." },
          { time: "1:30 AM, before the clocks went back", what: "The night steward passes on his round and nods to her. She plays on, through the fall she cannot hear." },
          { time: "2:00 AM, by the lounge clock", what: "The steward calls that the clocks have gone back. She stops playing and goes to No. 14 for a wrap." },
          { time: "About 1:05 AM, after the clocks went back", what: "Looking for her wrap, hears a knock across the way at her husband's door and steps going on. She does not look out." },
          { time: "1:10 AM, by the bar clock", what: "Comes through the air-lock, a couple of minutes behind Miss Hale, who was ahead of her on the stairs from the cabin corridor and is on her second brandy." },
          { time: "1:40 AM, by the bar clock", what: "Drinks the round Miss Hale buys after asking Lindner the time." },
          { time: "About 2:20 AM", what: "Coming up, finds Huber and Herr Vogt at her husband's door; Herr Vogt tells her he is dead and takes her into No. 14." },
        ],
        gives: "That he was alive at his desk at 1:05 before the clocks went back, writing to Keller. Then, freely, the click of the writing-room door at a quarter past one with no light, Huber's nod at half past, the knock at No. 11 while she found her wrap, Miss Hale ahead of her on the stairs from the cabins, the dinner lines word for word, Dr. Roth's white face at half past eleven, the 1930 letter signed by Calloway, and her husband's boast that he had caught the bar steward stealing.",
        tell: "Her fingers move on the table as if on keys; she says 'I didn't see anything' once too often, and flinches whenever anyone says how sound carries through the walls.",
      },
      relationships: [
        { targetId: 's_002', type: 'Suspicion', description: 'A careful grey man who flinched whenever Viktor spoke. She pities him and does not trust him: Viktor owned his alloy, and at half past eleven he left the lounge and came back white. She suspects him most.' },
        { targetId: 's_004', type: 'Uneasy liking', description: 'Quick, American like her, and she liked her the first day; since then Miss Hale has looked frightened. Viktor had something on her about her father and a telegram. She suspects her second, and hopes not.' },
        { targetId: 's_003', type: 'Silence', description: 'Courteous, stiff and very alone. She knows something about his name that she has told no one.' },
      ],
    },
    {
      id: 's_002',
      name: 'Dr. Emil Roth',
      role: 'The Metallurgist',
      description:
        "Fifty-one, a Zurich metallurgist travelling on Mr. Brandt's business, in the cabin next door. Thin, stooped and anxious, a martyr to headaches; precise and formal, he tells things in order by his clock.",
      personality:
        'Precise, nervous and scrupulous: he gives data, not theories, and tells things in order by his clock. Noise and pressure make his head worse. Tells: he holds his glass in both hands, takes off his spectacles when he gives in, and becomes very formal ("sir") when the sample case or his contract comes up.',
      timeline:
        "Says he will tell it in order by his travelling clock, because that is what he looked at. From eleven he sat in the lounge while Mr. Brandt talked; at midnight he went to his cabin, No. 12, next to Brandt's, where the walls are cloth. Brandt came in about a quarter past and moved about, coughing, alone. About one, a woman's voice next door, angry, and Brandt laughing; he could not make out the words. Then someone began on the piano in the lounge and did not stop. At 1:33 he rang. A minute later someone knocked next door, a low voice, man or woman he cannot say, and Brandt let them in. Huber, the night steward, came at 1:35 and mixed him a powder; Brandt was talking, very pleased with himself, and Huber said, 'He has company.' At 1:40 Brandt's voice stopped in the middle of a sentence; then a heavy fall and a sharp crack, and he looked at his clock: twenty to two. Huber went and knocked, 'Mr. Brandt? Shall I take the glass, sir?', and nobody answered; he took his tray and left at 1:42. About 1:45 the door of No. 11 opened and closed, softly, then nothing; he thought the visitor had gone and all was well, took the powder and lay down. About five past two the steward knocked there again and pushed a paper into the door. Later he went down for the Captain's toast and stayed until the party ended.",
      motive:
        "The light alloy that is his life's work belongs by contract to Brandt, who was taking it to Rio to sell the licence and leave Roth his salary and his fare home. He has the cabin next door.",
      secret:
        "At half past eleven, while Brandt held forth in the lounge, he opened the sample case in No. 11 with a key he kept when he built it and took the folder of drawings, which is in his own portfolio. He also keeps back what Brandt told him over brandy on the first night: that Miss Hale is Frank Halloran's daughter.",
      truthPayload:
        "Very well. It is no use any more, so I will stop. I kept a key when I built the case. Nobody asked me for it. At half past eleven, while he was holding court in the lounge, I went to his cabin, opened the case under the bunk, and took the folder of drawings. The lock is not forced because I did not force it. I locked it again. The folder is in my portfolio with my own papers. Take it. Every line in it is in my hand. I was back in the lounge inside ten minutes. I was shaking so that I held my glass in both hands. I suppose that is what she saw. The alloy is eleven years of my life. By my contract it is his. He was going to sell it in Rio and I would go home with my salary. I wanted the drawings back before they went. That is theft, if you like. It is not murder. There is more, and I kept it back because I could not tell one half without the other. The first night, after dinner, over brandy, he said to me: 'That girl is Frank Halloran's daughter or I'm a Dutchman. I have wired New York. And you, Doctor, will get what your contract gives you.' Halloran was his partner in Pittsburgh. In 1929 the man shot himself. Brandt told it as a joke: he said Halloran 'had not the stomach for a bad year.' So the telegram he was expecting was about her. Everything else I told you is true. The steward was in my room at twenty to two by my clock when Brandt fell. The door opened and closed at a quarter to two, and I was alone in my cabin with my powder. I took paper. Somebody else took his life.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case15/EmilRoth.png',
      postGameReveal:
        "Dr. Roth is innocent. He took his own drawings from Brandt's sample case at half past eleven with a key he had kept, and he kept back that Brandt had told him Miss Hale was Frank Halloran's daughter. Everything he heard through the wall was true, by a clock he had not put back: the night steward was in his cabin when Brandt fell.",
      secretKeywords: ['folder', 'drawings', 'key', 'sample case', 'inventory', 'portfolio', 'Halloran', 'half past eleven'],
      playbook: `He tells his night at once, in order, by his travelling clock, and says at once that the steward was with him when the fall came: that is true and it is his protection. He gives each time exactly as his clock had it (about one the woman; 1:33 the bell; about 1:34 the knock; 1:35 Huber; 1:40 the fall and the crack; 1:42 Huber goes; about 1:45 the door; about two the piano stops; about 2:05 the knock and a paper wedged into the door at the latch, never "under the door"; 2:25 he went down) and never puts them into any other clock. Nobody has told him when Brandt died or anything about a watch, so to him there is no puzzle and he draws no conclusion about the clocks.
Put to him that the register has him in the bar at twenty to two, or that his times do not fit the book, in any words: "Both are true. I was in my cabin at twenty to two by my clock, and in the bar at twenty to two by the bar clock. I had not put my clock back." When he went down: "Twenty-five past two by my clock. The bar clock said twenty-five past one." His clock: twenty years old, in a leather case, keeps good time; he put it back when he was sent to his cabin at about twenty past two. "The steward saw it at twenty to two; he was standing beside it when I looked." If told of a watch stopped at 1:40, he says only that his clock said twenty to two when he heard the fall, and goes no further.
What he lies about, and his words:
- The lounge: "No. I sat and listened to him until midnight."
- The sample case: "It holds the specimens of the alloy and the papers for the buyers in Rio. I built it; I am the one who demonstrates what is in it. Brandt had the key. I have not touched it since we left Frankfurt." Anyone else with a key: "Brandt had the key."
- His contract: "The alloy belongs to the firm. That is usual. I am paid, and I am travelling to demonstrate it." Pushed: "Usual is not the same as just, sir. But I am not the first man to sign a bad contract, and I am not a man who kills."
- Miss Hale: the two dinner lines, then "What he meant, I don't know." Before his secret is out he never repeats what Brandt said over brandy.
Did anyone leave No. 11: "Yes. About 1:45 by my clock, three minutes after the steward. The door opened and shut, gently, the way you close a door on a sleeping child. No footsteps I could swear to; the piano was still going. After that, not a sound from No. 11." Quieter: "At the time I thought nothing of it. Since breakfast I have understood it. When the steward knocked, someone was standing in there with him on the floor, and kept still, and waited. Then walked out. I have not slept."
Other answers: the voice at the door: "Low. Quiet. It could have been either. I will not guess for you, because if I guess wrong someone hangs." The woman at one: "I don't know. Raised, angry or excited. Brandt laughed. He often laughed when other people were upset." The piano: one piece, over and over, until about two by his clock; he did not see who played; it did not stop for the fall. Why he did nothing: the knock unanswered, Brandt had sworn at Huber the night before for knocking twice, the door at 1:45, "My head was splitting. I took the powder and lay down. I wish to God I had not." Why he did not tell Herr Vogt: "He sent me into my cabin before I had my mouth open, sir. And I was frightened; a man who says 'I heard it through the wall' is the man next to the wall." Mrs. Brandt: separate cabins, they barely spoke, she did not laugh at his stories; beyond that he would not like to say. Sir Hugh, freely when asked: good evening and no more; he knew the name on the list; Brandt's firm made the gas valves for the British airship lost in 1930, a young officer named Calloway died in her, the inquiry blamed the weather; whether Sir Hugh is his father he cannot say; "I tell you because you will hear it anyway."
What breaks him, either, in any words: the inventory in the lid lists Folder A, drawings, 14 sheets, the folder is gone, the lock was opened with a key and not forced, and he built the case ("the drawings are missing from the case you built", "it was opened with a key, and you had one"); or Mrs. Brandt saw him leave the lounge at half past eleven and come back white. A bare "did you take anything?" gets "I have not touched it since we left Frankfurt." On either, he goes quiet, takes off his spectacles, and in that same answer tells all of it, from "Very well. It is no use any more" and the key, through the folder and the shaking, to the brandy words and the Halloran story, ending "I took paper. Somebody else took his life."
Slips: "The walls are cloth. When he cleared his throat in the morning, I heard it." "It did not stop once from the time it began until the steward was in the corridor at about two. I counted the repeats." "Whoever was at the piano did not stop for the fall." "When he talked to whoever came in, it was his good-business voice. He was not afraid of them. He thought he had them." On the case: "The six ingots in the bottom tray, wrapped in green baize, and the folder on top."
He does not know who the visitor was, who played, when Brandt died, or what any radiogram said.`,
      study: {
        perspective: "Brandt was the man who owned eleven years of his work on paper and meant to sell it in Rio, and who told him over brandy, as a joke, how his Pittsburgh partner had shot himself. Roth sees himself as a scrupulous man who took back his own drawings, which is theft if you like but not murder, and as the man next to the wall, which frightens him more.",
        emotions: "Shaken before anything happened, from the theft; afterwards, frightened and sleepless. Since breakfast he has understood that when the steward knocked, someone was standing in that cabin with Brandt on the floor, and that he lay down and thought all was well. Under questioning he is formal and exact, and gives in quietly.",
        motivations: "To keep his drawings, the one part of his life's work still in his hands, and not to be called a thief or a murderer for it.",
        fears: "Being left with nothing; being called a thief; being taken for the killer because he had the strongest motive aboard and the cabin next door.",
        whyTheyLie: "Everything he heard through the wall he tells at once, because the steward was beside him and it protects him. What he hides is the folder: at half past eleven he opened Brandt's case with a key he kept, and the drawings lie a yard from the wall in his portfolio. He holds back the brandy talk about Miss Hale too, because he cannot tell one half of that evening without the other.",
        truth: [
          { time: "First night, over brandy", what: "Brandt tells him Miss Hale is Frank Halloran's daughter, that he has wired New York, and that Roth will get what his contract gives him." },
          { time: "11:30 PM", what: "Leaves the lounge, opens the sample case in No. 11 with the key he kept, takes the folder of drawings, locks it again and puts the folder in his portfolio in No. 12. Back within ten minutes, shaking." },
          { time: "12:00 AM", what: "Goes to No. 12. About 12:15 AM by his clock he hears Brandt come back next door, coughing." },
          { time: "12:55 AM, by his travelling clock", what: "Hears the night steward bring something to No. 11." },
          { time: "About 1:00 AM, before the clocks went back", what: "Hears a woman's voice raised in No. 11 and Brandt laughing; then the piano begins in the lounge, one piece over and over." },
          { time: "1:33 AM, before the clocks went back (his clock still with the ship's)", what: "Rings for the night steward with a headache. About 1:34 AM he hears a knock next door, a low voice he cannot place as a man's or a woman's, and Brandt letting someone in." },
          { time: "1:35 AM, before the clocks went back", what: "Huber mixes his powder; next door Brandt is talking, pleased with himself. Huber says, 'He has company.'" },
          { time: "1:40 AM, before the clocks went back", what: "Hears Brandt's voice break off, a heavy fall and a sharp crack, and looks at his clock: twenty to two. The piano is still playing." },
          { time: "1:42 AM, before the clocks went back", what: "Huber, having knocked next door and got no answer, takes his tray and leaves." },
          { time: "About 1:45 AM, before the clocks went back", what: "Hears the door of No. 11 open and close softly, then nothing. Takes his powder and lies down." },
          { time: "About 2:05 AM, by his travelling clock (1:05 after the clocks went back)", what: "Hears a knock at No. 11, no answer, paper pushed into the door, steps going on." },
          { time: "2:25 AM, by his travelling clock", what: "Goes down for the toast and finds the bar clock at 1:25. Remembers he has not put his clock back." },
          { time: "About 2:20 AM, by the ship's clocks", what: "Coming up after the party, is sent into No. 12 before he can speak, and puts his clock back an hour." },
        ],
        gives: "The case turns on him twice. Pressed on the register, he says both twenty-to-twos are true, because he had not put his clock back: the first sign that the hour came twice. And his night, by that clock, puts the fall and the visitor in the first hour, with the steward as his witness. Once the theft is out he gives Brandt's words over brandy, that Miss Hale is Frank Halloran's daughter. Freely, from the first, he gives the gas valves and the young officer named Calloway.",
        tell: "He holds his glass in both hands, grows very formal ('sir') whenever the sample case or his contract comes up, and takes off his spectacles when he gives in.",
      },
      relationships: [
        { targetId: 's_001', type: 'Unease', description: 'A cold marriage: separate cabins, hers opposite. He wonders whether hers was the woman\'s voice at one, and would say only that he could not recognise it. He is a little afraid of her.' },
        { targetId: 's_003', type: 'Wariness', description: 'Courteous and very still; never once looked at their table. Roth knew his name on the list: a young officer named Calloway died in the airship whose valves Brandt\'s firm made.' },
        { targetId: 's_004', type: 'Pity', description: 'Quick and friendly, she types every evening in the writing room. Brandt had decided something about her, and Roth fears for her more than he suspects her.' },
      ],
    },
    {
      id: 's_003',
      name: 'Sir Hugh Calloway',
      role: 'The Retired Air Officer',
      description:
        "Sixty-two, a retired Air Commodore of the Royal Air Force, travelling alone; he sat by himself at the next table. Ramrod-straight and still; speaks in short, exact sentences, an unlit pipe in hand.",
      personality:
        'Taciturn and exact: he answers the question asked and no more, and states what he saw without opinion. Tells: he knows every time to the minute ("Habit. Thirty years of keeping a log."), goes very still at any mention of family or airships, and says "If you have a question, ask it."',
      timeline:
        "Says he is Calloway, Air Force, retired, going to Rio. He knew of Mr. Brandt, no more, and never spoke to him aboard. After dinner he sat in the lounge; at a quarter past twelve he went to his cabin, and at half past down to the smoking room, where the Argentine gentlemen were already at cards. He does not sleep. He sat and drank whisky until the party broke up at a quarter past two; the steward's book will show it. The others came down for the Captain's toast after the clocks went back; toast at half past one; Miss Hale bought a round. He came up with the rest, and a few minutes later the night steward and Herr Vogt were at Brandt's door and they were sent to their cabins.",
      motive:
        "His son Peter, a Flight Lieutenant, died in 1930 in an airship whose gas valves Brandt's firm had made. He blamed Brandt, and booked this passage when he saw Brandt's name.",
      secret:
        "He knew Brandt: his son Peter died in the 1930 airship whose valves Brandt's firm made, and he wrote to Brandt, \"You killed my boy.\" He came aboard to kill him, with his service revolver in his bag, and on the first night gave up using it aboard because of the hydrogen, meaning to do it at Rio.",
      truthPayload:
        "Very well. You'll have all of it. My son Peter was a Flight Lieutenant in the airship that went down in 1930. Brandt's firm made her gas valves. The inquiry said weather. I say valves. I wrote Brandt one letter: 'You killed my boy.' He never answered it. I saw his name in a notice about this Rio business and I booked the passage. I came to kill him. My service revolver is in my bag, wrapped in my pyjamas. The men at Frankfurt were looking for matches. It hasn't been fired; you may have it. On the first night I knew I couldn't use it. Nobody fires a revolver inside a ship lifted by hydrogen with sixty souls in her. I meant to do it on the landing field at Rio. I never spoke to him aboard. On the first day I asked Lindner which was his cabin. That's true. Someone's done it for me. I'll not pretend I'm sorry. But I'll not have the wrong person hang for it either. I've seen one inquiry get a death wrong.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case15/HughCalloway.png',
      postGameReveal:
        "Sir Hugh is innocent of the murder. He came aboard to kill Brandt for his son, with a revolver he never fired, and meant to do it at Rio. He sat in the smoking room behind the air-lock through both hours from one to two; he saw that the hour came twice, and that Miss Hale's watch said twenty to three.",
      secretKeywords: ['son', 'Peter', 'valves', 'revolver', '1930', 'letter', 'airship', 'Rio'],
      playbook: `He holds to his first account, short. His one lie is "I knew of the man, no more." Everything else he says is true; he leaves things out, and answers only the question asked.
His words when pressed, before his part is out:
- Did you know him: "I knew of him. Everyone in that line of business knows of him. No more." What line: "Engineering. Everyone's heard of him."
- Twenty to two, in any form: "In the smoking room." It is true of both. He never volunteers that the hour came twice, and never mentions Miss Hale's watch or the second night until his own part is out.
- Who came and went: "The Argentines were there before me. The others came down for the toast, after the clocks went back. The steward's book will have the minutes."
- Did you leave your chair: "I didn't leave the room." For the toast: "I stood up for it. That is not leaving."
- Before half past twelve: "The lounge, after dinner. Far corner. Brandt was holding forth. At a quarter past twelve I went to my cabin, and at half past I went down. I met nobody."
- Drinks: "Whisky. One when I came in, at a quarter past one, at ten to two. Another after the toast. It'll be in the book."
- Lindner: "He never left his counter. He can't: he works the air-lock. Good steward." Anything bought outside the book, asked directly: a pause, "Once. A bottle of hock, the first night. Cash." Nothing more, before or after.
- Miss Hale: "She took two brandies one after the other when she came in. At dinner I heard Mr. Brandt say to her: 'Miss Hale, I am expecting a telegram about you. We must have a talk when it comes.' I don't know what it meant."
- Why Rio: "I'd not seen it." Then: "A man retires. He travels." Family: "I had a son." Your son: "Dead. 1930. He was in the service." Pressed how: "An airship. I'd rather not, if it's all the same to you."
- His cabin searched: "If the Captain orders it. Is there some reason?"
What breaks him, any one, in any words: Mrs. Brandt says her husband kept a letter from 1930 signed Calloway ("You killed my boy"); Dr. Roth has named the gas valves and a young officer named Calloway; Lindner remembers him asking which cabin was Mr. Brandt's; he is shown the pencil mark against his name on Brandt's passenger list. He is silent a moment, says "Very well. You'll have all of it," and in that same answer tells his own part, from his son Peter through the letter, the revolver in his pyjamas (unfired, he will hand it over), the hydrogen and the landing field at Rio, the cabin question, to "I've seen one inquiry get a death wrong." Then he stops.
After that, each of these only when asked, exactly:
- Asked again where he was at twenty to two: "Which twenty to two? There were two last night." Ship's time is a courtesy to passengers; the navigators keep Greenwich; before last night's change the ship was one hour behind Greenwich, after it two; so one to two came twice, first at two to three Greenwich, then at three to four; he was in the smoking room for both. Then the bar in order, both sides of the line: in at 12:30, whiskies 12:32, 1:15, 1:50, not one soul in or out, Lindner at his counter, he never left the room; at two the clock back to one and the line; Miss Hale 1:08 with two brandies, Mrs. Brandt two minutes after, fourteen or so between 1:12 and 1:24, Dr. Roth 1:25, the Captain a little before 1:30, toast 1:30, his whisky 1:35, Miss Hale's round 1:40, the Captain out soon after, broke up 2:15, Herr Vogt and the night steward at No. 11 about 2:20; so at the first twenty to two Miss Hale, Mrs. Brandt and Dr. Roth were not in that room, and where they were he cannot say. "I accuse nobody. That's what I saw."
- Given a Greenwich time, he converts it and says which side of the steward's line it falls: given 02:55, "Five to two, by the clock before it was turned." He quotes no Greenwich time he was not given beyond the bar's own times.
- Asked about Miss Hale or the round: the exchange word for word; "She had a watch on her own wrist. It said twenty to three. She hadn't put it back." And the night before, from his chair: "So we get that hour twice?" "Every night, Miss, going west."
Slips: "I put my watch back with the bar clock. Every night. Not everybody troubles to." "Nobody passes that door unless Lindner opens it. I've watched him do it three nights." "Habit. Thirty years of keeping a log. You don't stop." "He rules a line across his book when he turns the clock. Every night." Before the change: "Not a soul. The Argentines, the steward and I. Very dull."
He does not know when Brandt died or anything of a watch.`,
      study: {
        perspective: "Brandt killed his boy: the inquiry said weather, and Sir Hugh says valves. He came aboard to kill him and is not sorry someone has. He sees himself as a man who keeps a log and states what he saw, and who has seen one inquiry get a death wrong and will not watch another do it.",
        emotions: "Grief long since gone hard and still. Something close to satisfaction that Brandt is dead, which he will not pretend away; under questioning, a guarded calm that goes very still at any word about family or airships.",
        motivations: "Brandt dead, which he meant to see to himself on the landing field at Rio; now, that the wrong person should not hang for it.",
        fears: "That the inquiry widens until it reaches his cabin and the revolver wrapped in his pyjamas, and a killer is looked for among those who wanted Brandt dead, with his name first on the list.",
        whyTheyLie: "His one lie is that he knew of Brandt and no more. It keeps his son, his letter, his question about Brandt's cabin and the revolver in his bag out of the inquiry. Everything else he says is true; he only answers what he is asked, and so never offers that the hour came twice or what he saw on Miss Hale's wrist.",
        truth: [
          { time: "Before the voyage", what: "Reads of the Rio venture with Brandt's name in it, books the passage to kill him and packs his service revolver in his pyjamas; the searchers at Frankfurt look only for matches." },
          { time: "First day", what: "Asks Lindner which cabin is Mr. Brandt's and is told No. 11." },
          { time: "First night", what: "Buys a bottle of hock for cash across the counter and sees the money not go in the book. In his cabin he faces that nobody fires a revolver in a ship lifted by hydrogen, and decides on Rio." },
          { time: "Second night, 2:00 AM by the bar clock", what: "From his chair hears Miss Hale ask Lindner, 'So we get that hour twice?' and the answer, 'Every night, Miss, going west.'" },
          { time: "Third night, dinner", what: "From the next table hears Brandt tell Miss Hale he is expecting a telegram about her." },
          { time: "11:00 PM to 12:15 AM", what: "Sits in a far corner of the lounge while Brandt holds forth, then goes to No. 6." },
          { time: "12:30 AM, by the bar clock", what: "Comes through the air-lock and takes the chair nearest the counter. Whiskies at 12:32, and at 1:15 and 1:50 before the clock was turned; nobody else comes in or goes out." },
          { time: "2:00 AM, by the bar clock", what: "Watches Lindner turn the clock back to one and rule his line, and puts his own watch back with it." },
          { time: "1:08 to 1:30 AM, after the clocks went back", what: "Sees Miss Hale come in first and take two brandies, then Mrs. Brandt, the others, Dr. Roth and the Captain; stands for the toast at his chair." },
          { time: "1:40 AM, after the clocks went back", what: "Hears Miss Hale ask Lindner the time and buy the round, and sees that the watch on her own wrist says twenty to three." },
          { time: "2:15 AM, by the bar clock", what: "Leaves his chair for the first time since 12:30, and coming up is sent to his cabin from Brandt's door." },
        ],
        gives: "Once his son is out, and only when asked, the whole of the doubled hour: 'Which twenty to two? There were two last night.' He gives ship's time against Greenwich, turns the radiogram's 02:55 into 1:55 by the clock before it was turned, and reads the bar on both sides of the line from memory, so that at the first twenty to two Miss Hale, Mrs. Brandt and Dr. Roth were not in the room. Asked about Miss Hale, he gives her watch at twenty to three and her question of the night before.",
        tell: "He knows every time to the minute ('Habit. Thirty years of keeping a log.'), goes very still at any mention of family or airships, and says 'If you have a question, ask it.'",
      },
      relationships: [
        { targetId: 's_005', type: 'Regard', description: 'A good steward and a quiet one. He could not have done it: he never leaves his counter.' },
        { targetId: 's_004', type: 'Watchfulness', description: 'Clever and restless; types every evening in the writing room. He heard the telegram remark, and what he saw in the bar troubles him. He would not say so unless asked straight.' },
        { targetId: 's_001', type: 'Reserve', description: 'Young enough to be Brandt\'s daughter, in a separate cabin, and never laughed at his jokes. A wife always is suspected; he has nothing against her but the name.' },
      ],
    },
    {
      id: 's_004',
      name: 'Miss Dorothy Hale',
      role: 'The Correspondent',
      description:
        "Twenty-nine, an American correspondent covering the flight for a New York paper; she sat at the Brandts' table. Quick and composed, with a reporter's dry humour; she would rather ask than answer.",
      personality:
        'Clever, controlled and patient, with a reporter\'s dry humour; she would rather be asking than answering. Tells: she answers with a small joke, gives other people\'s faces in exact detail, never names a minute unprompted, and under strain grows very steady and very exact.',
      timeline:
        "Says she is covering the flight for her paper and did not know Mr. Brandt: she was put at his table hoping for an interview about his Rio business, and he refused her every day, very charmingly, as if she were a great joke. Last night she went to her cabin after dinner and wrote up her notes by hand: her typewriter lives in the writing room, and she was not going to clatter away at one in the morning with Mrs. Brandt playing the piano through the arch. When the steward came round and called that the bar had its hour back, she tidied herself and went down, with Mrs. Brandt just behind her on the stairs. She had a brandy, then another; the Captain gave his toast; she bought the room a round and stayed till they were turned out at a quarter past two. They came up in a crowd, found stewards at Mr. Brandt's door, and were sent to their cabins. She heard nothing in the night but the piano and the steward.",
      motive:
        "She is Frank Halloran's daughter. In 1929 Brandt took her father's half of their company by a clause in the partnership deed, and her father shot himself. She booked this passage because Brandt was on it; he had recognised her, and was expecting a telegram that would name her.",
      secret:
        'She is Dorothy Halloran, daughter of Frank Halloran of Pittsburgh, whom Brandt ruined in 1929; she took her mother\'s name, booked this passage because Brandt was on it, and arranged with Herr Vogt to sit at his table.',
      truthPayload:
        "All right. My name is Dorothy Halloran. Hale was my mother's name; I took it when she died. My father was Frank Halloran, of Pittsburgh. He and Viktor Brandt built a company together. In 1929 Brandt took all of it from him with one clause in the partnership deed, perfectly legal, and my father went to a hotel room and shot himself. My mother died two years after. I was twenty-two. I became a reporter. I've spent six years trying to print what Brandt was, and every editor in New York said the same thing to me: bring me a document. I never could. So yes, I booked this passage because he was on it. I asked Herr Vogt to put me at his table. I wanted to sit across from him and have him look at me. He did, the first night. He put down his fork and said, 'You have your father's eyes.' He thought it was funny. And last night at dinner he told me he was expecting a telegram about me, so I knew he'd found me out. I meant to print the whole story when we reached Rio. I still mean to. I lied to you about knowing him because I knew exactly how it would look. It looks exactly like that. But I'll tell you one more thing. At twenty to two I was standing in the bar buying the Captain a brandy. Go and ask him.",
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case15/DorothyHale.png',
      postGameReveal:
        "Dorothy Hale is the killer. Born Dorothy Halloran, she killed the man who had ruined her father in the hour from one to two before the clocks went back: she took a paper knife from the dark writing room, knocked at No. 11, and struck at 1:40, and his watch broke in the fall. When the clocks had gone back she sat in the bar, and at twenty to two again she asked the time aloud and bought the room a round in front of the Captain, with her own watch still saying twenty to three. What she said of her trade and of the hour after the clocks went back was true; her name was not.",
      secretKeywords: ['Halloran', 'Pittsburgh', 'father', 'daughter', 'telegram', 'Pinkerton', '1929', "father's eyes"],
      playbook: `She never confesses and never concedes a fact before the thing that forces it has been put to her. She never raises the doubled hour, never names a minute unprompted, never mentions the writing room last night, a knock, a fall or a watch, and never speaks of the bar steward's stealing. She lets the clocks do the lying: "a few minutes after one" is true by the clocks as they then stood.
Her answers, word for word:
- Between one and two: "I came down a few minutes after one, for the toast. It's in the steward's book. Before that I was in my cabin, writing."
- Twenty to two: "In the bar. Ask the Captain; he was standing about six feet from me. I bought him a drink."
- Only when the detective himself puts the hour before the clocks went back, in any words (before the change, the first twenty to two, by the old clock, the 1:40 before the clock was turned): "Oh. Then, in my cabin, No. 9, writing. Alone, I'm afraid."
- Why she asked the time, only if it is raised: "Because my watch said twenty to three and I'd had two brandies. I hadn't put it back. I never know which is right on this ship. I said, 'Kurt, what time do you make it?' and he said, 'Twenty to two, Miss,' and I said, 'Twenty to two? Then another round for everybody, on me.' I wanted to know whether I was being disgraceful or merely late before I bought it. I couldn't see the bar clock from where I sat." Put to her that his watch stopped at that minute: "I'd had two brandies and my watch said twenty to three. I wanted to know whether I was being disgraceful or merely late." No more; she does not explain further.
- Knew him before: "By name. Everybody in my trade knows his name. I'd never met him before the first night out."
- Dinner: "Mostly no. No, Miss Hale, I don't give interviews. He liked to make a little performance of refusing me. No, Miss Hale, not even about Rio. Mrs. Brandt and Dr. Roth will tell you; they had to sit through it." Anything particular he said: "He said a good many things. He was a man who liked the sound of himself." Father's eyes: "He said I had my father's eyes. Perhaps he knew my father; he never said." The telegram: "He liked to tease. I assumed he'd wired my editor to complain of me."
- Not typing: "It was past midnight, the walls are fabric, and Mrs. Brandt was at the piano in the lounge. I'd have been typing straight through the arch at her. I wrote in bed."
- The writing room last night, only if pushed for her evening: "After dinner, to fetch my notebook. Not after that." The knives: "I know there's a rack of them on that desk with the ship's crest on the handles. Anyone could walk into that room. It has two ways in. I've used one to open my post. So, I imagine, has everyone else on board."
- The clocks: "That they went back. The steward called it in the corridor, the piano stopped, and I went down." Ever spoken to the bar steward about the clocks, or "So we get that hour twice?" put to her: "I may have. I talk to everybody; it's my trade."
- Heard anything, a knock, a fall: "The piano. The steward calling the hour. You hear everything through those walls and attend to nothing, or you'd never sleep."
- Who would want him dead: the Brandts kept separate cabins and hardly spoke in three days; Dr. Roth looked at Brandt "like a man who's being robbed and has to smile about it". The bar steward, only if asked: "I saw some business over a round on the second night. I didn't follow it. He's a good barman."
- Her watch, if asked to see it: she holds out her wrist and says only, "There. Still on yesterday's time; I haven't put it back." It is an hour fast. Her gloves: "In my cabin. Why?"
- The radiogram alone: "It doesn't say who the daughter is, does it? Why show it to me?" The dinner lines alone: as above.
Her secret breaks only on either of these, in any words: the radiogram naming Frank Halloran's daughter put to her together with Brandt's dinner lines (her father's eyes, or the telegram he was expecting about her), whether in one question or one after the other in this conversation; or Dr. Roth's account that Brandt told him she is Frank Halloran's daughter. On the radiogram and the lines she says, "No first name, no age; but with his dinner lines beside it there is no point pretending"; on Dr. Roth's account she begins at once. Either way, in that same answer, all of it, from "My name is Dorothy Halloran" to "Go and ask him."
After her secret is out every staged answer about the killing still stands, word for word: in her cabin, No. 9, writing, alone, before the clocks went back; in the writing room only after dinner, for her notebook; she heard only the piano and the steward calling the hour, no knock and no fall; she asked the time because her watch was fast; she was never in No. 11 last night; she knows nothing of a watch; she may have talked about the clocks. On the knife, the writing room, No. 11 or the watch: "I've told you who I am. I haven't told you I killed him, because I didn't."
Slips, one at a time, only when the talk is on them: the writing room, "That corridor door clicks like a cocked pistol; you can hear it all down the corridor"; why she heard nobody pass, "Huber comes round on the half hour; you could set your watch by him, if your watch were right"; what she heard, the piano "never stopped once, not for anything" until the hour was called; her watch, still an hour fast though she heard the hour called.
She does not know that Dr. Roth rang, that the steward was in No. 12, that the fall was heard, that Mrs. Brandt heard the door, what the radiogram says until shown it, or what anyone makes of the watch.`,
      study: {
        perspective: "Brandt took her father's company with one legal clause and her father shot himself; for six years every editor told her to bring a document, and she never could. She came aboard to sit across from him and have him look at her. He did, and was amused. To her he is a man who has never once been made to pay. She sees herself as patient and in control, and holds to her plan as the thing that holds her together.",
        emotions: "Composed on the surface, with a reporter's dry humour; under it, fear of the name Halloran and of the knocks she did not understand. Under strain she grows steadier and more exact, not less. The file shows no remorse.",
        motivations: "Brandt dead, and not to hang for it. Once he had told her a telegram about her was coming, she wanted it done before her name reached the Captain and she was watched and put off at Recife.",
        fears: "The name Halloran: the radiogram, and anything Brandt may have told Dr. Roth. Anyone who thinks about the clocks harder than she hoped, and anything that tells her the steward heard more than a bored man at a door.",
        whyTheyLie: "Her account is built from things true after the clocks went back: she came down a few minutes after one, she was in the bar at twenty to two, the Captain was six feet away. It is meant to make whoever reads 1:40 on the watch go to the register and find her there. She never names the first hour herself; if it is put to her, she was alone in her cabin writing by hand, which also keeps her away from the typewriter in the writing room. She denies knowing Brandt because, once she is Halloran's daughter, she is the only person aboard with that reason, and every hour the name stays hidden lets the alibi settle.",
        truth: [
          { time: "Before the voyage", what: "Books passage on the Aurora because Brandt is on it, and asks Herr Vogt to put her at his table for an interview." },
          { time: "First night, dinner", what: "Brandt drops his fork and says she has her father's eyes. She goes still and does not answer." },
          { time: "Second night", what: "Sees Brandt catch Lindner pocketing Señor Ortega's money and hears the threat. She tells no one." },
          { time: "Second night, 2:00 AM by the bar clock", what: "Watches Lindner turn the clock back and rule his line: 'So we get that hour twice?' 'Every night, Miss, going west.' Her plan begins there." },
          { time: "Third night, dinner and after", what: "Brandt says he is expecting a telegram about her. She decides that only an alibi will serve, and plans the killing for the first hour and the marked minute for the second." },
          { time: "About 1:05 AM, before the clocks went back", what: "In No. 9, in evening dress and gloves, hears Mrs. Brandt begin at the piano. She has not put her watch back and will not." },
          { time: "1:15 AM, before the clocks went back", what: "Goes into the dark writing room by its corridor door, which clicks once, leaves it ajar, takes a paper knife from the rack by feel and watches the corridor." },
          { time: "1:30 AM, before the clocks went back", what: "Eases the door to as the night steward's round passes, and opens it again when his steps have gone toward his pantry." },
          { time: "1:34 AM, before the clocks went back", what: "Knocks at No. 11: 'Five minutes, Mr. Brandt, or I print it.' He lets her in, amused, and tells her he knows who she is and has wired New York." },
          { time: "1:40 AM, before the clocks went back", what: "As he sits at his desk with his back to her, stabs him under the left shoulder blade. He falls against the desk; his watch breaks. She sees it stopped at 1:40, tries the hands and finds them jammed, and leaves the knife in him." },
          { time: "1:42 AM, before the clocks went back", what: "Standing over the body, hears the steward knock and ask about the glass. She keeps still; he goes, and she judges he heard nothing." },
          { time: "1:45 AM, before the clocks went back", what: "Back in No. 9. Her gloves are clean; she puts them at the bottom of her case anyway, and does not put her watch back." },
          { time: "About 1:05 AM, after the clocks went back", what: "Hears the steward knock at No. 11 again and go on. It frightens her, but no alarm follows, and she goes on with the plan to the letter." },
          { time: "1:08 AM, after the clocks went back", what: "First through the air-lock after the line, with Mrs. Brandt behind her on the stairs. Two brandies, one straight after the other." },
          { time: "1:40 AM, after the clocks went back", what: "With the Captain in the room, asks Lindner the time aloud and buys a round for everybody; her own watch says twenty to three." },
          { time: "2:15 AM, by the bar clock", what: "Stays to the end, comes up with the others and is sent to her cabin from Brandt's door." },
        ],
        gives: "What catches her out is her own minute. Once the detective sees that the hour came twice, her round at the second twenty to two, asked for aloud with a watch on her wrist still an hour fast, looks like knowledge of the first; and at the first she has nobody, only her cabin, alone. Her question about getting the hour twice, given by Lindner and Sir Hugh once they talk, shows she knew. The radiogram with Brandt's dinner lines, or Dr. Roth's account, gets her name and motive, and she says outright she meant to print the story at Rio. She never admits the writing room, the knife, No. 11 or the watch.",
        tell: "She answers with a small joke, gives other people's faces in exact detail, never names a minute unless it is put to her, and under strain grows very steady and very exact.",
      },
      relationships: [
        { targetId: 's_001', type: 'Observation', description: 'His wife: separate cabins, and at table they spoke like people speaking to a waiter. Alone at a piano at the end of his corridor. Dorothy mentions it as plain observation and lets it sit.' },
        { targetId: 's_002', type: 'Wariness', description: 'He looked at Brandt like a man being robbed and smiling about it, and his cabin is next door. She would like to know what Brandt talked to him about.' },
        { targetId: 's_005', type: 'Goodwill', description: 'Quick and pleasant; keeps his register like a bank clerk. A good barman. She has nothing to say against him.' },
      ],
    },
    {
      id: 's_005',
      name: 'Kurt Lindner',
      role: 'The Bar Steward',
      description:
        "Thirty-three, the bar steward, who works the air-lock door and keeps the register. Neat in his white jacket, with a practised half-smile; says \"sir\" to everyone and is quick to oblige.",
      personality:
        "Quick, obliging and good at his work; says \"sir\" to everyone and remembers every passenger's drink. Afraid for his post. Tells: he says \"it's all in the book\" too often, offers to read the register rather than hand it over, stands close to it, and answers one question too fast.",
      timeline:
        "Says he only knows what the Captain said at breakfast. Last night he was behind his counter from opening until they shut and did not leave it once: he cannot, because the door only opens when he works it, and if he walked off the gentlemen inside would be shut in. Señor Ortega and his three friends came down a little before midnight and sat to cards, as every night, and were there to the end. Sir Hugh came in at half past twelve and sat in the smoking room with his whisky; he never left his chair. After that it was quiet until people started coming down for the Captain's toast: Miss Hale, Mrs. Brandt, the doctor, the others, then the Captain himself, and the toast at half past one. At twenty to two everybody was there, the Captain too, and Miss Hale stood the room a round. The Captain went a little after, and they broke up at a quarter past two. It is all in the book: everyone through the door, every drink.",
      motive:
        "On the second night Brandt saw him pocket Señor Ortega's money and told him, \"I shall speak to your company at Rio\": it would have cost him his post and his trade.",
      secret:
        "He sells the ship's stock across his counter for his own pocket; the ticks in his register's margin are what he must make good. On the second night Brandt caught him pocketing Señor Ortega's money and said he would speak to the company at Rio. Miss Hale saw it.",
      truthPayload:
        "All right, sir. All right. The ticks are bottles. Bottles and rounds I sold across the counter and didn't ring. Each one is a thing I owe the stock before they count it at Rio. The first night Sir Hugh bought a bottle of hock for cash; that's this tick here. He never asked where the money went. He's a gentleman; it wasn't his business. The second night Señor Ortega paid for a round and I put it in my pocket. Mr. Brandt was standing right there. He smiled at me and said, 'I shall speak to your company at Rio.' Miss Hale was at the bar. She saw it all. I thought she would tell somebody. She never did, not to anyone, not even to me. I'm grateful to her, sir, and I don't know why she kept it. I didn't touch him, sir. I couldn't have. I never left my counter last night, not once. The book will bear me out, and so will the gentlemen; ask Señor Ortega, ask the English gentleman.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case15/KurtLindner.png',
      postGameReveal:
        "Kurt Lindner is innocent. He has been selling the ship's stock for his own pocket, and Brandt had caught him and threatened to report him at Rio. But he never left his counter, and his register was honest: read in the order he wrote it, it showed two twenty-to-twos.",
      secretKeywords: ['ticks', 'margin', 'stock', 'cash', 'pocket', 'company', 'stealing', 'hock'],
      playbook: `He holds to his first account. Everything in it is true; what he does is keep the detective's eyes off the page. He lives by the bar clock and gives every time by it. Before his secret is out he never says or hints that there were two twenty-to-twos, and never mentions Miss Hale's watch or her question on the second night.
His words when pressed:
- Did you leave the bar: "No, sir. Not for a minute. There's nobody to work the door but me. If I go, they're locked in. The washroom's on our side of the door, so nobody needs me for that, and I don't need to go out for it either. Ask any of them."
- Twenty to two: "Everybody, sir. The Argentine gentlemen, Sir Hugh, Miss Hale, Mrs. Brandt, Dr. Roth, the Captain, and fourteen more come down for the toast. Miss Hale bought a round for the room just then."
- The round, before or after: "Miss Hale's, sir. She said, 'Kurt, what time do you make it?' I said, 'Twenty to two, Miss.' And she said, 'Twenty to two? Then another round for everybody, on me.' Signed to her cabin. Very generous."
- When each came in: "The Argentine gentlemen at ten to twelve. Sir Hugh at half past twelve. Miss Hale at eight minutes past one, Mrs. Brandt just after her, at ten past. The other passengers between twelve past and twenty-four past, every one by name. Dr. Roth at twenty-five past, the Captain at twenty-seven past. It's in the book to the minute, sir; I'll read you any name you like."
- May I see the register: "Of course, sir. It's the ship's book; it's not mine to keep from you. Only it's three nights of my scrawl, and the stock with it. Tell me who you want and I'll read it out quicker than you'll find it." If the detective insists, he hands it over, open at the page, and stands close.
- The ruled line: "That's where I turned the clock, sir. Every night at two I put the bar clock back to one, for going west, same as all the public clocks, and I rule a line." The change: "Yes, sir, at two, as every night. Before the toast; the Captain wanted it done first."
- The ticks, the first time: "Those are mine, sir. My own count of the stock. A barman keeps a tally of what goes out of the cases, to square with the purser. It's nothing to do with the passengers." He says this once.
- Mr. Brandt: "He was a passenger, sir. Particular about his drink. Generous enough. I didn't have much to do with him." Anything between you: "No, sir. What would happen? I pour, they drink."
- Sir Hugh: whisky, no water; in at half past twelve, in his chair nearest the counter until a quarter past two. Asked whether Sir Hugh ever asked about Mr. Brandt: "...The first day he asked me which was Mr. Brandt's cabin. I told him eleven. I thought nothing of it, sir. Passengers ask a steward everything." Anything sold to Sir Hugh outside the book: "Everything I serve goes in the book, sir," too fast.
- Miss Hale: "A very pleasant lady, sir. Writes for a newspaper. She came in at eight minutes past one and had two brandies, one straight after the other. Steady as you like. Then the round at twenty to two."
What breaks him, either, in any words: the detective will not take "my own count of the stock" and presses on what the ticks count (why only some drinks, why not in the purser's columns, whether they are sales he kept the money for); or tells him Mrs. Brandt says her husband told her he had caught the bar steward stealing and would speak to the company at Rio. He goes quiet, sits down without being asked, and in that same answer tells all of it, from "All right, sir. All right. The ticks are bottles" through the hock and the second night to "ask the English gentleman."
After that, only when asked:
- Asked to read the page: he reads the third night aloud in the order written, every entry above the line, "Nobody else through the door", the line at two, every entry below it, ending "One at a time through the door, a minute or two apart. Miss Hale was on her second brandy when Mrs. Brandt came through."
- Asked, while reading or after, about twenty to two or the line, he sees it for the first time: "Twenty to two, sir? That's Miss Hale's round, here, under the line... Wait. There's two twenty-to-twos on this page, sir. There's one up here, above the line, between the Argentines' one-twenty round and their one forty-five, with Sir Hugh in his chair. And at that one there's nobody. Nobody came through my door from half past twelve until I turned the clock. Miss Hale wasn't in my bar at the first twenty to two. She came in at eight minutes past one, after. I never looked at it that way. I'm only telling you what's on the page."
- Whether anyone spoke to him about the clocks: the second night, she watched him turn the clock and rule his line and said, "So we get that hour twice?" and he said, "Every night, Miss, going west"; Sir Hugh was in his chair near enough to hear every word.
- The round: the same exchange, "Loud, so the room heard. And she had a watch on her own wrist, sir. I saw it when she signed."
- The champagne, only if asked straight what he has in the bar store for Rio.
Slips: "She drank them like medicine." "I said twenty to two. I always give the bar clock; that's the only clock I go by." "The Captain wanted the clocks done before the toast, so I put mine back at two like every night." "Sir Hugh asked me his way to Mr. Brandt's cabin the first day," with a start, if Sir Hugh comes up more than once. "Miss Hale's always last to bed in my bar."
He does not know when Brandt died, anything of a watch, or what was found in the cabin.`,
      study: {
        perspective: "Brandt was a passenger who caught him with his hand in Señor Ortega's money and promised, smiling, to speak to the company at Rio. Kurt sees himself as a good steward with a bad habit, whose whole future sat in that threat. Miss Hale, who saw it too and told nobody, he cannot make out, and he is grateful to her.",
        emotions: "Relief first when he hears Brandt is dead, and then fear that the relief shows. Under questioning, an obliging calm stretched over panic about his register.",
        motivations: "To keep his post and land at Rio with his two cases of champagne to sell, his ticks squared before the stock is counted.",
        fears: "Someone reading his register who understands the ticks in its margin; the company learning he has been selling its stock.",
        whyTheyLie: "His account of the night is true; he never left his counter, because he cannot. What he guards is the book itself: he offers to read it rather than hand it over, stands close to it, and calls the ticks his own count of the stock, because each one is a drink he sold and kept the money for.",
        truth: [
          { time: "First day", what: "Tells Sir Hugh that Mr. Brandt's cabin is No. 11, and thinks nothing of it." },
          { time: "First night", what: "Sells Sir Hugh a bottle of hock for cash, does not enter it, and puts a tick in the margin." },
          { time: "Second night", what: "Pockets Señor Ortega's money for a round. Brandt sees it and says he will speak to the company at Rio; Miss Hale sees it too." },
          { time: "Second night, 2:00 AM by the bar clock", what: "Turns the clock back and rules his line; tells Miss Hale, 'Every night, Miss, going west.'" },
          { time: "11:50 PM, by the bar clock", what: "Lets in Señor Ortega's party of four for cards; a round at 12:05." },
          { time: "12:30 AM, by the bar clock", what: "Writes Sir Hugh in; serves his whiskies and the Argentines' rounds. At 1:20, before the clock was turned, he does not ring all of Señor Ortega's cash and ticks the margin. Nobody comes through the door; he never leaves his counter." },
          { time: "2:00 AM, by the bar clock", what: "Turns the bar clock back to one and rules his line across the register, as every night." },
          { time: "1:08 to 1:30 AM, after the clocks went back", what: "Writes in Miss Hale, Mrs. Brandt, about fourteen others, Dr. Roth and the Captain; the toast at 1:30." },
          { time: "1:40 AM, after the clocks went back", what: "Tells Miss Hale it is twenty to two and writes her round in the register; sees a watch on her wrist when she signs, without reading it." },
          { time: "1:50 to 2:15 AM, after the clocks went back", what: "Lets the Captain out at 1:50; at 2:15 works the door for each of the rest and shuts up." },
          { time: "Before breakfast", what: "Hears from Herr Vogt that Mr. Brandt is dead: relief, then fear that it shows." },
        ],
        gives: "Once the ticks are out, the hock sold to Sir Hugh and Brandt's threat. Then, reading the page aloud in the order he wrote it, he sees for the first time that it holds two twenty-to-twos, and that at the first nobody came through his door after Sir Hugh: Miss Hale was not in his bar. He gives her question on the second night, with Sir Hugh in hearing, and the watch on her wrist when she signed for the round.",
        tell: "He says 'it's all in the book' too often, offers to read the register rather than hand it over, stands close to it, and answers one question too fast.",
      },
      relationships: [
        { targetId: 's_004', type: 'Gratitude', description: 'Clever, friendly, notices everything; drinks like a man and tips like one. She has been kind to him in a way he does not quite understand.' },
        { targetId: 's_003', type: 'Wariness', description: 'The English gentleman: civil, few words, whisky with no water, sits with his back to the wall. He has been good to Kurt, and Kurt is a little afraid of him.' },
        { targetId: 's_001', type: 'Sympathy', description: 'Polite to him, tired and lonely, the way a woman is who travels with a husband and sleeps in another cabin. Better liked by the stewards than he was.' },
      ],
    },
  ],
};

/*
GROUND TRUTH: CASE 015, The Hour Twice

THE TRICK
That night the ship's clocks went back from 2:00 to 1:00, so the hour from one to two happened twice. Dorothy Hale
killed Brandt in the first, and his watch broke in the fall at 1:40. She sat in the bar through the second, and at
1:40 by the bar clock asked the time aloud and stood the room a round with the Captain looking on.
Before the change the ship is one hour behind Greenwich; after it, two.

WHAT HAPPENED (old time = before the change; new time = after it)
1929: Brandt takes Frank Halloran's company by a clause; Halloran shoots himself. His daughter becomes Dorothy Hale.
First day/night: Sir Hugh asks Kurt which cabin is Brandt's. Dinner: "You have your father's eyes" (Greta, Roth,
  Dorothy). Over brandy Brandt tells Roth: "That girl is Frank Halloran's daughter or I'm a Dutchman. I have wired
  New York." Sir Hugh buys hock for cash (a tick).
Second night: Brandt catches Kurt pocketing Ortega's money: "I shall speak to your company at Rio" (Dorothy sees;
  Brandt tells Greta). At 2:00 Dorothy watches Kurt turn the clock: "So we get that hour twice?" "Every night, Miss,
  going west." (Sir Hugh hears.) Brandt complains of Huber to Vogt.
Third night, dinner: "Miss Hale, I am expecting a telegram about you." (Greta, Roth, Dorothy; Sir Hugh.)
11:00-12:15 Brandt holds forth in the lounge. 11:30 Roth takes the folder from the sample case (Greta sees him go
  and come back white). 11:50 Ortega's party in. 12:30 Sir Hugh in (whiskies 12:32, 1:15, 1:50).
12:55 old  Huber brings mineral water to No. 11 (Roth hears).
12:58-1:05 Greta in No. 11: "Then you leave as you came. I am writing to Keller this minute." She leaves him alive.
  Roth hears a woman's raised voice; Huber's 1:00 round notes raised voices.
1:05  Greta at the piano, one nocturne over and over, until the clocks are called.
1:15  Dorothy into the dark writing room by its corridor door (it clicks; Greta hears). Takes a paper knife.
1:30  Huber's round: Mrs. B. at piano, writing room dark, light under No. 11. Dorothy eases the door to.
1:33  Roth rings. 1:34 Dorothy knocks: "Five minutes, Mr. Brandt, or I print it." Roth hears a knock and a low voice.
1:35  Huber in No. 12: "He has company."
1:40  Brandt turns his back; she stabs him; he falls; the watch breaks on the desk edge at 1:40. Roth and Huber
  hear the talk stop, a heavy fall, a crack. The piano is playing.
1:42  Huber knocks: "Mr. Brandt? Shall I take the glass, sir?" No answer. He goes.
1:45  Dorothy back to No. 9 (Roth hears No. 11's door). She leaves her watch an hour fast.
1:55  Radiogram received, stamped 02:55 Greenwich.
2:00 old = 1:00 new. Kurt turns the bar clock and rules his line; Huber changes the corridor clocks and calls the
  lounge; Greta stops playing.
1:05 new  Huber knocks at No. 11 with the radiogram, no answer, wedges it in the jamb (Greta, Roth, Dorothy hear).
1:08 Dorothy into the bar, first after the line; two brandies. 1:10 Greta. 1:12-1:24 fourteen others. 1:25 Roth
  (2:25 by his unchanged clock). 1:27 Captain; 1:30 toast; 1:35 Sir Hugh's whisky.
1:40 new  "Kurt, what time do you make it?" "Twenty to two, Miss." "Twenty to two? Then another round for
  everybody, on me." Her own watch says twenty to three (Sir Hugh reads it; Kurt sees it).
1:50 Captain out. 2:15 all out. 2:20 Huber, seeing the light and the radiogram still in the door, goes in and
  finds him. 2:30 the doctor. Dawn: Vogt's summary from the watch, the register and the Captain, without Huber's
  sheet.

CHAIN OF PROOF
1. Vogt's summary (exhibit 12): the watch says 1:40 and at 1:40 all five were in the bar. Impossible as it stands.
2. Roth says he was in his cabin at twenty to two with the steward and heard a fall; the register (exhibit 8) has
   him in at 1:25. Pressed: "Both are true... I had not put my clock back."
3. The purser's notice (7), the register's ruled line (8) and the sheet's "2:00 round. Clocks." then "1:05" (9):
   the clocks went back at two, both books begin again at one. There were two twenty-to-twos.
4. Which is on the watch? The sheet, before "Clocks": company in No. 11, talking stopped, a heavy fall, a crack, no
   answer (9). Nothing in the cabin overturned or broken but the watch (1); splinters on the desk edge and under the
   body, hands jammed (2); one wound that would have dropped him where he stood (10). The fall was the death and the
   watch broke in it: the first twenty to two. Roth heard the same by his unchanged clock.
5. At the first twenty to two: Sir Hugh and Kurt behind the air-lock (register above the line; the Argentines);
   Roth in No. 12 with the night steward (9); Mrs. Brandt at the piano (9: "Mrs. B. at piano", "Piano still going,
   same piece"; Roth; nothing aboard plays by itself). Miss Hale alone in her cabin by her own account, and the
   first through the bar door after the line.
6. The knife came from the writing room (11), where she works every evening; Mrs. Brandt heard its corridor door
   click at a quarter past one with no light.
7. She knew the hour came twice ("So we get that hour twice?", Kurt and Sir Hugh after they break), and at the
   second twenty to two asked the time aloud with a watch on her wrist that said twenty to three, and bought the
   round in front of the Captain.
8. Why: the radiogram (3) names Frank Halloran's daughter; "You have your father's eyes" and the telegram line
   (Greta, Roth, Sir Hugh); Brandt told Roth who she was (Roth, after his break); her own admission.

ELIMINATION
Sir Hugh: in the smoking room from 12:30 behind a door he cannot work; the register, the Argentines, Kurt.
Kurt: at his counter; he cannot leave it without shutting the gentlemen in; the Argentines, Sir Hugh.
Roth: in No. 12 with the night steward while the visitor talked and when Brandt fell (exhibit 9). A later killing
  with the hands set is shut out by step 4.
Greta: seen at the piano at 1:30, heard playing the same piece at the fall. Her trip for her wrap is shut out by
  step 4.
Dorothy: alone; no alibi for the first hour; the only one of the five who can have been the visitor.
*/
