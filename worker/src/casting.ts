// Voice casting for every character.
//
// Each character has:
//  - a `design` prompt: a plain-language description used to create a custom
//    GPT-Live voice (scripts/design-voices.ts). Descriptions never name a real
//    person or a fictional character, per OpenAI's voice-design rules.
//  - a built-in fallback voice, picked automatically from the case's accent
//    pool so the game works before any custom voices exist.
//
// Designed voice ids live in voices.json ({ "case_001": { "s_001": "voice_…" } }).

import voicesJson from './voices.json';

export type Presentation = 'f' | 'm';

export interface Cast {
  presentation: Presentation;
  design: string;
  /** Overrides the case-level accent instruction for this character. */
  accent?: string;
  /**
   * This character is Conan himself (a suspect in a last case): his voice and accent are the partner's, whatever
   * `design` and `accent` say, and no voice is designed for the slot.
   */
  same?: 'partner';
}

export interface CaseCasting {
  /** Language the characters speak. "en" unless stated. */
  language: 'en' | 'yue' | 'zh';
  /** Sentence added to the actor's instructions, e.g. "Speak British English." */
  accent: string;
  /** Built-in voices to draw from, in preference order, per presentation. */
  pool: { f: string[]; m: string[] };
  /** Built-in voice for the player's partner and the narrator, where there are no designed voices (the Chinese-language cases). */
  partner: string;
  cast: Record<string, Cast>;
  /** The voice of whoever tells this case's cold open, when the case has a host of its own (Scenario.host). */
  host?: Cast;
}

const BRITISH = { f: ['halo', 'willow', 'pearl', 'gleam'], m: ['vesper', 'stone', 'ripple', 'meridian', 'beacon'] };
const AMERICAN = { f: ['gleam', 'delta', 'halo', 'pearl'], m: ['meridian', 'cinder', 'vesper', 'ripple', 'beacon'] };
const SOUTHERN = { f: ['delta', 'gleam', 'pearl'], m: ['cinder', 'meridian', 'stone', 'ripple', 'beacon'] };
const FRENCH = { f: ['brise', 'halo', 'gleam'], m: ['sillage', 'vesper', 'meridian', 'stone'] };
const JAPANESE = { f: ['harema', 'gleam'], m: ['shida', 'meridian', 'vesper', 'ripple', 'stone'] };

export const CASTING: Record<string, CaseCasting> = {
  case_001: {
    language: 'en',
    accent: 'Speak British English in the manner of Victorian London, 1885.',
    pool: BRITISH,
    partner: 'stone',
    cast: {
      s_001: { presentation: 'f', design: 'An adult woman in her forties with an upper-class English accent. Low, cool, controlled pitch with a crisp, cutting edge. Unhurried, clipped delivery, quiet but commanding.' },
      s_002: { presentation: 'm', design: 'An adult man in his thirties with a middle-class English accent. Light, slightly high, thin voice that wavers. Quick, breathless, hesitant delivery with nervous energy.' },
      s_003: { presentation: 'm', design: 'An adult man in his fifties with a refined English accent. Dry, low, precise voice with a faint rasp. Slow, measured, clinical delivery with very little warmth.' },
      s_004: { presentation: 'f', design: 'A young adult woman in her early twenties with a soft Irish accent. Gentle, breathy, quiet voice. Timid, careful delivery that trails off.', accent: 'Speak Irish English, as a young maid from Ireland working in Victorian London.' },
      s_005: { presentation: 'm', design: 'An adult man in his fifties with a booming, well-to-do English accent. Deep, gravelly, loud voice. Brisk, blustering, forceful delivery.' },
    },
  },
  case_002: {
    language: 'en',
    accent: 'Speak American English with the clipped slang of a neon-lit cyberpunk city in 2099.',
    pool: AMERICAN,
    partner: 'beacon',
    cast: {
      s_001: { presentation: 'f', design: 'A young adult woman in her twenties with an urban American accent. Bright, sharp, slightly nasal voice. Fast, sarcastic, streetwise delivery.' },
      s_002: { presentation: 'm', design: 'An adult androgynous voice with a neutral accent. Smooth, even, very clean tone with almost no pitch variation. Polite, precise, evenly paced delivery, like a courteous machine.', accent: 'Speak in a calm, courteous, slightly synthetic manner with perfectly even pacing. You are an android.' },
      s_003: { presentation: 'm', design: 'An adult man in his fifties with a crisp American corporate accent. Firm, cold, mid-low voice. Fast, impatient, clipped delivery.' },
      s_004: { presentation: 'f', design: 'An adult woman in her thirties with an American accent. Tense, thin, slightly hoarse voice. Rapid, muttering, anxious delivery.' },
      s_005: { presentation: 'm', design: 'An adult man in his forties with a rough American accent. Deep, tired, gravelly voice. Slow, flat, cynical delivery.' },
    },
  },
  case_003: {
    language: 'en',
    accent: 'Speak American English with a 1920s New York accent and Prohibition-era slang.',
    pool: AMERICAN,
    partner: 'stone',
    cast: {
      s_001: { presentation: 'm', design: 'An adult man in his fifties with a thick old New York accent. Heavy, wheezy, booming voice. Loud, jovial but menacing delivery.' },
      s_002: { presentation: 'f', design: 'An adult woman in her late twenties with a smoky New York accent. Low, velvety, tearful voice. Slow, dramatic, breathy delivery.' },
      s_003: { presentation: 'm', design: 'An adult man in his thirties with a blunt working-class New York accent. Very deep, thick, slow voice. Plodding, simple, heavy delivery.' },
      s_004: { presentation: 'm', design: 'An adult man in his thirties with a soft New York accent. Thin, quiet, reedy voice. Tight, restrained delivery with resentment under it.' },
      s_005: { presentation: 'm', design: 'An adult man in his fifties with an Irish-American New York accent. Rough, whiskey-worn, mid-low voice. Slow, sneering, bullying delivery.' },
    },
  },
  case_004: {
    language: 'en',
    accent: 'Speak American English in the terse register of a space-station crew in 2150.',
    pool: AMERICAN,
    partner: 'halo',
    cast: {
      s_001: { presentation: 'f', design: 'An adult woman in her thirties with a light Chinese accent in fluent English. Clear, tight, mid-pitched voice. Efficient, clipped, formal delivery.', accent: 'Speak fluent English with a light Chinese accent, in the terse register of a space-station officer.' },
      s_002: { presentation: 'm', design: 'An adult man in his fifties with a broad Australian accent. Gruff, gravelly, tired voice. Laconic, grumbling delivery.', accent: 'Speak Australian English, like a weary station engineer.' },
      s_003: { presentation: 'f', design: 'An adult woman in her forties with a soft neutral accent. Airy, distant, slightly monotone voice. Slow, dreamy, detached delivery.' },
      s_004: { presentation: 'm', design: 'An adult androgynous voice with a neutral accent. Flat, metallic-clean tone with no emotion. Even, literal, mechanical delivery.', accent: 'Speak in a flat, literal, emotionless manner with even pacing. You are a maintenance robot.' },
      s_005: { presentation: 'm', design: 'An adult man in his forties with a plain American accent. Tense, rough, strong voice. Fast, defensive, impatient delivery.' },
    },
  },
  case_005: {
    language: 'en',
    accent: 'Speak English with an Italian accent, as a member of a Tuscan wine family.',
    pool: AMERICAN,
    partner: 'vesper',
    cast: {
      s_001: { presentation: 'f', design: 'A young adult woman in her twenties with a light Italian accent in English. Bright, glossy, slightly whiny voice. Quick, breezy, self-absorbed delivery.' },
      s_002: { presentation: 'm', design: 'An adult man in his thirties with an Italian accent in English. Rough, warm, emotional voice. Fast, volatile delivery that cracks under pressure.' },
      s_003: { presentation: 'f', design: 'An adult woman in her fifties with an elegant Italian accent in English. Low, smooth, composed voice. Slow, deliberate, cool delivery.' },
      s_004: { presentation: 'm', design: 'An adult man in his forties with a strong rural Italian accent in English. Deep, earthy, intense voice. Proud, passionate delivery.' },
      s_005: { presentation: 'm', design: 'A man in his seventies with an Italian accent in fluent English. Dry, gravelly, quiet voice. Slow, weary, deliberate delivery.' },
    },
  },
  case_006: {
    language: 'en',
    accent: 'Speak English with a French accent, as someone working at the Paris Opera in 1890.',
    pool: FRENCH,
    partner: 'vesper',
    cast: {
      s_001: { presentation: 'f', design: 'A young adult woman in her early twenties with a soft French accent in English. Sweet, light, clear voice. Gentle, modest, careful delivery.' },
      s_002: { presentation: 'm', design: 'An adult man in his forties with an aristocratic French accent in English. Rich, slightly pompous tenor voice. Florid, wounded, theatrical delivery.' },
      s_003: { presentation: 'f', design: 'An adult woman in her fifties with a stern French accent in English. Low, dry, hard voice. Curt, tired, snapping delivery.' },
      s_004: { presentation: 'm', design: 'An adult man in his forties with a working Parisian French accent in English. Loud, hoarse, strained voice. Rapid, harried delivery.' },
      s_005: { presentation: 'm', design: 'An adult man in his fifties with a fussy French accent in English. Nasal, oily, mid-high voice. Anxious, officious delivery.' },
    },
  },
  case_007: {
    language: 'en',
    accent: 'Speak contemporary American English, as someone working at a San Francisco tech startup.',
    pool: AMERICAN,
    partner: 'halo',
    cast: {
      s_001: { presentation: 'm', design: 'An adult man in his thirties with an Indian accent in fluent English. Soft, tired, mid-pitched voice. Quick, mumbling, exhausted delivery.', accent: 'Speak fluent English with an Indian accent, like a burnt-out software engineer.' },
      s_002: { presentation: 'f', design: 'An adult woman in her late thirties with a polished American accent. Cool, low, steady voice. Precise, controlled, icy delivery.' },
      s_003: { presentation: 'f', design: 'An adult woman in her thirties with an American accent. Dry, sharp, slightly husky voice. Fast, probing, sceptical delivery.' },
      s_004: { presentation: 'm', design: 'An adult man in his late twenties with a relaxed Californian accent. Smooth, warm, lazy voice. Slow, charming, careless delivery.' },
      s_005: { presentation: 'm', design: 'An adult man in his forties with a flat American accent. Quiet, bored, low voice. Slow, indifferent delivery.' },
    },
  },
  case_008: {
    language: 'en',
    accent: 'Speak American English with an Old West frontier drawl of the 1870s.',
    pool: SOUTHERN,
    partner: 'stone',
    cast: {
      s_001: { presentation: 'm', design: 'An adult man in his thirties with a smooth Southern riverboat drawl. Silky, mid-pitched, confident voice. Easy, charming, slippery delivery.' },
      s_002: { presentation: 'f', design: 'An adult woman in her thirties with a Western American drawl. Husky, warm, knowing voice. Flirtatious but sharp delivery.' },
      s_003: { presentation: 'm', design: 'An adult man in his late twenties with a Western American drawl. Thin, nervous, slightly high voice. Hurried, blustering delivery.' },
      s_004: { presentation: 'm', design: 'An elderly man in his seventies with a rough rural Western drawl. Cracked, loud, weathered voice. Cantankerous, shouting delivery.' },
      s_005: { presentation: 'm', design: 'An adult man in his forties with a low Western drawl. Very deep, quiet, gravelly voice. Slow, sparse, menacing delivery.' },
    },
  },
  case_009: {
    language: 'en',
    accent: 'Speak American English, as crew of an isolated Arctic research station in 2040.',
    pool: AMERICAN,
    partner: 'vesper',
    cast: {
      s_001: { presentation: 'f', design: 'An adult woman in her thirties with a laid-back American accent. Cool, dry, slightly husky voice. Laconic, wisecracking delivery.' },
      s_002: { presentation: 'f', design: 'An adult woman in her forties with a Chinese accent in fluent English. Intense, tight, quick voice. Urgent, fervent delivery.', accent: 'Speak fluent English with a Chinese accent, as an obsessive research biologist.' },
      s_003: { presentation: 'm', design: 'An adult man in his fifties with a firm American military accent. Deep, hard, commanding voice. Short, rigid, clipped delivery.' },
      s_004: { presentation: 'm', design: 'An adult man in his fifties with a heavy Russian accent in English. Big, warm, rumbling voice. Jovial, talkative delivery.', accent: 'Speak English with a heavy Russian accent, as a jovial station cook.' },
      s_005: { presentation: 'f', design: 'An adult androgynous voice with a neutral accent. Bright, friendly, very clean tone with even pitch. Helpful, simple, evenly paced delivery, like a kindly machine.', accent: 'Speak in a friendly, helpful, slightly synthetic manner with even pacing. You are a medical droid.' },
    },
  },
  case_010: {
    language: 'en',
    accent: 'Speak formal English with a Japanese accent, as someone of feudal Kyoto in the year 1600.',
    pool: JAPANESE,
    partner: 'vesper',
    cast: {
      s_001: { presentation: 'm', design: 'An adult man in his forties with a Japanese accent in English. Deep, rough, quiet voice. Sparse, stoic, deliberate delivery.' },
      s_002: { presentation: 'f', design: 'An adult woman in her late twenties with a Japanese accent in English. Soft, melodic, poised voice. Graceful, measured, teasing delivery.' },
      s_003: { presentation: 'm', design: 'An elderly man in his seventies with a Japanese accent in English. Thin, gentle, slightly quavering voice. Slow, serene, humble delivery.' },
      s_004: { presentation: 'm', design: 'A young adult man in his early twenties with a Japanese accent in English. Unsteady, slightly slurred, mid-high voice. Rash, emotional delivery.' },
      s_005: { presentation: 'm', design: 'An adult man in his forties with a Japanese accent in English. Smooth, low, sly voice. Slow, insinuating delivery.' },
    },
  },
  case_011: {
    language: 'yue',
    accent: '只講廣東話（香港粵語），用1988年香港江湖人物的語氣。Speak only Hong Kong Cantonese.',
    pool: AMERICAN,
    partner: 'meridian',
    cast: {
      s_001: { presentation: 'm', design: 'An adult man in his fifties, a native Hong Kong Cantonese speaker. Deep, hoarse, tired but proud voice. Slow, gruff, commanding delivery.' },
      s_002: { presentation: 'm', design: 'An adult man in his thirties, a native Hong Kong Cantonese speaker. Hard, low, controlled voice. Even, cold delivery with an edge.' },
      s_003: { presentation: 'm', design: 'An adult man in his thirties, a native Hong Kong Cantonese speaker. Mid-pitched, alert, slightly rough voice. Calm, watchful delivery.' },
      s_004: { presentation: 'f', design: 'An adult woman in her twenties, a native Hong Kong Cantonese speaker. Soft, trembling, breathy voice. Fragile, emotional delivery.' },
      s_005: { presentation: 'm', design: 'A young adult man in his early twenties, a native Hong Kong Cantonese speaker. Thin, high, nervous voice. Stammering, hurried delivery.' },
    },
  },
  case_012: {
    language: 'zh',
    accent: '只说普通话，带北京口音。Speak only Mandarin Chinese with a Beijing manner.',
    pool: AMERICAN,
    partner: 'meridian',
    cast: {
      s_001: { presentation: 'm', design: 'An adult man in his thirties, a native Mandarin speaker from Beijing. Restless, sharp, mid-high voice. Impatient, irritable delivery.' },
      s_002: { presentation: 'm', design: 'An adult man in his late twenties, a native Mandarin speaker from Beijing. Soft, low, gentle voice. Quiet, modest, deliberate delivery.' },
      s_003: { presentation: 'm', design: 'An adult man in his fifties, a native Mandarin speaker from Beijing. Smooth, hearty, oily voice. Loud, glib, salesman-like delivery.' },
      s_004: { presentation: 'f', design: 'An elderly woman in her sixties, a native Mandarin speaker from Beijing. Thin, worn, quiet voice. Timid, evasive delivery.' },
      s_005: { presentation: 'm', design: 'An elderly man in his sixties, a native Mandarin speaker from Beijing. Dry, precise, bookish voice. Slow, pedantic delivery that sharpens when agitated.' },
    },
  },
  case_013: {
    language: 'en',
    accent: 'Speak contemporary American English, in the corporate idiom of a San Francisco software company.',
    pool: AMERICAN,
    partner: 'vesper',
    cast: {
      s_001: { presentation: 'm', design: 'An adult man in his forties with an American accent. Loud, bright, over-confident voice. Fast, salesy, booming delivery.' },
      s_002: { presentation: 'f', design: 'An adult woman in her forties with an American accent. Smooth, bright, lilting voice. Slow, overly sweet, carefully pleasant delivery.' },
      s_003: { presentation: 'm', design: 'An adult man in his forties with an American accent. Warm, soft, reassuring voice. Calm, measured, keynote-style delivery.' },
      s_004: { presentation: 'f', design: 'An adult woman in her forties with an American accent. Cold, crisp, low voice. Brisk, exact, clipped delivery.' },
      s_005: { presentation: 'f', design: 'An adult woman in her fifties with an American accent. Quiet, even, gentle voice. Calm, precise, unassuming delivery.' },
    },
  },
  case_014: {
    language: 'en',
    accent: 'Speak English with a Venetian Italian accent, as a member of Venetian society at Carnival in 1756.',
    pool: AMERICAN,
    partner: 'vesper',
    cast: {
      s_001: { presentation: 'm', design: 'A man in his mid-fifties with a refined Venetian Italian accent in English. Low, dry, very smooth voice with no warmth in it. Slow, courteous, perfectly even delivery that never hurries.' },
      s_002: { presentation: 'm', design: 'An adult man in his early forties with a soft, cultivated Venetian Italian accent in English. Gentle, light, slightly husky voice. Quiet, hesitant, careful delivery, as if weighing each word.' },
      s_003: { presentation: 'f', design: 'An adult woman in her late thirties with an aristocratic Venetian Italian accent in English. Rich, firm, mid-low voice. Crisp, proud, commanding delivery.' },
      s_004: { presentation: 'm', design: 'A young adult man in his mid-twenties with a lively Venetian Italian accent in English. Bright, quick, slightly reckless tenor voice. Fast, cocky, aggrieved delivery that breaks into laughter.' },
      s_005: { presentation: 'f', design: 'A young adult woman in her early twenties with a working-class Venetian Italian accent in English. Small, clear, quick voice. Hushed, deferential, frightened delivery.', accent: 'Speak English with a working-class Venetian Italian accent, as a young lady\'s maid from Burano in 1756.' },
    },
    host: { presentation: 'm', design: 'An elderly man of about sixty with a warm, old-fashioned Venetian Italian accent in English. Wheezy, kindly, slightly loud voice, as of a man a little deaf. Courteous, rueful delivery that stops now and then for breath.' },
  },
  case_015: {
    language: 'en',
    accent: 'Speak English as a passenger or crewman of a German airship in 1936, in your own accent.',
    pool: { f: ['gleam', 'delta', 'halo', 'pearl'], m: ['meridian', 'vesper', 'stone', 'ripple', 'beacon'] },
    partner: 'vesper',
    cast: {
      s_001: { presentation: 'f', design: 'An adult woman in her mid-thirties with a Chicago American accent of the 1930s. Low, warm, slightly husky voice with a proud edge. Blunt, quick delivery that turns sharp when she is hurt.', accent: 'Speak American English with a Chicago accent of the 1930s.' },
      s_002: { presentation: 'm', design: 'A man in his early fifties with a Swiss German accent in fluent English. Thin, dry, mid-pitched voice with a strained edge. Precise, careful, nervous delivery that gives the facts in order.', accent: 'Speak fluent, formal English with a Swiss German accent, as a scientist of Zurich in 1936.' },
      s_003: { presentation: 'm', design: 'A man in his early sixties with a clipped upper-class English accent. Deep, dry, weathered voice. Terse, exact, unhurried delivery with long pauses.', accent: 'Speak British English with the clipped upper-class accent of a retired senior air officer of the 1930s.' },
      s_004: { presentation: 'f', design: 'A young adult woman of about thirty with an East Coast American accent. Clear, bright, mid-pitched voice. Quick, dry, controlled delivery with a light, wry humour.', accent: 'Speak American English with the quick, dry manner of a New York newspaperwoman of the 1930s.' },
      s_005: { presentation: 'm', design: 'An adult man in his early thirties with a German accent in good English. Light, pleasant, smooth tenor voice. Polite, quick, eager-to-please delivery that tightens under pressure.', accent: 'Speak good English with a German accent, as a polite German bar steward of 1936.' },
    },
  },
  case_016: {
    language: 'en',
    accent: 'Speak English with a light Italian accent, as a Roman of Pompeii on the Bay of Naples in AD 79.',
    pool: { f: ['halo', 'gleam', 'pearl', 'delta'], m: ['meridian', 'vesper', 'stone', 'cinder', 'ripple'] },
    partner: 'vesper',
    cast: {
      s_001: { presentation: 'm', design: 'A young man of nineteen with a light Italian accent in English. Soft, light, slightly high voice that trembles. Quick, hushed, respectful delivery that rushes when he is frightened.' },
      s_002: { presentation: 'f', design: 'A woman of forty-one with a working-class Italian accent in English. Firm, mid-low, slightly hoarse voice. Brisk, sharp, no-nonsense delivery that turns curt when she is pressed.' },
      s_003: { presentation: 'm', design: 'A man of forty-five with a cultivated Italian accent in English. Smooth, warm, assured baritone. Easy, unhurried, well-spoken delivery with a note of contempt under the courtesy.' },
      s_004: { presentation: 'm', design: 'A man of fifty with a soft Italian accent in English. Mellow, rounded, slightly breathy voice. Careful, smooth, ingratiating delivery, every word weighed.' },
      s_005: { presentation: 'm', design: 'A man of twenty-six with a rough Italian accent in English. Very deep, heavy, gravelly voice. Slow, blunt delivery in short, flat sentences.' },
    },
  },
  case_017: {
    language: 'en',
    accent: 'Speak British English as spoken in England in 1943.',
    pool: BRITISH,
    partner: 'meridian',
    cast: {
      s_001: { presentation: 'm', design: 'A man of thirty-one with a refined Oxbridge English accent. Light, cultivated tenor with a slightly breathless edge. Quick, ironic, articulate delivery that frays when he is frightened.' },
      s_002: { presentation: 'm', design: 'A man of thirty-eight with a clipped upper-middle-class English accent. Firm, mid-low, brisk voice. Short, clipped, impatient delivery, stiff and exact under pressure.', accent: 'Speak clipped British English, as a regular RAF officer of 1943.' },
      s_003: { presentation: 'f', design: 'A young woman of twenty-two with a working-class Kent accent. Bright, warm, quick voice. Fast, eager delivery that runs on, then catches.', accent: 'Speak English with a working-class Kentish accent of Chatham, as a young Wren of 1943.' },
      s_004: { presentation: 'm', design: 'A man of forty-four with a Polish accent in precise, formal English. Dry, low, slightly smoky baritone. Slow, exact, courteous delivery with a dry irony.', accent: 'Speak precise, formal English with a Polish accent, as a Polish mathematician in England in 1943.' },
      s_005: { presentation: 'f', design: 'A woman of twenty-seven with a soft, educated southern English accent. Quiet, even, low voice. Exact, unhurried, very contained delivery that gives nothing away.' },
    },
  },
  case_018: {
    language: 'en',
    accent: 'Speak present-day American English, as people working on a television stage in New Orleans in 2026.',
    pool: { f: ['delta', 'gleam', 'pearl', 'halo'], m: ['cinder', 'meridian', 'stone', 'ripple', 'beacon'] },
    partner: 'meridian',
    cast: {
      s_001: { presentation: 'f', design: 'A young woman of twenty-nine with a warm New Orleans accent of the Seventh Ward. Round, bright, mid-pitched voice that catches when she is upset. Fast, tumbling delivery that runs on when she is frightened.', accent: 'Speak American English with a warm New Orleans accent, as a young line cook from the Seventh Ward in 2026.' },
      s_002: { presentation: 'f', design: 'A woman of fifty-four with a light French accent of Lyon in exact, fluent English, after thirty years in New Orleans. Low, dry, very even voice. Short, unhurried, precise sentences, growing stiller under pressure.', accent: 'Speak exact, fluent English with a light French accent, as a French-born chef who has lived thirty years in New Orleans.' },
      s_003: { presentation: 'f', design: 'A woman of forty-five with a West Coast American accent. Flat, dry, slightly husky voice, tired at the edges. Fast, clipped, businesslike delivery, never surprised.', accent: 'Speak present-day American English with a West Coast accent, as a Los Angeles television producer.' },
      s_004: { presentation: 'm', design: 'A man of forty-one with a Cajun Louisiana accent. Smooth, warm, easy baritone with a showman\'s polish. Quick, charming, joking delivery that goes flat when he is cornered.', accent: 'Speak American English with a Cajun Louisiana accent, as a television host from Lafayette.' },
      s_005: { presentation: 'f', design: 'A woman of thirty-three with a Texas accent, a Mexican-American from Houston. Cool, level, mid-low voice. Clipped, exact, economical delivery that turns colder when she is pushed.', accent: 'Speak present-day American English with a light Texas accent, as a chef from Houston.' },
    },
  },
  case_019: {
    language: 'zh',
    accent: '只说普通话，是道光年间江西人说的普通话，平实、不紧不慢；士子说话文气些，号军说话直白。Speak only Mandarin Chinese, as Jiangxi people of 1843 would speak it: plain and unhurried, the candidates more bookish, the soldiers plain.',
    pool: AMERICAN,
    partner: 'meridian',
    cast: {
      s_001: { presentation: 'm', design: 'A man of thirty-one, a native Mandarin speaker from Jiangxi, a poor scholar. Soft, light, slightly breathy voice that drops low when he is frightened. Quiet, apologetic, bookish delivery that breaks off in mid-sentence.' },
      s_002: { presentation: 'm', design: 'A man of fifty-five, a native Mandarin speaker from Jiangxi, an old soldier. Slow, thick, warm, slightly hoarse voice. Plain, unhurried delivery that repeats itself when he is frightened.' },
      s_003: { presentation: 'm', design: 'A young man of twenty-four, a native Mandarin speaker from Jiangxi, of a rich family. Smooth, light, slightly petulant tenor. Polite, vain, quick delivery that turns sullen and frightened when pressed.' },
      s_004: { presentation: 'm', design: 'A man of forty-one, a native Mandarin speaker from Jiangxi, a hired labourer. Low, flat, cold voice. Short, deferential, clipped answers with no colour in them, never volunteering a word.' },
      s_005: { presentation: 'm', design: 'A man of fifty, a native Mandarin speaker from Jiangxi, an old garrison soldier. Rough, hearty, mid-low voice. Talkative, good-natured, chatty delivery that rushes when he is nervous.' },
    },
  },
  case_020: {
    language: 'en',
    accent: 'Speak British English as people of a Lancashire cotton town and the variety stage spoke it in 1934.',
    pool: BRITISH,
    partner: 'meridian',
    cast: {
      s_001: { presentation: 'm', design: 'A man of fifty-five with a London working-craftsman\'s accent, Clerkenwell-born. Dry, quiet, slightly thin mid-low voice. Neat, sparing, exact delivery in short finished sentences, growing quieter rather than louder under pressure.', accent: 'Speak British English with a London craftsman\'s accent of Clerkenwell, as a quiet instrument-maker of 1934.' },
      s_002: { presentation: 'm', design: 'A man of thirty-four with a broad working-class Lancashire accent. Heavy, rough, mid-low voice. Blunt, sullen, short delivery that turns gruff and defensive when pressed.', accent: 'Speak broad working-class Lancashire English, as a theatre stage hand of 1934.' },
      s_003: { presentation: 'f', design: 'A young woman of twenty-seven with a working-class Salford accent. Bright, quick, slightly husky voice. Wry, self-mocking delivery with a frightened edge, quick jokes that trail off.', accent: 'Speak working-class Salford English, as a young variety artiste of 1934.' },
      s_004: { presentation: 'f', design: 'A woman of fifty-two with a plain, clipped northern English accent, a theatre business manager. Low, dry, tired voice. Short, exact, unsentimental delivery that goes flat and precise under pressure.', accent: 'Speak plain northern British English, as a touring company\'s business manager of 1934.' },
      s_005: { presentation: 'm', design: 'A man of forty-one with a polished, educated southern English accent and a performer\'s ease. Smooth, warm, well-placed baritone. Courteous, fluent, measured delivery that turns a little too smooth when cornered.', accent: 'Speak polished, educated southern British English, as a London variety illusionist of 1934.' },
    },
  },
  case_021: {
    language: 'en',
    accent: 'Speak present-day British English, as people of a care home on the east coast of England speak it in 2025.',
    pool: BRITISH,
    partner: 'meridian',
    cast: {
      s_001: { presentation: 'f', design: 'A woman of eighty-three with a warm East Yorkshire accent, a retired midwife. Bright, clear, slightly reedy voice with plenty of life in it. Quick, dry, affectionate delivery, full of "dear", that goes firm and fast when she will not hear a thing.', accent: 'Speak present-day British English with a warm East Yorkshire accent, as a retired midwife in her eighties.' },
      s_002: { presentation: 'm', design: 'A man of eighty-two with a clipped, old-fashioned English officer\'s accent. Big, booming, resonant parade-ground voice, a little roughened with age. Loud, gallant, brisk delivery in short barked sentences, gruff with feeling and courteous to a fault.', accent: 'Speak clipped, old-fashioned British English, as a retired Royal Engineers officer in his eighties.' },
      s_003: { presentation: 'f', design: 'A woman of eighty-one with a precise, educated northern English accent, softened by years in the south. Low, cool, even voice with a dry edge. Exact, unhurried delivery in finished sentences, kind underneath and very contained.', accent: 'Speak precise, educated British English with a faint northern edge, as a reserved woman in her eighties.' },
      s_004: { presentation: 'f', design: 'A woman of eighty-eight with a rich, plummy English stage accent, a retired repertory actress. Husky, warm, beautifully placed voice. Theatrical, relishing delivery full of "darling", wicked and generous, with a laugh never far off.', accent: 'Speak rich, theatrical British English, as a retired repertory actress in her eighties.' },
      s_005: { presentation: 'f', design: 'A woman of thirty-four with a London accent, British-born of Nigerian parents. Clear, warm, mid-pitched voice, tired at the edges. Brisk, practical, professional delivery that speeds up and tightens when she is frightened.', accent: 'Speak present-day British English with a London accent, as a British-Nigerian agency nurse.' },
    },
  },
  case_022: {
    language: 'en',
    accent: 'Speak English as it was spoken in a Havana hotel casino on New Year\'s night 1959: the Cubans in fluent English with a Havana Spanish accent, the Americans in their own.',
    pool: AMERICAN,
    partner: 'meridian',
    cast: {
      s_001: { presentation: 'm', design: 'A man of forty-four with a Havana Spanish accent in plain, careful English. Quiet, flat, slightly tired mid-low voice. Short, exact, clerk-like delivery that grows quieter and more halting when he is frightened.', accent: 'Speak plain, careful English with a Havana Spanish accent, as a Cuban casino cage supervisor of 1959.' },
      s_002: { presentation: 'm', design: 'A young man of twenty-seven with a lively Havana Spanish accent in quick, fluent English. Bright, light, confident tenor with a grin in it. Fast, showy, joking delivery that rushes and talks too much when he is cornered.', accent: 'Speak quick, fluent English with a lively Havana Spanish accent, as a young Cuban croupier of 1959.' },
      s_003: { presentation: 'f', design: 'A woman of thirty-three with a Baltimore American accent, a nightclub singer. Warm, husky, musical alto. Easy, theatrical, affectionate delivery full of "honey", that turns small and frightened underneath when pressed.', accent: 'Speak American English with a Baltimore accent, as a nightclub singer of 1959.' },
      s_004: { presentation: 'm', design: 'A man of fifty with a Florida Gulf Coast American accent, a businessman from Tampa. Big, loud, beefy baritone, roughened by drink. Blustering, back-slapping delivery that goes suddenly thin and quick when he is scared.', accent: 'Speak American English with a Tampa, Florida accent, as a sugar broker of 1959.' },
      s_005: { presentation: 'm', design: 'A man of sixty-one with an educated Havana Spanish accent in exact, old-fashioned English. Low, even, cultivated voice, never raised. Courteous, measured, precise delivery like a lawyer reading a brief, cooling rather than rising under pressure.', accent: 'Speak exact, old-fashioned English with an educated Havana Spanish accent, as a Cuban lawyer of an old family in 1959.' },
    },
  },
  case_023: {
    language: 'en',
    accent: 'Speak American English as people of a Great Lakes steel city spoke it in 1965.',
    pool: AMERICAN,
    partner: 'meridian',
    cast: {
      s_001: { presentation: 'm', design: 'A young man of thirty-four with a smooth Great Lakes American accent, a mayor\'s press secretary. Bright, light, pleasant tenor with a ready smile in it. Quick, eager, charming delivery that gets faster and more repetitive when he is cornered.', accent: 'Speak American English with a Great Lakes city accent, as a smooth young political press secretary of 1965.' },
      s_002: { presentation: 'm', design: 'A man of fifty-six with a broad working-class Great Lakes American accent, a ward boss. Heavy, slow, gravelly bass. Unhurried, practical, flat delivery in short sentences, never raised, that only goes slower and quieter under pressure.', accent: 'Speak American English with a broad working-class Great Lakes accent, as a 1965 city ward boss.' },
      s_003: { presentation: 'm', design: 'A man of seventy-one with an old-money, educated East Coast American accent, a newspaper publisher. Thin, dry, slightly reedy voice, roughened with age. Sparing, clipped, proud delivery in few words, with a dry edge.', accent: 'Speak educated, old-fashioned American English with an old-money accent, as a 1965 newspaper publisher in his seventies.' },
      s_004: { presentation: 'f', design: 'A woman of thirty-nine with a plain Great Lakes American accent, a night city editor. Low, husky, tired alto. Blunt, fast, no-nonsense delivery that goes hard and clipped when she is angry.', accent: 'Speak American English with a plain Great Lakes city accent, as a hard-working newspaperwoman of 1965.' },
      s_005: { presentation: 'm', design: 'A man of forty-eight with a crisp, educated Midwestern American accent, a reform campaign manager. Sharp, dry, mid-pitched voice. Clipped, precise, contemptuous delivery that gives times to the minute and goes quiet when he is caught.', accent: 'Speak crisp, educated Midwestern American English, as a 1965 reform campaign manager.' },
    },
  },
  case_024: {
    language: 'yue',
    accent: '只講廣東話（香港粵語），用二〇〇三年香港人講嘢嘅語氣。Speak only Hong Kong Cantonese, as Hong Kong people spoke it in 2003.',
    pool: AMERICAN,
    partner: 'meridian',
    cast: {
      s_001: { presentation: 'm', design: 'A man of fifty-eight, a native Hong Kong Cantonese speaker, a Star Ferry sailor. Deep, slow, roughened working voice. Heavy, halting delivery in short sentences, proud of his trade and ashamed underneath.' },
      s_002: { presentation: 'f', design: 'A woman of thirty-four, a native Hong Kong Cantonese speaker, an office clerk and book-keeper. Clear, tired, mid-pitched voice. Quick, exact, guarded delivery that gives times to the minute and stiffens when she feels accused.' },
      s_003: { presentation: 'm', design: 'A man of thirty-eight, a native Hong Kong Cantonese speaker, a freelance tour escort. Loud, rough, energetic voice. Fast, hot-tempered, blunt delivery that cannot keep its volume down, even when lying.' },
      s_004: { presentation: 'm', design: 'A man of forty-nine, a native Hong Kong Cantonese speaker, a travel agency partner. Soft, low, refined voice, never raised. Polite, careful, sparing delivery that goes vague and asks questions back when pressed.' },
      s_005: { presentation: 'm', design: 'A young man of twenty-nine, a native Hong Kong Cantonese speaker, a businessman\'s son. Flat, quiet, mid-pitched voice. Slow, even, uncertain delivery in short sentences.' },
    },
  },

  // ---- The last cases (Scenario.lastOf): not numbered, and Conan is one of the five ----

  // The Last Page (cases/last_1.ts): Naples, 1949 and 1956. Conan is s_005 and speaks in his own voice; his mother,
  // the guide, is "host". Every other voice is a saved one shared with an earlier case (drafts/proposals/voices-reused.md).
  last_1: {
    language: 'en',
    accent: 'Speak fluent English with a Neapolitan Italian accent, as people of Naples spoke it in 1956: warm and plain, never a caricature.',
    pool: FRENCH,
    partner: 'meridian',
    cast: {
      s_001: { presentation: 'm', design: 'A man of forty-eight with a working-class Neapolitan accent in plain English, a cobbler seven years in prison. Dry, low, slightly rough voice. Short, exact, unhurried delivery, proud and never pleading, with a quiet bitterness.', accent: 'Speak plain English with a strong working-class Neapolitan accent, as a cobbler of the Sanità in 1956.' },
      s_002: { presentation: 'f', design: 'A woman of fifty-eight with a working-class Neapolitan accent in quick English, the portinaia of a tenement. Warm, slightly hoarse mid-low voice. Fast, chattering, devout delivery that goes tight and quick when she steers round something.', accent: 'Speak quick English with a working-class Neapolitan accent, as the portinaia of a Naples tenement in 1956.' },
      s_003: { presentation: 'm', design: 'A man of thirty-four with a smooth, educated Neapolitan accent in fluent English, a young landlord. Pleasant, soft, well-placed baritone. Polished, full-sentenced delivery that turns touchy and clipped when he takes offence.', accent: 'Speak fluent, polished English with a light educated Neapolitan accent, as a young Naples landlord of 1956.' },
      s_004: { presentation: 'm', design: 'A man of sixty-three with a cultivated Neapolitan accent in exact, old-fashioned English, a pharmacist. Gentle, low, slightly tired voice, never raised. Courteous, precise, unhurried delivery that grows quieter and more exact under pressure.', accent: 'Speak exact, old-fashioned English with a cultivated Neapolitan accent, as a Naples pharmacist of 1956 in his sixties.' },
      // Conan himself: the partner's voice and accent (PARTNER_CAST), whatever is written here.
      s_005: { presentation: 'm', design: "The partner's own designed voice, a little quieter and steadier than usual.", same: 'partner' },
    },
    // The guide (Scenario.guide), Conan's mother, who walks the room and hosts the gathering: voice key "host".
    host: { presentation: 'f', design: 'A woman of sixty-six with a warm Neapolitan accent in plain English, a widow and a mother. Low, a little husky, unhurried voice with a laugh never far off. Plain, motherly, shrewd delivery that goes quieter and slower when she speaks of her son.', accent: 'Speak plain English with a warm Neapolitan accent, as a woman of Naples in her sixties in 1956.' },
  },

  // Mine (cases/last_8.ts): Naples, 2026. Conan is s_005 and speaks in his own voice; his mother, the guide, is "host"
  // and keeps the voice she had in last_1. Every other voice is a saved one shared with an earlier case
  // (drafts/proposals/voices-reused.md).
  last_8: {
    language: 'en',
    accent: 'Speak fluent English with a Neapolitan Italian accent of today: warm and plain, never a caricature.',
    pool: { f: ['halo', 'gleam', 'pearl', 'delta'], m: ['meridian', 'vesper', 'stone', 'cinder', 'ripple'] },
    partner: 'meridian',
    cast: {
      s_001: { presentation: 'f', design: 'A woman of sixty-six with a working-class Neapolitan accent in quick English, the doorkeeper\'s daughter of a tenement. Firm, mid-low, slightly hoarse voice. Brisk, warm, fast delivery that answers before the question is done and goes tight and quick when she steers round something.', accent: 'Speak quick English with a working-class Neapolitan accent of today, as an old woman of the Sanità.' },
      s_002: { presentation: 'm', design: 'A young man of thirty-four with a lively Neapolitan accent in fast English, a holiday-flat host. Bright, quick tenor with a salesman\'s smile in it. Fast, eager, too-helpful delivery that rushes and talks too much when he is cornered.', accent: 'Speak fast, easy English with a lively Neapolitan accent of today, as a young Naples landlord.' },
      s_003: { presentation: 'f', design: 'A woman of thirty-nine with a plain Neapolitan accent in English, a baker. Rich, firm, mid-low voice, tired at the edges. Blunt, crisp, dry delivery in short sentences, with a joke where a sigh would be.', accent: 'Speak plain, direct English with a Neapolitan accent of today, as a working baker of Naples.' },
      s_004: { presentation: 'm', design: 'A man of fifty-one with an educated Neapolitan accent in exact English, a surveyor. Low, dry, smooth voice with no warmth in it. Slow, courteous, perfectly even delivery that grows quieter and more exact under pressure and never rises.', accent: 'Speak exact, careful English with an educated Neapolitan accent of today, as a Naples surveyor in his fifties.' },
      // Conan himself: the partner's voice and accent (PARTNER_CAST), whatever is written here.
      s_005: { presentation: 'm', design: "The partner's own designed voice, a little quieter and more exact than usual.", same: 'partner' },
    },
    // The guide (Scenario.guide), Conan's mother: the same saved voice as in last_1, ten years older in the story.
    host: { presentation: 'f', design: 'A woman of seventy-one with a warm Neapolitan accent in plain English, a widow and a mother. Low, a little husky, unhurried voice with a laugh never far off. Plain, motherly, shrewd delivery that goes quieter and slower when she speaks of her son.', accent: 'Speak plain English with a warm Neapolitan accent of today, as a woman of Naples in her seventies.' },
  },
};

// { case_001: { s_001: "voice_…" }, …, partner: "voice_…", narrator: "voice_…" }
const designed = voicesJson as unknown as Record<string, Record<string, string>>;

export type VoiceRef = string | { id: string };

/** The player's partner is the same man in every case. */
export const PARTNER_CAST = {
  name: 'Conan Christie',
  design:
    'An adult man in his early forties with a warm Italian accent in fluent English. Rich, lively, expressive baritone with a smile in it. Animated, musical, quick-witted delivery with a storyteller\'s flair, like the best company at a long dinner.',
  accent: 'Speak fluent English with a warm Italian accent: musical, expressive and full of colour, never a caricature.',
  /** Where the accent comes from, and the habit that goes with it. For Conan speaking his own mind, not for a line he is given to read. */
  habit:
    'His father was a Scot, which is where the surname comes from; his mother is Neapolitan and he grew up in Naples, which is where the accent comes from, and he has worked in English ever since. If the boss remarks on the name and the accent together, he enjoys explaining it, briefly. When something surprises or delights him, one Italian word may slip out ("allora", "ecco", "mamma mia"): at most one in a reply, not in every reply, and never a word the boss would need translated.',
};

/**
 * The reader of the comics and the case briefing. It is nobody in the story, and it is not Conan: a calm reading
 * voice for the file, so that Conan can be as lively as he likes.
 */
export const NARRATOR_CAST = {
  design:
    'An adult man in his early forties with a soft English accent. Warm, bright, friendly baritone with a smile in it. Easy, quick-witted, relaxed delivery, like good company on a long evening.',
  accent: 'Speak English with a soft, warm English accent.',
};

/** What he has turned up wearing this time. He dresses for every case, with enthusiasm. */
export const PARTNER_OUTFITS: Record<string, string> = {
  case_001: 'a tweed Inverness cape and a bowler hat a size too small',
  case_002: 'an armoured trench coat with glowing neon piping and a holographic visor pushed up onto his hat',
  case_003: 'a loud pinstripe three-piece suit with a carnation in the buttonhole',
  case_004: 'a bulky orange spacesuit, with his old fedora still on',
  case_005: 'a crumpled cream linen suit, a loud floral shirt and a straw Panama hat',
  case_006: 'white tie and tails a size too small, an opera cape and a top hat',
  case_007: 'a startup hoodie under his trench coat, a beanie and a conference lanyard',
  case_008: 'a dusty duster coat, a battered cowboy hat and a tin star pinned on crooked',
  case_009: 'an enormous orange expedition parka with a fur hood',
  case_010: 'a plain indigo kimono and haori, with a straw travelling hat pushed back',
  case_011: 'a brown leather jacket over a loud patterned shirt, with big aviator sunglasses',
  case_012: 'a long black down coat, a thick scarf and a fur-lined winter hat with ear flaps',
  case_013: 'a corporate fleece vest over a button-down shirt, with a blank name-tag sticker and a lanyard',
  case_014: 'a black tricorn hat, a white bauta mask pushed up on his forehead and a black silk cloak two sizes too grand',
  case_015: 'a cream linen travelling suit, a navy bow tie and a leather flying helmet with the goggles pushed up, which no passenger needs',
  case_016: 'a toga two sizes too big, a laurel wreath slipping over one ear and wooden bath clogs',
  case_017: 'a Fair Isle pullover under a tweed jacket, a Home Guard tin hat a size too big and a gas-mask box on a string',
  case_018: 'a seersucker suit under a white chef\'s apron, a crew headset pushed back on his head and a blank laminated pass on a lanyard',
  case_019: 'a long blue cotton scholar\'s gown a size too long, a black skullcap with a red knot and an oiled-paper umbrella under one arm',
  case_020: 'a rusty black tailcoat with a paper carnation, a collapsible opera hat that will not stay open and a programme rolled in his pocket',
  case_021: 'a quilted gilet over a cardigan, a visitor\'s lanyard with a blank badge and a pair of tartan carpet slippers he has borrowed from somebody',
  case_022: 'a loose white linen guayabera, a cream straw Panama hat and a pair of painted maracas sticking out of his breast pocket',
  case_023: 'a green celluloid eyeshade, a rumpled white shirt with red sleeve garters, a loosened knitted tie and a stub of pencil behind his ear',
  case_024: 'a light khaki windbreaker over an open-necked shirt, his brown fedora tipped back, a surgical mask pulled down under his chin and a paper cup of milk tea',
};

function builtInVoice(caseId: string, suspectId: string): string {
  const casting = CASTING[caseId];
  const used = { f: 0, m: 0 };
  for (const [id, cast] of Object.entries(casting.cast)) {
    const pool = casting.pool[cast.presentation];
    const voice = pool[used[cast.presentation] % pool.length];
    used[cast.presentation] += 1;
    if (id === suspectId) return voice;
  }
  return 'marin';
}

export function voiceFor(caseId: string, characterId: string): VoiceRef {
  const casting = CASTING[caseId];
  if (!casting) return 'marin';
  // A suspect who is Conan himself speaks in his own voice.
  if (casting.cast[characterId]?.same === 'partner') return voiceFor(caseId, 'partner');
  if (characterId === 'host') {
    // The teller of the cold open: his designed voice, else a built-in one that no suspect of the case is using.
    const custom = designed[caseId]?.host;
    if (custom) return { id: custom };
    if (!casting.host) return voiceFor(caseId, 'narrator');
    const pool = casting.pool[casting.host.presentation];
    const taken = Object.values(casting.cast).filter((c) => c.presentation === casting.host!.presentation).length;
    return pool[taken % pool.length];
  }
  if (characterId === 'partner' || characterId === 'narrator') {
    // Designed voices are English-only, so the Chinese-language cases keep a built-in voice (one for both).
    const custom = (designed as unknown as Record<string, string | undefined>)[characterId];
    return custom && casting.language === 'en' ? { id: custom } : casting.partner;
  }
  const custom = designed[caseId]?.[characterId];
  if (custom) return { id: custom };
  return builtInVoice(caseId, characterId);
}

export function accentFor(caseId: string, characterId: string): string {
  const casting = CASTING[caseId];
  if (!casting) return '';
  if (characterId === 'partner') return casting.language === 'en' ? PARTNER_CAST.accent : '';
  if (characterId === 'narrator') return casting.language === 'en' ? NARRATOR_CAST.accent : '';
  if (characterId === 'host') return casting.host?.accent ?? casting.accent;
  if (casting.cast[characterId]?.same === 'partner') return accentFor(caseId, 'partner');
  return casting.cast[characterId]?.accent ?? casting.accent;
}

export function languageFor(caseId: string): 'en' | 'yue' | 'zh' {
  return CASTING[caseId]?.language ?? 'en';
}
