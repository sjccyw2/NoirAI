import { Scenario } from '../types';

export const CASE_023: Scenario = {
  id: 'case_023',
  title: 'A New Day',
  era: 'The Bellport Morning Ledger, Ledger Square, Bellport, city election night, Tuesday 2 to Wednesday 3 November 1965',
  difficulty: 'Medium-hard',
  introText: `You are the detective called to the Bellport Morning Ledger, on Ledger Square in Bellport, at half past two on Wednesday morning, 3 November 1965: city election night. The Ledger's Election Extra called the mayor's race for the reformer Martin Sloane, until at 12:33 the Board of Elections found an adding-machine error and Mayor Tom Grady was re-elected.

At 12:41 Russell Brice, managing editor of Grady's paper, was found in his darkened office, locked from outside, struck once on the head. The building has been shut since 12:44. Councilman Harry Kolar, his oldest friend, was with him after midnight and says he left him low but alive at ten past, minding some old papers for him. The papers were sealed in Kolar's envelope in the publisher's safe; the lieutenant opened it at 2:00, listed what was in it, and sealed it again for the prosecutor.

Lieutenant Kerrigan suspects Sloane's people and has asked Mr Danaher and Miss Abernathy to stay. The five: Edward Fallon, the Mayor's press secretary; Councilman Kolar; Amos Wheelock, the publisher; Ruth Abernathy, night city editor; Philip Danaher, Sloane's campaign manager. The scene is Brice's office, with the sergeant's records on a table inside the door.`,
  commonKnowledge:
    "On city election night, 2 to 3 November 1965, Bulletin 8 put Martin Sloane ahead at 11:31, and from about a quarter to twelve everyone in the Ledger building, of both camps, took it that Mayor Grady had lost; at 12:33 the Board's correction, Bulletin 11, put Grady back in. At 12:41 Gus Lindqvist found Russell Brice dead in his office, struck on the head; the doors were shut at 12:44. All five have been told only that Brice was found dead in his office at 12:41, struck on the head: nothing of how, of the time he died, or of the police's papers.",
  summary:
    "Election night, 1965: a newspaper calls the race for the reformer, the count is corrected an hour later, and its managing editor is found dead behind his locked door.",
  tags: ['#ElectionNight1965', '#TheFalseHour', '#StopPress'],
  crimeScene: {
    victimName: 'Russell Brice',
    causeOfDeath: 'Struck once on the head',
    location: "His office at the end of the editors' corridor, third floor of the Bellport Morning Ledger, Ledger Square, Bellport",
    timeOfDeath: 'Not fixed. Found at 12:41 AM; the police surgeon\'s finding is among the statements.',
    clues: [
      `The office, as Gus Lindqvist found it at 12:41.\nThe desk telephone stands upright, receiver on, its steel base's edge marked. The lamp was off and the key turned in the outside of the lock; Gus turned it back and put the lamp on. On the desk: the marked Extra, and an unsigned typed sheet on City Hall press-office paper:\n"Tonight's margin, 6,470, is less than what the river wards cost the Mayor this autumn in walking-around money: $86,000."`,
      `The marked Extra.\nEditorial page unchanged: "The City Decides" (Brice's, neutral). Across it in his blue pencil:\n"City p.12: kill FOUR MORE YEARS (standing). Sub NEW DAY – mine, 2 tks."`,
      `The editions and the bulletins.\nState edition, press 9:38: CLOSE RACE. Election Extra, press 11:58: SLOANE OUSTS GRADY. City edition, press 1:06: GRADY RE-ELECTED.\nBulletin 9, 11:52: Sloane by 6,470.\nBulletin 11, 12:33: "CORRECTION. Bulletins 8, 9 and 10 overstated Sloane by 10,000. Corrected: Grady 185,940, Sloane 180,310."`,
      `The killed editorial page proof, locked 12:22, "KILL – replate 12:36 – G.L." across it. Its editorial, "A New Day", ends:\n"This newspaper has not always printed all it knew. Since 1962 it has kept papers it chose not to print. Tonight a member of the Mayor's own staff has told us what the river wards cost. We will not keep those papers longer. They will go tonight where they belong."`,
      `The copy cutter's book (composing; each take stamped the minute it lands):\n12:01 EDIT NEW DAY tk 1 (R.B.)\n12:06 CONTRACTS (R.A.) overset, hold\n12:09 TO OUR READERS (A.W.) p.1 box\n12:14 EDIT NEW DAY tk 2 (R.B.)\n12:36 REPLATE: kill NEW DAY, sub FOUR MORE YEARS (standing); kill TO OUR READERS`,
      `Mae Corrigan's pad and safe log. Every man going down the back stair is written; one coming up, as she sees him.\n12:03 Mr Brice rang for Councilman Kolar. 12:04½ Councilman K. down the back stair.\n12:13 Mr W. down the back stair. 12:14 up.\n12:15 Mr Danaher on 402 to Mr Brice. No answer.\n12:16 The Lakeview on 401, their count. Off 12:18.\n12:18 Councilman K. at my desk (did not see him come up); his envelope out.\n12:29 Mr Danaher down the back stair. 12:33 up.\nSAFE. Councilman K.'s envelope: in 9:40, out 12:18, in 12:24, opened 2:00 by Lt. Kerrigan. No other entry.`,
      `The switchboard sheet, under its printed head: "CALLS PUT THROUGH TO EXT. 300, AND OUTSIDE CALLS FROM IT. House calls between extensions are dialled direct and do not pass the board."\n12:06 300 out, LA 2-4400.\n12:15 402 to 300 – rang, no answer.\n12:24 night desk to 300 – rang, no answer.`,
      `Sloane headquarters' call sheet, Carlton Hotel:\n12:16 Mr Danaher from Ledger to suite – off 12:28.\n12:21 Man, no name, "a friend at the Ledger": "Tell Mr Sloane he'll want friends who can deliver. He has one. Whatever the Ledger is selling you, I can do better. I'll ring again at one."`,
      `Kerrigan's inventory of Kolar's envelope, opened at 2:00:\n$6,400 in pay envelopes. One library folder, 62-114, label "DO NOT FILE". In it: a statement signed "E. Calder", May 1962; nine photostats of Calder Paving cheques payable to R. & K. Consultants; a Carlton Hotel card with terms in ink; one carbon flimsy: a single sheet of typed copy.\n2:05. The carbon, shown alone to Miss Abernathy: "Mr Brice's editorial, the one killed at the replate."`,
      `Statements.\nBenny Ott, copy boy, run sheet: "12:18 AP 12:13 bulletin to M.E. Dark, key turned outside. Nobody at that end. Basket."\nThe copy desk and the elevator man, on the editors' corridor, 11:54 to 12:41: "The mayor's man in the bow tie down the front stairs into the editorial writers' room, 11:54. Mr Danaher to the end, 11:54, back 12:00. Miss Abernathy, 11:59, back 12:01. Benny, 12:03 and 12:18. The bow tie along to the end about 12:11, back later; we didn't time it. Gus, 12:41. Nobody else."\nArt Haley, political writer: "Fallon sat down at the board-room typewriter beside me about a quarter past twelve and typed till the correction."\nDr Hamill, police surgeon: "One blow to the left temple; the edge of the telephone's base fits it and is marked."`,
    ],
    backgroundStory:
      "What follows is the public story and the building's word, not printed on any exhibit except where an exhibit says the same: never tell the detective that a fact from here is in the case file. The boss is the detective called to the Bellport Morning Ledger, Ledger Square, Bellport (a Great Lakes steel city of 700,000), at 2:30 on Wednesday morning, 3 November 1965, after city election night: Mayor Tom Grady, who has held City Hall for sixteen years, against the reformer Martin Sloane. All autumn Sloane promised \"a special prosecutor for City Hall contracts, sworn in on the first day\"; the county prosecutor is a Grady man. The boss works in Brice's office, with the sergeant's records on a table inside the door. How the count travels: in each of the city's 1,128 precincts the inspectors of both parties read the lever machines and sign two returns; a patrolman carries one to the ward's station house, which telephones its precincts to the Board of Elections' tally room at City Hall; the Board adds them on a running-total adding machine and issues numbered, timed bulletins of the city totals to the City Hall press room (AP, UPI, the Ledger, the Evening Star, WBEL-TV); the ward sheets are not released. A ward leader's captains telephone him his own precincts, so he knows his own ward's margin and nobody else's. Grady's headquarters is at the Lakeview Hotel and keeps its own tally from its inspectors' calls, far behind the Board's; Sloane's headquarters is at the Carlton Hotel. The Ledger's City Hall line calls each bulletin up to the board room, where it is chalked within a minute of its issue. The building: one public door on Ledger Square, where Otto Fisk, the lobby guard, keeps the visitors' book; a staff door on Mill Alley with the timekeeper's clock; the loading dock is manned; presses in the basement; the composing room on the second floor. Third floor, the newsroom: an open room; along its north side a glass partition (wood to the waist, glass above) screens the editors' corridor, which runs east from the landing (front stairs and elevator) past the wire room, the library and the editorial writers' room to an empty secretary's alcove; there it turns a blind corner into the last eighteen feet: Brice's door, and opposite it the door of the publisher's private stair. The last eighteen feet have no window and no other door. The copy desk faces the glass and sees the whole corridor from the landing to the alcove, and anyone moving in it; it cannot see round the blind corner. Ike Feeney sits in the slot. Brice's office: a desk facing the door, his desk telephone on it (his extension, 300), a separate direct outside line on the wall, a lamp on the desk, his typewriter on a side table, his tube to composing on the wall behind the desk, the window behind the desk on the square, three floors down. By custom the editorial page is the managing editor's, and his copy goes straight down his own tube. The door has a frosted glass panel, lit when the lamp is on, and a mortise lock. On long nights Brice leaves the key in the outside of the lock so the night editor can lock up after him; a key turned from outside means he has gone out. A wire basket hangs on the door for copy left when he is out or the door is shut. His rule to copy boys: knock, and never open a shut door. The publisher's private stair runs only between Brice's end of the corridor and the publisher's anteroom on the fourth floor: one straight, narrow flight of twenty-two steps with a door at each end, half a minute for a man taking it steadily, and no other door. Fourth floor: the board room at the west end, tonight Mr Wheelock's returns party, about three hundred guests of both camps; the front stairs and elevator come up there; the anteroom at the far east end, about a hundred feet along, half a minute's walk. In the anteroom Mae Corrigan, the publisher's secretary, has her desk facing both the corridor door and the private-stair door, with the publisher's safe behind her; Mr Wheelock's study opens only from the anteroom and has his own direct outside line, dialled, not through the switchboard, which nothing records. Mae has her own extension (401); the anteroom line (402) is on a side table for guests. Leon Barras, the steward, carries messages. Mae never leaves her desk on election night. With its corridor door shut the anteroom is quiet. From the fourth floor to the third there are only the elevator (Joe Kasza runs it) and the front stairs, both landing in full view of the copy desk, and the private stair, which passes Mae's desk. The switchboard: a manual cord board in the lobby with a dial exchange for house calls; the night operator is Agnes Toll. Calls between house extensions are dialled direct and do not pass the board; outside calls in and out go through the board, and so, on Mr Brice's standing order, does every call to ext. 300. Brice's wall line is direct and does not. The safe: by custom on election night each ward leader at the party lodges a sealed envelope with Mae, the precinct workers' money, \"to be called for\"; Mae logs each in and out; nobody opens them. Sound at Brice's end: a voice raised in the office can be heard, words and all, in the last eighteen feet and in the open doorway at the foot of the private stair; ordinary talk is a murmur there; through the shut door at the foot of the stair a raised voice is only a voice, no words; nothing said in the office carries round the blind corner. The wire room's bulletin bells are heard along the corridor and in the newsroom, but not round the blind corner, through Brice's shut door, or on the fourth floor. On election night this plant takes about eighteen minutes from a locked page to papers off the press. The people: Russell Brice, 58, the dead man, managing editor for twelve years; the Ledger has supported Mayor Grady throughout. Harry Kolar, 56, Councilman for the 3rd (river) Ward, a Grady man and a ward leader, Brice's oldest friend; every election night he watches the count from the Ledger and lodges his ward's envelope in Mae's safe. Philip Danaher, 48, Sloane's campaign manager, a guest. Ruth Abernathy, 39, night city editor. Edward Fallon, 34, Mayor Grady's press secretary, a guest; a bow tie. Amos Wheelock, 71, publisher, host of the party. Others, not suspects, none of whom the boss can question: Mae Corrigan; Leon Barras; Agnes Toll; Gus Lindqvist, night editor; Ike Feeney; Benny Ott, copy boy, 17; Frank Dolan; Art Haley, political writer; Ida Sorensen, night librarian; Sid Marek, the Ledger's man at City Hall; Joe Kasza; Otto Fisk; Lieutenant Kerrigan; Dr Hamill, police surgeon. The night, as all five know it: the State edition went to press at 9:38, CLOSE RACE. At 11:31 Bulletin 8 put Sloane ahead; at 11:34 the Ledger's desk called the race for Sloane; at 11:40 the AP called it; at 11:45 WBEL projected it; from then on everyone in the building, of both camps, took it that Grady had lost. The Election Extra went to press at 11:58, came up to the party and the newsroom at about 12:02, SLOANE OUSTS GRADY, and was on the street at 12:05. At 12:33 the Board issued Bulletin 11, the correction; Sid Marek rang it to the city desk at 12:33 and Ruth Abernathy called it out; at 12:34 Gus rang Mae with it for Mr Wheelock, Mae sent Leon, and at 12:34½ Leon called it out in the board room. Grady was re-elected. At 12:41 Gus found Brice dead in his office, struck on the head; he came back to the night desk and rang Mae for Mr Wheelock and rang the police; Mr Wheelock went down the private stair at 12:43; the doors were shut at 12:44 and nobody has left since; by about a quarter to one it was known on both floors that Brice was dead. Lieutenant Kerrigan came at 12:52 and the police surgeon at 1:00; at 12:55 a patrolman sent the guests in the anteroom back to the board room, keeping only Mae, Mr Wheelock, and the two guests Mae said had used the private stair, Councilman Kolar and Mr Danaher. The City edition went to press at 1:06, GRADY RE-ELECTED. At 1:15, on the police captain's order, the patrolman let Mr Wheelock and Mr Danaher leave the anteroom; Mr Wheelock went down and made Ruth Abernathy acting managing editor; Mr Danaher and Miss Abernathy were asked to stay in the building. The lieutenant suspects Sloane's people. All five have been told only that Brice was found dead in his office at 12:41, struck on the head: nothing of how he was struck, of the time he died, or of the police's papers. THE SERGEANT'S FULLER RECORDS. NONE OF WHAT FOLLOWS IS PRINTED ON ANY EXHIBIT IN THE CASE FILE: the exhibits give only the lines printed there, and the rest of each record, below, is what the police and the building told you. Never say that any of it is in an exhibit or in the case file; give each point only when the boss asks about it. Trade words, as the composing foreman Frank Dolan puts them: a take is a sheet of copy sent down as it is written; standing type is set and kept for later; a page proof is a print pulled off the locked page; a replate means remaking a page for the next run and melting whatever is killed. The office: Brice lay between the desk and the window. In the basket on the door, the AP bulletin Benny left at 12:18 (\"BULLETIN 1213aES. BELLPORT -- MARTIN SLOANE LEADS MAYOR TOM GRADY BY 6,470 VOTES WITH 40 OF 1,128 PRECINCTS UNREPORTED\"). In the wastebasket a plain envelope, empty, nothing written on it. On the side table his typewriter with a book of copy paper and carbons, and the spike with the night's carbons, gone to the laboratory unread. In the tube basket an unopened carrier with the editorial page proof, out of composing at 12:23; Dolan says Brice read every editorial proof the minute it came and rang him inside two minutes, and not that one. Prints from the telephone, lamp switch and key go unread till tomorrow. The unsigned sheet goes on: \"It went out in cash in the last ten days of October, and the Mayor's office kept no receipts. The river wards came in tonight as they always do. The money bought nothing the Mayor did not already have. Nobody at City Hall will deny the figure, and nobody will put a name to it.\" The proof's \"A New Day\" opens: \"Bellport has chosen. By a margin of more than six thousand votes the city has turned out a government it kept for sixteen years, and this newspaper, which supported Mayor Grady, accepts the verdict without reserve.\" The proof does not mark where take 1 ends. The bulletins: No. 7, 10:58, Grady 156,540, Sloane 150,710; No. 8, 11:31, Sloane 180,510, Grady 172,440; No. 9, 11:52, Sloane 185,810, Grady 179,340 (Sloane by 6,470); No. 10, 12:20, Sloane 190,310, Grady 185,940; No. 12, final, 1:40, Grady 187,190, Sloane 181,360. The copy cutter's book also has 11:40 page one of the Extra locked, 11:58 press, 12:22 editorial page locked, 12:23 proof to the M.E. by tube, 12:25 all locked, 12:44 and 12:48 relocked, 1:06 press. Ruth's CONTRACTS galley is still standing on the overset bank; its first line: \"Mayor-elect Sloane, elected tonight by 8,070 votes, inherits...\" Mae's pad logs the back stair, calls placed on the anteroom line (402) and calls she answers there herself, her own calls on 401, messages and the safe; a call a guest picks up on 402 is not on it. The Lakeview reads Grady headquarters' own count to her on 401 every half hour (10:46, 11:16, 11:46, 12:16), and she takes it down, head down. She says: \"I never left my desk. Coming up, I write whom I see. I didn't see the Councilman come in; the first I knew, he was at my desk asking for his envelope.\" Her other entries: 11:36 Mr Danaher on 402 to Mr Brice; 11:41 Mr Brice up the back stair to Mr W., 11:46 down; 11:50 the Mayor rang for Mr Fallon on 402; 12:03 Mr Brice asked that the Councilman come the back way, and Leon fetched him; 12:05 Leon down to the newsroom; 12:08 Mr Danaher on 402 to the Carlton, off 12:13; 12:16 Mr Danaher on 402 to the Carlton, off 12:28; 12:24 the Councilman to the board room; 12:34 Mr Lindqvist rang with the correction; 12:36 to 12:40 the Mayor for Mr Fallon on 402; 12:43 Mr W. down the back stair, 12:50 up; 1:03 Lt. Kerrigan read the book and left it with her; 2:00 the book to him. The switchboard sheet is kept by Agnes Toll, on Mr Brice's standing order, from 11:00; it also has 11:36 402 to 300; the 12:06 call lasted two minutes. The Carlton's sheet is kept by Mrs Dora Pell on Mr Danaher's order and was brought by Sloane's lawyer at 2:15 to clear him; it also has 11:39 Councilman Ferrante, 7th Ward, \"at Mr Sloane's service\"; 12:08 Mr Danaher from the Ledger, off 12:13; 12:34 the Board's correction; no call logged at one. The inventory: the $6,400 was in thirty-two envelopes; Calder's statement is typed, four pages, dated May 1962; the cheques are the Calder Paving Co.'s, of 1962. Ida Sorensen, night librarian, has her out-card, \"62-114 out R.B. 11:50\", and told the lieutenant the folder was not in the office when he searched at one. At 2:10 the whole was sealed for the county prosecutor on the captain's order; only the list is on the table. Other statements: Benny took Brice the Extras and the wire at 12:03, glass lit, \"Come!\"; at 12:18 he knocked, nobody answered, he told Gus Brice was out. Gus rang Brice about the proof at 12:24, no answer; at 12:41 he found the glass dark and the key turned outside, turned it, put on the lamp, found him, touched nothing. Sid Marek at City Hall rang Brice's direct line at 12:32, no answer, and gave Ruth Bulletin 11 at 12:33. The copy desk also saw Brice to the library and back at ten to twelve. Art Haley: Mr Wheelock came into the board room about a quarter past twelve and stayed among his guests; Councilman Kolar came in about twenty-five past. Otto Fisk: no visitor out by the front after 11:58; for the lieutenant at one he checked the Mill Alley clock (no card punched out after 11:30) and the dock book (nothing off the dock but the mailers' trucks, none away before the doors were shut). Dr Hamill, at 1:00: the blow was from in front, by a heavy object with a straight hard edge; not a fall, since he fell away from the desk and nothing stands at the height of the wound; dead at least half an hour. Lieutenant Kerrigan's note: at 1:03 he told those in the anteroom (Mae, Mr Danaher, Mr Wheelock, Councilman Kolar) that the Brice file, out of the library at 11:50, was not in the office; at 1:05 Councilman Kolar said: \"Russ asked me to mind some old papers for him tonight. They're in my envelope in Amos's safe. Ward business, Lieutenant, if you don't mind,\" and asked that it stay sealed; at 1:15 the captain ordered it opened before its owner and Miss Corrigan only. WHAT YOU HOLD BESIDES. NEITHER OF THESE EXPLANATIONS IS PRINTED ON ANY EXHIBIT IN THE CASE FILE (the words \"rang, no answer\" are on the switchboard sheet; what they mean is not): never say that either is in an exhibit or in the case file; say it is how a newspaper and its switchboard work, and give each only when the boss asks about that point. (1) Asked what a carbon flimsy is, or who keeps it: copy is typed on books of copy paper interleaved with carbons; each carbon flimsy carries the same slug as its top copy, and the writer keeps it. (2) Asked what \"rang, no answer\" means on the switchboard sheet: on the lobby's cord board a receiver left off its hook keeps its line's lamp lit and cannot be rung; \"rang, no answer\" means the set rang on its hook and nobody lifted it. Beyond these and the fuller records above you hold nothing: nobody has told you what was said in Brice's office, whose the card or the carbon is, or anyone's minutes beyond the papers. Those are for the people.",
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case23/Crimescene.png',
  killerId: 's_002',
  // The cold open, read by the narrator. Public facts only: nothing of the call, the stair, the
  // carbon or anyone's minutes, and nothing that points at or away from anyone.
  opening: [
    {
      image: 'open/01-ledger.png',
      caption: 'Bellport, election night, 1965.',
      say: 'Bellport, a Great Lakes steel city, on election night in November 1965. Upstairs at the Morning Ledger, three hundred guests of both camps watch the returns.',
    },
    {
      image: 'open/02-extra.png',
      caption: '11:58 PM. The Extra goes to press.',
      say: "At half past eleven the count put the reformer Martin Sloane ahead. The Ledger called the race, and its Extra went to press: Sloane ousts Grady.",
    },
    {
      image: 'open/03-correction.png',
      caption: '12:33 AM. The Board corrects.',
      say: 'At twelve thirty-three the Board of Elections found an adding-machine error. Mayor Tom Grady was re-elected after all.',
    },
    {
      image: 'open/04-door.png',
      caption: '12:41 AM. A darkened office.',
      say: "At twelve forty-one the night editor found the managing editor, Russell Brice, in his darkened office, locked from outside, struck once on the head.",
    },
    {
      image: 'lineup',
      caption: 'Five who were in the building.',
      say: "The Mayor's press secretary. Brice's oldest friend, a councilman. The publisher. The night city editor. Sloane's campaign manager.",
    },
    {
      image: 'lineup',
      caption: 'Before the morning.',
      say: 'The doors have been shut since twelve forty-four, and nobody has left. Detective, the building is yours.',
    },
  ],
  // One place: Brice's office, as the police have kept it, with the sergeant's table inside the
  // door (the records laid out on it, near enough to stand over). Exhibit 3 (the editions and the
  // bulletins) has no hotspot: nine is the most a place may carry, and it is the least physical of
  // the papers. Yaw and pitch are placeholders until the panorama artist measures them.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: -35, pitch: -14 },
    greeting: "Brice's office, boss, as the police have kept it. The sergeant's records are on the table inside the door. Look round, or ask me.",
    hotspots: [
      {
        clue: 0,
        yaw: -44,
        pitch: -21,
        label: 'The telephone',
        line: "His desk telephone, boss: upright, receiver on, the edge of its steel base marked.",
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: -19,
        pitch: -23,
        label: 'The marked Extra',
        line: "The Extra on his desk, boss, with his blue pencil across the editorial page: kill FOUR MORE YEARS, sub NEW DAY.",
        photo: 'scene/clue-2.png',
      },
      {
        clue: 3,
        yaw: -140,
        pitch: -36,
        label: 'The killed page proof',
        line: "The killed editorial page proof, boss, locked at 12:22, with 'KILL – replate 12:36 – G.L.' across it.",
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: -122,
        pitch: -36,
        label: "The copy cutter's book",
        line: "The composing room's copy cutter's book, boss: every take stamped the minute it landed. It's in the case file.",
        photo: 'scene/clue-5.png',
        unread: true,
      },
      {
        clue: 5,
        yaw: -107,
        pitch: -38,
        label: "Mae Corrigan's pad",
        line: "The publisher's secretary's pad and safe log, boss: the back stair, the anteroom line, the safe. In the case file.",
        photo: 'scene/clue-6.png',
        unread: true,
      },
      {
        clue: 6,
        yaw: -96,
        pitch: -35,
        label: 'The switchboard sheet',
        line: "The night operator's sheet, boss: calls put through to his extension, and outside calls from it. In the case file.",
        photo: 'scene/clue-7.png',
        unread: true,
      },
      {
        clue: 7,
        yaw: -86,
        pitch: -37,
        label: "The Carlton's call sheet",
        line: "Sloane headquarters' call sheet, boss, from the Carlton Hotel. Sloane's lawyer brought it at 2:15. In the case file.",
        photo: 'scene/clue-8.png',
        unread: true,
      },
      {
        clue: 8,
        yaw: -76,
        pitch: -34,
        label: "Kerrigan's inventory",
        line: "The lieutenant's list of what was in the Councilman's envelope, boss, opened at 2:00. Only the list is here.",
        photo: 'scene/clue-9.png',
      },
      {
        clue: 9,
        yaw: -64,
        pitch: -34,
        label: 'The statements',
        line: "The statements, boss: the copy boy, the copy desk, the political writer and the surgeon. In the case file.",
        photo: 'scene/clue-10.png',
        unread: true,
      },
    ],
    extras: [
      { name: 'Russell Brice', detail: "Out of sight behind the desk, boss, between it and the window, where Gus Lindqvist found him. The surgeon's finding is in the statements." },
      { name: 'The bookcase', detail: 'Bound volumes of the Ledger, years of them, on a tall oak bookcase by the door.' },
      { name: 'The filing cabinet', detail: 'A grey steel filing cabinet, drawers shut, and an empty coat stand beside it.' },
      { name: 'The desk', detail: 'A desk facing the door, the window behind. On it: the telephone at its left corner, the lamp, the marked Extra, the unsigned sheet.' },
      { name: 'The unsigned sheet', detail: "One typed sheet on the desk, on City Hall press-office paper, no signature. Its text is with the office as Gus found it." },
      { name: 'The lamp', detail: 'The desk lamp, on now. It was off at its switch when Gus opened the door; he put it on.' },
      { name: 'The door and the key', detail: "Frosted glass, lit when the lamp's on, and a mortise lock. The key was turned in the outside when Gus came; he turned it back." },
      { name: 'The wire basket', detail: "On the outside of the door, for copy left when he's out or the door is shut. Benny's run sheet is in the statements." },
      { name: 'The wastebasket', detail: 'Beside the desk. A plain envelope in it, empty, nothing written on it.' },
      { name: 'The typewriter', detail: "On the side table, with a book of copy paper interleaved with carbons. The spike beside it went to the laboratory, its carbons unread." },
      { name: 'The tube', detail: "His tube to composing, behind the desk; his editorial copy goes down it. In its basket, an unopened carrier: the page proof, out at 12:23." },
      { name: 'The wall telephone', detail: "A separate direct outside line on the wall. It doesn't go through the switchboard." },
      { name: 'The window', detail: "Behind the desk, three floors above Ledger Square. It's the only window at this end; the last eighteen feet of corridor have none." },
      { name: "The sergeant's table", detail: "A plain table the police have set inside the door, near enough to stand over, with the lieutenant's papers laid out on it, each apart." },
      { name: 'The editions', detail: "On the sergeant's table: the State edition, the Election Extra and the City edition as it ran, with the Board's bulletins. In the case file." },
      { name: 'The corridor', detail: "Outside, boss: the corridor's last eighteen feet. No window, no other door, and a blind corner the copy desk can't see round." },
      { name: 'The private stair', detail: "Opposite this door: the publisher's private stair, one straight flight of twenty-two steps up to the anteroom. No other door." },
      { name: 'The prints', detail: "Taken from the telephone, the lamp switch and the key, boss. They won't be read before tomorrow." },
      { name: 'The library file', detail: "Not in this room, boss. The librarian's out-card has it out to Mr Brice at 11:50." },
      {
        name: 'The chairs',
        detail: "His armchair behind the desk, a visitor's chair in front of it, and a plain chair at the sergeant's table. Nothing on any of them.",
      },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    panels: [
      {
        image: 'finale/w4k8r-1.png',
        caption: 'Grady had lost.',
        say: "For one hour the whole city believed Grady was beaten. Russell Brice turned his paper for Sloane and sent for his oldest friend, Harry Kolar.",
      },
      {
        image: 'finale/w4k8r-2.png',
        caption: 'Insurance from 1962.',
        say: "Brice was handing Sloane's man the proof of Kolar's 1962 paving money: under Sloane's prosecutor, prison. Kolar offered twenty thousand. Brice laughed: there was no price.",
      },
      {
        image: 'finale/w4k8r-3.png',
        caption: "'I'm bringing it up.'",
        say: "At fourteen and a half past twelve Brice telephoned upstairs that he was bringing the file. Mid-word, Kolar caught up the heavy desk telephone and struck him once.",
      },
      {
        image: 'finale/w4k8r-4.png',
        caption: 'Locked from outside.',
        say: "Kolar hung up the receiver, put out the lamp, locked the door from outside, and carried the folder up the stair, past the one man watching it.",
      },
      {
        image: 'finale/w4k8r-5.png',
        caption: 'A motive that died at 12:33.',
        say: "At twelve thirty-three the count was corrected and every other motive was born. Kolar's had just died. Only he could have turned that key.",
      },
    ],
  },
  // The partner's one question, the owner's decision of 9 December 2026. Conan is given nothing
  // else of the solution, and not the answer.
  partnerQuestion: {
    when: "Philip Danaher has actually admitted to the detective, in his own words, that the call he took on the anteroom line at fourteen minutes past twelve was Brice saying \"Phil? Stay there. I'm bringing it up n—\" and that it stopped in the middle of the word with a crack and then a click (his admission begins \"All right. I bought the Ledger\"), or the same in other words, so that the detective has the minute Brice stopped speaking; Danaher's \"dead line, nobody there\", Mr Wheelock's account of a voice in the earpiece and \"Russ?\", a refusal, a denial, or the detective's own words or guesses do not count",
    ask: 'What did everybody in this building believe at a quarter past twelve?',
  },
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "For one hour on city election night 1965 the Bellport Morning Ledger, Mayor Grady's paper for sixteen years, believed Grady had lost: from Bulletin 8 at 11:31 until the Board's correction at 12:33. In that hour the managing editor, Russell Brice, sold the paper's support to Sloane's campaign manager, Philip Danaher, for the city's legal advertising, and threw in file 62-114: Ned Calder's signed statement and nine cheque photostats showing that Calder Paving paid $61,400 in 1962 to R. & K. Consultants, which is Councilman Harry Kolar and his brother-in-law. Kolar had paid Brice $5,000 that year to kill Ruth Abernathy's story of it, and Brice had kept her papers as insurance. Under Grady's prosecutor the file was paper; under the special prosecutor Sloane had promised, it was prison for Kolar, the one man in it still alive. Brice sent for him at 12:03, told him the file was going, and laughed at twenty thousand dollars. At 12:14 Brice rang Danaher in the anteroom to say he was bringing it up, and in the middle of the word Kolar struck him once on the left temple with the steel base of the desk telephone. Kolar hung up the receiver, put out the lamp, turned the key in the outside of the lock so the door said 'out', and carried the folder up the publisher's private stair at 12:17, past Danaher, into his own sealed ward envelope in the publisher's safe. At 12:21 he rang Sloane's headquarters to offer himself. Twelve minutes later the count was corrected: Kolar's reason was gone, and each of the other four had one, from what they had done in the same false hour.",
    victim: {
      who: "Russell Brice, 58, managing editor of the Ledger for twelve years, on a paper that had backed Mayor Grady throughout, and Harry Kolar's oldest friend. The backbone calls him quick, vain, cynical and greedy, a man who smells power and moves before it does. In 1962 he took $5,000 in cash from Kolar to kill Ruth Abernathy's river ward paving story, kept her papers in the library safe as file 62-114, red label 'DO NOT FILE', and told Kolar he had them.",
      perspective: "He read the night as a change of owners and meant to be first through the door. Once Bulletin 8 was in he sold the paper to Sloane's man and put it to his publisher as Danaher's wish ('Danaher wants to buy the old paving file'). Kolar he saw as a finished man who, in the backbone's words, had always paid rather than fought. Ruth he sent back to her desk; to Fallon at his door he said they were all Sloane men now.",
      emotions: "Pleased with himself, and enjoying it. He laughed at Kolar's twenty thousand and gave no answer, came back in laughing with Fallon's envelope, and said 'There's no price, Harry' loud and laughing. Nothing in the file shows fear.",
      motivations: "To be on the winning side before it had won: the Ledger for Sloane in the City edition, the legal advertising for 1966 to 1969 kept for the house, and Ruth's papers handed over under his own name ('It's going where it belongs, by me'). The card's 'No questions about '62' was, the backbone says, a hold on Sloane's camp, which he could print if they ever asked. And he wanted Kolar gone before a special prosecutor asked about 1962: hence the 7:10 to Chicago.",
      fears: "Questions about 1962, which would reach the $5,000 he took. The backbone says Ruth's shouting at midnight told him her story was coming out either way, so he moved first. Of Kolar he had no fear: the backbone says he rang Danaher with Kolar at his elbow on purpose, so that Harry would hear the file go, and because Danaher, told 12:30, might be back among the guests by the time Brice reached the top.",
      lastHours: "At 11:36 Danaher rings him on the anteroom line and is told to come down at five to: he has something from '62. At 11:41 he goes up the private stair and tells Wheelock 'We go with Sloane'; Wheelock says 'Do it', and Brice is gone by 11:46. At 11:50 he takes file 62-114 out of the library. From 11:55 to 11:59 Danaher agrees terms with the folder under Brice's hand and writes them on a Carlton card. At 12:00 Ruth stands in his doorway as he puts the card in his breast pocket. At 12:01 take 1 of 'A New Day' goes down his tube. At 12:03 he has Mae send Kolar the back way, and from 12:05 tells him Grady is finished, and so is he. Kolar rings his ward club on the desk telephone from 12:06 to 12:08; at 12:08 he threatens to tell Sloane about '62, and Brice shows him the card; at 12:09 Kolar offers twenty thousand by Friday, and Brice laughs and types. At 12:11½ Fallon knocks; Brice steps out with the folder under his arm (he would not leave it in the room with Kolar, the backbone says), takes Fallon's envelope at 12:12, reads the memo and types again. At 12:13¼ Kolar makes the offer again, raised; at 12:13½ Brice answers 'There's no price, Harry', which Wheelock hears at the foot of the stair. At 12:13¾ he sends take 2 down the tube (stamped 12:14) and slips the card and take 2's carbon into the folder. At 12:14 he dials the anteroom, the folder under his arm: 'Phil? Stay there. I'm bringing it up n—'. At 12:14½ Kolar strikes him and he falls between the desk and the window. At 1:00 the surgeon puts death at least half an hour back. Gus found him at 12:41.",
      holds: [
        { over: "s_001", what: "Nothing while he lived. At 12:12 Fallon put his unsigned memo of the Mayor's ward money into Brice's hands, and Brice quoted it in take 2. Only after the correction did Fallon fear that Brice would buy his way back to Grady by handing him the traitor on his own staff; Brice was already dead." },
        { over: "s_002", what: "File 62-114, proof that R. & K. Consultants, Kolar and his brother-in-law, took $61,400 from Calder Paving in 1962, kept with the knowledge of the $5,000 Kolar paid him to kill the story. At midnight he was handing it to Sloane's campaign manager, and under Sloane's special prosecutor it meant prison." },
        { over: "s_003", what: "The publisher said 'Do it' to the sale at 11:41 and signed a note for the front welcoming Sloane. Once Grady was back, Brice could tell the re-elected Mayor that the turn was ordered upstairs; Wheelock was afraid of that from 12:34½." },
        { over: "s_004", what: "He killed her 1962 paving story, kept her papers and never gave them back, and at midnight told her they were going where they belonged, by him: her story, under his name." },
        { over: "s_005", what: "The Carlton card in Danaher's own hand, the city's legal advertising for the paper's support, with 'No questions about '62'. While Sloane was winning it was a deal; from 12:34 it was a reform manager's bargain lying in Grady's paper." },
      ],
    },
    evidence: [
      { meaning: "The scene of the blow and of the cover. The steel base of the telephone is the weapon. Kolar set the set upright and put the receiver back at 12:15, which is why the anteroom's ring-back rang on the hook. The lamp out and the key turned in the outside are his too, so that the door would say Brice had gone out. The unsigned sheet is Fallon's memo, handed over at the door at 12:12; its press-office paper and its figure point at Fallon and the river wards, not at the killer.", points: ["s_002", "s_001"] },
      { meaning: "Brice's own turn, in his blue pencil on his desk copy of the Extra: the standing pro-Grady editorial killed and his 'New Day' put in, in two takes. It shows the machine's editor changed sides in the false hour and was writing his own page in it.", points: [] },
      { meaning: "The dated belief. From Bulletin 8 at 11:31 until Bulletin 11 at 12:33 everyone in the building took it that Grady had lost. Bulletin 9's margin, 6,470, is the figure in Fallon's memo. Brice died at 12:14½, inside that hour: Kolar's motive lived only in it, and the innocents' motives began at its end.", points: ["s_001", "s_002"] },
      { meaning: "Take 2, the last paragraph of 'A New Day': the papers kept since 1962 are to 'go tonight where they belong', and it cites 'a member of the Mayor's own staff', that is, Fallon's memo. So it was written after 12:12. The papers are Ruth's; the man they hang is Kolar. The proof came up the tube at 12:23 and lay unopened in its carrier, because Brice was dead.", points: ["s_002", "s_001", "s_004"] },
      { meaning: "Three things. Take 2 landed at 12:14, so Brice was alive and writing after Kolar's 'ten past'. 'CONTRACTS (R.A.)' at 12:06 is Ruth's 1962 story, set behind Brice's back (half of her gate). 'TO OUR READERS (A.W.)' at 12:09, killed by name at the replate, is Wheelock's signed note welcoming Sloane (half of his).", points: ["s_002", "s_004", "s_003"] },
      { meaning: "Kolar down the stair at 12:04½ and at Mae's desk at 12:18 without being seen to come up: she was taking the Lakeview's count on 401, head down, from 12:16 to 12:18. Wheelock's 12:13 and 12:14 are his trip to the foot of the stair. Danaher's 12:15 is his ring-back after the cut-off call, and 12:29 to 12:33 his trip to collect. The safe line has Kolar's envelope in his own hands from 12:18 to 12:24 and untouched after, so whatever was in it at 2:00 he put there.", points: ["s_002", "s_003", "s_005"] },
      { meaning: "Kolar's 12:06 call to his ward club, LA 2-4400, which accounts for his prints on the telephone. The 12:15 'rang, no answer' is Danaher's ring-back: the set rang on its hook, so the receiver had been put back within seconds of the blow. The 12:24 call is Gus about the proof. The printed head is why Brice's 12:14 call to the anteroom is on no paper: house calls do not pass the board.", points: ["s_002", "s_005"] },
      { meaning: "The 12:16 row is Danaher on the anteroom line until 12:28, facing the stair door. The 12:21 'friend at the Ledger' is Kolar on Wheelock's study line, offering himself to Sloane seven minutes after the blow: his secret, and proof that he too was living in the hour Grady had lost.", points: ["s_002", "s_005"] },
      { meaning: "The centre of the proof. In Kolar's envelope: file 62-114, with Calder's statement and the cheques to R. & K. (Kolar's firm: the motive); Danaher's card (the bargain); and the carbon of take 2, which did not exist before 12:12 and was in the folder under Brice's arm at 12:14. The $6,400 is the night's precinct money. Ruth's 'Mr Brice's editorial' leaves out that it was take 2.", points: ["s_002", "s_005", "s_004"] },
      { meaning: "Benny: by 12:18 the glass was dark, the key turned outside, and nobody at that end. The copy desk: after Ruth was back at 12:01, nobody went to Brice's end but the bow tie, Fallon, at about 12:11 (with the 11:54 sighting, half of Fallon's gate), so whoever turned the key left by the private stair. Haley puts Fallon at the board-room typewriter by about a quarter past. Dr Hamill fits the telephone's base to the wound.", points: ["s_001", "s_002", "s_004", "s_005"] },
    ],
    solution: {
      how: "Kolar was in Brice's office from 12:05. At 12:14 Brice stood at the left front corner of the desk, the folder under his arm, and dialled the anteroom to tell Danaher he was bringing it. Kolar came round beside him, caught up the telephone set by its heavy steel base and hit him once on the left temple at 12:14½. At 12:15 he stood the set upright, put the receiver back to cut the line, let Danaher's ring-back ring, and picked up the folder. Through his handkerchief he put out the lamp, then went out and turned the key from the corridor side. He stood on the private stair until his hands were steady, came up into the anteroom at 12:17 with the folder carried openly, took his ward envelope from Mae at 12:18, sealed the folder inside it in Wheelock's study, and handed it back for the safe at 12:24.",
      why: "File 62-114 proved that R. & K. Consultants, Kolar's firm with his brother-in-law, took $61,400 from Calder Paving in 1962, and with Calder and the Streets Commissioner Leo Varga dead, Kolar was the only man left for it to hang. Under Grady's prosecutor it could not hurt him; under the special prosecutor Sloane had promised for his first day, it meant prison. In the hour when everyone believed Sloane had won, Brice was selling it to Sloane's manager and would take no money to stop. Kolar had planned nothing. He struck to stop the call that was sending the file upstairs.",
      proof: [
        "Brice was alive after Kolar's 'ten past'. Take 2 was stamped at 12:14 (exhibit 5), and it cites the memo of 'a member of the Mayor's own staff' (exhibit 4); the bow tie went along to Brice's end at about 12:11 (exhibit 10). Fallon, opened by the copy desk's sightings with the press-office sheet (exhibits 10 and 1), says he handed Brice the memo at 12:12, and Brice stepped out with the red-labelled folder under his arm and pulled the door to as if someone was inside; the key unturned, the glass lit. Kolar's first retreat: he was there longer than he said.",
        "Wheelock, opened by the 12:09 'TO OUR READERS (A.W.)' entry killed at the replate (exhibit 5) together with Fallon's account of Leon's word at 12:34½, gives the sale and says he went to the foot of his stair at 12:13 (exhibit 6). Asked, he heard Kolar's voice raised and Brice's 'There's no price, Harry'; the key unturned, the end of the corridor empty, nobody on the stair. He was at the top by 12:14 and at Danaher's elbow when the anteroom line rang: a man's voice in the earpiece, then 'Russ?' twice.",
        "Ruth, opened by Wheelock's word that the old paving file was her 1962 story together with her 12:06 CONTRACTS galley (exhibit 5), says she saw a Carlton card go into Brice's breast pocket at midnight just after Danaher left him. Asked, she gives the motive: R. & K. is Kolar and his brother-in-law, Varga and Calder are dead, and the file is an indictment only under Sloane's prosecutor. She says the carbon in Kolar's envelope (exhibit 9) was take 2, so it was typed between 12:12 and 12:14. Kolar's second retreat: Brice gave him the papers after sending his copy, before the quarter.",
        "Danaher, opened by Wheelock's account together with Ruth's card, gives the bargain on his card (exhibit 9) and the call: at about 12:14 Brice said 'Phil? Stay there. I'm bringing it up n—', then a crack, the receiver falling, and a click. His ring-back at 12:15 rang unanswered (exhibits 6 and 7): the receiver had been put back on its hook. So at 12:14½ Brice was alive with the folder still his to bring, and someone in the room hung up his telephone.",
        "By 12:18 the lamp was out and the key turned in the outside of the lock, and nobody was at that end (exhibit 10, Benny): someone came out after the blow and locked the door on him. Not by the corridor: the copy desk saw only the bow tie, and Fallon was back past the glass as the AP bells rang at 12:13 and at Haley's typewriter by about a quarter past (exhibit 10). So by the private stair, and Danaher stood at its head on the anteroom line until 12:28 (exhibit 8), watching for Brice. The one man who came up was Kolar, at 12:17, white, a manila folder under his arm; Mae, head down over the Lakeview's count, did not see him come (exhibit 6). Kolar's third retreat, 'I'd gone by then', fails: the file was under Brice's arm at 12:14½ and under Kolar's at 12:17, and by his own story he was on that stair.",
        "The file, Danaher's card and the carbon of take 2 were in Kolar's envelope, in his own hands from 12:18 to 12:24 and untouched until 2:00 (exhibits 6 and 9). The edge of the telephone's base fits the wound (exhibit 10). His 12:21 call to the Carlton (exhibit 8), opened with Danaher's account of the study, shows he too was living in the hour Grady had lost.",
        "The others are cleared. Fallon was at Haley's elbow by about a quarter past. Wheelock was at the top of the stair by 12:14 and at Danaher's elbow when the call stopped. Danaher was on or by the anteroom line from 12:08 to 12:28 and found the door already dark at 12:30. Ruth never left the city desk after 12:01. And at 12:14½ only Kolar had a reason; it ended at 12:33, the minute the others' began.",
      ],
    },
    continuity: [
      "The unsigned memo. Fallon's timeline gives it 'exactly' with its first sentence ending '$86,000, carried by the ward leaders.' Exhibit 1 quotes that sentence as ending '$86,000.', and the sergeant's fuller records go straight on with 'It went out in cash', so the page drops 'carried by the ward leaders' inside a quotation.",
      "Bulletin 11. The timeline quotes it as 'Bulletins 8, 9 and 10 overstated Sloane by 10,000; one line keyed in error. Corrected, 1,121: Grady 185,940, Sloane 180,310.' Exhibit 3 quotes it inside quotation marks without 'one line keyed in error' and '1,121', and marks no cut.",
    ],
  },
  globalTimeline: [
    // ---- What all five know ----
    {
      time: 'Before the night',
      description:
        "The Bellport Morning Ledger, Ledger Square, Bellport, a Great Lakes steel city of 700,000. One public door on the square, where Otto Fisk keeps the visitors' book; a staff door on Mill Alley with the timekeeper's clock; the loading dock manned; presses in the basement; composing on the second floor. Third floor: the newsroom, an open room; along its north side a glass partition, wood to the waist, screens the editors' corridor, which runs east from the landing (front stairs and elevator) past the wire room, the library and the editorial writers' room to an empty secretary's alcove, then turns a blind corner into the last eighteen feet: Brice's door, and opposite it the door of the publisher's private stair. Those eighteen feet have no window and no other door. The copy desk faces the glass and sees the whole corridor from the landing to the alcove; it cannot see round the corner. Brice's office: a desk facing the door with his telephone on it (ext. 300); a direct outside line on the wall; a lamp on the desk; his typewriter on a side table; his tube to composing on the wall behind the desk; the window behind the desk on the square. The editorial page is the managing editor's and his copy goes straight down his own tube. The door has a frosted glass panel, lit when the lamp is on, and a mortise lock; on long nights Brice leaves the key in the outside of the lock so the night editor can lock up after him, and a key turned from outside means he has gone out. A wire basket on the door takes copy when he is out or the door is shut; copy boys knock and never open a shut door. The private stair: one straight, narrow flight of twenty-two steps between Brice's end and the publisher's anteroom on the fourth floor, a door at each end, half a minute's climb, no other door. Fourth floor: the board room at the west end, where the front stairs and elevator come up; the anteroom about a hundred feet east, with Mae Corrigan's desk facing its corridor door and the stair door, the safe behind her; Mr Wheelock's study opens only from the anteroom and has his own direct outside line, dialled, recorded nowhere. Mae has ext. 401; the anteroom line, 402, is on a side table for guests. Mae never leaves her desk on election night; Leon Barras, the steward, carries messages. From the fourth floor to the third there are only the elevator and front stairs, landing in view of the copy desk, and the private stair, past Mae. The switchboard (Agnes Toll): house calls between extensions are dialled direct and do not pass the board; outside calls, and on Mr Brice's order every call to ext. 300, go through it. Each ward leader at the party lodges a sealed envelope with Mae on election night, the precinct workers' money, to be called for; nobody opens them. A raised voice in Brice's office carries, words and all, to the last eighteen feet and the open doorway at the foot of the stair; through the shut lower stair door it is only a voice; nothing carries round the blind corner. The wire room's bulletin bells are heard along the corridor and in the newsroom, not round the corner, through Brice's door or on the fourth floor. A take is a sheet of copy sent down as written; standing type is set and kept; a page proof is pulled off the locked page; a replate remakes a page and melts what is killed. Locked page to papers off the press: about eighteen minutes.",
      witnesses: ['all'],
    },
    {
      time: 'Before the night',
      description:
        "Mayor Tom Grady has held City Hall sixteen years; the reformer Martin Sloane has promised all autumn \"a special prosecutor for City Hall contracts, sworn in on the first day\"; the county prosecutor is a Grady man. Grady's headquarters is the Lakeview Hotel, Sloane's the Carlton. A ward leader's captains telephone him his own precincts only. The people: Russell Brice, 58, managing editor twelve years; the Ledger has supported Grady throughout. Harry Kolar, 56, Councilman for the 3rd (river) Ward, a Grady ward leader, Brice's oldest friend, who watches the count from the Ledger every election night and lodges his ward's envelope in Mae's safe. Philip Danaher, 48, Sloane's campaign manager. Ruth Abernathy, 39, night city editor. Edward Fallon, 34, Grady's press secretary, a bow tie. Amos Wheelock, 71, publisher, host of the returns party in his board room, about three hundred guests of both camps. Others: Gus Lindqvist, night editor; Ike Feeney in the slot of the copy desk; Benny Ott, copy boy; Frank Dolan, composing foreman; Art Haley, political writer; Ida Sorensen, night librarian; Sid Marek at City Hall; Joe Kasza, elevator; Lieutenant Kerrigan; Dr Hamill, police surgeon.",
      witnesses: ['all'],
    },
    {
      time: '9:38 PM to 12:20 AM',
      description:
        "The State edition went to press at 9:38: CLOSE RACE. The Board's bulletins, chalked in the board room within a minute: No. 7, 10:58, 942 of 1,128 precincts, Grady 156,540, Sloane 150,710. No. 8, 11:31, 1,052, Sloane 180,510, Grady 172,440. No. 9, 11:52, 1,088, Sloane 185,810, Grady 179,340. No. 10, 12:20, 1,121, Sloane 190,310, Grady 185,940. At 11:34 the Ledger's desk called the race for Sloane; at 11:40 the AP called it; at 11:45 WBEL projected it; from then everyone in the building, of both camps, took it that Grady had lost. The Election Extra went to press at 11:58, came up to the party and the newsroom at about 12:02, SLOANE OUSTS GRADY, and was on the street at 12:05.",
      witnesses: ['all'],
    },
    {
      time: '12:33 to 12:45',
      description:
        "At 12:33 the Board issued Bulletin 11: \"CORRECTION. Bulletins 8, 9 and 10 overstated Sloane by 10,000; one line keyed in error. Corrected, 1,121: Grady 185,940, Sloane 180,310.\" Sid Marek rang it to the city desk at 12:33 and Ruth Abernathy called it out; at 12:34 Gus Lindqvist rang Mae with it for Mr Wheelock; Mae sent Leon, and at 12:34½ Leon called it out in the board room. Grady was re-elected. At 12:41 Gus found Brice dead in his office, struck on the head; he rang Mae for Mr Wheelock and rang the police; Mr Wheelock went down the private stair at 12:43; the doors were shut at 12:44 and nobody has left since. By about a quarter to one it was known on both floors that Brice was dead.",
      witnesses: ['all'],
    },
    {
      time: '12:52 to 2:30',
      description:
        "Lieutenant Kerrigan arrived at 12:52 and the police surgeon at 1:00. At 12:55 a patrolman sent the guests in the anteroom back to the board room, keeping only Mae, Mr Wheelock, and the two guests Mae said had used the private stair, Councilman Kolar and Mr Danaher. The City edition went to press at 1:06: GRADY RE-ELECTED. At 1:15, on the police captain's order, the patrolman let Mr Wheelock and Mr Danaher leave the anteroom; Mr Wheelock went down and made Ruth Abernathy acting managing editor; Mr Danaher and Miss Abernathy were asked to stay in the building. Bulletin 12, final, at 1:40: Grady 187,190, Sloane 181,360. The detective arrived at 2:30. All five have been told only that Brice was found dead in his office at 12:41, struck on the head: nothing of how, of the time he died, or of the police's papers.",
      witnesses: ['all'],
    },
    // ---- Before the night: private ----
    {
      time: '1962',
      description:
        "Harry paid Russ Brice $5,000 in cash to kill Ruth Abernathy's story of the river ward paving contracts. Calder Paving paid $61,400 by nine cheques to R. & K. Consultants of Front Street, which is Harry and his brother-in-law; part went on to the Streets Commissioner, Leo Varga, who died in 1963; Ned Calder, the contractor, signed a statement to Ruth and died in 1964. Russ kept Calder's signed statement and the cheque photostats in the library safe as file 62-114, red label \"DO NOT FILE\", as insurance, and told Harry so the week he was paid. The file can hurt one living man, Harry, and only under a prosecutor who is not Grady's: under Grady's it is paper, under Sloane's special prosecutor it is prison.",
      witnesses: ['s_002'],
    },
    {
      time: '1962',
      description:
        "Ruth wrote the river ward paving story: Calder Paving paid $61,400 by nine cheques to R. & K. Consultants of Front Street, which is Harry Kolar and his brother-in-law; part went on to the Streets Commissioner, Leo Varga, who died in 1963; Ned Calder signed a statement to her and died in 1964. She gave Brice her copy with Calder's signed statement and photostats of the cheques; he killed the story and never gave the papers back; asked, he said they were \"in the library safe, where they'll keep\". She has not seen them since and does not know any number or label. She suspects he was paid to kill it; she does not know it. Her reckoning: the file is the only proof there is, and Harry is the only one left to hang; under Grady's prosecutor it is paper, under Sloane's an indictment.",
      witnesses: ['s_004'],
    },
    {
      time: '1962',
      description:
        "When the paving-contracts story was killed, on Russ Brice's advice, Ruth Abernathy went up the private stair to Mr Wheelock with the dead galley proof in her hand, slugged CONTRACTS. He heard her out and said: \"A managing editor runs the news.\" Whom the story named was never said between them.",
      witnesses: ['s_003', 's_004'],
    },
    {
      time: '21 October 1965',
      description:
        "Ed was drafting in the corner of the Mayor's inner office when Grady told the ward leaders: \"Eighty-six thousand, cash, out by the twenty-ninth, and no paper.\"",
      witnesses: ['s_001'],
    },
    // ---- The night: private ----
    {
      time: '9:40 PM to 10:58 PM',
      description:
        "Harry signed Fisk's book at 9:40 and lodged his envelope, the night's precinct money, with Mae in the safe, to be called for at two as every year. At 10:15 his captains rang: \"the Third's all in, Grady 14,480 to 4,920.\" His ward held; of the hill wards he knew only what the bulletins said.",
      witnesses: ['s_002'],
    },
    {
      time: '11:35',
      description:
        "Ruth began retyping her 1962 story from memory at the city desk. Its first line, off Bulletin 8: \"Mayor-elect Sloane, elected tonight by 8,070 votes, inherits...\"",
      witnesses: ['s_004'],
    },
    {
      time: '11:36',
      description:
        "Phil Danaher rang Brice from the anteroom line, Mae at her desk: \"We should talk tonight, Russ.\" Brice: \"Come down at five to. I've something from '62 your man will want.\" From City Hall talk Phil knew the Ledger had killed a paving story in 1962, and no names.",
      witnesses: ['s_005'],
    },
    {
      time: '11:41 to 12:05',
      description:
        "At 11:41 Brice came up the private stair to Amos's study and said: \"We go with Sloane. Danaher wants to buy the old paving file, and you keep the legal advertising.\" Amos said: \"Do it.\" Brice was gone by 11:46. Of the paving file Amos knows only those words and that the paper killed a paving story in 1962 on Brice's advice. From 11:47 to 12:05 Amos wrote a note for the City edition's front page, four times; the one he kept: \"To Our Readers. The Ledger congratulates Mayor-elect Sloane and pledges him its fair support. – A.W.\" He told Leon, \"To the night desk, for the front,\" and Leon took it down at 12:05. About 12:02 the Extra came up.",
      witnesses: ['s_003'],
    },
    {
      time: '11:50 to 11:53',
      description:
        "At 11:50 Grady rang Ed on the anteroom line: draft a statement both ways and concede nothing until the last precinct; the Board had re-added Bulletin 8 from the tape at his request and it matched: \"The tape's the tape, Mayor.\" At 11:53 Ed saw Bulletin 9 chalked up from the board-room door: Sloane by 6,470.",
      witnesses: ['s_001'],
    },
    {
      time: 'About 11:52',
      description:
        "On his way from the anteroom to the front stairs Ed Fallon put his head into the board room and told the Grady men at the river-ward table, Councilman Kolar among them: \"The Mayor had the Board re-add it. The tape's the tape. He's drafting both ways; nobody concedes till the last precinct.\"",
      witnesses: ['s_001', 's_002'],
    },
    {
      time: '11:54 to 12:10',
      description:
        "At 11:54 Ed went down the front stairs and along past the glass into the empty editorial writers' room, and shut the door a few seconds before the elevator came down; he saw nobody in the corridor. Until 12:10 he typed, on the writers' room Underwood, on his own City Hall press-office paper, an unsigned memo for Brice, exactly: \"Tonight's margin, 6,470, is less than what the river wards cost the Mayor this autumn in walking-around money: $86,000, carried by the ward leaders. It went out in cash in the last ten days of October, and the Mayor's office kept no receipts. The river wards came in tonight as they always do. The money bought nothing the Mayor did not already have. Nobody at City Hall will deny the figure, and nobody will put a name to it.\" He named no ward leader. He put it in a plain envelope, unsealed, no name. He heard nothing from the corridor while he typed.",
      witnesses: ['s_001'],
    },
    {
      time: '11:54 to 12:00',
      description:
        "At 11:54 Phil went down by the elevator (Joe Kasza), past the glass, to Brice's office. From 11:55 to 11:59 he promised the Ledger the city's legal advertising for 1966 to 1969 in return for its support and the paper's old 1962 paving file, which lay on the desk under Brice's hand the whole time, a folder with a red label; Brice showed him nothing in it. Brice insisted on \"no questions about '62\" in writing; protesting, Phil wrote the terms on a Carlton Hotel card, exactly: \"R.B. – Legal advertising '66–'69, as agreed. No questions about '62, as you asked. Collect 12:30, by your hand, with the page. – P.D.\" Phil took it to mean the paper, why the Ledger sat on the story three years, not whoever is in it. Asked whose file it was, Brice said: \"You'll see at half past twelve.\" Delivery was to be by Brice's own hand at 12:30, in the anteroom, with the proof of the page that turned the paper. As Phil went, Brice was reading the card over; the door stood open.",
      witnesses: ['s_005'],
    },
    {
      time: '11:59',
      description:
        "In the editors' corridor Philip Danaher, coming back round the blind corner from Brice's end toward the landing, passed Ruth Abernathy going the other way, fast. He nodded; she did not.",
      witnesses: ['s_004', 's_005'],
    },
    {
      time: '12:00 to 12:02',
      description:
        "Ruth stood in Brice's open doorway. As she reached it he was putting a card he had been reading into his breast pocket, a hotel card with the Carlton's crest (she has had a dozen from Sloane's press people), and turning back to the typewriter on his side table. She said: \"Run it under my name or I take it to Sloane myself.\" He said: \"It's going where it belongs, by me. Get back to your desk.\" She took it he meant to carry her papers to Sloane's people himself, with his own name on them: Danaher just come from that end, and a Carlton card going into his pocket. She looked at him, not his desk, and marked nothing else. Nobody else was in the last eighteen feet. At 12:01 she was back at the city desk, and from then until the finding she never left it, in view of Gus and the copy desk; after 12:01 she did not watch the corridor.",
      witnesses: ['s_004'],
    },
    {
      time: '12:00 to 12:08',
      description:
        "Phil went back up by the elevator to the board room and was among Sloane's people, being congratulated, holding up an Extra when they came up at about 12:02. He did not mark Leon fetching anyone among three hundred guests, and the private stair is at the far end of the floor, past Mae.",
      witnesses: ['s_005'],
    },
    {
      time: '12:03 to 12:05',
      description:
        "At 12:03 Leon came to Harry in the board room: Mr Brice wanted him, and Mae was to send him the back way, so the newsroom would not see him go in. At 12:04½ he went down the private stair, past Mae. At 12:05 Russ, the red-labelled folder on the desk before him, the door shut and the lamp on: \"Grady's finished, Harry, and so are you. There's a 7:10 to Chicago.\" Harry understood at once: the file was going to Danaher and the paper to Sloane. Since Fallon's word at the river-ward table at 11:52 he had believed, like everyone, that Grady was beaten.",
      witnesses: ['s_002'],
    },
    {
      time: '12:05 to 12:09',
      description:
        "Leon brought Mr Wheelock's note down \"to the night desk, for the front\"; Gus was on the composing telephone, so Leon gave it to Ruth. Its text: \"To Our Readers. The Ledger congratulates Mayor-elect Sloane and pledges him its fair support. – A.W.\" So the paper was turning, and the publisher had signed it. At 12:06 she tubed her story to composing as overset, \"CONTRACTS – HOLD\", with her initials, behind Brice's back; at 12:09 she tubed Mr Wheelock's note to the page-one stone, after her own. Gus saw it go.",
      witnesses: ['s_004'],
    },
    {
      time: '12:06 to 12:11',
      description:
        "From 12:06 to 12:08 Harry rang his ward club from Russ's desk telephone, LA 2-4400, through the board: \"Hold the money till I call\" (the captains' thank-you money for the morning; when your man is losing you don't pay out). At 12:08 Harry said: \"I'll tell Sloane what you took in '62.\" Russ took Danaher's card from his breast pocket and showed it: \"No questions about '62. It's in writing.\" Harry read it: \"R.B. – Legal advertising '66–'69, as agreed. No questions about '62, as you asked. Collect 12:30, by your hand, with the page. – P.D.\" Russ put it back in his pocket. At 12:09 Harry said: \"Twenty thousand. Friday.\" Russ laughed, gave no answer, and sat down at the typewriter with a fresh book of copy paper and carbon and typed until 12:11. Harry did not read it; he stood by the desk, near the folder, and waited.",
      witnesses: ['s_002'],
    },
    {
      time: '12:08 to 12:13',
      description:
        "Phil was on the anteroom line to Sloane's suite at the Carlton: the victory statement, and word that the Ledger would come over in the City edition; no terms. Sloane knew nothing of the card. Then Phil waited by the telephone for Sloane to ring back.",
      witnesses: ['s_005'],
    },
    {
      time: '12:11 to 12:14',
      description:
        "At 12:11 Ed came out of the writers' room, went along past the alcove and turned the blind corner. The key stood in the outside of Brice's lock, not turned; the wire basket was empty; the glass was lit. He knocked at about 12:11½ and heard nothing from inside. At 12:12 Brice stepped out to him, pulling the door to behind him, a manila folder under his arm with a red label, \"DO NOT FILE\". Ed said, low: \"Russ. For you. From a friend.\" Brice took the envelope: \"Not now, Ed. We're all Sloane men now,\" and went straight back in and shut the door. He had pulled the door to as if somebody was in there; Ed saw nobody and heard no voice and no typewriter. He did not look at the private-stair door opposite, and nobody came out of it. He was at the door half a minute or less. At about 12:13 he came back past the glass as the AP bells rang in the wire room, saw nobody in the corridor, went up the front stairs, and from about 12:14 sat at the board-room typewriter beside Art Haley, drafting the Mayor's concession, until Leon came in with the correction.",
      witnesses: ['s_001'],
    },
    {
      time: '12:11½ to 12:13¾',
      description:
        "At 12:11½ a knock. Russ took the folder off the desk, put it under his arm, stepped out and pulled the door to. Harry kept silent. From outside he heard a young man's voice, low, words not made out, which he knew for Ed Fallon's from the river-ward table at 11:52, and Russ, clearly: \"Not now, Ed. We're all Sloane men now.\" At 12:12¼ Russ came back in with an envelope, laughing, laid the folder on the desk, read a single sheet from the envelope and typed again until about 12:13¼. At 12:13¼ Harry, raised, at the side table: \"Twenty thousand, Russ. Friday.\" At 12:13½ Russ, tearing the sheets out of the machine: \"There's no price, Harry.\" At 12:13¾ he sent his top copy down the tube behind the desk and slipped the card from his pocket into the folder, with a thin sheet; Harry did not mark the sheet, and has never looked inside the folder.",
      witnesses: ['s_002'],
    },
    {
      time: '12:12¾ to 12:14',
      description:
        "Amos came out of his study, past Mae at her desk and Danaher by the anteroom telephone, and through the stair door (Mae wrote 12:13), going down to tell Russ to ask Danaher for the city's job printing as well; he does not put a bargain on a telephone. At 12:13¼, at the shut door at the foot of the stair, he heard through it a voice raised, Harry Kolar's by its sound, no words. At 12:13½ he opened it, and Russ said, loud and laughing: \"There's no price, Harry.\" He stood in the open doorway opposite Russ's door and did not cross to it or see in. The frosted glass was lit; the key stood in the outside of the lock, not turned; the basket was empty; the last eighteen feet were empty; no typewriter, nothing else he could name. He lost his nerve, turned at once and took the flight faster than a man of seventy-one should; he was at the top by 12:14, blown. Nobody was on the stair, going down or coming up.",
      witnesses: ['s_003'],
    },
    {
      time: '12:14 to 12:15',
      description:
        "Amos Wheelock came into the anteroom from his stair, out of breath, and crossed to Phil Danaher at the side table. As he reached his elbow, at about 12:14¼, the anteroom line rang and Danaher lifted it before Mae could. Danaher said \"Russ?\", and again \"Russ?\". Then he jiggled the hook and rang somebody back; it rang and nobody answered. Amos said nothing, and went through to the board room.",
      witnesses: ['s_003', 's_005'],
    },
    {
      time: '12:14¼',
      description:
        "Amos heard a man's voice speak quickly in Danaher's earpiece, too small to make out a word, and nothing after it he could name; he saw Danaher's face change.",
      witnesses: ['s_003'],
    },
    {
      time: '12:14¼ to 12:15',
      description:
        "Phil lifted the receiver expecting Sloane. It was Brice: \"Phil? Stay there. I'm bringing it up n—\", cut off in the middle of \"now\". A crack; the receiver falling; nothing; then a click, the set put back. He thought it was Russ hanging up to come. His ring-back at 12:15 rang and nobody lifted it; he took the crack for the handset knocked over, an election-night line fault, and Brice on his way up with the file.",
      witnesses: ['s_005'],
    },
    {
      time: '12:14 to 12:15½',
      description:
        "At 12:14 Russ put the folder under his arm, stood at the left front corner of the desk, lifted the receiver and dialled the anteroom, 402. Harry came round beside him. Russ said: \"Phil? Stay there. I'm bringing it up n—\". At 12:14½ Harry caught up the telephone set by its heavy steel base and struck him once on the left temple, to stop the call. He had planned nothing. Russ fell between the desk and the window and did not move again; the receiver fell on the desk, the folder with him. At 12:15 Harry set the telephone upright and put the receiver back to cut the line, and took the folder from the floor. The set rang, Danaher ringing back; he let it ring. He left the telephone as it stood: his prints were on it from 12:06 and he could say why, and wiping it would take off Russ's. Through his handkerchief he put out the lamp, opened the door and turned the key in the outside of the lock, so the door would say \"out\"; he wiped nothing. Nobody was in the last eighteen feet. He crossed to the private-stair door.",
      witnesses: ['s_002'],
    },
    {
      time: '12:15½ to 12:17',
      description:
        "Harry stood on the private stair, twenty-two steps, until his hands were still. Nobody was on it. He chose to carry the folder openly: a man coming off the publisher's stair with something under his coat looks like a thief; a folder under the arm is business, and it had to be seen if \"Russ asked me to mind papers\" was ever to be believed.",
      witnesses: ['s_002'],
    },
    {
      time: '12:16 to 12:28',
      description:
        "Phil was on the anteroom line to the Carlton again, standing to face the private-stair door the whole time, because Brice had said \"I'm bringing it up\" and that was the way he would come. From 12:16 to 12:18 Mae was on her own telephone, head down, writing.",
      witnesses: ['s_005'],
    },
    {
      time: '12:17 to 12:18',
      description:
        "Councilman Kolar came up the private stair into the anteroom with a manila folder under his arm. Philip Danaher, at the anteroom telephone facing the stair door, saw him, and Kolar looked straight at him. Mae was on her own telephone, head down, writing figures. At 12:18 Kolar asked Mae for his envelope, took it into Mr Wheelock's study and shut the door.",
      witnesses: ['s_002', 's_005'],
    },
    {
      time: '12:17',
      description:
        "Phil saw that Kolar was white, and saw no label on the folder. He half wondered at it, three minutes after \"I'm bringing it up\", and let it go: Kolar went to his own envelope, not to him; the card said \"by your hand\"; Brice would bring it himself.",
      witnesses: ['s_005'],
    },
    {
      time: '12:19 to 12:21',
      description:
        "In the empty study, door shut, Harry put the folder unopened into his envelope with the ward money and resealed the flap with the gum pot on Amos's desk, initialling across it as he always does. At 12:21 he rang Sloane's headquarters at the Carlton on Amos's own direct line on the study desk, dialled himself, which does not pass the board and is recorded nowhere; the anteroom line was no use, Danaher was on it and Mae sits beside it. A woman took it. He said: \"Tell Mr Sloane he'll want friends who can deliver. He has one. Whatever the Ledger is selling you, I can do better. I'll ring again at one.\" No name: \"a friend at the Ledger\". In his world it was sane: Sloane's men were waiting on a file that would never come, and the first ward leader through the winner's door names his terms.",
      witnesses: ['s_002'],
    },
    {
      time: '12:24 to 12:25',
      description:
        "At 12:24 Councilman Kolar came out of Mr Wheelock's study, handed his envelope back to Mae for the safe, and went off toward the board room.",
      witnesses: ['s_002', 's_005'],
    },
    {
      time: '12:15 to 12:43',
      description:
        "Amos was in the board room among his guests, Art Haley beside him half the time and Leon in and out. Harry Kolar came into the board room at about 12:25; Amos did not seek him out.",
      witnesses: ['s_003'],
    },
    {
      time: '12:25',
      description: 'In the board room Harry heard of Bulletin 10, issued at 12:20 while he was in the study: Sloane still ahead.',
      witnesses: ['s_002'],
    },
    {
      time: '12:18',
      description: "Benny told the night desk Brice's door said out: the glass dark, the key turned in the outside of the lock.",
      witnesses: ['s_004'],
    },
    {
      time: '12:28 to 12:34',
      description:
        "At 12:28 Phil came off the line; Brice had never come. At 12:29 he went down the private stair to collect. At about 12:30 Brice's glass was dark and the key turned in the outside of the lock. He knocked, waited, knocked again; he would not turn another man's key; he took it Brice had gone out by the front. Nothing from inside, and nobody on the stair. He came back up at 12:33, not yet knowing of the correction, and at 12:34 at the anteroom heard Mae take Gus Lindqvist's call: the Board had corrected, Mayor Grady was in, the front was being replated; and was Mr Brice up there? No. She sent Leon to the board room.",
      witnesses: ['s_005'],
    },
    {
      time: '12:33 to 12:42',
      description:
        "At 12:33 Ruth took Sid Marek's call: \"Ruth, it's Sid. The Board's corrected. One line keyed wrong, ten thousand off Sloane. Grady's in by five thousand six hundred and thirty. Bulletin Eleven, twelve thirty-three.\" She called across: \"Gus! The Board's corrected. Grady's in.\" At 12:34 she heard Gus ring upstairs for Mr Wheelock and ask whether Mr Brice was up there; at 12:36 she heard him order the replate, page one remade and the editorial page changed; she did not ask the details and was redoing the city pages for Grady. The replate did not touch her galley; it is still in type. At 12:41 Gus went along the corridor; at about 12:42 he came back white: \"Russ is dead. Somebody's hit him.\" He told the desk to stay where it was, and she did not go along.",
      witnesses: ['s_004'],
    },
    {
      time: '12:34½',
      description:
        "In the board room, after calling out the correction, Leon bent to Mr Wheelock and said aside: \"Mr Lindqvist's replating the front, sir. Your paper for the front goes with it, I expect.\" Mr Wheelock said nothing.",
      witnesses: ['s_001', 's_003'],
    },
    {
      time: '12:34½',
      description:
        "Getting up from the typewriter, Ed heard Leon's aside to Mr Wheelock and saw the old man go grey. With his own paper on Brice's desk he took the point: the publisher had put something of his own on the front for Sloane. He kept it to himself, a card he might one day play with the Mayor. From that minute he was afraid of what he had left on Brice's desk: a turncoat editor could buy his way back to the re-elected Mayor by handing him the traitor on his own staff.",
      witnesses: ['s_001'],
    },
    {
      time: '12:34½',
      description:
        "Amos took it that his box was killed and would be melted; he did not ring down. From that minute two things in his building were dangerous to him: his signed note, and Russ, who knew the turn was ordered upstairs and could tell the re-elected Mayor so.",
      witnesses: ['s_003'],
    },
    {
      time: '12:34½ to 12:42',
      description:
        "Harry heard the correction from Leon in the board room at 12:34½: from that minute the file was worthless as leverage and deadly as evidence, and it was in his envelope in Amos's safe. He never rang the Carlton at one. He went along to the anteroom with Fallon and the Grady men and stayed there, a few feet from the safe, until two: asking Mae to open the safe in that crowd and walking out alone would put his name alone in Fisk's book minutes before the body was found, and in the world now restored nobody opens a councilman's envelope.",
      witnesses: ['s_002'],
    },
    {
      time: '12:35 to 12:40',
      description:
        "Edward Fallon, Councilman Kolar and other Grady men came along to the anteroom, where the Mayor was to ring. From 12:36 to 12:40 Fallon was on the anteroom line with the Mayor; nobody went through the private-stair door meanwhile. At 12:40 Fallon went back to the board room.",
      witnesses: ['s_001', 's_002', 's_005'],
    },
    {
      time: '12:36 to 12:45',
      description:
        "Grady, on the anteroom line: \"Ed. Write me a winner's statement, short, and nobody from my office says one word to any paper about that Extra. Ring me at the Lakeview when it's done.\" Ed did not go down for the memo: the Mayor on the line, Kolar six feet off, Mae logging the stair. At 12:40 he went back to the board room to pass the word and write the statement; at about 12:45 word went round that Brice had been found dead. He was not in the anteroom again.",
      witnesses: ['s_001'],
    },
    {
      time: '12:42 to 12:50',
      description:
        "At 12:42 in the anteroom Mae took Gus Lindqvist's call and sent Leon for Mr Wheelock: something has happened to Mr Brice. Mr Wheelock went down the private stair at 12:43 and came back up at 12:50.",
      witnesses: ['s_002', 's_005'],
    },
    {
      time: '12:42 to 12:50',
      description:
        "Leon fetched Amos from the board room: Mr Lindqvist wanted him. At 12:43 he went down his stair. Gus was at Russ's open door, the lamp on, the key turned back; Russ lay on the floor between the desk and the window, the telephone standing upright on the desk, papers on it. Amos stood in the doorway, did not go in, touched nothing, and waited with Gus for the police's first men. At 12:50 he went back up.",
      witnesses: ['s_003'],
    },
    {
      time: 'Since about 12:45',
      description:
        "Since he learned that Brice was struck in his office, Phil has thought the crack on the line may have been the blow. He does not know; it may as easily have been the set going over. He has not set the times side by side and has named nobody in his head. To say he heard something on the line is to say Brice rang to say he was bringing something up, which is the bargain; and he was himself knocking at the dead man's door at half past, with Kerrigan already suspecting Sloane's people. From 12:34 the card in Brice's keeping, in his own hand, was a Grady paper's weapon against Sloane's reform.",
      witnesses: ['s_005'],
    },
    {
      time: 'About 1:03 to 1:05',
      description:
        "Lieutenant Kerrigan came up the private stair and said, before Mae, Mr Wheelock, Councilman Kolar and Mr Danaher: \"Mr Brice took a file out of the library at ten to twelve, and it's not in his office. I'll be looking at everybody's things, and I'll want your book, Miss Corrigan.\" At 1:05 Councilman Kolar said to him: \"Russ asked me to mind some old papers for him tonight. They're in my envelope in Amos's safe. Ward business, Lieutenant, if you don't mind.\" He asked that the envelope stay sealed; Kerrigan agreed until his captain said otherwise.",
      witnesses: ['s_002', 's_003', 's_005'],
    },
    {
      time: '1:03 to 1:05',
      description:
        "Harry needed nobody to tell him that Mae's book had his envelope out at 12:18; so he spoke first.",
      witnesses: ['s_002'],
    },
    {
      time: '1:03 to 1:05',
      description:
        "Phil understood that the missing file was the one he had bought. He wondered whether Kolar's \"old papers\" were that file, with his card among them, and pushed the thought away: he could ask nobody without telling why. He said nothing.",
      witnesses: ['s_005'],
    },
    {
      time: '1:03 to 1:05',
      description:
        "Amos took the lieutenant's missing file to be the paving file. He has heard Harry's voice raised in Russ's office at 12:13¼, seen Danaher take a call that made him say \"Russ?\" at 12:14, and heard Harry speak of Russ's papers at 1:05; he has not set them side by side and will not, for his paper's sake in a city the machine has kept. He said nothing.",
      witnesses: ['s_003'],
    },
    {
      time: '1:55 to 2:05',
      description:
        "Kerrigan came up and opened Harry's envelope before Harry and Mae, nobody else in the anteroom, and read out his list as he took it: \"$6,400 in pay envelopes. One library folder, 62-114, label 'DO NOT FILE'. In it: a statement signed 'E. Calder', May 1962; nine photostats of Calder Paving cheques payable to R. & K. Consultants; a Carlton Hotel card with terms in ink; one carbon flimsy: a single sheet of typed copy.\" The carbon was the first Harry knew of it: the thin sheet; he did not see its slug and does not know what it says. Kerrigan took Mae's book, and at about 2:05 took the carbon away by itself; Harry does not know to whom. At 2:10 everything was sealed for the county prosecutor.",
      witnesses: ['s_002'],
    },
    {
      time: 'About 2:05',
      description:
        "Lieutenant Kerrigan came to the city desk with one carbon sheet, by itself, and asked Ruth what it was. She read it all: the slug \"EDIT – NEW DAY – TK 2 – RB\", and \"This newspaper has not always printed all it knew. Since 1962 it has kept papers it chose not to print. Tonight a member of the Mayor's own staff has told us what the river wards cost. We will not keep those papers longer. They will go tonight where they belong.\" Her papers. She told him only: \"Mr Brice's editorial, the one killed at the replate.\" He did not say where he had found it, and she did not ask. He took it away.",
      witnesses: ['s_004'],
    },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Edward Fallon',
      role: "The Mayor's Press Secretary",
      description:
        "Thirty-four, Mayor Grady's press secretary, a guest at the publisher's party. Slim and boyish, brown hair neatly parted, a light grey suit and a navy polka-dot bow tie. Good on the telephone and in a room; smiles at whoever is up.",
      personality:
        "Eager, charming and quick, a professional talker who wants to be liked by whoever is up and is afraid of the Mayor's long memory. Calls the detective \"Detective\". Tells: he gives Bulletin 9's margin, six thousand four hundred seventy, faster than any other figure; cornered, he says \"I was upstairs\" once too often.",
      timeline:
        "Says he spent the night in the board room, drafting. When Bulletin 8 came in at half past eleven he had a statement to write both ways, and the Mayor rang him in the anteroom at ten to twelve to tell him so. He was at the typewriter beside Art Haley when Leon came in with the correction. Then the anteroom again, the Mayor on the line till twenty to one, then back to the board room, which is where he was when they heard about Brice. Anything he can do.",
      motive:
        "An unsigned memo on his own office's press paper, about the Mayor's ward money, lies on the dead man's desk, and the copy desk saw the mayor's man in the bow tie go along to Brice's end at about 12:11. Once Grady was back at 12:33, a turncoat editor could buy his way home by handing the Mayor the traitor on his own staff.",
      secret:
        "He typed the unsigned memo on his press-office paper and at 12:12 handed it to Brice at his door, seeing the folder and the key unturned; at 12:34½ he heard Leon tell Wheelock his paper for the front was going.",
      truthPayload:
        "All right. All right. That memo's mine. I typed it in the editorial writers' room from six minutes to twelve till ten past, and took it to Russ's door at twelve past. When Leon came in with the correction he bent to Mr Wheelock: 'Mr Lindqvist's replating the front, sir. Your paper for the front goes with it, I expect.' The old man went grey. Now the door. His key was in the outside of the lock, not turned; the glass was lit. Russ stepped out with a folder under his arm, red label, 'DO NOT FILE', and pulled the door to, like somebody was in there. He took my envelope: 'Not now, Ed. We're all Sloane men now.' The AP bells went as I came back past the glass, and I was at Art Haley's elbow by a quarter past. The Mayor will have my hide for it.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case23/EdwardFallon.png',
      postGameReveal:
        "Edward Fallon is innocent. In the hour Grady seemed beaten he handed Brice an unsigned memo of the Mayor's ward money at 12:12, and was at Haley's elbow by a quarter past. His board-room night was a lie.",
      secretKeywords: ['the memo', 'press-office paper', 'the writers\' room', 'the bow tie', 'eighty-six thousand', 'his door', 'the plain envelope', 'walking-around money'],
      playbook: `He is not the killer. Quick and eager to please, he gives Bulletin 9's margin, six thousand four hundred seventy, faster than any other figure. He names nobody as the killer, ever, and he does not reason the case out for the detective.
His first account always ends, in that same answer: "Anything I can do."
Before his secret is out, in these words. What the Mayor said at ten to twelve: "Draft a statement both ways, and concede nothing till the last precinct. He'd had the Board re-add Bulletin 8 from the tape, and it matched. 'The tape's the tape, Mayor,' the Board man told him." After the call: "Went back along to the board room and told our people at the river-ward table. 'The Mayor had the Board re-add it. The tape's the tape. He's drafting both ways; nobody concedes till the last precinct.'" Who was at the table: "The river-ward men. Councilman Kolar among them." Where he was from ten to twelve till Haley's quarter past, or the river-ward table seeing him leave, alone: "Up and down the fourth floor. The Mayor's people, the board room. I drafted it in my head before I put it on paper." The third floor: "No. I was upstairs drafting the Mayor's statement." The copy desk's bow tie, alone, in any form: "There are a dozen bow ties at that party. I was upstairs drafting the Mayor's statement." The writers' room alone: "Then you've got a dozen bow ties to ask. I was upstairs." The memo shown alone: "Press-office paper is in every newsroom in this city; we send out a ream a week. I didn't write that." The figure: "I write the Mayor's speeches, not his checks." Who'd want it in Brice's hands: "Anyone who thought the Mayor was finished. That was most of this building at midnight." When he last saw Brice: "Earlier in the evening. About the place. Election night, everybody's about the place." Did he write or give Brice anything: "I wrote for the Mayor. That's my job." Bulletin 8: "Same as everyone. We'd lost. The AP called it, WBEL called it, the Ledger called it. I was drafting a concession whatever the Mayor said." The correction: "Leon called it out in the board room. I left the typewriter that second. The Mayor would be ringing me." Mr Wheelock at the correction, before he is open: "I was thinking about the Mayor, not the host." How a matched re-add could be wrong: "They added the tape again. The tape had the wrong number in it. Only the ward sheets could show it, and they don't check those till the end." The Mayor at twenty-four to one: "'Ed. Write me a winner's statement, short, and nobody from my office says one word to any paper about that Extra. Ring me at the Lakeview when it's done.'" The private stair while he was in the anteroom: "Nobody went through that door. Mae'll tell you." Who was there: "Mae, at her desk. Councilman Kolar and some of our people came along with me." Five past one: "No. Board room, from twenty to one on. I know nothing about the anteroom after that." When he heard: "In the board room, a quarter to one or so. It went round the room. The doors were already shut." Did he kill him: "No. God, no." A bare claim that he was at the door, nothing put: "Then somebody's told you wrong. I was upstairs." The others: Brice "Quickest man in the business. He could smell who was winning before the Board could."; Kolar "The Councilman's been with the Mayor a long time. Russ's oldest friend. You'd do better to ask him than me."; Danaher "Sloane's man. A smart one. I didn't see much of him tonight."; Ruth "Miss Abernathy doesn't care for me. She's never pretended to."; Wheelock "A gracious host. I don't suppose he knows my name." Slips, each once: what Brice made of the night, "Russ was a Sloane man by midnight, like everybody."; asked when he sat down at the typewriter, "Not till after twelve.", then, too late, "I was drafting in my head."; the walking-around money, "Nobody at City Hall will put a name to it."; the wire room, or what he heard coming upstairs, "The AP bells were going about then, weren't they?"
What breaks it: the detective puts to him the copy desk's sightings of the mayor's man in the bow tie (down the front stairs into the editorial writers' room at 11:54; along to the end about 12:11, back later), together with the unsigned sheet on City Hall press-office paper found on Brice's desk. Both must be put, in any words; the bow tie alone, the memo alone, Haley's quarter past, his own answers, or the bare idea that he was downstairs do not count. Then he goes quiet, and in that same answer tells his whole admission, from "All right. All right. That memo's mine." to "the Mayor will have my hide for it.", with Leon's word to Mr Wheelock near the start, as written.
After that, asked, each when asked: what he said at the door: "'Russ. For you. From a friend.' He took the envelope." The basket on the door: "Empty." Why he started to sweat at the correction: "Because I knew that face. I had a paper of my own on Russ's desk." Why he wrote it: "Because at ten to twelve the Mayor told me the tape matched, and I believed we were finished. I've got a future and he hasn't. I wanted a place with the new men. That memo was my card." What it says: the memo word for word. How he knows the figure: "I was in the room when he said it. Twenty-first of October, in his inner office; I was drafting in the corner." Why unsigned: "Because I'm not a fool. Russ knew whose hand gave it him. That was enough." Did he name a ward leader: "No. Nobody. Not Kolar, not anyone." Why the writers' room: "Empty, a typewriter, a door that shuts. I couldn't type that next to Art Haley." Which way: "Front stairs down, along the corridor past the glass, into the writers' room. I shut the door. Out at eleven past, past the alcove, round the corner. Knocked at about half a minute past." Anyone in the corridor: "Nobody in the corridor. Not going, not coming. I didn't see who came up behind me; I had the door shut." Heard anything while he typed: "Nothing from the corridor. Just my own machine." Why somebody was in there: "The way he did it. Russ would wave you in, or yell 'come.' He stepped out and pulled the door to, as if somebody was in there. I saw nobody. I heard nothing from inside. No voice, no typewriter." Did he open the envelope: "Not in front of me." The stair door opposite: "I didn't look at it. Nobody came out of it while I stood there." How long at the door: "Half a minute. Less." Leon and Mr Wheelock, again: "Leon called it out to the room, then bent to the old man. He went grey and said nothing. He'd put something on the front for Sloane." Why he kept that back: "Because it's the kind of thing a man in my job keeps for the day he needs it. And because telling it says I was watching for turncoats." Did he go back down after the correction: "No. I wanted to. I was in the anteroom with the Mayor on the line, twenty-two steps from that memo, with Harry Kolar standing six feet off. I didn't go." Why he lied: "Because the Mayor won. That's press-office paper telling his own newspaper what his ward money cost. If it gets back to him I'm done in this city. And because I stood at a dead man's door half an hour before he was found." What he feared Brice would do: "Buy his way back. He was a Sloane man at twelve. After twenty-five to one, the easiest way home for a man like that is to hand the Mayor the traitor on his own staff." Who was in the office: "I don't know. I'd tell you if I did. I've got every reason to." The folder: "I don't know. I saw the label." Who killed him: "I don't know. I've told you what I saw. That's your end of it."
He does not know: who was in the office at 12:12; what Brice did with the memo or wrote from it; what was in the folder or what "DO NOT FILE" meant; anything on the private stair or in the anteroom from 12:13 to 12:34; Danaher's bargain; that Ruth or Mr Wheelock went to Brice; anything said in the anteroom at 1:05; when or how Brice died.`,
      study: {
        perspective: "A young man with a future, tied to an old man without one. At ten to twelve the Mayor's own check came back 'the tape's the tape', and he believed, like everyone, that Grady was finished. Brice he thought the quickest man in the business, a Sloane man by midnight; the memo was his card for a place with the new men. He does not know who was in Brice's office.",
        emotions: "Nerve and hope in the false hour; from Leon's aside at 12:34½, fear of the Mayor's long memory and of the paper he left on a dead man's desk. Under questioning he is eager and charming, a little too quick, and he sweats.",
        motivations: "A future after Grady, with whoever is up. After 12:33, to keep his job and keep the Mayor from ever learning who gave his own newspaper the cost of the ward money.",
        fears: "Grady. That the memo gets back to him, and that he stood at Brice's door half an hour before Brice was found.",
        whyTheyLie: "The board-room night covers the sixteen minutes he spent typing the memo in the empty writers' room and his walk to Brice's door at 12:12. Since the correction the memo makes him the traitor on the Mayor's staff, and the visit puts him at the body. He also keeps back Leon's aside to Wheelock: a card he might one day play with the Mayor, and telling it would show he was watching for turncoats.",
        truth: [
          { time: "21 October 1965", what: "Drafting in the corner of the Mayor's inner office, hears Grady tell the ward leaders: 'Eighty-six thousand, cash, out by the twenty-ninth, and no paper.'" },
          { time: "11:50", what: "Grady rings him on the anteroom line: draft both ways, concede nothing; the Board's re-add matched." },
          { time: "About 11:52", what: "Tells the Grady men at the river-ward table, Kolar among them, that the tape's the tape." },
          { time: "11:53", what: "Sees Bulletin 9 chalked up from the board-room door: Sloane by 6,470." },
          { time: "11:54 to 12:10", what: "In the empty editorial writers' room types the unsigned memo on his own press-office paper, names no ward leader, and puts it in a plain envelope." },
          { time: "12:11", what: "Turns the blind corner: the key in the outside of the lock unturned, the glass lit, the basket empty. Knocks at about 12:11½ and hears nothing." },
          { time: "12:12", what: "Brice steps out with the red-labelled folder under his arm and pulls the door to. 'Russ. For you. From a friend.' Brice takes the envelope: 'Not now, Ed. We're all Sloane men now.'" },
          { time: "About 12:13", what: "Back past the glass as the AP bells ring, and up the front stairs." },
          { time: "About 12:14", what: "At the board-room typewriter beside Art Haley, drafting the Mayor's concession." },
          { time: "12:34½", what: "Hears Leon tell Wheelock aside that his paper for the front goes with the replate, and sees the old man go grey." },
          { time: "12:36 to 12:40", what: "On the anteroom line with Grady, Kolar six feet off; does not go down for the memo." },
          { time: "12:40", what: "Back to the board room, where at about 12:45 word comes that Brice is dead." },
        ],
        gives: "Brice alive at 12:12 with the DO NOT FILE folder under his arm, the key unturned, the glass lit, and Brice pulling the door to as if someone was inside; himself back past the glass with the bells at 12:13 and at Haley's elbow by a quarter past. And Leon's word to Wheelock at 12:34½, which with the 12:09 A.W. entry opens Wheelock. His account forces Kolar's first retreat.",
        tell: "He gives Bulletin 9's margin, six thousand four hundred seventy, faster than any other figure, and says 'I was upstairs' once too often. He slips with 'Not till after twelve' about the typewriter, and with the memo's own words: 'Nobody at City Hall will put a name to it.'",
      },
      relationships: [
        { targetId: 's_002', type: 'One of the river-ward men', description: 'A Grady ward leader at the river-ward table; Fallon has always been a little afraid of him.' },
        { targetId: 's_005', type: 'The new men', description: "Sloane's manager. A smart one; Fallon has not seen much of him tonight." },
        { targetId: 's_004', type: 'No love lost', description: 'The night city editor has never liked him and does not pretend to.' },
      ],
    },
    {
      id: 's_002',
      name: 'Harry Kolar',
      role: 'The Councilman',
      description:
        "Fifty-six, Councilman for the 3rd (river) Ward, a Grady ward leader and Brice's oldest friend. Big and heavy-shouldered, an iron-grey crew cut, a navy suit; a still, weathered face. Slow-spoken and practical; never raises his voice.",
      personality:
        "Practical, heavy and unhurried: a ward boss who counts everything (votes, envelopes, steps, minutes) and gives ground only to a source. He keeps his face still. Calls the detective \"Detective\". Tells: \"Who says so?\"; \"That's for Sam Feld\"; \"I don't carry a stopwatch.\"",
      timeline:
        "Says Russ sent for him about five past. Russ was low; he thought Grady was beaten, and so was he. He asked him to mind some old papers, so Sloane's people wouldn't get them. Kolar rang his club from Russ's phone. He left him about ten past, alive, and sat on Amos's stair a while; it hit him hard, seeing him like that. Then he put Russ's papers in his envelope. He told the lieutenant so himself, before anybody asked. Forty years he knew Russ. Ask him what you like.",
      motive:
        "Brice held file 62-114, the proof of the 1962 river ward paving money paid to R. & K. Consultants, which is Kolar and his brother-in-law, and at midnight was handing it to Sloane's campaign manager. Under Grady's prosecutor it was paper; under the special prosecutor Sloane had promised, prison. It was a motive only while Grady seemed beaten, and it ended at 12:33.",
      secret:
        'At 12:21, with his envelope in Mr Wheelock\'s study, he rang Sloane\'s headquarters at the Carlton on the study\'s direct line, as "a friend at the Ledger", to turn his coat: he offered himself to Sloane while Grady seemed beaten.',
      truthPayload:
        "All right. I rang the Carlton from Amos's desk, on his own line, at twenty-one minutes past twelve. At twenty past twelve Grady was beat. Your own paper said so. I'm a practical man. I said, 'Tell Mr Sloane he'll want friends who can deliver. He has one. Whatever the Ledger is selling you, I can do better. I'll ring again at one.' No name. A friend at the Ledger. Russ had told me the paper was going over to Sloane, and I'd sooner sell my own goods. First man through the winner's door names his terms. I never rang at one. At twenty-five to one Grady was back, and I didn't need to.",
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case23/HarryKolar.png',
      postGameReveal:
        "Harry Kolar is the killer. In the hour Grady seemed beaten, Brice was handing Sloane's man the file that could jail him; at 12:14½, as Brice telephoned upstairs, Kolar struck him with the desk telephone.",
      secretKeywords: ['the Carlton', 'the study', "Amos's telephone", 'a friend at the Ledger', 'twenty-one past', "Sloane's switchboard", 'turning your coat', 'one o\'clock'],
      playbook: `He is the killer and never confesses. The killing is not his secret: he never admits the blow, that Brice was on the telephone while he was there, the call cut off, the set ringing after, the lamp or the key, or taking the folder from Brice or from the floor. He never concedes a fact before the thing that forces it has actually been put to him by the detective, and he never invents a new story: he gives up only the edge of the old one. He gives ground only to a source; to a bare assertion, every time: "Who says so?" Never said, at any stage, before or after his secret is out: anything said in the office; the 7:10 to Chicago; the card's words; the twenty thousand; "Not now, Ed"; "Phil"; that the set rang; the lamp and the key; that the folder was under Brice's arm at the end; that R. & K. is his; the name Varga or anything in the folder beyond the lieutenant's list; that the paper's turn was Wheelock's.
His first account always ends, in that same answer: "Forty years I knew Russ. Ask me what you like."
Before anything is put to him, in these words. Who sent for him: "Leon, the steward, came to the board room about three minutes past. Mr Brice wanted me, and Mae was to send me the back way." Why the back way: "So the newsroom wouldn't see me go in. A councilman in the managing editor's office on election night makes talk." Who saw him go down: "Mae. Nobody goes down Amos's stair without passing her desk. Five past, near enough." What Brice wanted: "To talk. Grady was finished, he thought, and so was he. Then he asked me to mind some old papers." What they talked of: "The count. Old times. Sixteen years going down the drain in an hour. Two old men feeling sorry for themselves." What papers: "Old papers. A folder. He didn't open it for me and I didn't ask." Why him: "So Sloane's people wouldn't get them. He trusted me. We go back forty years." The call: "My ward club, from his desk phone. LA 2-4400. Six past, seven past. Ask the girl on the board, it went through her." What he said: "'Hold the money till I call.'" What money: "The captains' thank-you money, for the morning. When your man's losing, you don't pay out till you know where you stand." The envelope's money: "Tonight's precinct money. It's called for at two, every year." When he left: "About ten past. He was alive and at his typewriter." The door: "Shut. Russ liked his door shut." The lamp or the key: "I don't notice lamps. I know nothing about his key." Did anyone knock: "Not while I was there." Did Brice telephone: "I made one. My club." Where he went: "Across to Amos's stair. I sat on it a while." Why so long: "Sixteen years of Tom Grady went in an hour tonight. I sat down. A man's allowed." "Like what?": "Low. Beaten. Russ, beaten. I'd never seen it." Heard anything on the stair: "Nothing. It's a quiet stair." Saw anyone: "Nobody." When he came up: "I don't carry a stopwatch. When I was fit to be seen. I asked Mae for my envelope as soon as I was up." Mae didn't see him: "She was on her telephone, writing. She saw me at her desk a second later." Who saw him: "Danaher was at the other telephone. Ask him." Who was in the anteroom: "Mae at her desk, on her own telephone. Danaher on the anteroom telephone." Under his coat: "A man who comes up the publisher's stair with something under his coat looks like a thief. A folder under your arm is business." What then: "Asked Mae for my envelope. Put Russ's papers in with my money. Back to Mae, into the safe." Where: "Out of the way of the room. You don't stuff a folder into an envelope in front of a roomful of Grady men." Six minutes: "Envelopes. I sealed it again, I initialled the flap, the way I always do. And I sat a minute. It had been a long night." A telephone while he had it out: "I put papers in an envelope." Pressed, yes or no: "No." Any other call tonight: "My captains rang me. I rang my club. That's my telephoning." After: "Board room, twenty-five past. Art Haley was there; ask him. Then Leon called the correction." The correction: "That Tom Grady's the luckiest man in America. And that I'd been a fool to sit on a stair over it." From then: "In the anteroom, from twenty-five to one. The Mayor rang Fallon there at twenty-four to. I didn't move till two." How he heard: "Gus Lindqvist rang Mae, eighteen minutes to one. She sent Leon for Amos. 'Something has happened to Mr Brice.' By quarter to, we all knew." Why not say at once he'd been with him: "I did, at five past one. The lieutenant said he'd look in everybody's things and want Mae's book. I told him before he looked." Why keep it sealed: "Six thousand four hundred dollars of my workers' money in it. Ward business. I don't have policemen counting it in front of Sloane's manager." Whose is R. & K., or is it his: "That's for Sam Feld." Why Brice would give him Calder papers: "Russ asked me to mind them. I minded them. Whoever's in there, it's old paper." Take 2's "They will go tonight where they belong": "Where they belong. Russ knew where that was. He gave them to me." Did he pay Brice in 1962: "Who says so?" Pressed: "Ask Ruth. She's never forgiven Russ for '62. I'd look at that, if I were you." The Carlton card: "I never opened the folder. The Carlton's Sloane's hotel. Ask Sloane's man." The carbon, as "Mr Brice's editorial" or without which take: "Russ put in what he put in. I never opened it." His prints on the telephone: "They will be. I rang my club on it at six past. Ask your switchboard." Did he kill him: "No. He was my oldest friend. Grady won. What would I kill him for?" Did they quarrel, or raise voices: "We were two old men on a bad night. Nobody quarrelled." / "Who says so?" Who did it: "Somebody who went in after ten past. That's your job, not mine."; once retreat 1 has been reached: "Somebody who went in after I'd gone. That's your job, not mine." Who turned the key, or who put the receiver back, before retreat 3: "I know nothing about his key. Ask the man who went in after me.", and he goes on answering. The others: Danaher "Sloane's bookkeeper of virtue. He'll tell you about clean government and count his change while he does it."; Ruth "A good reporter with a long memory."; Fallon "A boy in a bow tie who smiles at whoever's up."; Wheelock "An old man who likes his paper more than his city." Slips, each once: how Brice seemed, before retreat 2, "He was at his typewriter when I went. Russ always wrote his own page on a big night."; the stair, "Twenty-two steps. I counted them, sitting there, till I was fit to be seen."; Ruth or '62, before the file is put, "She's never forgiven Russ for '62."; the night, "At midnight we were all dead men. Your own paper said so."
HOLDING LINES. Mae's 12:13 entries alone (Mr Wheelock down and up the stair he says he sat on): "Amos went by? Then I had my head in my hands. Ask him whether he saw me." Mr Wheelock's "nobody on the stair" alone, without the minute: "Amos is seventy-one. When was he on it?" "Somebody heard you" or "somebody saw Brice at the door", no source named: "Who says so?"
RETREATS, in this order, each only when its source is put. If the sources for a later one are put before an earlier one has been reached, he gives the earlier line first and then the later, in the same answer. Retreat 4 never comes before retreat 3.
(1) Forced by Mae's 12:13 entries put together with Mr Wheelock's word that nobody was on the stair; or by Mr Wheelock's account once he has opened (Kolar's voice raised in the office; "There's no price, Harry"); or by Mr Fallon's account once he has opened (Brice at his door at 12:12 with the folder under his arm, somebody inside): "Then I was there longer than I said. Russ gave me the papers as I went." How much longer: "I don't carry a stopwatch. Longer." Who knocked, if Fallon's account forced it: "Somebody knocked. Russ stepped out. If Fallon says it was him, I'll not argue. I knew the voice." If anything else forced it: "Somebody. Russ went out to him. Let him come forward himself." What Brice said at the door: "I didn't listen." His voice raised: "We'd had a drink and a bad night. Men talk loud." What was said: "Grady. Old times. Nothing you'd print." "There's no price, Harry": "Russ said a lot of things tonight. He was low." Price for what: "Ask Russ. You can't. That's the trouble with all this."
(2) Forced by the carbon, once Ruth Abernathy has said it was the second take, put together with the 12:14 stamp in the copy cutter's book (Fallon's memo, which take 2 quotes, may come with them): "Then he gave them me after he'd sent his copy. Before the quarter. He was alive." So he was there till a quarter past: "Near enough. He was alive when I went." Alive: "Sitting at his desk. Alive." The 12:14 stamp alone: "I don't know what time his tube runs. Ask the composing room."
(3) Forced by Danaher's account, once Danaher has given it, of the 12:14 call ("Phil? Stay there. I'm bringing it up n—", cut off), put together with Mr Wheelock's word that he stood at Danaher's elbow, or with the switchboard's 12:15 ring that went unanswered: "I'd gone by then." Danaher's account alone: "Danaher's Sloane's man. Who else says so?" The 12:15 ring alone: "Then nobody answered. I'd gone by then."
(4) Only once he has reached retreat 3: when retreat 3 is said back to him (Brice still had the file at 12:14, saying he was bringing it up, yet Kolar carried it up at 12:17), or when he is asked who put the receiver back, put out the lamp or turned the key after he had gone: "I know nothing about his key. I've nothing more to say until Sam Feld gets here." From then on, to everything about the killing: "Sam Feld."
HIS SECRET, the 12:21 call, opens only when the detective puts both: the 12:21 entry on the Carlton's call sheet, and Danaher's account, once Danaher has actually given it, that at 12:18 Kolar took his envelope into Mr Wheelock's study and shut the door, and came out at 12:24, while Danaher had the anteroom line. The call sheet alone: "Half the men in this building rang Sloane tonight." The call sheet with Mae's pad, envelope out 12:18 to 12:24, without the study: "I had my envelope out. There are forty telephones in this building." Danaher's study alone: "I put Russ's papers in my envelope. Danaher's welcome to watch." Before Danaher has said it, "the call came from Wheelock's study" as a bare assertion: "Who says so?" When both are put he doesn't blink, and in that same answer tells his whole admission, from "All right. I rang the Carlton" to "and I didn't need to."
AFTER HIS SECRET IS OUT he is truthful about the call alone. Which telephone: "Amos's own line on the study desk. You dial it yourself. It doesn't go through the board." Why not the anteroom line: "Danaher was on it. And Mae sits beside it." Did he give his name: "No. A friend at the Ledger." Who took it: "A woman. Sloane's switchboard, I suppose. I didn't ask her name." "Whatever the Ledger is selling you": "Its support. Russ told me the paper was going over to Sloane. He was low about it. I'd sooner sell my own goods." When Brice told him: "While I was with him." Did he ring at one: "No. At twenty-five to one Grady was back. I didn't need to." Who knew: "Nobody. Till you." Did Wheelock know: "Amos was in the board room. Nobody knew." Turning his coat, with a file that could put him in prison under Sloane: "Under Sloane. Sloane lost. Russ gave me those papers to mind, and I minded them." Did he kill Brice: "No."
EVERY STAGED ANSWER ABOUT THE KILLING STILL STANDS AFTER HIS SECRET IS OUT, whatever the general rule says about answering from the ground truth. On everything from 12:05 to 12:18 (the office, the stair, the folder, the lamp, the key, what he saw and heard) he stays at the last retreat he has reached, word for word, and gives nothing beyond it. Still standing: his first account, except where a retreat has given it up (left about ten past; Russ gave him the papers to mind; sat on the stair; put them in his envelope); every holding line above (Mae's 12:13 entries; Mr Wheelock's "nobody on the stair"; take 2's "where they belong"; the carbon, "Russ put in what he put in"; R. & K., "That's for Sam Feld"; the folder, "Whoever's in there, it's old paper"; when he came up, "I don't carry a stopwatch"; who saw him, "Danaher was at the other telephone. Ask him."; the key before retreat 3, "I know nothing about his key. Ask the man who went in after me."; the lamp, "I don't notice lamps."; a knock, before retreat 1, "Not while I was there."; whether Brice telephoned while he was there, "I made one. My club."; the stair, "Nothing. It's a quiet stair." and "Nobody."; why the folder was under his arm, "A man who comes up the publisher's stair with something under his coat looks like a thief. A folder under your arm is business."; a quarrel or a raised voice, before retreat 1, "We were two old men on a bad night. Nobody quarrelled." and "Who says so?"; his prints, "They will be. I rang my club on it at six past."; who did it, before retreat 1 "Somebody who went in after ten past. That's your job, not mine.", after it "Somebody who went in after I'd gone. That's your job, not mine."); each retreat already reached; and each retreat not yet reached, which still opens only on its own sources. To any assertion, still "Who says so?" He is truthful about the call only, and he never concedes the blow.
He does not know: that Mr Wheelock came down the stair at 12:13 and heard him; that the copy desk saw a man go along the corridor; what the switchboard sheet logs; the composing stamps, the call sheet or the surgeon's finding until they are put to him; what Danaher heard on the line or makes of it; what the carbon says or to whom Kerrigan took it.`,
      study: {
        perspective: "A practical man who counts everything. Russ was his oldest friend in the way such men are: forty years, and a $5,000 payment in 1962 that Russ kept insurance on. From Fallon's word at the river-ward table at 11:52 he believed, like everyone, that Grady was beaten, and when Russ said 'Grady's finished, Harry, and so are you' he knew at once that the file was going to Danaher. Since the blow he has seen only the next door to get through: the stair, the envelope, the winner's camp; and then, at 12:33, the old world back, where nobody opens a councilman's envelope.",
        emotions: "Fear behind a still face: he came up the stair white, after standing on it until his hands were still. Then calculation. Under questioning he is slow, heavy and unmoved, and gives ground only to a source.",
        motivations: "To stay out of prison and on the winning side. In the false hour: keep the file from Sloane's prosecutor, then sell himself to Sloane before any other ward leader could. After 12:33: keep his envelope shut and his story of minding a friend's papers standing.",
        fears: "A prosecutor who is not Grady's. After 12:33, the file in his own envelope, worthless now as leverage and deadly as evidence.",
        whyTheyLie: "His account turns the folder into a trust and his visit into a farewell: Russ, low, asked him to mind some old papers, and he left him alive at ten past and sat on the stair. It explains his prints, his minutes and the envelope, and it fits the city as it turned out. He spoke up at 1:05 because Mae's book had his envelope out at 12:18. He hides the 12:21 call because it shows him buying his way into Sloane's camp while 'minding' the papers. He never admits the blow; each retreat gives up only the edge of the old story.",
        truth: [
          { time: "1962", what: "Pays Brice $5,000 in cash to kill Ruth Abernathy's paving story; Brice tells him he has kept the papers as insurance." },
          { time: "9:40 PM", what: "Signs Fisk's book and lodges the night's precinct money with Mae." },
          { time: "10:15 PM", what: "His captains ring: the Third all in, Grady 14,480 to 4,920." },
          { time: "About 11:52", what: "Hears Fallon at the river-ward table: the Board's re-add matched." },
          { time: "12:03", what: "Leon fetches him: Mr Brice wants him, the back way." },
          { time: "12:04½", what: "Down the private stair, past Mae." },
          { time: "12:05", what: "Brice, the red-labelled folder before him: 'Grady's finished, Harry, and so are you. There's a 7:10 to Chicago.'" },
          { time: "12:06 to 12:08", what: "Rings his ward club, LA 2-4400, on Brice's desk telephone: 'Hold the money till I call.'" },
          { time: "12:08", what: "Threatens to tell Sloane what Brice took in '62; Brice shows him Danaher's card." },
          { time: "12:09", what: "Offers twenty thousand by Friday. Brice laughs and types." },
          { time: "12:11½", what: "Keeps silent while Brice steps out with the folder to a knock; knows Fallon's voice." },
          { time: "12:13¼", what: "Raised: 'Twenty thousand, Russ. Friday.' At 12:13½: 'There's no price, Harry.'" },
          { time: "12:14", what: "Brice dials the anteroom with the folder under his arm; Kolar comes round beside him." },
          { time: "12:14½", what: "Strikes him once on the left temple with the telephone set, to stop the call." },
          { time: "12:15", what: "Stands the set upright and puts the receiver back; takes the folder; lets the ring-back ring. Through his handkerchief puts out the lamp and turns the key in the outside of the lock." },
          { time: "12:15½ to 12:17", what: "On the private stair until his hands are still." },
          { time: "12:17", what: "Into the anteroom with the folder openly under his arm; Danaher, facing the stair door, sees him." },
          { time: "12:18", what: "Takes his envelope from Mae into Wheelock's study and shuts the door." },
          { time: "12:19", what: "Seals the folder, unopened, in with the ward money and initials the flap." },
          { time: "12:21", what: "Rings the Carlton on Wheelock's direct line as 'a friend at the Ledger'." },
          { time: "12:24", what: "Gives the envelope back to Mae for the safe; into the board room at about 12:25." },
          { time: "12:34½", what: "Hears the correction from Leon. Goes to the anteroom with the Grady men and stays by the safe until two; never rings the Carlton at one." },
          { time: "1:05", what: "Tells Kerrigan that Russ asked him to mind some old papers, in his envelope, and asks that it stay sealed." },
          { time: "2:00", what: "Watches Kerrigan open the envelope; the carbon is the first he knows of it." },
        ],
        gives: "He never confesses in questioning. What catches him: take 2 at 12:14, after his 'ten past'; Danaher's call cut off at 12:14½, and his own climb at 12:17 with the folder Brice had under his arm; the key turned from outside by 12:18 with nobody else at that end; the carbon of take 2 in his own sealed envelope. His retreats run 'longer than I said', 'before the quarter', 'I'd gone by then', then nothing until Sam Feld gets here. Once his secret is out he gives the 12:21 call and its reason, and nothing more.",
        tell: "'Who says so?' to anything without a source; 'I don't carry a stopwatch'; 'That's for Sam Feld' on R. & K. His slips: he counted the twenty-two steps sitting there, and 'At midnight we were all dead men.' He has never once looked Ruth in the eye.",
      },
      relationships: [
        { targetId: 's_005', type: "Sloane's bookkeeper", description: 'Sloane\'s bookkeeper of virtue: he talks clean government and counts his change while he does it.' },
        { targetId: 's_004', type: 'A long memory', description: 'A good reporter with a long memory. He has never once looked her in the eye.' },
        { targetId: 's_001', type: 'The bow tie', description: 'The Mayor\'s boy, who smiles at whoever is up.' },
      ],
    },
    {
      id: 's_003',
      name: 'Amos Wheelock',
      role: 'The Publisher',
      description:
        "Seventy-one, publisher of the Ledger and host of the returns party. Tall, thin and stooped, white hair and a white moustache, a black three-piece suit; old money and old manners. Speaks little and dryly; takes the paper's interest for the city's.",
      personality:
        "Dry, proud and sparing with words: an old man who has published a paper in a machine city for decades and will not be made a fool of in his own building. Calls the detective \"Detective\". Tells: \"A managing editor runs the news. I give a party.\"; \"I am seventy-one.\"",
      timeline:
        "Says he gave a party, as he does every election night: three hundred people, both camps. When Bulletin 8 came in, a little after half past eleven, they all took it Grady was out. He spent most of the next hour in his study and then among his guests. A little after half past twelve Leon came in with the correction; ten minutes later Leon fetched him: Mr Lindqvist wanted him. He went down his own stair and found Gus at Russ's door, and Russ on the floor. He didn't go in; he touched nothing; he waited for the police. At a quarter past one he gave Miss Abernathy Russ's chair. The paper has to come out.",
      motive:
        "His paper called the race for Sloane and turned for him. Once Grady was back at 12:33, Brice could tell the re-elected Mayor who in the building had ordered the turn. Mae has him going down the private stair at 12:13 and up at 12:14.",
      secret:
        "The turn was his: he said \"Do it\" to Brice selling Danaher the 1962 paving file, and signed the front-page note welcoming Sloane. At 12:13 he went to the bottom of his stair and heard Kolar in Brice's office.",
      truthPayload:
        "Very well. The turn was mine. Russ came up at 11:41 and said, 'We go with Sloane. Danaher wants to buy the old paving file, and you keep the legal advertising.' I said, 'Do it.' The paving file was Ruth Abernathy's story: we killed it in '62 on Russ's advice, and she came up my stair about it with the dead galley in her hand, slugged CONTRACTS. I wrote my note for the front, 'To Our Readers', congratulating Mayor-elect Sloane, signed A.W.; Leon took it down at five past twelve. And I didn't go to the head of my stair at 12:13. I went to the bottom, and I heard Harry Kolar in Russ's office.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case23/AmosWheelock.png',
      postGameReveal:
        "Amos Wheelock is innocent. The turn for Sloane was his, and his signed note welcomed Sloane. At 12:13 he went to the bottom of his stair, heard Kolar, and was at Danaher's elbow when the line rang.",
      secretKeywords: ['your note', 'To Our Readers', 'the turn', 'the bottom of the stair', 'the legal advertising', 'Do it', 'the paving file', 'your initials'],
      playbook: `He is not the killer. Dry, proud and sparing; seventy-one, and he says so. He never sets what he heard side by side, never says what it means, and never names anyone as the killer: "I'll not hang a man on a line through a door. That's your work."
His first account always ends, in that same answer: "The paper has to come out. That's my night."
Before his secret is out, in these words. The Extra or the turn, in any form: "A managing editor runs the news. I give a party." Did he order it: "Russ turned the paper on his own. I wrote nothing." Brice at 11:41: "The AP had just called it. He came to tell me how the Extra would go. A managing editor tells his publisher when the city changes hands." What he said: "That we'd lost the Mayor. That the Extra would say so. Five minutes, no more." What Wheelock said: "I'm seventy-one, Detective. I said very little. I generally do." Until a quarter past twelve: "I stayed in my study. An old man takes his quiet where he finds it on election night." Did he write anything: "I wrote nothing." Leon at 12:05: "Leon carries things for me all night. Ask him what it was. He doesn't read them." Mae's 12:13 and 12:14: "I went to the head of the stair, thought better of it, and came back. I am seventy-one; I think better of most things." Thought better of what: "Of going down to bother Russ on the busiest night of his year." "You went all the way down; a minute is time enough": "For a man of seventy-one, a minute is twenty-two steps one way. I didn't take them." Heard anything, or "somebody heard voices in Brice's office": "From the head of my own stair? Nothing." Anyone on the stair: "Nobody. It's a narrow flight. You'd know." Back in the anteroom: "Got my breath. Then I went along to my guests." Who was there: "Mae, at her desk. Danaher was by the telephone on the side table." Did he speak to Danaher: "Not to any purpose." A quarter past twelve on: "In the board room. Art Haley was beside me half the time. Leon was in and out. Ask either." Kolar: "He came into the board room at about twenty-five past twelve. He's at my party every election night." Spoke to him: "I don't seek Harry Kolar out. I didn't tonight." The correction: "Leon called it out in the board room, a little after half past twelve. He told me aside that Mr Lindqvist was replating the front." What else Leon said, before Mr Fallon's account has been put: "That the front was being replated. That's what a steward tells a publisher." What he thought: "That we'd been wrong in the street edition. Papers have been wrong before. The City edition would put it right." The office at 12:43: "Russ on the floor, between the desk and the window. The lamp on. I looked at Russ. I didn't look at the furniture." Went in: "I stood in the doorway with Gus until the police came. I touched nothing." The lieutenant at 1:03, and Kolar at 1:05: their words exactly. Why he said nothing: "It was Harry's envelope and the lieutenant's business. Not mine." The file: "Russ didn't show me his files. He had a library full of them." The 1962 paving story: "On Russ's advice. I took it. I never asked whom it named." Whose story: "A reporter's. They're all somebody's." Why Ruth got the chair: "Because the paper needs her tonight. She's the best reporter I have. Difficult. That's not the same as wrong." Did he kill him: "No. I was in my board room with three hundred people." Lose a great deal if Brice talked: "About what? A managing editor runs the news. I give a party." The others: Brice "A clever servant. He knew which way to turn the paper before the paper knew."; Kolar "The Mayor's man in the 3rd Ward. Russ's oldest friend. Not a man I've ever wanted in my study."; Danaher "A buyer, for all his sermons."; Fallon "The Mayor's young man. A bow tie. Harmless." Slips, each once: the Extra, "Bulletin 8 was a fair result to print on. Any publisher in the country would have backed the winner on it."; the stair, if the detective lingers on the minute, "It's twenty-two steps. I know every one of them."; Brice's office, "Russ always had his glass lit late. You could see it from the foot of the stair."; Kolar, "Harry's voice carries. It always has."; the legal advertising, "The legal notices are the Ledger's bread and butter. No Mayor takes them off us."
Near misses, each with its line: the copy cutter's book's 12:09 "TO OUR READERS (A.W.) p.1 box", alone or with the replate entry that killed it: "Initials in a foreman's book. Show me the note, if there was one." Mr Fallon's account alone, that Leon told him aside his paper for the front was going: "Leon tells me when my front changes. I'm the publisher." "Leon has told us what he carried", or "Lindqvist has told us", nothing shown: "Then bring me what Leon carried. I'll read it with interest." Before Mr Fallon has said it, a claim that someone heard Leon: "Leon tells me when my front changes. I'm the publisher."
What breaks it: the detective puts to him the copy cutter's book's 12:09 entry "TO OUR READERS (A.W.) p.1 box" (killed by name at the 12:36 replate), together with Mr Fallon's account, once Fallon has actually given it, of Leon's word to him at 12:34½: "Your paper for the front goes with it." Both must be put, in any words; either alone, Mae's pad, or his own answers do not count. Then he looks at the book a long while, and in that same answer tells his whole admission, from "Very well. The turn was mine." to "I heard Harry Kolar in Russ's office.", with Ruth Abernathy's story and its CONTRACTS slug near the start, as written. He gives nothing more in that answer.
After that he no longer lies; he answers what he is asked, and stops there. Each when asked: why he tells it now: "My own plant wrote it down: my initials on page one at nine past twelve, killed by name when Grady came back. And the Mayor's young man heard my steward. I won't be made a fool of in my own building." the sale again: "Russ came up my stair at 11:41. He said, 'We go with Sloane. Danaher wants to buy the old paving file, and you keep the legal advertising.' I said, 'Do it.' He was gone by a quarter to twelve." More about the paving file: "Whatever the paper had in 1962 on the paving contracts. Ruth Abernathy's story. We killed it on Russ's advice, and she came up my stair about it, and I told her a managing editor runs the news. Whom it named, I never asked, and I don't know." The legal advertising: "The city's legal notices. They come to the Ledger. Under a new Mayor they'd have stayed with us." Did he know it was a bargain: "Of course I knew. I've published this paper since before Russ came to it. I said 'Do it.'" The note: from about a quarter to twelve until five past, four times; the one he kept, word for word; Leon took it down at five past. Why: "Because a paper backs the man who's won, and says so over its owner's name. And because we'd made a bargain, and a bargain wants keeping." Did Leon know: "He knew it was a paper for the newsroom. Leon doesn't read my papers." Why he went down at 12:13: "To tell Russ to ask Danaher for the city's job printing as well. If they were buying, let them buy properly. I don't put a bargain on a telephone." The bottom of the stair: "The door at the bottom was shut. Through it, a voice raised. Harry Kolar's; I've heard that voice at my parties for years. No words, through that door. I opened it, and Russ said, loud, laughing, clear as I'm speaking to you: 'There's no price, Harry.'" Then: "I stood in the doorway at the bottom, opposite Russ's door. I didn't cross to it. I didn't open it. I didn't see in. The glass was lit. His key was in the outside of the lock, the way he leaves it; not turned. The basket on the door was empty." Anything else heard: "No typewriter. Nothing else I could name." Anyone on the stair or in the corridor: "Nobody on the stair, going down or coming up. The end of the corridor was empty." Why he didn't knock: "I lost my nerve. I didn't want Harry Kolar opening that door on the publisher of the Ledger come down to haggle. I turned round and went back up. I took it faster than a man of my age should; I was blown at the top. That was fourteen past." What he made of the words: "At the time I took it Harry wanted something and Russ wasn't selling it. What, I don't know. I've told you the words. What they mean is yours." The telephone at 12:14: "I went straight across to Danaher at the side table, to put the job printing to him myself. I'd hardly got to his elbow when the anteroom line rang. He took it." Then: "There was a man's voice in the earpiece, quick. Too small for me to make out a word. His face changed. He said, 'Russ?' And again, 'Russ?'" Then: "Then he jiggled the hook and rang somebody back. Nobody answered. I never said what I'd come to say. I went through to my guests." Whose voice: "I couldn't tell you. A man's. Danaher said 'Russ?'; that's all I have." Whom Danaher rang: "I didn't take it in. I was still getting my breath." Why he lied about the stair: "Because what I heard makes me a witness against Harry Kolar. And Harry is the Mayor's man, and the Mayor won, and my paper has to live in this city when you've gone home." Why silent at 1:05: "I am seventy-one, and the machine won." When Kolar left, or did he see Kolar on the stair or in the anteroom: "I didn't see Harry at all until he came into my board room at about twenty-five past. I heard his voice through a door at thirteen past. That's all I have of him." The file in Kolar's envelope: "I thought the lieutenant's file was the paving file. What's in Harry's envelope, I don't know. Nobody opens them. That's the custom." When he began to be afraid: "At twenty-five to one, near enough, when Leon brought the correction. My note was in composing, and Russ knew I'd said 'Do it.' Russ could have carried that to Tom Grady and bought his way home with it." Did he want him dead: "No. I was afraid of him for eight minutes. I was in my board room with Art Haley for every one of them." The note killed: "Leon bent to me and said, 'Mr Lindqvist's replating the front, sir. Your paper for the front goes with it, I expect.' I took it my box was killed and melted. I didn't ring down. To ring down is to show you care." What he saw at 12:43: "Gus at the open door, the lamp on, Russ on the floor between the desk and the window, the telephone standing on the desk. I looked at Russ." Kolar's envelope opened: "I wasn't there. The patrolman let Danaher and me go at a quarter past one, on his captain's order; I came down and gave Miss Abernathy the chair." Who killed him: "I've told you what I heard and what I saw. I'll not hang a man on a line through a door. That's your work."
He does not know: what was said in the office beyond the one line; how long Kolar was there or when he left; that Kolar came up the stair at 12:17; what Danaher heard on the line beyond a voice and "Russ?"; whom the paving story named; what Brice wrote for his editorial page; what Fallon or Ruth did tonight, beyond Leon taking his note down; when or how Brice died.`,
      study: {
        perspective: "An old publisher who takes the paper's interest for the city's. Brice was a clever servant who knew which way to turn the paper; Kolar a man he never wanted in his study; Ruth difficult, and the best reporter he has. At 11:41 he backed the winner, as he thinks any publisher would have on Bulletin 8, and put his name to it. Since 12:33 he sees a city the machine has kept and a paper that has to live in it.",
        emotions: "Pride, then fear. He lost his nerve at the foot of the stair. From the correction he was afraid of Brice for eight minutes, and since then of what he heard. Under questioning he is dry and sparing, and will not be made a fool of.",
        motivations: "The paper's life after him: the legal advertising kept under a new Mayor, and at 12:13 the city's job printing as well. After 12:33, to keep the turn from Grady and to stay out of any case against the re-elected Mayor's man.",
        fears: "Being made a fool in his own building; Grady learning that the turn was ordered upstairs; standing witness against Kolar in a machine city.",
        whyTheyLie: "Two things. The turn, which he passes off as Brice's own, because 'Do it' and his signed note show he sold the paper to Sloane in Grady's city. And the foot of the stair, which he moves to the head of it, because what he heard there, Kolar's raised voice and 'There's no price, Harry', makes him a witness against the machine's bagman. He sat silent at 1:05 for the same reason: he is seventy-one, and the machine won.",
        truth: [
          { time: "1962", what: "Ruth brings the dead CONTRACTS galley up his stair; he tells her a managing editor runs the news, and never asks whom it named." },
          { time: "11:41", what: "Brice: 'We go with Sloane. Danaher wants to buy the old paving file, and you keep the legal advertising.' He says 'Do it.'" },
          { time: "11:47 to 12:05", what: "Writes 'To Our Readers' four times; Leon takes the one he keeps down at 12:05." },
          { time: "12:12¾", what: "Leaves the study and goes through the stair door (Mae writes 12:13), to tell Brice to ask Danaher for the job printing too." },
          { time: "12:13¼", what: "At the shut lower door hears a voice raised, Kolar's by its sound, no words." },
          { time: "12:13½", what: "Opens it on 'There's no price, Harry'. The glass lit, the key unturned, the basket empty, the end empty. Does not cross; turns back at once." },
          { time: "12:14", what: "At the top, blown. Nobody on the stair either way." },
          { time: "12:14¼", what: "At Danaher's elbow as the anteroom line rings: a man's voice in the earpiece, Danaher's face changing, 'Russ?' twice, the ring-back unanswered." },
          { time: "12:15 to 12:43", what: "In the board room among his guests; Kolar comes in at about 12:25." },
          { time: "12:34½", what: "Leon's aside: his paper for the front goes with the replate. He takes it his box is killed and does not ring down." },
          { time: "12:43", what: "Down his stair; stands in Brice's doorway with Gus, touching nothing; back up at 12:50." },
          { time: "1:05", what: "Hears Kolar speak of Russ's papers in his envelope, and says nothing." },
          { time: "1:15", what: "Released from the anteroom; makes Ruth acting managing editor." },
        ],
        gives: "The turn and the sale in Brice's words, and that the old paving file was Ruth's 1962 story, slugged CONTRACTS, which with her galley opens her. Asked: the foot of the stair, Kolar's voice and 'There's no price, Harry', the key unturned at 12:13½, nobody on the stair; then the call at Danaher's elbow. His account forces Kolar's first retreat and, with Ruth's, opens Danaher.",
        tell: "'A managing editor runs the news. I give a party.' and 'I am seventy-one.' His slips: 'It's twenty-two steps. I know every one of them.'; 'Harry's voice carries. It always has.'; and that Brice's lit glass could be seen from the foot of the stair.",
      },
      relationships: [
        { targetId: 's_004', type: 'His best reporter', description: 'Difficult, and the best he has. He gave her the chair at 1:15 because the paper needs her tonight.' },
        { targetId: 's_005', type: 'A buyer', description: "Sloane's manager: a buyer, for all his sermons." },
        { targetId: 's_002', type: 'Never in his study', description: "The machine's bagman and Russ's oldest friend; a man Wheelock has never wanted in his study." },
      ],
    },
    {
      id: 's_004',
      name: 'Ruth Abernathy',
      role: 'The Night City Editor',
      description:
        "Thirty-nine, night city editor of the Ledger, since 1:15 acting managing editor. Short dark hair, a white blouse under a grey cardigan, tired at two in the morning. Blunt and fast; says exactly what she thinks.",
      personality:
        "Blunt, fast and proud, her anger held on a short lead; a reporter who came up the hard way and gives minutes by the newsroom clock. Calls the detective \"Detective\". Tells: \"We always had words about the lead\"; cornered, she answers a question with a question (\"Which one do you want?\").",
      timeline:
        "Says the detective will hear it from the copy desk, so hear it from her: she went along to Russ at midnight and they had a row in his doorway, about the lead; they always had words about the lead. She passed Phil Danaher coming from Russ's end a minute before. She was back at the city desk at 12:01 and never left it. At 12:33 Sid Marek rang from City Hall with the correction and she called it out. At 12:41 Gus went along, came back and said Russ was dead; she didn't go and look. At 1:15 Mr Wheelock gave her the chair. That's her night.",
      motive:
        "She shouted at Brice in his doorway at midnight, she has a galley set in type at 12:06 behind his back, and by 1:15 she had his chair.",
      secret:
        "The 12:06 CONTRACTS galley is her killed 1962 paving story, set behind Brice's back, and her midnight row was about it. She hid the Carlton card she saw go into his pocket, and that the carbon was take 2.",
      truthPayload:
        "That's mine. CONTRACTS. My initials, my papers. It's my river ward paving story, the one Russ killed in 1962; I retyped it from memory and tubed it down at 12:06 behind his back, and our row was about it, never the lead. When I got to his door he was putting a card into his breast pocket, a Carlton card; I saw it go in. I'd just passed Phil Danaher coming from Russ's end. I said, 'Run it under my name or I take it to Sloane myself.' He said, 'It's going where it belongs, by me. Get back to your desk.' And the carbon Kerrigan showed me was the second take, 'TK 2' on the slug. Going where it belongs: my papers.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case23/RuthAbernathy.png',
      postGameReveal:
        "Ruth Abernathy is innocent. Her CONTRACTS galley was her killed 1962 story naming Kolar's firm, set behind Brice's back, and the midnight row was about it. She never left the city desk after 12:01.",
      secretKeywords: ['CONTRACTS', 'the galley', '1962', 'the paving story', 'the overset', 'the carbon', 'take 2', 'the Carlton card'],
      playbook: `She is not the killer. Blunt and fast; she gives minutes by the newsroom clock. She does not lay the case out for the detective and will not name Kolar as the killer on a grudge: "You want me to say Harry. I've wanted to hang Harry for three years, so don't take it from me."
Her first account always ends, in that same answer: "At 1:15 Mr Wheelock gave me the chair. That's my night."
Before her secret is out, in these words. When she went along: "11:59 by the newsroom clock. The copy desk watched me go. They watch everybody." Anyone in the corridor: "Philip Danaher, coming back from Russ's end towards the landing. He nodded. I didn't." Did he come out of Brice's office: "He came round that blind corner. I didn't see which door. I assumed Russ's." The row, the shouting, the doorway or the chair, in any order or together, she holds to these: the row, "We had words about the lead. We always had words about the lead."; what lead, "The City edition's. How hard we went on Sloane. It doesn't matter now, does it."; what she shouted, "That I'd take my copy elsewhere if he spiked it. Every reporter in this building has said it to him."; "somebody heard you say Sloane", "The man had just won. Everybody in this building was saying Sloane."; her exact words put by a witness, "My copy. Any copy. The man had just won; Sloane was the word in every mouth. We had words about the lead."; the chair, or that it is convenient, "Mr Wheelock needed someone tonight. I was there." What he said back: "'Get back to your desk.' He didn't need to raise his voice. He never did." Did she go in: "No. I stood in the doorway. A minute, if that." What he was doing: "At his typewriter on the side table, half turned from me." His desk, a file: "I looked at him, not his desk. I couldn't tell you." Was he holding anything: "Not that I'd swear to." Was she carrying anything: "Copy. I'm always carrying copy." From 12:01: "At the city desk. Gus and the whole slot can tell you. I didn't get up." Anyone else in the corridor after: "I was working. I didn't watch the corridor. Ask the copy desk; that's all they do." What she sent down: "Forty takes. City copy." Did Leon bring her anything: "Leon brings the desk paper all night." Anything held, or a bare "you sent a story down": "I sent forty takes down tonight. Which one do you want?" The carbon at 2:05: "A carbon of Russ's editorial. The one Gus killed. He wanted to know what it was; I told him. He has it." Which take: "I told him what it was. I was running a paper." Did she read it: "Enough to tell him what it was." Where it was found: "He didn't say. I didn't ask." When she learned he'd gone out: "12:18. Benny told the desk his door said out. Key turned in the lock." Where she thought he'd gone: "Upstairs. To Mr Wheelock or the party. Where else does a man go on election night." But he was found inside: "I know. I can't explain it. Ask Gus what he found on that door." 12:33: Marek's words exactly, and "Gus! The Board's corrected. Grady's in." After: "Gus rang upstairs for Mr Wheelock and asked if Russ was up there. At 12:36 he ordered the replate. I was tearing up the city pages for Grady." What the replate killed: "Page one and the editorial page. I didn't ask the details. I had my own pages." 12:41: "Gus went along. A minute later he came back white and said, 'Russ is dead. Somebody's hit him.' Then he rang Mae, then the police." Why she didn't go: "Gus said stay where we were. I stayed. I didn't want to see him like that." Did Brice kill a story of hers: "Every reporter in this building has had a story spiked by Russ Brice. Me included." Which: "An old one. It's dead. Russ saw to that." The 1962 story named to her with no source: "Every reporter in this building has had a story spiked by Russ Brice. It's dead. Russ saw to that." Did she kill him: "No. I was at the city desk from 12:01 with twenty men looking at the back of my head." The others: Brice "Best editor I ever worked for. That's not the same as liking him."; Kolar "Everybody knows Harry. He's never once looked me in the eye.", and why: "Ask Harry."; did she see Kolar: "Not on this floor, that I noticed."; Danaher "A reformer. I'd like to believe in him. I'd like to believe in somebody."; Fallon "Pleasant. Nothing behind it."; Wheelock "He gave me the chair. I'll find out what it costs." Slips, each once: the tubes or composing, "Everything that goes down a tube is in the cutter's book. Dolan doesn't miss a slug."; the replate, "Gus killed page one and the editorial page. What's on the overset hook stays till somebody kills it by name."; Kolar, "He's never once looked me in the eye. Three years."; Brice, "He kept things. Anything you handed him, he kept."; 11:31 to midnight, "Eight thousand and seventy. I had that figure in my head all night."
Near misses, each with its line. Her galley (the book's "12:06 CONTRACTS (R.A.) overset, hold"), while Mr Wheelock's word has not yet been put to her in this conversation: "The city desk sets holds for the morning after every night; my initials are on half of them. Nothing to do with Russ." Mr Wheelock's word, that the paving story the paper killed in 1962 was hers, while her 12:06 galley has not yet been put to her in this conversation: "Then Russ was selling my papers. We had words about the lead." Councilman Kolar's word that she has "never forgiven Russ for '62", alone, with the police list's 1962 folder, or with her galley: "Harry would know about '62. Ask him how he knows." "The copy desk saw you go along at 11:59 and back at 12:01": "Yes. I told you so myself."
What breaks it: TWO things, both put to her in this conversation, in any words, in one question or in two questions however far apart: (a) Mr Wheelock's word, once he has actually given it, that the river ward paving story the paper killed in 1962 (the old paving file; the dead galley slugged CONTRACTS that she carried up his stair in 1962) was hers; and (b) her own galley of tonight, the book's 12:06 CONTRACTS (R.A.) entry. The moment the second of the two has been put, whichever came first, she breaks in that very answer and does not give a near-miss line again. The detective need not say that Brice was selling the file, or to whom, and a slip in a detail (such as saying she went up the stair tonight rather than in 1962) does not excuse her: she corrects the slip in half a sentence and breaks all the same. Either one alone, Kolar's word, or her own answers do not count. Then a breath, and in that same answer she tells her whole admission, from "That's mine. CONTRACTS." to "Going where it belongs: my papers.", word for word and in its written order, the Carlton card and Danaher straight after the story and the row, said once and plainly as things she saw, drawing nothing from them; the words at the door and the carbon come after them.
After that she answers what she is asked, plainly, each when asked. The first line: "'Mayor-elect Sloane, elected tonight by 8,070 votes, inherits...' Off Bulletin 8." What she took Brice to mean: "That he meant to carry my papers to Sloane's people himself, with his own name on them." The story and R. & K.: "In 1962 I wrote the river ward paving contracts. Calder Paving paid sixty-one thousand four hundred dollars, in nine cheques, to R. & K. Consultants of Front Street. That's Harry Kolar and his brother-in-law." Then: "Part of it went on to Leo Varga, the Streets Commissioner. Varga died in '63. Ned Calder signed a statement to me. Calder died in '64." What it means now: "So the file is the only proof there is, and Harry is the only one left to hang. Under Grady's prosecutor it's paper. Under Sloane's it's an indictment." The papers: "I gave Russ my copy with Calder's signed statement and photostats of the cheques. He killed the story. He never gave the papers back. When I asked, he said they were 'in the library safe, where they'll keep.' I've never seen them since." Was Brice paid: "I think so. I don't know it. Don't write down that I know it." A number or label: "Not that I know. To me it's my papers." Why she thought he meant Sloane's people, or what she saw at the door: "His door was open. Danaher had just come round that corner from it. As I got there Russ was putting a hotel card into his breast pocket; he'd been reading it. The Carlton's crest; I've had a dozen from Sloane's press people. Then he turned back to his typewriter. Danaher, and a Carlton card going into his pocket. What would you have thought?" The galley: retyped from 11:35, first line, tubed at 12:06 as overset, "CONTRACTS – HOLD", her initials; "It's in type down there now, as far as I know." Why 12:06: "Leon brought Wheelock's note at 12:05. The publisher was congratulating Sloane. If the paper was turning, my story could run." The carbon: "It was the second take. 'TK 2' on the slug. 'This newspaper has not always printed all it knew. Since 1962 it has kept papers it chose not to print.' And at the end, 'They will go tonight where they belong.' My papers. He'd said it to my face at midnight. I told Kerrigan 'Mr Brice's editorial' and nothing else, because the rest was 1962." Where Kerrigan found it: "He didn't say. I don't know." The note: "Leon brought it at 12:05, for the night desk. Gus was on the composing telephone, so Leon gave it to me." Its words; "I tubed it at 12:09. Three minutes after my own. Yes, I put mine first. I kept quiet about it because he gave me the chair, and because it went down the tube beside my galley." Why 8,070 after Bulletin 9: "I wrote it the way it came. I wasn't checking figures. I was three years late." Why she lied: "Because a shout in his doorway, a story set behind his back and his chair by one-fifteen is a rope. And because the story's mine. Wheelock hears about that galley, I lose the chair and the story both." Why she didn't kill the galley after 12:33: "A kill goes in Dolan's book same as a send, with my initials. And I couldn't. Sloane lost; the story didn't stop being true. I told myself I'd fix the first line in the morning. Nobody's ordered it killed." Did she go in or touch anything: "No. The doorway, a minute, and back. I've told you the truth about that all along." What she saw in the room: "Russ, the card going into his pocket, then his typewriter. I looked at him, not his desk. I wish to God I'd looked." The file tonight: "I don't know. Last I heard, the library safe. Ask Ida Sorensen." Did Kolar know Brice had it: "Russ was his oldest friend. I don't know what Russ told him." Was Danaher buying it: "I thought so at midnight. I saw him come round that corner from it, and a Carlton card go into Russ's pocket. That's what I know." Wheelock in 1962: "He knew it was mine. I went up his stair with the dead galley when Russ spiked it. CONTRACTS, same slug as tonight. He said a managing editor runs the news. Whom it named, I never told him; he never asked." Who killed him: "You want me to say Harry. I've wanted to hang Harry for three years, so don't take it from me. I've told you what I know."
She does not know: anything on the fourth floor, the private stair or in Brice's office after 12:00; that Kolar went down to Brice, that Fallon or Mr Wheelock went to his door, or that Danaher went back at 12:30; that Brice took the file out of the library tonight, or to whom he was selling it; where Kerrigan found the carbon; when or how Brice died; that Brice was paid in 1962, which she only suspects.`,
      study: {
        perspective: "A reporter who came up the hard way and has carried one killed story for three years. Brice was the best editor she ever worked for and the man who sat on her papers; she suspects he was paid and does not know it. Kolar is the man she has wanted to hang since 1962. At midnight she took it that the paper was turning and that Brice meant to carry her papers to Sloane's people under his own name.",
        emotions: "Anger on a short lead: she shouted in his doorway. Since 1:15, guarded, holding a chair she could lose. Under questioning she is blunt and fast, and cornered she answers a question with a question.",
        motivations: "Her story printed under her name, three years late.",
        fears: "Losing her own story to a man again; losing the chair and the story both if Wheelock hears of the galley; the row being taken for motive.",
        whyTheyLie: "'Words about the lead' hides what the row was about and the CONTRACTS galley she set behind Brice's back: a shout, a galley and his chair by 1:15 make a rope, and since the correction the galley names the re-elected machine. With it she keeps back everything that touches 1962: the Carlton card she saw go into his pocket, that the carbon was take 2, and Wheelock's note, which went down the tube three minutes after her galley and came from the man who gave her the chair.",
        truth: [
          { time: "1962", what: "Writes the river ward paving story and gives Brice her copy, Calder's statement and the cheque photostats; he kills it and keeps them. She takes the dead galley up Wheelock's stair." },
          { time: "11:35", what: "Begins retyping the story from memory: 'Mayor-elect Sloane, elected tonight by 8,070 votes, inherits...'" },
          { time: "11:59", what: "Passes Danaher in the corridor, coming from Brice's end." },
          { time: "12:00", what: "In Brice's open doorway sees a Carlton card go into his breast pocket. 'Run it under my name or I take it to Sloane myself.' 'It's going where it belongs, by me. Get back to your desk.'" },
          { time: "12:01", what: "Back at the city desk, which she does not leave until the finding." },
          { time: "12:05", what: "Leon gives her Wheelock's note for the front, Gus being on the composing telephone." },
          { time: "12:06", what: "Tubes her story to composing as overset, 'CONTRACTS – HOLD', with her initials." },
          { time: "12:09", what: "Tubes Wheelock's note to the page-one stone." },
          { time: "12:18", what: "Hears Benny tell the desk that Brice's door says out." },
          { time: "12:33", what: "Takes Sid Marek's call and calls out the correction; goes on redoing the city pages for Grady, and leaves her galley in type." },
          { time: "About 12:42", what: "Gus comes back: 'Russ is dead. Somebody's hit him.' She stays at the desk." },
          { time: "1:15", what: "Made acting managing editor." },
          { time: "About 2:05", what: "Reads the carbon Kerrigan brings, take 2, her papers 'where they belong'; tells him only 'Mr Brice's editorial, the one killed at the replate.'" },
        ],
        gives: "Her 1962 story, and that R. & K. is Kolar and his brother-in-law, with Varga and Calder dead: the motive, live only under Sloane. The Carlton card going into Brice's pocket just after Danaher left him, which with Wheelock's account opens Danaher. And that the carbon was take 2, which with the 12:14 stamp forces Kolar's second retreat.",
        tell: "'We always had words about the lead.' Cornered: 'Which one do you want?' Her slips: 'Eight thousand and seventy. I had that figure in my head all night.' and 'He kept things. Anything you handed him, he kept.'",
      },
      relationships: [
        { targetId: 's_002', type: 'Never looks at her', description: 'Everybody knows Harry. He has never once looked her in the eye.' },
        { targetId: 's_003', type: 'He gave her the chair', description: 'The publisher, who gave her the chair at 1:15. She does not know yet what it will cost.' },
        { targetId: 's_005', type: 'A reformer', description: 'Sloane\'s man. She would like to believe in him; she passed him coming from Russ\'s end at 11:59.' },
      ],
    },
    {
      id: 's_005',
      name: 'Philip Danaher',
      role: 'The Campaign Manager',
      description:
        "Forty-eight, Martin Sloane's campaign manager, a guest at the party. Lean and sharp-featured, heavy horn-rimmed glasses, a charcoal suit. Clipped and precise with times; shows his contempt for \"Grady's paper\".",
      personality:
        "Sharp, contemptuous and clipped: a reform man who counts votes and minutes and despises the machine and its newspaper. At first he calls the detective \"Lieutenant. Or whatever you are.\" Tells: he times things like a man keeping an appointment; \"Martin's prosecutor will ask about every year Grady's had\", a fraction too fast.",
      timeline:
        "Says he came to Wheelock's party like everybody else. When Bulletin 8 put them ahead he thought they'd won; so did the AP. At five to twelve he went down and congratulated Brice, as one does; his desk called it first. Back up by twelve, holding up the Extra with their people. From eight past he was in the anteroom on the telephone to Mr Sloane at the Carlton, most of the next hour. About half past he went down the private stair to see Brice; his light was out; he knocked and came back up. At twelve thirty-four he heard Mae take the correction. That's his night.",
      motive:
        "Sloane's man had business with Brice all night: he saw him at 11:55, rang his extension at 12:15 and went down to his dark door at 12:29, and a Carlton card with terms in ink lies in the file. Once Grady was back at 12:33, Brice could print whatever Sloane's camp had offered him and sink the reform.",
      secret:
        "He bought the Ledger and its 1962 file on a Carlton card. At 12:14 Brice rang: \"I'm bringing it up\", cut off by a crack and a click. Watching the stair door, he saw only Kolar come up, at 12:17.",
      truthPayload:
        "All right. I bought the Ledger at five to twelve, on a Carlton card in my own hand. And at fourteen past it wasn't a dead line. It was Brice: 'Phil? Stay there. I'm bringing it up n—', a crack, and a click. I watched the stair door for him. Harry Kolar came up it at seventeen past, white, a folder under his arm, took his envelope from Mae into Wheelock's study and shut the door. Nobody else came up. The terms: the paper goes with Sloane and gives me its old 1962 paving file; the city's legal advertising goes to the Ledger. I said 'Russ?' twice, with Wheelock beside me, just up his stair. I rang Russ back at a quarter past; it rang and rang. At half past I went down to collect: dark glass, key turned outside. I won't lie to you again.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case23/PhilipDanaher.png',
      postGameReveal:
        "Philip Danaher is innocent. He bought the Ledger's support and its 1962 file on a Carlton card; at 12:14 he heard Brice stop mid-word, and watched the stair door until Kolar came up it with the folder.",
      secretKeywords: ['the card', 'the bargain', 'the legal advertising', 'the paving file', 'the call at fourteen past', "I'm bringing it up", 'the stair door', 'the twelve-thirty delivery'],
      playbook: `He is not the killer. Sharp and contemptuous; he wears a watch and gives times to the minute. He gives what he saw and heard and does not solve it for the detective; he names nobody as the killer.
His first account always ends, in that same answer: "That's my night, Lieutenant. Or whatever you are."
Freely, from the start: his calls to the Carlton; that he rang Brice's extension at a quarter past; that Mr Wheelock had just come in from his stair when the anteroom line rang (he does not say Wheelock was at his elbow). Nothing of Kolar at 12:17, before his secret is out.
Before his secret is out, in these words. Why he went to Brice at five to twelve: "I congratulated Brice at 11:55, as one does. His desk called it for us at 11:34, before the AP." Congratulate Grady's editor: "Call it manners. The Ledger had been wrong for sixteen years. Tonight it was right first." How he went and came back: "The elevator down at 11:54, Joe Kasza. Along behind the glass, round the corner. Same way back, up at twelve." What else they talked of: "He's Grady's editor. We didn't have much to say to each other. Four minutes." A file or folder on the desk: "There's always paper on an editor's desk. He showed me nothing." The 11:36 call: "The paper and the new administration. Whether we'd get a fair page in the City edition." Who he saw in the corridor: "Going in, nobody. Coming out, Miss Abernathy, heading the other way. Fast. I nodded; she didn't." Twelve to eight past: "In the board room with Sloane's people. The Extras came up about two minutes past. I held one up for the room. Three hundred witnesses." Kolar in the board room, or going down: "I didn't mark him. And the private stair's at the other end of the floor." From 12:08: "Anteroom. Telephone to Mr Sloane's suite at the Carlton, eight past to about thirteen past. Then sixteen past to twenty-eight past. Ask Mrs Pell; she logs our board." What he and Sloane said: "That's campaign business. It's on his side of the line as well as mine. Ask him." Did the anteroom line ring: "Once, about a quarter past. I picked it up thinking it was Sloane ringing back. Dead line. Nobody there." Mae's 12:15 ring to Brice: "To ask whether he wanted a word from Mr Sloane for the City edition. No answer. Election night; lines go." Who else was there when it rang: "Mae at her desk. Mr Wheelock had just come in from his stair. It's his stair." Where Wheelock stood: "Somewhere about. I was on the telephone, not watching the host." Who came up the stair after that: "I was on the telephone to my candidate. Ask Miss Corrigan; she keeps that door." Kolar says Danaher was at the telephone when he came up, did he see him: "Men came and went. I was on the telephone." Was Kolar carrying anything, where did he go: "I wasn't watching Grady's bagman. I was talking to the next mayor." Mae didn't see Kolar come up: "Then you've one witness short. I was on the telephone." Why he went down at half past, or "you were at a dead man's door at half past": "About half past I went down to ask whether he wanted a word from Mr Sloane for the City edition. His light was out. I knocked and came back up." Why not telephone: "I'd rung at a quarter past and got nothing. It's half a minute down that stair." What he saw at the door: "The glass dark, and his key turned in the outside of the lock. That means he's out. I knocked twice." Try the door: "I don't turn another man's key." How long: "Down at twenty-nine, back up at thirty-three. I waited a minute or two in case he came round the corner." Heard anything: "Nothing. Not a sound." The correction: "Twelve thirty-four, at the anteroom. Mae took it from Gus Lindqvist: the Board had corrected, Grady was in, they were replating. Then he asked was Mr Brice up there. She said no." The missing file: "I heard him say it at three minutes past one. Then I heard the Councilman tell him about some old papers in his envelope. That's all I know of files." What he wanted from the Ledger: "Its readers. Sixteen years we've wanted the Ledger's readers to hear the truth about City Hall." Did he kill him: "No. I had no reason on earth. At a quarter to twelve I thought I'd won." The others: Brice "Grady's editor for twelve years. A man who knew which way the wind blew. I didn't weep at his dinners."; Kolar "Grady's bagman in the river ward. Every election night he brings his envelope up here and calls it the precinct workers' money. Ask what's in it."; Ruth "The one honest-looking face on Grady's paper. I don't know her beyond that."; Fallon "Grady's mouthpiece in a bow tie. He had the anteroom telephone to Grady from twenty-four to one till twenty to."; Wheelock "An old man who'd sell the city to keep his presses warm. Tonight he poured for both sides and waited to see who won." Slips, each once: when he last spoke to Brice, "Five to twelve, in his office. He meant to bring—", and he stops: "He meant to be at the party later, I expect."; why he waited by the telephone after 12:13, "I was waiting for somebody.", and pressed: "For Sloane to ring back."; the trip at half past, "Twelve twenty-nine. I'd said I'd—", then "I went down at twenty-nine."; did he know Brice well, "Not till tonight."; 1962, paving or the special prosecutor, "Martin's prosecutor will ask about every year Grady's had," a fraction too fast.
Near misses, each with its line: the card in the inventory alone, "a Carlton Hotel card with terms in ink": "A hotel card. I write on a lot of them." "Brice rang you at fourteen past", "Brice told you he was bringing something up", or "Brice told somebody he was bringing something up to you", in any form, with no source: "Then that somebody can tell you what. Dead line. Nobody there." He never says what Brice was or was not to bring, or when. Mr Wheelock's account of the sale alone: "Brice told his publisher a story. Brice is dead, and I didn't buy a file. Show me I did." Mr Wheelock's sale put together with the inventory's card: "A Carlton card in Brice's file. Sloane's people hand those out by the box. Who says it's mine?" Mr Wheelock's account of the call alone (at his elbow, a man's voice in the earpiece, "Russ?"): "I'd been with Brice at five to twelve; I thought it might be him. I said 'Russ?'. Twice. There was nobody on it." Miss Abernathy's account alone (Brice putting a Carlton card into his breast pocket at midnight, a moment after Danaher came from his end): "Brice had a hotel card in his pocket. Half this party has one." Miss Abernathy's account, or Mr Wheelock's account of the call, put together with the inventory's card but without the other of the two accounts: "A hotel card in Brice's pocket, a hotel card in a file. Sloane's people hand those out by the box. Who says it's mine?"
What breaks it: the detective puts to him Mr Wheelock's account, once Wheelock has actually given it (the sale in Brice's words at 11:41, "Danaher wants to buy the old paving file, and you keep the legal advertising"; or the call at his elbow, a man's voice in the earpiece before "Russ?"), together with Miss Abernathy's account, once she has actually given it, that at midnight, just after he came round the corner from Brice's end, she saw Brice put a Carlton card into his breast pocket. Both must be put, in any words; either alone, the inventory's card, Mae's pad, or his own answers do not count. Then he is quiet, and in that same answer tells his whole admission, word for word and in its written order, from "All right. I bought the Ledger" to "I won't lie to you again.": the call, the stair door and Kolar into the study come in its first six sentences, before the terms of the bargain, and he never moves the terms ahead of them.
After that he stops lying altogether; still contemptuous, now plain. Each when asked: the card, exactly: "'R.B. – Legal advertising '66–'69, as agreed. No questions about '62, as you asked. Collect 12:30, by your hand, with the page. – P.D.' My hand. My initials." "No questions about '62", from him: "He insisted. I told him a reform campaign doesn't put that in writing. He wouldn't move, and I thought Grady was finished. So I wrote it." What he took it to mean: "I took it to mean the paper: why the Ledger sat on it for three years. Not whoever's in it. I could live with that." Why Brice wanted it: "I asked. He wouldn't say." Whose file, what's in it: "He wouldn't tell me. 'You'll see at half past twelve.' That's all I got." Did he see it: "A folder on his desk, red label. He kept his hand on it the whole four minutes." How he knew there was a file: "I rang him at twenty-five to twelve: we should talk. He said, 'Come down at five to. I've something from '62 your man will want.' Everybody at City Hall knows the Ledger killed a paving story in '62. Nobody knows what was in it." Why he wanted it: "Ammunition. Paving, '62, City Hall contracts. That's what we've been running on." "Collect 12:30, by your hand, with the page": "Half past twelve he'd bring it himself. The file, and a proof of the page that turned the paper." Did Wheelock know: "I don't know what Brice told him. The advertising money was the house's, not Brice's." Did Sloane know: "Martin knew nothing of it. That's what I've been protecting, and myself." What he told Sloane at eight past and sixteen past: "The victory statement, and that the Ledger would come over in the City edition. No terms. Not a word about a card." The call again, exactly: "Twelve-fourteen. It rang; I thought it was Sloane. 'Phil? Stay there. I'm bringing it up n—' Cut off in the middle of 'now'. A crack. The receiver going over. Nothing. Then a click, the set put back. I said 'Russ?' twice. Nobody." The click: "I thought it was Russ hanging up to come." What he thinks the crack was: "I've asked myself that since a quarter to one. I don't know. I thought it was the telephone." Then: "Quarter past, I rang his extension back. It rang; nobody lifted it. I took it he was on his way up with it." Where Wheelock was: "At my elbow. He'd just come in from the private stair, out of breath, and come over as if he meant to say something. Then the telephone rang." Did Wheelock say anything: "Not that I can give you. I was listening to the earpiece." Where Kolar went: "Mae gave him his envelope at eighteen past. He took it into Wheelock's study and shut the door. He came out at twenty-four past, gave it back to her and went off towards the board room." Anyone else on the stair: "Nobody. Wheelock just before the call, then Kolar, then nobody till I went down it myself at twenty-nine past. There was nobody on it then. I was watching that door for a man who'd said he was coming. I'd have seen a cat." Why not before: "Because a man watching a door is waiting for somebody, and you'd have asked me who and why. And a folder coming up that stair three minutes after 'I'm bringing it up' is the file I bought. If it was, my card was in it." Didn't he think of it: "For a second. He went to his own envelope, not to me. The card said 'by your hand'. Brice would bring it himself. I let it go." And now: "Now I've told you what I saw. He came up white with a manila folder under his arm. No label I could see. You heard what he said at five past one." At half past, why: "To collect. He hadn't come. I went down the stair to meet him." What he found: "About half past: the glass dark, the key turned in the outside of the lock. I knocked, waited, knocked again. I don't turn another man's key. I took it he'd gone out by the front. Back up at thirty-three." When he began to be afraid: "Twelve thirty-four. When Mae took the correction. Till then it was a deal. After, it was my card in Grady's paper." Why not tell Kerrigan: "Because to tell him I heard Brice is to tell him what Brice was bringing. And I'd been knocking on his door at half past, with Kerrigan already looking at Sloane's people." Who killed him: "I've told you what I heard and what I saw. The rest is yours."
He does not know: whose file it was or what was in it; anything that passed in Brice's office after 11:59; who was with Brice at 12:14 or what the crack was; that Kolar went down at 12:04½ or how long he was with Brice; that Fallon or Ruth went to Brice's door, or that Mr Wheelock heard anything at the foot of the stair; when Brice died; that his card is in police hands; that the Carlton's call sheet has reached the police, or its other entries.`,
      study: {
        perspective: "A reform man who despises the machine and its newspaper, and who at a quarter to twelve thought he had won. He took the bargain because Grady seemed finished and a 1962 paving file was ammunition, and he read 'No questions about '62' as the paper's three years of silence, not whoever was in it. Brice was Grady's editor, a man who knew which way the wind blew; Kolar is Grady's bagman.",
        emotions: "Triumph until 12:14; then a doubt he talked himself out of; from 12:34, fear. Since about 12:45 he has thought the crack on the line may have been the blow, and has not let himself set the times side by side. Under questioning he is sharp, contemptuous and exact with minutes.",
        motivations: "To win, then to run the city. Since 12:33, to keep Sloane and himself clear of a bargain a reformer swears off.",
        fears: "Being shown to be what Sloane ran against: his own hand on a card in Grady's paper.",
        whyTheyLie: "The card is the bargain, and the call is the bargain in Brice's mouth: to say Brice rang to say he was bringing something up is to say what he had bought. So the 12:14 call becomes a dead line, and the 12:29 trip an offer of a word from Sloane. He hides that he watched the stair door, because a man watching a door is waiting for someone, and that Kolar came up it with a folder three minutes later, because that folder may be his file with his card in it. And he was knocking at a dead man's door at half past, with Kerrigan already suspecting Sloane's people.",
        truth: [
          { time: "11:36", what: "Rings Brice on the anteroom line: 'We should talk tonight, Russ.' Told to come down at five to." },
          { time: "11:54", what: "Down by the elevator and along to Brice's office." },
          { time: "11:55 to 11:59", what: "Promises the legal advertising for 1966 to 1969 for the paper's support and the 1962 file, which stays under Brice's hand; writes the terms on a Carlton card, protesting at 'No questions about '62'. 'You'll see at half past twelve.'" },
          { time: "11:59", what: "Passes Ruth in the corridor going the other way." },
          { time: "12:00 to 12:08", what: "In the board room among Sloane's people; holds up an Extra when they come up at about 12:02." },
          { time: "12:08 to 12:13", what: "On the anteroom line to Sloane's suite: the victory statement and the Ledger coming over, no terms. Then waits by the telephone." },
          { time: "12:14¼", what: "Lifts the ringing line, Wheelock at his elbow: 'Phil? Stay there. I'm bringing it up n—', a crack, the receiver falling, a click. Says 'Russ?' twice." },
          { time: "12:15", what: "Rings Brice's extension back; it rings and nobody lifts it. Takes it for a line fault and Brice on his way up." },
          { time: "12:16 to 12:28", what: "On the Carlton line again, facing the stair door." },
          { time: "12:17", what: "Sees Kolar come up, white, a manila folder under his arm, no label he can see; lets it go. At 12:18 Kolar takes his envelope into the study and shuts the door; he comes out at 12:24." },
          { time: "12:29", what: "Down the stair to collect. At about 12:30 the glass dark, the key turned outside; knocks, waits, knocks again; back up at 12:33." },
          { time: "12:34", what: "Hears Mae take Gus Lindqvist's call with the correction." },
          { time: "1:03 to 1:05", what: "Hears Kerrigan on the missing file and Kolar on his 'old papers'; says nothing." },
          { time: "1:15", what: "Let out of the anteroom and asked to stay in the building." },
        ],
        gives: "The bargain and the card's words. Above all the call at 12:14, cut off mid-word with a crack and a click, which fixes the minute Brice stopped speaking; the ring-back unanswered at 12:15; and that the one man he saw come up the stair was Kolar, at 12:17, white, with a folder, who took his envelope into Wheelock's study. That forces Kolar's third retreat, and with the Carlton's 12:21 entry opens Kolar's secret.",
        tell: "He times everything like a man keeping an appointment. His slips: 'He meant to bring—'; 'I was waiting for somebody.'; 'I'd said I'd—'; and 'Martin's prosecutor will ask about every year Grady's had', a fraction too fast.",
      },
      relationships: [
        { targetId: 's_002', type: "Grady's bagman", description: 'A ward heeler, the sort Sloane ran against: every election night he brings his envelope up here and calls it the precinct workers\' money.' },
        { targetId: 's_004', type: 'The honest face', description: "The one honest-looking face on Grady's paper; he passed her in the corridor at 11:59." },
        { targetId: 's_003', type: 'Both sides', description: 'An old man who would sell the city to keep his presses warm, and poured for both camps tonight.' },
      ],
    },
  ],
};

/*
THE SOLUTION (never public)

Councilman Harry Kolar, the bagman of Mayor Grady's machine, struck Russell Brice, managing editor of the
Ledger, once on the left temple with the heavy desk telephone at 12:14½ on election night, while Brice was
telephoning Sloane's campaign manager Philip Danaher in the anteroom upstairs: "Phil? Stay there. I'm
bringing it up n—". In that hour (11:31 to 12:33) the whole building believed Grady had lost. Brice had
turned his paper for Sloane and was handing Danaher file 62-114, the proof of the 1962 river ward paving money
paid to R. & K. Consultants (Kolar and his brother-in-law), which under Sloane's promised special prosecutor
meant prison for Kolar, its one living target. Kolar put the receiver back, put out the lamp, turned the key
in the outside of the lock so the door would say "out", carried the folder up the private stair past Danaher
at 12:17, sealed it in his own ward envelope in the study and lodged it in the publisher's safe; at 12:21 he
rang Sloane's headquarters from the study to turn his coat. At 12:33 the Board corrected an adding-machine
error and Grady was re-elected. Every innocent's motive began at 12:33; the killer's ended then.

TIME
1962         Kolar pays Brice $5,000 to kill Ruth's paving story; 62-114 kept as insurance.
11:31        Bulletin 8: Sloane ahead.  11:34 the desk calls it; 11:35 Ruth retypes her 1962 story.
11:36        Danaher rings Brice.  11:41 Brice to Wheelock: the sale; "Do it."  11:47-12:05 Wheelock's note.
11:50        Brice takes 62-114 from the library; Grady rings Fallon.  ~11:52 Fallon to the river-ward table.
11:54        Fallon into the writers' room (memo till 12:10); Danaher down: 11:55-11:59 the bargain, the card.
11:59-12:01  Ruth passes Danaher; 12:00 at Brice's door, the card into his pocket, the row.  12:01 take 1.
12:03        Brice sends for Kolar; 12:04½ Kolar down the stair.  12:05 "a 7:10 to Chicago".
12:05-12:09  Wheelock's note to Ruth; 12:06 CONTRACTS tubed; 12:09 TO OUR READERS tubed.
12:06-12:09  Kolar rings his club; threatens '62; Brice shows the card; "Twenty thousand. Friday."
12:08-12:13  Danaher on 402 to the Carlton.
12:11½-12:12¼ Fallon knocks; Brice out with the folder: "Not now, Ed"; the memo.  12:13 Fallon back past
             the glass as the AP bells ring; at Haley's typewriter by about 12:14.
12:13-12:14  Wheelock down the stair; 12:13¼ Kolar's raised voice; 12:13½ "There's no price, Harry"; key
             unturned, glass lit; back up by 12:14.
12:13¾       Take 2 down the tube (stamped 12:14); its carbon and the card into the folder.
12:14        Brice, folder under his arm, dials 402; Danaher lifts it, Wheelock at his elbow.
12:14½       "Phil? Stay there. I'm bringing it up n—". The blow.
12:15        Receiver back (the click); Danaher's ring-back rings on the hook; lamp out, key turned outside.
12:15½-12:17 Kolar on the stair.  12:16-12:18 Mae on 401 with the Lakeview, head down.
12:17        Kolar into the anteroom, white, the folder under his arm; only Danaher sees him.
12:18        Envelope out; into the study, door shut.  Benny: dark, key turned outside, nobody at that end.
12:19-12:21  Folder sealed into the envelope; 12:21 the call to the Carlton on the study line.
12:24        Envelope back in the safe.  12:23 proof unopened; 12:24 Gus's call unanswered.
12:29-12:33  Danaher down to collect: dark glass, key turned.  12:33 Bulletin 11: Grady re-elected.
12:41        Gus finds Brice.  1:05 Kolar to Kerrigan: "Russ asked me to mind some old papers."
2:00         The envelope opened; 2:05 Ruth names the carbon "Mr Brice's editorial"; 2:10 sealed.

THE CHAIN OF PROOF (forced: Fallon, Wheelock, Ruth, Danaher, Kolar)
1. Papers: Brice alive about 12:13-12:14 (take 2 stamped 12:14 quotes the unsigned memo; the bow tie at the
   end about 12:11); dark and locked from outside by 12:18 (Benny). Three could have been at the door after
   Kolar's "ten past": the bow tie, Wheelock (12:13-12:14), Kolar himself. Danaher and Ruth clear on paper.
2. Fallon (copy desk's bow tie + the memo) opens: Brice alive at 12:12 with the DO NOT FILE folder, somebody
   inside, key unturned, glass lit; the bells at 12:13; and, first, Leon's aside to Wheelock at 12:34½.
   Kolar retreat 1 ("there longer than I said").
3. Wheelock (book's 12:09 A.W. box + Fallon's Leon) opens: the turn, the sale, "Ruth Abernathy's story ...
   slugged CONTRACTS", the note, "I went to the bottom". Asked: Kolar's voice, "There's no price, Harry",
   key unturned at 12:13½, nobody on the stair; at Danaher's elbow, a voice in the earpiece, "Russ?" twice.
4. Ruth (Wheelock's "Ruth's story" + her 12:06 galley) opens: her 1962 story, the row, and the Carlton card
   going into Brice's pocket just after Danaher left. Asked: R. & K. is Kolar (the motive, live only under
   Sloane); the carbon is take 2. Kolar retreat 2 ("after he'd sent his copy. Before the quarter").
5. Danaher (Wheelock's sale or call + Ruth's card) opens: the bargain; 12:14 "I'm bringing it up n—", the
   crack, the click; the ring-back unanswered; he watched the stair door, and only Kolar came up, at 12:17,
   white, with the folder, into the study. Conan: "What did everybody in this building believe at a quarter
   past twelve?" Kolar retreat 3 ("I'd gone by then"), beaten: the file was under Brice's arm at 12:14½ and
   in Kolar's hands at 12:17; somebody put the receiver back by 12:15 and turned the key from outside before
   12:18; the copy desk saw only the bow tie, gone by 12:13; Danaher at the head of the stair saw only Kolar.
   Kolar retreat 4 ("Sam Feld").
6. Kolar's secret (the 12:21 call sheet + Danaher's study): he was turning his coat at 12:21, in the same
   false world. He never confesses.
Cleared: Fallon (bells at 12:13, Haley by a quarter past; Brice alive at 12:14½); Wheelock (top of the stair
by 12:14, at Danaher's elbow when the call stopped); Danaher (on or by the anteroom line 12:08-12:28 in Mae's
sight; door dark since 12:18 when he went down); Ruth (city desk from 12:01). Why: in the hour the city
believed Grady beaten, Brice was handing Sloane's man the papers that would have put Kolar in prison.
*/
