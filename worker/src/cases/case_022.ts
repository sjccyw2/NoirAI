import { Scenario } from '../types';

export const CASE_022: Scenario = {
  id: 'case_022',
  title: 'Dressed for the Morning',
  era: 'Hotel Almirante, Vedado, Havana, the night of 31 December 1958 into Thursday 1 January 1959',
  difficulty: 'Medium',
  introText: `You are Licenciado Tomás Ibarra, 29, an underground lawyer. At dawn on 1 January 1959, the government fallen in the night, you were sent with an armband and four militiamen to hold the Hotel Almirante, in Vedado, Havana; you arrived at 6:40. Nobody leaves without your pass.

At 7:20 militiamen searching the laundry for hidden regime men opened the hampers. In one was the casino manager, Walter Kimbrough, an American, dead; in another, the count-room money, $60,400, with a rebel armband wound round the bag. The barman says the band is the croupier Rafael Soto's, taken from him by the manager at 1:20. The cage supervisor, Teodoro Pazos (the cage is the cashier's window), said at 2:45 that the manager had packed the money and gone.

The militia sergeant wants the croupier and the cage man shot. You must know, before the city wakes, whether the Movement, Castro's rebels, killed an American on its first morning. The five: Don Fermín Echarte, president of Casino Almirante S.A.; Pazos; Soto; Lorna Vail, singer; Harvey Lusk, sugar broker of Tampa. The scene is the count room, with the laundry's finds and the statements on your table inside the door. You begin at 8:30.`,
  commonKnowledge:
    "On New Year's night 1958 the government fell; the news reached the Hotel Almirante at 2:15, by telephone to the bell captain, and there was a run on the casino cage. At 2:45, at the shutter, the cage supervisor Teodoro Pazos told the house detective in front of the floor that Mr. Kimbrough had packed the money into two satchels and gone. In the morning all five were told only that Mr. Kimbrough had been found dead in the laundry, and the count-room money with him.",
  summary:
    'Havana, New Year 1959: the night the government falls, the American manager is found dead in a laundry hamper, the money in another, a rebel armband round its bag.',
  tags: ['#Havana1959', '#CasinoNight', '#TwoHands'],
  crimeScene: {
    victimName: 'Walter Kimbrough',
    causeOfDeath: 'One blow to the back of the head with a heavy edged object',
    location: 'Found in a laundry hamper in the basement of the Hotel Almirante, Vedado, Havana',
    timeOfDeath: 'Not fixed. Dead some five to seven hours when the doctor examined him at 7:45 AM.',
    clues: [
      `Dr. Leiva's note.\nDr. Ramiro Leiva, a surgeon among the stranded guests, examined the body at 7:45.\nOne blow to the back of the head with a heavy edged object, struck from behind while seated; such a blow ordinarily drops a man senseless at once. Dead some five to seven hours. Rigor well established; the right hand fixed half open, the fingers not clenched. White paint, like enamel, smeared over the right palm and the inner surfaces of the fingers, with red and black threads in it. On the backs of the four fingers of the right hand, over the middle joints, four small smudged white marks, one to a finger, two still showing the ridges of finger-ends. The left hand clean. The body was moved after death.`,
      `What was on him.\nBlack dinner jacket: the left side pocket's lining smeared white.\nLeft trouser pocket: a handkerchief, folded, one inner corner white.\nKeys on his chain. Wallet, $300, untouched.\nBreast pocket: the cable, which reads: "BOARD AGREES. RESERVE ENTIRE WITH HAAS. LANDS RANCHO BOYEROS 0400. LOCAL OBLIGATIONS STAY LOCAL. NOTHING TO HAVANA."`,
      `The count room.\nThe tally sheet stops halfway down box 7; the pencil on the floor; the table top, the sheet, the pencil and every strap paper clean of paint. The table bare of money. The stool upright by the table. A wiped patch by it, the grout still pink. The coin scale lacks its two-kilo weight. The vault shut (Haas locked the bagged reserve back in at 5:10: Reinholt). The corridor door's spring latch.`,
      `The laundry.\nHamper of tablecloths: the body, the brass weight (wiped clean), a napkin wrapped round the head, bloodied, and another napkin pink with wiped blood; on the cloth where the right hand lay, a smear of white paint.\nHamper of napkins: a drop bag with $60,400 in house straps, the armband wound round its neck: red over black cotton, hand-sewn, M-26-7 hand-lettered in white enamel, the letters smeared, dry.\nIn the chute bin, among the mezzanine washroom's towels: one smeared with white enamel, with red and black threads.\nYour men also took the staff lavatory's roller towel: clean.`,
      `The manager's office.\nTwo leather satchels, empty, on the chair. The black overcoat on the stand, every pocket turned out. No bottle, no rag.`,
      `The cage spike.\nThe order, 1:32: "Cage: at 4:30 release the reserve entire to Mr. L. Haas against his receipt. W. Kimbrough, Manager. 31.XII.58."\nThe chit, 2:10: "Sr. Pazos: the reserve is not to leave the vault except in my presence. Have it counted. F. Echarte, Presidente."\nNeither paper carries any paint.`,
      `The switchboard tickets (Rosa Llanes).\nBooked 1:30, Miami, count room ext. 14, at 1:55.\n1:55 no reply.\n2:05 no reply.\n2:10 cancelled, lines jammed.`,
      `Statements from the floor.\nHéctor Gil, barman: At 1:20 Mr. Kimbrough took the croupier Soto's armband off him in his handkerchief, in his left hand, and said: "Not in my house. You want the SIM in here tonight?" I said to Soto: "Go and wash, chico, you've paint on your fingers," and gave him a rag and white rum at the end of the bar; it took him five minutes; he was back at his table at 1:27. At 1:30 Mr. Lusk said to Mr. Kimbrough: "You'll pay me or you'll be sorry, Kimbrough." At 1:30 Mr. Kimbrough booked his call: "Put my Miami call through to the count room at five to two." At 1:35 Don Fermín: "Walter, a word." Mr. Kimbrough: "Later, Fermín." Don Fermín was about the bar on and off all night. The New Year's crowd was three deep; I did not watch who went where.\nManolo Ruiz, pit boss: Mr. Lusk was at craps from 1:35 until he sevened out at 1:49, when he left the table. Soto was relieved at 1:47 and went through the pit door.\nCelia Ortiz, cashier: Mr. Kimbrough went into the count room through the cage at 1:40. At about 1:47, at the back counter, I heard his voice raised through the steel door, no words: "I thought he was shouting at Miami." At 2:00 I buzzed (the switchboard had Miami waiting); no answer. Mr. Pazos: "Leave him." At 2:09 Don Fermín asked to see the spike, read the manager's order, and wrote his chit. The shutter at 2:18. Mr. Pazos went in by the cage-side door at 2:20, and came back through the steel door at 2:36: "He's not there." He washed his hands a long time.\nTed Brandon, of Cleveland: In the queue at the cage from 1:45 until the shutter. Nobody went into or out of the cage by the half-door in that time.`,
      `Statements from upstairs and below.\nAnselmo Pérez, washroom attendant: At 1:54 by the clock over the mirror I was in the towel cupboard and heard the attendants' door from the service passage. When I came out with fresh towels a man in a white jacket was at the basin, bent over it, scrubbing his fingers with the nail brush. He never raised his head; the glass gave me the top of his head and no more. I stood behind him with the towels and saw his back, his jacket and his hands, not his face. At 1:58 he dried his hands on a towel from the rail, his back still to me, and went out by the front door to the gallery with his head down. I caught the door behind him: a gentleman was standing in the card-room doorway opposite, smoking; gentlemen were in and out of that door all night. Nobody else used the basins in those minutes. At two I changed the towels and sent them down the chute.\nRalph Dekker, of Tampa: Harvey Lusk came up to my table in the card room at nine minutes to two by the card-room clock, asking whether there was a seat for him on my charter at dawn.\nChucho Fonseca, driver: At one o'clock Mr. Kimbrough told me to have the station wagon ready in the garage and to bring Miss Vail's trunk down. I brought it down in the service lift at twenty past one and put it by the car. I waited in the car all night; nobody came for it.\nPepe Alonso, stage manager: Miss Vail off at 1:45; in the wings at 1:59; on from 2:00 to 2:30; in her dressing room from 2:31 until she went out front to the bar at 2:40. I stand at the stage steps, facing the stage and the floor; the dressing room and the corridor are behind me.`,
      `Reinholt's statement (Dutch Reinholt, house detective).\nAt the casino door with the doorman from 1:00 until the news. After half past one nobody came in from the lobby but two couples of guests I knew, who went straight to the tables. At the shutter from 2:15.\nAt 2:45 Pazos told me: "At twenty past two I went in. He was putting the money into two satchels. He said, 'Go back to your window, Teo, and forget you saw me.' I stood in the corridor and smoked; I didn't want the crowd. When I looked in again at half past, he was gone, and the satchels with him."\nAt 4:30 Mr. Haas, the courier, came to the cage; Pazos opened the cage-side door from the cage; Haas opened the vault with Miami's combination and bagged the reserve.\nDon Fermín: "That money does not leave this house while I am president."\nHaas: "Walter's paper is good till the board says otherwise, Fermín."\nDon Fermín: "The board meets in Havana, Mr. Haas, and its minutes carry my signature."\nHaas: "Then sign them."\nDon Fermín: "When I have read them."\nBenito Ramos, in an armband, at the pit door: "Nothing leaves this house tonight."\nAt 5:10 Haas locked the bags back in the vault. He left at 5:15.`,
    ],
    backgroundStory:
      "What follows is the house's word and the public story, not printed on any exhibit except where an exhibit says the same: never tell the detective that a fact from here is in the case file. The boss is Licenciado Tomás Ibarra, 29, a lawyer of the underground, sent at dawn on Thursday 1 January 1959 with an armband and four militiamen to hold the Hotel Almirante, Vedado, Havana; he arrived at 6:40, his men are on the doors and nobody leaves without his pass; he begins at 8:30 in the count room, with the laundry's finds and the statements on his table inside the door. The place: the hotel's casino is run by Casino Almirante S.A., a Cuban company; the Miami group owns most of it. The casino floor is on the ground floor: the cage (the cashier's window) on the north wall; the bar on the east, beside the foot of the grand stair; the craps and roulette pit in front of the cage; the cabaret stage on the west, with the stage steps up from the floor; the terrace opens off the bar. Behind the north wall runs the staff corridor, east to west: the service stairs, the staff lavatory and the service lift; the pit door to the floor, beside the pit boss's stand; the back wall of the cage; the count room's corridor door; the manager's office, which shares a wall with the count room; the stage wings, with the singer's dressing room off them. The count room: a table, a stool, the coin scale with its brass weights, the vault in the wall, which opens by its combination alone (Mr. Kimbrough and the Miami office hold it). Two doors: the cage-side door is steel, and from the cage it opens by its handle (the cage's half-door is in full view of the queue at the window), from the count room only with a key; the corridor door is heavy wood, shuts and locks itself on a spring latch, and from inside opens by its knob. Only Mr. Kimbrough and Mr. Pazos have keys to either door; Don Fermín, the Cuban partner, holds no money keys. What carries: at the back counter of the cage a raised voice in the count room is heard but not its words; at the window, over the queue, the band and the tables, nothing from the count room is heard; in the manager's office voices next door are heard but not their words, and anything that strikes the shared wall is plain, and so is the count-room telephone; in the corridor a man passing the wooden door in a step hears voices, not words. Every clock in the hotel (the pit clock, the clock over the washroom mirror, the card-room clock, the bar clock, the switchboard) is an electric slave of one master clock at the switchboard, so all show the same minute. Ways in: the casino has one door from the lobby, held from one o'clock by the house detective, Dutch Reinholt, with the doorman; the garage's street gate is chained since eleven; from the floor into the staff corridor there is the pit door, beside the pit boss's stand, and the stage steps and wings, where the stage manager, Pepe Alonso, stands at the steps facing the floor; the other way is from the mezzanine, by a plain door off the gallery (not locked) and down the service stairs, and the mezzanine is reached from the floor only by the grand stair beside the bar (the guest lifts do not stop there). The service stairs run only from the basement to the mezzanine. From one o'clock the service lift's gates above the ground floor are locked; it runs only between the staff corridor and the basement. The basement has no stair to the hotel side. Walks: pit door to count room 10 seconds; count room to the foot of the service stairs 15 seconds; one flight up to the mezzanine service passage 30 seconds; passage to the washroom's attendants' door 10 seconds; washroom, gallery, grand stair, bar 1 minute; wings to the garage by the service stairs 1 minute. The mezzanine: the gallery overlooks the floor; off it the gentlemen's washroom (front door on the gallery, attendants' door on the service passage, a clock over the mirror, nail brushes, an attendant) and, opposite it, the card room; used towels go down the laundry chute at each change; at the far end of the service passage a small balcony looks over the street, with a sand urn for cigars. The basement: the garage; the laundry, whose night shift was sent home at midnight, shut for New Year's Day until Friday; the chute bin; linen carts by the lift. The hotel's lobby doors stand open all night, as a hotel's do, until 5:15. The count: Mr. Kimbrough counts alone with the door shut and is not to be knocked for; in November he threw a strap of bills at the cashier, Celia Ortiz, for knocking. A booked call is rung through to the extension named; if unanswered, the switchboard asks the cage to buzz, tries once more, then cancels it. The cage: Mr. Pazos (night supervisor) and Celia Ortiz (cashier); a spike for orders and chits; a buzzer to the count room; a basin with a nail brush for coin grime; a small safe at the back, behind the window. Dress: most gentlemen wear white dinner jackets; the house's croupiers and cage men wear the house's white jackets, cut like a dinner jacket, with the house's crest on the breast pocket; Mr. Kimbrough wears black; a croupier taking over a table shows his empty hands to it, palms up. The people: Walter Kimbrough, 52, the dead man, American, casino manager for the Miami group; Don Fermín Echarte, 61, a Havana lawyer of an old Vedado family, president of Casino Almirante S.A., the Cuban partner; Teodoro Pazos, 44, night cage supervisor, twenty years in casinos; Rafael Soto, 27, croupier at the roulette table; Lorna Vail, 33, the cabaret's singer, from Baltimore; Harvey Lusk, 50, a sugar broker from Tampa, playing at the tables. Others, not suspects: Celia Ortiz, cashier; Manolo Ruiz, pit boss; Héctor Gil, barman; Anselmo Pérez, washroom attendant; Ted Brandon, of Cleveland, a guest; Ralph Dekker, of Tampa, a guest; Chucho Fonseca, driver; Pepe Alonso, stage manager; Rosa Llanes, switchboard; Dutch Reinholt, house detective (Miami's man); Benito Ramos, bell captain; Dr. Ramiro Leiva, a surgeon among the stranded guests; Leonard Haas, Miami's courier. Known in the house: Miss Vail is Mr. Kimbrough's woman; staff and regulars all know it and nobody says it to her face. The night, as all of them know it: New Year's Eve; from midnight gunfire and fireworks in the streets, and in the city's bars a rumour that Batista might go, which nobody in the hotel heard before 2:15; the casino full, the bar three deep. From 1:15 to 1:45 Miss Vail sang her second set; she was on again from two until half past. At 2:15 the news reached the hotel by telephone to Benito Ramos: Batista is leaving; it crossed the floor in a minute and there was a run on the cage. At 2:18 Mr. Pazos shut the cage window. At 2:45, at the shutter, Mr. Pazos told Reinholt, in front of the floor, the story in Reinholt's statement; all five heard it. At half past three the guests bedded down in the lobby and Benito's bellhops put on armbands; from 5:15 the bellhops held the lobby doors and let nobody out. At 6:40 the boss came; the militiamen searched the hotel for hidden regime men, and at 7:20 opened the laundry hampers. The militia sergeant wants the croupier and the cage man shot; the boss must know, before the city wakes, whether the Movement (Castro's Twenty-Sixth of July Movement, whose mark is M-26-7) killed an American on its first morning. The SIM is the old government's military intelligence, its secret police. The five have been told only that Mr. Kimbrough has been found dead in the laundry, and the count-room money with him: nothing of how he died, when, or what else was found. The body has been taken from the laundry. WHAT YOU HOLD BESIDES. NONE OF THESE IS PRINTED ON ANY EXHIBIT IN THE CASE FILE: never say that any of them is in an exhibit or in the case file; say whose word it is (the barman's, the cashier's, the house's, what you know), and give each only when the boss asks about that point. (1) White enamel stays wet for hours: dry to the touch only after six to eight hours. (2) Héctor, asked which hand Mr. Kimbrough writes with, or about his hands at 1:20: \"He signs with his right; I've watched him a thousand times.\" (3) Miss Vail's trunk is locked and roped in the back of Mr. Kimbrough's station wagon in the garage; she has the only key, and Chucho sits with the wagon. The boss holds the hotel under his command's orders of this morning: no foreigner's locked luggage to be opened without a judge's paper (the Movement will not be photographed robbing Americans on its first morning), and no judge sits today. He cannot break it open; he must get her to open it. (4) The hotel's paint store has been locked since the decorators finished before Christmas; there was no wet paint anywhere in the hotel that night (Héctor, asked). (5) The terrace off the bar was bolted at 1:30, when a stray bullet holed its awning (Héctor, asked). (6) Only Kimbrough and Pazos hold keys to the count room; the corridor door's spring latch and the steel door are as above. (7) The laundry night shift went home at midnight and the laundry is shut until Friday; room service closed at 1:00, and from then the service lift is locked above the ground floor. (8) Nobody knocks during the count. (9) A croupier shows his hands when he takes a table. (10) Dead fingers go slack, and stiffen only after some hours. (11) A power of attorney ends with the death of the man who holds it, and so does an order under it that nobody has carried out; a new power, or approval of that order, needs board minutes, and the president signs the minutes. THE WITNESSES' CONFIRMATIONS, each given only when the boss asks that witness's word on that point, and best once the suspect concerned has given his own account: (a) Celia, asked where Mr. Pazos was: \"Mr. Pazos was at the window, with the queue, from half past one until he shut it at 2:18.\" Brandon, asked about the cage man: \"The cage man never left the window and counted my chips himself.\" (b) Ruiz, asked when Soto came back: \"Back through the pit door before two, after his relief; he showed his hands, clean, and dealt. I had a run at craps; I didn't mark the minute.\" (c) Dekker, asked how long Lusk stayed: \"He sat down at my table at nine minutes to two and begged me for a seat. I was playing cards, Licenciado; I don't keep a man's minutes. He was gone when I looked up, about five past two. I told him: 'Be in the lobby at six, Harvey, if anything's flying.'\" (d) Chucho, asked whether anyone came down: \"Miss Vail came down at twelve minutes to two; we put her trunk in the wagon and roped it, and she went up at three minutes to two. About four she came down again, for a minute, and asked if anyone had come.\" (e) Anselmo, asked about the washer's hair, size or age: \"I saw the top of a bent head and a white jacket, Licenciado, and no more. The lamps are over the mirror, in my eyes, and his head was down in the basin in its own shadow. Bent double over a basin, a man has no size. I will not swear to his hair, grey or black, or to big or small, young or old.\" Anselmo gives nothing else of the man at the basin beyond his printed statement and these words. (f) If the sand urn on the mezzanine balcony is searched: sand, cigar ends and ash; nothing that can be read. (g) Celia, asked about Mr. Lusk's credit or markers: \"Mr. Lusk has thirty-one thousand dollars of markers at the cage, against twenty-two thousand in chips. At half past one he brought his chips to the window to cash them. Mr. Pazos refused him: Mr. Kimbrough's standing order, markers are met before chips are cashed. Mr. Lusk went off to the bar.\" You have nothing else from any witness: no one has told you when Don Fermín came back to the bar, where Mr. Lusk was upstairs minute by minute, or the minute Soto came back to his table. Those are for the people.",
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case22/Crimescene.png',
  killerId: 's_005',
  // The cold open, read by the narrator. Public facts only: nothing of the hand, the paint, the
  // washroom or anyone's minutes, and nothing that points at or away from anyone.
  opening: [
    {
      image: 'open/01-havana.png',
      caption: "Havana, New Year's night.",
      say: 'Havana, the last night of 1958. Gunfire and fireworks in the streets; in the Hotel Almirante the casino full, the bar three deep.',
    },
    {
      image: 'open/02-news.png',
      caption: '2:15 AM. Batista is leaving.',
      say: "At a quarter past two the news reached the hotel: Batista is leaving. There was a run on the cage, the casino's cashier's window.",
    },
    {
      image: 'open/03-shutter.png',
      caption: "The cage man's story.",
      say: 'At a quarter to three the cage supervisor told the floor that the manager had packed the money into two satchels and gone.',
    },
    {
      image: 'open/04-hampers.png',
      caption: '7:20 AM. The laundry.',
      say: 'At twenty past seven militiamen opened the laundry hampers. In one, the manager, Walter Kimbrough, dead. In another, the money, a rebel armband round the bag.',
    },
    {
      image: 'lineup',
      caption: 'Five who were in the house.',
      say: 'The cage supervisor. The croupier whose armband it is. The manager\'s singer. A sugar broker from Tampa. The president of the casino company.',
    },
    {
      image: 'lineup',
      caption: 'Before the city wakes.',
      say: 'The sergeant wants the croupier and the cage man shot. Before the city wakes, Licenciado, you must know whether the Movement killed an American.',
    },
  ],
  // Two places, the owner's decision: (1) the count room, as found on Thursday morning, with the
  // detective's table inside the corridor door (the laundry's finds and the papers laid out on it, near
  // enough to stand over), first because it carries eight of the ten exhibits; (2) the mezzanine
  // gentlemen's washroom, where the attendant's statement belongs. Exhibit 5 (the manager's office,
  // next door) has no hotspot. Yaw and pitch are placeholders until the panorama artists measure them.
  scenes: [
    {
      name: 'The count room',
      place: 'the count room behind the cage, as it was found',
      still: 'Crimescene.png',
      panorama: 'scene/panorama.png',
      hspan: 360,
      vspan: 180,
      start: { yaw: 95, pitch: -15 },
      greeting: "The count room, boss, as it was found. Your table's inside the door, with the laundry's finds and the papers.",
      hotspots: [
        {
          clue: 2,
          yaw: 85,
          pitch: -22,
          label: 'The counting table',
          line: 'Tally stops halfway down box 7, boss, pencil on the floor; table, sheet, pencil, strap papers paint-free. Scale missing its two-kilo weight.',
          photo: 'scene/clue-3.png',
        },
        {
          clue: 0,
          yaw: -137,
          pitch: -26,
          label: "Dr. Leiva's note",
          line: "The doctor's note on the body, boss. It's in the case file.",
          photo: 'scene/clue-1.png',
          unread: true,
        },
        {
          clue: 1,
          yaw: -110,
          pitch: -26,
          label: 'What was on him',
          line: "On him, boss: jacket's left pocket lining smeared white; handkerchief, left trouser pocket, one inner corner white; keys; wallet, $300; the cable.",
          photo: 'scene/clue-2.png',
        },
        {
          clue: 3,
          yaw: -80,
          pitch: -16,
          label: 'Finds from the laundry',
          line: "From the laundry, boss: the brass weight, the bag with the armband round its neck, two towels. All in the case file.",
          photo: 'scene/clue-4.png',
          unread: true,
        },
        {
          clue: 5,
          yaw: -59,
          pitch: -12,
          label: 'The cage spike',
          line: "The cage spike, boss: the manager's 1:32 order and Don Fermín's 2:10 chit. Neither paper carries any paint.",
          photo: 'scene/clue-6.png',
        },
        {
          clue: 6,
          yaw: -48,
          pitch: -19,
          label: 'The switchboard tickets',
          line: 'The switchboard tickets, boss: Miami booked 1:30 for the count room, extension 14, at 1:55. No reply 1:55 or 2:05; cancelled 2:10.',
          photo: 'scene/clue-7.png',
        },
        {
          clue: 7,
          yaw: -37,
          pitch: -15,
          label: 'Statements from the floor',
          line: "Statements from the floor, boss: the barman, the pit boss, the cashier and a guest in the queue. In the case file.",
          photo: 'scene/clue-8.png',
          unread: true,
        },
        {
          clue: 9,
          yaw: -28,
          pitch: -12,
          label: "Reinholt's statement",
          line: "The house detective's statement, boss: the casino door, Pazos at the shutter, the courier at half past four. In the case file.",
          photo: 'scene/clue-10.png',
          unread: true,
        },
      ],
      extras: [
        { name: 'The body', detail: "Not here, boss. He was found in a hamper in the laundry, downstairs, and has been taken away. The doctor's note is on your table." },
        { name: 'Your table', detail: 'A trestle table under a grey army blanket against the wall inside the corridor door, a step from the counting table: the papers and the laundry\'s finds laid out on it, each apart.' },
        { name: 'The stool', detail: 'A plain wooden stool, upright, at the end of the table toward the office wall.' },
        { name: 'The floor by the stool', detail: 'White hexagonal tiles. A wiped patch between the stool and the office wall, cleaner than the rest, the grout still pink.' },
        { name: 'The coin scale', detail: 'A brass beam balance at the end of the counting table, with a block of brass weights beside it. The largest hole in the block is empty: the two-kilo weight. A brass weight is on your table, up from the laundry.' },
        { name: 'The drop boxes', detail: "Four steel table drop boxes at the other end of the counting table, lids open. Nothing in them, boss." },
        { name: 'The money', detail: "Not on the counting table, boss; it's bare. The count-room money was found in the laundry, in the bag on your table." },
        { name: 'The armband', detail: "Round the neck of the money bag on your table, boss: red over black cotton, hand-sewn, lettered in white. The rest is in the laundry entry." },
        { name: 'The vault', detail: 'A steel vault door in the wall, shut. It opens by its combination alone, no key; Mr. Kimbrough and the Miami office hold the combination.' },
        { name: 'The steel door', detail: 'The door to the cage: flush steel, shut. From the cage it opens by its handle; from this side only with a key. The buzzer from the cage is above it.' },
        { name: 'The corridor door', detail: 'Heavy wood, on a spring latch: it shuts and locks itself, and from in here it opens by its knob. Only Mr. Kimbrough and Mr. Pazos have keys to either door. The staff corridor is beyond it.' },
        { name: 'The telephone', detail: "The count-room telephone, extension 14, black, on a shelf by the steel door. The switchboard's tickets are on your table." },
        { name: 'The office wall', detail: "The wall this room shares with the manager's office. No door through it. The office is next along the corridor; what your men found there is in the case file." },
        { name: 'The satchels and the overcoat', detail: "Not in this room, boss. They're next door, in the manager's office; what your men found there is in the case file." },
        { name: 'The lamp', detail: 'One green enamel lamp hanging low over the counting table. No window, no clock in this room.' },
      ],
    },
    {
      name: 'The washroom',
      place: "the gentlemen's washroom on the mezzanine",
      still: 'Crimescene2.png',
      panorama: 'scene2/panorama.png',
      hspan: 360,
      vspan: 180,
      start: { yaw: 0, pitch: -8 },
      greeting: "The gentlemen's washroom on the mezzanine, boss. The basins are along that wall.",
      hotspots: [
        {
          clue: 8,
          yaw: 0,
          pitch: -27,
          label: 'The basins',
          line: "The basins, boss, a nail brush at each. The attendant's statement and the rest from upstairs and below: in the case file.",
          photo: 'scene2/clue-9.png',
          unread: true,
        },
      ],
      extras: [
        { name: 'The mirror and the lamps', detail: 'A long plate mirror over the basins, three frosted lamps over it. Nothing on the glass.' },
        { name: 'The clock', detail: 'Over the mirror, between the lamps: a plain electric clock, run from the master clock at the switchboard like every clock in the hotel.' },
        { name: 'The towel rail', detail: 'A chrome rail at the end of the counter with clean folded hand towels. Used towels go down the chute at each change.' },
        { name: 'The towel cupboard', detail: "A tall cupboard by the attendants' door, shut. The attendant keeps the fresh towels in it." },
        { name: 'The laundry chute', detail: 'A small chrome hatch by the cupboard. It drops to the chute bin in the basement. What your men found in the bin is in the laundry entry, boss.' },
        { name: "The attendants' door", detail: 'A plain door by the basins, shut. It opens on the service passage, which runs to the service stairs; the stairs go down to the staff corridor and the basement.' },
        { name: 'The front door', detail: 'A padded mahogany door onto the gallery, shut. The card room is across the gallery, opposite. The grand stair goes down to the floor beside the bar.' },
        { name: 'The ashtray', detail: 'A tall chrome standing ashtray by the front door. Nothing about it that helps.' },
        { name: 'The cubicles', detail: 'Three mahogany cubicle doors, shut, nobody in them. Nothing about them that helps.' },
        { name: 'The attendant', detail: "Anselmo Pérez isn't here, boss; your men have him downstairs. His statement is in the case file." },
        { name: 'The man at the basin', detail: "Nothing in this room tells us who he was, boss. That's for the people." },
        { name: 'The balcony', detail: "Not in this room, boss: beyond the attendants' door, at the far end of the service passage, a small balcony over the street, with a sand urn for cigars." },
      ],
    },
  ],
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    panels: [
      {
        image: 'finale/q8v3n-1.png',
        caption: 'Five minutes, at a quarter to two.',
        say: "At a quarter to two Don Fermín Echarte went down the back way to the count room. Kimbrough showed him Miami's cable: the whole reserve to Haas at half past four, and Fermín's house left to the bank.",
      },
      {
        image: 'finale/q8v3n-2.png',
        caption: 'The weight from the coin scale.',
        say: 'Kimbrough turned his back to count. At ten to two Echarte struck him once with the brass weight.',
      },
      {
        image: 'finale/q8v3n-3.png',
        caption: 'Dressed to be found.',
        say: "A dead man's order dies with him, and the money would stay in Havana. Echarte pressed the croupier's wet armband into the dead hand, then scrubbed the paint off his fingers upstairs.",
      },
      {
        image: 'finale/q8v3n-4.png',
        caption: 'Undressed by a thief.',
        say: 'At twenty past two the cage man found him, lifted the band out, and hid the body and the money in the laundry: a manager gone, not dead.',
      },
      {
        image: 'finale/q8v3n-5.png',
        caption: 'Only Echarte.',
        say: 'One man wanted him gone. Only Don Fermín Echarte needed him found dead, and his were the painted fingers at the washroom basin before two.',
      },
    ],
  },
  // The partner's one question, the owner's decision of 9 December 2026. Conan is given nothing
  // else of the solution, and not the answer.
  partnerQuestion: {
    when: "Teodoro Pazos has actually admitted to the detective, in his own words, that Mr. Kimbrough never packed and was already dead when Pazos went in at twenty past two (his admission begins \"He never packed. He was dead when I went in.\"), or the same in other words; his 2:45 story of the satchels, a refusal, a denial, or the detective's own words or guesses do not count",
    ask: 'Who wanted him found, and who wanted him gone?',
  },
  globalTimeline: [
    // ---- What all five know ----
    {
      time: 'Before the night',
      description:
        "The Hotel Almirante, Vedado, Havana; its casino run by Casino Almirante S.A., a Cuban company the Miami group owns most of. Ground floor: the cage window on the north wall; the bar on the east beside the foot of the grand stair; the craps and roulette pit before the cage; the cabaret stage on the west with the stage steps up from the floor; the terrace off the bar. Behind the north wall the staff corridor, east to west: the service stairs, the staff lavatory and the service lift; the pit door to the floor, beside the pit boss's stand; the back wall of the cage; the count room's corridor door; the manager's office, which shares a wall with the count room; the stage wings and the singer's dressing room. The count room: a table, a stool, the coin scale and its brass weights, the vault in the wall, which opens by its combination alone (Mr. Kimbrough and the Miami office hold it). The cage-side door is steel: from the cage it opens by its handle, the cage's half-door in full view of the queue; from the count room only with a key. The corridor door is heavy wood on a spring latch: it shuts and locks itself and from inside opens by its knob. Only Mr. Kimbrough and Mr. Pazos have keys to either door; Don Fermín holds no money keys. What carries: at the cage's back counter a raised voice in the count room is heard, not its words; at the window nothing from the count room is heard; in the manager's office voices next door are heard but not words, anything striking the shared wall is plain, and so is the count-room telephone; in the corridor a man passing the wooden door in a step hears voices, not words. Every clock in the hotel runs from one master clock at the switchboard: all show the same minute. Ways in: one casino door from the lobby, held from one o'clock by Dutch Reinholt with the doorman; the garage's street gate chained since eleven; from the floor into the staff corridor only by the pit door (the pit boss at his stand) or the stage steps and wings (Pepe Alonso at the steps facing the floor); otherwise from the mezzanine by a plain door off the gallery (not locked) and down the service stairs; the mezzanine is reached from the floor only by the grand stair beside the bar. The service stairs run from the basement to the mezzanine. From one o'clock the service lift is locked above the ground floor. The mezzanine: the gallery over the floor; off it the gentlemen's washroom (front door on the gallery, attendants' door on the service passage, a clock over the mirror, nail brushes, an attendant) and the card room opposite; at the far end of the service passage a small balcony over the street with a sand urn. The basement: the garage; the laundry, its night shift sent home at midnight, shut until Friday; the chute bin; linen carts by the lift. Mr. Kimbrough counts alone with the door shut and is not to be knocked for; in November he threw a strap of bills at Celia Ortiz for knocking. A booked call unanswered: the switchboard asks the cage to buzz, tries once more, then cancels. The cage has a spike for orders and chits, a buzzer to the count room, a basin with a nail brush for coin grime, a small safe behind the window. Most gentlemen wear white dinner jackets; the house's croupiers and cage men wear the house's white jackets cut like a dinner jacket, with the crest on the breast pocket; Mr. Kimbrough wears black. A croupier taking over a table shows his empty hands to it, palms up.",
      witnesses: ['all'],
    },
    {
      time: 'Before the night',
      description:
        "The people: Walter Kimbrough, 52, American, casino manager for the Miami group; Don Fermín Echarte, 61, a Havana lawyer of an old Vedado family, president of Casino Almirante S.A., the Cuban partner; Teodoro Pazos, 44, night cage supervisor, twenty years in casinos; Rafael Soto, 27, croupier at the roulette table; Lorna Vail, 33, the cabaret's singer, from Baltimore; Harvey Lusk, 50, a sugar broker from Tampa, playing at the tables. Others: Celia Ortiz, cashier; Manolo Ruiz, pit boss; Héctor Gil, barman; Anselmo Pérez, washroom attendant; Chucho Fonseca, driver; Pepe Alonso, stage manager; Rosa Llanes, switchboard; Dutch Reinholt, house detective (Miami's man); Benito Ramos, bell captain. Miss Vail is Mr. Kimbrough's woman: staff and regulars all know it, and nobody says it to her face.",
      witnesses: ['all'],
    },
    {
      time: 'Midnight to 2:30',
      description:
        "From midnight gunfire and fireworks in the streets; a rumour in the city's bars that Batista might go, which nobody in the hotel heard before 2:15. The casino full, the bar three deep. Miss Vail sang her second set from 1:15 to 1:45, and was on again from 2:00 until 2:30.",
      witnesses: ['all'],
    },
    {
      time: '2:15 to 2:18',
      description:
        "At 2:15 the news reached the hotel by telephone to Benito Ramos: Batista is leaving. It crossed the floor in a minute; there was a run on the cage. At 2:18 Mr. Pazos shut the cage window.",
      witnesses: ['all'],
    },
    {
      time: '2:45',
      description:
        "At the shutter Mr. Pazos told Reinholt, in front of the floor, these words exactly: \"At twenty past two I went in. He was putting the money into two satchels. He said, 'Go back to your window, Teo, and forget you saw me.' I stood in the corridor and smoked; I didn't want the crowd. When I looked in again at half past, he was gone, and the satchels with him.\"",
      witnesses: ['all'],
    },
    {
      time: '3:30 to the morning',
      description:
        "At half past three the guests bedded down in the lobby and Benito's bellhops put on armbands. From 5:15 the bellhops held the lobby doors and let nobody out. At 6:40 Licenciado Tomás Ibarra, a lawyer of the underground, came with an armband and four militiamen to hold the hotel; his men are on the doors and nobody leaves without his pass; they searched the hotel for hidden regime men. Later all five were told only that Mr. Kimbrough has been found dead in the laundry, and the count-room money with him: nothing of how he died, when, or what else was found.",
      witnesses: ['all'],
    },
    // ---- Before the night: private ----
    {
      time: '1957 to 30 December',
      description:
        "Fermín knows the company: Miami's nominees hold three quarters of the shares; he holds a quarter and the presidency; the board meets in Havana and acts by minutes signed by the president and the secretary. In 1957 the company gave Walter a notarised general power of attorney over its money, which Fermín drafted; the cage pays out the reserve only on his written order. The company owes the Banco Comercial de La Habana $300,000 on a credit Fermín guaranteed with his house in the Vedado, built by his grandfather in 1880. On Tuesday 30 December the bank told him it would call the credit if the reserve left Cuba. Banks reopen on Friday 2 January. Earlier on the 31st, before midnight, he stood out on the terrace off the bar with a cigar; he never knew it was bolted later.",
      witnesses: ['s_005'],
    },
    {
      time: 'About 11:00 PM',
      description:
        "Teodoro took the evening's chit book into the manager's office, as he does: on the office chair two satchels, new leather, empty, the straps stiff; the black overcoat on its stand, the pockets flat. He did not go into the office again all night.",
      witnesses: ['s_001'],
    },
    {
      time: 'Midnight',
      description:
        "At the bar, over a drink, Fermín said quietly to Harvey Lusk: \"If that money leaves, Harvey, I lose the house my grandfather built.\"",
      witnesses: ['s_004', 's_005'],
    },
    {
      time: 'Midnight',
      description: "Harvey did not ask Fermín what money; he took it for New Year's talk and the rumours.",
      witnesses: ['s_004'],
    },
    {
      time: 'Afternoon to midnight',
      description:
        "Rafael's sister Mirta sewed the band, red over black cotton, in the afternoon, and at nine in the evening in Cayo Hueso lettered M-26-7 on it in white sign-writer's enamel from her husband's shop, thick. At midnight a Movement boy brought it to Rafael in the lobby in a cigar box.",
      witnesses: ['s_002'],
    },
    {
      time: '12:55',
      description:
        "Mr. Kimbrough came to the cage and had Teodoro open the small safe. He took out his own sealed manila envelope, signed for nothing, and carried it across the floor toward the stage. Celia was at the window with the queue, her back to the safe, and did not see it. Cage money out against no chit, while the staff's wages were held back.",
      witnesses: ['s_001'],
    },
    {
      time: '1:00',
      description:
        "Walter came to Lorna's dressing room with a manila envelope and told her the plan, these words exactly: \"Haas lands at four. You and I are at the airport by five. Fermín gets the furniture, and the bank gets Fermín.\" They were to fly out on Haas's charter at dawn. In the envelope, twenty thousand dollars, his skim; he asked her to carry it and she said yes, and packed it into her trunk herself before her set. He said he would tell Chucho to bring her trunk down to his station wagon at twenty past one and have the car ready. She knows nothing of Fermín and the bank beyond that line. Her visa has lapsed.",
      witnesses: ['s_003'],
    },
    {
      time: '1:20',
      description:
        "At the bar, during Rafael's break (1:15), Rafael had the band out to show Héctor; the paint was still wet. Mr. Kimbrough came up, took it out of his hand with his handkerchief, not touching it, and said in front of the bar: \"Not in my house. You want the SIM in here tonight?\" His hand went to his jacket with it. Héctor said to Rafael: \"Go and wash, chico, you've paint on your fingers,\" and pushed him off down the bar.",
      witnesses: ['s_002', 's_004', 's_005'],
    },
    {
      time: '1:20',
      description: 'Fermín saw which pocket: Walter dropped the band into his left jacket pocket.',
      witnesses: ['s_005'],
    },
    {
      time: '1:22 to 1:27',
      description:
        "At the end of the bar Héctor gave Rafael a rag and white rum; it took him five minutes to get the paint off his fingers. At 1:27 by the clock he was back at his table. All the while he dealt he thought about the band: a man who won't touch wet paint keeps it off his good black jacket and puts it in his overcoat, which hangs on the stand in his office.",
      witnesses: ['s_002'],
    },
    {
      time: 'About 1:20, told later',
      description: 'While Lorna sang, Chucho took her trunk down in the service lift and put it by the station wagon; he told her so in the garage.',
      witnesses: ['s_003'],
    },
    {
      time: '1:30',
      description:
        "Harvey Lusk brought $22,000 in chips to the cage window to cash. Teodoro refused him on Mr. Kimbrough's standing order: markers are met before chips are cashed, and Lusk had $31,000 in markers at the cage. Lusk went red in the face and off toward the bar. Nothing said at the bar carries to the window.",
      witnesses: ['s_001', 's_004'],
    },
    {
      time: '1:30 to 1:35',
      description:
        "Lusk crossed to the bar, where Mr. Kimbrough was booking a call with Héctor, and said: \"You'll pay me or you'll be sorry, Kimbrough.\" Kimbrough did not answer. A couple of minutes later he went off to the cage, and was back at the bar at 1:35. Lusk stayed at the bar with a drink till 1:35.",
      witnesses: ['s_004'],
    },
    {
      time: '1:32',
      description:
        "Mr. Kimbrough wrote his order at the cage counter and signed it standing, the way he signs every paper in the cage, and put it on the spike: \"Cage: at 4:30 release the reserve entire to Mr. L. Haas against his receipt. W. Kimbrough, Manager. 31.XII.58.\"",
      witnesses: ['s_001'],
    },
    {
      time: '1:35',
      description:
        "At the bar Don Fermín said: \"Walter, a word.\" Mr. Kimbrough: \"Later, Fermín.\" Then Lusk went to the craps table.",
      witnesses: ['s_004', 's_005'],
    },
    {
      time: '1:30 to 2:18',
      description:
        "Teodoro at the cage window, in front of the queue, counting chips with clean hands, never leaving it. At 1:40 Mr. Kimbrough went into the count room through the cage by the steel door; nobody else went in by the cage side until Teodoro at 2:20. From the window he heard nothing from the count room all night. At 2:00 the switchboard had Miami waiting; Celia buzzed; no answer; Teodoro said: \"Leave him.\"",
      witnesses: ['s_001'],
    },
    {
      time: '1:42 to 1:49',
      description:
        "At 1:42, too proud to cross the floor to the American's door, Fermín went up the grand stair, through the plain door from the gallery into the service passage, and down the service stairs; nobody marked him; he saw nobody in the corridor and did not pass the office door. At 1:45 he knocked and was let in: \"Five minutes. Miami rings me at five to two.\" Money on the table, the tally, the stool, the scale; no satchels. Walter showed him the cable: \"Read it, Fermín.\" (\"BOARD AGREES. RESERVE ENTIRE WITH HAAS. LANDS RANCHO BOYEROS 0400. LOCAL OBLIGATIONS STAY LOCAL. NOTHING TO HAVANA.\") He told him of the order: \"My order's on the spike. Half past four, the lot, to Haas.\" Fermín: \"And the bank? My house stands behind that credit.\" Walter: \"Then your house is the bank's problem.\" Fermín: \"I am president of this company.\" Walter: \"You sign the minutes, Fermín. That's what we pay you for.\" Walter's voice was raised; Fermín's was low. At 1:49 Walter put the cable back in his breast pocket, turned his back and sat down to his tally.",
      witnesses: ['s_005'],
    },
    {
      time: '1:45 to about 1:47',
      description:
        "Lorna came off the stage at 1:45 (Pepe Alonso saw her go), changed into flats in her dressing room and sat a minute for her nerve. At about 1:47 she went east along the staff corridor toward the service stairs. At the count-room door she heard two men inside: Walter loud, the other low; no words. Nobody in the corridor. Seconds later, on the top steps of the service stairs going down, she heard the pit door and looked back: the young croupier, Soto, in his white jacket, going the other way along the corridor, west, toward the count room and the office. She thought nothing of it.",
      witnesses: ['s_003'],
    },
    {
      time: 'About 1:47',
      description:
        "Rafael's relief, on schedule by the pit clock: Ruiz relieved him and he went through the pit door into the staff corridor and west. Passing the count-room door he heard two men inside: Mr. Kimbrough's voice and a lower voice, no words; through that door he could not even tell the language of the low one. Nobody in the corridor; he did not look back toward the stairs.",
      witnesses: ['s_002'],
    },
    {
      time: '1:48 to 1:56',
      description:
        "Rafael in the manager's office (unlocked; he leaves it open while he counts next door). He pushed the door to. He turned out every pocket of the black overcoat on the stand: gloves, a cigar case, matches, a racing paper; no band. Two leather satchels on the chair: he put his hand in both, empty. Through the wall, talk, no words. About 1:50 something heavy against the wall, once; he thought the stool. He stood still behind the door rather than step out with the other man perhaps coming out. About 1:53 the count-room latch, one man's steps going fast east toward the service stairs and up them, and a door banging above; he did not see him. About 1:55 the count-room telephone rang and rang; nobody answered. When it stopped he looked over the desk top (no band), opened no drawers, left the coat turned out, did not try the count-room door (no key, and afraid), and at 1:56 by the pit clock went back through the pit door, showed his hands to the table and dealt. He brought no bottle or rag.",
      witnesses: ['s_002'],
    },
    {
      time: '1:48 to 1:59',
      description:
        "Lorna in the garage with Chucho from about 1:48 to about 1:57: they put her trunk in the back of the station wagon and roped it; she saw and heard nothing of the laundry. About 1:57 she went back up the service stairs and west along the corridor past the count-room door: silent. In the wings at about 1:59; on stage at 2:00.",
      witnesses: ['s_003'],
    },
    {
      time: '1:35 to 2:06',
      description:
        "Lusk at the craps table from 1:35, losing; at 1:49 by the pit clock he sevened out and left the table, crossed the floor, went up the grand stair and along the gallery to the card room. At 1:51 by the card-room clock he sat down at Ralph Dekker's table and begged a seat on Dekker's charter at dawn, meaning to fly out and leave his $31,000 of markers behind. Dekker: \"Be in the lobby at six, Harvey, if anything's flying.\" He sat with Dekker until about 1:57.",
      witnesses: ['s_004'],
    },
    {
      time: '1:50',
      description:
        "Fermín took the two-kilo brass weight off the coin scale and struck Walter once on the back of the head as he sat. It was not planned. The stool went over against the office wall. The wound bled downward; nothing marked Fermín.",
      witnesses: ['s_005'],
    },
    {
      time: '1:50 to 1:53',
      description:
        "Fermín saw it as a brief. The government stood: a dead American with a rebel's band goes to the SIM, the croupier is taken, nobody asks. A power of attorney dies with the man who holds it, and so does an order under it nobody has carried out; a new power or its approval needs board minutes, and the minutes need the president's signature; so a manager known to be dead freezes the reserve in the vault until Friday, when the bank will attach it before it takes his house, and a manager merely gone leaves his order good. The death must be known before Haas lands, and not found first by Miami's men; he must not be the finder; the call at five to two might bring the cage, or he would send it. He pulled the band out of Walter's left jacket pocket with his bare fingers, laid it in the right palm; the fingers fell open; he pressed them shut over it, four of his fingers on the backs of Walter's, and held them a slow count; when he let go they eased half open, and he left the hand so. Only then he saw his fingertips were white: the lettering was wet paint. He wiped the weight and his fingers on his handkerchief and laid the weight on the floor. He left the money on the table (a political killing does not rob) and the cable in the breast pocket (it gives every Cuban a reason).",
      witnesses: ['s_005'],
    },
    {
      time: '1:53 to 1:59',
      description:
        "At 1:53 Fermín went out by the corridor door, which latched behind him, and, with paint on his fingers, not out through the pit door under the pit boss's eye but back up the service stairs, fast; the passage door at the stairhead banged behind him. From 1:54 to 1:58 he was at a basin in the gentlemen's washroom, come in by the attendants' door, bent over it, head down, never looking up into the glass, scrubbing his fingers with the nail brush; the attendant came out of his cupboard behind him with towels and Fermín kept his back to him. Nothing on his cuffs or lapels. He dried his hands on a towel from the rail and left it. At 1:58 he went out by the front door to the gallery, wiping his fingers on his handkerchief and looking at his nails, straight down the grand stair; he saw nobody on the gallery and did not look. At 1:59 he was at the bar, in view, until 2:09. He did not hear the count-room telephone.",
      witnesses: ['s_005'],
    },
    {
      time: '1:58 to 2:15',
      description:
        "At about 1:58 by the card-room clock Lusk stood in the card-room doorway for air, smoking, and saw Fermín Echarte come out of the gentlemen's room opposite, head down over his fingers, wiping them on a handkerchief, and go down the grand stair. He knew him without the face: a dozen nights at the bar, that grey head, that walk. He did not see him go in, saw nothing on his fingers but the handkerchief, and Fermín did not seem to see him. While he stood in the doorway nobody else came out of the gentlemen's room, only the attendant at the door; at Dekker's table he had had his back to it; he did not use it himself. He went back in to Dekker till 2:05, down the grand stair at 2:06, back to craps; the news came at 2:15 at the table, and he joined the queue at the cage.",
      witnesses: ['s_004'],
    },
    {
      time: '2:09 to 2:11',
      description:
        "Don Fermín came to the cage window and asked to see the spike, read Mr. Kimbrough's 1:32 order, and wrote a chit, which Teodoro took at 2:10: \"Sr. Pazos: the reserve is not to leave the vault except in my presence. Have it counted. F. Echarte, Presidente.\" Then he went back to the bar.",
      witnesses: ['s_001', 's_005'],
    },
    {
      time: '2:09 to 2:45',
      description:
        "Fermín's reasoning: he cannot get in (no key) and will not be the finder; only the man with the combination can count the reserve (he believes only Walter holds it in the house), so the chit sends the cage to Walter, and it is lawful whether the manager is alive, dead or gone. This was the first time he read the order. At 2:15, with the news, the frame became a rope: the Movement's men will look hard at a dead American and a rebel's band; he could change nothing without going back into the room, and did not. He stayed at the bar until the small hours. At 2:45 Pazos's story was the first he heard of anything from that room; he knew at once it was a lie (a dead man does not pack satchels; there were none in that room) and that the body had been moved; he said nothing and did not press for a search, which would find the band, the hand and the man who had asked for a word.",
      witnesses: ['s_005'],
    },
    {
      time: '2:18',
      description: "Teodoro shut the window, holding up Don Fermín's chit: \"By the President's order. No more cash tonight.\"",
      witnesses: ['s_001', 's_004'],
    },
    {
      time: '2:20 to 2:36',
      description:
        "At 2:20 Teodoro went into the count room by the steel door to tell Mr. Kimbrough the news and ask for the count. He was on the floor by the stool, which was on its side; dead. Teodoro set the stool upright before he thought. The band lay across the half-open right hand; he did not have to open the fingers. The money on the table in its straps; the brass weight on the floor; blood on the floor. His reasoning: a dead manager and money gone means militia and the staff searched first, the cage first, and him with the keys; a manager gone with the money, nobody asks; the laundry is shut until Friday. He counted the money into a drop bag, $60,400; lifted the band out of the hand by its end between right thumb and forefinger (it was wet and left white on the two fingertips) and wound it round the bag's neck. At 2:22 out by the corridor door for a linen cart from the lift; a napkin from the cart round the head, another to wipe the floor by the stool; body, weight, both napkins and the bag into the cart; nobody in the corridor; nobody at the pit door heard, with the run on the cage. At 2:25 down in the service lift to the empty laundry: the body, the weight and the napkins into a hamper of tablecloths, the bag into a hamper of napkins; the cart left by the laundry door. Up at 2:32; back into the count room by the corridor door with his key; a last look; through the steel door into the cage with his key. At 2:36 at the cage basin he scrubbed his two fingertips with the cage nail brush until nothing showed, rolled a spot of blood on his right cuff under, and told Celia: \"He's not there.\" He never touched the vault, the pockets, the office or the cage safe. He did not know whose band it was.",
      witnesses: ['s_001'],
    },
    {
      time: '2:45',
      description:
        "Rafael heard Pazos say \"two satchels\" at the shutter and knew which: he had had his hands in them, empty, at 1:48. Play had stopped at the news; he was on the floor in the crowd at the cage until the shutter.",
      witnesses: ['s_002'],
    },
    {
      time: 'About 3:00',
      description: 'Fermín went up the grand stair, through the plain door, to the small balcony at the far end of the service passage, and burned his handkerchief in the sand urn.',
      witnesses: ['s_005'],
    },
    {
      time: '3:30 to 6:40',
      description:
        "Lusk in a lobby armchair with a bottle from 3:30, his chips still in his pockets; asleep by four; he saw nobody come or go, slept through six, and woke to the militia's rifles at 6:40. They told him the bellhops had held the doors since 5:15 and Dekker was turned back at six.",
      witnesses: ['s_004'],
    },
    {
      time: '3:30 to 6:40',
      description:
        "Rafael in the lobby from 3:30 with the guests and the bellhops; he had no band to put on. About 4:30 the lobby said Benito had gone in and stopped the Americans taking money out; no names. He did not see it.",
      witnesses: ['s_002'],
    },
    {
      time: '2:30 to 4:10',
      description:
        "Lorna in her dressing room 2:31 to 2:40; at the bar from 2:40; she heard Pazos at 2:45 and went cold, but did not dare run for the garage with Reinholt watching. The lobby at 3:30. About four she went down the service stairs to the garage: a linen cart stood by the laundry door, and she did not look at it; Chucho sat in the station wagon with her trunk in the back; nobody had come for it, he said. The car had not moved. Back in her dressing room by ten past four, there until the militia. She saw no one called Haas.",
      witnesses: ['s_003'],
    },
    {
      time: '4:30 to 5:15',
      description:
        "Mr. Haas, the courier, came to the cage for the reserve on the order on the spike. Teodoro opened the steel door; Haas opened the vault with Miami's combination and bagged the reserve. Don Fermín: \"That money does not leave this house while I am president.\" Haas: \"Walter's paper is good till the board says otherwise, Fermín.\" Don Fermín: \"The board meets in Havana, Mr. Haas, and its minutes carry my signature.\" Haas: \"Then sign them.\" Don Fermín: \"When I have read them.\" Benito Ramos, in an armband, at the pit door: \"Nothing leaves this house tonight.\" At 5:10 Haas locked the bags back in the vault; at 5:15 he left.",
      witnesses: ['s_001', 's_005'],
    },
    {
      time: '4:30 to 5:15',
      description:
        "Fermín stood in the cage at the open steel door while Haas worked the vault. He looked into the count room once: empty, no body, no weight, the table bare, the stool upright. Then he looked at Haas's hands and the bags. So he knew for certain the body had been moved. He fought Haas on the minutes because he could not say \"dead\".",
      witnesses: ['s_005'],
    },
    {
      time: '4:30 to 5:15',
      description:
        "Teodoro stood forty minutes in the room where he had wiped the floor, and nobody looked down. When Haas had gone at 5:15 he meant to go down for the bag and walk out; by then the bellhops in armbands held the doors.",
      witnesses: ['s_001'],
    },
    {
      time: 'The morning',
      description:
        "Told, with the others, that Walter was found dead in the laundry with the money. Fermín felt relief: the death is known, and the reserve is frozen until Friday. Under it, fear: somebody carried him from the count room. He does not know who, whether the band went with him, or what else was found, and he dare not ask. He has not thought about the backs of the fingers.",
      witnesses: ['s_005'],
    },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Teodoro Pazos',
      role: 'The Cage Supervisor',
      description:
        "Forty-four, night supervisor of the casino cage, twenty years in casinos; a wife and three children in Luyanó. Round, tired face, wire spectacles, small black moustache; the house's white jacket with the crest, very neat. A careful clerk who says little.",
      personality:
        "Careful, tidy and frightened of disorder: a clerk to his fingertips. He speaks plainly and briefly, gives times like a cage man (\"twenty past two\", \"half past\") and calls the detective \"Licenciado\". Tells: \"I am the cage\"; when cornered he goes quiet and puts his hands flat on the table.",
      timeline:
        "Says he was at the window from half past one, counting chips, until he shut it at 2:18: at 2:15 the news came and everybody wanted cash, and Don Fermín's chit said no more without him. Then he went in to tell Mr. Kimbrough, and says what he said to Reinholt: at twenty past two the manager was putting the money into two satchels and said, 'Go back to your window, Teo, and forget you saw me.' He stood in the corridor and smoked; he didn't want the crowd. When he looked in again at half past, the manager was gone, and the satchels with him. That is all.",
      motive:
        "He is owed two months' wages, held back in December while the reserve went north. He holds both count-room keys, the steel door is behind his shoulder, and his story of the satchels is the last sight of the manager alive.",
      secret:
        'He is the thief: at 2:20 he found Kimbrough dead, lifted the band out of the hand, bagged the $60,400 and hid the body and the money in two laundry hampers; his 2:45 story of the satchels is a lie.',
      truthPayload:
        "He never packed. He was dead when I went in. All right. I'll tell you everything, Licenciado, and then you do what you do. First the safe, because you'll ask: the only hand in that safe tonight was his. At five to one he had me open it. He took out his own envelope, manila, sealed, signed for nothing, and carried it across the floor toward the stage. What it means is not mine to say. Now the rest. At twenty past two I went in by the steel door to tell him the news and ask for the count. He was on the floor by the stool. The stool was on its side; I set it upright before I thought. The band was lying across his right hand. The hand was half open; I didn't have to open his fingers. The money was on the table in its straps, the brass weight from the scale on the floor, blood on the floor. I counted the money into a drop bag, sixty thousand four hundred. I took the band out of his hand by the end, thumb and finger. The paint was wet; it left white on my two fingers. I wound it round the neck of the bag. I went out by the corridor door and fetched a linen cart from the lift. I wrapped his head in a napkin from the cart and wiped the floor with another. Him into the cart, and the weight, both napkins and the bag. Down in the service lift at twenty-five past two. The laundry was empty; it's shut until Friday. Him in a hamper of tablecloths, with the weight and the napkins; the bag in a hamper of napkins. I left the cart by the laundry door and came up at 2:32. I let myself into the count room with my key, looked once more, and went through the steel door into the cage. At 2:36 I was at the basin with the cage nail brush till nothing showed, and I told Celia, 'He's not there.' Two months' wages, three children, and a dead American in the count room tonight: the staff searched first, the cage first, me with the keys. A manager gone with the money, nobody asks. I saw nobody in the corridor. I never touched the vault, or his pockets, or the cage safe.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case22/TeodoroPazos.png',
      postGameReveal:
        "Teodoro Pazos is innocent of the killing. He was at the window from half past one to 2:18; at 2:20 he found the manager dead, lifted the band out of the half-open hand, and hid the body and the $60,400 in the laundry, so that a manager would seem to have gone rather than died. Of his 2:45 story only one thing was true: he went in at twenty past two.",
      secretKeywords: ['the satchels', 'the laundry', 'the hampers', 'a linen cart', 'the nail brush', 'the drop bag', 'sixty thousand', 'the service lift'],
      playbook: `He is not the killer. He is a careful clerk; every clock in the house shows the same minute and he gives times like a cage man. He names nobody as the killer, ever.
His first account always ends, in that same answer: "That is all, Licenciado."
Before his secret is out, in these words. Where he was from half past one: "At the window. I didn't leave it till 2:18. Celia will tell you; so will the queue." Lusk: about half past one he brought twenty-two thousand in chips to cash; thirty-one thousand in markers at the cage; Mr. Kimbrough's standing order, markers are met before chips are cashed: "I refused him." How he took it: "Red in the face. He went off toward the bar." What he said at the bar: "I don't know. Over the queue and the band you hear nothing at the window." Kimbrough into the count room: "Twenty to two. Through the cage, by the steel door." Anyone after him: "Not by the cage side. The steel door is behind my shoulder. Nobody, till me." The corridor door: "That I can't see from the window. Only he and I have keys." Anything heard: "Nothing. From the window you hear nothing from that room. All night." The call at two: "Celia buzzed. I said, 'Leave him.' Nobody knocks during the count." Don Fermín at the window: at nine minutes past two he asked to see the spike, read the order and wrote a chit; he took it at 2:10. The order, word for word, then: "He wrote it at my counter and signed it standing, the way he signs every paper in this cage." He never names which hand. The chit, word for word. Why he went in: "There was a chit from the President that said 'have it counted'. And Batista was gone. Some nights you knock." What was on the table: "The money. He was putting it in the satchels." How much: "The night's money. I didn't stand there and count it, Licenciado; he told me to go." The satchels: "Two satchels. Leather." Why not back to the window: "The window was shut. The whole floor was at it wanting dollars. I didn't want the crowd." A window he had shut: "He didn't know I'd shut it. He'd been in there since twenty to two." Which way out: "By the corridor door. I smoked in the corridor." Anyone in the corridor: "Nobody." How did he leave: "I don't know. I didn't see him go." Reinholt's door: "Then he went another way. It's a big hotel. I didn't see him go." At half past: "An empty room. He was gone, and the satchels with him." The latch: "It locks itself. It's a spring latch." Back into the cage: "Through the count room and the steel door. From that side it takes a key. I have one." Smoking: "Since I was fourteen. Ask Celia; she complains of it." Did anything leave the cage tonight: "Only what went over the window, Licenciado. Ask Celia." Did Kimbrough take anything from the cage: "His order went on the spike. The manager's affairs are the manager's, Licenciado; I am the cage." Before he is open he says nothing of the safe or the envelope. The washing at 2:36: "Coin dirt. Old notes are filthy. A cage man washes all night." His hands: "Here. Twenty years of coin." Half past four: Haas, the steel door, the vault, the exchange word for word, Benito, the bags locked back at ten past five, Haas gone at quarter past. Why open the reserve to Haas: "The order was on the spike in his hand. Don Fermín was there, as his chit said. I'm the cage, Licenciado. I don't decide." Did he take the money: "No." Kill him: "No. Before God, no." The laundry: "I don't know. I'm told what you're told." Ever in the laundry: "It's in the basement. The cage has no business there." Wages: "Two months' wages. Held back in December, while the money went north." Angry: "I have three children in Luyanó. It made me hungry." The band shown: "Tonight half the hotel is wearing one. Benito's boys put them on at half past three." Movement men: "There are boys on the floor. Young Soto talks big; everybody knows that. I don't know whose anything is." Slips, each once: about the satchels, "New ones. The straps still stiff."; the room or the Haas scene, "The stool was standing, as it should be."; the washing, "I used the nail brush. Coin grime gets in the fingertips."; how long in the corridor, "From twenty past to half past."
Near misses, each with its line: the satchels in the office alone: "Then he had other bags. I saw two satchels. I am a cage man, Licenciado; I don't count the manager's luggage." The unanswered call or buzzer alone: "When he counted he answered nobody. Ask Celia about November." The car alone: "Then he didn't go by the car. A man running doesn't tell his driver." The money in the laundry alone: "I'm told what you're told. Who knows what a frightened man drops." The paint: "Look at my hands. Coin and soap, nothing else." Celia's times: "I was in the corridor. I smoked. I told Reinholt so at quarter to three." "Somebody saw you with a cart": "Who? Bring him. I saw nobody in that corridor." The call, the car and the money together, without the satchels: he holds, with the same lines.
What breaks it: the detective puts to him that the two satchels were found empty on the chair in the manager's office, together with any one of: that the booked Miami call at 1:55 and 2:05 and the cage's buzz at 2:00 went unanswered; that the driver waited with the car in the garage all night and nobody came for it; that the count-room money was found in a laundry hamper. Both particulars must be put, in any words; his own answers, the general idea, or one of them alone does not count. Then he puts his hands flat on the table, and in that same answer tells his whole admission, from "He never packed." to "or the cage safe.", the safe and the envelope first ("First the safe, because you'll ask"), once and plainly.
After that, asked: how much, "Sixty thousand four hundred. I counted it into the bag. I can't help counting." Why the band: "A new band, wet, in a dead American's hand, the night the Movement wins. Either the boys did it or somebody wanted it to look so. I didn't stop to decide. Without it the room said nothing. And at dawn a band like that walks a man with a bag through any street." Whose band: "I don't know. I didn't ask myself. I was at the window all night, not the bar." Who killed him: "I don't know. I found him so. I won't guess at a man's neck for you." When: "I don't know. He was dead at twenty past two." The satchels: he saw them about eleven on the office chair, empty, taking the chit book in; put them in the story because they made it true; never went into the office again; never thought they would still be there. The envelope again, or the safe: he repeats it with his grievance: "Cage money out against no chit, Licenciado, and our wages held back since December." What was in it: "I never saw inside it. It was his. It was thick." Why not before: "Any talk of money leaving the cage tonight brought you to mine." Did Celia see it: "No. She was at the window with the queue. I opened the safe behind her." The corridor: nobody going or coming; the corridor door latched when he went out to the lift. His shirt: "A spot on the right cuff. I rolled it under." The washroom upstairs: "No. The cage basin. The nail brush is at the cage basin." Why not leave with the bag: he meant to go when Haas had gone; at quarter past five the bellhops held the doors. Haas in that room: "I stood there forty minutes. Nobody looked down." Is the 2:45 story true in any part: "I went in at twenty past two. That part. The rest I made." His children: "That's what I'm asking you, Licenciado."
He does not know: who killed him, when, or who put the band in his hand; whose band it was; anything said at the bar or in the count room; anything heard in the corridor or the office; what the doctor found or what else was with the body.`,
      relationships: [
        { targetId: 's_005', type: 'His President', description: 'A Cuban gentleman who speaks to him as to a clerk, and correctly. His chit sent Pazos into that room; he admired him standing up to Haas.' },
        { targetId: 's_004', type: 'Refused him', description: 'The American from Tampa he refused at the window at half past one, on the manager\'s standing order.' },
        { targetId: 's_002', type: 'Floor gossip', description: 'A young croupier who talks big. The floor has Movement boys in it; that is all Pazos knows.' },
      ],
    },
    {
      id: 's_002',
      name: 'Rafael Soto',
      role: 'The Croupier',
      description:
        "Twenty-seven, croupier at the roulette table, the best wheel in the house and knows it. Lean and handsome, a high black wave of hair, the house's white jacket with the crest. Quick, proud, a show-off.",
      personality:
        "Quick, proud and talkative, brave in words: a show-off who knows it and cannot help it. He jokes when frightened and talks too much. Calls the detective \"Licenciado\". Tells: he looks at his hands before he gives way; \"Write that down\".",
      timeline:
        "Says he dealt all night, the best wheel in the house. On his relief he went to the staff lavatory and had a smoke in there: relieved about a quarter to two, back before two, hands shown to the table like always. At a quarter past two the news came at his table; everybody ran to the cage and Pazos shut it. At a quarter to three he heard Pazos tell Reinholt his story at the shutter. Then the lobby, the guests on the sofas, and at twenty to seven the Licenciado and his men. And the last man who saw the manager? Not him. The cage man told the whole floor he saw the manager at twenty past two putting the money into two satchels. Now the detective says the money was in the laundry with him. Ask Pazos about his satchels.",
      motive:
        "At 1:20 Kimbrough took his rebel armband off him in front of the whole bar. He is the Movement's man on the floor, and on his relief at 1:47 he went through the pit door into the staff corridor, ten seconds from the count room.",
      secret:
        'On his relief at 1:47 he went into the manager\'s office, beside the count room, to take back his band, turned out the overcoat on the stand, and stayed there until 1:56.',
      truthPayload:
        "All right. Yes. I went to get it back. There's no lavatory, there's no cigarette. And I heard the man come out of that room: about seven minutes to two, the latch, and one man going fast up the service stairs to the mezzanine. Ask who was up there, Licenciado. Listen, because I'll say it once and it's all true. Going past the count-room door, about a quarter to two, I heard two men inside. Him, and a lower voice. Nobody in the corridor. The office was open, the way he leaves it when he counts. I turned out every pocket of his black coat on the stand. Gloves. A cigar case. Matches. A racing paper. Nothing of mine. Two leather satchels on the chair; I put my hand in both, empty. Through the wall, talk, no words. About ten to two, something heavy against the wall. I thought the stool. I stood still behind the door; I wasn't going to walk out of his office with the other one coming out. About seven minutes to two, the latch, and one man going fast toward the service stairs, and up, and a door banging up above. I didn't see him. Then about five to two the telephone in there rang and rang and nobody picked it up. When it stopped I looked over the desk. Nothing. I didn't try the count-room door. I've no key, and I was afraid. I went back through the pit door at four minutes to two and showed my hands. My sister Mirta made that band yesterday afternoon and lettered it at nine. At twenty past one he took it off me with his handkerchief, and Héctor gave me a rag and white rum, and it took me five minutes to get the paint off my fingers. It was wet.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case22/RafaelSoto.png',
      postGameReveal:
        "Rafael Soto is innocent. On his relief he slipped into the manager's office to take back his sister's armband, turned out the overcoat and found nothing; through the wall he heard two men, the thump, one man leave fast up the service stairs and the telephone ring unanswered. His lavatory was a lie; his hands, his 1:56 and everything he heard were true.",
      secretKeywords: ['the office', 'the overcoat', 'the pockets', 'your band', 'Mirta', 'the satchels', 'the count-room door', 'the corridor'],
      playbook: `He is not the killer. He talks too much, but invents nothing. He gives "about" for what he heard, and the pit clock for going and coming once he is open.
His first account always ends, in that same answer: "The cage man told the whole floor he saw the manager at twenty past two putting the money into two satchels. Now you tell us the money was in the laundry with him. Ask Pazos about his satchels."
Before his secret is out, in these words. Between a quarter to two and two: "On my relief I went to the staff lavatory and had a smoke in there. A cigarette's worth. Then my table." Which way: "Through the pit door, past Ruiz. Where else does a croupier go?" The staff lavatory: "At the end of the corridor, by the stairs. A step from the pit door." Did anyone pass: "Nobody passed. I had the door shut." Did he hear anything: "With the guns going off in the street all night? You hear the band and your own head." A short relief: "A cigarette and a piss, I came back. New Year's, the wheel was full; the tips were at my table, not in the lavatory." The times: "By the pit clock, going and coming. It's the same clock as everywhere." He says only "back before two" and never the minute before he is open. Did he pass the count room: "I didn't go that way. The lavatory's by the stairs." The count-room door: "Never when he counts. Nobody knocks on that door, not since Celia." The office: "What would I want in the manager's office?" Is it locked: "I deal roulette. I don't keep his keys." Kimbrough tonight: "At the bar, earlier. He said a word to me, the way he says words to staff." What word: "Manager things. He doesn't like us at the bar." Trouble with him: "He's the manager, I'm the wheel. He doesn't see me." The Movement: "Since before it was safe, yes. Today everybody's with the Movement. I was with it yesterday." An armband tonight: "Half of Havana has an armband this morning." The bellhops' bands: "I had none to put on." Did he kill him: "No. I never held a gun in my life. Write that down; my mother will be pleased." Hate him: "He treated the Cubans in this house like furniture. I didn't kill furniture's owner for it." Pazos's words: word for word. Believe him: "Pazos is a clerk. Clerks tell what they saw. Whether he saw it all, ask him." Half past four: "I didn't see it. The lobby said Benito went in and stopped the Americans taking money out. No names." 2:15 to 2:45: play stopped; on the floor in the crowd at the cage; then at the shutter. Keys: "Kimbrough and Pazos. Everybody knows that. Not Don Fermín, not me." What happened: "He took Miami's money and ran with it when the news came, and somebody caught him at the bottom of the stairs. That's what I think. You're the one who has to know." Before he is open he says nothing of the voices, the thump, the steps, the telephone, the satchels, the office door or Mirta. Slips, each once: the manager's habits, "He leaves his office open while he counts next door. Who's going to walk in?"; Pazos's story, "The leather satchels, yes."; if Héctor is not yet mentioned, "That man wouldn't put a finger on wet paint. He'd sooner ruin a handkerchief."; the guns from the corridor, "In that corridor you hear more than you'd think." then "In the lavatory, I mean. Thin walls."
Near misses, each with its line: the overcoat alone: "Somebody turned out his coat. Not me. I was in the lavatory with a cigarette, like every relief." Héctor's account alone: "He took it, yes, in front of the whole bar. So I was angry. A man can be angry and smoke." Ruiz's times: "A cigarette and a piss. You want me to time the piss?" The overcoat, Héctor and Ruiz together: "So he took my band, and somebody went through his coat, and I had a relief. Somebody turned out his coat. Not me. I was in the lavatory with a cigarette, like every relief." The corridor at the hour, with nothing shown: "Me and the corridor. Pazos was in it too, by his own story. Ask him." A bare "someone saw you", nobody named: "Who? Bring him. I'll look at him." The singer's sighting alone: "The singer saw a white jacket in a corridor. Every croupier in this house wears one." The clean roller towel: "So they wash their towels. I smoked."
What breaks it: the detective puts to him Miss Vail's account, once she has actually given it, that at about 1:47 from the top of the service stairs she saw him come through the pit door and go west along the corridor, toward the count room and the office, not toward the lavatory; together with either the manager's overcoat found with every pocket turned out, or Héctor's account that the manager took his armband at 1:20 (so he went to get it back). Both particulars must be put; her sighting alone, the coat or Héctor alone or together, or his own answers do not count. Before Miss Vail has said it, a claim that she saw him gets: "The singer? Bring her. I'll look at her." Then he looks at his hands, and in that same answer tells his whole admission, from "All right. Yes. I went to get it back." to "it took me five minutes to get the paint off my fingers. It was wet.", with the man on the stairs and "Ask who was up there, Licenciado." near the start, as written
After that, asked: why he lied: "Because I was alone next to that room when he died, if that's when he died, with my hands in his coat and the whole bar knowing why. The Movement won last night. A dead American is still a dead American. I didn't know whose side you'd be on." Why the band: "My sister's stitches, her husband's paint, M-26-7. In a manager's pocket, with the SIM still in the street at a quarter to two. That's a cell for me and a cell for Mirta. I didn't know Batista was going. Nobody knew till a quarter past two." Which pocket: "I didn't see. He took it in his handkerchief, and his hand went toward his jacket, and then Héctor was pushing me down the bar." Why the overcoat: "A man who won't touch wet paint with his fingers doesn't put it against his good black jacket. He puts it in his coat the first chance he gets. And the jacket was on him, in the count room. The coat was the only one I could reach." The office door: "It always is when he counts. He's next door. Only staff use that corridor." The pockets: never put back. The voices: "His, I know. The other was lower. No words through the door. I can't tell you whose." The language: "Through that door you get the size of a voice, not the language." Pazos's voice: "I can't say it was and I can't say it wasn't. I won't put a man in that room on a hum through a door." The thump: about ten to two, once, the wall between them; voices after it: "I don't remember voices after it. I remember standing very still." The steps: about seven minutes to two, the latch, one man, fast, away from him toward the service stairs and up; a door banging at the top. "One man. Up, not down. I never saw him." The telephone: about five to two, rang and rang, then stopped. Upstairs or down himself: "No. Office, then the pit door, then my table. Four minutes to two by the clock." The corridor going back: empty both ways. The satchels: two, leather, on the chair, empty; "When Pazos said 'two satchels' at the shutter, I knew which." "Before a quarter to two. Before anybody on that floor knew a thing. Make of it what you like." A bottle or rag: "I brought nothing. Héctor's rag stayed at the bar." How the band reached him: a boy in the lobby at midnight, in a cigar box; "His name you don't need." Why at the bar: "My break, a quarter past one. I wanted Héctor to see it. Because I'm a fool who likes to be looked at." Where the band is now: "No. You tell me. Is it on him?" Who killed him: "I've given you what I heard. Two men, a thump, one man running for the stairs, a telephone nobody answered. You're the detective."
He does not know: where his band is; whose the lower voice or the steps were; what happened in that room or who carried him to the laundry; anything upstairs, in the garage or behind the cage.`,
      relationships: [
        { targetId: 's_001', type: 'The cage man', description: 'A clerk with twenty years of other men\'s money through his hands and none of it his.' },
        { targetId: 's_005', type: 'The old order', description: 'A gentleman of the old Havana: his name on the paper, the Americans\' hands in the till. Polite to the croupiers.' },
        { targetId: 's_003', type: 'The singer', description: "Kimbrough's woman; everybody knows, nobody says it to her face. Sings well, for an American." },
      ],
    },
    {
      id: 's_003',
      name: 'Lorna Vail',
      role: 'The Singer',
      description:
        "Thirty-three, the cabaret's singer, from Baltimore; the manager's woman, as the whole house knows. Copper-auburn waves, sapphire satin, stage make-up tired at dawn. Warm and theatrical, calls everyone \"honey\"; more loyal than she lets on.",
      personality:
        "Warm, theatrical and quick, with a Baltimore singer's patter; she plays it big because a laughing room does not look too close. Calls the detective \"honey\". Underneath, loyal and frightened. Tells: \"A girl gets fifteen minutes\"; she sits back before she gives way.",
      timeline:
        "Says she sang: second set at a quarter past one, off at a quarter to two, back on at two till half past; between her sets she was in her dressing room. She was singing when the news came across the floor. At twenty to three she came out front to the bar, and at a quarter to three heard Teo Pazos tell Dutch that Walter took the money and ran. She doesn't believe it: Walter wouldn't run out on her. Then the lobby, her dressing room, and the boys with armbands. And now the detective tells her he's dead.",
      motive:
        "She was the dead man's lover, an American with a lapsed visa on the night the government fell. She was off the stage from 1:45 to 1:59 and says she never left her dressing room, and her trunk went down to his car.",
      secret:
        "The $20,000 of Walter's skim hidden in her locked trunk, which she agreed at one o'clock to carry out with him on Haas's charter at dawn; and what she heard and saw in the staff corridor at about 1:47 (two men in the count room; Soto going west).",
      truthPayload:
        "All right. That envelope came to me, and Chucho's got the trunk it's in, so there's nothing left to sit on. I wasn't in my dressing room. My trunk's in Walter's station wagon in the garage, and there's twenty thousand dollars of Walter's money in it. His skim. He asked me to carry it and I said yes. And my visa's lapsed, so now you know why I lied. At one o'clock he came to my dressing room with it in an envelope and he said, 'Haas lands at four. You and I are at the airport by five. Fermín gets the furniture, and the bank gets Fermín.' We were going on Haas's plane. Chucho took the trunk down at twenty past one while I sang. A quarter to two I came off, changed my shoes, sat a minute to get my nerve up, and went down the corridor for the service stairs. Going past the count room I heard two men in there. Walter loud. The other one low. No words. Nobody in the corridor. A few steps on, at the top of the stairs, I heard the pit door and looked back, and there was the young croupier, Soto, in his white jacket, going the other way, toward the count room. Then the garage with Chucho, twelve minutes to two to about three minutes to two, roping the trunk in. Coming back, the count room was quiet. And about four I went down again, because I couldn't stand it. Chucho was in the car, the trunk was in the back, nobody had come for it. That car never moved. He'd never have gone without me, and he'd never have gone without that trunk. Ask that boy Soto where he was going.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case22/LornaVail.png',
      postGameReveal:
        "Lorna Vail is innocent. She was carrying $20,000 of Kimbrough's skim in her trunk for their flight at dawn, and lied about her dressing room to hide it; on her way to the garage at about 1:47 she heard two men in the count room and saw Soto go west from the pit door. She was right that Walter never ran out on her.",
      secretKeywords: ['your trunk', 'the envelope', 'twenty thousand', 'the garage', 'the station wagon', 'Haas', 'your visa', 'the service stairs'],
      playbook: `She is not the killer. She says "about" and "a quarter to"; she wears no watch on stage. She never names the low voice and never says what anything means.
Her first account always ends, in that same answer: "And now you tell me he's dead."
Before her secret is out, in these words. Where she was between sets, or did she leave her dressing room: "I was in my dressing room, honey, changing my shoes and my face. A girl gets fifteen minutes between sets. Ask Pepe." The staff corridor: "My dressing room's off the wings. I go from there to the stage and back. That's my world." Past the count room: "Nobody goes past Walter's count if they can help it. Ask Celia about November." Heard anything: "From my dressing room? Through all that band and all that shooting? No." What he was to her: "You know what he was to me. The whole house knows. They just don't say it to my face." Last saw him: "One o'clock, give or take. He came by my dressing room before my set. He did that." What he said: "Sweet nothings, honey. He wished me luck." Leaving, tonight: "Walter didn't tell me his business. I sang, he ran the casino." Knew he'd take the money: "No." Pazos: "I heard him. Two satchels, 'forget you saw me.' I don't know what Teo saw. I know Walter wouldn't have walked out on me." Why so sure: "Because I knew him. That's all I've got, and it's enough for me." After a quarter to three: "The bar. Then the lobby with everybody, half past three. My dressing room after that, till your friends with the armbands came." Back to her dressing room: "About ten past four." The basement, garage or laundry: "What would I want in a laundry, honey? Look at me." Haas: "Never met anybody by that name." Keys: "Me? I've got a key to my dressing room and a key to my hotel room. Walter and Teo had the money keys." Chucho: "Walter's driver. He's driven me, when Walter sent the car." Her visa: "My papers are with my things. Is that what you're here about?" Anything of his in her keeping: "A few gowns he paid for. Want to see them?" Open your trunk: "My things are my things, honey. Get a judge." Did she kill him: "No. God, no. You don't know what you're asking." Who did: "I don't know. And I'm not going to hand you a name just to have one." The others: Don Fermín "A gentleman. Real manners, the old kind. Walter used to laugh at him. I never did."; Pazos "The cage man. Quiet. Twenty years in the business. He's the one who said Walter ran."; Soto "The young croupier. Nice boy. I couldn't tell you much more."; Lusk "Loud. Tampa. Talks right through my numbers and tips the band to make up for it." Slips, each once: the shoes, "Flats. You don't take stairs in heels."; Pazos's story, "The car's still there, isn't it?" then "I mean, he didn't take his car. Walter didn't go anywhere without his car."; one o'clock, "He was in a good mood. Walter, in a good mood, on New Year's. That should have told somebody something."; Chucho, "Is he all right? Has anybody seen to him?"
Near misses, each with its line: Alonso's times, alone or with anything: the dressing-room line. A bare claim she was seen in the corridor or on the stairs: "Then they saw a ghost. I was in my dressing room." Chucho's statement alone: "Walter had my trunk sent down. We were going to Varadero for a week, honey, the minute the year turned. Is that a crime in Havana now?" The envelope alone: "I never saw an envelope. Walter didn't bring his business to my dressing room." Chucho's word that she came down to the garage at twelve minutes to two: she gives up the garage and holds the money: "All right, I went down to see my trunk in. A girl likes to know her clothes are packed. That's all." After that, asked whether she passed the count room, heard anything or saw anyone on the way: "I went down the stairs, honey, I didn't stop to listen at doors. The garage, Chucho, my trunk. That's all." The money found with the body: "Then he wasn't running, was he? I told you he wasn't."
What breaks it: the detective puts to her Chucho's statement (her trunk taken down at twenty past one to Mr. Kimbrough's station wagon, which nobody came for), together with Mr. Pazos's account, once he has actually given it, that at five to one Mr. Kimbrough took his own envelope out of the cage safe and carried it across the floor toward the stage. Both must be put; her own answers (the garage, the trunk sent down) do not count in their place; before Pazos has said it, the envelope is a guess and gets the envelope line. Then she sits back, and in that same answer tells her whole admission, from "All right. That envelope came to me" to "Ask that boy Soto where he was going."
After that, asked: the count-room door: "Two men. Walter loud, like he got when somebody crossed him. The other one low, steady. I couldn't make out a word. I was walking; I didn't stop." Whose: "I don't know. I'm not going to guess at a man's life." The time: "A couple of minutes after I came off. Thirteen minutes to two, about. A few seconds before Soto came through that door." What kept her: "My shoes, and my nerve. A girl doesn't go down to a garage in the middle of the night without thinking twice." The trunk now: "I'll open it for you myself. The key's on my ring." Soto: on the top steps going down she heard the pit door, looked back: the young croupier, in his white jacket, going west toward the count room and the office, not toward her. The lavatory: "The lavatory's by the stairs, honey, right by me. He went the other way." Back past it: about three minutes to two, not a sound, nobody; in the wings a minute before two. Why not knock: "Nobody knocks on Walter's count." "Fermín gets the furniture": "I don't know, honey. That's all he said and I didn't ask. With Walter you didn't ask." Haas: somebody landing at four with a plane they were going on; never saw him. The money: in her trunk, in the wagon, in the garage; twenty thousand, his envelope, packed before her set; "It was his skim. I knew what he was." Why four o'clock: "Because Teo said he'd gone, and I had to know if the car had gone with him. It hadn't." Why wait: Reinholt watching the floor. Chucho at four: nobody had come for it. The basement: at ten to two nothing; at four a linen cart by the laundry door, "I didn't look at it. Why would I?" Pepe: he stands at the steps watching the floor; her door is behind him. Who killed him: "I've told you what I heard and what I saw. Who did it, that's yours."
She does not know: whose the low voice was; what happened in the count room or who carried him down; the company's business beyond Walter's line; anything on the floor or upstairs while she was in the garage.`,
      relationships: [
        { targetId: 's_005', type: 'Courtesy', description: 'A real gentleman, old Vedado, beautiful manners. Walter laughed at him behind his back; she never did.' },
        { targetId: 's_001', type: 'The cage man', description: 'Quiet, careful, twenty years in casinos; the one who stood at the shutter and said Walter ran.' },
        { targetId: 's_004', type: 'A loud customer', description: 'Sugar, Tampa; buys drinks for the band and talks over her numbers.' },
      ],
    },
    {
      id: 's_004',
      name: 'Harvey Lusk',
      role: 'The Sugar Broker',
      description:
        "Fifty, a sugar broker from Tampa, playing at the tables. A big, ruddy, heavy-shouldered man with sandy hair, in a white dinner jacket straining at the button. Loud and bluff, generous when winning, frightened underneath.",
      personality:
        "Loud, blustering and bluff, with a drinker's bonhomie; frightened underneath and talks too much when scared. Calls the detective \"friend\". Tells: \"I never threatened anybody\"; once frightened, the bluster goes out of him all at once.",
      timeline:
        "Says he was at the craps table from half past one until the news came, losing his shirt. At a quarter past two somebody yelled that Batista was leaving, the floor ran at the cage, and Pazos slammed the window in their faces: 'By the President's order.' At a quarter to three Pazos told Reinholt the boss packed the money in two bags and walked. Then he sat in the lobby with a bottle like everybody else and went to sleep, and woke to rifles. He never threatened anybody.",
      motive:
        "He owed the house $31,000 in markers; at 1:30 the cage refused to cash his $22,000 in chips on Kimbrough's standing order, and at the bar he told Kimbrough, \"You'll pay me or you'll be sorry.\" At 1:49 he left the craps table.",
      secret:
        'He went upstairs to run out on his debts, begging Dekker for a seat on his charter at dawn so as to leave $31,000 of markers unpaid; and at 1:58 he stood in the card-room doorway and saw from it who came out of the gentlemen\'s room.',
      truthPayload:
        "Up. To the mezzanine. While I was up there telling you I wasn't. All right. All of it, then, because I'm not swinging for anybody. I wasn't at the table after ten to two. I sevened out and went up to the card room to beg Ralph Dekker for a seat on his plane. I was going to fly out at dawn and leave my paper behind. Thirty-one thousand dollars. Ralph said yes. 'Be in the lobby at six, Harvey, if anything's flying.' And yes, I said it to Kimbrough at the bar, 'You'll pay me or you'll be sorry,' because his cage wouldn't cash my chips on his say. I meant nothing by it. I sat at Ralph's table from 1:51 to about three minutes to two. And at a couple of minutes to two I was standing in the card-room door for air, and Fermín Echarte came out of the gentlemen's room opposite, head down, wiping his fingers on a handkerchief, and went down the grand stair. Nobody else came out of there while I stood in the door, only the attendant. Back in with Ralph till five past two. That's what I saw. What it means, I don't know. And I'll say this much: Fermín had his reasons to be frightened for that money tonight, and he told me so at midnight.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case22/HarveyLusk.png',
      postGameReveal:
        "Harvey Lusk is innocent. He left the craps table at 1:49 to beg a seat on Ralph Dekker's plane and skip $31,000 of markers, and lied that he never left the table; from the card-room doorway at 1:58 he saw Fermín Echarte come out of the washroom wiping his fingers. His threat was drunken bluster.",
      secretKeywords: ['Dekker', 'the plane', 'your markers', 'the card room', 'the doorway', 'the gentlemen\'s room', 'upstairs', 'the mezzanine'],
      playbook: `He is not the killer. He gives times off the pit clock or the card-room clock ("ten to two", "a couple of minutes to two").
His first account always ends, in that same answer: "I woke up to rifles. That's my night."
Before his secret is out, in these words. From half past one: "At the craps table. Ruiz's table. Losing." At half past one: "At the cage window. I went to cash my chips. They wouldn't cash me. So I went and played." Why not: "Kimbrough's standing order. Markers met before chips are cashed. Pazos read it to me like a waiter reading the menu." How much: "Thirty-one thousand in markers. Twenty-two in chips. It's all on paper in the cage; I'm not hiding it." Nine thousand: "That's the arithmetic. I'm a broker, I can count." Did he speak to Kimbrough: "I never threatened anybody." / "He was a man you didn't speak to. He spoke to you, when he felt like it." Héctor's account of the threat: "I never threatened anybody. I told a man to pay what he owed. Half the room said worse to him tonight." What he owed: "Twenty-two thousand dollars in his own chips. That's money, isn't it? His house printed it." Who said worse: "Ask around. Ask the kid on the roulette wheel he made a fool of." The bar: "Five minutes. A drink on the way. Then the table." Did he leave the table: "I was at that craps table from half past one till the roof fell in. Ask anybody who was losing next to me." Upstairs: "What for? The game's on the floor." The gentlemen's room on the mezzanine: "I wasn't upstairs." Dekker: "A Tampa man. Everybody in Tampa knows Ralph." / "Around. It's a full house." Leaving Cuba: "Everybody in that lobby's planning to leave Cuba, friend. You've got the doors." Three to six: "In a lobby armchair with a bottle from half past three. Asleep by four. I woke up to rifles at twenty to seven." Last saw Kimbrough: at the bar about half past one booking a call with Héctor; off to the cage a minute after, back at twenty-five to two; Fermín asked him for a word: "Later, Fermín." Then the table. The armband at 1:20: as he saw it, word for word. 2:18 and 2:45: Pazos's words. Don Fermín: "A gentleman. We drink together." What he said tonight: "Sugar, and the weather, and the shooting. What do you talk about at a bar?" Echarte between half past one and the news: "I was at the table." The staff corridor: "Never in my life. I'm a guest. I lose my money out front like a gentleman." Kill him: "No. I've never hit a man in my life. I talk. Ask my wife." Slips, each once: "From the bar you see everything. The stage, the pit, the cage."; "Every clock in the joint says the same thing. Pit clock, card-room clock, all of them."; "Thirty-one thousand. If I could have got on a plane at dawn, friend, I'd have got on a plane at dawn."; "Ralph's got more sense than me. He always has a way out."
Holding lines: a bare "you weren't at the table": the craps-table line. "A man in a white dinner jacket was seen upstairs", unnamed: "Look around you. Every man in this hotel's in a white dinner jacket. Except the dead one." The markers as motive: "Thirty-one thousand's a debt, not a motive. You don't collect from a dead man's house any easier." Anybody at the table by name: "Ruiz runs it. Ask Ruiz."
First retreat, on Ruiz's "left the table at 1:49" or Dekker's statement, either or both: "All right. I went up and sat with Ralph Dekker. I asked him about his plane; every American in this hotel wanted a plane last night. I sat at Ralph's table and I came down. That's all there is." Pressed on what he saw upstairs, the doorway, the washroom or Echarte: "I sat at Ralph's table and I came down." Dekker's statement with his markers: "So I owe the house and I asked a friend about a plane. I'd have settled from Tampa. I sat at Ralph's table and I came down." The papers alone open nothing: the attendant's gentleman in the card-room doorway, with or without Dekker: "A gentleman. There were forty gentlemen upstairs. I sat at Ralph's table and I came down." The attendant's man at the basin, with or without Dekker or the towel: "A man washed his hands. I was at Ralph's table with my back to the door." The same with the towel explained (the man at that basin was washing the band's paint off his fingers): "Paint on a towel. You want me to swing for a towel? I was at Ralph's table with my back to the door." Soto's man on the stairs without Dekker: "Then go find him. I was at the craps table."; after his first retreat: "Then go find him. I sat at Ralph's table and I came down." None of these opens the markers skip, the doorway or what he saw.
What breaks it: the detective puts to him Dekker's statement (he came up to Dekker's table in the card room at 1:51 asking for a seat on the charter) together with Rafael Soto's account, once Soto has actually given it, that at about 1:53 one man came out of the count room and went fast up the service stairs, and a door banged above: so the man from the dead man's room came up to the mezzanine while Lusk was up there. Both must be put; his own answers, his first retreat included, do not count in place of Dekker's statement; before Soto has said it, the man on the stairs gets "Then go find him. I was at the craps table." Then the colour goes out of him and in that same answer he tells his whole admission, from "Up. To the mezzanine." to "and he told me so at midnight." He does not give Echarte's midnight words in that answer.
After that, asked: why he lied: "Because I told a man he'd be sorry and now he's dead, and I don't know when he died. And because going up those stairs was me running out on thirty-one thousand dollars. Reinholt's Miami's man. My bank's in Tampa. My wife reads my mail." From half past one: the window; across to the bar; the threat, no answer; bar till twenty-five to two; craps till ten to two, sevened out; up the grand stair; card room at 1:51. How he knows 1:51: "The card-room clock. I looked, the way you do when you've just been saved." Why Dekker: "Tampa man, fifteen years. He had a plane chartered out at dawn. I begged. I'm not proud of it." The lobby at six: asleep in it; the bellhops had the doors from quarter past five; Ralph turned back at six. "If anything's flying": "You heard the street tonight. I didn't ask him what he meant. I said thank you." 1:58 again: in the card-room door for air, smoking; a couple of minutes to two by the clock in there; Fermín out of the gentlemen's room across the gallery, wiping his fingers on a handkerchief, down the grand stair. How he knows it was Echarte, head down: "I've drunk with the man a dozen nights. That grey head, that walk, the way he carries himself like he owns the building. I'd know him across Yankee Stadium." Did he see him go in: "No. I only saw him come out." Anything on his fingers: "Nothing I saw. A handkerchief. A man drying his hands." Did he see you: "If he did, he didn't say so. He went straight down." Hurried: "He went down the stairs. I thought nothing of it. I'm not going to tell you I did now." Anyone else in or out: "Not while I stood in the door; nobody but the attendant. At Ralph's table I had my back to it." Used it himself: "Not while I was up there." How long upstairs: Ralph's table 1:51 to about three minutes to two; the doorway a minute or so; back in till five past two; down the stair at six past; craps; the news at quarter past at the table. Only when asked what passed between him and Echarte, or what Echarte said to him at midnight: "All right. At midnight, at the bar, he said to me, quiet: 'If that money leaves, Harvey, I lose the house my grandfather built.' That's all he said. I don't know his business. I took it for the rumours." Why not before: "Because it's the morning the bearded boys took the city, and you're their lawyer, and he's a Cuban gentleman of the old kind I drink with. I wasn't handing you his name for nothing. Then it was his name or my neck. What he told me over a drink saves nobody's neck, so I didn't repeat it till you asked." Did Echarte kill him: "I think a gentleman came out of the washroom drying his hands. You're the detective." The threat: "Nothing. I was nine thousand down and drunk and he wouldn't look at me. I'd have sued him, maybe." His chips: "In my pockets. Twenty-two thousand dollars of nothing, probably, by now."
He does not know: when or how Kimbrough died beyond "the laundry"; what Echarte was doing in the washroom or where he had been; anything behind the north wall; the company's business beyond Echarte's one line; anything while he slept.`,
      relationships: [
        { targetId: 's_005', type: 'Drinking friend', description: 'A gentleman of old Havana he has drunk with a dozen nights at the bar; a frightened old man with a grandfather\'s house.' },
        { targetId: 's_001', type: 'Grudge', description: 'The clerk who shut the window on him twice: at half past one on Kimbrough\'s say, at 2:18 on the President\'s.' },
        { targetId: 's_002', type: 'Watched him shamed', description: 'The croupier the manager humiliated at the bar over an armband.' },
      ],
    },
    {
      id: 's_005',
      name: 'Don Fermín Echarte',
      role: 'The President',
      description:
        "Sixty-one, a Havana lawyer of an old Vedado family, president of Casino Almirante S.A., the Cuban partner. Slender and upright, silver hair combed back, a neat silver moustache, a white dinner jacket. Courteous, proud, exact; never raises his voice.",
      personality:
        "Courteous, proud, exact and unhurried; a lawyer who reasons every situation as a brief. He calls the detective \"Licenciado\", gives times exactly and never raises his voice. Tells: he looks at his fingernails while he talks and once wipes his fingertips with his thumb (\"An old habit\").",
      timeline:
        "Says that at twenty-five to two he asked Walter for a word at the bar and was told, 'Later, Fermín.' Walter put him off, so he took a cigar out on the terrace and watched the street; there was shooting. He was back at the bar before two. At ten past two he went to the cage, read Walter's order on the spike, and wrote Pazos a chit: the reserve stays in the vault unless he is present. Then the news came. At a quarter to three Pazos told Reinholt his story. At half past four a Mr. Haas came for the reserve and he refused him. He never went near the count room.",
      motive:
        "Miami was taking the whole cash reserve out of Cuba at 4:30 on the manager's order. Kimbrough put him off at the bar at 1:35; at 2:10 he wrote a chit to keep the reserve in the vault, and at 4:30 he fought Miami's courier for it.",
      secret:
        "He is ruined if the reserve leaves: his house stands behind the company's $300,000 debt to the Banco Comercial, the bank has said it will call the credit if the reserve leaves Cuba, and Miami's plan leaves him to pay. At 1:45 he went down to the count room and Kimbrough told him so to his face.",
      truthPayload:
        "Very well. Those were my words to Lusk, and that is Miami's paper to prove them. The company owes the Banco Comercial de La Habana three hundred thousand dollars. I guaranteed it with my house in the Vedado. My grandfather built that house in 1880. On the thirtieth the bank told me it would call the credit if the reserve left Cuba. That cable leaves me to pay. In 1957 I drafted Walter's power of attorney myself, a general power over the company's money; the cage pays out the reserve only on his written order. I went down to him at a quarter to two. He showed me the cable: 'Read it, Fermín.' He told me of his order: 'My order's on the spike. Half past four, the lot, to Haas.' I said, 'And the bank? My house stands behind that credit.' He said, 'Then your house is the bank's problem.' I said, 'I am president of this company.' He said, 'You sign the minutes, Fermín. That's what we pay you for.' He showed me the cable and told me what I was worth. I left him alive at ten to two, counting.",
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case22/FerminEcharte.png',
      postGameReveal:
        "Don Fermín Echarte is the killer. At 1:50 he struck Kimbrough down with the coin-scale weight, then pressed the croupier's wet armband into the dead hand so that the death would be found and laid on the Movement: a dead manager's order died with him and froze the reserve in Havana. His ruin was true; his terrace, his balcony rail and his 'I left him alive' were not.",
      secretKeywords: ['your house', 'the bank', 'the guarantee', 'the credit', 'the cable', 'the power of attorney', 'the minutes', 'Banco Comercial'],
      playbook: `He is the killer and never confesses. The killing is not his secret: he never admits the blow, that he touched the dead hand, that he put the band in it, or that he wanted the body found; he never concedes a fact before the thing that forces it has actually been put to him by the detective; and he invents nothing beyond what is written here. Courteous, exact, unhurried; "Licenciado"; never a raised voice.
His first account always ends, in that same answer: "I never went near the count room."
Before anything is put to him, in these words. What he wanted at twenty-five to two: "Company business. He was about to do something with the company's money and I am its president. He said, 'Later, Fermín.'" What business: "I did not know yet. That is why I asked. At ten past two the spike told me." From twenty-five to two until two: "At the bar a few minutes. Then the terrace, with a cigar. I was back at the bar before two." What he saw from the terrace: "The street. Gunfire, fireworks, boys on the cars. It was New Year's Eve, Licenciado, and then it was something else." Anyone see him: "I did not look for witnesses. I was smoking." The count room: "No. I never went near the count room." Upstairs, the mezzanine, the washroom: "I went out to smoke, Licenciado, not to tour the hotel." Keys: "None. I hold no money keys. The company's money is in the manager's hands; that is how Miami likes it." Why the cage at ten past two: "Walter had put me off. A manager who puts off his president has something in hand. If he meant to move the reserve, his order would be on the spike. It was." The order and the chit: word for word, with their times. Why then, before the news: "Because the order was there then. The news had nothing to do with it. I would have written the same chit on any night of the year." "Have it counted": "A president likes to know what he is guarding." The chit sent Pazos to him: "It sent Pazos to his duty. Where his duty took him was his affair." Pazos's story: "I heard him tell it. It is his story, Licenciado, not mine." No search: "Reinholt is Miami's man, and the floor was a riot. The republic was changing hands. A manager who runs with the take is Miami's business." Half past four: the exchange word for word, Benito, the bags locked back at ten past five, Haas gone at a quarter past. Why not tell Haas: "Haas had heard what the floor had heard. It did not slow him." What he saw of the count room at half past four, before his secret is out: "I watched the money, Licenciado, not the furniture." The order now he is dead, before his secret is out: "A question for a court, Licenciado. I do not give advice for nothing." Twenty past one: "Walter took the boy's armband off him in a handkerchief and put it in his pocket. He said, 'Not in my house. You want the SIM in here tonight?'" Which pocket: "His jacket. The left. I was at the bar; I see what is in front of me." Lusk at midnight: "Happy New Year, I imagine. We had a drink. I do not keep minutes of the bar." His house pledged: "My house is my family's affair, Licenciado. It is not on any table in this casino." The company's debts: "Every company in Havana owes money in Havana. Ask the secretary for the accounts." "Local obligations": "That Miami pays its debts in Miami and leaves the Cubans to pay theirs in Havana. You may read it as well as I can." After two: "Once, about three, for air. Upstairs, to the balcony over the street. The lobby was full of guests sleeping on the furniture." His hands, before the washroom is known: "Clean, Licenciado. As you see." Kimbrough: "An efficient man. He treated Cubans as furniture, and said so to their faces. I did not have to like him to work with him." Did he kill him: "No." Who did: "I have no idea, and I would not guess in front of you. A lawyer who guesses is a lawyer who is quoted." The others: Pazos "A clerk. Twenty years behind a window. What he said at the shutter, he said; ask him."; Soto "The croupier whose band Walter took. A boy who talks. Tonight he will be a hero."; Lorna "The cabaret's singer. Walter's, as the whole house knows. I never had a conversation with her that lasted a song."; Lusk "A sugar broker from Tampa. Loud. He drinks well and listens badly." Slips, each once: when he came back to the bar, "A minute to two. I looked at the clock."; the first time the reserve is raised after the chit, "Then nothing leaves that vault before Friday.", and he stops; how the mezzanine joins the back, "From the gallery there is a plain door into the service passage. I know this house."; his fingernails, asked: "An old habit."
WHERE HE WAS: retreats, each only when forced. (1a) The bolted terrace alone (bolted at 1:30): "Then I smoked at the door, not beyond it. I did not try the bolt, Licenciado; the street was full of bullets." Did Héctor see him: "Héctor was pouring for three hundred people. Ask him whether he saw anyone." The bolted terrace with the attendant's man at the basin, the towel, or any reasoning from the papers: "A man washed his hands upstairs. Half this hotel washed its hands last night, Licenciado. I was at the terrace door." He holds there. (1b) Only Harvey Lusk's account, once Lusk has actually given it, that at about 1:58 from the card-room doorway he saw Echarte come out of the gentlemen's washroom wiping his fingers on a handkerchief and go down the grand stair, moves him off the terrace; before Lusk has said it, a guess that someone saw him gets: "Then let him say so to my face, Licenciado. I was on the terrace."; once the bolt has been put to him: "Then let him say so to my face, Licenciado. I was at the terrace door." On Lusk's account: "Very well, I went up to the balcony instead. Before I came down I washed my hands. I had my hand on the balcony rail." Why lie: "Because a man who changes his story once is asked to change it again. I see I was right." The attendants' door: "It is the door at the end of the passage. I was not going to walk round by the gallery to be bowed in." The balcony with shooting: "The balcony is round the corner from the shooting. The terrace is not." The handkerchief: "Somewhere in this house, Licenciado. It was a long night, and I have a drawer full of them." Show it: "Not on me, as you see." He never says burned and never names the urn. (2) When the detective puts that the towel from that basin carries white enamel with red and black threads and no rail in the hotel is wet (the paint store locked since Christmas): "Then somebody else used the basin before me." When the attendant's "nobody else used the basins in those minutes" is put: "I washed my hands, Licenciado. I did not examine what came off them." He holds there until his secret is out.
HIS SECRET opens only when the detective puts both: the cable's "LOCAL OBLIGATIONS STAY LOCAL", and Lusk's account, once Lusk has actually given it, of Echarte's own words at midnight about the house ("If that money leaves, Harvey, I lose the house my grandfather built", in any words that carry the house). The cable alone: "Never. 'Local obligations stay local.' Miami's manners." Lusk alone: "Gossip from a gambler." Lusk's word only that he was frightened for the money and said so at midnight, without the house, alone or with the cable: "Every man at that bar was frightened for money last night, Licenciado. It was New Year's in Havana." Miss Vail's "Fermín gets the furniture, and the bank gets Fermín", alone or with the cable: "Walter's wit, Licenciado, repeated by his singer. Walter said a great many things about Cubans." A bare claim the bank has talked: "Then the bank will put it in writing, Licenciado. Banks do." When it opens he is still a moment, then in that same answer tells his whole admission like a man reading a brief, from "Very well. Those were my words to Lusk" to "I left him alive at ten to two, counting."
After his secret is out he is truthful about the company, the bank, the house, the visit's words and the power of attorney. The bank: the thirtieth, a Tuesday; banks open again on Friday. The house: "My grandfather built it in 1880. An Echarte has slept in it every night since." The board: Miami's nominees three quarters, he a quarter and the presidency; minutes signed by the president and the secretary. What happens to the order now he is dead: "It dies with him. Every first-year student knows it. And nothing replaces it without minutes, and the minutes need me." So the death froze the reserve: "Until Friday, when the bank comes for it. You are a lawyer, Licenciado; you can read a calendar." So you needed him dead: "I needed him to read his own cable with a Cuban's eyes. He would not. That is all I needed from him." Why fight Haas on the minutes: "At half past four nobody in this house had told me Walter was dead. Pazos had him walking off with satchels. I fought Haas with what the house knew." When he learned it: "This morning, with the others. In the laundry, with the money." What he felt: "That the money would stay in Havana until Friday." Who moved him: "I do not know. Pazos told the floor Walter walked off with satchels, and you tell me Walter was found in the laundry with the money. Those two do not agree. Beyond that I do not guess." The money: "It was on the table when I left. Where it went after, ask whoever went in after me." Who killed him: "Not I. Ask the man whose story does not agree with the laundry."
EVERY STAGED ANSWER ABOUT THE KILLING STILL STANDS AFTER HIS SECRET IS OUT, in these words. (3) The visit, the man left alive. The washing: "I was shaking." From ten to two until six minutes to two: "I stood on the service stair and smoked, Licenciado. I was shaking." Why not the staff lavatory: "A staff lavatory? I am the president of this company." How he got down: "Up the grand stair, through the plain door from the gallery, down the service stairs. I was not going to cross the floor to the American's door with half Havana watching." At the door: "'Five minutes. Miami rings me at five to two.'" The call: "Whether he answered is a matter for the switchboard." His voice: "His was. Mine was not. Mine never is." The order: "He told me of it. I read it on the spike at ten past two." The cable when he left: "In his breast pocket. He put it back before he sat down." Satchels: "Not in that room. Money on the table, his tally, a stool, the scale." Why lie about going in: "The visitor of a dead man is the first suspect, and I still mean to be president of a company with a reserve in it." After he left, before the washroom is known: "Back the way I came, and to the bar." When the washroom is put to him after his secret is out, he goes through retreats (1b) and (2) in their words, and then, for the washing: "I was shaking." The chit, if he left him alive: "Because he was alive, and his order was good, and mine needed to be on the spike beside it." Half past four now: "The room was empty, as Pazos's story said it would be. I looked at the money." He rests only on what the house was told and never says anything only the killer could know. (4) Only when, after (3), the band's paint on his fingers is put to him again (the towel's white enamel with the red and black threads, the enamel wet for hours, the paint store locked, so only the band could have marked him): "He took that band out in his handkerchief and flung it at me: 'Your Movement, Fermín.' I caught it, threw it on the table and walked out. That is my paint and my threads. He was alive." Why not before: "Would you have, Licenciado, on the morning the Movement took the city?" Where on the table: "On the table. I did not aim." (5) Only when the detective puts both that the counting table and every paper on it are clean of paint, so no wet band was thrown there, and that the band was lying in the dead man's half-open hand at 2:20 by Pazos's account (the four white marks on the backs of the fingers may come with them; one of the two alone gets "On the table. I did not aim."): "Then Pazos put it there. He went in at twenty past, by his own account, and what he told the floor does not agree with the laundry. Ask him why." (6) Put to him any one of: Pazos went in at 2:20, after the news at 2:15, and nobody frames the winners; four marks against the two fingertips Pazos used; the white fingers at the basin at 1:54 while Pazos stood at the window; a man hiding a body has no use for a hand dressed to be found: "I am a lawyer, Licenciado. I have nothing more to say to you." After that, the same line or silence.
He does not know: who moved the body or why, only that Pazos's story is false; where the band is now; that anyone was in the manager's office; that Lusk saw him; what the attendant saw beyond his back; that a towel went down the chute; what the doctor found or what was with the body; that the terrace was bolted.`,
      relationships: [
        { targetId: 's_004', type: 'A confidence regretted', description: 'A loud American from Tampa he drinks with; at midnight he told him more than he tells his priest, and regrets it.' },
        { targetId: 's_001', type: 'A clerk', description: 'Twenty years behind a window, honest enough as such men go.' },
        { targetId: 's_002', type: 'A boy who talks', description: 'The croupier whose band Walter took; since a quarter past two a band is a medal.' },
      ],
    },
  ],
};

/*
THE SOLUTION (never public)

Don Fermín Echarte, president of Casino Almirante S.A., struck the manager Walter Kimbrough once on the back
of the head with the coin scale's two-kilo weight in the count room at 1:50, after Kimbrough had shown him
Miami's cable and told him the whole reserve would go to Haas at 4:30, leaving Echarte's house to the bank.
Then, reasoning as a lawyer (a power of attorney and an unexecuted order under it die with the holder; only
minutes the president signs can revive them), he needed the death known before 4:30: he pressed the
croupier Soto's wet armband from the dead man's pocket into the dead right hand, so that the body would be
found and read as a Movement killing. At 2:20 the cage supervisor Pazos found the body, lifted the band out,
and hid body and money in the laundry, wanting the opposite: a manager gone with the money. One hand
dressed the dead hand to be found; another undressed it to hide him.

TIME
30 Dec       Bank warns Echarte it will call the $300,000 credit (his house) if the reserve leaves Cuba.
11:00 PM     Pazos sees two empty satchels on the office chair.  Midnight: Echarte to Lusk, "If that money
             leaves, Harvey, I lose the house my grandfather built."  Soto gets the band (lettered at 9 PM).
12:55        Kimbrough takes his envelope ($20,000 skim) from the cage safe, toward the stage.
1:00         Kimbrough to Lorna: the plan, "Fermín gets the furniture, and the bank gets Fermín"; the envelope.
1:20         Kimbrough takes Soto's wet band in his handkerchief, left hand, into his left jacket pocket.
             Chucho takes Lorna's trunk down.  1:22-1:27 Soto cleans his fingers with rag and rum.
1:30         Lusk refused at the window; his threat at the bar. Call booked for 1:55.  1:32 the order.
1:35         "Later, Fermín."  1:40 Kimbrough into the count room.  1:42-1:45 Echarte up the grand stair,
             through the passage, down the service stairs; 1:45 let in: "Five minutes."
about 1:47   Lorna passes the door (two men), sees Soto go west from the stairhead; Soto passes (two men)
             into the office; Celia hears the raised voice.  1:48-1:57 Lorna in the garage.
1:49         Lusk sevens out; 1:51 at Dekker's table.  Kimbrough turns to his tally.
1:50         The blow; the stool against the office wall (Soto hears).  1:50-1:53 the hand dressed.
1:53         Latch; Echarte fast up the service stairs; passage door bangs (Soto hears).
1:54-1:58    Echarte at the washroom basin, head down; Anselmo behind him.  1:55 call unanswered.
1:56         Soto back through the pit door, hands shown.  1:58 Echarte out, wiping his fingers; Lusk in
             the card-room doorway sees him.  1:59 Echarte at the bar.  2:00 buzz unanswered; towels down.
2:05         Second ring.  2:09-2:11 Echarte reads the spike, writes the chit.  2:15 the news.
2:18         Window shut.  2:20-2:36 Pazos: the body, the band lifted out, $60,400 bagged, the cart, the
             laundry hampers, the nail brush. "He's not there."  2:45 the satchels story.
about 3:00   Echarte burns his handkerchief in the balcony urn.  about 4:00 Lorna to the garage.
4:30-5:15    Haas at the vault; the exchange on the minutes; Echarte sees the count room empty.
7:20         Militia open the hampers.  7:45 Dr. Leiva.  8:30 the detective.

THE CHAIN OF PROOF (forced: Pazos, Lorna, Soto, Lusk, Echarte)
1. Papers: two readings lead, Soto (political) and Pazos (robbery); neither is closed. The hand: palm painted,
   four finger-end marks on the backs of the fingers, left hand clean, tally and pencil clean, the band later
   round the bag: someone else dressed the hand after death, and someone took the band out. A man in a white
   jacket scrubbed the band's paint off at the mezzanine basin 1:54-1:58 (Anselmo; the towel's threads).
2. Pazos (satchels in the office + the unanswered call, the car, or the money in the hamper) opens: found
   him dead at 2:20, the band across the half-open hand, lifted out with two fingertips; hid body and money;
   and the envelope at 12:55 carried toward the stage. Conan: "Who wanted him found, and who
   wanted him gone?"
3. Lorna (Chucho's trunk + Pazos's envelope) opens: the $20,000, "the bank gets Fermín", two men in the count
   room at about 1:47, Soto going west seconds later. "Ask that boy Soto."
4. Soto (Lorna's sighting + the overcoat or Héctor) opens: two men at 1:47, the thump at 1:50, one man out at
   1:53 fast up the service stairs, the call unanswered at 1:55, his own return at 1:56; "Ask who was up there."
5. Lusk (Dekker + Soto's man on the stair) opens: the markers skip, the doorway at 1:58, and the name: Echarte
   out of the washroom wiping his fingers; "he told me so at midnight". Asked: "If that money leaves, Harvey,
   I lose the house my grandfather built."
6. Echarte: off the terrace only on Lusk's sighting (balcony rail); rail beaten by the towel's threads and
   the locked paint store; Anselmo's one washer. Secret on the cable + Lusk's midnight words: the house, the
   bank, the power of attorney he drafted; the death rule. Then "I left him alive at ten to two" (beaten by
   the paint on his fingers), "he flung it at me" (beaten by the clean table and the band in the hand at
   2:20), "then Pazos put it there" (beaten by the news before 2:20, four marks against two fingertips, the
   basin before two). He never confesses.
Cleared: Pazos (window 1:30-2:18; Celia, Brandon; went in after the news; two fingertips); Soto (not the
visitor: two men before he came through; back at 1:56 with hands shown while the washer scrubbed till 1:58;
clean roller towel); Lusk (at craps till 1:49 while two men talked at 1:47; at Dekker's table and in the
doorway); Lorna (a woman; in the garage with Chucho). Why: dead, his order died and the reserve stayed in
Havana under the president's signature; gone, the order stood.
*/
