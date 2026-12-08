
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
  globalTimeline: [
    { time: "9:00 PM", description: "First set ends. Jimmy goes backstage, winking at the crowd.", witnesses: ["all"] },
    { time: "9:15 PM", description: "Lola argues with Jimmy about the baby. Leaves crying.", witnesses: ["s_002", "s_003"] },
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
      relationships: [{targetId: 's_005', type: 'Partner', description: 'Pays O\'Malley to look the other way about the bad booze he serves.'}]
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
      relationships: [{targetId: 's_004', type: 'Friend', description: 'Johnny comforts her, but she finds him creepy.'}]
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
      relationships: [{targetId: 's_001', type: 'Boss', description: 'Terrified of Vinnie finding out about the free entry.'}]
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
      relationships: [{targetId: 's_002', type: 'Obsession', description: 'Secretly in love with Lola. Hated Jimmy for mistreating her.'}]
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
      truthPayload: 'Look, I was here for my envelope, see? Vinnie pays me to keep the heat off. I was waiting at the bar at 9:50. I didn\'t see who went backstage.',
      isKiller: false,
      portraitUrl: "https://sjccyw.github.io/Mystery-Game/Case3/Det.O'Malley.png",
      postGameReveal: 'O\'Malley is innocent of the murder. He was at the bar waiting for his bribe envelope from Vinnie.',
      secretKeywords: ['plant', 'evidence', 'frame', 'setup', 'bribe'],
      relationships: [{targetId: 's_001', type: 'Payoff', description: 'Vinnie is his cash cow, slipping him envelopes to make trouble disappear.  He hints that he has been helping Vinnie with some alcohol-related issues.'}]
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
