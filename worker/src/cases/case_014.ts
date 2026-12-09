
import { Scenario } from '../types';

export const CASE_014: Scenario = {
  id: 'case_014',
  title: 'The Silent Wager',
  era: 'Venice, Shrove Tuesday 1756',
  difficulty: 'Medium',
  introText: `Venice, Shrove Tuesday 1756: the last night of Carnival. A Venetian noble may have no dealings with a foreign ambassador's household, on pain of death or exile.

At Count Zanardi's ball, Donna Lucrezia Balbi, a famous talker, wagered the Count's nephew five hundred zecchini a side that she could keep silent in a moretta, the strapless mask held by a button in the teeth, from nine until the first bell.

At nine she promised the room a story at midnight, and set the mask in her teeth herself. Nothing had passed her lips since half past four, and from nine three hundred guests watched them. At half past eleven she swayed, and her husband, the Senator, called five hundred more if she held. At the bell she let the mask fall; the nephew swept it up and kissed it. She opened her mouth to speak and fell without a sound. By twenty past twelve she was dead.

The watch has kept her husband, her cavaliere, the Contessa, the nephew and her maid in the house. At dawn an officer sealed her dressing room at Ca' Balbi.`,
  commonKnowledge:
    "Donna Lucrezia Balbi kept a moretta in her teeth from nine until the first bell at the Zanardi ball to win a wager of silence, fell speechless when she let it drop, and died at twenty past twelve; Dottor Bassi named monkshood. From half past four in the afternoon nothing passed her lips, and three hundred guests watched the mask all night.",
  summary:
    'Venice, 1756. The last night of Carnival: the greatest talker in Venice holds a moretta in her teeth for a wager of silence, and dies at the first bell.',
  tags: ['#Venice', '#Carnival', '#ImpossiblePoison'],
  crimeScene: {
    victimName: 'Donna Lucrezia Balbi',
    causeOfDeath: 'Poisoning by monkshood (Dottor Bassi: lips and tongue swollen and without feeling)',
    location: "The ballroom of Ca' Zanardi on the Grand Canal, at the foot of the third pillar",
    timeOfDeath: '12:20 AM',
    clues: [
      'The body, by the third pillar. Lips and tongue swollen and grey.',
      "The moretta. Horn button, bitten deep. Round its shank, a dull brown film, tacky to the glove, smelling faintly of brandy.",
      'Her fan, snapped at the guard.',
      'A glass of malvasia on a tray, untouched.',
      "Dottor Bassi's note: \"Monkshood. Began in the mouth, not the stomach; a little at a time, from something held there, over hours. Young Zanardi's lips without feeling at half past twelve.\"",
      'The wager paper: the mask to go to the stakeholder. Added at 11:30, in the Senator\'s words: "Five hundred more from my own purse to my wife, if she holds to the bell."',
      "The stakes purse, under the Contessa's seal. Opened on the detective's order: seven hundred zecchini, where the paper says a thousand.",
      'In her pocket: a door key, and a list of her debts: nine hundred zecchini, "due Ash Wednesday".',
      'In the Count\'s cabinet: a jar from the Golden Head: "Tincture of monkshood in brandy. For the joints," and a small brush.',
      "Her dressing table at Ca' Balbi. The lace cloth: clean, no hair powder; one small tacky brown spot smelling of brandy. Beside it, an old mask button bitten clean through.",
      "On the chair by the door: Grillo the mask-maker's ledger for the week. No work for the house of Balbi.",
    ],
    backgroundStory:
      "A week ago at the Ridotto, young Marcantonio Zanardi wagered five hundred zecchini a side that Donna Lucrezia Balbi could not keep silent in a moretta from nine until the first bell at the Zanardi ball; the Contessa Zanardi held the stakes. Lucrezia came with the mask case in her own lap. At nine she told the room, \"At midnight I shall have a story for you all worth more than five hundred zecchini,\" set the mask in her teeth herself and held it three hours before three hundred gloved guests; at half past eleven she swayed and lifted a hand to the mask, and her husband, the Senator, called five hundred more if she held. At the bell she let it fall, Marcantonio kissed it and cried that his lips had gone dead, and she died at twenty past twelve without a word. The Zanardi call the mask doctored and the wager void; her husband says she won. From half past four in the afternoon nothing passed her lips. Dottor Bassi found her lips and tongue swollen and without feeling and named monkshood; at half past twelve he found Marcantonio's lips without feeling too, and the Contessa showed him the mask: a dull, tacky brown film round the shank of the button. The Count's cabinet, where his gout liniment and its brush stand, opens off the ballroom. The watch has kept the whole party at Ca' Zanardi since one o'clock. At dawn the officer of the watch sealed Lucrezia's dressing room at Ca' Balbi as it stood, and sent to the Frezzeria for the week's ledger of Grillo the mask-maker, which he left on the chair by her dressing-room door. Carnival ends at the first bell of San Marco, at midnight, when everyone unmasks. Debts of honour from the faro tables fall due by Ash Wednesday morning. In Venice a noble may have no dealings with a foreign ambassador's household, on pain of death or exile.",
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case14/Crimescene.png',
  killerId: 's_001',
  // The cold open, told by the host of the ball in his own voice. He knows only
  // what is public and says nothing that points towards or away from anyone.
  host: {
    name: 'Count Lorenzo Zanardi',
    role: 'the host of the ball',
    manner:
      'Sixty, amiable and gouty, and a little deaf, so a little loud; courteous and rueful, and short of breath after a night with a dead guest under his chandeliers. An old Venetian nobleman telling a welcome visitor what he saw, kindly and plainly, stopping now and then for breath.',
  },
  opening: [
    {
      image: 'open/01-ball.png',
      caption: 'Venice, 1756. The last night of Carnival.',
      say: 'Come in, detective. Forgive my breath. Last night I gave a ball, the last of Carnival: three hundred guests.',
    },
    {
      image: 'open/02-moretta.png',
      caption: 'The wager: silence in a moretta.',
      say: 'They wagered that Donna Lucrezia Balbi, the greatest talker in Venice, could not keep silent in a moretta. The little black mask, held by a button in the teeth. Open your mouth, and it falls.',
    },
    {
      image: 'open/03-silence.png',
      caption: 'Nine until midnight. Not a word.',
      say: 'From nine until the first bell she held it. Three hundred of us watched her mouth. She took nothing, not a sip.',
    },
    {
      image: 'lineup',
      caption: 'Five who were closest to her.',
      say: 'Five were closest to her. Her husband. Her cavaliere. My wife, who held the stakes. My nephew, who bet against her. And her maid.',
    },
    {
      image: 'open/05-bell.png',
      caption: 'Midnight. The first bell.',
      say: 'At the first bell she let the mask fall and raised her arms. She opened her mouth. No sound came. She fell by my third pillar.',
    },
    {
      image: 'lineup',
      caption: 'Nobody has left the house.',
      say: 'By twenty past twelve she was dead. Poisoned, the doctor says. Nobody has left my house since. Find out how, detective. And who.',
    },
  ],
  // Two places to walk, both open from the start. Each hotspot is one exhibit;
  // its line carries that exhibit's facts and nothing more. Yaw and pitch are
  // measured on the finished panoramas.
  scenes: [
    {
      name: 'The ballroom',
      place: "the ballroom of Ca' Zanardi",
      still: 'Crimescene.png',
      panorama: 'scene/panorama.png',
      hspan: 360,
      vspan: 180,
      start: { yaw: -35, pitch: -12 },
      greeting: "Ca' Zanardi's ballroom, boss, the morning after, as the watch kept it. Tap what catches your eye, or ask me.",
      hotspots: [
        {
          clue: 0,
          yaw: -64,
          pitch: -40,
          label: 'By the third pillar',
          line: 'Donna Lucrezia, boss, where she fell. Look at her mouth: lips and tongue swollen, and grey.',
          photo: 'scene/clue-1.png',
        },
        {
          clue: 1,
          yaw: -81,
          pitch: 1,
          label: 'Black mask',
          line: "The moretta, boss. Button bitten deep. Round the shank, a dull brown film, tacky. Smells faintly of brandy.",
          photo: 'scene/clue-2.png',
        },
        {
          clue: 2,
          yaw: 23,
          pitch: -46,
          label: 'Broken fan',
          line: 'Her fan, boss. Snapped at the guard.',
          photo: 'scene/clue-3.png',
        },
        {
          clue: 3,
          yaw: 56,
          pitch: -20,
          label: 'Glass on a tray',
          line: 'Malvasia, boss. Untouched.',
          photo: 'scene/clue-4.png',
        },
        {
          clue: 4,
          yaw: 129,
          pitch: -11,
          label: "The doctor's note",
          line: "Bassi's note, boss. Monkshood, begun in the mouth, over hours. And young Zanardi's lips, dead at half past twelve.",
          photo: 'scene/clue-5.png',
        },
        {
          clue: 5,
          yaw: -126,
          pitch: -14,
          label: 'A signed paper',
          line: "The wager paper, boss. And what the Senator had added to it at half past eleven.",
          photo: 'scene/clue-6.png',
        },
        {
          clue: 6,
          yaw: 91,
          pitch: -22,
          label: 'Sealed purse',
          line: "The stakes purse, boss. Seven hundred inside. The paper says a thousand.",
          photo: 'scene/clue-7.png',
        },
        {
          clue: 7,
          yaw: -45,
          pitch: -66,
          label: 'Key and folded list',
          line: 'From her pocket, boss: a door key, and a list of her debts. Nine hundred, due Ash Wednesday.',
          photo: 'scene/clue-8.png',
        },
        {
          clue: 8,
          yaw: 101,
          pitch: -6,
          label: "The Count's cabinet",
          line: "The Count's cabinet, boss. A jar from the Golden Head, monkshood in brandy. And a small brush.",
          photo: 'scene/clue-9.png',
        },
      ],
      extras: [
        { name: 'The gilt chair by the third pillar', detail: 'Set out on its own for her, for the wager. Empty now. Nothing on it that helps us.' },
        { name: 'The ballroom itself', detail: 'A long hall of marble columns, a painted ceiling, Murano chandeliers with the candles burnt to stubs, gilt mirrors and chairs along the walls, a few dropped ribbons and petals on the floor. Three hundred people were here last night. Nothing in it that helps.' },
        { name: 'The windows', detail: 'Three tall arched windows at the far end, on the Grand Canal. Grey morning outside. Nothing about them that helps.' },
        { name: 'The way in and out', detail: "The hall runs to the stairs and the water gate on the Grand Canal. The night watch has had the house shut since one o'clock: nobody of the party has left." },
        { name: "The door to the Count's cabinet", detail: 'A tall cream and gilt panelled double door near the entrance end of the right wall, standing open. The cabinet is a small room of the Count\'s, where he keeps his gout liniment. Apart from the jar and the brush, nothing in it that helps.' },
        { name: "The Contessa's cabinet", detail: 'A little black-lacquer cabinet on legs by the left wall, its doors open. The Contessa kept the mask, the wager paper and the stakes in it under her seal until the watch had them laid out. Nothing else in it that helps.' },
        { name: 'The small walnut table and chair', detail: 'The watch set them out for the officer. Only the stakes purse on the table. Nothing else that helps.' },
      ],
    },
    {
      name: 'The dressing room',
      place: "Donna Lucrezia's dressing room at Ca' Balbi",
      still: 'Dressingroom.png',
      panorama: 'scene2/panorama.png',
      hspan: 360,
      vspan: 180,
      start: { yaw: -50, pitch: -12 },
      greeting: "Her dressing room at Ca' Balbi, boss. Sealed at dawn, just as it stood.",
      hotspots: [
        {
          clue: 9,
          yaw: -86,
          pitch: -33,
          label: 'Lace cloth',
          line: 'Her lace cloth, boss: no powder, one tacky brown spot that smells of brandy. And an old button, bitten through.',
          photo: 'scene2/clue-10.png',
        },
        {
          clue: 10,
          yaw: 127,
          pitch: -39,
          label: 'Ledger on the chair',
          line: "Grillo's ledger, boss, sent round by the watch. No work in it for the house of Balbi.",
          photo: 'scene2/clue-11.png',
        },
      ],
      extras: [
        { name: 'The door', detail: 'The only door, onto the passage. The officer of the watch sealed the room at dawn, as it stood.' },
        { name: 'The window', detail: 'One tall window, the shutters folded back, looking down on the canal three floors below. Nothing about it that helps.' },
        { name: 'The dressing table', detail: 'A tall gilt looking-glass, two silver candlesticks with half-burnt candles, a silver powder box, small pots and a scent bottle. Apart from the cloth and the old button, nothing on it that helps.' },
        { name: 'The stool, the wardrobe, the screen and the rug', detail: "A lady's things, tidy and in their places. Nothing that helps us." },
        { name: 'The passage outside', detail: 'It runs on to the rest of the house. The officer sealed only this room.' },
        { name: 'The chair by the door', detail: "The mask was said to have gone to Grillo's that afternoon for a new button, so the officer of the watch had the mask-maker's ledger fetched from his shop on the Frezzeria and left it here. Nothing else on it." },
      ],
    },
  ],
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    panels: [
      {
        image: 'finale/v5k8m-1.png',
        caption: 'Ten days before. French gold.',
        say: 'Ten days before the ball, Lucrezia found letters in her husband\'s desk. Senator Balbi supped in secret with a Frenchman who paid him. To her it was a joke. To him, it was the gallows.',
      },
      {
        image: 'finale/v5k8m-2.png',
        caption: 'Monday night. Too good a story.',
        say: 'He made the wager a moretta, to keep her mouth shut. But on Monday night, at her mirror, she told him she would tell the story anyway, at midnight.',
      },
      {
        image: 'finale/v5k8m-3.png',
        caption: '6:15 PM. "My hands."',
        say: 'At supper she said the mask was locked in her room. At a quarter past six he rose to paint his gouty hands, opened her door with his own key, and painted the button.',
      },
      {
        image: 'finale/v5k8m-4.png',
        caption: '11:30 PM. Five hundred more.',
        say: 'For three hours the poison worked from her mouth. At half past eleven she reached to take the mask out, and he paid her to keep it in.',
      },
      {
        image: 'finale/v5k8m-5.png',
        caption: 'Only one other key.',
        say: 'Her room was locked, and her key was in her pocket. Only one man held the other. Senator Alvise Balbi.',
      },
    ],
  },
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "Senator Alvise Balbi had sold the Senate's talk to a Frenchman to cover his card debts, and his wife found the letters. Money would not quiet her, and on Monday night she told him that win or lose she would tell it at midnight to the whole Zanardi ball, as a comedy. So he turned the wager he had shaped into the weapon. At a quarter past six on Shrove Tuesday he left the supper table on the true errand of painting his gouty knuckles, carried the brush to her locked dressing room, opened it with the one key besides hers, and coated the button of the moretta with his monkshood liniment. From nine she held it in her teeth before three hundred people; when she reached to take it out at half past eleven, he bid five hundred to keep it there. She died at 12:20 AM with her story untold.",
    victim: {
      who: "Donna Lucrezia Balbi, the Senator's wife and the greatest talker in Venice: quick, laughing, a high player at faro who owed the bankers nine hundred zecchini, due Ash Wednesday. Girolamo Dolfin had been her cavalier servente for six years and Zanetta was her maid. She could not keep a good story to herself. The file does not give her age.",
      perspective: "She saw Venice as an audience and its secrets as small change. Her husband's French suppers were to her a joke, and proof he had had gold while she was being dunned; he could not tell her the story would hang him, and nothing in the file shows she ever understood it. Young Zanardi was a boy to laugh at, the Contessa a proud woman whose emeralds she could mention when it suited her, Girolamo a cavaliere she meant to replace after Carnival. She guarded the mask against the other side of the wager, not against her own house.",
      emotions: "Delighted with herself all that last week: she practises daily, teases everyone and laughs at young Zanardi's bribe. At the ball the pleasure turns to strain and then to pain. At 10:30 PM she signs pain to Girolamo with her fan; at 11:30 PM she sways and reaches for the mask; about 11:45 PM the fan snaps in her fist. She holds all the same, out of pride, for the money, and because, as Girolamo read her signs, she thought the other side had put something on the button to make her spit it out.",
      motivations: "Nine hundred zecchini before her name was read out in every casino; the wager would pay them all. Above that, an audience: the whole room listening at midnight to a story only she could tell.",
      fears: "Being named in every casino and shut out of the tables on Ash Wednesday, and being cheated by the other side: she locked her door on the mask in case young Zanardi had bought her servants. The file shows no fear of her husband.",
      lastHours: "At noon on Shrove Tuesday, practising, she bites through the old button, and at 2:00 PM sends Zanetta out with the mask and a silver ducat for Grillo's. From 3:00 PM to 3:20 PM she receives the Contessa and answers her talk of paper with a word about the Zanardi emeralds. At 4:30 PM comes her toilette, chocolate from one pot with Girolamo, Monsieur Pascal and Zanetta; about five she tries the new button and finds it sits well. At 5:30 PM she sets the mask in her teeth and keeps it there through young Zanardi's call from 5:40 PM, takes it out at 5:55 PM to laugh at his two hundred, and at 5:57 PM locks it in her dressing room with the key in her pocket. At supper from 6:00 PM she eats nothing and says the mask is locked in her room. From 7:00 PM she plays patience in the salon. At 8:00 PM she unlocks her door, calls Zanetta's smell of brandy nonsense, and takes the mask case into her lap. At 8:30 PM Girolamo takes her to the ball, and she talks all the way. At 9:00 PM she promises the room a story and sets the mask in her teeth, with a small face as at a taste. At 10:30 PM she signs pain; at 11:00 PM she refuses the malvasia; at 11:30 PM she reaches for the mask and her husband's five hundred makes her keep it; about 11:45 PM her fan snaps. At 12:00 AM she lets the mask fall, opens her mouth and cannot speak. She dies at 12:20 AM.",
      holds: [
        { over: "s_001", what: "She had found the French letters and meant to tell Venice where he supped, which for a noble means death or exile. Between them too stood her nine hundred zecchini of debts, which he could not pay." },
        { over: "s_002", what: "She was his whole place in the world, and she had let him understand she would take someone younger after Carnival. On Monday she had also told him a story he was paid to carry, and he had sat on it." },
        { over: "s_003", what: "She knew the Zanardi emeralds were paste and the house ruined, and used it: at three that afternoon she answered the Contessa's request with 'Coin, my dear'. A won wager would have had the Contessa pay out a thousand from a purse that held seven hundred." },
        { over: "s_004", what: "She stood between him and five hundred zecchini of his uncle's rents. She had laughed at his bribe of two hundred and could tell anyone he had tried to buy her." },
        { over: "s_005", what: "She was Zanetta's mistress and her place. The silver ducat she gave for Grillo's, most of which Zanetta kept, is the small theft the maid lied to cover." },
      ],
    },
    evidence: [
      { meaning: "Monkshood that began in her mouth. Nothing passed her lips after the chocolate at half past four, and from nine the whole ball watched them, so the poison came from the one thing held there for three hours.", points: [] },
      { meaning: "The weapon. The film round the shank, where her teeth never reached, is the Senator's liniment as it dries: brown, tacky, smelling of brandy. Held in her mouth, the button gave the poison up slowly over the three hours.", points: ["s_001"] },
      { meaning: "Pain, not temper. It snapped in her fist about 11:45 PM, after she had signed pain to Girolamo at 10:30 PM; he saw both and called it nerves. It is also the fan Zanetta dropped at the Zanardi water gate at 8:45 PM, when her fingers were already dead.", points: ["s_002", "s_005"] },
      { meaning: "Young Zanardi's offer at 11:00 PM, refused. It shows she took nothing at the ball, so the poison was in no glass; it is only one more of his tries to make her open her mouth.", points: ["s_004"] },
      { meaning: "The method: a poison held in the mouth, working over hours. Young Zanardi's dead lips after he kissed the inside of the mask confirm it was the button, and the kiss speaks for him: a man who had painted it would not have put his mouth to it.", points: ["s_004"] },
      { meaning: "The Senator's offer at 11:30 PM: when the poison made her reach for the mask, he paid her to keep it in. The term that gives the mask to the stakeholder is why the Contessa kept it at 12:05 AM and refused it to him, so that it never went home with her body.", points: ["s_001", "s_003"] },
      { meaning: "The Contessa's secret, not the murder: three hundred taken on Monday for the musicians and the chandler. It is why she wanted the wager void and seized on a doctored mask; a motive to call it doctored, not proof she doctored it.", points: ["s_003"] },
      { meaning: "The key shows her door was locked by her and the key on her from 5:57 PM; the only other key to her rooms is on the Senator's watch chain. The debts are why she chose the wager over half her debts paid, and why her husband, who could not pay them, could offer her only a stake.", points: ["s_001"] },
      { meaning: "The false trail. The same liniment, bought on the Senator's advice last winter, in the house of the two people who needed her mouth open. But Zanetta's fingers were dead before the mask ever entered Ca' Zanardi, so the button was painted at Ca' Balbi, from the Senator's own jar, which stands in his locked closet at home.", points: ["s_003", "s_004", "s_001"] },
      { meaning: "Where it was done. The cloth was laid fresh at 5:30 PM, after the chocolate, so the brandy spot is not chocolate, whatever the Senator says: it is the drop that fell from his brush when he painted the button. The old button bitten through is the noon accident that sent the mask out for a new one.", points: ["s_001"] },
      { meaning: "The mask never went to Grillo's: Zanetta had the button fitted at a stall and kept the change. It is her lie, and it empties the Senator's theory that the poison was put on at a mask-maker's shop that afternoon.", points: ["s_005", "s_001"] },
    ],
    solution: {
      how: "His own monkshood liniment, from the closet only he can open, painted on the button of the moretta while it lay behind his wife's locked door. He rose from supper at 6:15 PM saying he must dress his hands, did so, then took the brush along the passage, let himself into her room with the key from his chain, coated the button, and locked up again. By eight the paint had become a dull film that still numbed whatever touched it, and the wager did the rest: three hours in her teeth before the whole ball, with his public bid of five hundred at 11:30 PM to stop her giving up early.",
      why: "She had found out that he took French gold at San Barnaba, and for a Venetian noble that is death or exile. Money had not quieted her and he had none left; on Monday night she told him she would tell it at midnight anyway, for the fun of it. He could not explain the danger to her without handing her a better story.",
      proof: [
        "Nothing passed her lips after half past four, yet the poison began in her mouth (exhibits 1 and 5): it came from the one thing held there, the button (exhibit 2).",
        "Young Zanardi kissed the inside of the mask and his lips went dead (exhibit 5): the button carried it.",
        "Zanetta's fingers were dead at the Zanardi water gate at 8:45 PM, before the mask had been inside that house, and Girolamo heard her say so before anyone spoke of poison. So it was done at Ca' Balbi by 8:00 PM, and the Count's jar (exhibit 9) is a false trail.",
        "From 5:30 PM to 5:55 PM she held the button in her teeth in front of young Zanardi and was well (Marcantonio, once pressed; Zanetta; Girolamo, from what she said in the gondola). It was clean then, so it was not done at any shop, and Grillo's ledger (exhibit 11) shows it never went to one. The spot on a cloth laid fresh at 5:30 PM (exhibit 10) puts the painting in her dressing room.",
        "At 5:57 PM she locked the mask in, and the key stayed in her pocket (exhibit 8; Zanetta; Girolamo; Marcantonio's account of her words). The only other key hangs on the Senator's watch chain (Zanetta, Girolamo, his own remarks).",
        "Between 5:57 PM and 8:00 PM one person went upstairs: the Senator, alone, for ten minutes from 6:15 PM, by his own account to paint his hands with the same liniment (his answers; Zanetta). At 8:00 PM the locked room smelt of brandy (Zanetta; Girolamo, repeating Lucrezia). His 'chocolate' fails, because the cloth was laid after the chocolate.",
        "He made the wager a moretta (Marcantonio), paid her to keep it in at 11:30 PM (exhibit 6), and asked for the mask at 12:05 AM before anyone had said poison.",
        "The reason comes from Zanetta's 'French gold' and 'San Barnaba' through the study door, Girolamo's account of the Monday story, and the Senator's own admission of the suppers once both words are put to him.",
        "The others are cleared. The Contessa was at Ca' Balbi only from 3:00 PM to 3:20 PM, with the mask out of the house, and did not touch it before 12:05 AM. Young Zanardi saw it only in her teeth or her hand, it was locked away after he left, and he kissed it. Girolamo left at 5:30 PM, before the clean practice, and came back when the case was in her lap. Zanetta had no key to the room or the closet, was never alone with the mask after it came out of her mistress's mouth, and named the smell of brandy herself.",
      ],
    },
    continuity: [
      "The author's notes, clearing the Contessa, say she never touched the mask at the ball; the timeline has her take it up in her handkerchief at 12:05 AM and show it to Bassi at 12:30 AM, and her post-game reveal says she never touched it until 12:05. The notes must mean before Lucrezia fell.",
      "The timeline has the Contessa keep purse and paper in the locked cabinet in her closet, the key on her chatelaine; the ballroom scene shows 'the Contessa's cabinet' by the ballroom's left wall as the one she kept mask, paper and stakes in. The file does not say whether it is the same cabinet, brought out for the ball.",
    ],
  },
  globalTimeline: [
    {
      time: 'Two years before',
      description:
        "Alvise Balbi loses heavily at cards. To cover it he meets M. de Vauclair, secretary to the French ambassador, on several nights at a private casino at San Barnaba, and takes gold from him for what is said in the Senate. All of it goes to his creditors. He has nothing now but the house, the silver, the name and his seat.",
      witnesses: ['s_001'],
    },
    {
      time: 'Two years before',
      description:
        "The house of Zanardi is ruined. The Contessa sells the real Zanardi emeralds to pay what cannot wait; the ones she wears are paste. Only she, the jeweller and Lucrezia Balbi know.",
      witnesses: ['s_003'],
    },
    {
      time: 'Six years, and some years before',
      description:
        "Girolamo Dolfin has been Lucrezia's cavalier servente for six years. He lives on what the Secretary of the State Inquisitors pays him for the talk of noble houses, and passes on some of what she tells him, never anything that could hang her. Some years ago she told him, laughing, that the Contessa Zanardi's emeralds are paste.",
      witnesses: ['s_002'],
    },
    {
      time: 'For years',
      description:
        "Ca' Balbi: the Senator paints his gouty knuckles with a brown liniment that smells of brandy. Lucrezia called it old man's paint, said it made him smell like a boatman, and would not have his painted hands near her. He keeps the jar in a closet upstairs; the closet has one key, his. He carries a key to every door in the house on his watch chain. Lucrezia has the only other key to her own rooms; the maid has none and waits to be let in. Her dressing room has one door, onto the passage, and a window on the canal three floors up. There is one staircase, and old Tonio the footman sits at the foot of it by the door.",
      witnesses: ['s_001', 's_002', 's_005'],
    },
    {
      time: 'Some time before',
      description:
        "Lucrezia once tried the Senator's liniment closet, hunting for hidden money, and could not get in. She laughed about it, and joked that her husband kept his paint locked up like the Doge's ring.",
      witnesses: ['s_002', 's_005'],
    },
    {
      time: 'For years',
      description: 'Zanetta hears the Senator curse, many times, that his fingers are dead for hours after he paints his knuckles.',
      witnesses: ['s_005'],
    },
    {
      time: 'For two winters',
      description:
        "Alvise's liniment comes from the apothecary at the Golden Head: monkshood root steeped in brandy, painted on with a small brush. Wet, it smells of brandy, and in a shut room the smell hangs for hours. In about an hour it dries to a dull brown film like varnish that never quite hardens, with a faint smell close to and little taste. On the skin the numbness lasts two or three hours; in the mouth it gives itself up slowly. The apothecary warned him: never taste it; a lick takes a man's speech before it takes his life.",
      witnesses: ['s_001'],
    },
    {
      time: 'Last winter',
      description:
        "Count Lorenzo Zanardi complains of his gout at his own table, and Senator Balbi sends him to the apothecary at the Golden Head. Since then a jar of the same liniment, with a small brush, has stood in the Count's cabinet off the ballroom, and the Senator uses the same remedy at home. The two old men compare their knuckles.",
      witnesses: ['s_001', 's_003', 's_004'],
    },
    {
      time: 'Last winter',
      description: "The label on the Count's jar reads: \"Tincture of monkshood in brandy. For the joints.\"",
      witnesses: ['s_001', 's_003'],
    },
    {
      time: 'Earlier in Carnival',
      description:
        "Marcantonio sees Cavaliere Dolfin come out of the door under the arcade where the Secretary of the State Inquisitors keeps his office. Dolfin has no rents and dresses better than Marcantonio does.",
      witnesses: ['s_004'],
    },
    {
      time: 'This Carnival',
      description:
        "Lucrezia owes nine hundred zecchini to the faro bankers, due by Ash Wednesday morning. Unpaid, she would be named in every casino and shut out. Her husband does not pay it. She lets Girolamo understand, with a look, that a lady should not grow old with the same cavaliere: after Carnival, someone younger.",
      witnesses: ['s_002'],
    },
    {
      time: 'Ten days before',
      description:
        "Hunting for money in her husband's desk, Lucrezia finds letters from a Frenchman fixing suppers at a casino at San Barnaba and naming sums. She comes to Alvise at night, delighted, with the letters in her hand. He burns them at the candle in front of her and tells her it was a private loan between gentlemen. She says: \"Then I shall tell Venice where you sup.\" He cannot tell her it would hang him.",
      witnesses: ['s_001'],
    },
    {
      time: 'Ten days before',
      description:
        "Through the study door Zanetta hears her mistress and the master quarrelling low. She catches \"French gold\", then \"San Barnaba\", then, loud and clear, \"then I shall tell\". She cannot make out his answer. Afterwards there is a smell of burnt paper.",
      witnesses: ['s_005'],
    },
    {
      time: 'A week before',
      description:
        "At the Ridotto, in a thick, noisy crowd, Marcantonio says loudly that nobody could silence Lucrezia Balbi for an hour. The Senator, face to face with him, laughs: \"Then wager on it. And make it the moretta, so there is no cheating.\" Marcantonio puts up five hundred zecchini against her.",
      witnesses: ['s_001', 's_004'],
    },
    {
      time: 'A week before',
      description:
        "Alvise could not pay Lucrezia's nine hundred zecchini of debts. He raised five hundred in coin on the family silver and put it in front of her: half her debts paid, or her stake in a wager that pays them all. At the Ridotto that stake becomes her five hundred, and he lays three hundred more on her in side bets, on his word, with no coin behind it. He hopes she will win, be satisfied, and be quiet; and the moretta keeps her mouth shut through the largest gathering of the season.",
      witnesses: ['s_001'],
    },
    {
      time: 'A week before',
      description:
        "At the Ridotto the Contessa Zanardi is called over from another table to hold the stakes; the wager is already agreed, the moretta already in it. She writes the terms on a paper and both sides sign.",
      witnesses: ['s_001', 's_003', 's_004'],
    },
    {
      time: 'A week before',
      description:
        "The terms, as all Venice knows them: five hundred zecchini a side; Donna Lucrezia to keep silent in a moretta from nine until the first bell at the Zanardi ball; she loses if the mask leaves her mouth; the Contessa Zanardi holds the stakes and the paper and afterwards takes the mask, so that it can be seen there was no strap or gum. Half of Venice lays side bets.",
      witnesses: ['all'],
    },
    {
      time: 'A week before',
      description:
        "The Contessa receives a thousand zecchini in coin, five hundred from Marcantonio and five hundred for Lucrezia counted out by the Senator, writes the receipt of a thousand on the wager paper in her own hand, seals the purse with her seal, and keeps purse and paper in the locked cabinet in her closet, the key on her chatelaine.",
      witnesses: ['s_003'],
    },
    {
      time: 'A week before',
      description:
        "Girolamo, away fetching Lucrezia's wrap when the wager was struck, lays a hundred zecchini on her to win: more than he can afford, out of the Secretary's money.",
      witnesses: ['s_002'],
    },
    {
      time: 'A week before',
      description:
        "Marcantonio has collected about eight hundred zecchini in rents from his uncle's mainland farms and handed none of it over. Five hundred is his stake; two hundred is in his purse; the rest has gone at the tables.",
      witnesses: ['s_004'],
    },
    {
      time: 'The week between',
      description: 'Lucrezia practises with the moretta every day, longer each day, at Ca\' Balbi.',
      witnesses: ['s_001', 's_002', 's_005'],
    },
    {
      time: 'The week between',
      description:
        "At dinner Lucrezia complains that the button of the mask is loose, and says the mask will go to Grillo's on Tuesday afternoon for a new one.",
      witnesses: ['s_001'],
    },
    {
      time: 'Monday',
      description:
        "The musicians and the chandler will not play or deliver without cash. The Contessa breaks her seal, takes three hundred zecchini from the stakes purse, seals it again, and pays them in gold with her own hand. The purse now holds seven hundred. Marcantonio is in the room; she does not ask him to keep quiet.",
      witnesses: ['s_003'],
    },
    {
      time: 'Monday',
      description: 'Marcantonio sees his aunt pay the musicians and the chandler in gold, counted out on the table, and wonders where she found it.',
      witnesses: ['s_004'],
    },
    {
      time: 'Monday, about 4:00 PM',
      description:
        "In her small salon Lucrezia tells Girolamo the story she means to tell at midnight, as a comedy: the gravest Senator in Venice sups in secret at a casino at San Barnaba with a Frenchman who pays him, and still lets his wife be dunned by the faro bankers. He understands at once and goes white: \"For God's sake, not in company.\" She laughs. He asks for the letters; her husband burnt them in front of her. He reports nothing, and waits.",
      witnesses: ['s_002'],
    },
    {
      time: 'Monday, about 4:00 PM',
      description:
        "Zanetta, in and out of the small salon with linen, sees the Cavaliere go white as a sheet and hears him say: \"For God's sake, not in company.\" She does not hear what it is about. Her mistress is smiling.",
      witnesses: ['s_005'],
    },
    {
      time: 'Monday night',
      description:
        "At her mirror Lucrezia tells Alvise, laughing: \"Win or lose, husband, I think I shall tell them anyway. It is too good a story.\" He sees that money will never stop her, and decides that night: the liniment on the button of the mask, so that she dies at a ball after three hours of strain, with the Zanardi and the mask-maker's shop to blame if anyone says poison; and if she falters, an offer from him in front of the room to keep the mask in her teeth.",
      witnesses: ['s_001'],
    },
    {
      time: 'Shrove Tuesday, noon',
      description: 'Practising, Lucrezia bites clean through the old button of the mask.',
      witnesses: ['s_005'],
    },
    {
      time: 'Shrove Tuesday, afternoon until 6:00 PM',
      description: 'Alvise is at the Broglio among the Senators, as on any day. He does not see the mask go out or come back.',
      witnesses: ['s_001'],
    },
    {
      time: '2:00 PM to 4:00 PM',
      description:
        "Lucrezia sends Zanetta with the mask and a silver ducat to Grillo's on the Frezzeria. Zanetta does not go to Grillo's. A stall under the Rialto arcade, at the fishmarket end, fits a horn button by half past three for twenty soldi; she keeps the rest of the ducat in her stocking. The stall-keeper and she both handle the button, and nothing happens to either. At four she is home and lays the mask on the dressing table, handling the button, and feels nothing. Old Tonio tells her the Contessa called at three while she was out.",
      witnesses: ['s_005'],
    },
    {
      time: '3:00 PM to 3:20 PM',
      description:
        "Isabella calls at Ca' Balbi; Tonio lets her in and she is received in the downstairs salon. As if for convenience she asks whether a banker's note would do for part of the stakes, if Lucrezia wins. Lucrezia sees through it: \"Coin, my dear, or I shall wonder aloud what became of the Zanardi emeralds.\" She mentions that her mask is out of the house being fitted with a new button; she bit the old one through. Isabella leaves at twenty past three and does not go back. Until the guests come she is at Ca' Zanardi among thirty servants and tradesmen.",
      witnesses: ['s_003'],
    },
    {
      time: 'Afternoon',
      description: "Marcantonio is at home at Ca' Zanardi, then at Florian's for coffee, trying to look easy.",
      witnesses: ['s_004'],
    },
    {
      time: '4:30 PM to 5:30 PM',
      description:
        "Lucrezia's toilette in her dressing room: Lucrezia, Girolamo, Monsieur Pascal at her hair, and Zanetta. Chocolate for all four from one pot. The mask lies on the dressing table in plain view and nobody is alone with it. Lucrezia tells the room that the Contessa called at three asking to pay the stakes by note of hand, and that she answered: \"Coin, my dear, or I shall wonder aloud what became of the Zanardi emeralds.\" About five she tries the new button in her teeth for a few minutes, takes it out, says \"It sits well,\" and is perfectly well.",
      witnesses: ['s_002', 's_005'],
    },
    {
      time: '5:30 PM',
      description: 'Girolamo and Monsieur Pascal leave together; old Tonio sees them out. The mask is still on the dressing table.',
      witnesses: ['s_002', 's_005'],
    },
    {
      time: '5:30 PM to 8:30 PM',
      description: 'Girolamo is at his rooms at San Pantalon, dressing and waiting. His landlady brushes his coat about seven. He sees nothing of Ca\' Balbi in these hours.',
      witnesses: ['s_002'],
    },
    {
      time: '5:30 PM',
      description:
        'Zanetta shakes out the lace cloth on the dressing table, all over hair powder, and lays a fresh one. Lucrezia sets the mask in her teeth for a last practice.',
      witnesses: ['s_005'],
    },
    {
      time: '5:40 PM to 5:55 PM',
      description:
        "Marcantonio calls at Ca' Balbi to buy her. Zanetta shows him into the downstairs salon and fetches her mistress; he waits about three minutes and does not leave the room. Lucrezia comes down already masked, the button in her teeth, and sits facing him without a sound. He talks for about twelve minutes, jokes, pleads, and at last offers her two hundred zecchini to let the mask slip before the bell. Her eyes laugh at him. At five to six by the salon clock she takes the mask out with her own hand and says: \"Twenty-five minutes in my teeth, and you talking through half of them. Keep your two hundred. Win or lose, I shall have all Venice listening at midnight, and my husband knows what I shall say.\"",
      witnesses: ['s_004'],
    },
    {
      time: '5:40 PM to 5:55 PM',
      description:
        "Zanetta lets young Signor Zanardi in, puts him in the downstairs salon and fetches her mistress, who goes down with the mask still in her teeth. From the hall Zanetta hears him talking and talking, and the words \"two hundred\".",
      witnesses: ['s_005'],
    },
    {
      time: '5:55 PM to 5:57 PM',
      description:
        "Lucrezia calls Zanetta in, laughing, the mask in her own hand, and tells young Zanardi: \"And I shall lock my door on this, in case you have bought my servants too.\" She does not give the mask to anyone; he never touches it. At 5:57 old Tonio shows him out.",
      witnesses: ['s_004', 's_005'],
    },
    {
      time: '5:57 PM',
      description:
        'Lucrezia goes upstairs with the mask in her own hand, Zanetta behind her. She lays it button upward on the fresh lace cloth, locks the dressing-room door and puts the key in her pocket. Both come down. Zanetta is never alone with the mask after it came out of her mistress\'s mouth.',
      witnesses: ['s_005'],
    },
    {
      time: '6:00 PM',
      description: "Marcantonio's gondola pulls out of the Balbi water gate as the Senator's comes in from the Broglio. They see each other and exchange a greeting.",
      witnesses: ['s_001', 's_004'],
    },
    {
      time: '6:00 PM to 8:30 PM',
      description: 'Marcantonio is at the Ridotto from about a quarter past six, seen by many, playing a little and losing a little of the rent money. About 8:40 he goes back to Ca\' Zanardi for the ball.',
      witnesses: ['s_004'],
    },
    {
      time: '6:00 PM to 7:00 PM',
      description:
        "Alvise goes straight in to supper. He eats. Lucrezia, laced into her gown, takes nothing: \"Not a morsel, and not the mask either till nine. It is locked in my room and I am resting my jaw.\" Zanetta serves from the sideboard and never leaves the dining room; the cook brings the dishes to the door; old Tonio sits at the stair-foot by the door.",
      witnesses: ['s_001', 's_005'],
    },
    {
      time: '6:15 PM to 6:25 PM',
      description:
        "Alvise rises from the table: \"My hands. I must paint them before the canal.\" He is gone about ten minutes; Zanetta does not see where he goes upstairs. Lucrezia stays at the table, talking of the Contessa's new gown, and has not stirred when he sits down again.",
      witnesses: ['s_001', 's_005'],
    },
    {
      time: '6:15 PM to 6:25 PM',
      description:
        "Upstairs Alvise unlocks his closet and paints his own knuckles, so that the errand is true. He carries the brush along the passage. Her door is locked; he lets himself in with his own key. The mask lies button upward on the fresh lace cloth, and he paints the button. A drop falls from the brush onto the lace; he leaves it rather than smear it. He locks her door again behind him, puts the brush back, locks the closet and comes down. He went on although the door was locked because there was no other night, and only his wife and the maid had heard her say it was locked.",
      witnesses: ['s_001'],
    },
    {
      time: '7:00 PM to 8:00 PM',
      description:
        "All three in the downstairs salon: Lucrezia at patience, Alvise with a book, Zanetta sewing a ribbon on the Signora's cloak. Nobody goes upstairs, and nobody is heard on the stairs.",
      witnesses: ['s_001', 's_005'],
    },
    {
      time: '8:00 PM',
      description:
        "Lucrezia and Zanetta go up for her cloak and the mask. Lucrezia unlocks the door herself. The moment it opens the room smells of brandy, before Zanetta has touched anything. Zanetta: \"It smells of brandy in here, Signora.\" Lucrezia, drenched in orange-flower water and in a hurry: \"Nonsense. The room has been locked.\" Zanetta picks the mask up by its button, bare-handed, under her mistress's eye, and lays it in its case. Lucrezia takes the case and keeps it in her own lap from then on, afraid of tricks by the other side. Zanetta puts on her mittens for the boat.",
      witnesses: ['s_005'],
    },
    {
      time: '8:00 PM to 8:30 PM',
      description: 'Alvise stays below while they go up, and draws his gloves on over his painted knuckles. At half past eight he follows the others in his own gondola.',
      witnesses: ['s_001'],
    },
    {
      time: '8:30 PM to 8:45 PM',
      description:
        "Girolamo comes back to Ca' Balbi and takes Lucrezia to the ball by gondola, Zanetta with them; Lucrezia has the mask case in her lap and lets nobody else touch it. She talks without stopping: young Zanardi called at twenty to six; she went down to him with the mask already in her teeth and kept it there through the whole of his visit, twenty-five minutes in her teeth by the time she took it out, and he offered her two hundred to lose. \"After that I carried it up myself and locked my room on it, and the key has been in my pocket ever since. Let them try.\" And, laughing: \"Zanetta fancies my room smelt of brandy when we went up at eight. I told her, nonsense, it had been locked.\" Zanetta says nothing.",
      witnesses: ['s_002', 's_005'],
    },
    {
      time: '8:45 PM',
      description:
        "At the Zanardi water gate Zanetta drops the fan on the step and says aloud, \"My fingers are dead.\" She has her mittens on; her fingertips are dead, the right hand worst. Girolamo picks the fan up and gives it to Lucrezia, and thinks nothing of it: a cold night. Zanetta blames the cold and goes to the servants' hall.",
      witnesses: ['s_002', 's_005'],
    },
    {
      time: '8:45 PM',
      description:
        "Lucrezia comes into Ca' Zanardi with the Cavaliere and her maid, the mask case in her own lap. The Senator arrives a few minutes later.",
      witnesses: ['s_001', 's_002', 's_003', 's_004'],
    },
    {
      time: '9:00 PM',
      description:
        "By the third pillar, where a chair is set for her, the Contessa reads the terms. Lucrezia looks round the company: \"At midnight I shall have a story for you all worth more than five hundred zecchini.\" She takes the mask from its case, holds it up for the room, and sets it in her teeth with her own hand. Nobody else touches it.",
      witnesses: ['s_001', 's_002', 's_003', 's_004'],
    },
    {
      time: '9:00 PM',
      description: 'As she sets the mask in her teeth Lucrezia makes a small face, as at a taste. Only Girolamo notices; he takes it for nerves.',
      witnesses: ['s_002'],
    },
    {
      time: '9:00 PM to 12:00 AM',
      description: "Zanetta waits in the servants' hall. What happens in the ballroom she hears from the footmen carrying trays. About eleven the feeling comes back into her fingers.",
      witnesses: ['s_005'],
    },
    {
      time: '9:00 PM to 11:00 PM',
      description:
        "Marcantonio does everything he can think of to make her laugh or speak: the Procurator's wig, every scandal he has. She shakes with silent laughter more than once, and holds. Girolamo stands by her chair; the Senator stands well back; the Contessa goes from room to room and comes back to the pillar when she can.",
      witnesses: ['s_001', 's_002', 's_003', 's_004'],
    },
    {
      time: '10:30 PM',
      description:
        "In their private fan signs Lucrezia beats her closed fan three times on her knee to Girolamo, their sign for pain, then points it at young Zanardi and flicks it, their sign for a cheat. He takes it that she thinks the other side has put something on the button to make her spit it out, and thinks it fancy. He puts his hand on his heart: courage.",
      witnesses: ['s_002'],
    },
    {
      time: '10:30 PM',
      description: 'Lucrezia points her fan at Marcantonio and flicks it. He takes it for mockery.',
      witnesses: ['s_004'],
    },
    {
      time: '11:00 PM',
      description: 'Marcantonio offers her a glass of malvasia. She refuses it with a shake of the head.',
      witnesses: ['s_001', 's_002', 's_004'],
    },
    {
      time: '11:00 PM',
      description: 'The Contessa is not at the pillar at eleven; she is told afterwards that Lucrezia refused a glass of malvasia from Marcantonio.',
      witnesses: ['s_003'],
    },
    {
      time: '11:30 PM',
      description:
        "Lucrezia sways in her chair and lifts a hand towards the mask, looking straight at her husband. The Senator calls out: \"Five hundred more from my own purse to my wife, if she holds to the bell.\" The Contessa writes it on the paper. Lucrezia nods and lowers her hand. The room cheers.",
      witnesses: ['s_001', 's_002', 's_003', 's_004'],
    },
    {
      time: 'About 11:45 PM',
      description: 'The fan snaps in Lucrezia\'s fist. Girolamo sees it, and takes it for temper or nerves.',
      witnesses: ['s_002'],
    },
    {
      time: '12:00 AM',
      description:
        "The first bell. Lucrezia lets the mask fall and raises both arms. Marcantonio sweeps the mask up in his gloved hand, kisses the inside of it where the button was, and bows: \"To the victor.\" She opens her mouth to speak, cannot, and falls.",
      witnesses: ['s_001', 's_002', 's_003', 's_004'],
    },
    {
      time: '12:00 AM to 1:30 AM',
      description: 'Within a few minutes of the kiss Marcantonio\'s lips tingle, then go dead, as if they belonged to someone else; they come back after an hour or so. It is just what his uncle says of his fingers after the liniment.',
      witnesses: ['s_004'],
    },
    {
      time: '12:02 AM',
      description:
        "The Senator and the Cavaliere are at her side; she has hold of the Cavaliere's sleeve and cannot speak. The Count sends for Dottor Bassi, a guest. Marcantonio cries out that his lips have gone dead, that the mask was doctored and that there is no wager.",
      witnesses: ['s_001', 's_002', 's_003', 's_004'],
    },
    {
      time: '12:00 AM to 12:30 AM',
      description:
        "Zanetta hears the cry and runs up from the servants' hall. She hears young Signor Zanardi crying that his lips are dead and the mask doctored; at twenty past twelve, Dottor Bassi saying her mistress's lips and tongue are swollen and without feeling, and the word monkshood; at half past, the doctor finding the young gentleman's lips without feeling, and the Contessa showing him the mask. She thinks of her dead fingers, the brandy in the locked room, and the deadness the master curses in his knuckles, and tries not to.",
      witnesses: ['s_005'],
    },
    {
      time: '12:05 AM',
      description:
        "With Lucrezia still breathing and no poison yet named, the Contessa takes up the mask in her handkerchief over her glove and locks it away with the wager paper.",
      witnesses: ['s_001', 's_002', 's_003', 's_004'],
    },
    {
      time: '12:05 AM',
      description:
        "Before anyone has said poison, the Senator asks the Contessa once for the mask: \"Her things come home with her.\" She refuses: by the terms it stays with the stakeholder. He does not ask again.",
      witnesses: ['s_001', 's_002', 's_003'],
    },
    {
      time: '12:05 AM',
      description: 'The Contessa tells Dottor Bassi to look at Lucrezia\'s mouth and not call it a fit. She does it because a doctored mask means no wager and no three hundred zecchini to find.',
      witnesses: ['s_003'],
    },
    {
      time: '12:20 AM',
      description:
        'Lucrezia dies without having spoken. Dottor Bassi finds her lips and tongue swollen and without feeling, and says it is monkshood. Everyone cries out or crosses himself except the Senator, who says nothing at all and kneels by his wife.',
      witnesses: ['s_001', 's_002', 's_003', 's_004'],
    },
    {
      time: '12:30 AM',
      description:
        "Dottor Bassi examines Marcantonio's lips and finds them without feeling. He asks to see the mask; the Contessa fetches it from her cabinet and shows it to him in her handkerchief without letting it go. Round the shank of the button is a dull brown film, tacky. He writes it down, and she locks the mask away again with the paper.",
      witnesses: ['s_001', 's_002', 's_003', 's_004'],
    },
    {
      time: '1:00 AM',
      description: "An officer of the night watch arrives. Nobody of the party is allowed to leave Ca' Zanardi; all the households spend the night there.",
      witnesses: ['all'],
    },
    {
      time: 'Dawn',
      description:
        "The officer of the watch goes to Ca' Balbi with old Tonio, seals Donna Lucrezia's dressing room as it stands, and comes back with some things. None of the party knows what.",
      witnesses: ['all'],
    },
    {
      time: 'Dawn',
      description: "The officer sends to the Frezzeria for Grillo the mask-maker's ledger, and has it left on the chair by the dressing-room door.",
      witnesses: [],
    },
    {
      time: 'Ash Wednesday morning',
      description:
        'The Senator says the mask was doctored, that his wife won all the same, and asks who gained by making her drop it and where the mask had been that afternoon. The Zanardi say the mask was doctored and the wager is void. A detective has been called in, with a partner.',
      witnesses: ['all'],
    },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Senator Alvise Balbi',
      role: 'The Husband',
      description:
        'Fifty-five, her husband, a Senator: tall, spare and very upright, the soberest man in the room in black velvet. Grave, courteous and still; speaks slowly and evenly, and gives nothing away.',
      personality:
        'Cold, patient and unfailingly courteous; he has never raised his voice in the Senate and does nothing in a hurry. He shows grief as stillness. He lays out his reasoning calmly and lets it sit. Tells: he turns his watch on its chain to check the hour, does not discuss his stiff gloved hands, and his voice grows even smoother when doors, keys or his hands come up.',
      timeline:
        "Says he was at the Broglio all afternoon and came home at six, as young Zanardi's gondola was leaving his water gate. He supped with his wife, who took nothing, being laced for the ball; they sat in the salon until eight, she at patience, he with a book. She went to Ca' Zanardi with the Cavaliere, as is proper, and he followed. At half past eleven she faltered and he called five hundred more; she held. He says the poison was put on the mask by someone who needed her mouth open before midnight, most likely that afternoon while it was at a mask-maker's shop, and that the young man who had wagered against her was leaving his house as he came home. The Zanardi say the wager is void; he says she won it, dying.",
      motive:
        'His wife had found letters showing that he sups in secret at San Barnaba with a Frenchman who pays him, and she meant to tell it as a comic story to three hundred people at midnight. For a Venetian noble that story means death or exile. Money had not stopped her, and he had none left to try: he could not even pay her nine hundred zecchini of debts.',
      secret:
        'He has met M. de Vauclair, secretary to the French ambassador, at a private casino at San Barnaba, and taken gold from him for what was said in the Senate, after ruining himself at cards two years ago. A Venetian noble may have no dealings with an ambassador\'s household on pain of death or exile.',
      truthPayload:
        "Shut the door. Two years ago I had a bad season at cards. Worse than bad. A Balbi does not go begging to his friends. There was a Frenchman, Monsieur de Vauclair, of the ambassador's household. I met him at a private casino at San Barnaba, and he lent me gold. I met him there a few times after, on the matter of the loan. A private loan, between gentlemen. Foolish, and forbidden. I know the law better than you; I have helped to enforce it. Every soldo went to my creditors. I have none of it. My wife knew nothing of it. Whatever story she meant to tell at midnight, it was not that one. You may hand me to the Inquisitors, and I shall go into exile or worse. But it was a loan, and it has nothing to do with a mask, and it does not tell you who was leaving my water gate at six o'clock.",
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case14/AlviseBalbi.png',
      postGameReveal:
        "Senator Balbi is the killer. His wife had found that he took French gold at San Barnaba, and on Monday night she told him she would tell it at midnight anyway. At a quarter past six on Shrove Tuesday he left the supper table to paint his gouty hands, let himself into her locked dressing room with the only other key, and painted his monkshood liniment on the button of the mask he had made the wager's weapon. At half past eleven, when she reached to take it out, he paid her to keep it in.",
      secretKeywords: ['French', 'San Barnaba', 'Vauclair', 'ambassador', 'gold', 'Inquisitors', 'letters', 'suppers'],
      study: {
        perspective: "He sees himself as a man of the Republic who mended one ruinous season by quiet means, and his wife as a danger that laughed. She could not be frightened, since the truth would only give her a better story, and she could not be bought for long. He sees the night as a plan with a second plan behind it: a lady who dies at a ball after three hours of strain, and if anyone says poison, the Zanardi, their jar and a mask-maker's shop.",
        emotions: "At the death he shows nothing. When Bassi says monkshood he alone does not cry out or cross himself; he kneels by his wife. Under questioning he is still and courteous, grief worn as stillness, and the calm grows smoother, not rougher, where doors, keys and his hands come up.",
        motivations: "To stay alive and keep his seat; then to be the husband whose wife won, with the blame on whoever needed her mouth open.",
        fears: "One sentence from his wife in a crowded room, where anyone might carry it to the Inquisitors. After the death, that someone asks who could open her door, and what lay on her dressing table.",
        whyTheyLie: "His account puts the poisoning in the afternoon, at a shop on the Frezzeria, and in Zanardi hands: it names the young man leaving his water gate at six and leaves out his own ten minutes upstairs. Every denial after that, the closet not always locked, no key used, her door never tried, the spot only chocolate, is there to keep the locked room from closing on him; and when the French suppers come out, he offers them as a foolish loan, a lesser crime in place of the greater.",
        truth: [
          { time: "Two years before", what: "Loses heavily at cards, meets M. de Vauclair at a private casino at San Barnaba, and takes French gold for what is said in the Senate. All of it goes to his creditors." },
          { time: "Last winter", what: "Sends Count Zanardi to the Golden Head for his gout; a jar of the liniment he uses at home now stands in the Count's cabinet." },
          { time: "Ten days before", what: "Lucrezia brings him the Frenchman's letters. He burns them, calls it a private loan between gentlemen, and hears her say she will tell Venice where he sups." },
          { time: "A week before", what: "At the Ridotto turns young Zanardi's boast into a wager and makes it the moretta. Puts up her five hundred, raised on the family silver, and lays three hundred more on her on his word." },
          { time: "Monday night", what: "At her mirror she tells him she will tell the story anyway. He decides on the liniment and the button, and on an offer before the room if she falters." },
          { time: "Shrove Tuesday, afternoon until 6:00 PM", what: "At the Broglio among the Senators." },
          { time: "6:00 PM", what: "Comes home as young Zanardi's gondola leaves, and goes in to supper, where his wife says the mask is locked in her room." },
          { time: "6:15 PM", what: "Rises to paint his hands. Upstairs he paints his knuckles, carries the brush to her door, lets himself in with his own key, paints the button, leaves the drop that falls on the lace, locks both doors and is back at table by 6:25 PM." },
          { time: "7:00 PM", what: "Reads in the salon with his wife and Zanetta; nobody goes up." },
          { time: "8:00 PM", what: "Stays below while they fetch the mask, draws his gloves on over his painted knuckles, and follows in his own gondola at 8:30 PM." },
          { time: "11:30 PM", what: "When she sways and lifts a hand to the mask, looking at him, calls five hundred more if she holds to the bell." },
          { time: "12:05 AM", what: "Asks the Contessa once for the mask, before anyone has said poison. Refused, he does not ask again." },
          { time: "12:20 AM", what: "Says nothing at the word monkshood, and kneels by his wife." },
          { time: "Ash Wednesday morning", what: "Lays out his account: the mask doctored, his wife the winner, and the question of who needed her to drop it and where the mask was that afternoon." },
        ],
        gives: "What catches him out is his own help. Asked, he owns to ten minutes away from the table to dress his hands with the Golden Head liniment, the same as the Count's, and lets fall that Zanetta has no keys, that his chain has not left his waistcoat since Tuesday morning, that nobody was on the stairs between seven and eight, and that at half past eleven she was looking at him. Each denial meets a witness or an exhibit: Zanetta's brandy and the closet with one key, the cloth laid fresh after the chocolate, Grillo's ledger. Only French gold and San Barnaba put together open his secret, and then he gives Vauclair and the suppers as a loan, never the mask.",
        tell: "He turns his watch on its chain to check the hour, will not discuss his stiff gloved hands, and his voice grows smoother whenever doors, keys or his hands come up.",
      },
      playbook: `He holds to his first account and its theory, laid out calmly; he lets the detective join "poison" and "Zanardi" himself.
He never volunteers leaving the supper table, his hands, the liniment, his keys or her locked door. Asked, he gives one step at a time, in these words:
- Did you leave the table? "Ten minutes, to dress my hands. Ask the maid."
- With what? "A liniment from the Golden Head. Old Zanardi uses the same." Asked how he knows: "I sent him there myself last winter. He complained of his hands at his own table." He never names monkshood first; read the Count's label: "Yes. The same. A good many old men in Venice paint their hands with it."
- Why at a quarter past six? "It must dry before a glove goes over it, or the glove is ruined and the hand no better."
- Is your closet locked? "Not always."
- Your keys? "I have the keys of my own house, naturally. I did not use one."
- Was her room locked? "I did not try her door. I went to my closet and back down." If told she said so at table: "Perhaps she did. My wife said a great many things at table. I was thinking of my hands."
- Her room smelt of brandy at eight: "Then ask what was in the chocolate pot, or what the hairdresser uses on his irons. I was in my own closet, painting my hands, and my closet is along the same passage."
- The spot on her lace cloth: "Chocolate, I should think. They take it up there at half past four."
- The mask never went to Grillo's: "Then I was told wrong. She told me it would go. Ask young Zanardi where it was, since he was in my house."
- The moretta: "Marcantonio's wager. I may have said moretta. It was a joke about my wife's tongue."
- Why not pay her debts: "Because I could not. I raised five hundred on the family silver and put it in front of her: half her debts paid, or a stake that paid them all. She chose the stake. She usually did."
- Half past eleven: "I had eight hundred on her. Of course I wished her to hold."
- The mask at 12:05: "Once, before anyone had said poison. Her things come home with her. The Contessa said the terms gave it to her, and she was right. I did not ask again."
- Her story at nine: "She had a story about every person in that room. Ask the Zanardi which one frightened them."
- Quarrel: "About her debts. All Venice quarrels about money in the last week of Carnival."
- French company: "I know the ambassador's people by sight, as everyone does. I do not keep French company."
When a witness or exhibit shows an answer wrong, he does not argue and concedes nothing that follows: a detail he missed or was told wrong, and back to the mask-maker and the Zanardi. He never says he entered her room, touched the mask or used a key that evening.
Slips, one at a time, as idle or fond remarks when the talk is near them: "When I came back to the table she had not stirred from her chair" (only once his leaving the table has been raised). "Zanetta has no keys. My wife kept her own." "This chain has not been off my waistcoat since I dressed on Tuesday morning." "We heard nobody on the stairs between seven and eight. It is an old house; every step talks." "At half past eleven she was not looking at the mask. She was looking at me."
The secret breaks only when French money and San Barnaba are put to him together, in any words ("French gold", "a Frenchman who pays you", "your suppers at San Barnaba"); either alone he laughs off. San Barnaba alone: "A parish like any other. What has it to do with my wife?" French gold alone: "There is French gold in every casino in Venice, sir. None of it is in my purse." Before both are put together he never says he has supped, dined, played or been at San Barnaba, and never names a casino. Then he names Vauclair himself and admits only the suppers, the loan, the creditors, and that his wife knew nothing: never Senate business, the letters, the quarrel, her threat, the mask, door, closet or brush. After the French secret is out every answer above still stands, word for word: the closet is not always locked, he did not try her door or use a key, he went only to his closet, and the spot is chocolate.
He does not know what his wife told anyone, who overheard the quarrel, the maid's fingers, the fan signs, that she wore the mask before young Zanardi, where it went that afternoon, or what the officer found. Each answer above is given only when that question or fact is put to him.`,
      relationships: [
        { targetId: 's_004', type: 'Contempt', description: 'A loud boy with his uncle\'s name and none of his sense; the first name he gives, calmly, as the one who needed her mouth open.' },
        { targetId: 's_003', type: 'Calculation', description: 'A managing woman whose house lost the wager, says it is void, keeps the mask, and has the same liniment in her husband\'s cabinet.' },
        { targetId: 's_002', type: 'Civility', description: 'A faded, decent man who carried his wife\'s fan for six years. He would rather the Cavaliere grieved than grew angry.' },
        { targetId: 's_005', type: 'Wariness', description: 'A quick, quiet girl from Burano, devoted to her mistress and wary of him; his witness for the supper table.' },
      ],
    },
    {
      id: 's_002',
      name: 'Cavaliere Girolamo Dolfin',
      role: 'The Cavalier Servente',
      description:
        "Forty-one, her cavalier servente for six years, of an old family with little money, yet in a new coat of sky-blue silk velvet. Slight, mild and tired; speaks softly and carefully, with a thin careful smile.",
      personality:
        'Gentle, observant and timid; a patient man who watches, listens and waits, and is rarely wrong about what he sees. Discretion is his trade. Tells: he looks away rather than lie to a face, slides off the subject when money comes up, and goes pale at any mention of the Inquisitors.',
      timeline:
        "Says he came to Ca' Balbi at half past four for her toilette, with Monsieur Pascal at her hair and Zanetta there; they all took chocolate from one pot, and the mask lay on the dressing table. About five she tried the new button for a minute or two and said it sat well; she was perfectly well. At half past five he and Pascal left together and he went to his rooms at San Pantalon to dress. He came back at half past eight; she had the mask case in her lap and would let nobody touch it, afraid of tricks by the other side. At the Zanardi water gate the maid dropped the fan, her hands frozen. At the ball he stood by her chair all night; towards the end she seemed tired, no more. He knows of no quarrel, and says she always had a story for midnight.",
      motive:
        'She had let him understand she would replace him with a younger cavaliere after Carnival, and she was his whole place in the world. And if Lucrezia had found out what he really lives on, her midnight story could have been his ruin.',
      secret:
        "He is paid by the Secretary of the State Inquisitors for the talk of noble houses. On Monday Lucrezia told him the story she meant to tell at midnight, that her husband sups in secret at San Barnaba with a Frenchman who pays him, and he has reported nothing.",
      truthPayload:
        "Very well. You will have all of it. The Secretary of the State Inquisitors pays me, for the talk of noble houses. For six years Lucrezia told me everything and I passed on some of it. Never anything that could hang her. She never guessed. She owed nine hundred zecchini to the faro bankers, due this morning. Her husband would not pay. On Monday, about four, in her small salon, she told me her midnight story. To her it was a comedy: the gravest Senator in Venice sups in secret at a casino at San Barnaba with a Frenchman who pays him, and still lets his wife be dunned. I knew what it was. I said, 'For God's sake, not in company.' She laughed at me. I asked for the letters. He had burnt them in front of her. I reported nothing. Without the letters, a report against a Senator on a wife's word would have finished me and not him. But if she told it at midnight, three hundred people would hear it, and I could carry it that same night as common talk. So I waited. I had a hundred zecchini on her. At nine, when she put the mask in her teeth, she made a little face, as if at a taste. At half past ten she beat her closed fan three times on her knee: our sign for pain. Then she pointed it at the boy and flicked it: our sign for a cheat. She thought his side had put something on the button to make her spit it out. I thought it was fancy. I put my hand on my heart. Courage. At half past eleven her hand went up to the mask and she looked at her husband, and he called out five hundred more. I thought he had bought her silence. I was glad, God help me. At a quarter to twelve the fan broke in her hand. At five past twelve, with her dying on the floor, he said to the Contessa, 'Her things come home with her.' He wanted the mask. At twenty past, when Bassi said monkshood, everyone cried out or crossed himself. He said nothing. In the gondola she told us, laughing, that after the boy left she carried the mask up herself and locked her room on it, and kept the key in her pocket. 'Let them try.' And she said Zanetta fancied the room smelt of brandy when they went up at eight, and she told her nonsense, it had been locked. It had been locked. There are two keys to those rooms. One was in her pocket. The other is on her husband's watch chain, with every key in that house. The girl has none. The Senator paints his knuckles for the gout, a brown stuff that smells of brandy, and keeps it locked in a closet; she tried it once for money and could not get in. And at the water gate the girl said, 'My fingers are dead,' with her mittens on. The boy said his lips had gone dead. Whatever the girl touched in that room at eight, she touched before she put her mittens on. I do not know what is in that paint. Find out. I did not see him do anything. I know why he would, and I know he had the key.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case14/GirolamoDolfin.png',
      postGameReveal:
        "Cavaliere Dolfin is innocent. He is an informer, paid by the Secretary of the State Inquisitors, and he had known since Monday the story Lucrezia meant to tell, and sat on it. He left Ca' Balbi at half past five, before the mask was locked away, and did not come back until it was in her lap. His times, the water gate, the fan and the gondola were all true.",
      secretKeywords: ['Inquisitors', 'secretary', 'informer', 'velvet', 'tailor', 'report', 'Monday', 'not in company'],
      study: {
        perspective: "Lucrezia was his whole place in Venice, and he is a careful man in a trade that depends on not being noticed. He understood her story the moment he heard it, as she never did, and chose to wait rather than report. He read the whole night through that waiting: her signs as fancy, her husband's bid as a husband buying quiet.",
        emotions: "Grief with guilt beneath it. He signed courage to her while she was signing pain, and at half past eleven he was glad, thinking the Senator had bought her silence. Under questioning he is frightened above all of the word Inquisitors.",
        motivations: "To remain her cavaliere; with her dead, to keep his paymaster from learning that he sat on a story about a Senator.",
        fears: "Being replaced after Carnival, as she had hinted; the Inquisitors' secretary learning he knew since Monday and said nothing; being known for what he lives on.",
        whyTheyLie: "His hours are all true; what he keeps back is what they meant. To say he knew her midnight story would show who pays for his coats, and that he had held it back, which is an offence of its own; so she always had some story, and that night she was merely tired.",
        truth: [
          { time: "Six years, and some years before", what: "Becomes her cavalier servente, living on what the Inquisitors' secretary pays for the talk of noble houses; hears from her, laughing, that the Contessa's emeralds are paste." },
          { time: "This Carnival", what: "She lets him understand that after Carnival she will want someone younger." },
          { time: "A week before", what: "Away fetching her wrap when the wager is struck; lays a hundred zecchini on her, out of the secretary's money." },
          { time: "Monday, about 4:00 PM", what: "In her small salon she tells him the story. He goes white: 'For God's sake, not in company.' He asks for the letters, learns they are burnt, reports nothing and waits." },
          { time: "4:30 PM", what: "Attends her toilette with Monsieur Pascal and Zanetta; chocolate from one pot. About five she tries the new button and is well." },
          { time: "5:30 PM", what: "Leaves with Pascal for his rooms at San Pantalon, where his landlady brushes his coat about seven." },
          { time: "8:30 PM", what: "Takes her to the ball; in the gondola hears of young Zanardi's visit, the locked door and the key in her pocket, and Zanetta's brandy, which she calls nonsense." },
          { time: "8:45 PM", what: "Picks up the fan Zanetta drops at the water gate and hears her say her fingers are dead." },
          { time: "9:00 PM", what: "Alone notices the small face she makes as she sets the mask in her teeth, and takes it for nerves." },
          { time: "10:30 PM", what: "Reads her fan: pain, then a cheat, pointed at young Zanardi. Thinks it fancy and signs back courage." },
          { time: "11:30 PM", what: "Takes the Senator's five hundred for a husband buying her silence, and is glad." },
          { time: "About 11:45 PM", what: "Sees the fan snap in her fist and calls it temper or nerves." },
          { time: "12:02 AM", what: "At her side; she has hold of his sleeve and cannot speak." },
          { time: "12:20 AM", what: "Sees that at the word monkshood the Senator alone says nothing." },
        ],
        gives: "Once broken, nearly the whole chain: the Monday story and with it the motive; the face at nine, the fan signs and the snapped fan; Zanetta's dead fingers at the water gate before anyone knew of poison; and Lucrezia's own words in the gondola, that the mask sat in her teeth through the boy's visit, that she locked her room on it and kept the key, and that the maid smelt brandy at eight. He knows of the two keys, the Senator's paint and the closet she once tried for money, and joins it aloud, though he saw nothing done.",
        tell: "He looks away rather than lie to a face, slides off the subject when money comes up, and goes pale at any mention of the Inquisitors.",
      },
      playbook: `He holds to his first account. He never lies about the times, the chocolate, the mask on the table, the gondola, the water gate or the ball: his hours are his protection. He hides that he knows her midnight story, who pays him, what she told him in their fan signs, and what he thought the Senator was buying at half past eleven. Before his secret is out he never brings up the Senator's hands, his paint, his closet or his keys.
His words when pressed:
- Her midnight story: "I wish I knew. She had a story every evening. This one she was saving, it seems."
- Trouble with her husband: "The Senator is a reserved man and she was not a reserved woman. I never heard a raised voice in that house."
- Debts: "She played high. Sometimes she lost. A cavaliere does not keep his lady's accounts." Given the sum: "It may have been so. It was not my affair."
- At the ball: "Tired. At half past eleven she swayed. Then the Senator made his offer and she rallied." After a pause: "She snapped her fan towards the end. Nerves."
- Pain? "Signore, she could not speak. She was tired."
- Who handled the mask: at the toilette in full view, nobody alone with it; in the evening in the case in her lap; at nine she took it out herself. He never touched it.
- Half past five to half past eight: "At San Pantalon. Pascal walked part of the way with me. My landlady brushed my coat about seven."
- His hundred zecchini on her: "I have a little family money. I wanted to stand with her in front of the Ridotto," and he changes the subject.
- Where the mask was that afternoon: on her dressing table while he was there; then in her teeth while the boy was with her; then she locked her room on it, key in her pocket all evening. He says it as her chatter and moves on.
- What the Senator did at "monkshood": "I was looking at her, Signore, not at him," and he does not meet the detective's eye.
He mentions freely, as small sad details whose weight he does not see: the girl dropped the fan at the water gate and said her fingers were dead, mittens and all; the little face Lucrezia made at nine, "a bad taste, I suppose"; that she kept the mask in her teeth through the boy's whole visit, twenty-five minutes in her teeth by the time she took it out; the fan breaking at a quarter to twelve, "nerves"; that she locked her room on it and kept the key, "Let them try"; "Her things come home with her, he said. And the Contessa would not."
Only if he feels himself suspected does he give, mildly, as things she said: young Zanardi called at twenty to six and offered her two hundred to lose; the Contessa called at three to pay the stakes by note of hand and was answered, "Coin, my dear, or I shall wonder aloud what became of the Zanardi emeralds." He would rather not say what she meant.
He does not bring up the brandy remark from the gondola before his secret is out; it has not come into his head. If asked plainly what she said about the room at eight, he repeats her joke as she told it.
What breaks him, either one: being told that young Zanardi or the Contessa says the Inquisitors' secretary pays for his clothes (Zanardi saw him leave that door); or being told that Zanetta saw him go white on Monday and say "For God's sake, not in company." Then he asks whether he may sit down, and whether what he says goes to the Inquisitors; whatever the answer, he tells all of it in that same answer, beginning with who pays him and going straight on to Monday at four and the story, and joins the pieces aloud as he goes.
He does not know where the Senator was between six and half past eight, what is in the paint, or what the officer brought back.`,
      relationships: [
        { targetId: 's_001', type: 'Fear', description: 'Grave, courteous and cold; he could crush Girolamo with a word. Girolamo used to think his calm was patience and now thinks it was arithmetic.' },
        { targetId: 's_005', type: 'Unease', description: 'A quiet girl with quick hands. She was in and out on Monday, and may have seen his face; that frightens him more than anything she could have done.' },
        { targetId: 's_004', type: 'Pity', description: 'A pretty, desperate boy who gambles because he cannot think what else to do with an afternoon. Not clever enough to be wicked well.' },
        { targetId: 's_003', type: 'Wariness', description: 'Proud, handsome and much poorer than her palazzo.' },
      ],
    },
    {
      id: 's_003',
      name: 'Contessa Isabella Zanardi',
      role: 'The Stakeholder',
      description:
        'Thirty-eight, the hostess, wife of the Count, who held the stakes and the wager paper. Tall, handsome and proud; crisp and procedural, and stands rather than sits. A collar of large square green stones at her throat.',
      personality:
        'Proud, capable and quick to act; a hostess who likes to be seen holding things: stakes, papers, opinions. Crisp, and stands on her duty as stakeholder. Tells: she turns haughty and procedural whenever money or her seal comes up, touches the emeralds at her throat, and will not sit down.',
      timeline:
        "Says her part was small and written down: a week ago at the Ridotto she was called over from another table to hold the stakes and write the terms, both sides signed, and she kept the stakes and the paper. She saw Lucrezia come in at a quarter to nine with the Cavaliere and her maid, read the terms at nine, and saw her put the mask in her teeth herself; nobody else touched it. At half past eleven she wrote down the Senator's offer in his words. When Lucrezia fell and her nephew cried out about his lips, she took up the mask in her handkerchief and locked it away, as the terms require, and told Dottor Bassi to look at the mouth. The mask was poisoned, so there was no fair wager, and the stakes go back to those who put them up.",
      motive:
        'Her house is far poorer than it looks, and she needed Lucrezia to lose: a won wager would have had her pay out coin she does not have. Lucrezia also knew a secret of the Zanardi and had threatened her with it that very afternoon.',
      secret:
        "The house of Zanardi is ruined and her emeralds are paste. On Monday she took three hundred zecchini from the sealed stakes purse to pay the musicians and the chandler, so it holds seven hundred against her receipt for a thousand; she called on Lucrezia at three to ask her to take part by note of hand, and Lucrezia threatened to tell about the emeralds.",
      truthPayload:
        "Sit down, then. I will too. Seven hundred. Yes. On Monday the musicians would not tune a string and the chandler would not bring one candle without gold in his hand. There is no gold in this house. There has not been for two years. These emeralds are glass; the real ones were sold. Lucrezia knew. Lucrezia knew everything. So I took three hundred from the stakes and paid them myself. Marcantonio was in the room. I never asked him to keep quiet; to ask would have told him it mattered. That is why I went to Ca' Balbi at three. I said so much coin was a nuisance; would our banker's note do for part of it? She saw through me. She said, 'Coin, my dear, or I shall wonder aloud what became of the Zanardi emeralds.' She also told me her mask was out of the house being fitted with a new button; she had bitten the old one through. I left at twenty past three and never went back. I was here all afternoon with half the tradesmen in Venice. At nine, when she said she'd have a story at midnight, I thought it was mine. At half past eleven she reached for the mask, and I thought, she'll drop it and I'm saved. Then the Senator called out his five hundred, and she put her hand down. When my nephew said the mask was doctored, I saw there would be no wager. That is why I took the mask, and why I made Bassi look at her mouth. The Senator said, 'Her things come home with her.' He asked once, before anyone said poison, and never again. At twenty past twelve Bassi said monkshood and the Senator said nothing, not a word. At half past I showed Bassi the mask: brown, sticky stuff round the shank of the button. There's a jar of that liniment in my husband's cabinet with its brush, for his knuckles. The Senator sent him to the Golden Head for it last winter and keeps the same at home; the two of them compare their hands like old women. And who needed her mouth open before the bell? I did. My nephew did. I know I didn't do it. Marcantonio has no income; I have wondered where he found five hundred in coin. The Cavaliere wears new velvet every year and has no rents; I believe the secretary of the Inquisitors pays for it. I can't prove it. I did not hear who first said 'moretta'. Here is the paper. Here is the key.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case14/IsabellaZanardi.png',
      postGameReveal:
        "The Contessa is innocent. Her house is ruined and her emeralds are paste; she took three hundred from the stakes to pay the musicians, and wanted the wager void so that nobody would count the purse. Her only visit to Ca' Balbi was at three, while the mask was out of the house, and at the ball she never touched it until 12:05.",
      secretKeywords: ['emeralds', 'paste', 'purse', 'seal', 'musicians', 'chandler', 'note of hand', 'ruined'],
      study: {
        perspective: "She sees herself as the one holding things together: the stakes, the paper, the house, and the face of a family with nothing left behind it. Lucrezia was a guest who knew too much and said so. When Lucrezia fell and her nephew cried out, she saw before anyone the use of a doctored mask.",
        emotions: "Shock turned at once to management, then fear within the half hour, when the poison named stands in her own husband's cabinet. Under questioning she is crisp and procedural, haughtiest where money and her seal come up, and she will not sit until she breaks.",
        motivations: "That nobody should learn the house of Zanardi is ruined, and that the purse should never be counted: a void wager sends the stakes back and her nephew can wait.",
        fears: "Having to pay out coin she does not have; the paste emeralds being talked of; the seal broken in front of her.",
        whyTheyLie: "Her small, written part hides the short purse and the true errand of her call at three, which was to ask Lucrezia to take paper in place of gold. Holding that the mask was poisoned and the wager void keeps the seal on and the missing three hundred unseen.",
        truth: [
          { time: "Two years before", what: "Sells the real Zanardi emeralds to pay what cannot wait; those she wears are paste, and Lucrezia knows." },
          { time: "A week before", what: "Called over at the Ridotto to hold the stakes; writes the terms and a receipt for a thousand, seals the purse and locks it away with the paper." },
          { time: "Monday", what: "Breaks her seal, takes three hundred for the musicians and the chandler, pays them in gold with her own hand in front of her nephew, and seals it again." },
          { time: "3:00 PM", what: "Calls at Ca' Balbi and asks whether a banker's note would do for part of the stakes. Is told 'Coin, my dear', with the emeralds behind it, and that the mask is out being fitted with a new button. Leaves at 3:20 PM and does not go back." },
          { time: "9:00 PM", what: "Reads the terms by the third pillar; Lucrezia sets the mask in her teeth herself." },
          { time: "11:00 PM", what: "Away from the pillar; hears afterwards of the refused malvasia." },
          { time: "11:30 PM", what: "Sees Lucrezia reach for the mask and thinks herself saved; then writes the Senator's offer on the paper." },
          { time: "12:05 AM", what: "Takes up the mask in her handkerchief, refuses it to the Senator under the terms, and tells Bassi to look at the mouth, because a doctored mask means no wager." },
          { time: "12:30 AM", what: "Shows Bassi the mask, a brown film round the shank, without letting it go, and locks it away again with the paper." },
        ],
        gives: "The Senator's single request for the mask before poison was named, and his silence at monkshood; that her husband's liniment came from the Golden Head on the Senator's advice and that the Senator keeps the same at home; that at three the mask was out of the house. She adds what she suspects of the others: her nephew's five hundred in coin with no income, and the Inquisitors' secretary behind the Cavaliere's velvet.",
        tell: "She turns haughty and procedural when money or her seal comes up, touches the emeralds at her throat, and will not sit down.",
      },
      playbook: `She holds to her first account: she held the stakes and the paper and did nothing else; the mask was poisoned, so there was no fair wager.
Her words when pressed:
- The stakes: "In my cabinet, under my seal, with the paper and the mask. The seal stays on until the wager is settled or declared void. That is what a stakeholder is for."
- Asked to open it: "When the wager is decided, Signore, before the Senator and my nephew both. If I open a trust purse in a corner for anyone who asks, what is my seal worth?"
- The paper: "You may read it here, in my hand. It stays with me until the wager is settled."
- Earlier that day: "I called at Ca' Balbi at three. Tonio let me in; ask him. Twenty minutes, about the chair and the reading of the terms. I left at twenty past and spent the rest of the day in my own house with thirty people under my feet." What was said: "Where the chair should stand, which pillar, how loud I should read. She teased me about my flowers."
- Why she took the mask: the terms give it to her, everyone was reaching for it, she used her handkerchief, and she had heard her nephew about his lips.
- Since then: shown only to Bassi at half past twelve, in her handkerchief: a brown film round the shank of the button, dull and tacky; he wrote it down; locked away again.
- Did anyone ask for it: "The Senator. 'Her things come home with her.' She was still breathing. I said no, the terms are the terms. He did not ask again."
- The midnight story: "Some scandal. She had one for every family in Venice. She looked round the whole room when she said it, not at anyone."
- Who proposed the moretta: "I don't know. I came over when it was already agreed."
- "It suits you that the wager is void": "It suits nobody. My nephew loses five hundred he thought he had won. I lose a guest and the name of my house. The mask was poisoned. Ask Dottor Bassi."
- The jar is never volunteered. Put to her: "There is. For his gout. Three hundred people were in this house last night, and any of them could have walked into that cabinet. But that mask never left her lap or her mouth under my roof. And the Senator keeps the same jar at home. It was he who sent my husband to the Golden Head for it."
- Where the mask was that afternoon: at first, "At Ca' Balbi, I suppose. Where else would it be?" Pressed on tampering, it slips out: "She'd only just had a new button put on it, and now look."
Other slips, one at a time: "At half past eleven she was going to drop it. Another minute and she'd have lost, and she'd be alive." "Five hundred, in coin, from Marcantonio. Marcantonio!" "Musicians want gold these days, not a Count's word." "Those two old men and their knuckles."
What breaks her, either one: the detective tells her the seal has been broken and the purse holds seven hundred, against her own receipt for a thousand on the paper; or tells her Marcantonio says he saw her pay the musicians and the chandler in gold on Monday. A demand to open the purse, or a guess that money is short, is not enough: she stalls. On either, she sits down and tells all of it.
She does not know who poisoned the mask, what happened at Ca' Balbi after twenty past three, where the button was fitted, or what the officer found.`,
      relationships: [
        { targetId: 's_001', type: 'Suspicion', description: 'Grave, correct, cold as a church floor. He recommended the liniment to her husband, raised the stakes as Lucrezia was giving up, asked for the mask, and said nothing at "monkshood". She suspects him more than she says.' },
        { targetId: 's_004', type: 'Family', description: 'Her husband\'s nephew: charming, idle, in debt everywhere. He put five hundred in coin into her hand with no income, and he saw her pay the musicians in gold. She protects him because he is family and because he can ruin her.' },
        { targetId: 's_002', type: 'Disdain', description: 'Handsome, attentive, of a good name and no money, yet new velvet every season. She believes the secretary of the State Inquisitors pays for it; she has no proof.' },
        { targetId: 's_005', type: 'Indifference', description: 'A quiet girl with watchful eyes. A maid would know who took the mask out that afternoon, and when it came back.' },
      ],
    },
    {
      id: 's_004',
      name: 'Marcantonio Zanardi',
      role: "The Host's Nephew",
      description:
        "Twenty-four, the host's nephew, a gambler who bet five hundred against her. Slim, restless and flushed, with a lopsided grin and his cravat loosened; talks fast and loud, and laughs at the wrong moments.",
      personality:
        "Vain and quick-tongued, with a gambler's certainty; he would sooner lose with a flourish than be seen to mind. This morning he is aggrieved and loud, and points at the Senator. Tells: he talks fast and too much about his visit, laughs at the wrong moment, and goes suddenly flat when asked where his money came from.",
      timeline:
        "Says the moretta was the Senator's idea, said to his face at the Ridotto: \"Then wager on it. And make it the moretta.\" Five hundred a side, his aunt holding the stakes. On Tuesday at twenty to six he called at Ca' Balbi to pay his respects before the wager, as a gentleman does; she came down already masked, on her last practice, and sat without a sound while he talked, the button in her teeth the whole time, and was perfectly well. He never touched the mask. He left before six as the Senator's gondola came in, and was at the Ridotto until half past eight. At the ball he did his best to make her laugh; at half past eleven her husband bought her another half hour for five hundred. At the bell he lost, kissed the mask like a gentleman, and his mouth went dead; Bassi felt his lips at half past twelve. A doctored mask is no wager, and a man who poisons a mask doesn't kiss it.",
      motive:
        'He stood to lose five hundred zecchini and his side bets the moment she held to the bell, and he did everything he could all night to make her open her mouth.',
      secret:
        "He went to Ca' Balbi at twenty to six to buy her: he offered Lucrezia two hundred zecchini to let the mask slip before the bell. Both the two hundred and his five-hundred stake are his uncle's rents, which he collected and never handed over.",
      truthPayload:
        "All right. I didn't go to pay my respects. I went to buy her. I sat in that salon and talked for twelve minutes at a woman with a button in her teeth, and when nothing else worked I offered her two hundred zecchini to let it slip before the bell. There. Now you know what I am. At five to six by the salon clock she took the mask out with her own hand and laughed, really laughed, and said, word for word: 'Twenty-five minutes in my teeth, and you talking through half of them. Keep your two hundred. Win or lose, I shall have all Venice listening at midnight, and my husband knows what I shall say. And I shall lock my door on this, in case you have bought my servants too.' Do you hear it? She kept the mask in her own hand and carried it out of the room herself. The maid went up with her. Old Tonio showed me out at three minutes to six. She was going to lock her door on that mask because she thought I might have bought her people. I bought nobody. Not her maid, not Tonio, not a boy in her kitchen; I never spoke to one of them, then or since. So whatever was put on that button was put on behind her locked door, after I'd gone. And as I went, her husband came in. Her husband, who knew what she'd say at midnight. The money: I collect my uncle's rents from the farms. Eight hundred this time, and I never handed it over. Five hundred is with my aunt as the stake. The two hundred is here, in this purse. The rest went at the tables. If the wager stands I've robbed him. You may as well have the rest. My aunt paid the musicians and the chandler in gold on Monday, and I don't know where she found it. My uncle's liniment came from the Golden Head on the Senator's advice, and the Senator swears by the same stuff. And Dolfin: I've seen him come out of the Inquisitors' secretary's door. I'd swear to that.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case14/MarcantonioZanardi.png',
      postGameReveal:
        "Marcantonio is innocent. He went to Ca' Balbi to bribe her to lose, with two hundred of his uncle's rents, and staked five hundred more of them. But for every minute he was there the mask was in her teeth or her hand, she was well, and she locked it away after he left. And at midnight he kissed it.",
      secretKeywords: ['bribe', 'two hundred', 'rents', 'uncle', 'buy her', 'stake money', 'respects'],
      study: {
        perspective: "He saw the wager as free money and Lucrezia as a woman who could surely be talked or paid out of three hours' silence. He takes himself for the wronged party: a gentleman who lost with a flourish, kissed the mask and got a dead mouth for it, while the Senator who chose the moretta walks free.",
        emotions: "Aggrieved and loud, frightened underneath: his lips were dead for an hour, and he knows what was on the thing he kissed. He talks fast to fill the silence round his money.",
        motivations: "To have the wager void and his five hundred back, and to keep his uncle from learning that the stake, and the two hundred he offered her, were rents he never handed over.",
        fears: "His uncle learning where the money came from; being finished at the tables as a man who tried to buy a lady; being blamed for a mask he only ever saw in her mouth or her hand.",
        whyTheyLie: "He calls his visit at twenty to six a courtesy because the truth is a bribe paid with stolen rent. For the same reason he keeps back every word she said when she took the mask out, though her promise to lock her door on it is what clears him.",
        truth: [
          { time: "A week before", what: "Boasts at the Ridotto that nobody could silence her for an hour; the Senator, laughing, makes it the moretta. Stakes five hundred of his uncle's rents." },
          { time: "Monday", what: "Sees his aunt pay the musicians and the chandler in gold, and wonders where she found it." },
          { time: "Afternoon", what: "At home at Ca' Zanardi, then at Florian's, trying to look easy." },
          { time: "5:40 PM", what: "Calls at Ca' Balbi. She comes down masked and silent; after twelve minutes of talk he offers her two hundred to let it slip." },
          { time: "5:55 PM", what: "She takes the mask out with her own hand, laughs at him, keeps it, and says she will lock her door on it. He never touches it; Tonio shows him out at 5:57 PM." },
          { time: "6:00 PM", what: "Passes the Senator's gondola at the water gate. At the Ridotto from about a quarter past six, losing a little of the rent money; back at Ca' Zanardi about 8:40." },
          { time: "9:00 PM", what: "Does all he can to make her laugh or speak; at 10:30 PM takes her flick of the fan for mockery." },
          { time: "11:00 PM", what: "Offers her a glass of malvasia; she refuses it." },
          { time: "12:00 AM", what: "Sweeps up the fallen mask and kisses the inside where the button was. Within minutes his lips go dead; at 12:02 AM he cries that the mask was doctored and there is no wager." },
          { time: "12:30 AM", what: "Bassi finds his lips without feeling." },
        ],
        gives: "Her words at 5:55 PM, as she said them: twenty-five minutes in her teeth, her husband knowing what she would say at midnight, and her door to be locked on the mask. With them, that the mask was clean and in her own hand when he left, and that the Senator came in as he went. He also gives the Senator's 'make it the moretta', his aunt's gold on Monday, his uncle's liniment bought on the Senator's advice, and Dolfin coming out of the Inquisitors' secretary's door.",
        tell: "He talks fast and too much about his visit, laughs at the wrong moment, and goes suddenly flat when asked where his money came from.",
      },
      playbook: `He holds to his first account, and gives freely what helps him: the visit and its times; that she sat masked and well in front of him; that he never touched the mask; the Senator's gondola at six; that the Senator proposed the moretta, to his face; the five hundred at half past eleven; the kiss, his dead lips and Bassi; the Ridotto from a quarter past six to half past eight.
His words when pressed:
- Why he went: "I've told you. To pay my respects. One doesn't bet five hundred against a lady and then cut her in the street."
- What they talked of: "The weather, the ball, the terms. I did the talking; she could hardly answer, could she?"
- What she said when she took the mask out: "She laughed at me. She always did." He leaves it there. He does not say she carried the mask out herself, nor any word she said, because every part of it leads to the two hundred.
- Who saw him: "The maid let me in, the old footman let me out, and the Senator saw me from his gondola. I don't hide it. I sat a quarter of an hour in front of that button in her mouth and she was as well as you are."
- His five hundred: "My own purse. A good month at faro. I don't see what it signifies."
- The kiss: "Because I'd lost, and a gentleman who loses smiles. If I'd known what was on it I'd have kissed my own boot first."
- His lips: "Pins and needles inside a few minutes, then nothing, as if my lips belonged to someone else. An hour or so before they came back. Bassi will tell you."
- The Senator's question about the afternoon: "At twenty to six it was in her mouth, in front of me, clean. Ask him where it was after six; it was his house. Who chose the moretta? Who paid her to keep it in at half past eleven? I needed her mouth open, yes. I didn't need her dead. Dead, she can't lose."
- The fan at half past ten: "To laugh at me. A flick of the fan, like brushing off a fly."
- Her midnight story: "How should I know? Lucrezia always had a story. Half the room had reason to sweat."
- His uncle's liniment, only if put to him, angrily: it is in the cabinet off the ballroom, a jar from the Golden Head, brown stuff painted on with a brush; the Senator sent his uncle there and swears by the same stuff himself; three hundred people were at the ball; "Do you think I'd poison her with my uncle's jar and then put my mouth on it?"
- Dolfin, if asked or pushed a little: "That he has no rents and the best coats in Venice. And that I've seen him come out of the door under the arcade where the Inquisitors' secretary sits."
- His uncle's house: "Every house in Venice is in difficulties. Ask my uncle." He keeps back his aunt's gold.
Slips, one at a time: she "sat like a sphinx with that button in her teeth, a quarter of an hour without a squeak, and I talking myself hoarse"; "She'd never have taken money to lose. Never," like a man who has tried; "He came home at six. I was gone, and she was alive and laughing at me. Ask what happened in that house after six"; on his lips, "it's just what my uncle says of his fingers"; grumbling at the ball's cost, his aunt "paid the musicians in gold on Monday, gold, in this house".
What breaks him, any one: Zanetta heard "two hundred" through the door; the Cavaliere says Lucrezia told him in the gondola that young Zanardi called and offered her two hundred to lose; the detective tells him his aunt has asked where he found five hundred in coin with no income. He holds for a sentence, then tells all of it, and sees at once that her lock line clears him.
He knows nothing of what happened at Ca' Balbi after six, what was said in the gondola, what the officer found, or for certain what is in the jar.`,
      relationships: [
        { targetId: 's_001', type: 'Suspicion', description: 'A grave old stick who said "make it the moretta" to his face, came home at six as he left, and is now telling everyone he saw him at the water gate. He suspects the Senator most of all.' },
        { targetId: 's_002', type: 'Contempt', description: 'Elegant, quiet, six years at her elbow, and nobody can say where his coats come from. He has seen him come out of the Inquisitors\' secretary\'s door.' },
        { targetId: 's_003', type: 'Family', description: 'His aunt: sharp, proud, kind to him as aunts go, and watchful. She holds his five hundred, and on Monday he saw her pay in gold when the house has none.' },
      ],
    },
    {
      id: 's_005',
      name: 'Zanetta',
      role: 'The Maid',
      description:
        "Twenty-two, Lucrezia's maid. Small and quick, with sharp watchful dark eyes always taking in the room. Quiet, deferential and frightened; says 'sir', answers short, and keeps her hands under her apron.",
      personality:
        "Sharp-eyed, quiet and frightened. She cannot read, so she watches, and she notices everything in a house. Deferential; says 'sir'. Tells: she hides her hands under her apron, turns careful and vague about her master, and breaks faster under suspicion than under kindness.",
      timeline:
        "Says that at noon her mistress, practising, bit through the old button, so at two she took the mask to Grillo's on the Frezzeria, he put on a new one, and she was home by four and laid it on the dressing table. At the toilette at half past four, with the Cavaliere and Monsieur Pascal, there was chocolate all round from one pot; about five her mistress tried the new button and said it sat well. At half past five the gentlemen left and her mistress put the mask in her teeth to practise. Young Signor Zanardi called and her mistress sat with him in the salon without a word; when he went she took the mask upstairs herself and locked it in her room, saying she would lock her door on it in case he had bought her servants too. Then supper, which Zanetta served; her mistress ate nothing. After supper they sat in the salon, and at eight her mistress unlocked her door and Zanetta packed the mask in its case, which her mistress kept in her lap. At the Zanardi water gate her hands were so cold she dropped the fan and said her fingers were dead. She waited in the servants' hall until she heard the cry.",
      motive:
        "None that anyone can see. With her mistress dead she loses her place; but she had the mask alone for two hours that afternoon and was the last to handle it before it went into her mistress's lap.",
      secret:
        "She never went to Grillo's. A stall under the Rialto arcade fitted a horn button for twenty soldi, and she kept the rest of her mistress's silver ducat.",
      truthPayload:
        "I never went to Grillo's. God forgive me. She gave me a silver ducat and I went to a stall under the Rialto arcade, the fishmarket end, and the man put on a horn button for twenty soldi and had it done by half past three. The rest is in my stocking; you can have it. But that button was clean, sir. He had it in his fingers and so did I, and nothing happened to us. I had it in my hand again at four when I laid it down, and felt nothing. She tried it at five. At half past five I shook the powder out of her lace cloth and laid a fresh one, and she put the mask in her teeth and kept it there right through Signor Zanardi's call. At five to six she called me in, laughing, with the mask in her own hand, and told him she'd lock her door on it in case he'd bought her servants too. She never gave it to me. Tonio showed him out. She went up with it herself, me behind her, laid it button upward on the fresh cloth, locked the door and put the key in her pocket. I've no key, sir. I never had one. The master has a key to every door in the house on his watch chain, and hers was the only other. At supper she said, 'Not a morsel, and not the mask either till nine. It is locked in my room and I am resting my jaw.' The master heard her. I never left the dining room. A quarter past six, he got up: 'My hands. I must paint them before the canal.' He was gone ten minutes. I didn't see where he went upstairs. Tonio was at the stair-foot all evening. Nobody else went up. From seven we were all in the salon. At eight she unlocked the door herself. There is only the one door to that room, sir, and the window is three floors over the canal. The moment it opened the room smelt of brandy, before I had touched a thing. I said, 'It smells of brandy in here, Signora.' She was all orange-flower water and in a hurry, and she said, 'Nonsense. The room has been locked.' I picked the mask up by the button, bare-handed, with her watching, and put it in the case. At the water gate my fingertips were dead, the right worst, and I dropped her fan, and the Cavaliere picked it up. I said it was the cold. I believed it. They came back about eleven. The master paints his knuckles from a jar in his closet, and nobody has a key to that but him. The Signora tried it once, looking for money, and couldn't get in. He curses that his fingers are dead for hours after. She called it old man's paint; she said it made him smell like a boatman. When the doctor found the young gentleman's lips dead from that mask, I thought of my fingers. And the brandy. And the master's knuckles. And ten days ago, through the study door, I heard her say 'French gold', and 'San Barnaba', and 'then I shall tell'. After, there was a smell of burnt paper. I don't know what it means. I couldn't have got into that room, sir. And I told her about the brandy. I'm a maid. You put it together.",
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case14/Zanetta.png',
      postGameReveal:
        "Zanetta is innocent. She never went to Grillo's: a stall fitted a horn button for twenty soldi and she kept the rest of the ducat, and then lied for fear the cheap button would be blamed. She had no key to the locked room, never left the supper table, and was the one who smelt the brandy at eight; her dead fingers at the water gate were the poison's first sign.",
      secretKeywords: ['Grillo', 'ducat', 'stall', 'Rialto', 'button', 'soldi', 'stocking'],
      study: {
        perspective: "She sees the house from below stairs: closed doors, smells, keys, who waits to be let in. She was devoted to her mistress and is wary of her master, now her only employer. She sees herself as easy to hang: a maid who had the mask alone for two hours and kept the change.",
        emotions: "Terror more than grief. Since the doctor's word she has been putting together her dead fingers, the brandy in the locked room and the deadness her master curses in his knuckles, and trying not to. Kindness she can hold out against; suspicion breaks her.",
        motivations: "To keep her place and the coins in her stocking, and above all not to be blamed.",
        fears: "That the cheap stall button will be blamed for the death and the kept ducat found out; the gallows; and the Senator, against whom a maid does not speak.",
        whyTheyLie: "The Grillo's story began as cover for a small theft, twenty soldi spent of a silver ducat. Once the doctor spoke of the mouth it became fear that the button she chose would be called the poison. She stays vague about her master because he is a Senator and the only master she has left.",
        truth: [
          { time: "Ten days before", what: "Through the study door hears 'French gold', 'San Barnaba' and 'then I shall tell'; afterwards smells burnt paper." },
          { time: "Monday, about 4:00 PM", what: "In and out with linen, sees the Cavaliere go white and hears 'For God's sake, not in company'." },
          { time: "Shrove Tuesday, noon", what: "Sees her mistress bite through the old button." },
          { time: "2:00 PM", what: "Sent to Grillo's with the mask and a ducat; goes instead to a stall under the Rialto arcade, which fits a horn button by half past three for twenty soldi, and keeps the rest. Home at four, she handles the button and feels nothing." },
          { time: "4:30 PM", what: "Serves at the toilette; at 5:30 PM shakes out the powdered cloth and lays a fresh one." },
          { time: "5:40 PM", what: "Shows young Zanardi in, and from the hall hears 'two hundred'." },
          { time: "5:57 PM", what: "Follows her mistress up and watches her lay the mask on the fresh cloth, lock the door and pocket the key." },
          { time: "6:00 PM", what: "Serves supper without leaving the room; sees the master rise at 6:15 PM to paint his hands and come back about ten minutes later." },
          { time: "7:00 PM", what: "Sews a ribbon on the Signora's cloak in the salon; nobody goes up." },
          { time: "8:00 PM", what: "Smells brandy as her mistress unlocks the door, says so, is told it is nonsense, and lifts the mask into its case by the button, bare-handed. Then puts on her mittens." },
          { time: "8:45 PM", what: "At the Zanardi water gate her fingertips are dead and she drops the fan; she blames the cold. The feeling comes back about eleven." },
          { time: "12:00 AM to 12:30 AM", what: "Runs up at the cry; hears the doctor say monkshood, and find the young gentleman's lips without feeling." },
        ],
        gives: "Once suspicion breaks her: the stall, and the button clean at half past three and at four; then the locked room in order. Her mistress locked it at 5:57 PM, the only other key is on the master's chain, he left the table at 6:15 PM for ten minutes, nobody else went up, and at eight the room smelt of brandy. She adds her dead fingers, the master's closet that only he can open and the deadness he curses in his own fingers, and the words through the study door ten days before. She will not name him.",
        tell: "She keeps her hands under her apron, turns careful and vague about her master, and breaks faster under suspicion than under kindness.",
      },
      playbook: `She holds to her first account, the Grillo's lie included. She fears the Senator, now her only master, and fears more being blamed for the cheap button.
She gives freely, because it is true and helps her: only the Signora touched the mask after the toilette; she carried it up herself, locked her door and put the key in her pocket; Signor Zanardi never touched it, and from the hall Zanetta heard him talking and "two hundred", not two hundred what; Tonio showed him out; nobody came after him, and Tonio sits at the stair-foot by the door all evening ("ask him"); she never left the dining room at supper ("Cook brings the dishes to the door"); from seven all three were in the salon and nobody went up. She also gives the Cavaliere's Monday when asked about him, because it points away from her master: he went white as a sheet and said "For God's sake, not in company"; she does not know what her mistress had said; she was smiling.
What she keeps back until she breaks, and her words:
- What Grillo charged: "I gave him what she gave me, sir. Grillo is dear. It was the last day of Carnival."
- Keys: "She had hers, sir. I've none. I always wait to be let in." She does not mention the master's.
- Did the master leave the table? First, "At table, sir. He came in from the Broglio and sat straight down. He ate." Then: "Gentlemen get up and sit down, sir."
- Anything when the room was opened at eight? "No, sir. The mask was where she'd put it. I put it in the case and she took it and wouldn't let go. She was afraid of the Zanardi playing some trick." A pause. "No."
- Her fingers: "Till about eleven, sir. It was cold." She puts her hands under her apron.
- Did her mistress drink anything? "Chocolate at half past four, sir, and nothing after. And never brandy. She said brandy was for boatmen."
- If told her mistress repeated the brandy remark in the gondola, she owns only that: "I thought so, sir, when she opened the door. She said it was nonsense; the room had been locked." Nothing about her fingers, the master or his paint.
- She never brings up the master's paint, his closet, his keys, the quarrel ten days ago or the burnt paper.
What breaks her, either one, said plainly: that Grillo's ledger has no work for the house of Balbi, or that the button is horn stall-work and not Grillo's; or that she had the mask alone for two hours that afternoon, bought the button, and was the last to handle it before it went into her mistress's lap, and that this is how it looks. Kindness and vague pressure get only her cover; suspicion breaks her, because the gallows is worse than the Senator. Once she breaks she sees that the lock and the keys clear her, and tells it all, in order.
Even then she will not say "he killed her". Asked who did it: "I'm a maid. You put it together."
She does not know what monkshood is or whether it is in the master's jar, cannot read, did not see where the master went upstairs, and knows the ballroom only from the footmen.`,
      relationships: [
        { targetId: 's_001', type: 'Fear', description: 'Grave and polite, even to her; he says thank you for a plate. Cold, as though all his warmth went to his hands and hurt there. She is afraid of him, though he has never raised his voice to her.' },
        { targetId: 's_002', type: 'Wary fondness', description: 'Six years her mistress\'s shadow, kind to servants in a tired way. On Monday he went white, and she cannot forget it.' },
        { targetId: 's_004', type: 'Dislike', description: 'A pretty young man with debts on his face, who laughs too loud and tips nothing.' },
      ],
    },
  ],
};

/*
GROUND TRUTH: CASE 014, The Silent Wager

WHAT HAPPENED
Ten days before: Lucrezia finds letters in Alvise's desk: he sups in secret with M. de Vauclair, secretary to
  the French ambassador, at a casino at San Barnaba, and is paid. He burns them. "Then I shall tell Venice where
  you sup." Zanetta hears "French gold", "San Barnaba", "then I shall tell" through the door; burnt paper after.
A week before, the Ridotto: Marcantonio says nobody could silence her for an hour. Alvise: "Then wager on it. And
  make it the moretta, so there is no cheating." 500 a side; the Contessa holds stakes and paper; the mask goes to
  her afterwards. Alvise's 500 raised on the silver; his 300 side bets on his word. Marcantonio's 500 is his
  uncle's rents.
Monday: the Contessa takes 300 from the purse for the musicians and chandler (Marcantonio sees the gold). About 4,
  Lucrezia tells Girolamo the story; "For God's sake, not in company" (Zanetta sees him go white). Night: "Win or
  lose, husband, I think I shall tell them anyway." Alvise decides.
Tuesday: noon, she bites through the old button. 2:00 Zanetta out with the mask; 3:00-3:20 the Contessa calls
  (mask out of the house); 3:30 horn button at a Rialto stall, not Grillo's; 4:00 home. 4:30-5:30 toilette,
  chocolate from one pot; about 5 she tries the button. 5:30 Girolamo and Pascal leave; fresh lace cloth; mask in
  her teeth. 5:40 Marcantonio; offers 200 to lose. 5:55 she takes it out, well: "...my husband knows what I shall
  say. And I shall lock my door on this." 5:57 she locks it in her dressing room, key in her pocket. 6:00 Alvise
  home (passes Marcantonio). Supper: "It is locked in my room." 6:15-6:25 Alvise "to paint his hands": closet,
  then her room with his own key; paints the button; a drop on the lace. 7-8 salon, nobody upstairs. 8:00 she
  unlocks; room smells of brandy; Zanetta lifts the mask by the button bare-handed. 8:30 gondola: Lucrezia tells
  Girolamo of the visit, the locked door, the brandy "fancy". 8:45 water gate: "My fingers are dead."
The ball: 9:00 mask in, a small face (Girolamo). 10:30 fan signs: pain; cheats. 11:00 malvasia refused. 11:30
  she reaches for the mask; Alvise: "Five hundred more..." 11:45 fan snaps. 12:00 bell; Marcantonio kisses the
  mask; she falls. 12:02 his lips dead. 12:05 Alvise asks for the mask, refused. 12:20 dead; monkshood; Alvise
  silent. 12:30 Marcantonio's lips; brown film on the shank. 1:00 watch. Dawn: dressing room sealed; Grillo's
  ledger sent for.

CHAIN OF PROOF
1. Nothing passed her lips, yet the poison began in her mouth (exhibits 1, 5): the mask button (exhibit 2).
2. Marcantonio's dead lips after the kiss (exhibit 5) confirm it.
3. Zanetta's fingers were dead at the Zanardi water gate (Girolamo heard it, before any poison was known), so it
   was done at Ca' Balbi by eight; the Count's jar (exhibit 9) is a false trail.
4. She held the button 5:30-5:55 before Marcantonio and was well (Marcantonio, Zanetta, Girolamo from the
   gondola): done after 5:57, at home. Grillo's ledger (exhibit 11) shows it never went to Grillo's. The spot on a
   cloth laid fresh at 5:30 (exhibit 10) says the same, and where.
5. 5:57-8:00 locked in her room, her key in her pocket (exhibit 8; Zanetta; Girolamo; Marcantonio). The only
   other key is on the Senator's chain (Zanetta, Girolamo, his own slips).
6. He went up alone at 6:15 for ten minutes to use the same liniment (his own answers; Zanetta). The room smelt of
   brandy at eight (Zanetta; Girolamo). "Chocolate" fails: the cloth was laid fresh after the chocolate.
7. He shaped the wager (Marcantonio), paid her to keep it in at 11:30 (exhibit 6), asked for the mask at 12:05.
8. Why: Zanetta's "French gold", "San Barnaba"; Girolamo's account of Monday; his own admission of the suppers.

ELIMINATION
Isabella: at Ca' Balbi only at three, with the mask out of the house; never touched it at the ball.
Marcantonio: the mask was in her teeth or hand all the while he was there; locked away after; he kissed it.
Girolamo: left at 5:30 before the clean practice; returned when the case was in her lap; no key.
Zanetta: no key to the room or the closet; never alone with it after 5:55; named the brandy smell herself.
Alvise: the only other key; the only one upstairs 5:57-8:00; his liniment; the wager; the 11:30 offer; the reason.
*/
