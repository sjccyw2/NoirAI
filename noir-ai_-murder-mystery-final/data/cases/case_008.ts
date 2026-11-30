
import { Scenario } from '../../types';

export const CASE_008: Scenario = {
  id: 'case_008',
  title: 'The Dead Man\'s Hand',
  era: 'Wild West, 1870',
  difficulty: 'Easy',
  introText: `Deadwood, Dakota Territory, 1870. The Gem Saloon is a place where fortunes are won on the turn of a card and lost at the barrel of a gun. The piano plays a jaunty tune to cover the sound of breaking glass and angry shouts. You are a U.S. Marshal passing through, but your rest is cut short by a gunshot from upstairs.

Sheriff "Iron" Bill Cody has been found dead in the poker room above the saloon. He is slumped over a table, a bullet in his back. On the table lies a winning hand—a Royal Flush. But Iron Bill was known for two things: his terrible luck at cards and his lightning-fast draw. He never sat with his back to the door, and tonight is no different. His chair faces the door; his back is to the window.

The room has only one door, and it was guarded. The window opens to a sheer drop. The only people in the room were the players. The air smells of gunpowder, cheap whiskey, and fear. The town is on edge; a lynch mob is forming outside. You need to find the killer before they hang the wrong man.`,
  commonKnowledge: "Sheriff 'Iron' Bill Cody was found dead in the poker room above the Gem Saloon. He had been shot in the back while seated at a poker table. A single gunshot was heard throughout the saloon, and the town is now in a state of high tension.",
  summary: "Deadwood, 1870. A sheriff shot in the back holding a Royal Flush. Deal with outlaws and card sharps in a high-stakes Wild West saloon.",
  tags: ["#WildWest", "#Saloon", "#Poker"],
  crimeScene: {
    victimName: 'Sheriff Bill Cody',
    causeOfDeath: 'Gunshot wound to the back (Derringer)',
    location: 'Private Poker Room, The Gem Saloon',
    timeOfDeath: '10:00 PM',
    clues: [
      'A Derringer pistol hidden inside a beaded lady\'s reticule; the clasp is bent, as if it was forced open in a hurry.',
      'Five aces found in the deck (Cheating).',
      'The Sheriff is seated facing the door; a chair pushed back behind him suggests someone was standing at his back. The entry wound on his vest is ringed with powder burns, indicating a close-range shot from directly behind.',
      'Ace of spades is slightly bent and smudged at the corner.',
      'A crumpled court ruling from a land dispute: The "signature" is just a shaky letter "J".'
    ],
    backgroundStory: 'The Sheriff was playing a high-stakes game to win back the deed to his family ranch, land rumored to sit on a rich gold vein.'
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case8/Crimescene.png',
  killerId: 's_003',
  globalTimeline: [
    { time: "9:00 PM", description: "The game begins. Tension is high.", witnesses: ["all"] },
    { time: "9:30 PM", description: "Miss Kitty serves drinks. Slips a note to the Gambler.", witnesses: ["s_002", "s_001"] },
    { time: "9:45 PM", description: "The Rancher accuses the Sheriff of cheating. A fight nearly breaks out.", witnesses: ["s_004"] },
    { time: "9:55 PM", description: "The Deputy enters, moves to stand directly behind the Sheriff’s chair, and says he's 'guarding' him.", witnesses: ["s_001", "s_002", "s_004", "s_005", "s_003"] },
    { time: "10:00 PM", description: "The final card is dealt. Everyone looks at the Sheriff’s winning hand. A shot rings out from directly behind him.", witnesses: ["s_001", "s_002", "s_004", "s_005", "s_003"] },
    { time: "10:05 PM", description: "The Outlaw tries to grab the pot and run.", witnesses: ["s_005"] },
  ],
  suspects: [
    {
      id: 's_001',
      name: 'Ace Maverick',
      role: 'The Gambler',
      description: 'Slicked hair, fancy vest, card up his sleeve.',
      personality: 'Charming, slippery, deceitful.',
      timeline: 'Claims he was shuffling the deck.',
      motive: 'The Sheriff arrested him for fraud in the last town.',
      secret: 'He was cheating with the extra ace.',
      truthPayload: 'I was palming an Ace! I cheated. But that\'s it. I didn\'t shoot him, I just wanted the pot.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case8/AceMaverick.png',
      postGameReveal: 'Ace is innocent. He was cheating at cards, but he didn\'t shoot the Sheriff.',
      secretKeywords: ['cheat', 'ace', 'sleeve', 'card', 'deck'],
      relationships: [{targetId: 's_002', type: 'Partner', description: 'Splits winnings with Kitty.'}]
    },
    {
      id: 's_002',
      name: 'Miss Kitty',
      role: 'The Saloon Girl',
      description: 'Red feather boa, heavy makeup, sharp eyes, always clutching a small beaded purse.',
      personality: 'Flirty, street-smart, tough.',
      timeline: 'Claims she was by the door, pouring drinks for the players.',
      motive: 'The Sheriff threatened to shut down the saloon.',
      secret: 'She owns the Derringer but claims it was stolen.',
      truthPayload: 'The gun is mine. My Derringer. But it was stolen from my purse! I looked for it at 9:30 and it was gone. At ten I was by the door with the tray when the shot went off behind the Sheriff.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case8/MissKitty.png',
      postGameReveal: 'Kitty is innocent. The Deputy stole her gun earlier to frame her.',
      secretKeywords: ['gun', 'pistol', 'stolen', 'purse', 'derringer', 'shoot', 'shot', 'revolver'],
      relationships: [
        { targetId: 's_001', type: 'Partner', description: 'Runs small cheating schemes with Ace and quietly splits some of his winnings.' },
        { targetId: 's_003', type: 'Fear', description: 'Knows the Deputy is corrupt.' },
        { targetId: 's_003', type: 'Suspicion', description: 'Has seen Clay take envelopes of cash from Black Jack in dark corners of the saloon.' }
      ]
    },
    {
      id: 's_003',
      name: 'Deputy Clay',
      role: 'The Lawman',
      description: 'Shiny badge, nervous sweat, hand on holster, and a coin purse that jingles loudly.',
      personality: 'Cowardly, ambitious, corrupt.',
      timeline: 'Claims he was standing by the door, guarding the room.',
      motive: 'He wanted to be Sheriff and run the town\'s protection racket.',
      secret: 'He has been taking bribes from the Outlaw gang.',
      truthPayload: 'I take money on the side, alright. Black Jack pays me to keep the heat off his boys. Cody was getting too curious about where my extra coin was coming from, so he made me stay on my feet this game, said I was to "stand behind him and keep order." I was right at his back, close enough to see every card and every chip on that table.',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case8/DeputyClay.png',
      postGameReveal: 'Deputy Clay is the killer. He shot the Sheriff in the back to take his job and control the gold mine deed.',
      secretKeywords: ['bribe', 'money', 'gang', 'protection', 'racket', 'envelope'],
      relationships: [{targetId: 's_005', type: 'Ally', description: 'Works with the Outlaw, always seems to find extra "protection money" after Black Jack rides into town.'}]
    },
    {
      id: 's_004',
      name: 'Old Man Jed',
      role: 'The Rancher',
      description: 'Weather-beaten face, dusty clothes, angry.',
      personality: 'Grumpy, honest, loud; covers up confusion with bluster when asked to read or count.',
      timeline: 'Claims he was staring at his bad hand.',
      motive: 'The Sheriff ruled against him in a land dispute.',
      secret: 'He is illiterate and didn\'t know what cards he held.',
      truthPayload: 'I can\'t read! I don\'t know numbers neither. I was just holding the cards hoping they were good.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case8/OldManJed.png',
      postGameReveal: 'Jed is innocent. He couldn\'t read the cards, let alone plan a murder.',
      secretKeywords: ['read', 'illiterate', 'letters', 'words', 'dumb'],
      relationships: [{targetId: 's_001', type: 'Victim', description: 'Lost his cows to Ace last week after signing some papers.'}]
    },
    {
      id: 's_005',
      name: 'Black Jack',
      role: 'The Outlaw',
      description: 'Black hat, scar, menacing silent type.',
      personality: 'Dangerous, quiet, violent.',
      timeline: 'Claims he was seated opposite the Sheriff, watching the game.',
      motive: 'The Sheriff killed his brother.',
      secret: 'He was actually there to rob the winner, not kill the Sheriff.',
      truthPayload: 'I was going to rob the pot. I don\'t kill for free. I was sitting across from Cody, waiting for the last card. When the shot came, it was from behind him, not from my side.',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case8/BlackJack.png',
      postGameReveal: 'Black Jack is innocent. He drew his gun to rob the pot, but the Deputy fired first.',
      secretKeywords: ['rob', 'steal', 'money', 'pot', 'thief'],
      relationships: [{targetId: 's_003', type: 'Partner', description: 'Pays the Deputy to stay out of jail.'}]
    }
  ]
};

/*
GROUND TRUTH - CASE 008: The Dead Man's Hand

TIMELINE:
9:30 PM - Miss Kitty (s_002) notices her Derringer is gone from her purse.
9:45 PM - Argument breaks out. Sheriff has a Royal Flush.
9:55 PM - Deputy Clay (s_003) enters room and stands directly behind the Sheriff "guarding" him.
         - POSITION: Sheriff faces the door, back to the window (blocked drop) or wall. Clay is the only one behind him.
         - WEAPON: He has the stolen Derringer in his boot.
10:00 PM - As the final cards are revealed, Clay draws and shoots the Sheriff in the back.
         - MOTIVE: He wants to take over the town and the ranch deed in the pot, now known to sit on a rich gold vein.
         - WITNESSES: Everyone sees the shot come from behind the Sheriff, where only Clay stood.
10:05 PM - Black Jack (s_005) lunges for the money, causing chaos that Clay uses to blend in.

LOGIC CHECK:
- Shot in the back. The Sheriff faced the door, so the shooter was behind him.
- Only the Deputy was standing behind the Sheriff. The other players were seated across from him or to the side.
- Kitty was by the door serving drinks.
- Weapon was a Derringer (ladies' gun). Kitty owned it, but Clay stole it to frame her.
- Ace was cheating but non-violent.
- Jed was illiterate and didn't even know he was losing.
*/
