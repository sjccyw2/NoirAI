
import { Scenario } from '../types';

export const CASE_003: Scenario = {
  id: 'case_003',
  title: 'Jazz & Gin',
  era: 'New York, 1924',
  difficulty: 'Medium',
  introText: `Manhattan, 1924. The Prohibition Law has turned the city into a dry sponge, soaking up illegal spirits in hidden basements and back alleys. You find yourself at "The Blue Velvet," a speakeasy in Harlem that swings with the rhythm of hot jazz and cold gin. The air is thick with smoke, cheap perfume, and the thrill of breaking the law. But tonight, the music has stopped.

Jimmy "The Fingers" Moretti, the club's star saxophone player and a man with a smile that could charm a snake, has been found dead in his dressing room during the intermission. A silk stocking is wrapped tight around his neck, and his face is a shade of purple that doesn't match his suit. Jimmy was a man who lived loud—he owed money to the mob, broke hearts for sport, and played the sax like a man possessed.

The club is locked down. The patrons are restless. The police are on their way, but in this part of town, they're just another gang with badges. You have until the paddy wagons arrive to find the killer. Was it a crime of passion? A debt collected? or a professional hit? The gin is bathtub quality, but the murder is 100 proof.`,
  commonKnowledge: "Jimmy 'The Fingers' Moretti was found dead in his private dressing room at The Blue Velvet during the intermission between his jazz sets. The room was found in disarray, and patrons were held inside while the situation was assessed.",
  summary: "New York, 1924. A star saxophonist strangled in a Harlem speakeasy. Navigate gangsters, gin, and jealousy before the cops raid the joint.",
  tags: ["#Roaring20s", "#Speakeasy", "#Jazz"],
  crimeScene: {
    victimName: 'Jimmy Moretti',
    causeOfDeath: 'Strangulation (Silk Stocking)',
    location: 'Dressing Room, The Blue Velvet Speakeasy',
    timeOfDeath: '9:45 PM (During Intermission)',
    clues: [
      'A saxophone strap broken on the floor.',
      'A stack of IOUs signed by Jimmy found in his shoe.',
      'Sheet music for a new song, "The Traitor\'s Blues", torn in half.',
      'An empty matchbook from a rival speakeasy, "The Silver Canary", lies near the dressing room door.',
      'A newspaper clipping in Jimmy\'s trash about a rival gang boss being arrested after "new evidence" turned up.'
    ],
    backgroundStory: 'Jimmy was the star attraction. He was killed during the 45-minute intermission between sets. He was seen arguing with several people earlier.'
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case3/Crimescene.jpeg',
  killerId: 's_004',
  // The cold open. It shows the discovery, never the murder, and nothing in it
  // points towards or away from any suspect.
  opening: [
    {
      image: 'open/01-street.png',
      caption: 'New York, 1924. Prohibition.',
      say: 'New York, nineteen twenty-four. Prohibition has turned the city dry. So the city drinks in basements. In Harlem, behind a plain door, The Blue Velvet swings to hot jazz and cold gin.',
    },
    {
      image: 'open/02-jimmy.png',
      caption: 'Jimmy "The Fingers" Moretti.',
      say: 'The star of the house is Jimmy Moretti. The Fingers. He plays the saxophone like a man possessed. He owes money to the mob, and he breaks hearts for sport.',
    },
    {
      image: 'open/03-backstage.png',
      caption: 'Intermission.',
      say: 'Tonight, between sets, Jimmy goes back to his dressing room. He does not come out.',
    },
    {
      image: 'lineup',
      caption: 'Five faces in the club tonight.',
      say: 'Five faces in the club tonight. The owner. The singer. The bouncer. The pianist. And a dirty cop.',
    },
    {
      image: 'open/05-found.png',
      caption: '9:45 PM. The music has stopped.',
      say: 'He is found on the floor, a silk stocking wrapped tight around his neck. Dead since a quarter to ten.',
    },
    {
      image: 'lineup',
      caption: 'One of them did it.',
      say: 'The club is locked down. The police are coming, and here they are just another gang with badges. One of these five did it. Name the killer, detective, before the paddy wagons arrive.',
    },
  ],
  // The scene walk. Each hotspot is one exhibit; its line carries that exhibit's
  // facts and nothing more. Yaw and pitch are set from the finished panorama.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: 2, pitch: -12 },
    greeting: "Here we are, boss. Jimmy's dressing room, just as they found it. Look around, and tap anything that catches your eye, or just ask me.",
    hotspots: [
      {
        clue: 0,
        yaw: -22,
        pitch: -53,
        label: 'Leather strap',
        line: "A saxophone strap, boss. Lying on the floor, and it's broken.",
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: 63,
        pitch: -39,
        label: 'His other shoe',
        line: "Look what's in his shoe, boss. A stack of IOUs. And every one of them is signed by Jimmy.",
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: 94,
        pitch: -51,
        label: 'Torn sheet music',
        line: "Sheet music, boss, torn in half. It's a new song. The title on it is The Traitor's Blues.",
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: -54,
        pitch: -41,
        label: 'Matchbook',
        line: "A matchbook, boss, lying near the door. Empty. It's from The Silver Canary. That's a rival speakeasy.",
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: 132,
        pitch: -19,
        label: 'Wastebasket',
        line: "A newspaper clipping in Jimmy's trash, boss. A rival gang boss got arrested, it says, after new evidence turned up.",
        photo: 'scene/clue-5.png',
      },
    ],
    extras: [
      { name: 'The body', detail: "Jimmy Moretti, the club's star saxophone player, on the floor against the wall. Strangled. That's a silk stocking wrapped tight around his neck. Time of death, a quarter to ten, during the intermission." },
      { name: 'The saxophone', detail: "Jimmy's saxophone, lying across his legs. Nothing about it that helps yet." },
      { name: 'The door', detail: 'The dressing room door, the way in and out. Nothing about it that helps yet.' },
      { name: 'The dressing table and mirror', detail: 'Face-cream jars, a small scent bottle, a comb, a brush and a powder puff, under a mirror ringed with bulbs. Nothing there that helps yet.' },
      { name: 'The coat on the hook, the jackets on the rail and the saxophone case', detail: "Jimmy's coat, his stage jackets and the empty case for his saxophone. Nothing in them that helps yet." },
      { name: 'The armchair, the chair, the rug, the radiator and the walls', detail: 'Old and worn, and nothing that helps us. There is no window in here.' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_003-onrtc.mp3', cues: [0,14.73,21.3,30.11,36.87] },
    panels: [
      {
        image: 'finale/onrtc-1.png',
        caption: 'Every note was Johnny\'s.',
        say: "Johnny Keys wrote The Traitor's Blues. Every note. Jimmy Moretti meant to play it tonight under his own name. And Jimmy had found out that Johnny was selling the boss's secrets to the Silver Canary. Hand over the song, or Jimmy talks.",
      },
      {
        image: 'finale/onrtc-2.png',
        caption: "A stocking from Lola's room.",
        say: "So Johnny takes a silk stocking from Lola LaRue's dressing room. One of the fancy pair she only wears on stage.",
      },
      {
        image: 'finale/onrtc-3.png',
        caption: '9:40 PM. Past the bouncer.',
        say: 'At twenty to ten, Tommy is at the back door, letting his pals in for free. Behind his back, Johnny slips through to the dressing rooms.',
      },
      {
        image: 'finale/onrtc-4.png',
        caption: '9:45 PM. The dressing room.',
        say: 'A quarter to ten. The sheet music tears in half. Then those long fingers pull the stocking tight.',
      },
      {
        image: 'finale/onrtc-5.png',
        caption: 'The song was his. So was the murder.',
        say: 'He said he was tuning the piano. But nobody heard a note. The stocking pointed at Lola. The torn song pointed home. The killer is Johnny Keys.',
      },
    ],
  },
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "Jimmy Moretti took what he liked from everyone at The Blue Velvet, and tonight he was going to take Johnny Keys's song. He had found out that Johnny was selling the boss's secrets to a rival club and used it to demand his name on \"The Traitor's Blues\". Johnny took a silk stocking from Lola's dressing room, slipped past a distracted bouncer at 9:40 PM, and strangled Jimmy five minutes later. The stocking was meant to point at the singer; the torn sheet music points back at the pianist.",
    victim: {
      who: "Jimmy \"The Fingers\" Moretti, star saxophone player at The Blue Velvet and the reason the place is full. He has a smile that could charm a snake, owes money to the mob, and breaks hearts for sport. He treats the people around him as things to use: a lover, a bouncer to mock, a pianist to steal from.",
      perspective: "He thinks he is untouchable because the club cannot do without him. Other people's secrets are leverage to him, and he assumes the quiet man at the piano will hand over the song rather than be exposed.",
      emotions: "Cocky and careless. He winks at the crowd on his way backstage and laughs when Lola tells him about the baby.",
      motivations: "To take the bow for a new number tonight under his own name, to keep ahead of his debts, and to keep his options open, including quitting.",
      fears: "The IOUs hidden in his shoe say the debts weigh on him more than he lets on. He has no fear at all of Johnny, and that is the mistake.",
      lastHours: "9:00 PM, the first set ends and he goes backstage, winking at the crowd. 9:15 PM, Lola comes to tell him she is pregnant; he laughs, says it is not his, and she leaves in tears. 9:45 PM, Johnny Keys is in the dressing room with him; the sheet music is torn in half and Jimmy is strangled with a silk stocking.",
      holds: [
        { over: "s_001", what: "Owed him a lot of money and was threatening to quit, though he was also the only thing keeping the club packed." },
        { over: "s_002", what: "Was cheating on her with a chorus girl, and denied that the child she is carrying is his." },
        { over: "s_003", what: "Constantly insulted his intelligence." },
        { over: "s_004", what: "Had already stolen his music, knew he was selling Vinnie's secrets to the Silver Canary, and threatened to tell Vinnie unless his own name went on \"The Traitor's Blues\"." },
        { over: "s_005", what: "Knew about O'Malley's gambling ring." },
      ],
    },
    evidence: [
      { meaning: "A sign of violence in the room. It is not the weapon, which was the stocking.", points: [] },
      { meaning: "Jimmy's debts. They explain what Vinnie held over him, and why Vinnie had more to lose than to gain from his death.", points: ["s_001"] },
      { meaning: "The quarrel that killed him. Johnny wrote the song and Jimmy meant to play it tonight as his own, so a dispute over this sheet points at the musician.", points: ["s_004"] },
      { meaning: "The Silver Canary is the rival club Johnny has been selling Vinnie's tricks and recipes to. It puts him at the dressing room door and leads to his secret.", points: ["s_004"] },
      { meaning: "The 'new evidence' was planted by O'Malley last week. The clipping is the thread to his secret.", points: ["s_005"] },
    ],
    solution: {
      how: "Johnny Keys took one of Lola's stage stockings from her dressing room, slipped past Tommy at 9:40 PM while the bouncer was letting his pals in at the back door, and strangled Jimmy in his dressing room at 9:45 PM.",
      why: "Jimmy had found out that Johnny was selling Vinnie's secrets to the Silver Canary and was using it to force his own name onto \"The Traitor's Blues\", a song Johnny wrote. Johnny faced losing the song tonight and his living by tomorrow.",
      proof: [
        "Jimmy was alive at 9:15 PM, when Lola left him.",
        "Johnny says he was tuning the piano on stage, but Lola heard no piano from the ladies' room and nobody else heard a note.",
        "Tommy saw Johnny slip past towards the dressing rooms at 9:40 PM.",
        "The torn sheet music is \"The Traitor's Blues\", which Johnny wrote and Jimmy meant to claim.",
        "The stocking came from Lola's dressing room, where one went missing tonight; it was taken to point at her. The Silver Canary matchbook by the door leads to the club Johnny sells secrets to.",
        "Vinnie needed his star alive, Tommy was at the back door with his pals, and O'Malley did not reach the bar until 9:50 PM.",
      ],
    },
    continuity: [
      "Johnny's post-game reveal says he strangled Jimmy 'in a fit of rage during the break'. The timeline, the ground-truth notes and the finale all have him take a stocking from Lola's room beforehand in order to frame her, which is planning, not rage. The frame also falls on the woman his relationship entry says he is secretly in love with.",
      "O'Malley's stated motive, that Jimmy knew about his gambling ring, appears nowhere else in the file; his playbook only has him refuse to say how Jimmy found out.",
    ],
  },
  globalTimeline: [
    { time: "9:00 PM", description: "First set ends. Jimmy goes backstage, winking at the crowd.", witnesses: ["all"] },
    { time: "9:15 PM", description: "Lola argues with Jimmy in his dressing room. Leaves crying.", witnesses: ["s_002", "s_003"] },
    { time: "9:30 PM", description: "Boss Vinnie goes to count the till (Secretly checks poisoned booze stock).", witnesses: ["s_001"] },
    { time: "9:40 PM", description: "Johnny Keys slips backstage while Tommy is distracted letting his pals in the back door.", witnesses: ["s_004", "s_003"] },
    { time: "9:45 PM", description: "Johnny strangles Jimmy with a stocking he stole from Lola's room.", witnesses: [] },
    { time: "9:50 PM", description: "Detective O'Malley arrives at the bar for his weekly payoff.", witnesses: ["s_005", "s_001"] },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Boss Vinnie',
      role: 'The Owner',
      description: 'Fat, pinstripe suit, sweating profusely. Rings on every finger.',
      personality: 'Threatening, boisterous; pushes the house gin hard, nervous about the cops.',
      timeline: 'Claims he was in the office counting the night\'s take.',
      motive: 'Jimmy owed him a lot of money and was threatening to quit.',
      secret: 'He is serving poisonous wood alcohol to save money.',
      truthPayload: 'Alright, keep it down! The booze is bad, okay? It\'s wood alcohol. I was checking the stock at 9:30. I can\'t have the cops find that, or I\'m ruined. Why would I ice the only guy that keeps this joint packed? They come for his sax, then they drink my gin.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case3/BossVinnie.png',
      postGameReveal: 'Vinnie is innocent. He wouldn\'t kill his star attraction; Jimmy was the only reason people drank the bad booze.',
      secretKeywords: ['poison', 'alcohol', 'wood', 'methanol', 'blind', 'bad stuff'],
      study: {
        perspective: "Jimmy is a debtor and a headache, but he is also the till. People come for the sax and then they drink the gin. To Vinnie the murder is bad for business first, and a danger second, because it brings police into a club full of wood alcohol.",
        emotions: "Loud and threatening, sweating through it. He is far more nervous about the cops looking at his stock than about being suspected of killing a man.",
        motivations: "To keep the club open and full, and to keep the cheap, poisonous liquor from being found.",
        fears: "Ruin if the police find the wood alcohol. Losing his star draw has already happened.",
        whyTheyLie: "Counting the night's take in the office covers a trip to check the bad stock. He will be suspected of murder before he admits what is in the bottles.",
        truth: [
          { time: "9:30 PM", what: "Leaves, as he tells it, to count the till, and checks his stock of wood alcohol instead." },
          { time: "9:50 PM", what: "Detective O'Malley arrives at the bar for his weekly payoff from Vinnie." },
        ],
        gives: "A reason he would never have killed Jimmy: the saxophone is what sells the gin. His arrangement with O'Malley also explains why a detective was in the club at all.",
        tell: "Pushes the house gin hard and gets jumpy whenever the police are mentioned.",
      },
      playbook: 'Vinnie pays O\'Malley a weekly envelope to look the other way, including about the bad booze. Vinnie trusts his band and staff: he has no suspicion that any of them is disloyal or stealing from him, and knows nothing of Lola\'s private life.',
      relationships: [
        { targetId: 'victim', type: 'Star act', description: 'Jimmy \'The Fingers\', his star sax man and the reason the joint is packed. Owed Vinnie plenty and kept threatening to walk.' },
        { targetId: 's_005', type: 'Partner', description: 'The local law. They have an understanding, and Vinnie keeps him sweet. There is more to their dealings that he keeps private: before saying anything further about him, he consults memory.' },
        { targetId: 's_002', type: 'Employee', description: 'His singer. Pretty voice, lots of drama.' },
        { targetId: 's_003', type: 'Employee', description: 'His bouncer on the back door. Muscle, not brains, but loyal.' },
        { targetId: 's_004', type: 'Employee', description: 'His piano player. Quiet type; Vinnie barely notices him.' }
      ]
    },
    {
      id: 's_002',
      name: 'Lola LaRue',
      role: 'The Singer',
      description: 'Red dress, tear-streaked makeup. Stunningly beautiful but pale, very occassionally has one hand resting on her stomach.',
      personality: 'Emotional, dramatic; femme fatale who keeps pushing away offered alochol.',
      timeline: 'Claims she was fixing her makeup in the ladies\' room.',
      motive: 'Jimmy was cheating on her with a chorus girl.',
      secret: 'She is pregnant with Jimmy\'s child.',
      truthPayload: 'I\'m having his baby. I went to tell him at 9:15. He laughed... he said it wasn\'t his. I left crying and went to the ladies\' room. It was so quiet out there, no piano, nothing. Johnny wrote that new number, "The Traitor\'s Blues", you know. Jimmy said he\'d "polish it up" and put his own name on it. And one of my silk stockings went missing from my dressing room tonight, the fancy ones I only wear on stage. I didn\'t kill him, I loved him!',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case3/LolaLaRue.png',
      postGameReveal: 'Lola is innocent. She went to tell Jimmy about the baby, they argued, and she left to cry.',
      secretKeywords: ['pregnant', 'baby', 'child', 'expecting'],
      study: {
        perspective: "She loved Jimmy, knew he was cheating, and went to him anyway because of the baby. Johnny is the friend who comforts her, and she finds him creepy. She does not yet see that her missing stocking was meant to hang the murder on her.",
        emotions: "Grief and humiliation together. He laughed at her half an hour before he died, and she is still crying about the first when the second lands.",
        motivations: "To protect the child and herself, and to keep the pregnancy from becoming club gossip.",
        fears: "Being left alone with a baby and a scandal, and being blamed because the last anyone saw of them together was a quarrel.",
        whyTheyLie: "She really was in the ladies' room. What the story leaves out is why she was crying there: the argument in Jimmy's dressing room and the pregnancy behind it.",
        truth: [
          { time: "9:15 PM", what: "Goes to Jimmy's dressing room to tell him about the baby. He laughs and says it is not his. She leaves crying." },
          { time: "After 9:15 PM", what: "In the ladies' room. She notices how quiet it is outside: no piano, nothing." },
        ],
        gives: "Jimmy was alive when she left at 9:15 PM. She did not hear the piano Johnny says he was tuning, she knows Johnny wrote \"The Traitor's Blues\" and that Jimmy meant to put his own name on it, and one of her stage stockings went missing from her dressing room tonight.",
        tell: "Keeps pushing away the drinks she is offered, and now and then rests a hand on her stomach.",
      },
      relationships: [
        { targetId: 'victim', type: 'Lover', description: 'Jimmy, her fella and the star of the band. She loved him, even when he broke her heart. Now she\'s grieving and scared.' },
        { targetId: 's_004', type: 'Friend', description: 'Johnny comforts her, but she finds him creepy.' },
        { targetId: 's_001', type: 'Boss', description: 'Owns The Blue Velvet and pays her wages. Loud, and pushes his gin on everybody.' },
        { targetId: 's_003', type: 'Co-worker', description: 'Tommy, the bouncer on the back door. Big and slow, but never any trouble to her.' },
        { targetId: 's_005', type: 'Stranger', description: 'Never had any dealings with him; knows him only as a cop who comes into the club.' }
      ]
    },
    {
      id: 's_003',
      name: 'Tommy "The Wall"',
      role: 'The Bouncer',
      description: 'Broken nose, cauliflower ears, tuxedo bursting at seams, occassionally a bunch of rowdy pals waving at him from the alley.',
      personality: 'Dim-witted, loyal, aggressive.',
      timeline: 'Claims he was guarding the back door the whole time, keeping an eye on his pals outside.',
      motive: 'Jimmy constantly insulted Tommy\'s intelligence.',
      secret: 'He lets his friends in for free, stealing from Vinnie.',
      truthPayload: 'I... I let my pals in the back door around 9:40, okay? I was jawing with them. I\'m pretty sure I saw Johnny slip past me toward the dressing rooms, but I didn\'t wanna say nothing.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case3/TommyTheWall.png',
      postGameReveal: 'Tommy is innocent. He was distracted letting his pals in the back door when the killer slipped past.',
      secretKeywords: ['friends', 'free', 'sneak', 'back door'],
      study: {
        perspective: "Tommy sees things simply: Vinnie is the boss, the pals in the alley are his pals, and Jimmy was the man who called him stupid. He does not connect what he saw at the back door with what happened in the dressing room until someone makes him.",
        emotions: "Defensive and scared of Vinnie. He would rather look useless than look like a thief.",
        motivations: "To keep his job and keep Vinnie from learning that he lets his friends in for free.",
        fears: "Vinnie finding out about the free entry, which is stealing from the house.",
        whyTheyLie: "Guarding the back door the whole time covers the fact that he had it open for his pals, with his back to the corridor.",
        truth: [
          { time: "9:15 PM", what: "Witnesses Lola's quarrel with Jimmy; she leaves crying." },
          { time: "9:40 PM", what: "Lets his pals in at the back door and stands talking with them. He is pretty sure he sees Johnny slip past him towards the dressing rooms." },
        ],
        gives: "The sighting that breaks the alibi: Johnny heading for the dressing rooms at 9:40 PM, five minutes before Jimmy died, when he claims to have been on stage at the piano.",
        tell: "Slow to answer, quick to anger, and uneasy whenever the back door or his friends come up.",
      },
      playbook: 'At 9:15 PM he heard raised voices and saw Lola leave crying, but not what the quarrel was about.',
      relationships: [
        { targetId: 'victim', type: 'Co-worker', description: 'Jimmy, the star sax man. Always calling Tommy stupid. Tommy didn\'t like him much.' },
        { targetId: 's_001', type: 'Boss', description: 'His boss. Tommy\'s scared stiff of him and does what he\'s told. There is more he keeps from the boss: before saying anything further about Vinnie, he consults memory.' },
        { targetId: 's_002', type: 'Co-worker', description: 'The singer, Lola. Jimmy\'s girl. Always nice to Tommy.' },
        { targetId: 's_004', type: 'Co-worker', description: 'The piano player. Quiet guy, keeps to himself.' },
        { targetId: 's_005', type: 'Acquaintance', description: 'A cop. Tommy knows his face and keeps his mouth shut around him.' }
      ]
    },
    {
      id: 's_004',
      name: 'Johnny Keys',
      role: 'The Pianist',
      description: 'Thin, pale, long fingers. Nervous tic in his eye, faint smell of another joint\'s gin on his clothes.',
      personality: 'Jealous, quiet, resentment bubbling under surface; rumored to moonlight at rival clubs.',
      timeline: 'Claims he was tuning the piano on stage.',
      motive: 'Jimmy stole Johnny\'s music and claimed it as his own.',
      secret: 'He has been selling Vinnie\'s business secrets to a rival club.',
      truthPayload: 'Fine, you want the truth? I\'ve been slipping Vinnie\'s tricks and recipes to the Silver Canary for months now. Their bartender pays better than this whole band put together. Jimmy got wind of it. Said he\'d march into Vinnie\'s office after the last set and sing like a canary unless I let him put his name on my new tune, "The Traitor\'s Blues". That song is mine, every note of it, and he was gonna stand up there tonight and steal it from me in front of everybody. By tomorrow I\'d be out on the street, branded a traitor and a cheat, while he took the bow.',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case3/JohnnyKeys.png',
      postGameReveal: 'Johnny is the killer. He couldn\'t stand Jimmy stealing another song. He strangled him in a fit of rage during the break.',
      secretKeywords: ['sell', 'music', 'sheet', 'rival', 'business', 'secrets'],
      study: {
        perspective: "He believes he is the real talent in the band and that Jimmy has been taking the bow for his work. Selling Vinnie's tricks to the Silver Canary is, to him, fair pay for a man the club undervalues. Tonight Jimmy offered him a choice between losing his song and losing everything, and he decided on a third thing.",
        emotions: "Jealousy and resentment kept under a quiet surface, with a nervous tic in one eye. He is secretly in love with Lola and hated Jimmy for the way he treated her.",
        motivations: "To keep \"The Traitor's Blues\" as his own, and to stop Jimmy walking into Vinnie's office after the last set.",
        fears: "Being out on the street by morning, branded a traitor and a cheat, while Jimmy plays his song to applause.",
        whyTheyLie: "Tuning the piano on stage puts him in plain view for the whole intermission. It has to cover the walk past Tommy and the five minutes in Jimmy's dressing room.",
        truth: [
          { time: "Before 9:40 PM", what: "Takes a silk stocking from Lola's dressing room, one of the pair she only wears on stage." },
          { time: "9:40 PM", what: "Slips backstage towards the dressing rooms while Tommy is busy letting his pals in at the back door." },
          { time: "9:45 PM", what: "In Jimmy's dressing room. The sheet music is torn in half, and he strangles Jimmy with the stocking." },
        ],
        gives: "Admitting that he sells Vinnie's secrets to the Silver Canary gives the motive: Jimmy knew and was using it to take the song. What catches him is the alibi. Nobody heard the piano, Tommy saw him go backstage at 9:40 PM, the torn song is his, and a Silver Canary matchbook lies by the dressing room door.",
        tell: "A tic in his eye and the smell of another joint's gin on his clothes.",
      },
      relationships: [
        { targetId: 'victim', type: 'Bandmate', description: 'The band\'s star sax man, who liked taking the bows. Johnny keeps his opinion of him to himself.' },
        { targetId: 's_002', type: 'Obsession', description: 'Secretly in love with Lola. Hated Jimmy for mistreating her.' },
        { targetId: 's_001', type: 'Boss', description: 'Owns the club. Pays the band peanuts and never notices who does the real work.' },
        { targetId: 's_003', type: 'Co-worker', description: 'The bouncer. Big and dim; Jimmy liked to call him stupid.' },
        { targetId: 's_005', type: 'Stranger', description: 'A cop. Johnny\'s never had any dealings with him.' }
      ]
    },
    {
      id: 's_005',
      name: 'Det. O\'Malley',
      role: 'The Dirty Cop',
      description: 'Dirty trench coat, smells of whiskey. Badge tarnished. An overstuffed envelope bulges in his inner pocket.',
      personality: 'Corrupt, cynical, bullying; always hinting he can "fix" evidence for a price',
      timeline: 'Claims he was just arrived when the body was found.',
      motive: 'Jimmy knew about O\'Malley\'s gambling ring.',
      secret: 'He planted evidence on a rival gang member last week.',
      truthPayload: 'Look, I was here for my envelope, see? Vinnie pays me to keep the heat off. I was waiting at the bar at 9:50. I didn\'t see who went backstage. And that rival gang member last week, I planted the evidence on him.',
      isKiller: false,
      portraitUrl: "https://sjccyw.github.io/Mystery-Game/Case3/Det.O'Malley.png",
      postGameReveal: 'O\'Malley is innocent of the murder. He was at the bar waiting for his bribe envelope from Vinnie.',
      secretKeywords: ['plant', 'evidence', 'frame', 'setup', 'bribe'],
      study: {
        perspective: "He regards the club as a source of income and the law as something he sells by the yard. A dead saxophonist is a nuisance on payoff night, and possibly an opportunity.",
        emotions: "Cynical and bullying, with whiskey on his breath. He is at ease with the murder and not at all at ease with questions about his own cases.",
        motivations: "To collect his envelope from Vinnie and leave with his arrangements undisturbed.",
        fears: "Anyone looking into the evidence he planted on a rival gang member last week, or into the gambling ring Jimmy knew about.",
        whyTheyLie: "Saying he had only just arrived is close to the truth; what it hides is why he came, which is the weekly payoff, and it keeps the talk away from his own dirty work.",
        truth: [
          { time: "9:50 PM", what: "Arrives at the bar for his weekly payoff from Vinnie and waits there. He does not see who went backstage." },
        ],
        gives: "He reached the club after Jimmy was already dead, and his business was with Vinnie. The newspaper clipping in Jimmy's wastebasket leads to the evidence he planted.",
        tell: "Keeps hinting that he can fix evidence for a price. An overstuffed envelope bulges in his inner pocket.",
      },
      playbook: 'Vinnie is his cash cow, slipping him a weekly envelope to make trouble disappear, and he hints he has been helping Vinnie with some alcohol-related issues. He reveals the envelope only once his secret is earned. He will not say how Jimmy found out about his gambling ring.',
      relationships: [
        { targetId: 'victim', type: 'Acquaintance', description: 'The star sax player at the Blue Velvet. O\'Malley won\'t be shedding any tears.' },
        { targetId: 's_001', type: 'Arrangement', description: 'Owner of the Blue Velvet. They have an understanding, and O\'Malley likes to remind him of it. There is more to their dealings that he keeps private: before saying anything further about him, he consults memory.' },
        { targetId: 's_002', type: 'Stranger', description: 'Vinnie\'s singer. Never had any business with her.' },
        { targetId: 's_003', type: 'Acquaintance', description: 'Vinnie\'s back-door muscle. Knows his face, nothing more.' },
        { targetId: 's_004', type: 'Stranger', description: 'The piano player. Never had any business with him.' }
      ]
    }
  ]
};

/*
GROUND TRUTH - CASE 003: Jazz & Gin

TIMELINE:
9:00 PM - Set ends. Intermission.
9:15 PM - Lola (s_002) confronts Jimmy in dressing room.
         - TOPIC: Pregnancy. He rejects her. She leaves crying.
9:30 PM - Vinnie (s_001) goes to his office/storeroom.
         - SECRET: Checking his stock of wood alcohol (poisonous).
9:40 PM - Tommy (s_003) is at the back door.
         - SECRET: He lets his friends in for free, distracting him from the corridor.
9:40 PM - Johnny Keys (s_004) slips past the distracted Tommy.
         - MOTIVE: Jimmy stole his song "The Traitor's Blues" (torn sheet music found). Also, Jimmy threatened to expose Johnny selling secrets.
9:45 PM - Johnny enters dressing room. Strangles Jimmy with a stocking (stolen from Lola's room to frame her).
9:50 PM - Detective O'Malley (s_005) arrives at the bar.
         - ALIBI: Waiting for Vinnie to give him graft money.

LOGIC CHECK:
- Lola left at 9:15, Jimmy was alive.
- Vinnie was in his office (verified by O'Malley meeting him shortly after).
- Tommy was at the door but distracted, creating the window of opportunity.
- Johnny claimed to be tuning the piano, but the piano is on stage (visible), and witnesses would place him *not* there if pressed (or he used the noise of the club to mask his absence).
- The torn sheet music directly implicates a dispute over a song, pointing to the musician (Johnny).
*/
