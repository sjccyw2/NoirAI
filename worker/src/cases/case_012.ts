
import { Scenario } from '../types';

export const CASE_012: Scenario = {
  id: 'case_012',
  title: '京华烟云',
  era: 'Beijing, 2024 (Winter)',
  difficulty: 'Hard',
  introText: `北京，2024年冬。一场罕见的大雪覆盖了紫禁城的红墙黄瓦。在二环内一座深宅大院——林家四合院里，空气仿佛凝固了。这里住着当代最著名的书法家和古董收藏家，林老先生。

今早，林老先生被发现死在他的书房里。书房是从内部反锁的，窗户紧紧锁死，只有一扇门通向院子。院子里积了厚厚的一层雪，除了早起发现尸體的管家的腳印外，没有任何其他的足迹。据气象记录，昨夜十一点之后雪势骤然变大，直到午夜前后才渐渐停歇。

林老先生死于钝器击打，凶器是他书桌上那方价值连城的端砚。但他手中紧紧攥着一幅残破的画卷，似乎想在临死前保护它。这幅画传闻是苏东坡的真迹，今晚原本要在一场私人拍卖会上出售。然而，专家指出，这幅画其实是极其高明的赝品。在这个充满了墨香、茶道和资本博弈的院子里，真相被大雪掩盖。你需要解开这起密室杀人案。`,
  commonKnowledge: "林老先生被發現在林家四合院的書房內去世。書房大門從內反鎖，窗戶關閉。昨晚北京突降大雪，今晨院內雪地除了管家的腳印外一片潔淨，未見其他進出痕跡。",
  summary: "北京，2024年。大雪封门的深宅大院，古董收藏家暴毙书房.在真迹与赝品的博弈中，勘破这起雪夜密室杀人案。",
  tags: ["#四合院", "#古董", "#雪夜密室"],
  crimeScene: {
    victimName: '林老先生',
    causeOfDeath: '钝器致死 (头部遭重击)',
    location: '林家四合院, 书房 (密室)',
    timeOfDeath: '昨晚 11:00 PM - 1:00 AM',
    clues: [
      '一方沾血的古董端砚（凶器），极其沉重，边缘有一块血迹和头发残留。',
      '法医报告：死者头部只有一次致命性钝器伤，无明显防御性伤痕，伤口形态与向后跌倒撞上端砚边缘相符。',
      '书房的门是从里面插上的门栓，窗户也是锁死的，门锁完好无撬动痕迹。',
      '书房门内侧的门栓上有一圈不自然的油渍，木纹处有细小划痕，像被极细的线多次摩擦过。',
      '死者手中攥着的《寒食帖》被鉴定为赝品，但墨迹极新，推测为最近一两日内完成的作品。',
      '书桌旁地上发现了一枚跌落的闲章，刻着“云”字，印面墨迹未干，看起来刚用过不久。',
      '院子里的雪地上，通往书房的只有管家早上发现尸体时留下的脚印（厚雪表面上无其他足迹）。',
      '气象记录与邻居口供显示：昨晚11点至午夜之间下了一小时左右的大雪，其余时间只是零星小雪；零点后降雪逐渐停止。',
      '通往书房的走廊旁智能开关记录显示：昨晚约11:00走廊灯被人打开了几分鐘，而当时所有住戶口供都称已经就寝或不在家。',
      '在云峰的偏房书案里，找到一卷极细的鱼线和一小瓶润滑油，瓶身上沾着墨迹。',
      '警方调取林家大门外监控，画面显示：晚上10:30左右，一名男子在门前徘徊幾分鐘后离开，未进入院内。',
      '在林家大门外的胡同地面上，警方发现一枚高檔细支香烟的烟头，烟头旁的雪只融化了一小圈，像是昨晚才丟下不久。',
      '警方在林伟的手机和銀行记录中，发现最近一段时间多次转賬和红包，备注含糊，如“活动”“辛苦费”。',
      '在陈教授的大衣口袋里，警方发现一張昨晚打車的电子发票，时间约为22:20。'
    ],
    backgroundStory: '林老先生准备在今晚的拍卖会上出售传家宝，以缓解家族企业的债务危机。但他昨晚似乎与人发生了激烈的争吵。'
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case12/Crimescene.jpeg',
  killerId: 's_002',
  // The cold open. It shows the discovery, never the killing, and nothing in it
  // points towards or away from any suspect.
  opening: [
    {
      image: 'open/01-beijing.png',
      caption: '北京，2024年冬。',
      say: '北京，二零二四年冬。一场罕见的大雪，盖住了紫禁城的红墙黄瓦。二环里一座深宅大院，林家四合院，静得像冻住了。',
    },
    {
      image: 'open/02-lin.png',
      caption: '林老先生，书法家，古董收藏家。',
      say: '这里住着林老先生，当代最有名的书法家和古董收藏家。他有一幅画卷，传说是苏东坡的真迹，就要在一场私人拍卖会上出售。',
    },
    {
      image: 'lineup',
      caption: '和林家有牵连的五个人。',
      say: '和这座院子有牵连的，有五个人。他的儿子。他的门生。一位房地产商。家里的管家。还有一位鉴定专家。',
    },
    {
      image: 'open/04-snow.png',
      caption: '雪地上，只有一行脚印。',
      say: '昨夜十一点以后，雪势骤然变大，到午夜前后才渐渐停下。今天一早，院子里厚厚的积雪上，只有一行脚印，是管家的。',
    },
    {
      image: 'open/05-found.png',
      caption: '书房反锁。林老先生死了。',
      say: '书房的门从里面反锁着，窗户也锁得死死的。林老先生倒在里面，死于钝器重击，凶器是他书桌上那方端砚。他手里，还紧紧攥着那幅残破的画卷。',
    },
    {
      image: 'lineup',
      caption: '凶手就在他们当中。',
      say: '一间密室，一院无痕的雪，五个人。凶手就在他们当中。侦探，真相被大雪盖住了，等你来揭开。',
    },
  ],
  // The scene walk. Each hotspot is one exhibit; its line carries that exhibit's
  // facts and nothing more. Yaw and pitch are set from the finished panorama.
  // Exhibits 8 and 10 to 14 (the weather record, the things found in the side
  // room, at the gate, in the hutong, on a phone and in a coat pocket) are not
  // things in this room, so they have no hotspot.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: 8, pitch: -20 },
    greeting: '到了，头儿。书房里什么都没动过。您四处看看，瞧见什么就点一下，或者直接问我。',
    hotspots: [
      {
        clue: 0,
        yaw: -43,
        pitch: -17,
        label: '桌上的端砚',
        line: '一方古董端砚，头儿，沉得很。您看这边缘，有一块血迹，还粘着头发。这就是凶器。',
        photo: 'scene/clue-1.png',
      },
      {
        clue: 1,
        yaw: -98,
        pitch: -30,
        label: '法医报告',
        line: '法医的报告出来了，头儿。头上只有一处致命的钝器伤，没有明显的防御伤。伤口的形状，跟向后跌倒、撞在端砚边缘上对得上。',
        photo: 'scene/clue-2.png',
      },
      {
        clue: 2,
        yaw: -16,
        pitch: 13,
        label: '锁死的窗户',
        line: '窗户是锁死的，头儿。门呢，是从里面插上的门栓。门锁完好，没有撬过的痕迹。',
        photo: 'scene/clue-3.png',
      },
      {
        clue: 3,
        yaw: 47,
        pitch: 5,
        label: '门里侧的门栓',
        line: '您瞧门里头这根门栓，头儿。上面有一圈油渍，不大自然。木纹上还有细小的划痕，像是被极细的线来回磨过好多次。',
        photo: 'scene/clue-4.png',
      },
      {
        clue: 4,
        yaw: 49,
        pitch: -58,
        label: '手中的画卷',
        line: '他手里攥着的是《寒食帖》，头儿。鉴定过了，是赝品。可墨迹新得很，估计就是这一两天里才写成的。',
        photo: 'scene/clue-5.png',
      },
      {
        clue: 5,
        yaw: -53,
        pitch: -55,
        label: '地上的印章',
        line: '书桌旁的地上掉着一枚闲章，头儿，刻的是个“云”字。印面上的墨迹还没干，看样子刚用过不久。',
        photo: 'scene/clue-6.png',
      },
      {
        clue: 6,
        yaw: 72,
        pitch: -15,
        label: '雪地上的脚印',
        line: '您往院子里看，头儿。雪地上通到书房的，只有管家今早发现尸体时踩出来的那一行脚印。厚厚的雪面上，再没有别的足迹。',
        photo: 'scene/clue-7.png',
      },
      {
        clue: 8,
        yaw: 113,
        pitch: 4,
        label: '墙上的智能面板',
        line: '这面板上能查到走廊那个智能开关的记录，头儿。昨晚十一点左右，通往书房的走廊灯被人打开了几分钟。可那会儿，所有住户的口供都说，不是睡下了，就是不在家。',
        photo: 'scene/clue-9.png',
      },
    ],
    extras: [
      { name: '遗体', detail: '林老先生，倒在书桌旁的地上。头部遭钝器重击致死。死亡时间在昨晚十一点到凌晨一点之间。' },
      { name: '书房的门', detail: '书房只有这一扇门，通向院子。' },
      { name: '门外的院子', detail: '院子里积着厚厚一层雪。昨晚北京下了一场大雪。' },
      { name: '书桌上的笔墨纸张', detail: '林老先生写字用的东西：毛笔、宣纸、镇纸。除了那方端砚，没有什么不对劲的。' },
      { name: '墙上的山水画', detail: '林老先生收藏的画，都好好地挂着。眼下看不出什么能帮上忙的。' },
      { name: '博古架、藏书、桌椅、卧榻和灯', detail: '藏书和古董，样样值钱，没有什么不对劲的。' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_012-q98p3.mp3', cues: [0,16.16,27.65,40.01,55.7,65.34] },
    panels: [
      {
        image: 'finale/q98p3-1.png',
        caption: '晚上十点。师徒争吵。',
        say: '晚上十点，书房。林老要拍卖的那幅“真迹”，其实是门生云峰临的。师父明明知道，还是要当真迹卖。云峰觉得，这是亵渎艺术。两人越吵越凶。',
      },
      {
        image: 'finale/q98p3-2.png',
        caption: '十点半。有人进不了门。',
        say: '十点半，林伟回到大门外。没带钥匙，抽了根烟就走了。陈教授刚到胡同口，见他在踹门，也掉头回去。两个人都没进院子。',
      },
      {
        image: 'finale/q98p3-3.png',
        caption: '争执中，他推了师父一把。',
        say: '师父把云峰写的东西全扫到地上。云峰一冲动，猛地推开他。林老向后跌倒，头撞在端砚的边缘上，再没起来。',
      },
      {
        image: 'finale/q98p3-4.png',
        caption: '十一点。一根鱼线，一间密室。',
        say: '十一点，云峰走出书房，用极细的鱼线和一点润滑油，从门缝外拉上了屋里的门栓。起夜的管家看见了，却不忍心说。雪下大了，盖住了他的脚印。',
      },
      {
        image: 'finale/q98p3-5.png',
        caption: '清晨七点。新雪上一行脚印。',
        say: '午夜，雪停了。早上七点，管家去书房送茶，在新雪上踩出了唯一的一行脚印。',
      },
      {
        image: 'finale/q98p3-6.png',
        caption: '凶手，是得意门生云峰。',
        say: '门，是从外面闩上的。雪，是后来才下的。书桌旁那枚“云”字闲章，正是云峰的私章。凶手，就是云峰。',
      },
    ],
  },
  globalTimeline: [
    { time: "10:00 PM", description: "林老先生在书房与云峰 (得意门生) 争吵。", witnesses: ["s_004"] },
    { time: "10:30 PM", description: "林伟 (败家子) 在院门外徘徊，抽烟，因为没带钥匙进不来。", witnesses: ["s_005"] },
    { time: "11:00 PM", description: "云峰离开书房，利用机关锁上了门栓。雪开始下大。", witnesses: [] },
    { time: "11:30 PM", description: "王总 (房地产商) 给林老打电话，无人接听。", witnesses: ["s_003"] },
    { time: "12:00 AM", description: "雪停了。院子被覆盖。", witnesses: [] },
    { time: "7:00 AM", description: "劉媽 (管家) 扫雪去送茶，发现尸体。", witnesses: ["s_004"] }
  ],
  suspects: [
    {
      id: 's_001',
      name: '林伟',
      role: '败家子',
      description: '穿着名牌羽绒服，神情焦虑，满身烟味。',
      personality: '急躁，贪婪，不学无术; 经常丢三落四。',
      timeline: '声称昨晚在酒吧喝酒，喝醉了直接在朋友家睡，一整晚都没回过家门。',
      motive: '急需卖画的钱还赌债，父亲却突然犹豫不想卖了。',
      secret: '他昨晚其实回来了，但在门外进不来。他在院墙外留下了烟头。',
      truthPayload: '行了！我昨晚是回来了！大概十点半。我没带钥匙，拍门也没人应。我在门口抽了根烟就走了，去了桑拿房过夜。我根本没进院子！门口的监控应该拍到我了！',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case12/LinWei.png',
      postGameReveal: '林伟是无辜的。他因为进不去家门而逃过一劫，虽然他有动机，但他没有作案时间。',
      secretKeywords: ['钥匙', '门口', '烟头', '监控', '桑拿', 'key', 'gate', 'door', 'cigarette', 'smoke', 'camera', 'monitor', 'sauna'],
      relationships: [
        { targetId: 's_002', type: '嫉妒', description: '父亲更喜欢徒弟云峰，而不是亲生儿子。' },
        {
          targetId: 's_003',
          type: '纠缠',
          description: '王总最近总请他出去喝酒、送礼物，暗示之後可以“一起好好谈谈拆迁补偿”。'
        }
      ]
    },
    {
      id: 's_002',
      name: '云峰',
      role: '得意门生',
      description: '穿着中式棉麻长衫，手指修长，袖口有墨迹，随身带着刻有“云”字的私人闲章，擅长修复古画，对装裱结构和小机关颇有研究。',
      personality: '谦逊，内向，对艺术极其执着; 对赝品和投机行为近乎本能地反感。',
      timeline: '声称昨晚一直在偏房练习书法，为第二天的拍卖赶写临摹作品，没有出过门。',
      motive: '林老要卖的画其实是云峰模仿的，林老想把它当真迹卖掉，云峰觉得这是对艺术的亵渎。',
      secret: '他利用了一根极细的鱼线和润滑油，从门缝外拉上了室內的门栓，制造了密室假象。',
      truthPayload: '那幅画……是我临的，师父早就知道，却还是想当真迹卖掉！为了钱，他连自己的名声都可以不要。我跟他吵得很凶，他把我写的东西全都扫到地上，我一冲动推开他，就跑出书房了。至于你们说的什么密室……我确实以前研究过怎么用细线在门缝里撥门栓，修字画的时候顺便琢磨的。',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case12/YunFeng.png',
      postGameReveal: '云峰是凶手。为了维护艺术的尊严（以及被利用的愤怒），他在争执中杀死了师傅，并利用精巧的机关制造了密室假象。书桌旁掉落的那枚刻着“云”字的闲章，正是他的私人印章。',
      secretKeywords: ['赝品', '假画', '代笔', '鱼线', '机关', '印章', 'fake', 'forgery', 'painting', 'fishline', 'fishing line', 'mechanism', 'trick', 'seal', 'stamp'],
      relationships: [
        { targetId: 's_001', type: '鄙视', description: '觉得林伟根本不懂书法。' },
        { targetId: 's_004', type: '感激', description: '从小在四合院长大，一直把劉媽当家人依靠。' },
        { targetId: 's_005', type: '敬重', description: '非常尊敬陈教授的眼光，认为他是少数真正在乎学术声誉的专家。' }
      ]
    },
    {
      id: 's_003',
      name: '王总',
      role: '房地产商',
      description: '西装革履，大腹便便，拿着兩個手机。',
      personality: '圆滑，势利，只在乎地皮; 习惯用钱和人情打通一切。',
      timeline: '声称昨晚在公司开跨国会议。',
      motive: '一直想买下这个四合院拆迁盖楼，林老是最大的釘子戶。',
      secret: '他其实一直在賄賂林伟，想让林伟劝父亲卖房。',
      truthPayload: '我是個生意人，杀人这种事我不干。我确实想买这院子，但我已经搞定他儿子了。林伟答应我，只要他拿到继承权就立刻卖给我。我何必亲自动手？',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case12/ManagerWang.png',
      postGameReveal: '王总是有無辜的。他虽然贪婪，但他选择的是通过林伟这条更容易的途经，而不是谋杀。',
      secretKeywords: ['賄賂', '买房', '拆迁', '继承权', '交易', 'bribe', 'bribery', 'buy', 'demolition', 'inherit', 'inheritance', 'deal'],
      relationships: [{targetId: 's_001', type: '利用', description: '把林伟当成拿下地皮的棋子，经常塞红包、请他喝酒。'}]
    },
    {
      id: 's_004',
      name: '劉媽',
      role: '管家',
      description: '朴素的老妇人，眼神总是躲闪，眼下有明显的黑眼圈。',
      personality: '忠诚，胆小，知道太多秘密; 睡眠很浅，夜里一点风吹草动都会醒。',
      timeline: '声称昨晚因为感冒很早就睡了，一觉到天亮，几乎没起床。',
      motive: '林老最近总是责骂她，还威胁要辞退她。',
      secret: '她看见云峰深夜从书房出来，但因为看着云峰长大，不想揭发他。',
      truthPayload: '我... 我其实看见了。十一點多的时候，我起来上厕所，看见云少爷站在书房门口，在那摆弄门縫。但我不敢信啊！云少爷那麼好的人... 我以为我看花眼了。',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case12/AuntieLiu.png',
      postGameReveal: '劉媽是有無辜的。她是目击者，但因为情感原因选择了沉默，直到被你揭穿。',
      secretKeywords: ['看见', '目擊', '云少爷', '门縫', '隐瞒', 'see', 'saw', 'witness', 'yun', 'door', 'gap', 'crack', 'hide', 'secret'],
      relationships: [{targetId: 's_002', type: '疼爱', description: '把云峰当亲生儿子看待。'}]
    },
    {
      id: 's_005',
      name: '陈教授',
      role: '鉴定专家',
      description: '戴着厚眼镜，围着围巾，书卷气很重。',
      personality: '严谨，刻板，甚至有点迂腐; 一提到学术名誉就变得异常激动。',
      timeline: '声称昨晚一直在酒店准备今天的拍卖资料，连房门都很少出，更不可能半夜跑到胡同口。',
      motive: '如果那幅画被当真迹卖出，他的学术声誉将毁于一旦（因为他之前鉴定过是假的）。',
      secret: '他昨晚来过院子，但是被林伟在门口吵架的声音吓跑了。',
      truthPayload: '我昨晚确实来过！我想最后劝劝老林不要卖假画。但是我剛到胡同口，就看见他儿子林伟在踹门大骂。我不想卷入家務事，就回去了。我连院门都没进！',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case12/ProfessorChen.png',
      postGameReveal: '陈教授是有無辜的。他确实担心名誉，但他没有机会进入案发现场。',
      secretKeywords: ['名誉', '鉴定', '假画', '胡同', '离开', 'reputation', 'fame', 'authenticate', 'fake', 'hutong', 'alley', 'leave', 'left'],
      relationships: [{targetId: 's_002', type: '欣赏', description: '私下认为云峰的才华超過了林老，多次提醒林老不要拿假畫去坑外行，否则会毀了所有人的名譽。'}]
    }
  ]
};

/*
GROUND TRUTH - CASE 012: Mist over the Capital

TIMELINE:
10:00 PM - Master Lin argues with Yun Feng (s_002) in the study.
         - CONFLICT: Lin wants to sell Yun's forgery as a genuine Su Dongpo. Yun refuses to be part of the fraud.
10:30 PM - Lin Wei (s_001) arrives drunk, bangs on the outer gate.
         - ALIBI: Cannot get in. Leaves smoke butt. Professor Chen (s_005) sees him and leaves.
11:00 PM - The Argument escalates.
         - MURDER: Lin strikes Yun. Yun pushes back; Lin falls and hits head on the inkstone.
         - ACTION: Yun realizes Lin is dead. To protect himself (and the art), he decides to fake a locked room.
         - TRICK: He exits, uses a fishline loop to slide the internal bolt shut from the outside (a trick he learned repairing antiques).
         - CLUE: Snow starts falling heavily *after* Yun leaves the courtyard to go to his side room, covering his tracks.
12:00 AM - Heavy snow covers the courtyard, erasing older footprints.
07:00 AM - Auntie Liu (s_004) walks across the pristine snow to the study, creating the "single set of footprints" illusion found by police.

LOGIC CHECK:
- The Locked Room: The clues (fishline trick implied by "mechanisms" knowledge) point to someone with dexterity and knowledge of the house -> Yun Feng.
- The Footprints: The snow fell from 11:00 PM to 12:00 AM. The murder happened before the heavy snow accumulated. Liu's footprints in the morning were on top of the fresh layer.
- The Motive: The "Fake" painting held by the victim. Only the Apprentice (Artist) or Expert cares about authenticity. The Son and Developer only care about money/land.
- The "Cloud" (云) Seal: Found missing from the desk, found on Yun Feng (s_002) or implied by his name.
*/
