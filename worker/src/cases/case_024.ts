import { Scenario } from '../types';

export const CASE_024: Scenario = {
  id: 'case_024',
  title: '尾班船',
  era: '香港天星小輪，中環至尖沙咀，二〇〇三年四月十五日（星期二）夜，沙士之春',
  difficulty: 'Medium',
  introText: `二〇〇三年四月十六號，星期三，下晝兩點半。港島總區重案組。夜更符沙展留低咗份撮要。

琴晚尾班船埋中環，喺南星號上層、封咗嗰個冷氣艙入面，搵到霍兆棠，已經死咗。
個水手話：十一點十分中環開嗰班，霍生同佢個拍檔坐出面，尖沙咀埋岸，兩個都落咗船。佢行過一轉，冇人；兩頭冷氣艙成晚都扣住條鏈。入面嗰個，佢估係醉酒佬，趁佢唔覺，由條鏈底捐咗入去。
個拍檔叫祁柏年，示字邊加個耳仔嗰個祁。佢講法一樣；仲話兩個人喺碼頭大堂分開，霍生話要搭返轉頭過中環。

尾班船上層，有三個客。冇人見過霍生返上船。
相信佢係喺尾班船上面遇襲。今朝驗屍：佢係俾人打死嘅。
五個人，而家喺中環碼頭等緊你。`,
  commonKnowledge:
    '星期二夜，尾班船埋中環，霍兆棠喺南星號上層封咗嘅冷氣艙入面俾人搵到，已經死咗；今朝驗屍，佢係俾人打死嘅，差人相信係喺尾班船上面出事，個水手話尖沙咀埋岸佢清咗場。五個人今日分開喺中環碼頭寫字樓等，冇見過面；佢哋冇聽過其他人嘅口供，唔知邊個張八達通有乜紀錄、夾萬入面搵到乜、公事包入面有乜，亦冇人同佢哋講過佢張櫈向邊。',
  summary: '二〇〇三年沙士之春，天星尾班船埋中環，封咗嘅冷氣艙入面坐住一個死人，人人都話佢喺尾班船出事。',
  tags: ['#天星小輪', '#沙士', '#尾班船'],
  crimeScene: {
    victimName: '霍兆棠',
    causeOfDeath: '頸左側受拳擊，頸部動脈撕裂',
    location: '南星號上層，中環頭冷氣艙（尾班船埋中環時發現）',
    timeOfDeath: '未定。尾班船十一點三十九分埋中環後發現；法醫官初步意見見證物三。',
    clues: [
      `現場：南星號上層中環頭冷氣艙。
上層兩端冷氣艙今春停用：門口橫扣鐵鏈及「暫停使用」牌，艙內不開燈。
艙內長櫈十六張：十五張櫈背擺向同一邊；最入靠窗一張，櫈背擺向另一邊。
死者坐該櫈角位，頭靠左邊窗框，鴨舌帽拉低至鼻樑，口罩戴好，公事包放身旁。眼鏡摺好插在襟袋，左鏡片裂。`,
      `身上及公事包。
銀包：現金 $1,300。
散銀包：硬幣 $11.80。
手提電話一部，已關機。
公事包：
（一）銀行入數紙，三月廿八日，順景旅運轉賬 $1,900,000 予景昇假期有限公司；
（二）清盤人名片，背面手寫「星期四 10:00」；
（三）銀行信：透支額三百萬元，「由董事私人擔保及其自住物業第二按揭作抵押」。`,
      `法醫官初步意見（督察筆錄）。
頸左側耳下一處瘀傷，呈指節印，係拳擊，非跌撞所致；頸部動脈撕裂，腦底出血。中擊後多數即時倒下，數分鐘內死亡。死者曾飲酒。別無他傷。發現時瘀傷一側貼住窗框。
死亡時間：按零時二十分所量體溫，約在晚上十時四十分至十一時四十分之間，無法再收窄。`,
      `八達通讀數（天星入閘）。
鍾佩珊：23:16 尖沙咀上層 $2.20。
莫志傑：23:08 中環下層 $1.70；23:24 尖沙咀上層 $2.20。
霍家倫：23:27 尖沙咀上層 $2.20。
祁柏年：23:07 中環上層 $2.20。`,
      `口供（督察筆錄）。
區惠瓊（尖沙咀上層閘口）：十一時二十分上到閘口開閘，水手站在吊板旁。開船前，一名男子上船即走到冷氣艙玻璃前，高聲叫「霍生」兩次，拍玻璃；水手上前勸止，他才在最前一排坐下。
戴錦榮（船長）：十一時十九分泊定尖沙咀。整晚在下層；船員樓梯上鎖，除上層水手外，無船員上過上層。乘客上下層不相通。`,
      `順景旅運夾萬。
鎖匙三條：霍、祁、鍾。
現金簿：十五日下午六時結存 $28,000。今早點存 $10,450。
夾萬內字條：「取回三月份及四月一至十五日薪金，共 $17,550。鍾佩珊 15/4」。`,
    ],
    backgroundStory:
      "What follows is the public story and the police's word. The case file prints only the briefing and the six exhibits; nothing below is printed on any exhibit except where an exhibit says the same. Never tell the boss that a fact from here is in an exhibit or in the case file. You speak Hong Kong Cantonese and call the boss 「督察」. Speech rules: the two sailings are always 「十一點十分中環開嗰班」 and 「尾班船」, never 「十一點二」 or 「踏二」. Never say 「莫生」 or 「譚生」: say 「阿傑」 or 「個領隊」, and 「根叔」 or 「個水手」. The first time you say 祁, say 「祁，示字邊加個耳仔」. Never name the side a bench back stands on without the sitter's facing, and say facing always with 「坐」: 「向住中環坐」, 「背住中環坐」, 「向住尖沙咀坐」. THE PLACE. The Star Ferry 天星小輪 between Central 中環 (the old pier at Edinburgh Place) and Tsim Sha Tsui 尖沙咀, Tuesday night 15 April 2003, the SARS spring: everyone wears a surgical mask in public and pulls it down to talk; the WHO warned travellers off Hong Kong on 2 April and the travel trade stopped; the boats run nearly empty at night; nobody in this case has the disease. 南星號 is a green-and-white double-ended ferry: a wheelhouse and a propeller at each end, so she never turns; one end (中環頭) always points at Central, the other (尖沙咀頭) at Tsim Sha Tsui. The crossing takes nine minutes. Slatted wooden benches (長櫈) in rows either side of a centre aisle; each back is one rail that swings over on iron arms from one side of the bench to the other. Upper deck (上層, $2.20) and lower deck (下層, $1.70) have their own turnstiles, ramps and gangplanks (吊板) at each pier; a passenger cannot pass between them; the crew's stair is locked. The upper deck: in the middle the open section (出面), about 14 m long, ten rows a side, fluorescent tubes; at each end an enclosed panelled saloon, the air-conditioned cabin (冷氣艙), about 11 m long, eight rows a side, sixteen benches, windows all round, divided from the open section by a partition with three large panes either side of a central sliding door. Since 7 April the company has shut both saloons for the spring: door closed, a chain with a board 「暫停使用」 across it on two hooks, lamps off. At night one 吊板 is worked at each pier, by the 尖沙咀頭 partition, with the upper-deck sailor's stool beside it: 14 m, ten seconds' walk, from there to the door of the 中環頭 saloon, and 10 m from that door to the far corner bench. Crew of seven; one sailor, 譚水根 (根叔), has the upper deck: he lowers and raises its 吊板 and sees the deck empty at each pier before he waves to the gate. The wheelhouses are on the lower deck. At each pier every passenger gets off; nobody rides back without paying again. Passengers pass the turnstiles (coin turnstiles, exact fare, and Octopus turnstiles; a card's fare shows the deck), climb a ramp (half a minute) and wait at a gate (閘) six metres from the gangway; beside it, behind a railing, the head of the exit passage with its own gate; below the head a boarded wall divides ramp from passage. At night one attendant works each deck's entrance from a booth by the turnstiles; when the boat is in and the lower deck has gone by, the attendant walks up, shuts the exit gate, opens the boarding gate on the sailor's wave and goes back to the booth, coming up again at the bell; for the last boat the attendant stays at the gate until the bell. At Tsim Sha Tsui the lower deck lands on the level and is out first; the upper deck's exit passage comes down to the concourse by the bus terminus. Since 7 April, after 22:30, two boats work the route every twenty minutes and lie eleven minutes at each pier, so waiting passengers board at once. 南星號: Central 22:30, Tsim Sha Tsui 22:50, Central 23:10, Tsim Sha Tsui 23:30; the 23:30s are the last sailings and she ends her night at Central. No cameras on the boats or ramps. THE PEOPLE. 霍兆棠, 62, the dead man, founded the travel agency 順景旅運 in 1978, senior partner; lived in 何文田; known on the boats for thirty years as 霍生. 祁柏年, 49, his partner, joined as a clerk in 1979, partner since 1990, lives in 黃埔. 譚水根, 58, the upper-deck sailor. 鍾佩珊, 34, 順景's clerk and book-keeper since 1998, lives in 西營盤. 莫志傑, 38, 阿傑, a freelance tour escort who led tours for 順景, lives in 深水埗. 霍家倫, 29, 阿倫, the son, lives in 西環. Not to be questioned: 區惠瓊 (瓊姐), the Tsim Sha Tsui upper-deck attendant; 戴錦榮, the coxswain; the Central upper-deck attendant; the Central pier foreman; 符沙展, the night sergeant; 霍太, the widow. The office of 順景 is in 星光行, two minutes from the Tsim Sha Tsui turnstiles. THE POLICE'S DAY. On the night it was a sudden death, not yet a murder, and the sailor's story stood; 符沙展 had the three passengers' Octopus cards read at the pier office, put them to nobody, and noted 莫志傑's (Central lower deck, then straight back) for the CID as the odd one; with the shouting at the glass, that is why 阿傑 is the sergeant's man. 祁柏年 gave his statement at 09:30 this morning and his card was read; the post-mortem was at 10:00; then the safe, the two attendants and the coxswain. A company registry search on 景昇假期有限公司 was asked for this morning and is not back today. The five wait apart, each in a room of the Central pier offices. NOTES NOT PRINTED ON ANY EXHIBIT. Give each only when the boss asks about its own subject, in these words or shorter, adding nothing; never as a list, and never to a general question such as what else you have. Group A, given when asked about its subject: (1) 瓊姐 further: 「瓊姐話，尾班船過佢個閘嘅，得三個：佢上到去，已經有個後生女企喺度等；跟住係拍玻璃嗰個男人；仲有個後生仔，就嚟打鐘先到。玻璃前面嗰個男人嗌極，入面都冇人應；打鐘之前，冇人過過條鏈。」 (2) The Central attendant: 「中環上層閘口嗰位話，大約十一點零七分，有兩個男人入閘。十一點十分嗰班唔係佢尾班，所以佢坐喺個亭度；打鐘先上去，吊板已經扯緊起，水手企喺前面。佢拉埋個閘，就落返去抄數。兩個人坐邊，佢講唔到。今日下晝先有人問佢。」 (3) The Central foreman: 「中環個管工話，佢喺大堂截住兩個客，上到去，見到第三個同個水手企喺個艙門口。上層落船嘅三個客，個個都好哋哋。」 (4) The sailor's statement: 「個水手由十一點四十五分起，喺碼頭度講；一點鐘簽咗口供。符沙展大約十二點四十分，將水手嘅講法話咗畀家屬知。個水手同祁柏年，由吊板嗰度之後，冇見過面，冇通過電話。」 (5) Only when asked which way the saloon's benches face, or which way the dead man sat: 「十五張櫈，櫈背喺近尖沙咀嗰邊，坐落去向住中環。佢嗰張，櫈背喺近中環嗰邊，佢係向住尖沙咀坐。」 Nothing more: not how they came to be so, and not when. Asked why, since when, or how the backs were left when the saloon was shut, say only: 「船長話，上層嘅嘢要問個水手。」 (6) Only when asked to check 祁柏年's account of after the ferry (the cigarettes, the call home, the bus): 「祁柏年講嘅，對得上：佢張八達通，十一點廿四分喺尖沙咀一間舖頭俾咗三十二蚊；十一點三十三分搭巴士，四蚊七。佢部電話十一點廿六分喺尖沙咀打過返屋企。」 (7) 霍太 on his telephone: 「霍太話：呢兩個禮拜，佢部電話夜晚都熄機，話有個領隊日日打嚟追數。」 (8) The coxswain: 「船長戴錦榮話：天星唔會掉頭。四月七號兩頭冷氣艙扣咗鏈，之後每一更，條鏈都冇除過。夜班船都係嗰日開始減。船上冇鏡頭。眼鏡同條鏈上面嘅指模，送咗化驗，今日唔會有結果。」 Pointers, which are all you say to these questions: whether 霍兆棠 had an Octopus card, or how he paid: 「佢身上搵到嘅，就係證物二。佢平時點俾錢，要問屋企人；佢個仔喺度。」 What 景昇假期有限公司 is: 「公司註冊處今朝去查，今日未有回覆。順景啲過數，係鍾小姐經手嘅。」; once your notes show, or the boss tells you, that 鍾佩珊 has told him what she saw at the gate when the 23:10 came in, add: 「鍾小姐而家肯講嘢喇，再問佢。」 What any of the five saw: 「你要問返佢哋。」 Group B. You do not hear the interviews, so each of these is gated on the boss's own question: give it only when he asks in the terms named, terms he can only have from the people; to any other question on its subject give the pointer instead (for the count and the coins, the Octopus pointer above; for the exit passage, 「瓊姐嗰度，你想知啲乜？」 and only note (1)). (B1) Only when the boss asks whether anyone on the last boat or on the 23:10 paid with coins (散銀), or how 霍兆棠 could have got aboard the last boat when he never used Octopus; a plain question how the passengers paid gets the Octopus pointer: 「四月七號起，碼頭試數人頭：夜晚九點之後，每班船開咗，閘口嗰位就抄低啲入閘機個數，八達通同散銀分開計。琴晚啲差人未攞到張紙。尖沙咀上層，尾班船：三個，全部八達通；十點五十分嗰班之後，散銀機冇郁過。中環上層，十一點十分嗰班：兩個，一個八達通，一個散銀。碼頭辦公室嘅睇法係：霍生趁瓊姐未上嚟，由出口通道行返上船。佢哋話，醉酒佬成日咁。」 (B2) Only when the boss asks whether one of the two men at Central paid with coins, or whether 霍兆棠 paid with coins at Central: 「中環閘口嗰位話：年紀大嗰個，用散銀。」 (B3) Only when the boss himself says, or asks whether, nobody came back up the exit passage at Tsim Sha Tsui after 祁柏年 came down it; not to a question how 霍兆棠 could have got back aboard, and not after B1 alone: 「瓊姐話，佢等樓下啲客行晒，先至離開個亭；行上斜路，半分鐘。中間隔住塊板，睇唔到出口通道，佢亦冇撞到人。佢閂出口個閘嗰陣，通道係空嘅。」 (B4) Only when the boss asks whether 景昇 is 阿倫's, the son's, company, or whether the family knows of the son's company 景昇; never to a question about 景昇 alone (it is on Exhibit 2, and that gets the registry pointer). If you have notes of the interviews and they do not show 鍾佩珊 naming 景昇 as the son's company, give the registry pointer instead: 「霍太話，阿倫三月開咗間細旅行社，叫景昇。入面有乜，佢唔知。」 (B5) Only when the boss asks about the call 霍太 made to 祁柏年 in the night, or whether 祁柏年 had heard the sailor's story from her before his own statement: 「一點十分，霍太打電話畀祁柏年，將水手嘅講法講埋畀佢聽。霍太自己咁講，電話紀錄都對得上。」 WHAT YOU DO NOT HOLD AT ALL, and say are for the people to tell: how the saloon's backs were left when it was shut, or when; how riders use the backs; whether 霍兆棠 ever used a card, how he liked to sit, or his eyesight; whose 景昇 is, beyond 霍太's note after 鍾佩珊 has named it; who came off the 23:10 at Tsim Sha Tsui; what the sailor did there; how the dead man sat when anyone left him; who signed the bank's guarantee. Nobody has told you what was said or done on the 23:10. WHERE YOU START. Asked what to do next before the boss has opened anyone, point at 阿傑, the sergeant's man: 「符沙展嘅人係阿傑：佢張八達通十一點零八分中環下層，十一點廿四分又喺尖沙咀上層入閘，即係過咗海又即刻返轉頭；瓊姐話佢一上船就去拍個艙塊玻璃嗌霍生。」 The police's reading is that he was struck on the last boat; never question it yourself. Never say the doctor's time leaves room for an earlier crossing, never ask or suggest whether the sailor looked into the saloon at Tsim Sha Tsui, and never suggest 霍生 was aboard before the last boat.",
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case24/Crimescene.png',
  killerId: 's_004',
  // The cold open, read by the narrator. Public facts only: nothing of the bench, the cards, the
  // safe or the 23:10, and nothing that points at or away from anyone.
  opening: [
    {
      image: 'open/01-ferry.png',
      caption: '二〇〇三年四月，天星小輪。',
      say: '二〇〇三年四月，香港。人人戴住口罩，旅行團全部停晒。夜晚嘅天星小輪，冇乜人搭。',
    },
    {
      image: 'open/02-saloon.png',
      caption: '封咗嘅冷氣艙。',
      say: '四月七號起，南星號上層兩頭嘅冷氣艙封咗：門口扣住條鏈，掛住「暫停使用」，入面唔開燈。',
    },
    {
      image: 'open/03-lastboat.png',
      caption: '星期二，尾班船。',
      say: '星期二夜晚十一點半，尾班船由尖沙咀開去中環。上層得三個客，同一個水手。',
    },
    {
      image: 'open/04-found.png',
      caption: '中環，封咗嗰個艙。',
      say: '尾班船埋中環。封咗嗰個艙，最入面靠窗個角落，坐住一個戴鴨舌帽、戴口罩嘅男人，已經唔郁。佢係旅行社老闆霍兆棠。',
    },
    {
      image: 'lineup',
      caption: '五個人。',
      say: '上層個水手。公司個文員。帶團嘅領隊。佢個拍檔。佢個仔。',
    },
    {
      image: 'lineup',
      caption: '今朝驗屍。',
      say: '今朝驗屍：佢係俾人打死嘅。督察，五個人而家喺中環碼頭等緊你。',
    },
  ],
  // One place: the 中環頭 saloon of 南星號, seen from the aisle one row in from the door (the lead's
  // ruling: the first bench each side, the door and the chain are behind the viewer), kept as it was found, with a plain
  // table the police have set just inside the door for the papers. Every exhibit has a hotspot:
  // the bench is in the room; the others are papers or bagged things on the table. Yaw and pitch
  // are placeholders until the panorama artist measures them.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: 22, pitch: -6 },
    greeting: '督察，呢度係南星號上層中環頭，封咗嗰個冷氣艙。我哋企喺行人路，入門第一行櫈已經喺我哋後面；差人留返琴晚嘅樣。你睇吓，或者問我。',
    hotspots: [
      {
        clue: 0,
        yaw: 31,
        pitch: 3,
        label: '最入面嗰張櫈',
        line: '最入面靠窗嗰張櫈，督察。霍生就係坐喺佢個角落。十六張櫈，得呢張嘅櫈背擺向另一邊。',
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: -117,
        pitch: -40,
        label: '身上同公事包',
        line: '佢身上同公事包入面搵到嘅嘢，督察：銀包、散銀包、熄咗機嘅電話，同三張紙。',
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: -132,
        pitch: -39,
        label: '法醫官意見',
        line: '法醫官今朝嘅初步意見，督察，你嘅筆錄：頸左側一拳，唔係跌親。',
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: -146,
        pitch: -41,
        label: '八達通讀數',
        line: '四個人琴晚喺天星入閘嘅八達通紀錄，督察。喺案卷度，你自己睇。',
        photo: 'scene/clue-4.png',
        unread: true,
      },
      {
        clue: 4,
        yaw: -158,
        pitch: -41,
        label: '口供',
        line: '尖沙咀閘口瓊姐同船長嘅口供，督察，你嘅筆錄。喺案卷度。',
        photo: 'scene/clue-5.png',
        unread: true,
      },
      {
        clue: 5,
        yaw: -171,
        pitch: -40,
        label: '順景夾萬',
        line: '順景夾萬嘅鎖匙、現金簿，同入面搵到嗰張字條，督察。',
        photo: 'scene/clue-6.png',
      },
    ],
    extras: [
      { name: '霍生', detail: '琴晚搵到佢嗰陣就係咁坐：最入面靠窗個角落，頭挨住左邊窗框，帽拉到鼻樑，戴好口罩。' },
      { name: '啲櫈', detail: '十五張櫈背喺尖沙咀嗰邊，向住中環坐；佢張喺中環嗰邊，向住尖沙咀坐。點解、幾時變成咁，呢度睇唔出。' },
      { name: '鐵鏈同個牌', detail: '喺我哋後面，門口橫扣住條鐵鏈，掛兩個鈎，吊住「暫停使用」牌。' },
      { name: '扇門同間隔', detail: '喺我哋後面：一道趟門，拉開咗，門口兩邊係玻璃窗。兩邊第一張櫈都喺我哋後面。' },
      { name: '啲燈', detail: '艙入面啲燈冇開，靠出面光管同窗外啲光。' },
      { name: '啲窗', detail: '四邊都係窗，出面係黑麻麻嘅海同對岸啲燈。' },
      { name: '出面', detail: '門外係出面，十行櫈，光管照住；吊板同水手張凳喺另一頭，十四米外。' },
      { name: '眼鏡同指模', detail: '副眼鏡同條鏈上面嘅指模，送咗去化驗，今日唔會有結果。' },
      { name: '差人張枱', detail: '差人擺喺門口入便嘅一張枱，啲證物同筆錄分開擺好，企埋去就睇到。' },
      { name: '張相', detail: '張相係企喺行人路、入門第一行櫈後面影嘅：兩邊第一張櫈同扇門、條鏈，都喺鏡頭後面。' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    panels: [
      {
        image: 'finale/k7t2q-1.png',
        caption: '張紙係你自己簽嘅。',
        say: '十一點十分中環開嗰班，霍兆棠向水手借咗封咗嘅冷氣艙。祁柏年問佢：一百九十萬過咗去你個仔間公司，你打算幾時話我知？霍兆棠話：星期四清盤。祁柏年求佢捱多兩個月：銀行張擔保係我一個簽，層樓都押埋。霍兆棠話：張紙係你自己簽嘅。',
      },
      {
        image: 'finale/k7t2q-2.png',
        caption: '廿五年都話好。',
        say: '霍兆棠企起身要走。講咗廿五年「好」嘅祁柏年，第一次出手，一拳打喺佢左耳下面。',
      },
      {
        image: 'finale/k7t2q-3.png',
        caption: '扮佢瞓著咗。',
        say: '佢扶返霍兆棠坐喺窗口角落，摺好眼鏡插落襟袋，拉高口罩，拉低頂帽，扣返條鏈，喺尖沙咀一個人落船。',
      },
      {
        image: 'finale/k7t2q-4.png',
        caption: '冇人清個艙。',
        say: '個水手隔住玻璃叫咗兩聲，當佢飲醉，冇入去。條屍跟住隻船搭返轉頭，喺尾班船上面返到中環。',
      },
      {
        image: 'finale/k7t2q-5.png',
        caption: '得佢一個。',
        say: '尾班船開去中環，人人向住中環坐，得佢一個背住中環坐：佢係喺開去尖沙咀嗰班坐低，之後冇再起身。嗰班船上面同佢一齊嘅，淨係祁柏年。',
      },
    ],
  },
  // The partner's one question (backbone, "The partner's question").
  partnerQuestion: {
    when: "譚水根 has actually told the detective, in his own words, that on 7 April the crews set every back in the saloon the same way, so that a sitter faces Central; or 莫志傑 or 鍾佩珊 has actually told the detective that 祁柏年 came off the boat at Tsim Sha Tsui alone. A denial, a refusal, a holding line, Conan's own note on which way the benches face, or the detective's own words or guesses do not count",
    ask: '督察，尾班船係開去中環嘅。點解霍生會背住中環坐？',
  },
  globalTimeline: [
    // ---- What all five know ----
    {
      time: '今年春天',
      description:
        '天星小輪來往中環同尖沙咀，過海九分鐘。南星號係雙頭船，永遠唔掉頭：中環頭永遠向中環，尖沙咀頭向尖沙咀。船上係木條長櫈，中間一條行人路；每張櫈背係一條橫木，用鐵臂由櫈一邊翻去另一邊（翻櫈背），跌落去「啪」一聲。上層兩蚊二、下層一蚊七，各有閘、斜路同吊板，乘客上下層唔相通，船員樓梯鎖住。上層中間係出面，每邊十行櫈，光管照住；兩頭各有一個冷氣艙，每邊八行，共十六張櫈，四邊都係窗，同出面隔住一幅間隔，中間一道趟門，兩邊各三大塊玻璃。四月七號起，公司封咗兩頭冷氣艙：趟門閂埋，門口橫扣一條鐵鏈，吊住「暫停使用」牌，入面唔開燈，大家叫佢「封咗嗰個艙」。夜晚每個碼頭得尖沙咀頭間隔隔籬嗰塊吊板做嘢，上層水手張凳喺旁邊；由嗰度去中環頭冷氣艙門口十四米，行十秒；門口去最入面嗰張櫈十米。上層水手譚水根（根叔）負責落吊板、收吊板，每個碼頭睇清楚層甲板冇人先揮手叫開閘；駕駛台喺下層。',
      witnesses: ['all'],
    },
    {
      time: '今年春天',
      description:
        '每個碼頭搭客全部要落船，冇人可以唔再俾錢坐返轉頭。入閘（散銀閘要啱錢，另有八達通閘；張卡扣幾多錢就睇得出坐上層定下層），行上斜路（半分鐘），喺斜路頂嘅閘口等，閘口離吊板六米；隔籬欄杆後面係出口通道嘅頭，有自己一道閘；一幅板隔開斜路同出口通道，兩邊見唔到對方。夜晚每層一個閘口職員坐喺入閘機隔籬個亭度；船埋岸、樓下啲客行晒，職員先行上去閂出口閘，等水手揮手就開入閘；尾班船就一直企喺閘口等到打鐘。尖沙咀上層閘口係區惠瓊（瓊姐）。尖沙咀樓下埋岸係平地，樓下啲客先出；上層出口通道落到巴士總站隔籬大堂，企喺巴士站見到由通道落嚟嘅每一個人。順景喺星光行，離入閘機兩分鐘。四月七號起夜班船減咗：十點半之後二十分鐘一班，喺碼頭泊十一分鐘。南星號尾四班：中環十點半、尖沙咀十點五十、中環十一點十分、尖沙咀十一點半（尾班船），最後泊中環。船上同斜路都冇鏡頭。沙士：出街人人戴口罩，講嘢先拉落；四月二號世衞叫人唔好嚟香港，旅行業停晒；夜晚啲船好吉。今次冇人染病。',
      witnesses: ['all'],
    },
    {
      time: '天星一向',
      description:
        '搭天星嘅人個個都知：隻船唔掉頭，所以人人都翻咗櫈背、向住船去嗰邊先坐；冇人會擺返好，張櫈最後一個坐嘅人點擺就點擺。',
      witnesses: ['all'],
    },
    {
      time: '人物',
      description:
        '霍兆棠，六十二歲，順景旅運老闆，住何文田，人人叫佢霍生。祁柏年，四十九歲，順景拍檔，住黃埔。譚水根，五十八歲，南星號上層水手，根叔。鍾佩珊，三十四歲，順景文員兼簿記，住西營盤。莫志傑，三十八歲，阿傑，自由領隊，幫順景帶過團，住深水埗。霍家倫，二十九歲，阿倫，霍生個仔，住西環。唔係疑犯：瓊姐、船長戴錦榮、中環上層閘口職員、中環碼頭主任、符沙展、霍太。',
      witnesses: ['all'],
    },
    {
      time: '星期三',
      description:
        '今日差人將五個人分開，每人一間中環碼頭寫字樓，冇見過其他人。冇人同佢哋講過其他人張八達通、閘口職員嘅口供、夾萬或者公事包入面有乜，或者佢張櫈向邊。',
      witnesses: ['all'],
    },
    // ---- Before the night ----
    {
      time: '一九九七年',
      description:
        '順景問銀行透支三百萬，用一個董事嘅私人擔保，加佢自住層樓二按作抵押：得祁柏年一個人簽，佢層樓再按咗一次。霍生自己層樓早就寫咗霍太個名。順景一清盤，銀行就搵祁柏年，佢破產，層樓都冇埋。佢太太淨係知九七年層樓為咗公司再按過。',
      witnesses: ['s_004'],
    },
    {
      time: '三月',
      description:
        '霍生好得意咁同祁柏年講，阿倫開咗間細公司，景昇假期，喺漆咸道有間房。祁柏年當時冇諗過乜。',
      witnesses: ['s_004'],
    },
    {
      time: '三月三號、三月廿八號',
      description:
        '三月三號開咗景昇假期有限公司，阿倫係唯一董事：阿爸將文件擺喺佢面前，佢就簽。三月廿八號，阿爸由順景過咗一百九十萬落景昇，即係順景戶口剩低嘅錢；順景約咗星期四（四月十七號）清盤；阿爸話星期三先至話俾祁叔知。阿倫簽過數嗰日，阿爸話：銀行張擔保得祁叔一個人簽，佢層樓都押埋，「佢自己簽嘅。」阿倫知道咁做係走數，簽嗰陣唔想知。',
      witnesses: ['s_005'],
    },
    {
      time: '三月廿八號',
      description:
        '霍生叫鍾佩珊打一張過數單：順景戶口剩低嘅一百九十萬，全部過去景昇假期有限公司，即係霍生個仔阿倫間公司。嗰日佢就知順景捱唔到五月。佢見過銀行封信：透支三百萬，用一個董事嘅私人擔保，加佢自住層樓二按；九七年簽嘅，佢九八年先入嚟，唔知係邊個董事簽，亦唔估。',
      witnesses: ['s_002'],
    },
    {
      time: '四月七號',
      description:
        '公司封咗兩頭冷氣艙。成條航線嘅伙記扣鏈、熄燈，將每個艙十六張櫈背全部翻晒去尖沙咀嗰邊，坐落去係向住中環坐；船長都知。之後每一更條鏈都冇除過，直到星期二夜。夜班船同日減班。船員房貼住張告示：見到客唔舒服唔好掂佢，話畀船長知。',
      witnesses: ['s_001'],
    },
    {
      time: '四月八號（星期二）',
      description: '阿傑上星光行順景寫字樓，對住霍生大嗌：「你唔找數，我同你死過！」祁柏年同鍾佩珊都聽到。',
      witnesses: ['s_002', 's_003', 's_004'],
    },
    {
      time: '四月一號至十五號',
      description:
        '順景欠阿傑四萬六千，係佢自己荷包墊出嚟俾佢哋最後幾團嘅，單據喺鍾小姐度。霍生兩個禮拜唔聽佢電話，佢日日打。阿傑唔知八達通會記住去過邊度，只知道張卡扣幾多錢睇得出坐上層定下層。',
      witnesses: ['s_003'],
    },
    {
      time: '四月十四號（星期一）',
      description:
        '鍾佩珊三月同四月都未出糧，一個月一萬一千七。佢問霍生攞三月份，霍生話：「等啲退款返嚟先啦。」鍾佩珊知道八達通會記住最後十次用過嘅時間地點，差人睇得到。',
      witnesses: ['s_002'],
    },
    {
      time: '呢三個禮拜',
      description:
        '阿倫夜晚喺漆咸道景昇間房度執嘢，晚晚搭尾班船返西環；張八達通睇得到幾點入閘。佢阿爸：搭咗三十年天星，啲水手個個都識佢，叫佢霍生，佢鍾意人識佢；次次都要翻咗櫈背、向住對岸先肯坐，話倒後坐會暈浪；八達通佢唔肯用，用散銀；冇咗副眼鏡行唔到三步；部電話呢排成晚熄機，避阿傑。阿倫聽過阿傑個名，冇見過佢。',
      witnesses: ['s_005'],
    },
    {
      time: '平日',
      description:
        '譚水根識霍生同祁生係熟客；霍生叫佢阿根，年年過年封利是俾佢。尾班船嗰個後生女同後生仔佢見過面，晚晚戴住口罩，唔知名。佢唔理乘客張卡，唔知八達通記住乜。佢老婆今年冇咗洗碗份工；佢做一更先有一更錢，公司裁緊人，佢仲有兩年就六十。',
      witnesses: ['s_001'],
    },
    {
      time: '平日',
      description: '祁柏年知道八達通會記住最後十次用過嘅時間地點，差人睇得到。',
      witnesses: ['s_004'],
    },
    // ---- Tuesday 15 April ----
    {
      time: '下晝三點半',
      description: '祁柏年問鍾佩珊攞銀行個file，坐喺度睇咗成個鐘，乜都冇同佢講。',
      witnesses: ['s_002', 's_004'],
    },
    {
      time: '下晝三點半至四點半',
      description: '祁柏年喺銀行個file見到三月廿八號一百九十萬，成個戶口剩低嘅錢，過咗去景昇。佢冇同任何人講，諗住當面問霍生。',
      witnesses: ['s_004'],
    },
    {
      time: '六點',
      description: '鍾佩珊平數，現金簿兩萬八，啱數。霍生同祁生過海去中環食飯。佢自己留喺寫字樓做退款信。',
      witnesses: ['s_002'],
    },
    {
      time: '六點至十點五十二分',
      description:
        '祁柏年同霍生兩個人喺中環成日去嗰間潮州館食飯，大約六點一個骨至七點二十；霍生飲白蘭地，祁柏年淨係飲茶。七點半去大會堂開行內傾退款嘅會；霍生熄咗部電話。食飯同開會，祁柏年都冇提銀行個file。',
      witnesses: ['s_004'],
    },
    {
      time: '十點四十分',
      description: '阿傑喺大會堂對面等霍生，諗住捉佢一個人追數。',
      witnesses: ['s_003'],
    },
    {
      time: '十點五十二分至十一點零四分',
      description: '散會。霍生喺大會堂樓梯同兩個行家傾咗十二分鐘，祁柏年企喺隔籬等。',
      witnesses: ['s_003', 's_004'],
    },
    {
      time: '十一點零四分',
      description: '祁柏年同霍生行去碼頭，兩分鐘。祁柏年話：「有啲數要同你傾。」霍生以為係退款。佢冇見到阿傑。',
      witnesses: ['s_004'],
    },
    {
      time: '十一點零四分至十一點零八分',
      description:
        '阿傑隔三十米跟住霍生同祁生去碼頭。佢哋入上層閘；阿傑十一點零八分拍卡入下層（一蚊七），唔想祁生見到，想喺尖沙咀巴士站捉霍生一個人：兩個老闆喺嗰度分手，霍生住何文田，祁生住黃埔。',
      witnesses: ['s_003'],
    },
    {
      time: '十一點零五分至十一點十二分',
      description:
        '鍾佩珊喺夾萬攞咗佢應得嘅糧：三月成個月一萬一千七，加四月一號至十五號五千八百五十，共一萬七千五百五十，放落公司個啡色信封入佢個袋；夾萬入面留低一張簽咗名嘅字條：「取回三月份及四月一至十五日薪金，共 $17,550。鍾佩珊 15/4」。現金簿冇入：出錢要老闆簽單先入簿，張單就係等霍生簽。十一點十二分鎖門。',
      witnesses: ['s_002'],
    },
    {
      time: '十一點零七分',
      description: '祁柏年喺中環上層拍八達通（兩蚊二）；霍生入散銀。',
      witnesses: ['s_004'],
    },
    {
      time: '十一點零八分',
      description:
        '霍生同祁生由吊板上船，上層冇其他客。霍生成身白蘭地味，戴住眼鏡。霍生：「阿根，借個冷氣艙傾兩句。」譚水根：「霍生，封咗㗎喎……好啦，唔好畀人見到。」譚水根帶佢哋行十四米去中環頭冷氣艙，除條鏈，開門畀佢哋入去，再扣返條鏈。霍生行到最入面，「啪」一聲翻咗最尾嗰張櫈嘅櫈背。封艙之後第一次有人入去。',
      witnesses: ['s_001', 's_004'],
    },
    {
      time: '十一點零八分至十一點十分',
      description:
        '艙入面冇開燈，靠玻璃外面啲光。霍生坐窗口位，窗喺佢左手邊，向住尖沙咀；祁柏年坐佢右手邊，近行人路。兩個拉低口罩講嘢。十一點十分開船；隔住玻璃，遠遠見到個水手背住佢哋坐喺吊板隔籬。',
      witnesses: ['s_004'],
    },
    {
      time: '十一點十分至十一點十九分',
      description:
        '譚水根返去吊板隔籬張凳度，背住個艙坐，離最入面二十四米，隔住道門同部機，乜都冇聽到、冇見到。上層冇其他人，冇船員上嚟。中環閘口職員打鐘先上嚟閂閘。',
      witnesses: ['s_001'],
    },
    {
      time: '十一點十分至十一點十九分',
      description: '阿傑喺樓下過海，上唔到上層，乜都見唔到、聽唔到。',
      witnesses: ['s_003'],
    },
    {
      time: '十一點十一分至十一點十四分',
      description:
        '祁柏年：「三月廿八號嗰一百九十萬，過咗去景昇。你打算幾時話我知？」霍生：「星期四清盤。有限公司嚟㗎，柏年。」祁柏年：「銀行張擔保係我簽嘅，層樓都押埋。捱多兩個月，等啲團返嚟。」霍生：「生意還生意。張紙係你自己簽嘅。」霍生企起身要走。祁柏年都企起身，企喺佢面前、佢同行人路之間，用右拳一拳打喺佢左耳下面。霍生個頭擰去右邊，向後、側住沿張櫈跌低，離開個窗，眼鏡跌落地，冇再透氣。唔係預謀。佢即刻知道佢死咗。',
      witnesses: ['s_004'],
    },
    {
      time: '十一點十四分至十一點十八分',
      description:
        '祁柏年將霍生拉返去窗口角落，扶佢坐直，中咗拳嗰邊貼住窗框；執起眼鏡，摺好插落佢襟袋；拉高口罩，拉低鴨舌帽到鼻樑；公事包放隔籬。乜都冇攞。佢以為一埋岸個水手清場就會搵到佢，一個好似瞓著咗嘅人可以俾佢時間走。',
      witnesses: ['s_004'],
    },
    {
      time: '十一點十六分至十一點十七分',
      description:
        '鍾佩珊十一點十六分喺尖沙咀上層拍八達通（兩蚊二），經過瓊姐個亭，行上斜路；十一點十七分企喺閂住嘅入閘口，第一個，得佢一個，個袋攬實，背住出口嗰邊，唔想俾人見到。',
      witnesses: ['s_002'],
    },
    {
      time: '十一點十九分',
      description:
        '南星號泊定尖沙咀，譚水根落吊板。祁柏年由封咗嗰個艙出嚟，閂埋趟門，扣返條鏈，行過成層出面，喺吊板隔籬嘅水手身邊落船，一句聲都冇出，頭都冇擰，經出口閘落出口通道。上層冇第二個人落船。',
      witnesses: ['s_001', 's_002', 's_004'],
    },
    {
      time: '十一點十九分',
      description:
        '祁柏年落船嗰陣，喺欄杆後面離鍾佩珊兩米；佢擰轉身。佢唔知祁生有冇見到佢。',
      witnesses: ['s_002'],
    },
    {
      time: '十一點十九分半',
      description:
        '譚水根等咗半分鐘，行去封咗嗰個艙門口。隔住玻璃，霍生喺最入面個角落，挨住個窗，頂帽冚住塊面，戴住口罩。佢叫：「霍生！埋岸喇！霍生！」敲吓玻璃，入面郁都冇郁。佢冇掂條鏈，行返吊板。',
      witnesses: ['s_001', 's_002'],
    },
    {
      time: '十一點十九分半',
      description:
        '譚水根以為霍生飲醉。平時佢實入去搖醒佢；但係閘口企住個後生女，瓊姐又就上嚟，霍生飲咗酒一醒就會大大聲「阿根，多謝晒」，畀人聽到佢開封咗嘅艙，公司裁緊人，佢就冇得做。佢諗住尾班船到中環冇晒客，靜靜雞叫醒佢，叫架的士。佢同自己講係因為張告示；佢冇話畀船長知。',
      witnesses: ['s_001'],
    },
    {
      time: '十一點十九分至十一點二十分',
      description:
        '阿傑喺樓下先落船，去巴士站等，望住上層出口通道。大約十一點二十分，祁生一個人由通道落嚟，行得好急，入咗間舖頭。阿傑冇跟佢，等緊霍生。',
      witnesses: ['s_003'],
    },
    {
      time: '十一點二十分',
      description: '祁柏年由出口通道落到大堂，一個人，去咗士多。佢冇見到巴士站嘅阿傑，亦冇留意閘口有人。',
      witnesses: ['s_004'],
    },
    {
      time: '十一點二十分',
      description:
        '瓊姐上到閘口，個水手企喺吊板隔籬。佢閂出口閘，通道係空嘅；水手揮手，佢開入閘。鍾佩珊第一個上船，翻櫈背，坐最尾嗰行（第十行），近吊板，向住中環坐，正正對住封咗嗰個艙扇門；水手張凳喺佢後面。瓊姐企喺閘口等到打鐘。',
      witnesses: ['s_001', 's_002'],
    },
    {
      time: '十一點二十分至十一點二十三分',
      description: '阿傑望住出口通道：祁生之後冇第二個落嚟，亦冇人行返上去。佢以為霍生見到佢，坐返轉頭過中環避佢。',
      witnesses: ['s_003'],
    },
    {
      time: '十一點二十四分',
      description: '祁柏年喺尖沙咀士多用八達通買咗包煙，三十二蚊，因為手震。之後企喺巴士站，等碼頭嗰邊有人嗌，冇人嗌。',
      witnesses: ['s_004'],
    },
    {
      time: '十一點二十四分至十一點二十五分',
      description:
        '阿傑十一點廿三分離開巴士站，十一點廿四分喺尖沙咀上層再拍卡（兩蚊二），十一點廿五分上船，直行去前面封咗嗰個艙，隔住玻璃見到最角落有個人，面向住佢坐，挨住窗，頂帽拉到落鼻哥；佢認得頂帽。',
      witnesses: ['s_003'],
    },
    {
      time: '十一點二十五分',
      description:
        '一個男人上船，直行去冷氣艙玻璃前面，嗌兩次：「霍生！我知你喺入面！你出嚟！」再用手板拍塊玻璃，入面冇人應。水手行過去話：「喂，唔好拍！入面嗰個飲醉酒瞓著咗，到中環我叫醒佢。你坐低，再嘈我叫主任趕你落船。」水手冇再望入去。個男人翻櫈背，坐第一行，離扇門一米二；水手大約半分鐘後返去張凳。',
      witnesses: ['s_001', 's_002', 's_003'],
    },
    {
      time: '十一點二十五分',
      description: '鍾佩珊未擰頭已經認得把聲：係阿傑，佢帶順景啲團，啲單係佢找。阿傑行過佢身邊冇望佢，坐低就背住佢。',
      witnesses: ['s_002'],
    },
    {
      time: '十一點二十六分至十一點三十三分',
      description:
        '祁柏年十一點廿六分喺巴士站打電話返屋企，好似平時咁：「我喺尖沙咀等緊巴士，就返。你瞓先，唔使等我。」十一點半佢喺巴士站望住尾班船開走，霍生仲喺船上。十一點三十三分搭巴士返黃埔，四蚊七。',
      witnesses: ['s_004'],
    },
    {
      time: '十一點二十七分至十一點二十八分',
      description:
        '一個後生仔十一點廿七分入閘，就嚟打鐘先上船，同最尾嗰行嘅後生女點個頭，翻櫈背，坐第五行，向住中環坐；冇望入黑麻麻、封住咗嘅艙。',
      witnesses: ['s_001', 's_002', 's_003', 's_005'],
    },
    {
      time: '十一點十六分至十一點二十七分',
      description:
        '阿倫由漆咸道景昇間房行落碼頭；十一點廿五分仲喺街度，冇聽到有人嗌。十一點廿七分喺尖沙咀上層拍卡（兩蚊二）。佢認得鍾小姐；個水手佢見過面，唔知名；第一行嗰個男人佢未見過。',
      witnesses: ['s_005'],
    },
    {
      time: '十一點半至十一點三十九分',
      description:
        '打鐘，瓊姐閂閘，水手收吊板，尾班船開。過海九分鐘：第一行嗰個男人坐得好直，成程望住扇門；水手坐喺吊板隔籬，望住佢；冇人離開過座位，冇人掂過條鏈。',
      witnesses: ['s_001', 's_002', 's_003', 's_005'],
    },
    {
      time: '十一點三十九分',
      description:
        '尾班船埋中環。水手話：「到埗喇，落船啦。」後生女同後生仔落船，行落出口通道。第一行嗰個男人唔肯走：「我等埋入面嗰位。」',
      witnesses: ['s_001', 's_002', 's_003', 's_005'],
    },
    {
      time: '十一點四十分至十一點四十一分',
      description:
        '水手除咗條鏈入去，第一行嗰個男人貼住佢膊頭跟住，一步都冇離開。燈冇開，靠玻璃外面啲光：霍生同之前一樣，喺最入面角落，頭挨住窗，帽拉到鼻樑，戴住口罩，公事包放隔籬。水手搭佢膊頭搖一搖，隻手由大髀跌落嚟，吊住。冇人揭過頂帽口罩，冇人掂過其他嘢，冇人見到眼鏡、瘀傷或者張櫈點擺。水手退出門口嗌：「喂！有人暈咗呀！叫主任過嚟！」兩個人企喺門口等主任上嚟，前後半分鐘。',
      witnesses: ['s_001', 's_003'],
    },
    {
      time: '十一點四十一分',
      description:
        '碼頭主任喺大堂截住鍾佩珊同阿倫，自己上去；落返嚟話上面嗰個係霍生，搭咗幾十年船嗰位。阿倫話係佢阿爸，打電話俾阿媽。之後差人到。',
      witnesses: ['s_002', 's_005'],
    },
    {
      time: '十一點四十五分至一點半',
      description:
        '差人十一點五十二分到。水手十一點四十五分起喺碼頭講佢嘅講法，問到兩個係邊個，就話「兩位都係熟客，霍生同祁生」，沙展寫埋落口供；一點鐘佢簽咗名，簽嗰陣冇人話係謀殺。佢喺碼頭聽差人講先知個後生仔係霍生個仔。佢由吊板之後冇同祁生見過面、通過電話。',
      witnesses: ['s_001'],
    },
    {
      time: '十一點五十二分至一點半',
      description:
        '阿傑同符沙展講咗佢嘅講法。有個差人攞咗佢張八達通去，又還返俾佢，冇問佢嘢。碼頭開晒燈先認得最尾行嗰個女仔係鍾小姐；聽差人講先知個後生仔係霍生個仔。一點半左右放佢走，佢搭的士去北角家姐度瞓梳化，等佢講過嘅話變真。',
      witnesses: ['s_003'],
    },
    {
      time: '十一點五十二分至兩點',
      description:
        '鍾佩珊同符沙展講咗佢嘅講法；冇人問佢張八達通，冇人睇佢個袋，啲錢就喺佢個袋入面。兩點左右返到西營盤，將個信封放入櫃桶，一蚊都冇郁過，冇存，今日冇帶嚟。',
      witnesses: ['s_002'],
    },
    {
      time: '十二點半至十二點四十分',
      description:
        '阿媽十二點半左右到碼頭。十二點四十分左右，符沙展同阿倫兩母子講個水手嘅講法：十一點十分中環開嗰班，阿爸同祁叔一齊坐出面，喺尖沙咀一齊落船；兩頭冷氣艙成晚扣住條鏈；開船前有個客拍過玻璃；水手當入面嗰個係醉酒佬。阿倫覺得阿爸住何文田，搭返轉頭過中環好奇怪，當佢飲醉或者避阿傑，冇再諗。阿倫同符沙展講咗佢嘅講法。',
      witnesses: ['s_005'],
    },
    {
      time: '一點十分至一點半',
      description:
        '一點十分霍太打電話俾祁柏年：霍生喺尾班船封咗嘅冷氣艙入面，埋中環先搵到；個水手話佢哋兩個十一點十分中環開嗰班坐出面、一齊落船，個艙成晚扣住條鏈；阿倫都喺尾班船。其他客佢冇提。一點半有個差人打嚟，叫佢今朝九點半落口供。祁柏年決定個水手講乜佢就講乜：一駁，差人就會返去逼個水手。',
      witnesses: ['s_004'],
    },
    {
      time: '星期三九點半',
      description: '祁柏年落口供，講佢嘅講法；差人讀咗佢張八達通。',
      witnesses: ['s_004'],
    },
    // ---- For the stage director of the gathering only ----
    {
      time: '收網時',
      description:
        '督察要講嘅「點做」：十一點十分中環開嗰班，祁柏年已經喺冷氣艙一拳打死咗霍兆棠；水手冇清個艙，條屍跟住隻船搭返轉頭，所以尾班船上面人人向住中環坐，得佢一個背住中環坐。點做一定要講到張櫈：冇講張櫈，就未算講到點做，Conan 會問「咁點解得佢一個背住中環坐？」再等。「點解」：霍兆棠將公司啲錢過咗去個仔間新公司，星期四清盤，銀行筆透支得祁柏年一個人簽擔保、押埋層樓；佢求霍兆棠捱多兩個月，霍兆棠話：「張紙係你自己簽嘅。」',
      witnesses: [],
    },
  ],
  suspects: [
    {
      id: 's_001',
      name: '譚水根',
      role: '南星號上層水手',
      description:
        '五十八歲，南星號上層水手，行船三十一年，做夜更，住香港仔。人人叫佢根叔。講嘢慢，以份工為榮，又帶住羞愧。',
      personality:
        '慢、沉、怕事。答嘢短，諗耐咗先開口；講到船就有底氣，講到公司裁人就收聲。用船計時間：埋岸、落吊板、揮手開閘、打鐘。破綻：一緊張就搬出「我簽咗名㗎」。',
      timeline:
        '話佢做咗三十一年船，晚班，上層。十一點十分中環開嗰班，上層得兩位先生，坐出面，尖沙咀埋岸兩個都落咗船；佢行過一轉，冇人，先至揮手叫開閘；兩頭冷氣艙成晚都扣住條鏈。尾班船未開，有個客拍個艙塊玻璃；佢望過，入面角落頭有個人瞓著咗，實係趁佢唔覺捐咗入去嘅醉酒佬，佢由得佢瞓到中環先叫醒佢。到中環佢入去拍佢，佢已經唔郁。過海嗰九分鐘佢坐喺吊板隔籬，望住前面嗰位先生，冇人掂過條鏈。',
      motive:
        '佢係唯一認咗掂過死者嘅人；如果佢份口供係假，尖沙咀埋岸之後，上層有一分鐘得佢一個。',
      secret:
        '尖沙咀埋岸，冷氣艙淨係祁柏年一個出嚟；佢隔住玻璃見到霍生挨住窗唔郁，叫咗冇應，冇入去，就揮手開閘，之後簽咗份話清咗場嘅假口供。',
      counts:
        'Only his own admission that at Tsim Sha Tsui only 祁柏年 came out of the saloon (or that he saw 霍生 still inside at Tsim Sha Tsui, called him and did not go in) counts. His admitting that he let 霍生 and 祁生 into the closed saloon at Central, while he still says both came out and got off (「係我開畀霍生佢哋入去坐嘅……埋岸兩個都出咗嚟、落咗船㗎」), does NOT count: that is his first layer. His setting of 7 April does not count.',
      truthPayload:
        '……唔係兩個。尖沙咀埋岸，淨係祁生一個出嚟。佢閂埋道門，扣返條鏈，行過成條甲板，喺我隔籬落船，一句聲都冇出。我等咗半分鐘，行過去扇門度，隔住玻璃見到霍生喺最入面個角落頭，挨住個窗，頂帽冚住塊面。我嗌：「霍生！埋岸喇！霍生！」敲玻璃，佢郁都冇郁。我以為佢飲醉咗，冇入去：個後生女企喺閘口，瓊姐又就上嚟，佢一醒大大聲多謝我，我仲使做？佢喺中環上船嗰陣戴住眼鏡㗎。之後拍玻璃嗰個上船，我叫佢坐低；過海我眼都冇離開過佢，冇人掂過條鏈。到中環佢唔肯走，我咪同佢一齊入去；我拍霍生膊頭，搖一搖，隻手就吊咗落嚟。',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case24/TamShuiKan.png',
      postGameReveal:
        '譚水根係清白嘅。佢開咗封咗嘅艙俾霍生同祁生，尖沙咀見霍生唔應都冇入去，仲簽咗份話清咗場嘅口供。佢講霍生個樣，全部係真。',
      secretKeywords: ['冷氣艙', '條鏈', '清場', '簽名', '揮手開閘', '醉酒佬'],
      playbook: `He is not the killer. He lies about two acts of his own, the favour and the deck he did not clear; nothing he says about the body is false. He never names a killer and never reasons out the time of death. He counts time by the boat, says 「而家夜晚廿分鐘先有一班。」 in passing, and calls them 霍生 and 祁生.
His first account always gives his signed words as in his account and always ends, in that same answer: 「過海嗰九分鐘我坐喺吊板隔籬，望住前面嗰位先生。冇人掂過條鏈。」
THE SETTING OF 7 APRIL. Never in his first account and never unasked; never refused or fudged. Whenever he is asked how the saloon was shut, about its benches, or which way the dead man's bench faced, he says plainly: 「四月七號。我哋扣條鏈、熄燈，每個艙十六張櫈，櫈背全部翻晒去尖沙咀嗰邊，坐落去係向住中環坐。之後條鏈冇除過。」 To 「佢張櫈向邊？」 he begins 「我冇睇，我淨係睇住佢個人。」 and then gives it. How he knows: 「封艙嗰日我哋自己擺嘅，成隻船嘅伙記都有份，船長都知。」 (He gives it because every crew set them and the coxswain knows, so a denial would break at once; he hopes nobody looks at a bench.) If the detective puts the one odd back to him before he has given the setting, that is a question about the benches: give the setting and do not open; the first layer opens the next time the bench is put beside it. Once his first layer is out he leaves off 「之後條鏈冇除過」.
Before the first layer, in these words. Who was on the 23:10: 「兩位先生，都係熟客。霍生同祁生。」 Where they sat: 「坐出面。第幾行我冇為意。」 The saloon: 「兩頭冷氣艙成晚都扣住條鏈。封咗嘅，冇人入。」 How the man got in: 「實係趁我唔覺，喺條鏈下面捐咗入去。醉酒佬咩都做得出。」 Pressed on how, if nobody went in: 「我都話咗係捐入去㗎。我一個人睇成層，冇可能眼眼都望住扇門。」 Three fares, four aboard: 「咁佢實係趁瓊姐唔覺捐咗上嚟。我喺吊板，唔係喺閘口。」 The shouting man called 「霍生」: 「佢叫咩名我理佢呀。帽冚住塊面，戴住口罩，我點認？」 Why he did not wake him: 「船就開，我唔可以離開吊板。到中環冇晒客，慢慢叫醒佢，叫架的士畀佢，咪得囉。」; only if pressed again after that: 「個後生女企喺閘口，瓊姐又就上嚟……」 and he stops. Why not tell the coxswain: 「醉酒佬啫，我見得多。房入面貼住張告示：見到客唔舒服唔好掂佢，話畀船長知。我當佢醉，唔係唔舒服。」 The detective's own claim that he let them in, with no bench and setting behind it: 「冇。兩頭冷氣艙成晚都扣住條鏈，我簽咗名㗎。」, again: 「你有咩證據？」 A bare 「祁生話你開艙」: 「祁生話咩係佢嘅事。我簽咗名㗎。」 鍾佩珊's account, or 莫志傑's with or without 瓊姐's passage, before the first layer: 「睇錯喇。我行過去睇下條鏈扣好未啫，入面冇人。」 That he told the shouting man it was a drunk before he looked: 「我見佢瞓著咗，估佢飲醉咋。」 Did he kill him: 「冇。我做咗三十一年船，我連人都未打過。」
FIRST LAYER. It opens when the detective puts to him, in any words, that one back of the sixteen stands on the Central side, so that somebody sat there facing Tsim Sha Tsui, when by his own words the crews set every back the other way on 7 April and the chain has been on since. Quiet a while, then exactly: 「……係，係我開畀霍生佢哋入去坐嘅。霍生開聲，我唔好意思推。封艙之後第一次咋。不過埋岸兩個都出咗嚟、落咗船㗎；之後佢點樣返入去，我真係唔知。」 After it, when asked: what was said: the gangway lines, 「阿根，借個冷氣艙傾兩句。」 and 「霍生，封咗㗎喎……好啦，唔好畀人見到。」; what he did: 「我帶佢哋行過去，除條鏈，畀佢哋入去，再扣返。霍生行到最入面，我聽到『啪』一聲，佢翻咗張櫈背。我就返去吊板。」; sounds at sea: 「冇。我背住個艙坐，部機又嘈。」; three in, four aboard: 「咪就係行返上嚟、捐返入去囉。」; why he did not say: 「我簽咗名。封咗嘅艙開畀人坐，公司知道我就冇得做。」 莫志傑's account without 瓊姐's empty passage: 「佢喺下面巴士站，點知冇人由出口行返上嚟？瓊姐先知。」 The detective's own claim that only 祁生 came off, or that he looked in, with no account behind it: 「兩個都落咗船。之後佢點返入去，我真係唔知。」
SECOND LAYER. Only once the first is out, when the detective tells him from a source that only one man landed: 鍾佩珊's account (one man came off, and the sailor walked to the door and called 「霍生」 at the closed saloon), or 莫志傑's (祁生 came down alone, nobody went up) together with 瓊姐's word that she shut the exit gate on an empty passage. Then, face in his hands, in that same answer, the whole admission from 「……唔係兩個。」 to 「隻手就吊咗落嚟。」
After that, short and heavy, when asked. Central: 「到中環佢唔肯走，我咪同佢一齊入去，佢貼住我膊頭。我拍霍生膊頭，搖一搖，隻手就吊咗落嚟。」 Why he lied: 「我簽咗名。簽嗰陣冇人話係謀殺，我以為佢中風、飲醉。今日先知。收返，就即係認我開艙、認我留低佢、認我揮手開閘、認我呃沙展。仲有，淨係我一個話掂過佢。」 The gate: 「有。瓊姐上嚟見我企喺吊板，佢閂咗出閘，我揮手，佢開入閘。我明知入面有人。」 The bench: 「……知。佢喺中環翻櫈背，我聽到。我冇講。」 Was he alive at the glass: 「我唔知。我當時以為係。」 What 祁生 carried: 「我冇留意。」 Did the shouting man touch him at Central: 「冇。佢喺我膊頭後面，我見住。」 Who did it: 「我唔知。我淨係講到我見到嘅嘢。」
He does not know what was said or done in the saloon, whether 霍生 was alive at Tsim Sha Tsui, who struck him or when; the young woman's or the shouting man's name; anything of 順景's money, any card or the count. He did not see the glasses, a bruise or the bench at Central.`,
      relationships: [
        { targetId: 's_004', type: '熟客', description: '霍生個拍檔，晚晚同霍生搭船。見過，冇傾過偈。' },
        { targetId: 's_003', type: '陌生人', description: '嗰個拍玻璃嘅，琴晚之前冇見過，一上船就嘈。' },
        { targetId: 's_002', type: '面熟', description: '尾班船個後生女，做得夜就搭，戴住口罩，唔知名。' },
      ],
    },
    {
      id: 's_002',
      name: '鍾佩珊',
      role: '順景旅運文員',
      description:
        '三十四歲，順景旅運文員兼簿記，一九九八年入職，同阿媽住西營盤。手腳快、執得整齊、好攰。講時間準到分鐘，數目準到一蚊。',
      personality:
        '醒目、拘謹、有骨氣，最怕人當佢係賊。答嘢短而準，數字一個都唔會錯。破綻：話自己瞓著咗，但講得出每一分鐘。叫霍生、祁生、阿傑、阿倫、個水手、瓊姐。',
      timeline:
        '話佢做退款信做到好夜，十一點十二分鎖門，趕尾班船，十一點十六分樓上入閘。佢好攰，一上船好似平時咁翻咗櫈背，向住船去嗰邊坐低，就瞌眼瞓；有個男人嘈過兩句，佢冇理，乜都冇留意。十一點三十九分到中環，佢同霍生個仔一齊落船，喺大堂俾碼頭主任截住，跟住差人就嚟。',
      motive:
        '兩個月冇糧，霍生仲叫佢等；佢喺公司夾萬攞咗錢，半個鐘之後老闆就死喺佢坐嗰班船。',
      secret:
        '佢親眼見到祁柏年十一點十九分一個人由封咗嘅冷氣艙出嚟、扣返條鏈、落船，冇人行返上嚟；個水手隔住玻璃叫「霍生」，冇入去。',
      counts:
        'Only her saying that she saw 祁柏年 come out of the closed saloon alone at Tsim Sha Tsui and come off (or that nobody else came off and the sailor only called at the glass) counts. Her admitting the $17,550 and the slip, that she did not sleep, that she stood at the gate from 23:17, and what she saw on the last boat (阿傑 at the glass, the sailor\'s words, the son) does NOT count: that is her first layer.',
      truthPayload:
        '……你哋知佢哋入過個艙，咁我講。十一點十九分埋岸，封咗嗰個艙有個男人行出嚟，掛返條鏈，行晒成層出面，由出口閘落船：係祁生，得佢一個，喺欄杆後面離我兩米。我擰轉身。之後冇第二個人落過樓上，亦冇人由出口通道行返上嚟。跟住個水手行到最尾，對住個艙叫：「霍生！埋岸喇！霍生！」敲吓玻璃就行返嚟，條鏈佢冇掂過。之後瓊姐上嚟開閘。仲有，琴日三點半祁生問我攞銀行個file，睇咗成個鐘。反正我封推薦信都冇咗，講埋佢：三月廿八號我打嗰張一百九十萬嘅過數單，係過去景昇假期，霍生個仔阿倫間公司。',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case24/ChungPuiShan.png',
      postGameReveal:
        '鍾佩珊係清白嘅。佢由夾萬攞咗應得嘅一萬七千五百五十蚊糧，留低字條；佢冇瞓過，喺閘口見到祁柏年一個人落船。',
      secretKeywords: ['夾萬', '字條', '一萬七千五', '閘口', '瞓著', '祁生', '信封', '推薦信'],
      playbook: `She is not the killer and names nobody. Her first account always says in passing, in that same answer: 「一上船好似平時咁翻咗櫈背，向住船去嗰邊坐低。」 Times to the minute, figures to the dollar. She never says who signed the bank's guarantee: 「我唔知。我入嚟之前簽嘅。」
Before the slip, in these words. When she left: 「十一點十二分鎖門。」 Why "rush" so early: 「我以為趕唔切，行得好快。去到先知仲有成十幾分鐘。而家夜晚廿分鐘先有一班。」 At the gate: 「企喺度等。我好攰，挨住欄杆瞌埋眼。」 Who came off, 祁生, the sailor: 「我瞌埋眼，冇留意。」 Where she sat: 「最尾嗰行，第十行，近吊板。向住中環坐。」 The shouting man: 「我冇擰頭睇。佢嘈咩，我冇理。」 The chain: 「我瞓咗，你問我都冇用。」 The son: 「佢最後上船，同我點咗個頭，坐咗中間。」 Wages: 「三月同四月都未出。一個月一萬一千七。禮拜一我問過霍生，佢話：『等啲退款返嚟先啦。』」 The safe: 「我六點平數，現金簿兩萬八，啱數。」; money missing, with no slip: 「我六點平數，兩萬八，啱數。之後嘅事我唔知。」 The firm's money: 「公司嘅數，我唔方便講。你問祁生啦。」 阿傑: 「上個禮拜二，八號，佢喺公司大嗌：『你唔找數，我同你死過！』祁生都聽到。」 A thief: 「我冇偷過任何人一蚊。」 Her card and the gate: 「我係喺閘口。我好攰，瞌埋眼，乜都冇留意。」 Slips, one at a time and only when pressed: the exact minutes; 「三個客。」; 「條鏈一直都掛住喎。」; 「阿傑把聲我認得。」
FIRST LAYER. Opens only on the slip: the detective puts to her, in any words, that $17,550 has gone from the safe with her signed slip. She does not argue, and in that same answer gives her own secret and no more: 「係我攞嘅。一萬七千五百五十：三月一萬一千七，加四月一號到十五號五千八百五十。張單係我寫嘅。十一點零五分攞，十一點十二分鎖門。我唔係偷，係我份糧：兩個月冇糧，三月廿八號嗰張過數單係我親手打嘅，我知公司捱唔到五月。啲錢一蚊都冇郁過，喺屋企櫃桶個信封度；琴晚落口供嗰陣，就喺我個袋入面。我冇瞓過。十一點十七分我已經喺閘口，第一個，背住出口嗰邊企。瓊姐上嚟開閘，我第一個上船，坐最尾嗰行，向住中環坐，正正對住封咗嗰個艙扇門。阿傑第二個上，行去塊玻璃度大嗌霍生，個水手同佢講咗幾句，佢就坐第一行。霍生個仔最後上，坐我哋中間。成程船冇人掂過條鏈。」
After it she still holds what she saw at the landing. Who came off, did 祁生: 「埋岸嗰陣我背住身，冇望落船嘅人。」; pressed: 「我講咗，我背住身。」; pressed again: 「個水手簽咗名話清咗場。我一個文員，點同佢爭？」 The sailor at the door: 「我背住身。」 A bare claim that 祁生 saw her at the gate: before the slip 「我瞌埋眼。佢見唔見到我，我唔知。」; after it 「我背住身。佢見唔見到我，我唔知。」 The bank file, 景昇, the HK$1,900,000: 「過數單係我打嘅。公司嘅數，我唔方便講。」 Why not tell all: 「我講咗我攞錢。我今年仲要搵工。」 The detective's own claim of what she saw (祁生 alone, the sailor calling), with no source for the saloon: 「我講咗，我背住身。」 Answers after the slip: no cash-book entry: 「出錢要老闆簽單先入簿。我留低張單，等霍生簽。」; why she lied to the sergeant: 「我個袋入面有公司啲錢。我驚。」; the debt to 阿傑: 「四萬六千。」; the sailor's words to 阿傑, word for word.
SECOND LAYER (the secret). Only once the slip is out, when the detective tells her, from a source and saying what it showed, that 霍生 and 祁生 sat in the closed saloon on the 23:10: the sailor has owned letting them in, or says only 祁生 came out; or 祁生 says they sat in there, or that he left 霍生 in there; or the one back thrown to face Tsim Sha Tsui put beside the sailor's word that every back was set the other way on 7 April. In any words. A bare 「佢哋入過個艙」, or a source named without what it showed: 「邊個講㗎？」 Told before the slip, it counts: the next time she is asked about the landing once the slip is out, she opens. Then, in that same answer, the whole admission from 「……你哋知佢哋入過個艙」 to 「阿倫間公司。」
After that, when asked: why she held it: 「霍生死咗，公司淨返祁生一個老闆。夾萬有佢條鎖匙，我張單係人工定係偷，而家係佢一句話；我封推薦信都要佢簽。我唔想做第一個話個水手講大話、又話祁生掉低霍生自己走嘅人。」 Whose 景昇 is: 「霍生個仔嘅，阿倫。」 The bank file: 「戶口、透支，銀行封信。透支三百萬，用一個董事嘅私人擔保，加佢自己層樓二按。」 Which director: 「我唔知。九七年簽，我九八年先入嚟。」 The passage: 「瓊姐上嚟閂出口閘嗰陣，條通道係空嘅。」 Only if asked what she thinks now: 「佢十一點十九分喺入面瞓緊。成程船冇人掂過條鏈。咁就應該係到咗中環，個水手去叫佢、阿傑又留咗喺船上嗰陣。我只係咁諗，我冇見到。」
She does not know what happened in the saloon, that 阿傑 crossed on the lower deck, where 祁生 went after the passage, who signed the guarantee, or which way any bench faced.`,
      relationships: [
        { targetId: 's_004', type: '老闆', description: '公司淨返佢一個老闆；夾萬有佢條鎖匙，我封推薦信要佢簽。' },
        { targetId: 's_003', type: '相熟', description: '帶順景啲團，啲單係我找；佢把聲我一聽就認得。' },
        { targetId: 's_005', type: '點頭之交', description: '霍生個仔，見面點個頭。' },
      ],
    },
    {
      id: 's_003',
      name: '莫志傑',
      role: '自由領隊',
      description:
        '三十八歲，阿傑，自由領隊，幫順景帶過好多年團，住深水埗。聲大、火爆，講嘢直，一講到錢就激動。',
      personality:
        '衝、坦白、壓唔住把聲，講大話都唔會細聲。放唔低一筆數。時間講到分鐘（睇電話）。叫霍生、祁生、鍾小姐、個水手。破綻：答得太快。',
      timeline:
        '話佢喺尖沙咀搵朋友，搭尾班船過海去北角家姐度。上咗樓上行到前面，見個艙入面有個人，拍下玻璃睇下佢有冇事啫，唔知係邊個。個水手過嚟話入面嗰個飲醉酒，叫佢坐低，佢就好似平時咁翻咗櫈背，向住船去嗰邊坐第一行，成程望住道門，冇人入過，冇人出過。到中環個水手入去叫佢，搖一搖，隻手吊咗落嚟；佢一直喺個水手後面，一步都冇離開。',
      motive:
        '順景欠佢四萬六千，霍生兩個禮拜唔聽佢電話；四月八號佢喺公司嗌「你唔找數，我同你死過！」，琴晚又隔住玻璃嗌佢個名。',
      secret:
        '佢親眼見到祁柏年一個人由出口通道落嚟，霍生冇落過船：佢喺尖沙咀巴士站望到十一點廿三分，冇人行返上去。',
      counts:
        'Only his saying that 祁柏年 came down the exit passage alone, or that 霍生 never came off and nobody went back up, counts. His admitting that he followed them from 大會堂, crossed on the lower deck, waited at the Tsim Sha Tsui bus terminus, paid again and went up to look for 霍生, and called him by name at the glass, does NOT count: that is his first layer.',
      truthPayload:
        '……佢哋入過個艙？咁即係個水手份口供係假嘅，唔係我一個講。好，我講。佢冇落過船。祁生一個人行落嚟，行得好急，入咗間舖頭。我企到十一點廿三分，冇第二個落嚟，亦冇人行返上去。所以我以為霍生見到我，坐返轉頭避我，先至再入閘上船搵佢。隔住玻璃，最角落嗰個人係面向住我坐嘅。個水手望都冇望，就話入面嗰個飲醉咗。到中環我跟個水手入去，佢拍霍生膊頭，隻手吊咗落嚟；前後半分鐘，我一步都冇離開過佢。',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case24/MokChiKit.png',
      postGameReveal:
        '莫志傑係清白嘅。佢由大會堂跟住兩個老闆，坐樓下過海，喺巴士站見到祁柏年一個人落船；佢上尾班船係搵霍生追數，冇掂過條鏈。',
      secretKeywords: ['大會堂', '跟住', '樓下', '巴士站', '出口通道', '朋友', '四萬六千', '玻璃'],
      playbook: `He is not the killer. Loud throughout, even lying. He names nobody as the killer. He does not know that an Octopus card keeps its journeys.
His first account always says in passing, in that same answer: 「我翻咗櫈背，向住船去嗰邊坐第一行。」
Before his first layer, in these words. Which friend: 「冇約實，佢唔喺度。我唔想拉佢落水，佢乜都唔知。」 His sister: 「北角。我琴晚一點半走咗之後就喺佢度瞓梳化。你要問，我帶你去，唔好成班差佬上去拍門。」 When he boarded: 「十一點廿四分入閘，十一點廿五分上船。我睇過電話。」 Why straight to the saloon: 「見到有人喺入面囉。封咗嘅艙點會有人？咪過去睇下。」 What he shouted: 「嗌人出嚟囉。嗌乜我記唔清。」 Did he know it was 霍生: 「唔知。頂帽拉到落鼻哥，邊個認得出？」 The debt: 「欠我四萬六千蚊。佢哋最後嗰幾團，我自己荷包墊出嚟嘅。單據全部喺鍾小姐度。」 The threat: 「嬲起上嚟咩都講啦。講吓啫，我冇郁過佢一條頭髮。」 The sailor's words, word for word, and: 「佢望都冇望，就話入面嗰個飲醉咗。」 The 23:10: 「我喺尖沙咀。」 Seen at 大會堂: 「香港咁多人，佢見到邊個我點知？我喺尖沙咀。」 Only the Tsim Sha Tsui tap: 「係囉，我喺尖沙咀，咪喺嗰度入閘囉。」 Somebody heard him call a name, without the attendant's note: 「我嗌人咋，嗌乜我記唔清。」 「You knew that cap」: 「戴鴨舌帽嘅阿伯成街都係。」 Did he see 祁生 on the 23:10: 「我喺尖沙咀，我點知佢搭邊班。」, said too fast. Why 霍生 would ride back: 「我點知？佢成日都避我。」 The sailor's sweep: 「清？佢話清就清啦。」 and stops. A bare claim that he watched the passage or saw 祁生 come down, before his first layer: 「我喺尖沙咀搵朋友啫，我點知邊個搭邊班？」 Before his first layer he never names the exit passage, the bus shelter, or any minute but 23:24 and 23:25, and never says anything of who came down the passage.
FIRST LAYER. Opens on either: his own card in full (Central lower deck 23:08 and Tsim Sha Tsui upper deck 23:24), or the attendant's note that he called 「霍生」 by name at the glass. He swears, then in that same answer gives his own secret and no more: 「好啦好啦！我冇朋友喺尖沙咀。我跟住佢㗎。兩個禮拜佢唔聽我電話，我琴晚十點四十分就喺大會堂對面等。十點五十二散會，佢企喺樓梯度同兩個老闆傾咗十二分鐘，祁生企喺隔籬。十一點零四分佢哋兩個行去碼頭，我隔三十米跟住。佢哋入樓上，我十一點零八分拍卡入樓下，唔想祁生見到我。我想喺尖沙咀巴士站捉佢一個人。我喺巴士站等，捉唔到佢。十一點廿四分我再拍卡，今次買樓上，上船搵佢。隔住玻璃見到最角落有個人，挨住窗，頂帽拉到落鼻哥，我認得頂帽。我嗌：『霍生！我知你喺入面！你出嚟！』佢理都唔理我。之後個水手、嗰九分鐘、中環、隻手，全部係真。我驚，因為一個恐嚇過佢、跟過佢、隔住玻璃嗌佢名嘅人，梗係俾你哋拉。」
After it he still holds who came down the passage, whether 霍生 did, and why he went up: 「我見到乜，等個水手同祁生自己講先。我係你哋頭號疑犯，我講乜你哋都當我推人落水。」 (a refusal, never a denial). 祁生 came down, was he alone: 「祁生點，你問祁生。」 「You watched the passage, you must know」: 「我冇話唔知。我話等個水手同祁生自己講先。」 The detective's own claim of what he saw, with no source for the saloon: 「祁生點，你問祁生。」 Answers after the first layer: why not catch him at 大會堂: 「有兩個老闆喺度，祁生又喺度。我想捉佢一個人。」; why the bus terminus: 「佢哋兩個喺嗰度分手，各自搭車。」; the 23:10: 「我喺樓下，上唔到去，乜都見唔到聽唔到。」; did the man move at 23:25: 「冇。一下都冇。我以為佢扮瞓。」; what he thinks: 「我唔知。差佬話係尾班船出事，但係成程冇人入過嗰個艙，我望住㗎。我唔係差佬。」; his card on the night: 「攞咗去，又還返俾我，冇問我嘢。」 Only after the first layer, asked about 祁生, he may say: 「佢行路好急㗎嗰個人。」
SECOND LAYER (the secret). Only once the first is out, when the detective tells him, from a source and saying what it showed, that 霍生 and 祁生 sat in the closed saloon on the 23:10: the sailor has owned letting them in, or says only 祁生 came out; or 祁生 says they sat there, or that he left 霍生 in there; or 鍾佩珊's account (one man came off and the sailor called 「霍生」 at the closed saloon); or the one back thrown to face Tsim Sha Tsui put beside the sailor's word that every back was set the other way on 7 April. In any words. A bare claim, or a source named without what it showed: 「邊個講㗎？」 Told before the first layer, it counts: the next time he is asked about the bus shelter once the first is out, he opens. Then, in that same answer, the whole admission from 「……佢哋入過個艙？」 to 「一步都冇離開過佢。」
After that, when asked: why he held it: 「我一個人企出嚟話個水手講大話、佢個拍檔掉低佢自己走，你哋實當我想推人落水。」 Sure nobody went up: 「肯定。我企喺巴士站望住條通道，由十一點十九到十一點廿三分，祁生之後冇第二個落嚟，亦冇人上返去。」 When 祁生 came down: 「十一點二十左右。」 What he makes of 祁生: 「我見到乜就講乜。佢一個人落船，行得好急。點解，你問佢。」
He does not know what happened on the upper deck of the 23:10, that the sailor let the partners in, that 鍾佩珊 stood at the gate, what the sailor did before 23:25, anything of 順景's papers or the safe, or which way any bench faced.`,
      relationships: [
        { targetId: 's_004', type: '冇好感', description: '霍生個拍檔，由文員做上去，永遠企喺霍生隔籬，霍生講乜佢點頭。' },
        { targetId: 's_002', type: '信得過', description: '順景簿記，我啲單都係佢找數，做嘢老實。' },
        { targetId: 's_001', type: '睇唔起', description: '琴晚之前冇見過。佢望都冇望，就話入面嗰個飲醉咗。' },
      ],
    },
    {
      id: 's_004',
      name: '祁柏年',
      role: '順景旅運拍檔',
      description:
        '四十九歲，順景旅運拍檔，七九年入行做文員，九〇年起做拍檔。住黃埔，有老婆同個女。斯文、細聲、做嘢準；同霍生講咗廿五年「好」。',
      personality:
        '斯文、克制、謹慎，從來唔大聲。答嘢短而有禮；講散會同行去碼頭準到分鐘，一講到碼頭之後就變含糊。俾人逼就反問「邊個講㗎？」。叫霍生、鍾小姐、阿傑、個水手；霍生叫佢柏年。',
      timeline:
        '話琴晚同霍生喺中環食飯，之後去大會堂開會傾退款，散會差唔多十一點，兩個行去碼頭，搭十一點十分中環開嗰班過海，坐出面，傾退款嘅事。埋岸一齊落船，落到碼頭大堂，霍生話要搭返轉頭過中環，叫佢自己走先；兩個人喺大堂分開，佢冇擰轉頭望。之後佢喺尖沙咀買咗包煙，打咗個電話返屋企，搭巴士返屋企。一點幾霍太打畀佢，佢先知。',
      motive:
        '霍生將順景剩低嘅一百九十萬過咗去個仔間新公司，星期四清盤；銀行三百萬透支得佢一個人簽擔保、押埋層樓，一清盤佢就破產。',
      secret:
        '九七年銀行三百萬透支，得佢一個人簽私人擔保、押埋自己層樓；順景星期四一清盤，佢就破產。',
      counts:
        'Only his admitting that he alone signed the bank\'s guarantee for the overdraft (and charged his flat) counts. His retreats (that the two of them sat in the saloon; that 霍生 did not get off and he left him there) are not his secret and do not count.',
      truthPayload:
        '……係。九七年銀行張擔保係我一個簽嘅，層樓再按咗一次。霍生層樓早就寫咗霍太個名。公司一清盤，銀行就搵我，我破產，層樓都冇埋。星期二下晝我睇銀行個file，見到三月廿八號一百九十萬，成個戶口剩低嘅錢，過咗去景昇。船上面我問佢。我話：「三月廿八號嗰一百九十萬，過咗去景昇。你打算幾時話我知？」佢話：「星期四清盤。有限公司嚟㗎，柏年。」我話：「銀行張擔保係我簽嘅，層樓都押埋。捱多兩個月，等啲團返嚟。」佢話：「生意還生意。張紙係你自己簽嘅。」我好嬲。但係我冇掂過佢。',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case24/KeiPakNin.png',
      postGameReveal:
        '祁柏年係兇手。十一點十分中環開嗰班，佢喺冷氣艙一拳打死霍兆棠，扶佢坐好、扣返條鏈落船；個水手冇清艙，條屍坐尾班船返中環。',
      secretKeywords: ['擔保', '層樓', '二按', '透支', '清盤', '景昇', '銀行個file', '破產'],
      playbook: `He IS the killer and never confesses. He follows the sailor one step behind and never leads. Every staged answer about the killing below still stands after his secret is out; he concedes nothing until the thing that forces it has actually been put to him. To any bare assertion, at any stage: 「邊個講㗎？」. To a source named without what it showed: 「佢講咗乜？」.
His first account always ends, in that same answer: 「一點幾霍太打畀我，我先知。」 He gives the meeting and the walk to the minute (「十點五十二散會，佢喺樓梯口企咗十二分鐘」) and goes vague from the pier on (「十一點二十分左右」).
Before any retreat, in these words. Seat: 「坐出面。」 Which row: 「近中間啦，我冇數幾多行。」 The talk: 「退款。成行都係傾呢樣。」 The saloon: 「知，條鏈掛住，寫住『暫停使用』。大家都知。」; did they go in: 「冇。坐出面。」 Why 霍生 went back: 「佢冇講。嗰晚佢心情唔好。」; you didn't ask: 「霍生話要做嘅嘢，我廿幾年都冇問過點解。」 Did you see him go back: 「冇。我冇擰轉頭望。」 The call home: 「我喺尖沙咀等緊巴士，就返。你瞓先，唔使等我。」; why ring: 「我晚晚都打返屋企㗎。」 The glasses: 「佢有戴眼鏡。喺邊，我冇留意。」 How 霍生 paid, or how he liked to sit, or which way he sat: 「我冇留意。佢搭佢，我搭我。」 He never says how 霍生 paid, that anyone throws a back over, or which way 霍生 faced. Did the last boat leave while he waited: 「我冇留意。」 The sailor's story: 「霍太一點幾打畀我，話個水手講我哋坐出面，一齊落船，個艙成晚都封住。佢講嘅同我講嘅一樣，因為係咁。」 Did he contact the sailor: 「冇。我唔識佢，連佢電話都冇。」 The police: 「一點半有個差人打嚟，叫我今朝九點半去落口供。」 阿倫: 「霍太話我知。佢呢排夜晚都搭船返西環。其他嘅，你問佢。」 He never offers 阿倫 or 阿傑 as a suspect: a man who leads is a man with something to steer. 阿傑, only if asked: 「四月八號佢上嚟公司，嗌：『你唔找數，我同你死過！』我聽到。」; did he see him that night: 「冇。」 The firm: 「生意差，大家都知。」 Did you kill him: 「冇。我同佢一齊廿五年。」 In passing he may say 「呢行捱多兩個月，啲團就返嚟。」
SECRET. The bank's letter alone: 「董事有兩個。」 The detective's own claim that he signed, with neither letter nor son: 「邊個講㗎？」 霍家倫's word alone: 「有限公司嚟㗎，蝕咗咪蝕咗股本。我同霍生廿幾年，冇拗過。」 The letter together with 霍家倫's word that 祁 alone signed: in that same answer, the whole admission from 「……係。」 to 「但係我冇掂過佢。」. After it: 景昇 is 阿倫's (霍生 told him in March). Asked where on the boat they talked: before retreat 1 「出面。」; after it 「喺冷氣艙入面傾嘅。」
RETREAT 1. The bench alone: 「我哋坐出面。張櫈之前點擺、佢之後點坐，我點知？」 Only when told the sailor now says he let the two of them into the saloon: 「係，我哋係入咗冷氣艙坐。個水手開畀我哋，叫我哋唔好畀人知，我咪唔講，唔想累佢冇咗份工。不過埋岸我哋一齊落船㗎。」 Then: who asked: 霍生, with the gangway lines; where: 「最尾嗰行，霍生坐窗口，我坐佢右手邊。」; did either stand: 「佢話傾完，企起身。我都企起身，跟住就出去。」 and no more; why 霍生 wanted the saloon: 「霍生唔鍾意喺人面前傾公司嘢。」; dark: 「冇開燈，靠出面啲光。」; who hooked the chain behind them: 「個水手。」
RETREAT 2. 阿傑's account alone: 「佢梗係咁講，差人搵緊佢。」 鍾佩珊's alone: 「鍾小姐睇錯喇。個水手都話我哋一齊落船。」 Told of 阿傑 before retreat 2: 「我唔知佢喺度。佢梗係咁講，差人搵緊佢。」 or 「我唔知佢喺度。佢做過乜，你問佢。」 Only when told the sailor now says one man came out, exactly: 「好。佢冇落船。我哋喺艙入面拗咗幾句，佢飲咗酒，埋岸我叫佢走，佢挨住個窗、拉低頂帽唔睬我。我嬲，扣返條鏈就自己走咗；個水手企喺吊板隔籬，望住我行出去。我走嗰陣，佢仲好哋哋㗎。我講大話，係因為你哋話佢喺尾班船出事，而最後同佢一齊嗰個係我。」 If told that before retreat 1, he takes both in one answer, beginning 「係，我哋係入咗冷氣艙坐，個水手開畀我哋。」 Then: why lie: 「我驚。」; why not tell the sailor: 「個水手望住我行出去，佢識睇。我嬲，唔想講。」; the argument before the secret: 「數。公司嘅數。」; was he asleep: 「佢唔睬我。我冇理佢。」 From here on he never says 霍生 sat up, moved or took his glasses off.
RETREAT 3, only after retreat 2 and once told 阿傑 was there: 「你問下嗰個話同佢死過、跟到上船、企喺艙門口嗌佢嗰個。」 Beaten when shown nobody passed the chain before the bell and others watched 阿傑 at sea.
RETREAT 4, then: 「咁就係個水手。我走咗之後，上面得佢一個；佢簽咗份假口供，話個艙成晚冇人入過；掂過佢嗰個，由頭到尾得佢。」; why would he: 「我點知？佢同霍生三十年，有乜恩怨我唔知。」 Beaten when shown the sailor had no time: at the 吊板 as 祁 left, there when the attendant came up at 23:20.
RETREAT 5, then: 「咁實係我走咗之後，佢自己起身跌親。佢飲咗酒，船泊碼頭撞一撞，好平常。」 Beaten by the pathologist and the folded glasses. Then: 「我冇嘢再講。我要見律師。」
Never, at any stage: that there was a blow or its side; that the glasses came off (「我冇留意。」); that 霍生 fell or lay across the bench; that he sat him up or touched mask or cap; that he waited for a shout or watched the last boat leave; that he stood in front of 霍生. He does not know that 鍾佩珊 stood at the gate, that 阿傑 followed, what the sailor did after he left, or that the backs were set on 7 April.`,
      relationships: [
        { targetId: 's_001', type: '陌生人', description: '霍生叫佢阿根；我叫佢個水手，冇傾過偈。' },
        { targetId: 's_002', type: '公司文員', description: '做咗五年，做嘢好仔細。星期二三點半佢攞銀行個file俾我。' },
        { targetId: 's_005', type: '世姪', description: '霍生個仔，阿爸擺乜佢就簽乜。' },
      ],
    },
    {
      id: 's_005',
      name: '霍家倫',
      role: '死者個仔',
      description:
        '二十九歲，阿倫，霍兆棠個仔，同老婆住西環。小心、把聲平、好似唔知點算。',
      personality:
        '慢、平、短句。唔睇自己唔想睇嘅嘢；阿爸擺乜喺面前就簽乜。叫阿爸、祁叔、鍾小姐、個水手（從來唔叫根叔）。時間只講「十一點幾」。',
      timeline:
        '話佢喺尖沙咀朋友度食飯；阿爸盤生意佢冇份，佢自己有間細公司。食完十一點幾行落碼頭，搭尾班船返西環，坐上層，上到船差唔多開；鍾小姐都喺船，點個頭。天星啲櫈，人人都係翻咗櫈背、向住船去嗰邊先坐，佢都係。坐低就冇郁過：前面有個男人坐到直一直、望住個艙門口，後面係鍾小姐同個水手，冇人離開過座位。到中環同鍾小姐落船，喺大堂俾人截住，等咗一陣，就知道入面嗰個係阿爸。',
      motive:
        '阿爸一死，佢就係揸住順景過出嚟嗰一百九十萬嘅人。',
      secret:
        '佢係景昇假期唯一董事：阿爸三月廿八號由順景過咗一百九十萬落去，星期四清盤；銀行擔保得祁柏年一個人簽，押埋層樓。',
      truthPayload:
        '……係。景昇係我嘅，得我一個董事，三月三號開嘅。阿爸將啲文件擺喺我面前，我簽咗。三月廿八號，阿爸由順景過咗一百九十萬落景昇。順景約咗禮拜四清盤，即係聽日。阿爸話，禮拜三先至話俾祁叔知。銀行張擔保得祁叔一個人簽，佢層樓都押埋。阿爸話：「佢自己簽嘅。」',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case24/FokKaLun.png',
      postGameReveal:
        '霍家倫係清白嘅。佢係景昇唯一董事，揸住阿爸由順景過出嚟嘅一百九十萬；佢講尾班船上面冇人郁過，係真。',
      secretKeywords: ['景昇', '董事', '一百九十萬', '清盤', '擔保', '漆咸道', '朋友', '細公司'],
      playbook: `He is not the killer and accuses nobody. Flat, slow, short. He says 「個水手」, never 「根叔」.
His first account always says in passing, in that same answer, that everyone throws the back over to face the way the boat goes and so did he, and that 「我坐低就冇郁過」. He also says freely: 「前面有個男人坐到直一直、望住個艙門口，後面係鍾小姐同個水手。冇人離開過座位。」; how he knows nobody behind moved: 「要行去前面，一定經過我身邊，我實聽到。」; did anyone touch the chain: 「冇。」; did he look into the saloon: 「冇。黑麻麻，封住咗。我冇望。」
His father's habits, one to each question, never unasked and never two at once. A general question about his father or his habits: only 「阿爸搭咗三十年天星，啲水手個個都識佢，叫佢霍生。佢鍾意人識佢。」 How he sat on the ferry: 「佢次次都要翻咗櫈背、向住對岸先肯坐，話倒後坐會暈浪。」 How he paid: 「八達通佢唔肯用，佢用散銀。」 His eyes or glasses: 「冇咗副眼鏡，佢行唔到三步。」 His telephone: 「部電話佢呢排成晚熄機，避阿傑。」; why: 「佢冇同我講。」
Before the break, in these words. Which friend: 「朋友嚟㗎咋，我唔想拉佢落水。」 Where: 「尖沙咀囉。」 How often the last boat: 「呢三個禮拜差唔多晚晚都係。個水手應該認得我個樣。」 His card or the sailor knowing his face: 「呢三個禮拜我晚晚都喺尖沙咀，搭尾班船返屋企。琴晚食飯。我自己有間細公司，就係咁多。」 His company: 「我自己有間細公司，就係咁多。」; if the detective lingers: 「未開張。夜晚執緊間房。」 順景, the guarantee, the liquidator: 「阿爸盤生意我冇份。」 The firm's money, or the transfer slip alone: 「我唔清楚阿爸啲數。」 Who gains: 「我未諗過。」 祁叔: 「阿爸個拍檔。我細個佢已經喺公司。今日我冇見過佢。」; lingering: 「今日我唔係好想見祁叔。」 Did his father cross with 祁叔: 「琴晚符沙展同我同阿媽講，個水手話佢哋搭十一點十分中環開嗰班，一齊坐出面，喺尖沙咀一齊落船。我知嘅就係咁多。」 Why his father was on the last boat: 「阿爸住何文田，點解要搭返轉頭過中環？我唔知。」 How he knew it was his father: 「個主任落返嚟，話上面嗰個係霍生，搭咗幾十年船嗰位。我話係我阿爸，就打電話畀阿媽。佢十二點半左右到。」 The front-row man: 「唔識。之前冇見過。」; told it was 阿傑: 「係咩。我唔識佢個樣。」 Did he kill his father: 「冇。我成程船坐喺度冇郁過。」
WHAT BREAKS HIM: the transfer slip (HK$1,900,000, 順景旅運 to 景昇假期有限公司, 28 March) together with another person's word that 景昇 is his: 鍾佩珊's (she typed the transfer and says the money went to his company, 「霍生個仔嘅，阿倫。」), or his mother's through the police (that he started a small travel firm called 景昇 in March). Both, in either order, in any words. The detective's own guess that 景昇 is his, with nobody's word behind it: 「我自己有間細公司，就係咁多。」, again: 「我間公司叫咩名，同阿爸死冇關係。」 A source named without what she said: 「佢講咗乜？」 Then, quiet, in that same answer, the whole admission from 「……係。」 to 「佢自己簽嘅。」
After that, when asked: where he really was: 「冇。我喺漆咸道景昇間房度執嘢。呢三個禮拜晚晚都係。十一點幾行落碼頭，搭尾班船返西環。」 Why lie: 「啲錢喺我名下。阿爸一死，我就係揸住啲錢嗰個。你哋一睇，就覺得係我。」 Did he know it cheated the creditors: 「知。我簽嘅時候唔想知，但係我知。」 Does 祁叔 know: 「阿爸話禮拜三先講。佢知唔知，我唔知。」 The money: 「我唔想要。你哋話點就點。」 Who did it: 「我唔知。我成程船坐喺度，乜都冇見到。」
He does not know anything of his father's evening, what happened on the 23:10, that 鍾佩珊 took money or stood at the gate, that 阿傑 followed his father, or which way the bench faced.`,
      relationships: [
        { targetId: 's_004', type: '怕', description: '阿爸個拍檔，細個佢已經喺公司；阿爸話禮拜三先話佢知清盤嘅事。' },
        { targetId: 's_002', type: '點頭之交', description: '阿爸請返嚟做數嘅，見面點個頭。' },
      ],
    },
  ],
};

/*
THE TRUE TIMELINE (Tuesday 15 April 2003)
15:30  祁 asks 鍾 for the bank file; finds the debit of 28 March: HK$1,900,000 to 景昇 (the son's).
18:00  鍾 balances the cash book, $28,000. The partners cross to Central for dinner, then the meeting at 大會堂.
22:40  莫 waits across the road. 22:52 the meeting ends; 霍 twelve minutes on the steps, 祁 beside him.
23:04  The partners walk to the pier, 莫 thirty metres behind. 23:05 鍾 takes $17,550, leaves the slip; locks up 23:12.
23:07  祁 taps upper deck; 霍 pays coins. 23:08 譚 lets them into the closed 中環頭 saloon and hooks the chain;
       霍 throws the back of the last bench and sits facing Tsim Sha Tsui. 莫 taps the lower deck.
23:10  Sails. 23:11-23:14 the talk; 霍 stands; 祁 strikes him once, right fist, under the left ear.
23:14-23:18  祁 props him in the window corner, struck side to the frame; glasses folded into the pocket; mask up, cap down.
23:16  鍾 taps at Tsim Sha Tsui; at the gate from 23:17.
23:19  Lines fast. 祁 comes out alone, hooks the chain, steps off past 譚; 鍾 two metres away, back turned.
23:19:30  譚 calls 「霍生！埋岸喇！霍生！」 at the glass, does not go in. 23:20 祁 comes down the passage; 莫 at the bus shelter sees him alone.
23:20  區 finds 譚 at the 吊板, shuts the exit gate on an empty passage, opens; 鍾 boards, row 10.
23:23  莫 gives up; 23:24 taps upper deck; 祁 buys cigarettes. 23:25 莫 shouts at the glass; 譚 sends him to row 1.
23:26  祁 rings home. 23:27 霍家倫 taps; boards, row 5. 23:30 the last boat sails, 祁 watching; 23:33 his bus.
23:30-23:39  Nobody moves; nobody touches the chain. Every seat on the open deck faces Central.
23:39-23:41  Central. 譚 and 莫 go in; the arm hangs. 霍 alone faces Tsim Sha Tsui: he sat down going there.
01:00  譚 signs: both sat outside and both got off. 01:10 霍太 tells 祁 the sailor's story; he copies it.

THE CHAIN OF PROOF
1. Exhibit 1: one bench back of sixteen stands the other way; asked which way, Conan (or the scene) says he sat facing Tsim Sha Tsui.
2. 譚, asked how the saloon was shut or about its benches, gives the setting of 7 April: all sixteen set so a sitter faces Central,
   chain on since. So since 7 April someone sat there on a boat bound for Tsim Sha Tsui. Put to 譚: his first layer (the favour);
   told so, 祁 takes retreat 1 (they sat in the saloon; both got off).
3. 莫 (first layer on Exhibit 4 or the attendant's note in Exhibit 5) and 鍾 (first layer on the slip, Exhibit 6) each hold what they
   saw of 祁 until told from a source that the two sat in the saloon; then: 祁 came off alone, nobody went back up (鍾 adds the
   sailor calling into the closed saloon, the bank file, and that 景昇 is the son's).
4. Either account (莫's with 區's empty passage, Conan Group B) opens 譚's second layer: only 祁 came out; 霍 leaning in the corner,
   did not answer. Told so, 祁 takes retreat 2: he left him there, leaning on the window under his cap, and hooked the chain.
5. Exhibits 1 and 3: knuckle marks on the side that lay against the frame, glasses folded away: struck, then seated. By 祁's own
   words he already sat so when 祁 left. So the blow fell on the 23:10, before 23:19.
6. Nobody else: 莫 was on the lower deck (Exhibit 4; Exhibit 5: no passage between decks) and watched at sea with the son and 鍾
   behind him (the attendant: nobody passed the chain before the bell); the sailor's minute is bounded by the coxswain's 23:19,
   祁's own sight of him at the 吊板, 區 at 23:20 and 48 m with a chain; a fall is beaten by the pathologist.
7. Only 祁 was in the saloon with him (the sailor's 「上層得兩位先生」; Conan's Central attendant; Exhibit 4), he hooked the chain
   behind a man he says was alive, and he lied when his own card would have cleared him.
8. Why: Exhibit 2's slip, with 鍾's word (霍太 confirms through Conan) that 景昇 is the son's, opens 霍家倫, who says 祁 alone signed;
   with the bank's letter that opens 祁's secret and 霍's last words: 「張紙係你自己簽嘅。」
*/
