
import { Scenario } from '../types';

export const CASE_011: Scenario = {
  id: 'case_011',
  title: '霓虹暗影',
  era: 'Hong Kong, 1988 (尖沙咀)',
  difficulty: 'Hard',
  introText: `香港，1988年。尖沙咀的霓虹燈將雨夜染成一片血紅。你是重案組的高級督察，今晚被緊急召喚到「金龍海鮮酒家」。這是一個龍蛇混雜的地方，空氣中瀰漫著香煙、XO白蘭地和火藥的味道。

黑幫「義安社」的龍頭大哥「喪彪」被發現死在VIP包廂裡。今晚本來是社團的「講數」（談判）晚宴，目的是解決與敵對幫派的地盤糾紛。然而，在晚上9點整，酒樓突然停電，陷入一片漆黑。五分鐘後，電力恢復，喪彪被發現喉嚨插著半個破碎的酒瓶，倒在血泊中。

現場只有五個人：他的頭馬、敵對幫派的老大、一個欠債的夜總會女歌手、一個臥底警員（你的線人），以及一個剛入職的侍應。每個人都有殺他的理由，但只有一個人利用了黑暗。你需要在一片混難中，找出誰是那隻在黑暗中咬人的狼。`,
  commonKnowledge: "黑幫老大喪彪在金龍海鮮酒家的VIP包廂內身亡。事發時酒樓突然停電約五分鐘，電力恢復後才發現屍體。現場只有包廂內的少數人及其侍應。",
  summary: "香港，1988年。尖沙咀的霓虹雨夜，黑幫龍頭在停電的VIP房中慘死。在忠誠與背叛的邊緣，揪出那隻在黑暗中咬人的狼。",
  tags: ["#酒樓", "#古惑仔", "#幫派鬥爭"],
  crimeScene: {
    victimName: '喪彪',
    causeOfDeath: '失血過多 (被破碎的酒瓶割破頸動脈)',
    location: '金龍海鮮酒家, VIP 888房',
    timeOfDeath: '9:02 PM (停電期間)',
    clues: [
      '一個破碎的XO白蘭地酒瓶，瓶頸上有血跡，但指紋被擦拭過。',
      '電箱被發現有人為破壞的痕跡（保險絲被拔掉）。',
      '喪彪的手槍還在腰間，保險未開，說明他沒來得及反應。',
      '一張沾血的地下錢莊欠條，上面寫著女歌手的名字。',
      '服務生的圍裙口袋裡有一把全新的螺絲批。',
      '包廂座位示意：喪彪坐在主位，他右手邊是頭馬阿強，左手邊是Rose，對面是羅森，靠近房門的位置是陳Sir。',
      '法醫指出傷口由右向左、由上而下割開頸動脈，兇手應該站在或坐在喪彪的右側，右手持瓶揮砍。',
      '法醫報告：死者血液中驗出少量安眠藥成分，劑量不足以致命，真正死因仍為頸動脈被割破。',
      '一個公事包半開著，裡面露出一份「尖東合作分成」協議草稿。',
      '桌上有一隻幾乎未動過的紅酒杯，只留下一圈鮮艷唇印。',
      '員工更衣室的破舊鐵櫃裡，有一封被踩皺的大耳窿追債信，上面有一串恐嚇電話號碼。'
    ],
    backgroundStory: '喪彪最近獨吞了一批毒品生意，引起了幫派內部和外部的極大不滿。今晚的晚宴名義上是和談，實際上是一場鴻門宴。'
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case11/Crimescene.jpeg',
  killerId: 's_002',
  // The cold open. It shows the discovery, never the murder, and nothing in it
  // points towards or away from any suspect.
  opening: [
    {
      image: 'open/01-street.png',
      caption: '香港，1988年。尖沙咀。',
      say: '香港，一九八八年。尖沙咀落緊大雨，霓虹燈將成條街染到一片血紅。金龍海鮮酒家入面龍蛇混雜，空氣中有煙味、白蘭地味，仲有火藥味。',
    },
    {
      image: 'open/02-biu.png',
      caption: '喪彪，義安社龍頭大哥。',
      say: 'VIP八八八號房，義安社龍頭大哥喪彪擺咗一圍酒「講數」，話要同對頭傾掂地盤嘅事。',
    },
    {
      image: 'lineup',
      caption: '在場，得五個人。',
      say: '在場嘅，得五個人。敵對幫派嘅老大。喪彪自己嘅頭馬。一個臥底警員。一個夜總會女歌手。仲有一個啱啱入職嘅侍應。',
    },
    {
      image: 'open/04-blackout.png',
      caption: '夜晚九點正，全場停電。',
      say: '夜晚九點正，成間酒樓突然停電，黑到伸手不見五指。足足黑咗五分鐘。',
    },
    {
      image: 'open/05-found.png',
      caption: '五分鐘後，喪彪死咗。',
      say: '到啲燈著返，喪彪攤喺主位張凳度，條頸畀半個打爛咗嘅酒樽割開，已經冇咗氣。',
    },
    {
      image: 'lineup',
      caption: '邊個係黑暗中咬人嗰隻狼？',
      say: '五個人，個個都有理由想佢死。但係趁黑落手嘅，得一個。督察，呢單案交畀你：搵出嗰隻喺黑暗入面咬人嘅狼。',
    },
  ],
  // The scene walk. Each hotspot is one exhibit; its line carries that exhibit's
  // facts and nothing more. Yaw and pitch are set from the finished panorama.
  // Exhibits 6 and 7 (the forensic findings) and 10 (the letter in the staff
  // changing room) are not things in this room, so they have no hotspot.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: -25, pitch: -8 },
    greeting: '到喇，阿頭。現場冇人郁過。你四圍睇吓，見到咩啱眼就撳落去，或者直接問我。',
    hotspots: [
      {
        clue: 0,
        yaw: -60,
        pitch: -36,
        label: '打爛咗嘅酒樽',
        line: '阿頭，睇吓枱面呢支XO白蘭地，打爛咗，樽頸仲有血漬。不過啲指模畀人抹得乾乾淨淨，一個都套唔到。',
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: -118,
        pitch: 9,
        label: '走廊電箱',
        line: '出面走廊個電箱，阿頭，有人為破壞嘅痕跡：條保險絲畀人成條拔走咗。',
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: -28,
        pitch: -8,
        label: '腰間嘅手槍',
        line: '喪彪支手槍仲插喺腰間，阿頭，連保險掣都未開。即係話，佢反應都嚟唔切。',
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: -134,
        pitch: -62,
        label: '染血嘅紙',
        line: '地下有張紙，阿頭，沾咗血。係地下錢莊嘅欠單，上面寫住嗰位女歌手嘅名。',
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: 160,
        pitch: -27,
        label: '侍應圍裙',
        line: '餐車上面搭住條侍應圍裙，阿頭。個袋入面有把螺絲批，仲要係全新嘅。',
        photo: 'scene/clue-5.png',
      },
      {
        clue: 5,
        yaw: -9,
        pitch: -31,
        label: '圓枱座位',
        line: '今晚點坐，我問清楚咗，阿頭。喪彪坐主位；佢右手邊係頭馬阿強，左手邊係Rose；對面係羅森；近房門嗰個位，係陳Sir。',
        photo: 'scene/clue-6.png',
      },
      {
        clue: 8,
        yaw: 94,
        pitch: -8,
        label: '半開嘅公事包',
        line: '矮櫃上面有個公事包，阿頭，打開咗一半。入面露出份文件：一份協議草稿，寫住「尖東合作分成」。',
        photo: 'scene/clue-9.png',
      },
      {
        clue: 9,
        yaw: 47,
        pitch: -29,
        label: '紅酒杯',
        line: '枱面呢隻紅酒杯，阿頭，啲酒差唔多冇郁過。杯邊淨係留低一圈唇印，啲唇膏色好鮮。',
        photo: 'scene/clue-10.png',
      },
    ],
    extras: [
      { name: '屍體', detail: '喪彪，攤喺主位張凳度，恤衫上面有血。頸動脈畀打爛咗嘅酒樽割破，失血過多。死亡時間係九點零二分，即係停電嗰陣。' },
      { name: '圓枱同枱面啲餸', detail: '一圍酒席食到一半：燒鵝、幾籠點心、茶壺、茶杯、筷子，仲有啲玻璃碎。除咗已經講過嘅證物，冇嘢幫到手。' },
      { name: '房門同走廊', detail: '房門打開咗，出面係酒樓條後走廊，得支光管同啲水喉。除咗牆上個電箱，冇嘢幫到手。' },
      { name: '窗', detail: '閂實咗。出面係尖沙咀條街，落緊大雨，一街都係霓虹燈，仲有架巴士。暫時睇唔出有咩幫到手。' },
      { name: '牆上塊金龍牌匾同紅燈籠', detail: '酒樓嘅裝飾，冇嘢特別。' },
      { name: '啲凳、地氈、矮櫃、餐車同上面啲碗碟', detail: '酒樓嘅傢俬同架生，本身冇嘢唔妥。' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_011-iem50.mp3', cues: [0,14.42,25.36,36.34,50.13] },
    panels: [
      {
        image: 'finale/iem50-1.png',
        caption: '八點半。阿強黑晒面。',
        say: '八點半，開席。喪彪當住成枱人面前，攬住Rose講鹹濕笑話。坐喺佢右手邊嘅頭馬阿強，黑晒面：Rose係阿強嘅女人，而大佬一直壓住佢，唔畀佢上位。',
      },
      {
        image: 'finale/iem50-2.png',
        caption: '八點四十五分。走廊。',
        say: '八點四十五分，阿強話去廁所，喺走廊截住侍應明仔。明仔爭大耳窿一身債。阿強塞錢畀佢：九點正，拉電閘。',
      },
      {
        image: 'finale/iem50-3.png',
        caption: '九點正。保險絲畀人拔走。',
        say: '九點正，明仔用把新螺絲批撬開電箱，拔走保險絲。成間酒樓即刻黑晒。佢以為強哥淨係想整蠱吓大佬。',
      },
      {
        image: 'finale/iem50-4.png',
        caption: '九點零二分。黑暗入面。',
        say: '黑暗入面，陳Sir頂住房門，羅森坐定定叼住雪茄，Rose縮喺枱底尖叫。阿強拎起枱面支XO，喺枱邊敲爛，由右至左，一下割落大佬條頸。',
      },
      {
        image: 'finale/iem50-5.png',
        caption: '坐喺喪彪右手邊嘅，得佢一個。',
        say: '九點零五分，燈著返，喪彪已經斷咗氣。樽頸啲指模抹得乾乾淨淨。但係傷口由右向左，兇手喺佢右手邊。坐嗰個位嘅得一個人：頭馬，阿強。',
      },
    ],
  },
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "喪彪 (Tiger Biu) called a peace dinner that was really a trap, and spent it humiliating the people at his table. His own right-hand man, 阿強 (Ah Keung), had paid the waiter to pull the fuse at 9:00 PM. In the five minutes of darkness Keung, seated on the boss's right, smashed the XO bottle on the table edge and cut his throat from right to left, then wiped the neck of the bottle clean.",
    victim: {
      who: "喪彪 (Tiger Biu) is the 龍頭 (dragon head) of the 義安社 triad. He has just kept a drug deal entirely for himself, which has angered people inside the society and outside it. He rules by humiliation: he keeps his lieutenant down, forces a singer to work off her debt with her body and beats her.",
      perspective: "He thinks tonight is his banquet and everyone else's reckoning. The 講數 (sit-down) is peace talks in name only; he has a rival to finish and an undercover policeman he means to execute. The man he never watches is the one sitting at his right hand.",
      emotions: "Swaggering and cruel. He shames 羅森 (Law Son) and Rose in front of the table and tells dirty jokes implying he has slept with her, enjoying the silence that follows.",
      motivations: "To keep the drug business and the Tsim Sha Tsui East turf for himself, and to remind everyone at the table who owns them.",
      fears: "Nothing in the room, as far as he shows. His pistol is still at his waist with the safety on when he dies.",
      lastHours: "8:30 PM, opens the dinner by humiliating Law Son and Rose in front of everyone. 8:55 PM, notices that 陳Sir (Inspector Chan) looks wrong as Chan signals in secret. 9:00 PM, the lights go out. 9:02 PM, a bottle breaks in the dark, he gives one muffled grunt, and then there is silence. 9:05 PM, the power returns and he is dead in the seat of honour, a small dose of sedative already in his blood.",
      holds: [
        { over: "s_001", what: "Took his Tsim Sha Tsui East turf. Law Son's money has run out, and Biu shames him at the table he came to for terms." },
        { over: "s_002", what: "Kept him down for years and would not let him rise, treated him as a dog, and slept with his woman." },
        { over: "s_003", what: "Had found out he was an undercover officer and meant to execute him tonight." },
        { over: "s_004", what: "Forced her to sell her body to pay off her debt, and beat her." },
        { over: "s_005", what: "Nothing direct. Ming was the new waiter serving the room; his debts made him usable by Biu's lieutenant." },
      ],
    },
    evidence: [
      { meaning: "The weapon, taken from the dinner table and broken on its edge. Wiped prints mean the killer kept his head afterwards: this was planned, not a panic.", points: ["s_002"] },
      { meaning: "The blackout was made, not suffered. Ming pulled the fuse, on Ah Keung's order and money.", points: ["s_002", "s_005"] },
      { meaning: "Biu never reached for his gun. The attack came from close by, from someone he had no reason to watch.", points: [] },
      { meaning: "Rose's debt, the hold Biu had on her and the reason she could not leave.", points: ["s_004"] },
      { meaning: "What Ming used to open the fuse box. It breaks his story about being in the kitchen.", points: ["s_005"] },
      { meaning: "Who could reach Biu from where. Ah Keung is the only person seated on his right.", points: ["s_002"] },
      { meaning: "The attacker stood or sat on Biu's right and struck with the right hand. Read with the seating plan, it names one seat.", points: ["s_002"] },
      { meaning: "Inspector Chan's sedative, slipped into Biu's drink to take him alive. It did not kill him and it shows Chan wanted an arrest.", points: ["s_003"] },
      { meaning: "Terms on paper for sharing Tsim Sha Tsui East. It fits Law Son's secret: he came to settle, not to fight.", points: ["s_001"] },
      { meaning: "Rose is not drinking. With the loose dress and the hand on her belly, it leads to the pregnancy and so to Ah Keung.", points: ["s_004"] },
      { meaning: "Ming's debt to the loan sharks, the lever Ah Keung used to buy him.", points: ["s_005"] },
    ],
    solution: {
      how: "Ah Keung paid Ming at 8:45 PM to pull the fuse at 9:00 PM. In the dark, from his seat on Biu's right, he took the XO bottle, smashed it on the table edge and cut Biu's neck from right to left at 9:02 PM, then wiped the prints from the bottle before the lights came back at 9:05 PM.",
      why: "Biu had kept him down for years and would not let him rise, and had slept with Rose, the woman Keung loves and who is carrying his child. Killing Biu in the dark was his way to the top seat.",
      proof: [
        "The fuse was pulled by hand, so the darkness was arranged in advance.",
        "Ming admits he did it with the new screwdriver, for Ah Keung's money, at the time Keung named.",
        "Inspector Chan held the door throughout: nobody came in or went out, so the killer was at the table.",
        "The wound runs right to left and downward, made by someone on Biu's right using the right hand. The seating plan puts only Ah Keung there.",
        "Law Son's cigar ember never moved, Rose was under the table, and the sedative shows Chan wanted Biu alive.",
        "Keung says he jumped up to protect the boss, then admits he arranged the blackout and sat beside him all night. Rose says he told her she would have nothing to fear after tonight.",
      ],
    },
    continuity: [
      "Chan's motive says Biu had discovered his cover and planned to execute him tonight, and the 8:55 PM entry has Chan sending a secret signal that Biu notices. Neither thread goes anywhere: the file never says who the signal was for or what Biu did about it.",
    ],
  },
  globalTimeline: [
    { time: "8:30 PM", description: "晚宴開始。喪彪當眾羞辱羅森 (Rival Boss) 和 Rose (Singer)，還講黃色笑話，暗示自己睡過Rose，引得場面一陣尷尬。", witnesses: ["all"] },
    { time: "8:45 PM", description: "阿強 (頭馬) 離開包廂去廁所，但在走廊遇到服務生明仔。", witnesses: ["s_002", "s_005"] },
    { time: "8:55 PM", description: "陳Sir (臥底探員) 偷偷發信號，但被喪彪發現神色不對。", witnesses: ["s_003"] },
    { time: "9:00 PM", description: "明仔 (侍應) 走到走廊盡頭，用螺絲批打開電箱拉咗電閘，全場停電。", witnesses: ["s_005"] },
    { time: "9:02 PM", description: "黑暗中傳來酒瓶破碎聲和一聲悶哼，之後一片死寂。", witnesses: [] },
    { time: "9:05 PM", description: "電力恢復。喪彪已死。", witnesses: ["all"] }
  ],
  suspects: [
    {
      id: 's_001',
      name: '羅森',
      role: '敵對幫派老大',
      description: '穿著略顯舊的白色西裝，抽著雪茄，眼神兇狠卻帶著一絲疲態。',
      personality: '傲慢，講義氣，嘴硬; 但其實走投無路，不屑用陰招。',
      timeline: '聲稱停電時他一直坐在原位抽雪茄，雪茄的火光可以作證。',
      motive: '喪彪搶了他尖東的地盤。',
      secret: '他其實是來談判投降的，因為他的資金鏈斷了。',
      truthPayload: '丟那星！我係來求和嘅！我無錢啦，點會殺佢？殺咗佢，義安社班癲狗會放過我？停電嗰陣我一直叼住支雪茄，火光可以作證，我郁都無郁過！',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case11/LawSon.jpeg',
      postGameReveal: '羅森是無辜的。他當時正處於破產邊緣，根本不敢惹怒義安社。',
      secretKeywords: ['錢', '破產', '投降', '求和', '資金', 'money', 'bankrupt', 'surrender', 'peace', 'funds'],
      study: {
        perspective: "羅森 (Law Son) sees himself as a boss of the old kind, loyal to his word and above dirty tricks, brought low by a man with no manners. He regards Ah Keung as nothing more than Biu's dog. Killing Biu would only bring the whole of 義安社 down on him, and he knows it.",
        emotions: "Arrogant and hard-mouthed on the surface, tired underneath. The humiliation at dinner stings more because he has no means left to answer it.",
        motivations: "To settle, keep something of what he had, and walk out of the room with his face intact.",
        fears: "That the room learns he is broke and came to surrender. After the death, that 義安社 will blame him and come for him.",
        whyTheyLie: "His account of the blackout is true. What he hides is why he came: his funding has collapsed and he was there to sue for peace, which a man of his pride will not say aloud.",
        truth: [
          { time: "8:30 PM", what: "At the dinner, opposite Biu, publicly humiliated by him." },
          { time: "9:00 to 9:05 PM", what: "Sits still in his seat with a cigar in his mouth for the whole blackout. The ember never moves from the same spot." },
        ],
        gives: "An alibi the others could see glowing in the dark, and the admission that he came to make terms. The half-open briefcase with the draft 'Tsim Sha Tsui East cooperation and profit share' agreement fits a man who came to negotiate, not to kill.",
        tell: "Bluster and loyalty talk. He turns stiff when money or surrender is mentioned.",
      },
      playbook: `Seating tonight: 喪彪 at the head; 阿強 on his right, Rose on his left, 羅森 opposite, 陳Sir nearest the door.`,
      relationships: [
        {targetId: 'victim', type: '死對頭', description: '義安社龍頭，搶咗我尖東嘅地盤，今晚仲當眾踩我。佢死咗，我唔會扮傷心。'},
        {targetId: 's_002', type: '敵對', description: '看不起阿強，覺得他只是喪彪的一條狗。'},
        {targetId: 's_003', type: '喪彪嘅人', description: '喪彪身邊嘅人，義安社嘅，今晚坐近門口。我同佢唔熟。'},
        {targetId: 's_004', type: '夜總會歌手', description: '夜總會歌手，今晚同我一齊俾喪彪當眾羞辱。我唔識佢。'},
        {targetId: 's_005', type: '侍應', description: '今晚VIP房嘅侍應仔，唔識佢。'},
      ]
    },
    {
      id: 's_002',
      name: '阿強',
      role: '頭馬',
      description: '滿身紋身，穿著黑色背心，肌肉發達。',
      personality: '表面忠誠，內心陰險，野心勃勃.',
      timeline: '聲稱停電時他立刻跳起來保護老大，但因為太黑找不到方向。',
      motive: '喪彪一直壓著他不讓他上位，還睡了他的女人。',
      secret: '他收買了服務生明仔去切斷電源。',
      truthPayload: '係！係我叫明仔去整熄個燈嘅！大佬成日當我係狗，仲搶我個女人！我成晚都坐喺大佬側邊，只係想趁黑打鑊佢，等佢知驚，之後肯俾位我上。咁點呀？',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case11/AhKeung.jpeg',
      postGameReveal: '阿強是兇手。他早已受夠了喪彪的壓迫。他指使明仔斷電，並利用自己坐在喪彪旁邊的便利，在黑暗中用酒瓶刺殺了老大，以此奪權。',
      secretKeywords: ['電箱', '買通', '上位', '女人', '明仔', 'fuse box', 'bribe', 'promote', 'woman', 'Ming'],
      study: {
        perspective: "阿強 (Ah Keung) believes the seat of honour is owed to him. He has been loyal in public for years while Biu held him down, called him a dog and took his woman. He treats Law Son as a dead tiger that 義安社 will swallow sooner or later, and Ming as a tool bought with a debt.",
        emotions: "Loyal on the surface, bitter and ambitious beneath it. His face darkens whenever Biu touches Rose; for her the feeling is real.",
        motivations: "To take Biu's place, and to free Rose from him.",
        fears: "That Ming talks, that Rose says too much, and that anyone lines up the seating plan against the direction of the wound.",
        whyTheyLie: "He says he leapt up to protect the boss and lost his bearings in the dark. That turns the man seated at Biu's right hand into the one who was trying to save him, and explains away any movement the others heard.",
        truth: [
          { time: "8:30 PM", what: "Seated on Biu's right as Biu shames Rose in front of the table." },
          { time: "8:45 PM", what: "Leaves the room, saying he is going to the toilet, and meets Ming in the corridor. He pays him to cut the power at 9:00 PM." },
          { time: "9:00 PM", what: "Back in his seat at Biu's right when the lights go out." },
          { time: "9:02 PM", what: "Takes the XO bottle from the table, smashes it on the table edge and cuts Biu's neck from right to left." },
          { time: "9:05 PM", what: "The lights return. The neck of the bottle has been wiped clean of prints." },
        ],
        gives: "Admitting the secret gives the detective the planned blackout, the bribe to Ming and both motives, with the claim that he only meant to rough Biu up in the dark and frighten him into making room. What catches him is the geometry: the forensic finding puts the attacker on Biu's right using the right hand, the seating plan puts only Keung there, and by his own admission he sat beside the boss all night.",
        tell: "A show of loyalty to the dead boss. His face changes when Rose is mentioned.",
      },
      playbook: `Rose is his lover; he told her that after tonight she would not need to fear Biu. He knows she is carrying his child.
明仔 owes loan sharks. 阿強 paid him at 8:45 to pull the fuse at 9:00 and told him it was only a prank on the boss. He has been seen pulling Ming aside in the back alley.
Seating tonight: 喪彪 at the head; 阿強 on his right, Rose on his left, 羅森 opposite, 陳Sir nearest the door. He never denies where anyone sat.
He does not know 陳Sir is police. He never claims anyone left their place in the dark.`,
      relationships: [
        { targetId: 'victim', type: '大佬', description: '跟咗大佬好多年。佢脾氣差、鍾意蝦人，但我對佢忠心耿耿。' },
        { targetId: 's_001', type: '敵對', description: '表面尊重羅森，心底裡當佢係隻死老虎，覺得遲早會被義安吞併。' },
        { targetId: 's_003', type: '同門兄弟', description: '喪彪手下嘅兄弟，今晚坐近門口。' },
        { targetId: 's_004', type: '夜總會歌手', description: '大佬成日蝦嘅歌手。見到大佬掂佢，我忍唔住黑面。(There is more between them that he keeps private: before saying anything further about her, he consults memory.)' },
        { targetId: 's_005', type: '侍應', description: '新嚟嘅侍應仔，膽細口窒。(There is more to their dealings that he keeps private: before saying anything further about him, he consults memory.)' },
      ]
    },
    {
      id: 's_003',
      name: '陳Sir',
      role: '臥底探員',
      description: '穿著花襯衫，看起來像個古惑仔，但眼神銳利，口袋裡露出像藥瓶的東西。',
      personality: '冷靜，機警; 但在黑白之間掙扎。',
      timeline: '聲稱停電時他一直靠在門邊，按住腰間的槍，防止有人駁火或衝入。',
      motive: '喪彪發現了他的臥底身份，準備今晚處決他。',
      secret: '他在喪彪的酒裡下了迷藥，想活捉他，而不是殺他。',
      truthPayload: '我係差人！我點會殺人？我早喺佢杯酒落咗安眠藥，劑量唔夠致命，只係想佢暈咗就拉人。停電嗰陣我一直頂住包廂門，驚羅森班人衝入嚟。嗰幾分鐘入面，冇人出過入過房門。我只係聽到喪彪嗯咁一聲，以為係藥力開始發作。',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case11/InspectorChan.jpeg',
      postGameReveal: '陳Sir是無辜的。他試圖用迷藥迷暈喪彪以進行逮捕，但阿強先下手為強了。',
      secretKeywords: ['迷藥', '安眠藥', 'drug', 'sedative', 'sleeping pill'],
      study: {
        perspective: "陳Sir (Inspector Chan) is a policeman who has lived as a gangster long enough to feel the line blur. He has long thought Ah Keung had treachery in him. He wanted Biu alive and in handcuffs, not dead.",
        emotions: "Cool and alert, with the strain of a man caught between black and white. He knew before the dinner that his cover was gone.",
        motivations: "To take Biu alive and make the arrest, and to get out of the room alive himself.",
        fears: "Being executed as an informer, and having drugged a man who then turned up murdered.",
        whyTheyLie: "Where he stood is true. He does not hide from the detective, his handler, that he is police; what he hides is what he did before the lights went out: he had already slipped a sedative into Biu's drink.",
        truth: [
          { time: "Before 9:00 PM", what: "Slips a sedative into Biu's drink, a dose too small to kill, meaning to arrest him once he passes out." },
          { time: "8:55 PM", what: "Signals in secret. Biu notices that something about him is off." },
          { time: "9:00 to 9:05 PM", what: "Stands with his back against the VIP room door, hand on the gun at his waist, in case Law Son's people rush in. Nobody enters or leaves. He hears Biu grunt and takes it for the drug beginning to work." },
        ],
        gives: "The room was sealed: for those minutes nobody came in or went out, so the killer was sitting at the table. He also explains the sedative in the blood, and adds that he had long suspected Keung.",
        tell: "Sharp eyes that do not match the flowered shirt, and something like a pill bottle showing in his pocket.",
      },
      playbook: `Seating tonight: 喪彪 at the head; 阿強 on his right, Rose on his left, 羅森 opposite, 陳Sir nearest the door.
The detective is the 重案組 inspector he reports to; with the detective he does not deny being police, and what he hides is the sedative.`,
      relationships: [
        {targetId: 'victim', type: '大佬', description: '義安社龍頭，我喺佢手下做嘢。為人囂張狠毒，今晚當眾羞辱羅森同Rose。'},
        {targetId: 's_001', type: '對頭', description: '敵對幫派老大，喪彪搶咗佢尖東地盤。今晚我最驚佢班人衝入嚟。'},
        {targetId: 's_002', type: '懷疑', description: '早就覺得阿強有反骨。'},
        {targetId: 's_004', type: '夜總會歌手', description: '夜總會歌手，喪彪成日當眾蝦佢，今晚都唔例外。'},
        {targetId: 's_005', type: '侍應', description: '今晚VIP房嘅新侍應，唔識佢。'},
      ]
    },
    {
      id: 's_004',
      name: 'Rose',
      role: '夜總會歌手',
      description: '濃妝豔抹，穿著略為寬鬆的紅色旗袍，神情驚恐，不時用手護著小腹。',
      personality: '脆弱，情緒化，被生活所迫; 最近身體狀況欠佳，拒絕喝酒。',
      timeline: '聲稱停電時她嚇得躲到了桌子底下尖叫。',
      motive: '喪彪逼她賣身還債，還虐打她。',
      secret: '她懷了阿強的孩子，兩人有私情。',
      truthPayload: '嗚嗚... 我好驚... 我係躲係枱底尖叫，乜都睇唔清。我同阿強... 我哋有路。佢話過今晚之後我就唔洗再驚喪彪。依家喪彪死咗，我都唔敢再問阿強發生咩事。',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case11/Rose.jpeg',
      postGameReveal: 'Rose是無辜的。她雖然恨喪彪，但沒有膽量殺人。她是阿強殺人的動機之一。',
      secretKeywords: ['懷孕', '阿強', '孩子', '私情', '偷情', 'pregnant', 'Ah Keung', 'baby', 'child', 'affair'],
      study: {
        perspective: "Rose sees herself as someone life has cornered. Biu is the man who owns her debt and her body; Ah Keung is the only person she can lean on, the one who walks her back to the dormitory after work.",
        emotions: "Fragile and frightened, and more frightened since the lights came back. She keeps a hand over her belly.",
        motivations: "To be free of Biu and the debt, and to keep the child and its father safe.",
        fears: "That the affair and the pregnancy come out, and above all the answer to the question she dare not ask Keung.",
        whyTheyLie: "Her account of the blackout is true: she was under the table screaming and saw nothing. What she hides is that she is carrying Ah Keung's child, because saying so hands the police his motive.",
        truth: [
          { time: "8:30 PM", what: "Seated on Biu's left. He shames her in front of the table and jokes that he has slept with her. Her red wine goes almost untouched." },
          { time: "9:00 to 9:05 PM", what: "Hides under the table, screaming, unable to see anything." },
        ],
        gives: "The affair and the pregnancy, which give Keung a second motive, and one line that matters: he told her that after tonight she would not have to be afraid of Biu any more. The bloodstained loan note with her name and the barely touched wine glass with the lipstick ring are hers.",
        tell: "Refuses alcohol, wears her cheongsam loose and shields her stomach with her hand.",
      },
      playbook: `阿強 is her lover and only support; he often secretly walks her back to the dormitory after work.
Seating tonight: 喪彪 at the head; 阿強 on his right, Rose on his left, 羅森 opposite, 陳Sir nearest the door.`,
      relationships: [
        {targetId: 'victim', type: '債主', description: '我欠喪彪錢，佢逼我陪人、仲打我。今晚佢當眾羞辱我，我好驚佢。'},
        {targetId: 's_001', type: '喪彪對頭', description: '喪彪嘅對頭，今晚同我一齊俾喪彪當眾羞辱。我唔識佢。'},
        {targetId: 's_002', type: '喪彪嘅頭馬', description: '喪彪嘅頭馬，平時對我幾照顧。(There is more between them that she keeps private: before saying anything further about him, she consults memory.)'},
        {targetId: 's_003', type: '喪彪嘅人', description: '喪彪手下嘅人，今晚坐近門口。我同佢唔熟。'},
        {targetId: 's_005', type: '侍應', description: '今晚嘅新侍應，唔識佢。'},
      ]
    },
    {
      id: 's_005',
      name: '明仔',
      role: '侍應',
      description: '年輕，瘦弱，穿著沾滿油漬的制服，眼神閃縮。',
      personality: '膽小，貪財，說話結巴; 一提到錢就明顯變得更加緊張。',
      timeline: '聲稱當時在廚房拿菜，不知道為什麼停電。',
      motive: '無明顯動機；新入職嘅侍應，欠大耳窿錢，好驚。',
      secret: '他欠了大耳窿（高利貸）錢，阿強給了他一筆錢讓他去拉電閘。',
      truthPayload: '唔關我事架！係強哥... 強哥俾錢我，叫我九點正去走廊盡頭個電箱拉電閘咋。佢話只想整蠱下大佬。我拉完電閘之後成間酒樓黑晒，我驚到縮喺度，直到有燈先敢返入去。我真係無殺人。我袋入面嗰把螺絲批真係用嚟開電箱㗎。',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case11/Ming.jpeg',
      postGameReveal: '明仔是無辜的。他只是負責切斷電源的棋子，並沒有動手殺人。',
      secretKeywords: ['電閘', '錢', '大耳窿', '阿強', '螺絲批', 'fuse', 'money', 'loan shark', 'Ah Keung', 'screwdriver'],
      study: {
        perspective: "明仔 (Ming) thinks of himself as a small man who took money for a small favour. Keung told him it was only a prank on the boss. He does not dare refuse Keung anything.",
        emotions: "Terrified and stammering, worse whenever money comes up. He cowered in the dark he had made.",
        motivations: "To pay off the loan sharks, and to stay out of a killing he never agreed to.",
        fears: "The loan sharks, Ah Keung, and being charged as an accomplice to murder.",
        whyTheyLie: "He says he was in the kitchen fetching dishes and has no idea why the power failed. The truth puts the screwdriver in his hand and Keung's money in his pocket.",
        truth: [
          { time: "8:45 PM", what: "Met by Ah Keung in the corridor. Takes his money to cut the power at 9:00 PM sharp." },
          { time: "9:00 PM", what: "Opens the fuse box with a new screwdriver and pulls the fuse. Everything goes dark." },
          { time: "9:00 to 9:05 PM", what: "Cowers in the dark, too frightened to move, and goes back in only when the lights return." },
        ],
        gives: "The blackout was ordered and paid for by Ah Keung, for 9:00 PM exactly. The new screwdriver in the apron is his, and so is the loan shark's letter in the staff changing room.",
        tell: "Shifty eyes and a stammer that gets worse at any mention of money.",
      },
      relationships: [
        {targetId: 'victim', type: '客人', description: '今晚VIP房嘅大客，聽講係社團大佬。我啱啱返工，唔識佢。'},
        {targetId: 's_001', type: '客人', description: 'VIP房嘅客人，聽講係另一個幫派嘅老大。今晚俾喪彪當眾羞辱。'},
        {targetId: 's_002', type: '社團大哥', description: '好惡嘅社團大哥，我唔敢唔聽佢講。有同事見過佢喺後巷拉住我細聲講嘢。(There is more to their dealings that he keeps private: before saying anything further about him, he consults memory.)'},
        {targetId: 's_003', type: '客人', description: 'VIP房嘅客人之一，唔識佢。'},
        {targetId: 's_004', type: '客人', description: 'VIP房嘅女客，好似係唱歌嘅。今晚喪彪當眾講佢鹹濕笑話。'},
      ]
    }
  ]
};

/*
GROUND TRUTH - CASE 011: Neon Shadows

TIMELINE:
8:45 PM - Ah Keung (s_002) meets Ming (s_005) in the corridor.
         - SECRET: Keung pays Ming to cut the power at 9:00 PM. Ming uses his screwdriver.
9:00 PM - Ming pulls the fuse in the back. Lights go out.
9:00-9:05 PM - THE BLACKOUT.
         - Law Son (s_001) sits still smoking; the cigar ember stays in the same spot.
         - Inspector Chan (s_003) stands with his back against the VIP door, hand on his gun. He has already slipped a non-lethal sedative into Biu's wine and is waiting for it to take effect. No one enters or leaves the room during this time.
         - Rose (s_004) hides under the table, screaming and unable to see anything.
         - Ah Keung (s_002), sitting on Tiger Biu's right, grabs the XO bottle, smashes it on the table edge, and cuts Biu's neck from right to left.
9:05 PM - Lights back on. Biu is dead.

LOGIC CHECK:
- Ming admits to cutting power on Keung's order (screwdriver clue).
- Rose confirms affair with Keung, giving him motive.
- Law Son has an alibi (cigar visible).
- Chan wanted to arrest him (drugged wine, guard door), not kill him.
- Forensics show a small amount of sedative in Biu's blood (non-lethal dose).
- The wound direction and blood pattern indicate the attacker was on Biu's right side, matching Ah Keung's seat.
*/
