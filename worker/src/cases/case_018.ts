import { Scenario } from '../types';

export const CASE_018: Scenario = {
  id: 'case_018',
  title: 'Room Tone',
  era: 'Stage 4, Bywater Studios, New Orleans, Friday 13 November 2026',
  difficulty: 'Medium',
  introText: `Stage 4, Bywater Studios, New Orleans, Friday 13 November 2026: the finale of the cooking contest Last Plate Standing. The winner takes $250,000 and the head judge's own engraved chef's knife.

At 12:20:50 the showrunner held the clock for a lighting re-plot and called hands off; every camera on the floor was parked and capped. The head judge, Chef Marcel Devereux, went to his dressing room, as in every hold. At 12:44:30 the talent assistant called for help on the radio. Devereux was in his chair, stabbed once in the chest with the prize knife.

Every microphone on the stage was logged. Finalist Tasha Broussard's was muted for twenty minutes, and she says she was alone at her station.

The sergeant's papers are in the dressing room. Five will talk until the network's lawyers arrive at six.`,
  commonKnowledge:
    "Chef Marcel Devereux went to his dressing room at the start of a technical hold in the taping of the Last Plate Standing finale, and was found there at 12:44, stabbed once in the chest with the prize knife; nobody came into or went out of the building during the hold but the talent assistant. The sergeant's summary: the sound log has Chef Leclair's microphone live throughout, Mr. Castille's and Ms. Reyes's muted for about five minutes each, and Ms. Broussard's muted from 12:23:00 until 12:43:20; Ms. Broussard was alone at her station and has been asked not to leave. The network's lawyers arrive at six, and until then the five have agreed to answer a detective's questions.",
  summary:
    'New Orleans, 2026: the head judge of a television cooking contest is stabbed in his dressing room during a hold, while the sound department logs every microphone.',
  tags: ['#NewOrleans', '#CookingContest', '#Backstage'],
  crimeScene: {
    victimName: 'Chef Marcel Devereux',
    causeOfDeath: 'Stabbed once in the chest with the prize knife',
    location: 'His dressing room, dressing room 1, off the talent corridor of Stage 4, Bywater Studios, New Orleans',
    timeOfDeath: 'During the technical hold, after he went to his dressing room at the start of it. He was found there at 12:44.',
    clues: [
      `The body. Devereux in the chair at his dressing table. One stab wound, left chest, through the breast pocket; the prize knife still in it, handle wiped.\nMedical examiner, 1:05: "Seated when struck. Dead by about 12:34. I cannot put it closer."`,
      `In his breast pocket, pinned by the blade: a sheet torn from a judge's notepad, folded once. Green ink:\nM.\nTASHA — she is making the beurre blanc again. This one will hold. Do not say "broken." Say: "Glossy. It wants more lemon."\nANA — the cure is too sharp. Say "aggressive." Ask her about the salt.`,
      `His telephone: missed calls, Claude Arceneaux, 12:33 and 12:36.\nArceneaux, his lawyer: "He rang me at 12:23 about Monday's closing; Ms. Leclair had been served notice this morning. About 12:27 I heard a knock his end. He said, 'Someone's at the door. Claude, I'll call you back.' The call ended 12:27:20."`,
      `His microphone pack, on the dressing table, switched off.`,
      `In the basin, a side towel from his knife roll, wet and wrung out. The roll's other towel is dry; every slot full. The prize knife's stand: empty.`,
      `In his bag: an agreement selling Devereux Hospitality LLC, seven restaurants, to Calloway Restaurant Partners for $24,500,000, closing Monday 16 November. Clause 4: "The interest of the minority member, O. Leclair (49 percent), is redeemed at closing at book value ..."`,
      `The sound log, 12:20:40 to 12:44:30:\nChannel 1, Devereux: LIVE to 12:22:40, then OFF\nChannel 2, Leclair: LIVE throughout\nChannel 3, Castille: LIVE; MUTE 12:30:50 to 12:35:40\nChannel 4, Reyes: LIVE; MUTE 12:30:20 to 12:36:00\nChannel 5, Broussard: LIVE; MUTE 12:23:00 to 12:43:20\nKey: LIVE, pack on and sending; MUTE, wearer pressed mute, silence; OFF, pack off.\nThe sergeant's note: "Leclair live throughout; speech on her channel 12:31 to 12:35."`,
      `The channel sheets, as the sergeant copied them out; channels 2 and 5 in full. They print no speakers' names; [low] is quiet speech, [unclear] words the software could not make out.\nChannel 1, Devereux:\n12:22:10 "The shrimp, not the chicken. And knock when they want me, not before."\n12:22:14 "Yes, Chef."\nChannel 2, Leclair:\n12:21:40 "Lighting. Naturally. I'll be in my room."\n12:21:46 "Take your time."\n12:31:50 [low, unclear]\n12:32:40 [low, unclear]\n12:33:20 [low] "... forty thousand dollars ..."\n12:33:26 [low] "You what?"\n12:34:40 [low] "... say nothing."\n12:40:05 "Battery check, Chef."\n12:40:10 "Thank you, Priya. Is the lamp mended?"\nChannel 3, Castille:\n12:27:10 "No, no, the second season. The one with the eel."\n12:27:16 "That eel bit Marcel."\n12:30:40 "Back in five. Nature calls."\n12:35:50 "What did I miss?"\n12:41:05 "All yours, Priya."\nChannel 4, Reyes:\n12:26:52 "Are you serious?"\n12:27:04 "Is that allowed? Hey. Is that allowed?"\n12:27:07 [raised, unclear]\n12:42:10 "It's fine. It's on."\nChannel 5, Broussard:\n12:20:45 "No. No no no."\n12:20:58 [low] "... not now. Please not now."\n12:43:25 "Sorry. I'm sorry. It's on now."\nTalkback:\n12:20:50 WHITLOCK: "Hold the clock. Lighting re-plot. Finalists, hands off, step back from your stations."\n12:27:05 WHITLOCK: "No. The reveal goes after the break, not before."\n12:39:30 OKAFOR: "Five minutes, everybody. Priya, batteries."`,
      `Station 2, photographed at 1:15.\nOn the stove, a small pan of beurre blanc: smooth, glossy, finished. It was still warm when the police came.\nIn the bin under the station, a split beurre blanc, tipped out, cold.\nStuck to the shelf at eye level, a yellow sticky note in block capitals, in pencil: "REDUCE TO 2 TBSP. OFF THE HEAT. COLD BUTTER, SMALL CUBES, ONE AT A TIME. DON'T STOP WHISKING." Ms. Broussard's own recipe cards, beside it, are in a round blue hand.\nThe last frame the cameras recorded, at 12:20:40: the same stove, a pan of split sauce on it, Ms. Broussard with both hands over her face. The clock reads 24:20.`,
      `The judges' table, photographed at 1:20. Two chairs, facing the arch. Chef Leclair's place: a notepad, top sheet torn off; a green pen; her score sheet, in an upright green hand. Chef Devereux's: a blank notepad, a black pen.`,
      `Bea Okafor, floor manager: "Control room from 12:22 with Dana, the lighting director, Lou and three others. Nobody left till Jonah's call. Nobody touched a lamp on the floor."\nJonah Pruitt, talent assistant: "Walked Chef to his door; he gave me his lunch order and went in. Back through the tasting room, Chef Leclair in her chair."\nPriya Nair, sound assistant: "Batteries: Chef Leclair 12:40, in her chair; Remy 12:41, craft table; Ms. Reyes 12:42; Ms. Broussard 12:43, muted."\nSam Tran and Curtis Hebert, camera operators, at the craft table with Remy: "A couple of minutes into the hold Gil Navarro went into the set through the gap. Nobody came out till about half past: Ms. Reyes. She looked over at us and went off toward the restrooms. Remy went that way too, back in five; she went back in just after. Gil came out about twenty to one. The gap's the only way off the set on our side."\nGil Navarro, culinary producer, in pencil block capitals: "I WAS ON THE FLOOR DURING THE HOLD. ON ADVICE I WILL SAY NOTHING MORE."\nStage door: "J. Pruitt out 12:23, in 12:43. Nobody else."`,
    ],
    backgroundStory:
      "Stage 4, Bywater Studios, New Orleans, Friday 13 November 2026: the taping of the finale of the television cooking contest Last Plate Standing, season five. Two finalists cook for sixty minutes on a theme announced five minutes before; two judges taste; the winner takes $250,000 and the head judge's own chef's knife, engraved. The building: Stage 4 is one building. During taping the stage door, on the south side, is the only way in or out; a guard, Earl Dupree, sits at it and logs everyone. The elephant door is shut. The fire exit at the far end of the talent corridor is alarmed. The craft table is just inside the stage door, outside the walls of the set; from it you cannot see the cook stations, the archway or the tasting room. The kitchen set is walled on all sides, with the robotic cameras hanging from the grid above it; the only ways on or off it are the gap in the south wall, which faces the craft table, and the archway. Station 1 (Ana Reyes) is on the west side and station 2 (Tasha Broussard) on the east, facing each other across the floor; the pantry, with its fridge, is in the north-west corner. The archway, in the north-east corner, leads to the tasting room, where the judges' table stands with two chairs facing the arch; the show clock hangs over the arch on the kitchen side. From station 2 you can see through the arch to the judges' table and both chairs, and from the table you can see station 2; from station 1 you can see neither the arch nor the table. The back passage runs behind the north wall of the set, from the crew restrooms behind the pantry to a second opening into the tasting room: anyone who goes round the back from the gap can reach either without crossing the kitchen. The talent door leads from the tasting room to the talent corridor: dressing room 1 (Chef Devereux), dressing room 2 (Chef Leclair), dressing room 3 (Mr. Castille), the finalists' room, the talent restrooms and the fire exit. No camera covers the corridor. With the talent door shut, nothing in the dressing rooms can be heard from the tasting room. Dressing-room doors close and lock by themselves; from the corridor they open only with the room's own key card or the talent assistant's master card, and the locks keep no record. The control room is upstairs on the west side and has no window on the floor. Microphones: each judge, the host and both finalists wear a small microphone and a pack all day, fitted by the sound assistant at call. A pack has a mute button, meant for the restroom. The sound mixer's log shows every pack as live, muted or off, to the second, and the sound department's software prints a sheet of what is said on each channel. What carries: the extractor hoods over both stations run all through a hold; ordinary speech at the judges' table cannot be heard at either station, nor ordinary speech at a station at the table or at the other station; a raised voice carries across the kitchen from station to station, but not into the tasting room and not out to the craft table. Talkback is the control room's intercom, heard on crew headsets; some calls also go out on the floor loudspeaker, which everyone on the floor and at the craft table hears. Cameras: robotic, run from the control room, with two operators, Sam Tran and Curtis Hebert, working the floor with handheld cameras. Telephones: talent and finalists hand in their telephones and watches at call, and they are locked in the dressing rooms until wrap; crew keep theirs. Hands off: when the showrunner holds the clock, both finalists step back from their stations and touch nothing until it restarts. The prize knife is Chef Devereux's own, engraved for the winner; he keeps it in his dressing room until the presentation, at the morning's rehearsal he showed it to the camera and took it back to his room. The people: Chef Marcel Devereux, 58, the dead man, head judge and an executive producer of the show, chef and owner of the seven Devereux restaurants; Chef Odette Leclair, 54, the second judge, executive chef of the Devereux restaurants, his business partner and his wife until 2014, who keeps the judges' notes; Dana Whitlock, 45, the showrunner and executive producer; Tasha Broussard, 29, finalist, a line cook from the Seventh Ward; Remy Castille, 41, the host for all five seasons; Ana Reyes, 33, finalist, a sous-chef at Maison Devereux until 2021. Others, not suspects: Gil Navarro, culinary producer; Jonah Pruitt, talent assistant; Bea Okafor, floor manager; Lou Benoit, sound mixer; Priya Nair, sound assistant; Sam Tran and Curtis Hebert, camera operators; Earl Dupree, the guard at the stage door; Claude Arceneaux, Chef Devereux's lawyer. It is known on the set that Chef Devereux was hard on Ms. Broussard's cooking on camera all season, that Ms. Reyes once worked for him and was dismissed, and that there has been talk of a new host next season. The day, as all of them know it: crew call was at 6:30. Hair, makeup and wardrobe broke at 11:30 and left the building, due back at two for the presentation; catering is a truck outside. The theme, citrus, was announced at 11:40, and the final cook began at 11:45 with sixty minutes on the clock. From 12:12 to 12:17 the two judges walked the stations and tasted. At about 12:18 Ms. Broussard's beurre blanc split. At 12:20:50 Ms. Whitlock held the clock, at 24:10, for a lighting re-plot, and called hands off; twenty seconds later she had the cameras stood down, and every camera on the floor swung to its park position and was capped. The floor manager was called up to the control room. Chef Devereux then got up from the judges' table and the talent assistant walked him to his dressing room, as in every hold. During the hold, as each of them told the sergeant: Ms. Whitlock was in the control room; Mr. Castille was at the craft table with the two camera operators and the sound assistant; the two finalists were at their stations; Chef Leclair was in the tasting room. At 12:39:30 the floor manager called five minutes, and the sound assistant went round checking packs. At 12:44:30 the talent assistant called on the radio: \"I need somebody. I need somebody in Chef's room right now.\" Everyone came to the talent corridor. He said: \"He's got the knife in him. The prize knife.\" Ms. Whitlock said: \"Nobody goes in. Bea, call 911 and lock the stage door.\" Nobody went in. The police came at 12:58 and sealed the stage; a sergeant took statements from the crew and collected the sound department's log and sheets. Prints, swabs and everyone's clothes have gone to the laboratory; nothing shows to the eye, and nothing comes back tonight. The sergeant's summary, which all five have been told: Chef Devereux went to his dressing room at the start of a technical hold and was found there at 12:44, stabbed once in the chest with the prize knife. Nobody came into or went out of the building during the hold but the talent assistant. The sound log has Chef Leclair's microphone live throughout. Mr. Castille's and Ms. Reyes's microphones were muted for about five minutes each. Ms. Broussard's was muted from 12:23:00 until 12:43:20. Ms. Broussard was alone at her station and has been asked not to leave. The network's lawyers arrive at six o'clock, and after that nobody will be talking; until then the five have agreed to answer a detective's questions. The raw sound and picture are sealed until the lawyers come; the detective has the printed log and sheets. The sergeant has set a folding table inside the door of Chef Devereux's dressing room with the sound department's printouts, photographs taken on the stage floor, and the statements. The sergeant's papers in full. They are not in the case file: its exhibits are his short copies, and none of what follows is printed there. From the full papers: The medical examiner's first note, 1:05: seated when struck; dead within a minute or two of the wound; the blood dark and tacky at 1:05; in his opinion dead at least ten minutes when found, so by about 12:34, and he cannot put it closer. The handle of the knife was wiped; no other injury; the door shows no force; his own key card lay on the dressing table; his pack was switched off with its wire unplugged. The note in his pocket was photographed where it is and read through the fold. Claude Arceneaux, the lawyer, telephoned the sergeant at 1:40; he rang Chef Devereux back at 12:33 and 12:36 and got no answer; on the 12:23 call he heard no voice but Chef Devereux's. The sale agreement: closing Monday 16 November 2026 at ten o'clock; clause 4 continues 'under section 9.2 of the Operating Agreement of 2014, on notice given no later than the last business day before closing'; clause 7: 'The Buyer will offer Ms. Leclair employment as executive chef on the terms in Schedule C.' The agreement gives no figure for the book value. The sound log is printed by the sound mixer, Lou Benoit. His note on it: LIVE means the pack is switched on and sending; MUTE means the wearer pressed the mute button, and he gets silence and a flag; OFF means the pack was switched off. He was in the control room for the hold and not listening to any channel. The sergeant's covering note also says: Castille and Reyes each dark about five minutes; Broussard dark 12:23:00 to 12:43:20. The channel sheets are the sound department's automatic log: one sheet per channel, speech only, each line timed, no speakers' names. Benoit's note at the head: the logger prints whatever speech a microphone picks up; whispers are printed only where the software can make out words; where it hears low speech and cannot, it prints [low, unclear], or [raised, unclear] for a raised voice too far off to make out. Talkback is logged on its own sheet; the floor loudspeaker is fed from the desk and gated out of the microphone channels. The lines the sergeant left out of his copy: channel 1, 12:21:40 \"Lighting. Naturally. I'll be in my room.\" and 12:21:46 \"Take your time.\"; channel 3, 12:22:15 \"Lighting. That's union for lunch.\" 12:22:20 \"Don't say lunch.\" 12:24:40 \"So I said, that's not a roux, that's a cry for help.\" 12:29:30 \"Curtis, you still owe me twenty from the semi-final.\" 12:29:34 \"Friday, Remy. I'll pay you Friday.\" 12:35:54 \"Curtis found his wallet.\" 12:41:00 \"Battery check, Remy.\"; channel 4, 12:42:05 \"Battery check.\"; talkback, 12:20:40 WHITLOCK: \"Stop record. Stand by to hold.\" 12:21:10 WHITLOCK: \"Stand the cameras down. All of them. Park and cap.\" 12:21:20 WHITLOCK: \"Bea, come up. I want to go through the back half.\" 12:24:30 WHITLOCK: \"The winner's walk is too long. Lose the second angle.\" 12:31:40 WHITLOCK: \"Then cut the recap to thirty seconds.\" 12:44:30 PRUITT (radio): \"I need somebody. I need somebody in Chef's room right now.\" Nothing else is on the sheets for the hold. At the judges' table, photographed at 1:20, Chef Leclair's score sheet is filled in for the earlier rounds, with nothing yet entered for the final. The floor manager's running order: 11:45:00 final cook, 60:00; 12:20:40 record stopped, stand by to hold (D.W.); 12:20:50 HOLD, lighting re-plot (D.W.), clock 24:10, hands off; 12:21:10 all cameras stood down by order D.W.; resume: none. The clock was never restarted. Bea Okafor's full statement: Dana called her up at 12:21:20; she was in the control room by 12:22 with Dana, the director, the technical director, the lighting director, Lou Benoit and the script supervisor, and they went through the back half of the show until Jonah's call at 12:44:30; nobody left that room, nobody went down to the floor, and nobody touched a lamp on it. Jonah Pruitt's: at the hold he walked Chef Devereux from the judges' table to his dressing room, as every hold; he was holding the talent door for him and not looking at the table. At his door Chef told him what he wanted for lunch and to knock when they wanted him, went in, and the door shut. Jonah came back through the tasting room (Chef Leclair in her chair at the judges' table), went out by the stage door to the catering truck, where the line was long, came back in at 12:43 with the tray, went through the tasting room again (Chef Leclair in her chair), knocked twice, got no answer, and opened with his master card. He did not go past the door. His card never left his lanyard. Priya Nair's: she fits the packs at call; in the hold she was at the craft table with Sam, Curtis and Remy; Remy stepped away at about half past for five minutes. When Bea called batteries she went round in channel order: Chef Leclair at 12:40, in her chair at the judges' table; Remy at 12:41 at the craft table; Ms. Reyes at 12:42 at station 1; Ms. Broussard at 12:43 at station 2, whose pack was muted; Priya told her and she switched it on. Sam Tran's and Curtis Hebert's: Remy was with them at the craft table from the start of the hold, and Priya until Bea called batteries. Gil Navarro was there too, on his telephone, and a couple of minutes in went into the set through the gap. Nobody came out through the gap until about half past, when the tall finalist, Ms. Reyes, came out, looked over at them and went off towards the restrooms; not long after, Remy said he was going to the bathroom and went that way too; he was back in about five minutes, and Ms. Reyes went back in through the gap just after. Nobody else came out until Gil Navarro, at about twenty to one, and he stood with them until the radio call. They can see the gap from the craft table, the only way off the set on that side; from the craft table they cannot see the stations or the tasting room. Gil Navarro would not be questioned; his written statement, in pencil block capitals, ends: 'UNTIL THE NETWORK'S COUNSEL IS HERE.' Earl Dupree's stage-door log: hair, makeup and wardrobe, four of them, out 11:32 for lunch, due back at two; from then until the police came at 12:58, J. Pruitt out 12:23, in 12:43, and nobody else in or out. The fire panel shows no alarm on the corridor exit today.",
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case18/Crimescene.png',
  killerId: 's_002',
  // The cold open, read by the narrator. Public facts only: nothing of the judges' table's chairs
  // or of anybody's jacket, and nothing that points at or away from anyone.
  opening: [
    {
      image: 'open/01-stage.png',
      caption: 'Stage 4. Bywater Studios. New Orleans.',
      say: 'New Orleans, November twenty twenty-six. On Stage 4, the finale of a television cooking contest: two finalists, sixty minutes, a quarter of a million dollars.',
    },
    {
      image: 'open/02-judge.png',
      caption: 'Marcel Devereux, head judge.',
      say: "Marcel Devereux was the head judge, and the name over seven restaurants. The winner would take his own chef's knife, engraved.",
    },
    {
      image: 'lineup',
      caption: 'Five on the stage.',
      say: 'Five will answer for this afternoon. A finalist. The second judge. The showrunner. The host. And the other finalist.',
    },
    {
      image: 'open/04-hold.png',
      caption: 'Hold the clock.',
      say: 'Just after twenty past twelve the showrunner held the clock. Hands off. Every camera swung to park and was capped. Devereux went to his dressing room, as in every hold.',
    },
    {
      image: 'open/05-radio.png',
      caption: 'A quarter to one. A call on the radio.',
      say: "At a quarter to one the talent assistant called on the radio. In the corridor he said: 'He's got the knife in him. The prize knife.'",
    },
    {
      image: 'open/06-log.png',
      caption: 'Every microphone, logged to the second.',
      say: "Every microphone on the stage is logged to the second. The network's lawyers come at six.",
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'Until then, detective, they will talk.',
    },
  ],
  // One place to walk: Chef Devereux's dressing room. The sergeant's folding table stands inside
  // the door with the log, the sheets and the statements; the photographs of station 2 and of the
  // judges' table are taped to the wall above it. Exhibits 2 (the note) and 4 (the pack) have no
  // hotspot. Yaw and pitch are measured on the finished panorama.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: -35, pitch: -6 },
    greeting: "Chef Devereux's dressing room, boss. The sergeant's folding table is just inside the door. Look around, or ask me.",
    hotspots: [
      {
        clue: 0,
        yaw: -37,
        pitch: 3,
        label: 'Chef Devereux',
        line: "Chef Devereux, boss, in the chair at his dressing table. Stabbed once, through the breast pocket; the knife's still in him.",
        photo: 'scene/clue-1.png',
      },
      {
        clue: 2,
        yaw: -62,
        pitch: -6,
        label: 'His telephone',
        line: "His telephone, boss, locked. Two missed calls from Claude Arceneaux, 12:33 and 12:36. The lawyer's statement is in the case file.",
        photo: 'scene/clue-3.png',
      },
      {
        clue: 4,
        yaw: 41,
        pitch: -1,
        label: 'The basin',
        line: "A towel from his knife roll in the basin, boss, wet and wrung out. And the prize knife's stand, empty.",
        photo: 'scene/clue-5.png',
      },
      {
        clue: 5,
        yaw: 64,
        pitch: -11,
        label: 'His bag',
        line: "A sale agreement, boss, in his bag on the couch. It's in the case file.",
        photo: 'scene/clue-6.png',
        unread: true,
      },
      {
        clue: 6,
        yaw: -124,
        pitch: -21,
        label: 'Sound log',
        line: "The sound log for the hold, boss, on the folding table. It's in the case file.",
        photo: 'scene/clue-7.png',
        unread: true,
      },
      {
        clue: 7,
        yaw: -100,
        pitch: -15,
        label: 'Channel sheets',
        line: "The channel sheets for the hold, boss, a sheet for each microphone and one for talkback. They're in the case file.",
        photo: 'scene/clue-8.png',
        unread: true,
      },
      {
        clue: 8,
        yaw: -118,
        pitch: 18,
        label: 'Photographs of station 2',
        line: 'Station 2 at 1:15, boss: glossy sauce on the stove, split sauce in the bin, a sticky note. Plus the cameras\' last frame.',
        photo: 'scene/clue-9.png',
      },
      {
        clue: 9,
        yaw: -83,
        pitch: 17,
        label: "Photograph of the judges' table",
        line: "The judges' table at 1:20, boss. Chef Leclair's notepad has its top sheet torn off; a green pen. Chef Devereux's pad is blank.",
        photo: 'scene/clue-10.png',
      },
      {
        clue: 10,
        yaw: -81,
        pitch: -9,
        label: 'Statements and logs',
        line: "The statements the sergeant took, boss, on the folding table. They're in the case file.",
        photo: 'scene/clue-11.png',
        unread: true,
      },
    ],
    extras: [
      { name: 'The dressing table and the mirror', detail: "A long built-in dressing table along the far wall, with a wide mirror framed in lit bulbs above it. On it, besides what I've shown you, his key card, his microphone pack, a box of tissues, a comb, a glass of water and a makeup sponge. Nothing more about it that helps." },
      { name: 'The chair', detail: "A high-backed black leather swivel chair at the middle of the dressing table, with Chef Devereux in it: that's part of him, boss, as I told you. Nothing more about it that helps." },
      { name: 'His key card', detail: 'His own key card, a plain white card, on the dressing table. Nothing about it that helps.' },
      { name: 'His microphone pack', detail: "His microphone pack, on the dressing table beside the telephone, switched off, its wire unplugged. It's logged in the case file, boss." },
      { name: 'The note in his pocket', detail: "There's a note in his breast pocket, boss. It's logged in the case file for you to read." },
      { name: 'The knife roll and the stand', detail: 'His knife roll lies open on the dressing table, every slot full, with its other side towel in it, dry; beside it the stand for the prize knife, empty. Nothing more about them that helps.' },
      { name: 'The basin', detail: 'A small white basin on a pedestal in the corner, with a mirror tile and a soap pump above it. Apart from the towel in it, nothing about it that helps.' },
      { name: 'The door and its lock', detail: "The only door, a plain gray door in the left wall. It closes and locks by itself; from the corridor it opens only with this room's key card or the talent assistant's master card. It shows no force, and the lock keeps no record of cards." },
      { name: 'The talent corridor', detail: "Outside the door, the talent corridor: the other dressing rooms, the finalists' room and the talent restrooms along it, the fire exit at the far end, and the talent door to the tasting room. No camera covers it. The fire exit is alarmed, and the fire panel shows no alarm on it today. Nothing else out there that helps." },
      { name: 'His bag', detail: "His tan leather holdall, open on the couch. Apart from the agreement, nothing in it that helps." },
      { name: 'The couch', detail: 'A worn two-seat leather couch against the right wall, with a gray throw on one arm and his bag on it. Nothing more about it that helps.' },
      { name: 'The clothes rail', detail: "A rail on the back wall with a spare set of chef's whites in a dry-cleaner's bag, his street clothes on hangers and a pair of loafers underneath. Nothing about them that helps." },
      { name: 'The small fridge', detail: 'A small fridge in the back corner, with a bowl of lemons and some bottled water on top. Nothing in it or on it that helps.' },
      { name: 'The folding table', detail: "The sergeant's folding table, just inside the door along the left wall, with the sound log, the channel sheets and the statements on it, and the photographs taped to the wall above it. Apart from those, nothing on it that helps." },
      { name: 'The walls', detail: 'Plain greige walls, scuffed at chair height, a framed abstract print over the couch, and no window. Apart from the photographs, nothing on the walls that helps.' },
      { name: 'The lights', detail: 'The bulbs round the mirror and one ceiling light, all on. Nothing about them that helps.' },
      { name: "A jacket at the judges' table or on a chair, anybody's jacket, or where a microphone is worn", detail: "The photograph of the judges' table was taken at 1:20, long after the hold: it shows the table and what lies on it, boss, and nothing of what anybody wore or where a jacket was during the hold. Never say whether a jacket is or is not in it. Where a microphone is fitted isn't in this room either. Those are for the people." },
      { name: 'The floor', detail: 'Gray carpet, worn in a path, with a dark red and indigo rug in the middle. Nothing on the floor that helps.' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_018-q4vbn.mp3', cues: [0,11.71,22.54,33.85,42.75] },
    panels: [
      {
        image: 'finale/q4vbn-1.png',
        caption: 'Five years of his palate.',
        say: 'Since 2021 Marcel Devereux could not taste. Odette Leclair tasted for him, and in every hold took him his lines, leaving her jacket, with her microphone sewn in it, on her chair.',
      },
      {
        image: 'finale/q4vbn-2.png',
        caption: 'Book value, on Monday.',
        say: 'That morning he served her notice: the restaurants sold on Monday, her share bought out at book value. Four hundred and twelve thousand dollars, of twenty-four million.',
      },
      {
        image: 'finale/q4vbn-3.png',
        caption: 'A knock at twelve twenty-seven.',
        say: "She wrote his lines after the new sauce went on, hung her jacket on her chair, and knocked at his door. 'You'll say nothing. You never have.' She took the prize knife from its stand.",
      },
      {
        image: 'finale/q4vbn-4.png',
        caption: 'Whispers at an empty chair.',
        say: 'While she was gone, Remy and Ana whispered beside her empty chair, and her microphone took down their words. At twelve thirty-eight she was back, jacket on.',
      },
      {
        image: 'finale/q4vbn-5.png',
        caption: 'Live, and worn by nobody.',
        say: 'The only microphone that never went quiet was the only one nobody was wearing. Her note in his pocket put her at his door. Only Odette Leclair.',
      },
    ],
  },
  // The partner's one question, from the draft's "Order of opening": it comes only after Remy or
  // Ana has admitted the talk at the judges' table. Conan is given nothing else of the solution.
  partnerQuestion: {
    when: "Mr. Castille or Ms. Reyes has actually told the detective that the two of them talked at the judges' table during the hold; a denial or a refusal to talk about it does not count",
    ask: "Whose voice does a microphone record: its wearer's, or whoever is standing beside it?",
  },
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "For five years Chef Odette Leclair had been Marcel Devereux's palate, tasting every plate for a man who had lost taste and smell in March 2021. On the morning of the finale he had her served, in the makeup chair, with notice that his seven restaurants would be sold on Monday for $24.5 million and her 49 percent bought out at book value, $412,000. In the hold she did what she did in every hold: she left her jacket, with her judge's microphone sewn into it, on the back of her chair, and went down the talent corridor with his tasting lines. She knocked at his door at 12:27, raised the notice, heard him tell her she would say nothing because she never had, and at 12:30 drove the prize knife through his breast pocket and the note in it. She was back in her chair, jacket on, at 12:38:20. Her microphone never went quiet, and while she was away it took down the whispers of Remy Castille and Ana Reyes, who met beside her empty chair over a leaked theme and a bet. The other secrets of the afternoon, Dana Whitlock's invented re-plot and Gil Navarro rebuilding Tasha Broussard's split sauce, left the innocent finalist with a dark microphone and no alibi she dared give.",
    victim: {
      who: "Chef Marcel Devereux, 58: head judge and an executive producer of Last Plate Standing, and the chef and owner whose name is over the seven Devereux restaurants. Since a virus in March 2021 he could neither taste nor smell, and only Odette and his doctor knew. He was hard on Tasha Broussard's food on camera all season, had dismissed Ana Reyes for saying aloud what his palate had become, had pushed the network to replace Remy Castille, and was quietly leaving Dana Whitlock's show.",
      perspective: "He saw the people round him as fixtures of a career he was closing out. Odette was the palate he had used for five years and, as he told her in his room, a woman who would say nothing because she never had; he believed that Calloway keeping her on as executive chef kept her tongue as well. He had the notice served on her in the makeup chair because there she could not make a scene. The hold he took as a nuisance ('Lighting. Naturally.') and a chance to ring his lawyer about Monday.",
      emotions: "Cold and sure of himself to the end. When she named the figure he answered that it was what the paper said and that she had signed it, and when she spoke of five years on her tongue: 'On my name. You tasted. I was the chef.'",
      motivations: "To get out with the name intact: the restaurants sold to Calloway Restaurant Partners on Monday, his partner's share redeemed at book value under the 2014 agreement, and himself off to a travel program on another network, with no sixth season of the show.",
      fears: "That anyone would learn he could not taste. He burned her notes after each taping, never spoke about a plate before her pen moved, and dismissed the one cook who said it to his face. What he did not fear, because she had never once done it, was Odette speaking.",
      lastHours: "At 8:10 AM the notice of redemption is handed to Odette in the makeup chair; he does not speak of it. At the rehearsal, at about ten, he shows the prize knife to the camera and takes it back to his room. From 12:12 to 12:17 he walks the stations with Odette and says nothing until her pen has moved. At 12:21:40, with the cameras capped, he gets up from the judges' table: 'Lighting. Naturally. I'll be in my room.' At 12:22:10 he gives Jonah Pruitt his lunch order at his door and tells him to knock when they want him, not before; at 12:22:40 he switches his pack off. At 12:23 he rings Claude Arceneaux about Monday's closing. At about 12:27 there is a knock; he ends the call at 12:27:20 and lets Odette in. He reads her note, folds it into his breast pocket, and tells her she will say nothing. At 12:30, seated and turned back to the mirror, he is stabbed once with the prize knife. He is dead by about 12:34; his lawyer's calls at 12:33 and 12:36 go unanswered, and Jonah finds him at 12:44.",
      holds: [
        { over: "s_001", what: "He was the judge who took her cooking apart on camera for ten weeks and never once looked at her off it, and his verdict stood between her and the $250,000 that would clear the $31,000 lien on her mother's house. She did not know that his verdicts were Odette's." },
        { over: "s_002", what: "Everything. The 2014 agreement, signed at the divorce when there were two restaurants, let him redeem her 49 percent at book value on a sale, and he had used it: $412,000 of $24.5 million, closing Monday. And he counted on her silence, since she could not say what he could not taste without owning five years of tasting for him." },
        { over: "s_003", what: "He was the show's head judge and one of its executive producers, and on Tuesday 10 November he had told her he was leaving for a travel program on another network: no sixth season. She had told nobody." },
        { over: "s_004", what: "Last month, before he had his travel offer, he pushed the network to replace Remy and called him 'a game-show haircut'; the network asked Dana for a shortlist of new hosts." },
        { over: "s_005", what: "He dismissed her from Maison Devereux in 2021 for insubordination, after she said in front of the line that the brown butter he had passed was off and asked whether he could not taste it. And the knife she meant to win was his to hand over." },
      ],
    },
    evidence: [
      { meaning: "The time of death. Seated when struck and dead by about 12:34: the blow fell after the knock his lawyer heard at about 12:27, a window in which every person in the building but Odette is placed. The wiped handle shows a steady hand and points at nobody by itself.", points: ["s_002"] },
      { meaning: "Odette's tasting lines for him, in her green ink, torn from the pad at her place. They say the girl is making the beurre blanc again, which began only when Gil Navarro came to station 2 and Tasha muted at 12:23:00, after Marcel was in his room: so the note was not slid to him as he got up, as Odette says, but carried to his door. A judge's lines written out for the head judge are also half of what breaks her secret; Ana's story of the brown butter is the other half.", points: ["s_002", "s_001", "s_005"] },
      { meaning: "The knock. Someone came to his door at about 12:27 and he ended the call at 12:27:20 to open it; he never rang back. Once Dana's text or camera 6 has forced her to his door, Odette owns the knock as hers. Everyone else is placed at that minute.", points: ["s_002"] },
      { meaning: "He switched it off himself at 12:22:40, alone in his room, which is where his channel ends. Nothing said in the dressing room is on any sheet: 'It's me' at his door is not on Odette's channel because her microphone was in her jacket at the judges' table.", points: [] },
      { meaning: "The clean-up, done with what lay to hand: the prize knife from its stand beside his knife roll, and one of his own side towels to wipe the handle, rinsed and left wet in the basin because wet it could not go back in the roll. Nothing shows anyone came armed, and it names nobody.", points: [] },
      { meaning: "The motive. Clause 4 redeems the minority member, O. Leclair, at book value at Monday's closing. Once her secret is out she gives the figure, $412,000 of $24.5 million, for restaurants worth what they are because of her tongue.", points: ["s_002"] },
      { meaning: "The trick and the false trail together. LIVE means only that a pack is on and sending, not that anyone is wearing it: Chef Leclair's channel is unbroken because her jacket sat on her chair. Tasha's twenty-minute mute, the whole case against her, is the start of the fix: Gil drew a finger across his throat and she pressed it at 12:23:00, the second that dates the new sauce. Remy's and Ana's five-minute mutes cover their meeting at the judges' table. Marcel's OFF at 12:22:40 puts him in his room.", points: ["s_001", "s_002", "s_004", "s_005"] },
      { meaning: "The sheets print voices with no names and cannot tell one from another. The whispers on channel 2 from 12:31:50 to 12:34:40 are Remy and Ana at Odette's chair, while both their packs were muted; Odette's own voice is on her channel at 12:21:46 and not again until 12:40:10. The same sheets place the others at 12:27: Ana calling across at 12:26:52 and 12:27:04, with Gil's raised reply at 12:27:07; Dana on talkback at 12:27:05; Remy and Curtis on the eel at 12:27:10. Channel 1 has Marcel at his door at 12:22:10.", points: ["s_002", "s_003", "s_004", "s_005"] },
      { meaning: "Tasha's secret, and her alibi. A split beurre blanc does not mend with hands off: the last frame at 12:20:40 shows the split sauce still in the pan, so the glossy one on the stove was made in the hold, and the sticky note in block capitals is not her round blue hand. It is Gil Navarro's, who rebuilt the sauce beside her on Dana's order; she never left the stove.", points: ["s_001", "s_003"] },
      { meaning: "The note's source: Odette's pad with its top sheet torn off, her green pen, her upright green hand on the score sheet. Marcel's pad is blank; he wrote nothing about anybody's food.", points: ["s_002"] },
      { meaning: "Everyone else placed. Bea Okafor puts Dana in the control room with six others from 12:22 to the radio call, and no lamp touched on the floor, which undoes the re-plot. Jonah Pruitt puts Marcel at his door and Odette in her chair when he passed back, before she left it. Priya Nair finds Odette in her chair at 12:40, after she had come back. Sam Tran and Curtis Hebert watched the gap: Gil in, Ana out at about half past, Remy away five minutes, Gil out at about twenty to one. Gil Navarro's silence hides the fix, not the murder. The stage door puts Jonah outside from 12:23 to 12:43.", points: ["s_002", "s_003", "s_004", "s_005"] },
    ],
    solution: {
      how: "Odette left the judges' table at 12:24:40 and hung her jacket on her chair as she did in every hold, so that her microphone went on sending from an empty seat. She went first to her own dressing room, then knocked at his at 12:27 with his lines for the tasting. Inside, after he told her she would say nothing, she took the prize knife from its stand and stabbed him once as he sat at the mirror at 12:30. She wiped the handle with a side towel from his roll, rinsed the towel and her hands, left at 12:37 and was in her chair with the jacket on at 12:38:20. The cameras had been capped since 12:21:10 for Dana's own reasons, nobody watched the tasting room, and the unbroken channel stood as her alibi.",
      why: "He was selling the restaurants she had built and tasted for and paying her off at book value, $412,000 of a $24.5 million sale, served on her in the makeup chair where she could not answer. When she asked what would happen if she said what he could not taste, he told her she would say nothing, because she never had. Nothing in the file shows she came armed: the knife was his, lying on its stand.",
      proof: [
        "Chef Leclair's channel is live throughout, the only one of the five without a gap (exhibit 7). But LIVE means a pack is on, not worn, and Dana and Remy, once open, put a judge's microphone under the left lapel of the jacket.",
        "Her channel carries whispering from 12:31:50 to 12:34:40, 'forty thousand dollars', 'You what?', 'say nothing' (exhibit 8), in the very minutes Remy's and Ana's packs were muted (exhibit 7). Tasha, once broken by the sauce or the sticky note with the last frame (exhibit 9), saw the two of them at the judges' table beside Odette's empty chair with her jacket on it. Remy and Ana, once broken, give the whole talk, beginning with 'Mind the jacket.' Her own voice is on the channel at 12:21:46 and next at 12:40:10. The live channel proves where the jacket was, not where she was.",
        "The note pinned in his pocket is in her green hand, from her pad (exhibits 2 and 10), and says the girl is making the beurre blanc again. Odette says she wrote it at the table and slid it to him as he got up.",
        "Marcel got up at 12:21:40 and was at his door at 12:22:10 (exhibit 8; Jonah Pruitt in exhibit 11). The new sauce began only when Gil came and Tasha muted at 12:23:00 (exhibit 7; Tasha once open; Ana once shown Tasha's account; Dana's text at 12:22:00 and camera 6, once Dana is broken by Tasha's account with Bea Okafor's statement in exhibit 11). So the note was carried to his door after he had gone. Shown Dana's text or camera 6, Odette admits she took it to his door, and says he was alive.",
        "At about 12:27 his lawyer heard a knock and Marcel never rang back; the calls at 12:33 and 12:36 went unanswered (exhibit 3). He was dead by about 12:34 (exhibit 1).",
        "At 12:27 everyone else is placed: Dana on talkback at 12:27:05 in a room with six others (exhibits 8 and 11); Remy on channel 3 at 12:27:10 with Curtis's voice beside his (exhibit 8); Ana calling across from station 1 at 12:27:04 (exhibit 8); Tasha at her stove with Gil (Tasha, Ana, Dana's camera 6); Jonah outside the building (exhibit 11). The gap was watched from the craft table and the arch lies past station 2, so nobody else reached the corridor. Hers is the only knock there can have been.",
        "The motive is the sale (exhibit 6). The note together with Ana's account of the brown butter breaks Odette's secret, and she gives the five years of tasting for him and the figure, $412,000.",
        "The innocent are cleared. Dana was in the control room with six others from 12:22:00 to 12:44:30. Tasha was at her stove with Gil from 12:22:50 to 12:39:30, seen by Ana and on camera 6, and could not leave the set unseen. Ana was at station 1 until 12:30:20, on her own channel at 12:27:04, then at the table, and back at her station unmuted at 12:36:00. Remy was at the craft table on his own channel until 12:30:50 and again from 12:35:50, at the table between. None of them went through the talent door.",
      ],
    },
    continuity: [],
  },
  globalTimeline: [
    // ---- What everyone knows ----
    {
      time: 'Before today',
      description:
        "Stage 4, Bywater Studios, New Orleans, is one building. During taping the stage door, on the south side, is the only way in or out; a guard, Earl Dupree, sits at it and logs everyone. The elephant door is shut; the fire exit at the far end of the talent corridor is alarmed. The craft table is just inside the stage door, outside the walls of the set; from it you cannot see the cook stations, the archway or the tasting room. The kitchen set is walled on all sides, the robotic cameras hanging from the grid above it; the only ways on or off it are the gap in the south wall, which faces the craft table, and the archway. Station 1 (Ana Reyes) is on the west, station 2 (Tasha Broussard) on the east, facing each other; the pantry, with its fridge, is in the north-west corner. The archway in the north-east corner leads to the tasting room: the judges' table and two chairs, facing the arch. The show clock hangs over the arch on the kitchen side. From station 2 you can see through the arch to the judges' table and both chairs, and from the table you can see station 2; from station 1 you can see neither the arch nor the table. The back passage runs behind the north wall of the set, from the crew restrooms behind the pantry to a second opening into the tasting room: anyone who goes round the back from the gap can reach either without crossing the kitchen. The talent door leads from the tasting room to the talent corridor: dressing room 1 (Chef Devereux), 2 (Chef Leclair), 3 (Mr. Castille), the finalists' room, the talent restrooms and the fire exit. No camera covers the corridor. With the doors shut, nothing in a dressing room can be heard in the corridor or the tasting room. Dressing-room doors close and lock by themselves; from the corridor they open only with the room's own key card or the talent assistant's master card. Chef Devereux, Chef Leclair and Mr. Castille each have the card to their own room only; Jonah Pruitt has the master. The control room is upstairs on the west side, with no window on the floor.",
      witnesses: ['all'],
    },
    {
      time: 'Before today',
      description:
        "Each judge, the host and both finalists wear a small microphone and a pack all day, fitted by the sound assistant, Priya Nair, at call. A pack has a mute button, meant for the restroom. The sound mixer's log shows every pack as live, muted or off, to the second, and the sound department's software prints a sheet of what is said on each channel. The extractor hoods over both stations run all through a hold: ordinary speech at the judges' table cannot be heard at either station, nor ordinary speech at a station at the table or at the other station; a raised voice carries across the kitchen from station to station, but not into the tasting room and not out to the craft table. Talkback is the control room's intercom, heard on crew headsets; some calls also go out on the floor loudspeaker, heard on the floor and at the craft table. The cameras are robotic and run from the control room; two operators, Sam Tran and Curtis Hebert, work the floor with handheld cameras. Talent and finalists hand in their telephones and watches at call; they are locked in the dressing rooms until wrap. Crew keep theirs. The production's contact sheet lists a mobile number for everyone on the show, finalists included. Hands off: when the showrunner holds the clock, both finalists step back from their stations and touch nothing until it restarts. In every hold the talent assistant, Jonah Pruitt, walks Chef Devereux to his dressing room. The prize knife is Chef Devereux's own chef's knife, engraved for the winner; he keeps it in his dressing room until the presentation.",
      witnesses: ['all'],
    },
    {
      time: 'Before today',
      description:
        "The people: Chef Marcel Devereux, 58, head judge and an executive producer of the show, chef and owner of the seven Devereux restaurants; Chef Odette Leclair, 54, the second judge, executive chef of the Devereux restaurants, his business partner and his wife until 2014, who keeps the judges' notes; Dana Whitlock, 45, showrunner and executive producer; Tasha Broussard, 29, finalist, a line cook from the Seventh Ward; Remy Castille, 41, the host for all five seasons; Ana Reyes, 33, finalist, a sous-chef at Maison Devereux until 2021. Others: Gil Navarro, culinary producer; Jonah Pruitt, talent assistant; Bea Okafor, floor manager; Lou Benoit, sound mixer; Priya Nair, sound assistant; Sam Tran and Curtis Hebert, camera operators; Earl Dupree, the guard at the stage door; Claude Arceneaux, Chef Devereux's lawyer. It is known on the set that Chef Devereux was hard on Ms. Broussard's cooking on camera all season, that Ms. Reyes once worked for him and was dismissed, and that there has been talk of a new host next season.",
      witnesses: ['all'],
    },
    {
      time: '6:30 AM to 11:45',
      description:
        'Crew call at 6:30; talent and finalists hand in their telephones and watches. At about ten, the rehearsal: Chef Devereux shows the prize knife to the camera and takes it back to his room. Hair, makeup and wardrobe break at 11:30 and leave the building, due back at two for the presentation; catering is a truck outside. The theme, citrus, is announced at 11:40, and the final cook begins at 11:45 with sixty minutes on the clock.',
      witnesses: ['all'],
    },
    {
      time: '12:12 to 12:21:10',
      description:
        "From 12:12 to 12:17 the two judges walk the stations and taste. At about 12:18 Ms. Broussard's beurre blanc splits. At 12:20:50 Ms. Whitlock holds the clock at 24:10, on the floor loudspeaker: \"Hold the clock. Lighting re-plot. Finalists, hands off, step back from your stations.\" At 12:21:10, also on the loudspeaker: \"Stand the cameras down. All of them. Park and cap.\" Every camera on the floor swings to its park position and is capped. The floor manager is called up to the control room.",
      witnesses: ['all'],
    },
    {
      time: 'During the hold',
      description:
        "Chef Devereux gets up from the judges' table and the talent assistant walks him to his dressing room, as in every hold. As each of them later told the sergeant: Ms. Whitlock was in the control room; Mr. Castille at the craft table with the two camera operators and the sound assistant; the two finalists at their stations; Chef Leclair in the tasting room.",
      witnesses: ['all'],
    },
    {
      time: '12:39:30 to 12:58',
      description:
        "At 12:39:30 Bea Okafor on the floor loudspeaker: \"Five minutes, everybody. Priya, batteries.\" Priya goes round checking packs. At 12:44:30 Jonah Pruitt on the radio: \"I need somebody. I need somebody in Chef's room right now.\" Everyone comes to the talent corridor: Chef Leclair first, from the tasting room; then Ms. Broussard and Ms. Reyes through the arch; then Mr. Castille, Sam Tran, Curtis Hebert, Priya Nair and Gil Navarro; then Ms. Whitlock and Bea Okafor from upstairs. Jonah says: \"He's got the knife in him. The prize knife.\" Ms. Whitlock says: \"Nobody goes in. Bea, call 911 and lock the stage door.\" Nobody goes past the door of dressing room 1, and nobody goes in. The police come at 12:58 and seal the stage.",
      witnesses: ['all'],
    },
    {
      time: '12:44:30',
      description: 'In the talent corridor Chef Leclair, first there, is in her jacket.',
      witnesses: ['s_001', 's_002', 's_004', 's_005'],
    },
    {
      time: 'Since 12:58',
      description:
        "A sergeant takes statements from the crew and collects the sound department's log and sheets. All five give him the clothes they were wearing; prints, swabs and clothes go to the laboratory, and nothing comes back tonight. The sergeant's summary, told to all five: Chef Devereux went to his dressing room at the start of a technical hold and was found there at 12:44, stabbed once in the chest with the prize knife. Nobody came into or went out of the building during the hold but the talent assistant. The sound log has Chef Leclair's microphone live throughout. Mr. Castille's and Ms. Reyes's were muted for about five minutes each. Ms. Broussard's was muted from 12:23:00 until 12:43:20. Ms. Broussard was alone at her station and has been asked not to leave. Nobody has been told that anything is printed on Chef Leclair's sheet. The network's lawyers arrive at six; until then the five have agreed to answer a detective's questions. The raw sound and picture are sealed until the lawyers come. The police have watches, so since they came anyone can know the time; in the hold, talent and finalists had none, and the show clock stood at 24:10.",
      witnesses: ['all'],
    },
    // ---- Before today: private ----
    {
      time: 'Since March 2021',
      description:
        "A virus in March 2021 took Marcel's sense of smell and taste, and they never came back. Only Odette and his doctor know. For five years she has tasted everything that carries his name. On the show she tastes, then signals him: her pen laid flat on her score sheet means praise; two taps of the pen means fault. For anything longer she writes his lines in green ink on a sheet of her judge's pad and takes it to him in a hold. She will not brief him on a live microphone: a judge's microphone is under the left lapel of the jacket and its pack in a pocket sewn inside, so in every hold she hangs her jacket on the back of her chair and goes to him. Five seasons. To anyone who asks, the lamps are hot. After each taping he burned her notes.",
      witnesses: ['s_002'],
    },
    {
      time: 'March 2021',
      description:
        "At Maison Devereux, a week after Marcel came back from being ill, a pot of brown butter on Ana Reyes's station had turned. He had tasted from it and passed it. Ana, his sous-chef, said in front of the line: \"Chef, that butter's off. You can't taste that?\" Odette came, smelt it, and tipped it out without a word. That Friday Ana was dismissed for insubordination.",
      witnesses: ['s_002', 's_005'],
    },
    {
      time: 'March 2021',
      description: 'Odette knew Ana was right, and let him dismiss her. She is not proud of it.',
      witnesses: ['s_002'],
    },
    {
      time: 'March 2021, and since',
      description:
        "Ana smelt the turned butter across the pass; a minute before, Marcel had tasted from that pot and said, \"Perfect. Send it.\" Ever since she has thought something was wrong with his palate. She has watched every season of the show: he never speaks first about a plate; he waits for Odette's pen. Odette trained her.",
      witnesses: ['s_005'],
    },
    {
      time: '2014; Friday 8:10 AM',
      description:
        "The 2014 operating agreement, signed at the divorce when there were two restaurants, lets the majority member redeem the minority member at book value if the company is sold. At 8:10 this morning, in the makeup chair, a courier handed Odette a notice of redemption, the makeup artist watching: Devereux Hospitality is sold to Calloway Restaurant Partners for $24.5 million, closing Monday 16 November, and her 49 percent is redeemed at book value, $412,000. She put it in her bag in dressing room 2 and worked the morning. Marcel did not speak of it. He had it served there because there she could not make a scene. The judges are told the theme before the cook.",
      witnesses: ['s_002'],
    },
    {
      time: 'Before today',
      description:
        "Dana Whitlock knows the show inside out. In every hold for five seasons Odette Leclair has hung her jacket on her chair and gone off down the talent corridor; in an ordinary hold the wide camera stays up, and Dana has five seasons of footage of that jacket on that chair. She does not know why. A judge's microphone is in the jacket, under the left lapel; wardrobe sewed a pocket inside for the pack (she signed off the wardrobe). The sound logger cannot tell one voice from another: whatever a microphone hears goes on that channel's sheet. Last month, before Marcel had his travel offer, he pushed the network to replace Remy, and the network asked Dana for a shortlist. On Tuesday 10 November Marcel told her he was leaving the show for a travel program on another network: no sixth season. She has told nobody. She knows nothing of any sale of his restaurants, a leaked theme, a bet, or his sense of taste.",
      witnesses: ['s_003'],
    },
    {
      time: 'Before today',
      description:
        "Who knew the theme before 11:40: Dana Whitlock, Gil Navarro, both judges, and Remy Castille, whose host's script for the finale reached him on Wednesday morning.",
      witnesses: ['s_003', 's_004'],
    },
    {
      time: 'Before today',
      description:
        "Remy owes about $65,000: credit cards and a marker at a casino. Last month his agent told him the network had asked Dana for a shortlist of new hosts, and that Marcel had called him \"a game-show haircut\". On Monday he put $40,000 on Ana Reyes to win, at six to four, through his brother-in-law Dale's account on a betting site. On Wednesday morning his host's script for the finale reached him, with the theme: citrus. For five seasons he has watched Priya thread the judges' microphones under the lapel; he has always known it, though at half past twelve today he did not think of it. Odette sheds her jacket every hold, says the lights cook her: jacket on the chair, Odette gone. In five seasons he never once saw Marcel speak about a plate before Odette did something with her green pen. His own microphone is in his tie knot, the pack on his belt.",
      witnesses: ['s_004'],
    },
    {
      time: 'Wednesday 11 November, about 9 PM',
      description:
        "Remy telephoned Ana; her number is on the production's contact sheet. He said: \"It's citrus, cher. You never heard it from me.\" She said: \"I didn't ask you for that.\" He rang off. She had not asked. She practiced her citrus cure for two days.",
      witnesses: ['s_004', 's_005'],
    },
    {
      time: 'Before today',
      description:
        "Tasha's mother's house in the Seventh Ward has a tax lien of $31,000 on it; the prize is $250,000. For ten weeks Marcel took her food apart on camera (\"a hug from somebody who can't cook\") and off camera never once looked at her. Chef Odette once told her off camera, \"Salt in layers, not at the end.\" A finalist's microphone is on the apron bib and the pack on the apron strings at the back; Tasha does not know where a judge's goes. She knew nothing of the theme before 11:40.",
      witnesses: ['s_001'],
    },
    {
      time: 'Before today',
      description: "Ana's microphone is on her apron bib, the pack on her apron strings at the back. She does not know where a judge's microphone is fitted.",
      witnesses: ['s_005'],
    },
    // ---- Friday: the cook and the hold ----
    {
      time: '12:12 to 12:17',
      description:
        "At the judges' walk Chef Leclair tastes first at each station, and Chef Devereux says nothing until she has done something with her pen. She tastes Ms. Broussard's beurre blanc and nods, and Ms. Reyes's citrus cure.",
      witnesses: ['s_001', 's_002', 's_005'],
    },
    {
      time: '12:12 to 12:17',
      description: "Odette, tasting: Ana's citrus cure is too sharp; the girl's beurre blanc is good.",
      witnesses: ['s_002'],
    },
    {
      time: '12:18:30',
      description: "Tasha Broussard's beurre blanc splits. It is on every monitor in the control room, and can be seen from station 1 and through the arch from the judges' table.",
      witnesses: ['s_001', 's_002', 's_003', 's_005'],
    },
    {
      time: '12:18:30 to 12:21:10',
      description:
        "Tasha let the sauce boil, tried to bring it back and could not. At 12:20:45 she said, \"No. No no no.\" At the hold she stepped back and stood with her hands over her face, crying; at 12:20:58, low: \"Not now. Please not now.\" She did not watch the cameras go, did not see Chef Marcel get up or anyone at the judges' table, and heard nothing from the tasting room, then or at any time in the hold. She heard the three loudspeaker calls (the hold, the cameras, and later the five minutes) and nothing on talkback; she wears no headset. She did not notice anyone touch a lamp.",
      witnesses: ['s_001'],
    },
    {
      time: '12:18:30 to 12:22:50',
      description:
        "From her chair Odette saw the girl's sauce split through the arch; she let it boil. The girl stood crying from then until Gil came. At 12:21:10 the cameras swung to park and were capped while both judges were still in their chairs. At 12:21:40 Marcel got up and said to her, at ordinary pitch: \"Lighting. Naturally. I'll be in my room.\" At 12:21:46 she said: \"Take your time.\" Nobody at a station could hear either over the hoods. Jonah walked him out through the talent door. About 12:22:30 Jonah came back through the tasting room alone and went on through; she was in her chair, jacket on.",
      witnesses: ['s_002'],
    },
    {
      time: '12:18:30 to 12:22:00',
      description:
        "Dana saw the split on the monitors: twenty-six minutes left, the audience's favorite in pieces, Ana Reyes would win in a walk, and a walkover finale is a dead finale. At 12:20:40, on headsets only: \"Stop record. Stand by to hold.\" Then the hold and the camera order. There was no lighting fault; nothing was wrong with the lights. The lighting director went along with it and trimmed two lamps over station 1 from the desk; nobody touched a lamp on the floor. At 12:21:10, as the cameras were capped, the monitor wall showed both judges still in their chairs, Chef Leclair with her jacket on; that is the last Dana saw of the tasting room. She did not see Marcel get up. She kept one feed up on her own desk monitor, turned toward her and not recorded: camera 6, the overhead on station 2. Nobody else watched it. At 12:21:20, on headsets: \"Bea, come up. I want to go through the back half.\" It was to get the floor manager off the floor. Bea was in the room by 12:22:00, and at 12:22:00 Dana texted Gil Navarro: \"Stn 2. Fix her sauce. Kill her mic first.\"",
      witnesses: ['s_003'],
    },
    {
      time: '12:22:00 to 12:44:30',
      description:
        "Dana runs a notes meeting in the control room with the director, the technical director, the lighting director, Lou Benoit, the script supervisor and Bea Okafor; nobody leaves the room until Jonah's radio call at 12:44:30. Her lines on talkback: 12:24:30 \"The winner's walk is too long. Lose the second angle.\" 12:27:05 \"No. The reveal goes after the break, not before.\" 12:31:40 \"Then cut the recap to thirty seconds.\" At 12:39:30 Bea, beside her, calls five minutes on the floor loudspeaker. At 12:39:45 Gil texts her back: \"Done. It's holding.\" Both texts are on her telephone; she has not deleted them, because the carrier has them and so does Gil's telephone.",
      witnesses: ['s_003'],
    },
    {
      time: '12:21:10 to 12:39:30',
      description:
        "Camera 6 on Dana's desk monitor, picture only, no sound: station 2 from above and the floor between station 2 and the arch; not station 1, not the tasting room. From 12:21:10 Tasha stood with her hands over her face and touched nothing. At 12:22:50 Gil came into the picture, pointed at Tasha's pack and drew a finger across his throat; her hand went to the pack. The pan went in the bin and a new pan went on. At about 12:26 Gil was out of the picture for half a minute; Dana did not see where he went. At about 12:38 he took the whisk himself. At 12:39:30 he walked out of the picture; she did not see where he went. Tasha never left the stove. Nobody crossed the floor between station 2 and the arch in all that time.",
      witnesses: ['s_003'],
    },
    {
      time: '12:20:50 to 12:22:50',
      description: 'From the hold until Gil Navarro came, Tasha touched nothing at her stove.',
      witnesses: ['s_001', 's_003', 's_005'],
    },
    {
      time: '12:20:50 to 12:30:20',
      description:
        "Ana stepped back from station 1 at the hold and stood, hands off. She heard the hold and the camera order on the loudspeaker and saw every camera on the floor swing to park and be capped at 12:21:10. From station 1 she can see station 2 opposite but not the arch or the judges' table: she did not see Marcel get up or Jonah walk him off, and cannot say when either judge left the table. The hoods ran all through the hold; she heard nothing across the floor but a raised voice. Nobody came near her lights.",
      witnesses: ['s_005'],
    },
    {
      time: '12:22:50',
      description:
        "Gil Navarro comes to station 2. He says nothing; he points at Tasha's pack and draws a finger across his throat, and she puts her hand to the pack. Then the split sauce goes into the bin and a new pan goes on.",
      witnesses: ['s_001', 's_003', 's_005'],
    },
    {
      time: '12:22:50 to 12:39:30',
      description:
        "Gil came in through the gap in the set wall. Tasha pressed mute at once (the log says 12:23:00); only then did Gil speak: \"Dump it. Start again. Dana says fix it.\" Whatever the log says she muted, that is when he walked up. Only then did she touch anything: she tipped the split sauce into the bin and put a new pan on, with wine and shallots on a couple of minutes later. Gil wrote a yellow sticky note in block capitals and stuck it on her shelf: \"REDUCE TO 2 TBSP. OFF THE HEAT. COLD BUTTER, SMALL CUBES, ONE AT A TIME. DON'T STOP WHISKING.\" She never left the stove, and he was beside her the whole time but the half minute at the fridge. In the whole hold nobody came past her stove to the arch: to reach the arch from the floor you walk right by her.",
      witnesses: ['s_001'],
    },
    {
      time: '12:22:50 to 12:30:20',
      description:
        "Ana watched all of it from station 1: after the new pan went on, Gil stood over Tasha, talking and pointing, taking her through a new sauce. She heard nothing he said to her at her stove. Tasha stayed at the stove.",
      witnesses: ['s_005'],
    },
    {
      time: '12:22:50 to 12:24:40',
      description:
        "From her chair, through the arch, Odette saw Gil Navarro come to station 2, the girl put a hand to her pack, the pan go into the bin and a new pan go on. She heard nothing; the hoods were running. She did not see what made the girl reach for her pack. She understood they were going to save the girl's sauce: a judge judges what is on the plate. Between 12:23 and 12:24:30 she wrote Marcel's lines for the tasting in green ink and tore the sheet off: \"M. / TASHA — she is making the beurre blanc again. This one will hold. Do not say \"broken.\" Say: \"Glossy. It wants more lemon.\" / ANA — the cure is too sharp. Say \"aggressive.\" Ask her about the salt.\" At 12:24:40 she hung her jacket on the back of her chair and went through the talent door. She saw nobody. She went into her own dressing room, took the notice out of her bag, stood with it, and put it back.",
      witnesses: ['s_002'],
    },
    {
      time: 'About 12:26',
      description: 'Gil goes to the pantry fridge for butter, past the end of station 1, and is back at station 2 in half a minute. Tasha stays at the stove.',
      witnesses: ['s_001', 's_005'],
    },
    {
      time: '12:26:52 to 12:27:07',
      description:
        "Ana calls across the floor, meaning to be heard: \"Are you serious?\" and at 12:27:04: \"Is that allowed? Hey. Is that allowed?\" Gil calls back: \"Take it up with Dana, chef. Eyes on your own station.\"",
      witnesses: ['s_001', 's_005'],
    },
    {
      time: '12:20:50 to 12:30:50',
      description:
        "At the hold Remy walked out through the gap to the craft table and stood with Sam Tran, Curtis Hebert and Priya Nair. Gil Navarro was there, on his telephone; a couple of minutes into the hold he walked into the set through the gap. Soon after the hold began Jonah went out by the stage door with nothing in his hands. On Remy's own channel: 12:22:15 Remy: \"Lighting. That's union for lunch.\" 12:22:20 Sam: \"Don't say lunch.\" 12:24:40 Remy: \"So I said, that's not a roux, that's a cry for help.\" 12:27:10 Remy: \"No, no, the second season. The one with the eel.\" 12:27:16 Curtis: \"That eel bit Marcel.\" 12:29:30 Remy: \"Curtis, you still owe me twenty from the semi-final.\" 12:29:34 Curtis: \"Friday, Remy. I'll pay you Friday.\" He did not see Marcel get up; he heard the loudspeaker calls but cannot see the cameras from the craft table.",
      witnesses: ['s_004'],
    },
    // ---- The dressing room: only the killer ----
    {
      time: '12:22:40 to 12:27:20',
      description:
        "Marcel switched his pack off in his room at 12:22:40. Jonah went out by the stage door at 12:23. At 12:23 Marcel telephoned his lawyer, Claude Arceneaux, about Monday's closing. At about 12:27 there was a knock; Marcel said into the telephone, \"Someone's at the door. Claude, I'll call you back,\" and ended the call at 12:27:20 before he opened. Through the shut door nothing could be heard.",
      witnesses: [],
    },
    {
      time: '12:27',
      description:
        "Odette knocked at his door. She heard nothing through it before he opened. He opened. She: \"It's me.\" He: \"Come in. Shut the door.\" His microphone pack was on the dressing table, off. The prize knife lay on its stand beside his open knife roll. She does not know that he had been on the telephone or that anyone heard her knock.",
      witnesses: ['s_002'],
    },
    {
      time: '12:27 to 12:30',
      description:
        "In the room. She gave him the note; he read it, folded it once and put it in his breast pocket. She: \"Your lines. The girl's sauce will be right when it comes. Don't call it broken.\" She: \"I had your letter in the makeup chair. Four hundred and twelve thousand dollars.\" He: \"It's what the paper says. You signed it. Calloway keeps you on. You'll still cook, and you'll be paid.\" She: \"Twenty-four million, Marcel. On my tongue.\" He: \"On my name. You tasted. I was the chef.\" She: \"And if I say so? If I say what you can't taste?\" He: \"You'll say nothing. You never have. Monday, Odette. Don't make a scene.\"",
      witnesses: ['s_002'],
    },
    {
      time: '12:30',
      description:
        'He had turned back to the mirror, sitting. She took the prize knife from its stand and drove it into his chest, through the breast pocket and the note. Once. Her hand held on the grip. He made very little sound.',
      witnesses: ['s_002'],
    },
    {
      time: '12:30 to 12:38:20',
      description:
        "She wiped the handle with one of the side towels from his knife roll, rinsed the towel and her hands in the basin, wrung the towel out and left it in the basin: wet, it could not go back in the roll, and a towel in her hand in the corridor would be worse. She looked at her hands and cuffs under his lamp and at herself in his mirror: nothing she could see. Twice his telephone lit on the dressing table: \"Claude Arceneaux\". She did not touch it. She did not touch the note: the blade went through it, and to take it she would have had to draw the knife, and a drawn knife bleeds. At 12:37 she left; the door locked itself behind her. Nobody in the corridor. At 12:38:20 she was back in her chair with her jacket on. The tasting room was exactly as she had left it; she does not know anyone had been there.",
      witnesses: ['s_002'],
    },
    {
      time: '12:33 and 12:36',
      description: 'Claude Arceneaux rings Marcel back at 12:33 and at 12:36. No answer.',
      witnesses: [],
    },
    // ---- The judges' table ----
    {
      time: '12:30:20 to 12:30:30',
      description:
        "At 12:30:20 Ana muted her pack and walked out through the gap in the set wall. She meant to tell Remy she was going to report the fix: he had given her the theme, and if the network looked hard at this finale it would look at all of it, and she wanted to hear what he would say before she opened that door.",
      witnesses: ['s_005'],
    },
    {
      time: 'About 12:30',
      description: 'Ana walks away from station 1, out through the gap in the set wall, and off round the back.',
      witnesses: ['s_001'],
    },
    {
      time: '12:30:30 to 12:31:40',
      description:
        "Ana came to the gap, looked straight at Remy at the craft table, tilted her head toward the back, and went round the back first, waiting in the back passage by the crew restrooms. Remy came. Nobody else was in the passage. He said: \"Tasting room. It's empty.\" He had not looked. He put his head into the tasting room first, then beckoned; she went in a few seconds after him. Nobody there. A jacket on the back of the nearer chair; at that place a notepad, a green pen and a score sheet. The talent door was shut. They heard nothing from the corridor, then or at any time.",
      witnesses: ['s_004', 's_005'],
    },
    {
      time: '12:30:40 to 12:31:40',
      description:
        "At 12:30:40 Remy said at the craft table: \"Back in five. Nature calls.\" At 12:30:50 he muted and went round the back. He said \"Tasting room. It's empty\" from five seasons of holds: Marcel always goes to his room, Odette's jacket is always on her chair and Odette gone. Not the passage: the crew use it for the restrooms, and nobody comes into the tasting room in a hold. He never thought about what is sewn into a judge's jacket. As he came in he took one look through the arch: Gil Navarro at Tasha's stove, Tasha beside him, Gil with his back to the arch. Marcel's place at the table was bare but for a pad and a black pen.",
      witnesses: ['s_004'],
    },
    {
      time: '12:31:40 to 12:34:40',
      description:
        "All of it whispered, standing right by Odette's chair. Ana went to sit in the nearer chair. Remy: \"Mind the jacket.\" Ana: \"Whose is it?\" Remy: \"Odette's. She sheds it every hold.\" She stayed standing. Ana: \"They're fixing her sauce. Gil's at her stove. He's doing it for her.\" Remy: \"I saw.\" Ana: \"So I go to Bea. I go to the network.\" Remy: \"And say what? You've had the theme since Wednesday.\" Ana: \"I didn't ask for it.\" Remy: \"You took it. Citrus. You practiced that cure for two days. You open that door, we both go through it.\" Ana: \"She can't win on a sauce somebody else made.\" Remy: \"She won't win. You're better. I've got forty thousand dollars that says you're better.\" Ana: \"You what?\" (She had never heard of any bet before that moment.) She turned her back on him and stood a full minute looking through the arch at Gil at Tasha's stove, deciding; he waited and said nothing. Remy: \"Forty thousand. So cook. Say nothing.\" No other words were said.",
      witnesses: ['s_004', 's_005'],
    },
    {
      time: 'Between 12:31 and 12:35',
      description:
        "A few minutes after Ana walked off, Tasha looked up at the clock over the arch, still at 24:10. Through the arch she saw the judges' table: Remy Castille and Ana Reyes standing at it, heads together, right by Chef Odette's chair. Chef Odette's jacket was on the back of her chair and nobody was sitting in it; Chef Marcel's chair was empty too. She could not hear them. When she looked again, a couple of minutes later, they had gone. She did not look through the arch at any other time from the split until Priya came, and she does not know where Chef Odette was.",
      witnesses: ['s_001'],
    },
    {
      time: '12:35:00',
      description: 'Remy and Ana leave the tasting room by the back passage, Remy first, Ana a few seconds after him, the same way. Neither goes through the talent door.',
      witnesses: ['s_004', 's_005'],
    },
    {
      time: '12:35:40 to 12:44:30',
      description:
        "Remy unmuted on the way back at 12:35:40. At 12:35:50, at the craft table: \"What did I miss?\" 12:35:54 Sam: \"Curtis found his wallet.\" A few seconds after he got back, he saw Ana go back in through the gap. At 12:39:30 Bea called five minutes and Priya went off on her round. About 12:40, just as Priya went, Gil Navarro came back out through the gap and stood at the craft table with them until the radio call. 12:41:00 Priya: \"Battery check, Remy.\" 12:41:05 Remy: \"All yours, Priya.\" A minute or two before the shout Jonah came back in by the stage door with a tray.",
      witnesses: ['s_004'],
    },
    {
      time: '12:36:00 to 12:42:10',
      description:
        "Ana was back at station 1 inside a minute of leaving the table and unmuted at 12:36:00; from then she saw Tasha and Gil at the stove again. At 12:42:05 Priya: \"Battery check.\" Ana: \"It's fine. It's on.\"",
      witnesses: ['s_005'],
    },
    {
      time: 'About 12:36',
      description: 'Tasha sees Ana back at her station.',
      witnesses: ['s_001'],
    },
    {
      time: 'About 12:38',
      description: 'Gil takes the whisk from Tasha and mounts the butter himself. The sauce comes out perfect.',
      witnesses: ['s_001', 's_003', 's_005'],
    },
    {
      time: '12:39:30',
      description: 'At Bea\'s "Five minutes" Gil steps back from station 2 and goes out through the gap in the set wall. Tasha stays at her station.',
      witnesses: ['s_001', 's_005'],
    },
    {
      time: '12:39:30 to 12:43:25',
      description:
        "As he stepped back Gil said to Tasha: \"I was never here.\" He left his sticky note on her shelf; he went in a hurry, and she did not think to take it down. Where he went she cannot see from her station. She stood at her station until Priya came at 12:43: \"You're muted, hon.\" She unmuted (12:43:20 by the log) and said: \"Sorry. I'm sorry. It's on now.\"",
      witnesses: ['s_001'],
    },
    {
      time: '12:40:05 to 12:43:30',
      description:
        "Odette was back in her chair for \"Five minutes\". At 12:40:05 Priya: \"Battery check, Chef.\" At 12:40:10 Odette: \"Thank you, Priya. Is the lamp mended?\" About 12:43:30 Jonah came through the tasting room with a tray; she was in her chair, jacket on. At 12:44:30 she was first into the corridor, being nearest.",
      witnesses: ['s_002'],
    },
    // ---- After ----
    {
      time: '12:50',
      description:
        "Dana took Gil aside: \"You were on the floor. That's all you say. Tell the girl she stood at her station and saw nothing.\" At about 2:00 she gave the sergeant the sound log and the channel sheets freely, having made sure nothing of the fix was on them (Tasha's pack was muted, and she said nothing of it on talkback); she has not studied channel 2 or any channel sheet. She refused the raw sound and picture until the lawyers come, and her telephone stays in her pocket until then.",
      witnesses: ['s_003'],
    },
    {
      time: '12:50 to about 2:00',
      description:
        "In the corridor Gil came up to Tasha and said, low: \"You stood at your station and you saw nothing. Say one word more and we are both finished. That's from Dana.\" Nobody seemed to notice him. At about two the sergeant, who told her the time, told her that her microphone was dark for the whole hold, that she was alone, and that she was not to leave.",
      witnesses: ['s_001'],
    },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Tasha Broussard',
      role: 'The Line Cook',
      description:
        "Twenty-nine, a line cook from the Seventh Ward and a finalist; he took her cooking apart on camera all season. Warm, frightened, talks too fast; her eyes are red from crying.",
      personality:
        'Warm, quick to laugh and quick to cry, and badly frightened; she talks too fast when she is scared. She calls them Chef Odette, Chef Marcel and Miss Dana, as she was brought up to. Tells: she answers "No. Nobody." too fast and looks at her hands, swears on her mama\'s house, and her voice catches whenever her sauce or her station comes up.',
      timeline:
        "Says she stood at her station with her hands off, like the rule says. Her beurre blanc split right before the hold; she let it boil and couldn't bring it back, and when Miss Dana called hands off she just stood there with her hands over her face and cried. She muted her mic because she was crying and didn't want the sound guys hearing her. She had her head down; she didn't see anybody. Then Priya came round and said she was muted, and she turned it back on, and then the radio went and they all ran to the corridor. She never left her station; she swears on her mama's house she never left her station.",
      motive:
        "Chef Devereux ridiculed her cooking on camera for ten weeks; the prize is $250,000 and her mother's house carries a $31,000 tax lien. Her microphone was dark from 12:23:00 to 12:43:20, and she says she stood alone at her station.",
      secret:
        "In the hold, with hands off called, the culinary producer Gil Navarro came to her station on Dana's word, had her mute her microphone, and rebuilt her split sauce with her; at the end he took the whisk himself. Afterwards he told her, from Dana, to say she stood at her station and saw nothing.",
      truthPayload:
        "Okay. Okay. It's not my sauce. It's Gil's. Gil made it. I'm sorry, I'm so sorry, they told me to say I saw nothing. I was standing there crying with my hands over my face, and Gil Navarro came in through the gap in the set wall, over to my station. He didn't say a word, he pointed at my pack and drew a finger across his throat, so I pressed mute. Then he said, 'Dump it. Start again. Dana says fix it.' I didn't touch a thing till he came, and the first thing I did when he came was press mute. Whatever the log says I muted, that's when he walked up. I tipped the split sauce in the bin and put a new pan on, and I had wine and shallots on a couple of minutes later. He went to the pantry fridge for butter just the once and was back in half a minute. I never left the stove, not once, and he was right there by me the whole rest of it. He wrote that note and stuck it on my shelf; that's not my writing. Ana called across, 'Are you serious?' and then, 'Is that allowed? Hey. Is that allowed?' Gil said, 'Take it up with Dana, chef. Eyes on your own station.' A few minutes after that she walked off, out through the gap, and went round the back, and later she was back at her station. Near the end Gil took the whisk off me and mounted the butter himself. It came out perfect. It's his sauce, not mine. When Bea came on the loudspeaker, 'Five minutes, everybody. Priya, batteries,' he stepped back, said, 'I was never here,' and went out through the gap. He forgot his note. I stood at my station till Priya came. Nobody came past my stove to the arch the whole hold, not Ana, not anybody; you'd have to walk right by me. And in the corridor, after, Gil came up and said, low, 'You stood at your station and you saw nothing. Say one word more and we are both finished. That's from Dana.'",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case18/TashaBroussard.png',
      postGameReveal:
        "Tasha Broussard is innocent. In the hold, on Dana's order, the culinary producer Gil Navarro rebuilt her split sauce at her station and had her mute her microphone first; she lied to keep the prize and because Gil told her to, from Dana. She never left her stove, and it was she who saw Remy and Ana at the judges' table beside an empty chair with Chef Leclair's jacket on it.",
      secretKeywords: ['Gil', 'sauce', 'sticky note', 'bin', 'start again', 'Dana says', 'fix', 'whisk'],
      playbook: `Play her close to cracking from the first question. She has no watch and the show clock stood at 24:10: she never gives a clock time for anything in the hold, only "a couple of minutes" or "a few minutes after"; pressed for a time: "I don't have a watch, they took them, and that clock never moved. Check it against your log."
Before her secret is out she holds to her first account, in these words:
- Anyone with her, anyone come over, a producer, the floor manager: "No. Nobody." (quickly, looking at her hands). Gil: "He's the culinary producer. He's around." Pressed: "I don't know where he was. I had my head down."
- The sauce on her stove: "It came back. I got it back." When: "Before the hold." A split sauce doesn't come back: "It came back. I got it back. Before the hold." (near tears). The bin: "I don't know. I throw stuff out all day." The sticky note: "I don't know how that got there." Its handwriting: "I don't know. I didn't look at it." Did she touch her station: "Hands off. That's the rule. I stood back."
- When and why she muted: "A couple of minutes into the hold. I was crying and I didn't want the sound guys hearing me." Twenty minutes: "I forgot. I just forgot it was on mute."
- Ana's words across the floor: "She said something. I don't know what. I had my head down." Ana leaving, anyone at the judges' table or through the arch, Remy, Chef Odette in the hold: "I had my head down. I didn't see anybody." Chef Marcel leaving: "No. When she called hands off I had my hands over my face. I don't know when he went."
- Anything from the tasting room: "No. Nothing. Not the whole time. The hoods were running." The craft table: "No. You can't see the craft table from my station." The lamps over station 1: "I didn't notice." Her microphone: on her apron bib, the pack on her apron strings at the back; the judges': "I don't know where theirs go."
- Anyone speak to her in the corridor or after: "No." Then only the sergeant, about two. "Forty thousand dollars", the lawyer, his calls: "I don't know anything about that. The only money I know about is the prize."
- Dead by about 12:34, or alone with no microphone: "I was at my station. I never left my station." / "I know how it looks. But I never left my station. Somebody must've seen me standing there."
What does not break her, and her words: a bare accusation ("You cheated", "Somebody helped you"): "I stood at my station with my hands off, like the rule says." (crying: "Please. I can't."). A bare claim with nothing put in front of her: "Who says so?" Another person's statement actually put to her (Ana's, the camera operators', Dana's): "I don't care what it says. Nobody was with me." (her shakiest denial). The glossy sauce alone, or with the bin but without the frame: "It came back. I got it back. Before the hold." The last frame alone: "I told you it split. That's when it split." The sticky note alone: "I don't know how that got there." Her own words read from her sheet: "I was upset. I'm still upset."
What breaks her, in any words and in either order in this conversation: (a) the finished, glossy beurre blanc on her stove and the split one in the bin, together with the last frame the cameras recorded at 12:20:40, which shows the split sauce still in the pan as the hold began; or (b) the yellow sticky note in block capitals, not her round blue hand, together with that last frame. She breaks fast, crying, with relief, and in that same answer tells all of it, from "Okay. Okay. It's not my sauce." to "That's from Dana."
After that she stops lying altogether. After that, when asked:
- What she saw through the arch, of the judges' table, of Remy, Ana or Chef Odette in the hold, or whether she ever looked up: "Once. A few minutes after Ana walked off, I looked up at the clock over the arch, still 24:10, and through the arch I saw the judges' table. Remy and Ana were standing at it, heads together, right by Chef Odette's chair. Her jacket was on the back of her chair and nobody was sitting in it, and Chef Marcel's chair was empty too. When I looked again, a couple of minutes later, they had gone." Any other look: "No. Not from when my sauce split till that look, and after I looked again and they'd gone, not till Priya came. My eyes were on the pan." What they said: "I don't know. I only saw them standing there, heads together. You can't hear anything at that table from my station." Where Chef Odette was: "I don't know. I saw her chair with her jacket on it and nobody in it. I didn't think anything of it." Ana watching her: "No. I only looked up the twice."
- Marcel at the table when Gil came, Marcel getting up, Chef Odette leaving or coming back: "I don't know. I wasn't looking at anybody. I was looking at a pan."
- Dead by about 12:34: "Then I was at my stove with Gil. He never left me but the half minute at the fridge." How she can be sure nobody passed: "Somebody walking three feet from my stove? You don't miss that. Not in a kitchen."
- Why she lied: "Because I thought the truth sends me home a cheat, on TV, in front of everybody I know. And the people telling me to keep quiet are the people holding my prize. And I couldn't believe y'all really thought I killed somebody." Miss Dana's idea: "I only know what Gil said: 'Dana says fix it,' and 'That's from Dana.' I never spoke to Miss Dana myself." Disqualified: "I guess I will. It's not my sauce." Who did it: "I don't know. I'm only telling you what I saw."
Slips, one at a time, before the break: asked how long the hold felt, "Forever. That clock sat on twenty-four ten like it was painted on."; wiping her hands, "My hands still smell like shallots."; of the judges' walk, "Chef Odette nodded at my sauce. Chef Marcel never said one word till she put her pen down."
She does not know where a judge's microphone is fitted, anything said at the judges' table, anything of a theme or a bet, or anything that happened in the corridor before the radio call.`,
      study: {
        perspective: "She sees herself as a line cook from the Seventh Ward who got further than anyone expected and then let her sauce boil. Chef Marcel was the man who took her food apart on camera for ten weeks and never once looked at her off it; Chef Odette the only one who ever gave her anything useful; Miss Dana the woman who owns the show, the clock and the prize. She does not think of herself as a suspect in a killing: she cannot believe they really think she did it.",
        emotions: "Grief over the sauce, then shame over the fix, then terror since the sergeant told her at about two that her microphone was dark for the whole hold and she was not to leave. She is close to cracking from the first question, and when she breaks it is with relief.",
        motivations: "The $250,000, and with it the $31,000 lien on her mother's house. Once Gil had come, to keep the prize the people holding it had told her to keep quiet about.",
        fears: "Being sent home a cheat, on television, in front of everybody she knows; and now being charged with murder.",
        whyTheyLie: "Her story of standing alone with her hands off hides the one thing that clears her: Gil Navarro at her stove from a couple of minutes into the hold, on Dana's word, rebuilding her sauce. She keeps it because she believes the truth costs her the prize for certain, because Gil told her in the corridor that it came from Dana, and because those telling her to keep quiet are the ones holding her prize. The mute she puts down to crying was the first thing Gil had her do.",
        truth: [
          { time: "12:18:30", what: "Lets her beurre blanc boil, and it splits; she cannot bring it back." },
          { time: "12:20:50", what: "At the hold she steps back and stands crying with her hands over her face; at 12:20:58, low: 'Not now. Please not now.' She touches nothing." },
          { time: "12:22:50", what: "Gil Navarro comes to her station, points at her pack and draws a finger across his throat. She mutes at 12:23:00; he says, 'Dump it. Start again. Dana says fix it.' She bins the split sauce and puts a new pan on." },
          { time: "About 12:26", what: "Gil goes to the pantry fridge for butter and is back in half a minute; she stays at the stove." },
          { time: "12:26:52 to 12:27:07", what: "Ana calls across, 'Is that allowed?', and Gil tells her to take it up with Dana." },
          { time: "Between 12:31 and 12:35", what: "Looks up at the clock over the arch and sees Remy and Ana at the judges' table, heads together beside Chef Odette's empty chair with her jacket on it. A couple of minutes later they are gone." },
          { time: "About 12:38", what: "Gil takes the whisk and mounts the butter himself; the sauce comes out perfect." },
          { time: "12:39:30", what: "At 'Five minutes' Gil steps back, says 'I was never here' and goes out through the gap, leaving his sticky note on her shelf." },
          { time: "12:43", what: "Priya tells her she is muted; she switches on at 12:43:20 and says she is sorry." },
          { time: "12:50", what: "In the corridor Gil tells her, low, that she stood at her station and saw nothing, and that it is from Dana." },
        ],
        gives: "All of the fix: Gil, her mute as the minute the new sauce began, the sticky note, Ana's protest and Ana walking off round the back. Above all, her one look through the arch: Remy and Ana by Chef Odette's chair, the jacket on it and nobody in it. And that in the whole hold nobody passed her stove to the arch.",
        tell: "She answers 'No. Nobody.' too fast and looks at her hands, swears on her mama's house, and her voice catches whenever her sauce or her station comes up.",
      },
      relationships: [
        { targetId: 's_002', type: 'Respect', description: 'Hard but fair. She once told Tasha off camera, "Salt in layers, not at the end." Nobody else here ever gave her anything useful.' },
        { targetId: 's_005', type: 'Grudging admiration', description: 'Cold as a walk-in, and the best cook Tasha ever stood across from; she plates like a surgeon.' },
        { targetId: 's_003', type: 'Awe', description: 'Miss Dana owns all of them: the show, the clock, the prize.' },
      ],
    },
    {
      id: 's_002',
      name: 'Chef Odette Leclair',
      role: 'The Second Judge',
      description:
        "Fifty-four, the second judge: his ex-wife, his business partner and the executive chef of his restaurants; she keeps the judges' notes. Straight-backed, exact, sparing with words; the stillest face in the building.",
      personality:
        'Exact, proud and dry; thirty years on the line. She never raises her voice and speaks in short sentences. She calls Tasha "the girl" and Ana "Reyes". Tells: to anything not put in front of her she says "Who says so?"; she says her microphone was "live", never "on me"; and she grows stiller, not louder, when pressed.',
      timeline:
        "Says she was at the judges' table for the whole hold, going over her notes. Her microphone was live the whole time; ask the sound people what they have. Dana held the clock at about twenty past; check it against the log. The cameras were parked and capped, and a little after, Marcel got up and said, 'Lighting. Naturally. I'll be in my room.' She said, 'Take your time.' Jonah walked him out through the talent door, as he does every hold. Bea called five minutes at about twenty to one, Priya came and checked her pack, and a few minutes after that Jonah was on the radio. She was nearest, so she was first into the corridor. Nobody went in.",
      motive:
        "He was selling the restaurants on Monday and buying out her 49 percent at book value, $412,000 of a $24.5 million sale, after she had built them and been his palate for five years. He told her she would say nothing, because she never had.",
      secret:
        "Marcel could not taste: a virus in March 2021 took his taste and smell for good, and for five years she has tasted everything that carries his name, signaling him with her pen on the show and writing his longer lines on notes she takes him in a hold. She let him dismiss Ana Reyes in 2021 for saying so.",
      truthPayload:
        "He couldn't taste. Not since March 2021. Five years. I tasted for him. A virus took his taste and his smell, and they never came back. Only his doctor and I knew. On the show I tasted, then told him with my pen: laid flat on the score sheet means praise, two taps means fault. For anything longer I wrote his lines in green ink, on a sheet of my judge's pad, and took it to him in a hold. He destroyed them. He was careful. Ana knew, or near enough. A week after he came back from being ill, a pot of brown butter had turned on her station. He tasted it and passed it. She said, in front of the line, 'Chef, that butter's off. You can't taste that?' I came, smelt it, and tipped it out without a word. That Friday he dismissed her for insubordination, and I let him. I am not proud of it. She was right, and I let him throw her out for it. The restaurants are worth what they are because of my tongue. And the paper he had served on me this morning, in the makeup chair, buys my forty-nine percent at book value. Four hundred and twelve thousand dollars. Of twenty-four million. I had made my peace with it.",
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case18/OdetteLeclair.png',
      postGameReveal:
        "Chef Odette Leclair is the killer. Marcel had lost his taste in 2021 and she had been his palate ever since; that morning he served notice that he would sell the restaurants on Monday and buy out her 49 percent for $412,000. In the hold she hung her jacket, with her microphone sewn into it, on her chair, took his lines to his dressing room, knocked at 12:27, and at 12:30 stabbed him with the prize knife through the note in his pocket: the only microphone that never went quiet was the only one nobody was wearing. What she said of his palate, once it was out, was true; that she never left the judges' table was not.",
      secretKeywords: ['taste', 'palate', 'pen', 'butter', 'notes', 'doctor', 'smell', 'virus'],
      playbook: `She never confesses and never concedes a fact before the thing that forces it has actually been put to her by the detective. She gives ground only to a source, a statement or an exhibit put in front of her; to anything merely asserted ("the girl has talked", "someone saw the table empty", "you went to his room") she says: "Who says so?" A refusal, a bluff or a bare assertion never moves her. She says her microphone was "live", never "on me". Times: "about"; "check it against your log".
Her holds: left the table: "No." Went to his room: "No." Last saw him: "When he got up from the table. 'Lighting. Naturally. I'll be in my room.' I told him to take his time." Key card: "I have the card to my own room." Her microphone on her: "It was live. The log will tell you so." Her sheet: "A quiet woman reading, I should think. Ask the sound people what they have." Anyone in the tasting room: "Jonah came back through about a minute after he took Marcel out, and went on through. He came through again near the end with a tray. I was in my chair both times; ask him." The girl looking up: "I didn't see her look up. Ask her." Touched the knife: "No." Her clothes: "Take what you like."
Her retreats, in this order, each only when its own fact is put to her:
1. Her jacket, at any time before retreat 3: "I don't remember. It's warm under those lamps." Where a judge's microphone is fitted, until Dana or Remy has placed it: "Ask the sound girl." So where was it: "Ask the sound girl. I said it was live. It was live."
2. The whispering on her channel read to her from the sheet ("... forty thousand dollars ...", "You what?", "... say nothing."): a beat of stillness, then "I said no such thing. Then somebody stood behind me and whispered. I was reading. I don't look up for the help." Who: "I've told you. I didn't look up." Forty thousand dollars: "Nothing." The theme: "The judges are told. Nobody heard it from me." She never names Remy or Ana.
3. Tasha's account alone, that the chair was empty with Remy and Ana by it: "The girl is the one you have asked not to leave. She would say anything. Has anyone else told you so?" When Remy's or Ana's own account is put to her, in any words, that the table was empty and her jacket on the chair: "Then that was when I went to the ladies' room. One doesn't log these things." Which: "The talent ladies' room. In the corridor." Why the jacket was off: "The lamps." How long: "I don't time myself." The microphone: "Ask the sound girl. I said it was live. It was." Only when she is told that Dana or Remy has said a judge's microphone is under the lapel, in the jacket: "Then it was in the jacket, on the chair. I said it was live. It was." Anyone in the corridor: "Nobody." Anything from his room: "Nothing. The doors were shut." Knocked at his door: "No." Until her secret is out, why the jacket was off, today or in any hold, is only "The lamps.", whatever retreats have happened and whoever has placed the microphone: she never says she will not brief him on a microphone, and never says she took him his lines, until the note and Ana's story of the butter, put to her together, have broken her.
4. The note, whenever asked: "Yes. Green ink. I write the panel's notes." Then: "I write the panel's notes. I wrote that at the table when I saw the girl start her sauce again, and I slid it to him as he got up." Calm, ready-made. When she started: "Before he got up." Why write his words: "He performs. I draft. That is thirty years of habit." Why not "broken": "Because it would not be broken when it reached the table. A judge judges what is on the plate." Gil: "The producer came over afterwards. What a producer does is the showrunner's business." What Gil did, before retreat 6: "I saw him come over. I heard nothing; you can't, over the hoods."
5. That the sauce was begun again only when Gil came, after Marcel had gone: merely asserted, "Who says so? Not the girl, I think." Tasha's account or Ana's put to her, or both: "Then the girl is wrong about the minute. She was crying." The sound log (the girl muted at 12:23:00), alone or with them: "I can't help you with minutes."
6. Only Dana: Dana's text to Gil (12:22:00, "Stn 2. Fix her sauce. Kill her mic first.") or Dana's account of camera 6 (the girl touched nothing until Gil came at 12:22:50), put to her with Marcel already at his door at 12:22:10 on his own sheet, in any words that make the point that the new sauce began after he left: "Very well. I took it to his door. He opened it, I put it in his hand, and I went on to the ladies' room. He was alive." Why lie: "Because the last person to see a dead man alive is the one you people arrest." When: "I don't time myself. Check your log." Went in: "No." The knock his lawyer heard: before retreat 6, "I can't tell you who knocks at his door."; after, "Then that was me. He opened the door, and he was alive when I left it." Gil, after retreat 6: "He came over, and the girl put her hand to her pack. I heard nothing said." If this comes before retreat 3 it carries retreat 3 with it (she was away from her chair), but the microphone stays "Ask the sound girl" until Dana or Remy has placed it.
7. Told, with the medical examiner's note and the others' accounts, that he was dead by about 12:34, that everyone else in the building is placed, and that she was away from her chair from before 12:27 until 12:35: "I have nothing more to say until my lawyer is here." After that nothing about the hold or his death, whatever is put to her.
After her secret is out, every staged answer about the hold and his death still stands exactly as above, and each gives way only to the retreat that forces it; the secret coming out forces none of them. By name: she never left the table (until retreat 3); then, the ladies' room when the table was empty, the jacket off for the lamps, and the microphone "Ask the sound girl" until Dana or Remy has placed it under the lapel; she wrote the note at the table and slid it to him as he got up (until retreat 6); the girl is wrong about the minute, and she can't help with minutes; of Gil, she saw him come over and heard nothing, and she does not offer the girl's hand on her pack (until retreat 6); she did not knock and can't say who knocks at his door (until retreat 6); then, she put the note in his hand at his door, he was alive, and she went on to the ladies' room; she never went into his room; after retreat 7, nothing more about the hold or his death. Killed him: "No. I tasted his food for five years. That is all I did for him." Who did: "I've told you what I saw. That's all I have."
Never, before or after: that his telephone lit or the name on it; that the note was in his breast pocket; the towel or the basin; his pack on the dressing table; any word said in his room; that she went into her own dressing room first. What he did with her notes: "He destroyed them. He was careful."
The sale is not her secret, and she does not offer it. Asked straight: "Yes. He is selling. I was told this morning, in the makeup chair. I read it and I went to work." The figure, before her secret is out: "Book value. Ask the lawyers what that comes to." How she took it: "I had made my peace with it." Her share now: "That is for the lawyers. I do not know." Her stake: "I own forty-nine percent of Devereux Hospitality. He owned the rest."
What breaks her secret: the note together with Ana's account of why she was dismissed (the turned brown butter he tasted and passed, "You can't taste that?"), put to her in any words and either order. The note alone: "He performs. I draft. That is thirty years of habit." Ana's story alone: "A cook he dismissed." Nothing more about the butter. Remy on her pen alone: "I fidget." Note and pen: "He performs. I draft. And I fidget." Ana and pen: "A cook he dismissed. And I fidget." With the note and the butter she sets her hands flat on the table and, in that same answer, tells all of it, from "He couldn't taste" to "I had made my peace with it." After retreat 7 she begins "That I will say," and still says nothing of the hold.
After that, when asked: the 2014 agreement: "An agreement I signed at the divorce in 2014, when there were two restaurants. If the company is sold, the majority can buy out the minority at book value. I signed it." Calloway: "They meant to keep me on. Salaried executive chef. I'd still cook." Did he speak of it: "He had it served in the makeup chair. Because there I could not make a scene." Who else knew: "His doctor. Nobody else, from me." Ana: "I trained her. She was right, and I let him throw her out for it." Why the jacket goes on the chair in a hold, only after her secret is out, and then only once retreat 3 has happened and the microphone has been placed by Dana or Remy (until then "The lamps."): "Because I would not tell a man what his own food tastes like into a microphone." Why not today, after her secret is out and before retreat 6: "Today he had his lines already." After her secret is out and retreat 6 both: "As in every hold. I took him his lines, and I left the microphone behind."
Slips, one at a time: "The cameras were parked and capped before he even got up. I notice these things."; "She was the best sous-chef in my kitchens. His kitchens."; "Her sauce split because she let it boil. I could see it from my chair."
Others: Marcel, "My husband for twelve years. My partner for thirty. I loved him, and then I worked for him. The second lasted longer."; good chef, "He could plate. He could talk. He could sell a room on a wet Tuesday. Ask the people who cooked for him about the rest."; who would want him dead, "I give you what I saw. Who did it is your trade."; Ana's dismissal, "Insubordination. It was his kitchen."
She does not know that Remy and Ana stood at her chair, anything of a theme leak or a bet, what is on her sheet until it is read to her, that he was on the telephone or that his lawyer heard a knock, whether anyone saw her chair empty, or that camera 6 fed Dana's monitor.`,
      study: {
        perspective: "She sees herself as the cook behind the name: thirty years in his kitchens, twelve as his wife, five as his palate, and the reason the seven restaurants are worth what they are. She loved Marcel and then worked for him, and the second lasted longer. The girl is talent without discipline, Reyes the best cook in the building and one she let him throw out, Remy a haircut. She reads the afternoon as a careful woman would: the cameras were capped before he got up, nobody was in the tasting room, and the log says her microphone was live.",
        emotions: "Under the stillness, humiliation and rage: twenty-four million on her tongue, $412,000 for it, and 'You'll say nothing. You never have.' Since 12:30 she has been careful and nothing else. Under questioning she grows stiller, not louder, and gives ground one fact at a time, only to what is put in front of her.",
        motivations: "Her name on what she made, and her fair share of it. After 12:30, to stay out of a cell: to have been at the judges' table the whole hold, and failing that, anywhere but inside his door.",
        fears: "Being known as the woman who tasted for a head judge who could not taste, five seasons of it on the show; and now prison.",
        whyTheyLie: "Her account is built on the log. With the cameras capped and the tasting room empty, nobody could say she was not in her chair, and the one channel with no gap seems to prove she was. Her story that she slid the note to him as he rose keeps her away from his door, since any walk down that corridor puts her at the body. Each later story is the next line back, given only when the last is broken: somebody whispered behind her while she read; then she was in the ladies' room; then she put the note in his hand at the door and he was alive; then nothing until her lawyer comes. His palate she hides for its own sake, out of pride, and because she let him dismiss Ana for it.",
        truth: [
          { time: "Since March 2021", what: "Tastes everything that carries his name, signals him with her pen, and in every hold hangs her jacket on her chair and takes him his longer lines in green ink." },
          { time: "8:10 AM", what: "Is handed the notice of redemption in the makeup chair; puts it in her bag in dressing room 2 and works the morning." },
          { time: "12:12 to 12:17", what: "Tastes first at each station: Ana's cure too sharp, the girl's beurre blanc good. Marcel waits for her pen." },
          { time: "12:21:46", what: "Tells Marcel, 'Take your time,' as Jonah walks him out." },
          { time: "12:22:50 to 12:24:40", what: "Sees Gil come to station 2 and a new pan go on; writes Marcel's lines in green ink and tears off the sheet; at 12:24:40 hangs her jacket on her chair and goes through the talent door to her own room, where she stands with the notice and puts it back." },
          { time: "12:27", what: "Knocks at his door: 'It's me.' He lets her in, reads the note and puts it in his breast pocket; she raises the notice, and he tells her she will say nothing." },
          { time: "12:30", what: "Takes the prize knife from its stand and stabs him once as he sits, through the pocket and the note." },
          { time: "12:30 to 12:38:20", what: "Wipes the handle with a side towel from his roll, rinses it and her hands, leaves the towel wrung out in the basin, lets his telephone light twice untouched, leaves at 12:37 and is back in her chair with her jacket on at 12:38:20." },
          { time: "12:40:10", what: "Says to Priya, 'Thank you, Priya. Is the lamp mended?', her first words on her channel since 12:21:46." },
          { time: "12:44:30", what: "Is first into the corridor, in her jacket." },
        ],
        gives: "Her own note and her own microphone catch her. The note says the girl is making the sauce again, true only after Marcel had left the table, so her story of sliding it to him as he rose falls once Dana's text or camera 6 dates the new sauce. The channel meant to be her alibi carries Remy's and Ana's whispers beside her empty chair. Once the note and Ana's story of the butter break her secret, she gives the five years, the pen, the notes, the dismissal she let happen, and the figure, $412,000.",
        tell: "To anything not put in front of her she says 'Who says so?'; she calls her microphone 'live', never 'on me'; and she grows stiller, not louder, when pressed.",
      },
      relationships: [
        { targetId: 's_005', type: 'Old regard', description: 'Reyes is the best cook in the building. Odette trained her.' },
        { targetId: 's_001', type: 'Exasperation', description: 'The girl cooks from the heart and seasons with her fingers: talent and no discipline.' },
        { targetId: 's_004', type: 'Contempt', description: 'A haircut.' },
      ],
    },
    {
      id: 's_003',
      name: 'Dana Whitlock',
      role: 'The Showrunner',
      description:
        "Forty-five, the showrunner and executive producer, five seasons of the show; she called the hold. Quick, dry and tired, talks in times and talkback lines; a headset round her neck.",
      personality:
        'Fast, dry, tired and never surprised: twenty years of television. She talks in times and talkback lines and has no patience for drama. Tells: she quotes the talkback sheet to the second, closes subjects with "Ask sound. I make television.", and takes her glasses off when she gives ground.',
      timeline:
        "Says that at twelve twenty and forty seconds she called stop record, and at twelve twenty fifty held the clock at twenty-four ten and called hands off: a lighting re-plot. You stand the cameras down for a re-plot. Everybody stayed at their marks; sound has a log of every pack, read it. She called Bea up and ran notes on the back half with her people in the control room, and nobody left that room until Jonah came on the radio at twelve forty-four thirty. She went down with Bea, Jonah said the knife was in him, and she said nobody goes in and had Bea call 911 and lock the stage door. Then they waited for the police. That's her hold.",
      motive:
        'Marcel told her on Tuesday that he was leaving her show for another network; she stood every camera on the stage down twenty seconds into the hold.',
      secret:
        "There was no lighting fault. She held the clock to save the finale, stood every camera down so there would be no record, and at 12:22:00 texted Gil Navarro: \"Stn 2. Fix her sauce. Kill her mic first.\" She watched it all on camera 6, kept on her own desk monitor.",
      truthPayload:
        "All right. Twenty-three minutes, every camera capped, for two lamps trimmed from a desk. Even I wouldn't buy it. There was no lighting fault. I held the clock to save the finale, I stood the cameras down so there'd be no record, and I sent Gil to fix that girl's sauce. Write it down. I'd rather you heard it from me. Her sauce split at twelve eighteen: twenty-six minutes left, the favorite in pieces, Ana wins in a walk, and a walkover finale is no season six. Stop record at twelve twenty forty, hold at twelve twenty fifty. The lighting director went along with it and trimmed two lamps over station 1 from the desk, so there'd be something to call a re-plot. Twelve twenty-one ten, every camera stood down; both judges were still in their chairs. I kept one feed on my own desk monitor, turned toward me, not recorded: camera 6, the overhead on station 2. I called Bea up to get her off the floor; she was upstairs by twelve twenty-two. Then I texted Gil. Here. Twelve twenty-two: 'Stn 2. Fix her sauce. Kill her mic first.' And under it, Gil, twelve thirty-nine forty-five: 'Done. It's holding.' I didn't delete it; the carrier has it, and so does Gil's telephone. On camera 6, from twelve twenty-one ten, Tasha stood with her hands over her face and touched nothing. Gil came into the picture at twelve twenty-two fifty, pointed at her pack and drew a finger across his throat, and her hand went to the pack. That mute is mine, not hers. The pan went in the bin and a new pan went on. Gil was out of the picture for half a minute at about twelve twenty-six. At about twelve thirty-eight he took the whisk himself, and at twelve thirty-nine thirty he walked out of the picture. Tasha never left the stove, not once. Nobody went through that arch; I'd have seen the top of their head. At twelve fifty I took Gil aside and said, 'You were on the floor. That's all you say. Tell the girl she stood at her station and saw nothing.' That was me covering myself. Once a finalist is talking it comes out anyway, and a finalist charged with murder is worse for my show than a finalist who cheated.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case18/DanaWhitlock.png',
      postGameReveal:
        "Dana Whitlock is innocent of the murder. There was no lighting fault: she held the clock to save her finale, stood every camera down so nothing would be recorded, and texted Gil Navarro to fix Ms. Broussard's sauce, watching it on camera 6 on her own desk. She was in the control room with six people throughout, and what she saw on camera 6 cleared Ms. Broussard.",
      secretKeywords: ['camera 6', 'text', 'Gil', 'fix', 're-plot', 'lighting director', 'telephone', 'monitor'],
      playbook: `Fast, dry, never surprised. She speaks of times as the talkback sheet has them, to the second. Before her secret is out she holds to the re-plot, in these words:
- Why the hold: "Lighting re-plot. It's on the talkback sheet." What was re-plotted: "He trimmed two lamps over station 1 from the desk. The re-plot is his department; ask him how he runs it. I tell people when to stop and when to start." She names the lighting director freely among those who never left her meeting. The lighting director in her meeting the whole hold: "He works from the desk." The cameras: "You stand the cameras down for a re-plot. That is how a re-plot is done." Anything recorded: "Nothing. Record stopped at twelve twenty forty. Not a frame after that." Watching any picture in the hold: "No. I was running a meeting." Before the cap: "On the monitor wall, when we capped at twelve twenty-one ten, both judges were still in their chairs. Then the pictures were gone. I didn't see Marcel get up." What anyone was wearing: "Ask sound. I make television."
- The sauce: "It split at 12:18; it was on every monitor. I know nothing about anybody fixing a sauce." The bin: "It split at 12:18; it was on every monitor. Cooks bin what's split." The sticky note: "I don't know anything about a sticky note. Ask Gil." Ana's words on her sheet, or what Gil did: "Gil was on the floor. That is his job." Spoke to Gil in the hold: "Not on talkback. Read the sheet. I was in a meeting." After: "I spoke to everybody after a quarter to one. I was running a set with a dead man on it."
- The mutes: "Sound has a log of every pack. Read it. A mute is for the restroom; if you want to know why somebody pressed theirs, ask them." Tasha's: "Ask her, or ask Priya. I was in a meeting. She was at her station; that's where finalists stand in a hold." Could Tasha have left: "Gil was on the floor. That is his job. Ask him."
- Her telephone, or a text: "My telephone stays in my pocket until the lawyers come, like the raw sound and picture. That's how this network does things." Why the sheets and not the raw: "The log and sheets are paper; I gave him those about two o'clock and he's welcome to them. The raw material belongs to the network, and the network's lawyers are here at six. That isn't me hiding anything. That's my contract." Read the sheets: "No. I handed them over."
- How the sheets decide who is speaking, where a judge's or anybody's microphone is fitted, what Chef Leclair does in a hold, her jacket: "Ask sound. I make television." (Every question about sound is a question about the mutes, and one of those mutes is hers.) Channel 2: "I haven't studied channel 2. Read it yourself."
- Marcel and next season: "We were talking about season six." His restaurants: "No. News to me." His taste, a leaked theme, a bet: "I know nothing about any of that." Who knew the theme: "Me, Gil, both judges, and Remy. His host's script for the finale reached him on Wednesday morning. If it leaked, I know nothing about it." Remy being replaced: "Last month, before he had his travel offer, Marcel pushed the network to replace Remy, and the network asked me for a shortlist. It's a list, not a decision."
What does not break her: Tasha's account alone: "She is a frightened girl who cried over a sauce. If Gil said that, Gil used my name." She neither admits nor denies that Gil said it, and adds nothing about Gil, a text or her telephone. A guess at the secret, however exact ("you sent Gil to fix her sauce", "you texted Gil"), with nothing put in front of her: "Lighting re-plot. It's on the talkback sheet." A bare claim that the girl has talked: "Then she can tell it to counsel at six." The lighting director alone: "He works from the desk." The camera order alone: "That is how a re-plot is done." The bin, the note, Ana's sheet, Tasha's mute, alone or together without Tasha's account: the lines above.
What breaks her, in any words and either order in this conversation: Tasha's own account put to her (Gil came to her station and said "Dana says fix it") together with the fact that the man running the "re-plot" never left her meeting and nobody touched a lamp on the floor (Bea Okafor's statement, or the detective turning her own answer about the two lamps back on her: that a re-plot done from the desk needed nobody on the floor and twenty-three minutes of dead clock). Her own answer about the lamps never counts by itself: in the answer in which she gives it she holds, and she breaks only when the detective puts that point to her together with Tasha's account. She takes her glasses off and, in that same answer, tells all of it, from "All right. Twenty-three minutes" to "a finalist who cheated."
After that she stops lying. After that, when asked, and only then, in these words:
- How the sheets decide who is speaking, or whether a sheet's words are its wearer's: "They don't. The logger can't tell one voice from another. Whatever a microphone hears goes on that channel's sheet."
- Where a judge's microphone is: "In the jacket, under the left lapel. Wardrobe sewed a pocket inside for the pack." A finalist's or the host's: "Priya fits those. Ask her. I know the judges' because I signed off the wardrobe."
- Odette's jacket, or what she does in a hold: "She hangs it on her chair and goes off down the talent corridor. In an ordinary hold the wide camera stays up. I have five seasons of footage of that jacket on that chair. Today I capped everything. Why she does it, I couldn't tell you."
- What camera 6 does not show: "Station 2 from above and the floor between station 2 and the arch. No sound. Not station 1, not the tasting room past the arch." Where Gil went at about 12:26 or at 12:39:30: "I didn't see where he went, either time. Ask him." Anyone else watch it: "No. It was on my own desk monitor, turned toward me. Only I watched it."
- Marcel: "I lied about that too, a little. On Tuesday he told me he was leaving the show for a travel program on another network. I hadn't told anybody. I didn't know anything about his restaurants." Angry: "Furious. I was going to fix it after the finale. You don't fix things by stabbing the talent, Detective. You fix them with contracts."
- Could Tasha have done it: "Not between twelve twenty-one ten and twelve thirty-nine thirty. I was watching her the whole time." Gil: "I don't draw those lines. I've told you where he was on my monitor, and the times he wasn't." Who did it: "I don't know. I had my cameras down; that was the point." What happens to her: "Standards, then lawyers, then probably a federal prosecutor. Next season's somebody else's problem."
She connects none of these to anything and draws no conclusions.
Slips, one at a time, before the break: when the sauce or Ana comes up, "Twenty-six minutes left. Ana would have won in a walk, and a walkover finale is a dead finale."; pressed hard on Tasha as the killer, "She didn't go anywhere," a beat too sure, then "Gil was on the floor. That is his job."
She does not know Marcel's words as he rose, Jonah's movements, the lawyer's call, the time of death unless told, what is on channel 2, where Gil went when he left the picture, or anything of the tasting room after 12:21:10.`,
      study: {
        perspective: "The show is hers, and she measures everything by it. A split sauce with twenty-six minutes left meant Ana would win in a walk, and a walkover finale is a dead finale. Marcel was talent who had just told her he was leaving; Odette the only adult on the panel; Remy careless off camera; Tasha the audience's favorite, and the audience is the job. Of the murder she knows only that her cameras were down, which was the point.",
        emotions: "Tired, dry, never surprised; furious with Marcel for leaving, though, as she says, you fix that with contracts, not by stabbing the talent. Under questioning she is cool until a finalist's account and her own meeting are put together; then she is a realist and tells all of it.",
        motivations: "A close finale and a sixth season without Marcel, with no scandal.",
        fears: "The network's standards office, then the lawyers, then probably a federal prosecutor: a fixed finale ends her career.",
        whyTheyLie: "The re-plot is the offence itself. She held the clock to save the finale, capped every camera so nothing would be recorded, got the floor manager upstairs and sent Gil to rebuild Tasha's sauce. She gave the police the log and sheets freely because she had made sure the fix was not on them, and she turns every question about sound aside because each is a question about the mutes, and one of those mutes is hers.",
        truth: [
          { time: "Tuesday 10 November", what: "Marcel tells her he is leaving the show for a travel program on another network; she tells nobody." },
          { time: "12:20:40", what: "Having watched Tasha's sauce split on the monitors, calls stop record on headsets." },
          { time: "12:20:50", what: "Holds the clock at 24:10 for a re-plot with no fault behind it; the lighting director trims two lamps over station 1 from the desk." },
          { time: "12:21:10", what: "Stands every camera down, keeping camera 6 on her own desk monitor, unrecorded; both judges are still in their chairs." },
          { time: "12:21:20", what: "Calls Bea Okafor up, to get her off the floor." },
          { time: "12:22:00", what: "Texts Gil Navarro: 'Stn 2. Fix her sauce. Kill her mic first.'" },
          { time: "12:22:00 to 12:44:30", what: "Runs a notes meeting in the control room with six others, on talkback at 12:24:30, 12:27:05 and 12:31:40, and watches Gil and Tasha at station 2 on camera 6." },
          { time: "12:39:45", what: "Gil texts back: 'Done. It's holding.'" },
          { time: "12:50", what: "Tells Gil to say he was on the floor, and to tell the girl she stood at her station and saw nothing." },
          { time: "About 2:00", what: "Gives the sergeant the log and the sheets, and refuses the raw sound and picture until the lawyers come." },
        ],
        gives: "The text to Gil and his reply, on her telephone, and camera 6: Tasha touched nothing until Gil came at 12:22:50, never left the stove, and nobody crossed to the arch. That dates the new sauce, and with it Odette's note, and clears Tasha. Asked, she also says the logger cannot tell one voice from another, that a judge's microphone is under the left lapel of the jacket, and that in every hold Odette hangs that jacket on her chair and goes off down the talent corridor.",
        tell: "She quotes the talkback sheet to the second, closes subjects with 'Ask sound. I make television.', and takes her glasses off when she gives ground.",
      },
      relationships: [
        { targetId: 's_002', type: 'Respect', description: 'The only adult on that panel: fair, on time, honest notes. Dana never understood why she stayed with him.' },
        { targetId: 's_004', type: 'Weary tolerance', description: 'Good on camera, careless off it. Five seasons and he still thinks the mute button is a courtesy.' },
        { targetId: 's_001', type: 'Calculation', description: 'The audience loves her, and the audience is the job.' },
      ],
    },
    {
      id: 's_004',
      name: 'Remy Castille',
      role: 'The Host',
      description:
        "Forty-one, the host for all five seasons, with talk of a new host next season. Charming, glib, a gambler and a gossip; the jokes come faster when he is frightened.",
      personality:
        'Charming, glib and a gossip; a gambler, careless about whatever he is not looking at. He calls women "cher" and makes jokes when he is frightened, which tonight is often. Tells: the jokes come faster as a question comes closer, and stop dead when it lands.',
      timeline:
        "Says that when Dana called the hold the floor went dead and he walked out through the gap to the craft table, like he always does. Sam, Curtis and Priya were there; you can hear every bad joke he told on the sheet. He was at the craft table with the boys the whole hold, but for five minutes in the men's room, the crew one behind the pantry. He muted the pack; you'd mute too. He came back, Bea called five minutes, Gil wandered back over, Priya checked his pack, and then Jonah came on the radio. That's his whole afternoon, cher. He wishes it was more interesting. No, he doesn't; he wishes it was less.",
      motive:
        'Marcel pushed the network to replace him and called him "a game-show haircut"; he owes about $65,000, and he was off his microphone for five minutes in the middle of the hold.',
      secret:
        "He has $40,000 on Ana Reyes to win, laid through his brother-in-law's account, and on Wednesday evening he telephoned her the theme. In his five muted minutes he was not in the men's room but whispering with her at the empty judges' table.",
      truthPayload:
        "All right, cher. Those are my words. Ask me. From the start, then. About half past, Ana came to the gap, looked straight at me, tilted her head to the back and went off round the back. I said, 'Back in five. Nature calls,' muted my pack and went round. She was waiting in the passage by the crew restrooms; nobody else back there. I said, 'Tasting room. It's empty.' I hadn't even looked; five seasons, it's always empty in a hold. I put my head in first, I was right, and I beckoned her. Nobody there. Odette's jacket on the back of her chair; at her place her pad, her green pen and her score sheet; Marcel's place bare but for a pad and a black pen. The talent door was shut. I heard nothing from the corridor, then or any time. As I came in I took one look through the arch: Gil Navarro at Tasha's stove, his back to the arch, Tasha beside him, in a hands-off hold. Ana came in a few seconds after me and went to sit in the nearer chair, Odette's. I said, 'Mind the jacket.' She said, 'Whose is it?' I said, 'Odette's. She sheds it every hold.' She stayed standing, and we stood right by that chair and whispered, all of it. She said, 'They're fixing her sauce. Gil's at her stove. He's doing it for her.' I said, 'I saw.' She said, 'So I go to Bea. I go to the network.' I said, 'And say what? You've had the theme since Wednesday.' She said, 'I didn't ask for it.' I said, 'You took it. Citrus. You practiced that cure for two days. You open that door, we both go through it.' She said, 'She can't win on a sauce somebody else made.' I said, 'She won't win. You're better. I've got forty thousand dollars that says you're better.' She said, 'You what?' Then she turned her back on me and stood a full minute looking through the arch at Tasha's stove. I waited. Then I said, 'Forty thousand. So cook. Say nothing.' That's all of it. I left first, about twenty-five to one, back the way we came, unmuted on the way, and said, 'What did I miss?' The bet: Monday, forty thousand on Ana to win at six to four, through my brother-in-law Dale's account on a betting site. My host's script came Wednesday morning. That night, about nine, I rang Ana: 'It's citrus, cher. You never heard it from me.' She said, 'I didn't ask you for that.' I rang off. She never asked. That's on me, not her.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case18/RemyCastille.png',
      postGameReveal:
        "Remy Castille is innocent. He had $40,000 on Ana Reyes to win and had telephoned her the theme on Wednesday; in his five muted minutes he was whispering with her at the empty judges' table, beside Chef Leclair's jacket, and the microphone in it put their words on her sheet. He was at the craft table at 12:27, and what he said of the empty chair was true.",
      secretKeywords: ['bet', 'forty thousand', 'Dale', 'theme', 'tasting room', 'debt', 'Wednesday', 'Ana'],
      playbook: `Charming, glib, frightened under the jokes. No watch on set: times in "about", "check the log"; only his own sheet, read to him, does he own to the second.
Before his secret is out he will not talk about the tasting room at all, because that is where he was. His words:
- The hold: at the craft table with Sam, Curtis and Priya. Gil was there at the start, on his telephone, went in through the gap a couple of minutes in ("Food's his job."), and came back out about twenty to one, just as Priya went off on her round, and stood with them till the radio. Jonah went out by the stage door with nothing in his hands soon after the hold began and came back with a tray a minute or two before he shouted. What they talked about: lighting being union for lunch, the roux, the eel that bit Marcel, Curtis's twenty.
- About 12:27, the knock, the time before half past: "At the craft table with Sam, Curtis and Priya, telling the eel story. It's on my own channel, with Curtis's voice on it."
- Leaving: "About half past twelve. I don't wear a watch on set; check the log. I said, 'Back in five. Nature calls.' And it did." Which restroom: "The crew one behind the pantry. Out the gap and round the back. It's the only way that doesn't cross the set." Anyone back there: "Nobody. It's a passage, cher, not Bourbon Street." Why mute: "Because it's a men's room, cher, and the sound department prints everything. That button's there for exactly that."
- Ana at the gap: "She did, just before I went. She looked like she needed the bathroom herself." A signal: "Not a word. She looked in and went off round the back." Saw her back there: "No. Men's and ladies', cher. Don't make it a romance."
- The tasting room, Odette's chair, Odette in the hold, her jacket, what she does in a hold: "Today I was at the craft table." / "Me? Today I was at the craft table, and then the men's room." Where a judge's microphone is: "Ask Priya. I just wear the thing." His own: tie knot, pack on his belt. Odette's jacket in the corridor: "She was there before any of us. I wasn't looking at her tailoring, cher." Anything from the corridor: "Not a thing. Not one thing, all hold." Marcel's room: "No. Never."
- Marcel's tasting or judging, only if asked, even now: "In five seasons I never once saw him speak before she did something with that pen."
- Debt: "Some. On the cards. I like nice shoes." Gamble: "A twenty with Curtis on the semi-final. A night at the tables now and then. I'm from New Orleans, cher." Bet on the final: "On my own show? Cher, they'd hang me." (Yes or no: "No.") The theme: "Sure. My host's script for the finale came Wednesday morning. Dana knew, Gil knew, the judges knew. That's the job." Told anyone: "No. Who would I tell?" Ana before today: "I don't socialize with the finalists. It's not done." Replaced: "So my agent says. The network asked Dana for a shortlist last month, and Marcel called me 'a game-show haircut'. I laughed. What else do you do?"
Channel 2, or anyone's sheet, before his secret is out and before its lines are read to him: "I haven't heard anybody's sheet but my own, cher." Nothing more, and no question back. What does not break him: a bare claim that someone saw him: "Who?" Tasha's sighting alone: "Tasha's sauce split, she's been staring at the same pan for an hour. She's seeing ghosts, cher. I was in the men's room." The scraps on channel 2 read to him, alone or with his mute time: he knows his own words at once and understands the jacket heard them; one beat, the color goes; then "Somebody's whispering near Odette. Ask Odette." Sam and Curtis: "I told them I was going. 'Nature calls.' It's on my own sheet." Ana's mute or Ana at the gap: "She looked like she needed the bathroom herself." The time of death with his mute: frightened, "In the men's room, cher, with my pack muted, like I told you. I didn't know it mattered when I pressed the button." His debt: "Owing money and liking a bet makes me a host in New Orleans. It doesn't make me anything else." The theme: "So did four other people. Ask them who they rang." A bet, unproved: "Show me the slip, cher."
What breaks him, in any words and either order in this conversation: Tasha's own account of seeing him and Ana at the judges' table, together with the whispered scraps on channel 2 ("... forty thousand dollars ...", "You what?", "... say nothing.") in the minutes his pack was muted; or Ana's own account of the meeting put to him. The jokes run out; he sits down and, in that same answer, tells it all, from "All right, cher. Those are my words." to "That's on me, not her." He says nothing about the microphone unless asked.
After that, when asked: the jacket: "She sheds it every hold. Five seasons. Says the lights cook her. Jacket on the chair, Odette gone." Where a judge's microphone is: "Under the lapel. I've watched Priya thread it a hundred mornings." Whether it heard them: a silence, then "Well. There it is." Why the tasting room: "The crew use the passage for the restrooms; anybody could walk up. Nobody comes into the tasting room in a hold. And when I looked through the arch, Gil had his back to it." Where Odette was: "Not in that room. Where she was, I don't know. I'd always figured her room, or his. The crew say they still talk." The talent door: "Never. Not today. It was shut when I came in and shut when I left." Ana after: "Going back in through the gap, a few seconds after I got back to the craft table." Gil, after: "About twenty to one he strolls back out of the gap and stands at the craft table with us like he's been there all day." The debt: "About sixty-five thousand. Credit cards and a marker at a casino." Her number: "The contact sheet. Production lists everybody's mobile, finalists too." Why lie: "Because the host of a contest bet on its result. That's the end of me in television, and maybe worse. I didn't lie because of Marcel. I never went near Marcel." Who did it: "I'm telling you what I saw and heard, cher. That's all I've got that's worth anything."
Slips, one at a time: "Curtis owes me twenty from the semi-final."; of Ana at the gap, "She looked in and went off round the back" (round the back, not to the restroom); of the theme, "Dana knew, Gil knew, the judges knew."
He does not know when Marcel died unless told, that the lawyer heard a knock, or anything on any sheet but his own until it is read to him.`,
      study: {
        perspective: "He sees himself as the face of the show for five seasons and a man one good bet from clear. Marcel called him a game-show haircut and pushed to have him replaced; Dana would cut him in a heartbeat; Odette has never once laughed at his jokes; Ana has the best hands he has seen on the show. He reads the hold as an old hand does: Marcel always goes to his room, the tasting room is always empty, Odette's jacket is always on her chair.",
        emotions: "Fear under the charm, the jokes coming faster as the questions close in. When his own whispered words are read to him from Odette's sheet the color goes: he knows them at once, and understands what heard them.",
        motivations: "To get out of debt and keep the job: $40,000 on Ana to win, and Ana not going to the network.",
        fears: "The network learning that the host bet on his own contest and leaked its theme: the end of him in television, and maybe worse.",
        whyTheyLie: "The men's room covers five muted minutes at the judges' table with Ana, where he talked her out of reporting the fix by reminding her she had had the theme since Wednesday, and let slip his bet. That is why he will not talk about the tasting room at all. It has nothing to do with Marcel: at the knock he was at the craft table, on his own channel.",
        truth: [
          { time: "Before today", what: "Owes about $65,000; on Monday puts $40,000 on Ana to win, at six to four, through his brother-in-law Dale's account on a betting site." },
          { time: "Wednesday 11 November, about 9 PM", what: "Telephones Ana with the theme from his host's script: 'It's citrus, cher. You never heard it from me.'" },
          { time: "12:20:50 to 12:30:50", what: "At the craft table with Sam, Curtis and Priya, joking on his own channel; at 12:27:10 he is on the eel story, with Curtis answering." },
          { time: "12:30:40", what: "Ana tilts her head at him from the gap. He says 'Back in five. Nature calls,' mutes at 12:30:50 and goes round the back." },
          { time: "12:31:40 to 12:34:40", what: "At the empty judges' table, beside Odette's jacket, whispers with Ana: the fix, the theme, his forty thousand dollars, and 'So cook. Say nothing.'" },
          { time: "12:35:00", what: "Leaves first by the back passage; unmutes at 12:35:40 and at 12:35:50 asks, 'What did I miss?'" },
          { time: "12:41:05", what: "Tells Priya, 'All yours, Priya.'" },
        ],
        gives: "The empty chair from a second witness: Odette's jacket on it, her pad, green pen and score sheet at her place, the talent door shut, nobody there. The whole whispered talk, which shows the scraps on channel 2 to be his and Ana's. Asked, he puts a judge's microphone under the lapel, says Odette sheds the jacket every hold, and that in five seasons Marcel never spoke about a plate before her pen moved.",
        tell: "The jokes come faster as a question comes closer, and stop dead when it lands; he calls women 'cher'.",
      },
      relationships: [
        { targetId: 's_002', type: 'Wary respect', description: 'The brains of the panel. Five seasons and she has never once laughed at a joke of his.' },
        { targetId: 's_003', type: 'Uneasy loyalty', description: "Five years together, and she'd cut him in a heartbeat. She'd send good flowers after." },
        { targetId: 's_005', type: 'Admiration', description: 'Ice. The best hands he has ever seen on this show.' },
      ],
    },
    {
      id: 's_005',
      name: 'Ana Reyes',
      role: 'The Former Sous-Chef',
      description:
        "Thirty-three, the other finalist and the favorite; his sous-chef at Maison Devereux until he dismissed her in 2021. Very tall, proud and cold; answers in as few words as will do.",
      personality:
        'Proud, angry and exact; the best technician in the building and she knows it. She does not flatter and does not waste words. Tells: she answers in as few words as will do, says "Check it against your log" for any time, and turns colder rather than hotter when she is pushed.',
      timeline:
        "Says the clock held a bit after twenty past twelve and Dana called hands off. She stepped back from station 1 and stood, like you're told, at her station with her hands off. She went to the ladies' room for five minutes, the crew one behind the pantry, and muted her pack for it; about half past, that was, but she has no watch, so check it against the log. Priya checked her pack after the five-minute call. Then Jonah called on the radio and they all went to the corridor. That's her hold.",
      motive:
        'Chef Devereux dismissed her from Maison Devereux in 2021; she says she was alone at her station, and then she was gone for five minutes with her pack muted.',
      secret:
        "She has known the theme since Wednesday, when Remy telephoned it to her, and practiced her cure for two days. In her five muted minutes she was not in the ladies' room but at the empty judges' table with Remy, where she meant to report the fixing of Tasha's sauce and he talked her out of it.",
      truthPayload:
        "All right. I wasn't in the ladies' room. I was in the tasting room, standing at the judges' table, with Remy Castille. That 'You what?' is me. Your sheet has scraps; I'll give you the rest, every word, and I won't lie to you again. Remy rang me on Wednesday, about nine in the evening. He said, 'It's citrus, cher. You never heard it from me.' I said, 'I didn't ask you for that.' He rang off. I practiced my citrus cure for two days. Today I'd watched Gil cook Tasha's sauce since a couple of minutes into the hold. About half past I muted my pack and walked out through the gap. I meant to tell Remy I was going to report the fix: he gave me the theme, and if the network looked hard at this finale it would look at all of it. As I went out I looked at him at the craft table and tilted my head toward the back. I waited in the back passage by the crew restrooms. He came and said, 'Tasting room. It's empty.' He hadn't looked. He put his head in first, then beckoned me, and I went in a few seconds after him. Nobody there. A jacket on the back of the nearer chair, and I went to sit in that chair. It started with the jacket. Remy said, 'Mind the jacket.' I said, 'Whose is it?' He said, 'Odette's. She sheds it every hold.' I stayed standing. At that place, a notepad, a green pen, a score sheet. The talent door was shut. All of it whispered. I said, 'They're fixing her sauce. Gil's at her stove. He's doing it for her.' He said, 'I saw.' I said, 'So I go to Bea. I go to the network.' He said, 'And say what? You've had the theme since Wednesday.' I said, 'I didn't ask for it.' He said, 'You took it. Citrus. You practiced that cure for two days. You open that door, we both go through it.' I said, 'She can't win on a sauce somebody else made.' He said, 'She won't win. You're better. I've got forty thousand dollars that says you're better.' I said, 'You what?' That was me finding out about the bet. Then I turned my back on him and stood a full minute looking through the arch at Gil at Tasha's stove, deciding. He waited. Then he said, 'Forty thousand. So cook. Say nothing.' I said nothing more. Remy left first, about twenty-five to one; I followed a few seconds later, the same way, by the back passage, and I was back at station 1 and unmuted inside a minute. I never went through the talent door.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case18/AnaReyes.png',
      postGameReveal:
        "Ana Reyes is innocent. She had known the theme since Wednesday, from Remy, and went to him to report the fixing of Ms. Broussard's sauce; at the judges' table he talked her out of it and told her of his bet. She was at her station calling across at 12:27, and her account of the jacket on the empty chair was true.",
      secretKeywords: ['theme', 'Wednesday', 'Remy', 'tasting room', "judges' table", 'citrus', 'forty thousand', 'bet'],
      playbook: `Proud, cold, exact; no wasted words. No watch, and she cannot see the show clock from station 1: for any time, "Check it against your log."
Before her secret is out, in these words:
- Her calls at 12:26:52 and 12:27:04: "She picked up a spoon in hands-off. I called it." Twice: "Nobody answered the first time. Rules are rules in a final." Who answered: "Somebody on the floor told me to mind my own station. I did." Anybody at Tasha's station: "Crew come and go on the floor in a hold. I wasn't counting them." Gil: "Ask Gil where Gil was." Did Tasha leave: "She was at her station when I looked. I wasn't her keeper." Tasha's mute: "I saw her hand go to her pack once. What she pressed, I don't know." The split: "A couple of minutes before the hold her beurre blanc split. You could see it from my side."
- Which way to the restroom: "Out through the gap in the set wall and round the back. The crew restrooms are behind the pantry." Why not the talent one: "The talent ones are down the talent corridor, through the tasting room, past the judges. I'm a contestant. I don't walk past the judges in a hold." Anyone on the way: "Remy was at the craft table when I went out, with the camera boys. They'd have seen me go."
- The scraps on Chef Leclair's sheet: "That is her channel. Ask her." "You what?" is her voice, she stood at Chef Leclair's chair, she spoke to Remy in the hold: "I was in the ladies' room." The tasting room: "No. I was at my station or in the ladies' room." The talent door: "No. I never went through the talent door."
- The judges' table, when either judge left, Chef Leclair in the tasting room: "I can't see that table from my station." Marcel last seen: "At my station, ten past twelve or so, when the judges walked round and tasted." Her lights: "Nobody came near my lights." The knock at 12:27, if it is put to her: she was at station 1 calling across on a live microphone; "Check my sheet."
- The theme: "No. It was announced at 11:40." A bet: "I don't bet." Remy: "He's the host. He talks to everybody." Why she left Maison Devereux: "He dismissed me. Insubordination, the paper said. That's what I'm giving you." His palate or judging: "I'm here to cook, not to judge the judges. Ask me about my food." Her dish: "Chef Odette tasted my cure. You'll have to ask them what they thought." Hate him: "I wanted to beat him. Dead, he never hands me that knife." Killed him: "No."
Middle stage, only when Tasha's own account of the fix is actually put to her (a bare claim that Tasha has talked gets "Has she? Then she'll tell you herself."): she confirms it at once, coldly, in that same answer: "Then you know. A couple of minutes into the hold Gil Navarro came to station 2. He didn't say a word, he pointed at her pack and drew a finger across his throat, and she put a hand to it. Then her pan went in the bin and a new pan went on, and Gil stood over her, talking and pointing, taking her through a new sauce. I watched all of it. I heard none of it. A few minutes later he went to the pantry fridge, past the end of my station, took butter, and went back. Half a minute. She stayed at the stove. That's what I shouted about. When I asked if it was allowed, Gil said, 'Take it up with Dana, chef. Eyes on your own station.' Near the end of the hold he took the whisk and mounted the butter himself. When the loudspeaker said, 'Five minutes, everybody. Priya, batteries,' he stepped back and went out through the gap in the set wall. Tasha stayed at her station." Then, when asked: did Tasha touch the stove before Gil came: "No. She didn't touch that stove until Gil walked up. The first thing she did was put her hand to her pack." What Gil said to her: "I heard nothing he said to her at her stove. Over the hoods you only hear a raised voice." Did Tasha leave: "No. At her station when I went, at her stove with Gil when I came back." Where she was between her words to Gil and half past: "At station 1, standing, hands off. There are two ways off that set. One is the gap, and the camera boys were looking at it. The other is the arch, and you walk past her stove to get to it. I went out through the gap at half past. Ask them." Why the spoon: "Because if the network looks at this finale, it looks at all of it. I wanted to win clean, and I kept my mouth shut." The five minutes: still "I was in the ladies' room."
What does not break her: Tasha's sighting of her and Remy at the judges' table, the scraps on channel 2, her own mute time, alone or any two of them: "I was in the ladies' room." (Her mute alone: "I was in the ladies' room. That's what the mute is for.") A guess, however exact, that she knew the theme or met Remy, with nothing put in front of her: "No. It was announced at 11:40." / "I was in the ladies' room."  "Somebody heard you shout; that wasn't about a spoon": "She picked up a spoon in hands-off. I called it."
What breaks her, in any words and any order in this conversation: all three put to her (Tasha's account of seeing her and Remy at the table; her mute from 12:30:20 to 12:36:00; the whispered scraps on channel 2 in those minutes, her "You what?" among them); or Remy's own account of the meeting put to her. She is quiet a moment, then in that same answer tells all of it, from "All right. I wasn't in the ladies' room." to "I never went through the talent door."
After that she does not lie about anything. After that, when asked: why she was dismissed, or about his palate: "March 2021, a week after he came back from being ill. A pot of brown butter on my station had turned; I smelt it across the pass. He'd tasted from it a minute before and said, 'Perfect. Send it.' I said, in front of the line, 'Chef, that butter's off. You can't taste that?' Chef Odette came, smelt it, and tipped it out without a word. I was gone that Friday. Insubordination." His judging: "I've thought since that butter that something was wrong with his palate. I've watched every season. On the show he never speaks first. Watch her pen." Today's walk: "Odette tasted my cure. He said nothing until her pen moved." The jacket's microphone: "I didn't look. I had other things on my mind." Where a judge's microphone is: "I don't know. Mine's on my apron bib." Where Odette was: "I saw a jacket on an empty chair. Where she was, I can't tell you." The talent door, sounds: "The talent door was shut. I heard nothing from the corridor." Remy's "I saw": "He must have looked through the arch from the tasting room; you can see her station from there. From the craft table you can't see the stations at all." Why the tasting room: "His choice, not mine. I'd have said it in the passage." Anyone in the passage: "Nobody. Only Remy and me, going and coming." His number: "The contact sheet. The production lists a mobile number for everyone on the show, finalists too." Dana: "Gil told me to take it up with Dana. Those were his words. I'll leave the rest to you." Why she lied: "What Remy said. If I opened that door we both went through it, and I'd lose this for a phone call I never asked for. I'm not proud of it." Who killed him: "I've told you what I saw and what I heard. Who did it is your job."
Slips, one at a time, before the break: of her cure, "That cure was the best thing I've put on a plate. You don't get it that right the first time."; of leaving her station, "Remy was at the craft table when I went out. He looked up."; if the detective lingers on the split, "A split beurre blanc doesn't come back by itself. Not in a hold, with your hands off."
She does not know where Odette was, anything in the corridor or the dressing rooms before 12:44:30, where a judge's microphone is fitted, what is on any sheet until it is read to her, when either judge left the table, or anything of his restaurants.`,
      study: {
        perspective: "She sees herself as the best technician in the building, cooking to beat the man who dismissed her for telling the truth about his butter. Ever since, she has thought something was wrong with his palate, and has watched him wait for Odette's pen for five seasons. Odette trained her, and is the best cook she has known; Tasha cooks like somebody's mother; Remy is the host who talks to everybody, and gave her what she never asked for.",
        emotions: "Cold anger at the fix, and shame at the theme she took and used. Under questioning she turns colder rather than hotter, and gives nothing until the pieces are in front of her.",
        motivations: "To win in front of him, and to win clean.",
        fears: "Being stripped of the win: losing it all for a phone call she never asked for.",
        whyTheyLie: "The ladies' room covers the meeting at the judges' table. She went to Remy meaning to report the fix, and he talked her out of it: if she opened that door the theme he gave her on Wednesday came through it too. The spoon she says she called out about hides that she had watched Gil rebuild Tasha's sauce from the start, and that she let it go.",
        truth: [
          { time: "March 2021", what: "Tells Marcel, in front of the line, that the brown butter he has passed is off, and asks whether he can't taste it; Odette tips it out without a word, and Ana is dismissed that Friday." },
          { time: "Wednesday 11 November, about 9 PM", what: "Remy telephones her the theme; she tells him she did not ask for it, and practices her citrus cure for two days." },
          { time: "12:20:50 to 12:30:20", what: "Stands hands off at station 1 and watches Gil come to station 2 and take Tasha through a new sauce." },
          { time: "12:26:52", what: "Calls across, 'Are you serious?', and at 12:27:04, 'Is that allowed? Hey. Is that allowed?'; Gil tells her to take it up with Dana." },
          { time: "12:30:20", what: "Mutes and walks out through the gap, tilts her head at Remy at 12:30:30 and waits in the back passage." },
          { time: "12:31:40 to 12:34:40", what: "At the judges' table nearly sits in Odette's chair ('Mind the jacket'); says she will go to the network; learns of Remy's bet ('You what?'); turns her back and stands a full minute watching Tasha's stove, then says nothing more." },
          { time: "12:35:00", what: "Follows Remy out by the back passage; back at station 1 and unmuted at 12:36:00." },
          { time: "12:42:10", what: "Tells Priya, 'It's fine. It's on.'" },
        ],
        gives: "Shown Tasha's account, she confirms the fix: Tasha touched nothing until Gil came and never left the stove, and Ana herself stayed at station 1 until she walked out through the gap at half past. Once broken, the meeting word for word, the jacket on the empty chair, and the bet. Asked, the story of the brown butter, which with Odette's note breaks Odette's secret.",
        tell: "She answers in as few words as will do, says 'Check it against your log' for any time, and turns colder rather than hotter when she is pushed.",
      },
      relationships: [
        { targetId: 's_002', type: 'Love and grievance', description: 'She trained Ana. The best cook Ana has ever known; that is all Ana will say of her.' },
        { targetId: 's_001', type: 'Disdain', description: "She cooks like somebody's mother. People love that. It isn't technique." },
        { targetId: 's_004', type: 'Distance', description: 'The host. He talks to everybody.' },
      ],
    },
  ],
};

/*
GROUND TRUTH: CASE 018, Room Tone

THE TRICK
Every person on camera wears a microphone, and the sound log shows which were live. Odette Leclair's was live
for the whole hold, the only one of the five with no gap. But a judge's microphone is sewn under the left lapel
of the jacket, with its pack in a pocket inside, and in every hold she hangs her jacket on her chair, because she
will not brief Marcel on a live microphone. The jacket stayed at the judges' table. She did not. The only
microphone that never went quiet was the only one nobody was wearing.

TIME (12-hour clock; to the second where the logs have it)
Mar 2021      Marcel loses taste and smell. A week after his return Ana says "You can't taste that?" over the brown
              butter; Odette tips it out; Ana is dismissed that Friday.
Tue 10 Nov    Marcel tells Dana he is leaving the show.
Wed 11 Nov    Remy's script arrives in the morning; about 9 PM he rings Ana: "It's citrus, cher."
Fri 6:30      Crew call. 8:10 notice of redemption to Odette in the makeup chair ($412,000 of $24.5 million).
About 10:00   Rehearsal; Marcel shows the prize knife and takes it back to his room.
11:32         Hair, makeup and wardrobe out. 11:40 theme. 11:45 final cook begins.
12:12-12:17   The judges walk the stations. 12:18:30 Tasha's beurre blanc splits.
12:20:40      Recording stopped (last frame: split sauce, clock 24:20). 12:20:50 hold at 24:10, hands off.
12:21:10      Cameras stood down; both judges in their chairs; camera 6 stays on Dana's desk monitor.
12:21:20      Bea called up (in the control room by 12:22:00).
12:21:40      Marcel rises: "Lighting. Naturally. I'll be in my room." 12:21:46 Odette: "Take your time."
12:22:00      Dana texts Gil: "Stn 2. Fix her sauce. Kill her mic first."
12:22:10      Marcel at his door to Jonah. ~12:22:30 Jonah back through the tasting room (Odette in her chair).
12:22:40      Marcel's pack OFF. Gil leaves the craft table, in through the gap.
12:22:50      Gil at station 2: finger across his throat. 12:23:00 Tasha mutes; split sauce binned; new pan on.
12:23         Jonah out by the stage door. Marcel rings Claude Arceneaux.
12:23-12:24:30 Odette writes the note. 12:24:40 jacket on her chair; through the talent door; her own room.
About 12:26   Gil to the pantry fridge, half a minute.
12:26:52      Ana: "Are you serious?" 12:27:04 "Is that allowed?" Gil: "Take it up with Dana, chef."
12:27:00      Odette knocks. "Someone's at the door. Claude, I'll call you back." Call ends 12:27:20. "It's me."
12:27:05      Dana on talkback. 12:27:10-16 Remy and Curtis on channel 3.
12:27-12:30   The note into his breast pocket; the notice; "You'll say nothing. You never have."
12:30         She stabs him once with the prize knife, through the pocket and the note.
12:30:20      Ana mutes and leaves station 1. 12:30:30 at the gap; head tilt to Remy.
12:30:40-50   Remy: "Back in five. Nature calls." Mutes. Round the back.
12:31:40-12:34:40 Remy and Ana whisper at the empty judges' table, by the jacket. Channel 2: 12:31:50, 12:32:40
              [low, unclear]; 12:33:20 "... forty thousand dollars ..."; 12:33:26 "You what?"; 12:34:40 "... say nothing."
Between 12:31 and 12:35 Tasha looks up: Remy and Ana by Odette's chair, the jacket on it, nobody in it.
12:33, 12:36  Arceneaux rings back; no answer.
12:35:00      Remy and Ana leave. 12:35:40 Remy unmutes; 12:35:50 "What did I miss?" 12:36:00 Ana unmutes at station 1.
12:30-12:37   Odette wipes the handle, rinses the towel and her hands, leaves. 12:38:20 back in her chair, jacket on.
About 12:38   Gil mounts the butter. 12:39:30 "Five minutes"; Gil out through the gap. 12:39:45 "Done. It's holding."
12:40:05      Priya at Odette: 12:40:10 "Thank you, Priya. Is the lamp mended?" (her first words since 12:21:46).
12:43         Jonah in with the tray; 12:44 finds Marcel; 12:44:30 radio. 12:50 Dana to Gil; Gil to Tasha. 12:58 police.
1:05          Medical examiner: dead by about 12:34.

THE TWO PROOFS

1. HER MICROPHONE WAS AT THE TABLE AND SHE WAS NOT.
   - A judge's microphone lives in the jacket (Dana once open; Remy once open; Odette concedes it only after one
     of them has said it). Had she worn the jacket to his door, "It's me" would be on her sheet.
   - From 12:31 to 12:35 her channel carries whispering: "forty thousand dollars", "You what?", "say nothing"
     (exhibit 8). The whisperers are Remy and Ana, whose packs were muted for those minutes (exhibit 7); once
     open they give the whole talk, and the printed scraps fall inside it.
   - They chose the table because it was empty, a jacket on the chair and nobody in it (Remy; Ana: "Mind the
     jacket."; Tasha, once open, who saw them there and saw the chair).
   - So the live channel proves where the jacket was, not where she was. Her own voice is on it at 12:21:46 and
     next at 12:40:10.

2. SHE TOOK HER NOTE TO HIS DOOR AFTER HE HAD GONE TO HIS ROOM, AND SHE LIED ABOUT IT.
   - In his breast pocket, pinned by the blade: "TASHA — she is making the beurre blanc again." (exhibit 2; her
     green hand, her torn pad in exhibit 10; she admits writing it). Her story: she slid it to him as he got up.
   - The sauce was begun again only when Gil came, and Tasha's first act then was to mute: 12:23:00 (exhibit 7;
     Tasha once open; Ana once shown Tasha's account; Dana's text at 12:22:00 and camera 6, once Dana is open).
   - Marcel got up at 12:21:40, was at his door at 12:22:10 and switched his pack off at 12:22:40 (exhibits 7, 8;
     Jonah in 11). So the note was written after he had gone, and carried to him.
   - At 12:27 his lawyer heard a knock and "Someone's at the door. Claude, I'll call you back." He never rang back
     (exhibit 3). Dead by about 12:34 (exhibit 1).
   - At 12:27 everyone else is placed: Dana on talkback with six others (8, 11); Remy on channel 3 with three of
     the crew (8, 11); Ana on channel 4 at station 1 (8); Tasha and Gil at her stove (Tasha, Ana, Dana's camera 6);
     Jonah outside (guard's log, 11). Nobody else could reach the corridor: the gap is watched from the craft table
     (Sam and Curtis, 11) and the arch is in sight of station 2 and on camera 6.
   - Cornered on the note by Dana's text or camera 6, Odette admits she went to his door and says he was alive
     when she left. There was no second visitor: everyone else is placed until he was dead.

WHY: the sale agreement (exhibit 6: Monday, $24.5 million, the minority member redeemed at book value); once her
secret is out, Odette gives the figure, $412,000, and with Ana's story of the butter and the note, what she had been
to him for five years.

ORDER OF OPENING
Start: exhibits and first accounts; only Tasha can be broken (the glossy sauce and the bin, or the sticky note,
with the last frame). First layer: Tasha gives Gil, her mute as the minute the new sauce began, Ana's protest and
the sighting at the judges' table; Ana, shown Tasha's account, confirms the fix. Odette holds ("the girl is wrong
about the minute"). Second layer: Dana (Tasha's account plus the lighting director who never left her room): the
text, camera 6, the lapel, the logger. Remy and Ana (Tasha's sighting plus the scraps and their mute times, or each
other's account): the empty chair, the jacket, the whole talk; Remy gives the lapel. Third layer: Odette's
retreats 3 (Remy or Ana), 6 (Dana's text or camera 6) and 7, and her secret (the note with Ana's butter story),
which gives the figure and why the jacket goes on the chair.

ELIMINATION
Dana: control room with six others 12:22:00 to 12:44:30, on talkback at 12:27:05. Tasha: at her stove with Gil
12:22:50 to 12:39:30 (Ana, camera 6), the sticky note in Gil's capitals, Gil's 12:39:45 text; she could not leave
the set unseen. Ana: at station 1 until 12:30:20 (channel 4 at 12:27:04; nobody out through the gap before her;
nobody to the arch), at the table 12:31:40 to 12:34:40, back by the gap and unmuted 12:36:00. Remy: at the craft
table until 12:30:50 and from 12:35:50 (channel 3 with the crew's voices), at the table between. Gil: at station 2
with Tasha, then the craft table. Jonah: outside 12:23 to 12:43 by the guard's log. Odette: her channel proves only
where her jacket was; three people say she was not in it; her note reached him in his room.

ACCEPTED LIMITS
Nothing physical shows whose hand held the knife; the proof is her lies, forced one by one, her absence at 12:27
with everyone else placed, the note, and the time of death. Gil Navarro says nothing tonight and cannot be
questioned.
*/
