import { Scenario } from '../types';

export const CASE_019: Scenario = {
  id: 'case_019',
  title: '有冤报冤',
  era: '江西贡院，南昌，道光二十三年（1843年）秋',
  difficulty: 'Hard',
  introText: `你是江西贡院外帘的监试道员，奉监临江西巡抚之命查案。道光二十三年（1843年）秋，乡试头场。龙门初八傍晚封了，初十黄昏放牌才开。

今天八月初十，头场交卷的日子。天刚亮，老生员陆守臣，六十四岁，被发现吊死在洪字二十三号，洪水的洪。监临批定：是被人勒死的（物证一）。看押五人：隔壁洪字二十二号的生员蒋惟谦，傍晚跟老先生吵过，老先生扬言明早禀告巡绰官；洪字号号军雷有福，四更三点巡夜时坐着睡着了，也挨了同一顿骂；士子范睿，四更三点在明远楼后被拿，怀揣一个油纸包，不报号数，在提调处押了一夜；还有黄字号的号军马老三，黄颜色的黄，和竹字号的号军丁顺，四更三点都不在号口，在楼下井边。

夜里按楼上的更鼓报时：一夜五更，一更约两个钟头；一更分五点，一点不到半个钟头；每更开头打第一点。时辰写作「四更二点」。上午，你被带到洪字号的巷子，尸身还在号舍里。`,
  commonKnowledge:
    '天刚亮，洪字号号军雷有福挑水，发现洪字二十三号的老生员陆守臣吊在号舍里，喊了一声「吊死鬼！」，满甬道都传开了；监临大人据医官验明，批定是被人勒死的，死在三更到四更结束之间，看押五人：蒋惟谦，为傍晚跟死者争吵、被扬言明早禀告巡绰官；雷有福，为四更三点巡夜时坐着睡着、也在那场争吵里挨了同样的扬言；范睿，为四更三点在明远楼后带着一个油纸包被拿、不报号数，在提调处看押了一夜；马老三、丁顺，为四更三点巡绰官经过时不在号口、在楼下井边。早上起各号号军由伍长看在本号口，监临有令，士子作文之际各号不得擅入搜检；五人的衣裳都被查看过。这五人没听过任何证人的口供、更夫的话、医官的详细验状，也不知道号舍里发现了什么。',
  summary: '道光二十三年，南昌贡院乡试之夜，一位老考生被勒死在号舍里，吊上帘杆，人人都说是冤魂索命。',
  tags: ['#贡院', '#乡试', '#雨夜'],
  crimeScene: {
    victimName: '陆守臣',
    causeOfDeath: '被人勒死后挂上帘杆，假作自缢',
    location: '江西贡院东文场，洪字二十三号号舍',
    timeOfDeath: '三更到四更结束之间（监临批文）',
    clues: [
      `监临批文，附柴医官验状。
验状：脖子上一道勒痕，平绕到脑后交叉；另一道斜上耳后，跟帘杆上的绳结对得上。先勒死，后吊起。两只脚后跟有磕痕。右手紧攥着一角油纸，验状原文：「約二指寬，兩邊撕裂，一邊有摺痕，想係本人包卷之物。」
批文：洪字二十三号生员陆守臣是被人勒死后挂上帘杆、假装上吊的，并非鬼祟，死在三更到四更结束之间。蒋惟谦、雷有福、范睿、马老三、丁顺五人一并看押，听候监试道讯问。士子作文之际，各号不得擅入搜检。尸身留在号舍，不许移动。八月初十日辰时。`,
      `号舍坐落清册摘抄，提调处的寻常公文。
号舍共一万零二百一十八间，分列东西两文场，号巷二百零四条。
井四十九口，东西文场各在本边号巷之间取水；明远楼下一口，在甬道上。
出恭牌每号一面，由号军收管。
本科奉巡抚谕：号口栅门夜里不上锁，每口派号军一名坐守，不得擅离。
原文：號以千字文為次，東西兩文場皆自龍門起數。天、地、玄、荒諸字敬避不用。
今译：号舍按《千字文》的字序排，东西两边的文场都从龙门起数。天、地、玄、荒（荒年的荒）这几个字，为了敬避，不用。
东文场：黄、宇、宙、洪、日、月、盈、昃、辰、宿……
西文场：……归、王、鸣、凤、在、竹、白、驹……`,
      `巡绰官孙得胜的禀帖。
四更三点巡甬道：黄字号口无人；洪字号号军雷有福坐着睡着，凳下一个酒葫芦；竹字号口无人。到明远楼下，井边两名号军打水，一个自称黄字号马老三，一个自称竹字号丁顺，命各回本号。楼后拿获士子一名，自称范睿，问号数不答，没带出恭牌，怀里一个油纸包，内有文章一篇，包缺一角，带交提调处看管。回程再巡，黄字、竹字号军都在。`,
      `油纸包，从范睿身上搜出。
里面是一篇写好的头场首题文章：「君子疾没世而名不称焉」。油纸折好，麻线捆着，有雨点，缺了一角。
书吏系的签条：跟死者右手攥着的那一角（物证一）对过，撕口对得上，折痕连得起来。`,
      `郭以宁的口供，洪字二十号，书吏记录。
「黄昏时，陆老先生骂二十二号念夹带，又骂号军卖酒卖夹带，说明早一并禀告巡绰官。夜里我帘子放着，点灯抄卷子，外头的事只听得见。陆老先生打呼，四更二点还打着。四更二点过后，有人从巷口进来，一路摸着号帘，嘴里念念有词，听不清。从我帘前过去，不多时打呼停了。四更三点刚过，那脚步又出去了，走得快，不摸帘了，也没去弄底。除了这一进一出，四更一点以后，里头没有一个人往外走过我帘前。」`,
      `何清的口供，黄字一号，书吏记录。
「我在一号，挨着号口。四更二点，我们号的号军提着桶出了号口，往甬道去了，没往里走。那以后没人进出。四更三点刚打过不久，里头一位相公往外走，没拿出恭牌。天黑，我只看见背影，不知道是哪一号的。」`,
      `明远楼更夫老严的口供，书吏记录。
「四更二点打过，井边来了个号军，站在灯底下，我每回往下看他都在。四更三点打过不多会儿，南边又上来一个号军，跟着一个秀才。巡夜的灯笼上来，两个号军就打水，秀才往楼后去了。」`,
      `五人的衣裳，早上查看。
蒋惟谦：衣裳鞋子都干。
雷有福：天亮挑水，湿了。
马老三、丁顺：一样，都湿透，泥水溅到膝盖；夜里以后都又挑过天亮那趟水。
范　睿：潮，袍子下摆有干泥。`,
      `洪字二十三号号舍（现场，连同巷子和甬道上的号口）。
帘杆：钉在门口上方，士子自带的麻绳打结系在上面。
钉子：帘杆上靠帘边原先挂盘绳的那颗，空了。
床板和被子：有两处湿泥膝印。
巷口：号军的凳子，在小檐底下。`,
    ],
    backgroundStory:
      '这段背景卷宗上大多没有印，卷宗里只有简报和九件物证；侦探问到时用自己的话说，不要说「卷宗上写着」。道光二十三年（1843年）秋，江西贡院乡试头场，南昌。今天是八月初十，头场交卷的日子，黄昏放牌开龙门。贡院四面高墙，墙头插满荆棘（棘闱），号舍一万多间。唯一的门是龙门，初八傍晚封门，到初十黄昏放牌才开，士子、号军、官员谁也不进不出；死人也不从龙门抬出去。里头有士子、号军、杂役、厨子、外帘官员；内帘的考官跟所有人隔开。从龙门起，一条石铺的甬道往北，约一百五十米处是明远楼，楼脚下一口井，楼檐下挂着一盏灯。院里井很多，楼下这口是甬道上唯一的一口，别的井都在东西两边各自的号巷中间。号巷从甬道往东西两边排开，号口都开在甬道上，朝南，相隔约三米，从龙门往里数；每条号以一个字为名，写在号口的牌子上（繁体字）。今早禀帖里提到三条号：东边的黄字号、洪字号，西边的竹字号。一条号约五十间号舍，排在一条约一米三宽的巷子北边，从号口往里数，弄底是茅厕。号舍三面砖墙，朝南敞开，约两米高、一米宽（三尺）、一米三深（四尺）；两对砖托架两块板，白天是桌凳，夜里拼成床，人蜷着睡；墙上有个壁龛放灯。士子自带锤子、钉子、绳子，在门口上方钉一根帘杆，挂油布帘子；卷子用油纸包着防雨。本科奉巡抚之命，号口栅门夜里不上锁，每个号口一名号军坐在小檐下守着，凳子摆在口子里头、靠着门柱；他不离号口，只是给本号挑水，从本边的井和水缸挑，收着本号的出恭牌，看着谁进谁出。甬道上号军提桶走是常见的事。巡绰官每更三点打过，在龙门里点齐了人，提灯往北巡甬道，一来一回，两盏灯笼，一盏照东边号口、一盏照西边号口；每日卯正，他沿甬道点视各号一回。监临是江西巡抚；外帘两位道员，一位做提调，一位做监试（就是侦探），管号军杂役，可以扣押、讯问内帘以外的任何人，但放牌以前不开龙门。初八封门那晚，明远楼上照例喊冤魂进场：「有冤报冤！有仇报仇！」人人都听见了；号舍里吊死个考生，院里人人都当是鬼。初九夜里，冷雨从黄昏下起，四更一点以后越下越大。每个号口有牌子和一盏小号灯，四更一点到四更二点之间都烧得很低，只照得见自己的号口、牌子和凳子，往前几步就是黑的；巷子里漆黑，帘子都放着，点着灯的号舍只在帘边透出一圈暗光，照在巷子南墙上。夜里没有月光。雨打瓦，隔两三间就听不见脚步。夜里没人掀帘子，院里满是鬼故事。时辰按楼上的更鼓说：一夜五更，一更约两个钟头，一更分五点，一点不到半个钟头，每更第一点在开头打；早上：卯初天刚亮，卯正天大亮，辰初早上，巳初上午。这些人：陆守臣，六十四岁，死者，丰城县生员，老考生，住洪字二十三号；蒋惟谦，三十一岁，南昌县生员，住洪字二十二号，死者隔壁；雷有福，五十五岁，洪字号号军；范睿，二十四岁，士子；马老三，五十岁，黄字号号军；丁顺，四十一岁，竹字号号军，在西边。不是嫌犯的：巡绰官孙得胜（把总）；柴医官；郭以宁（洪字二十号）、何清（黄字一号）、更夫老严，这三人的口供今早由书吏记下。五人都听说了：天刚亮洪字号号军挑水，发现陆守臣吊在号舍里，喊「吊死鬼！」；监临批定勒死，看押五人，各人的缘由见简报。范睿的号数卷宗里没有：他不肯报。下面这些卷宗上没有写，只在侦探问到时才说，什么时候问都可以说：医官说人已经死了两三个时辰，就是四到六个钟头（这句不在卷宗的验状里）；清册摘抄没有抄的几条：水缸每号一口，茅厕每号弄底一处，号口的号灯黄昏点上，号军每天卯时、午时两次挑水进号；郭以宁还说过，有人走过他帘前，帘子响、脚步响，他听得见（口供上没有记）；号军大多不识字；夹带的纸包上从来不写字；号灯到四更二点都烧低了，各照各的号口，巷子里黑，没有月亮；洪字二十四号点名时没人应，空着；号舍从号口往里数；死者自己的卷子是用整张油纸包的；号是按《千字文》的字序排的，《千字文》开头是「天地玄黄，宇宙洪荒」（这是常识，不是线索；问到号怎么排、《千字文》怎么开头时就说）；坐号册（士子姓名和号数对照的册子）封着交给了监临，要等黄昏收了卷才开，监临今天不会为一个士子拆封；点名是初八在龙门照着册子点的，没人在巷子里点名，号军也不记本号的名单；士子作文之际各号不得擅入搜检（监临批文），侦探今天只能进洪字号这一条巷子，别的号里的士子要等收了卷才能问，从甬道上只能问坐在号口的人；更夫没留意第二个号军是从甬道哪一边上来的，他看的是灯底下的井，不是甬道。三个旧词，问到才解释：时辰，一个时辰是两个钟头；更点，一夜五更，每更约两个钟头，一更五点，一点不到半个钟头，四更二点就是第四更的第二点；敬避，出于敬重或嫌不吉利而不用某个字，所以没有哪条号叫那个字。说话的规矩：第一次说到黄字号说「黄字号，黄颜色的黄」，第一次说到洪字号说「洪字号，洪水的洪」；凡是念到、引到、概括清册里不用的那几个字，「荒」后面一定加「荒年的荒」：「天、地、玄、荒（荒年的荒）这几个字，为了敬避，不用」；时辰总说几更几点，不说光秃秃的「二点」；早上的时辰说「天刚亮」「天大亮」「早上」「上午」，不说卯初、卯正、辰初、巳初；明远楼多说「楼」「楼底下」。侦探说的是黄还是洪听不清时，问「黄颜色的黄，还是洪水的洪？」',
  },
  crimeSceneUrl: 'https://sjccyw.github.io/Mystery-Game/Case19/Crimescene.png',
  killerId: 's_004',
  // The cold open, read by the narrator. Public facts only: no seat but the dead man's, nothing of
  // the count, the scrap or the rows, and nothing that points at or away from anyone.
  opening: [
    {
      image: 'open/01-compound.png',
      caption: '南昌，江西贡院。道光二十三年。',
      say: '道光二十三年秋，南昌，江西贡院。一万间号舍，四面高墙，墙头插满荆棘。初八傍晚封了龙门，不到放牌，谁也出不去。',
    },
    {
      image: 'open/02-tower.png',
      caption: '封门那晚，楼上喊进冤魂。',
      say: '封门那晚，明远楼上照例喊进冤魂：「有冤报冤！有仇报仇！」号舍里要是吊死个考生，人人都会说是鬼。',
    },
    {
      image: 'open/03-rain.png',
      caption: '初九夜里，一夜冷雨。',
      say: '初九夜里，冷雨下个不停。号口的小灯烧得只剩一点光，巷子里漆黑一片。楼上的鼓，一更一更、一点一点地打。',
    },
    {
      image: 'open/04-found.png',
      caption: '天刚亮，「吊死鬼！」',
      say: '初十天刚亮，号军挑水进了洪字号，洪水的洪。他掀开二十三号的帘角，喊了一声：「吊死鬼！」老生员陆守臣，吊在自己的帘杆上。',
    },
    {
      image: 'lineup',
      caption: '看押的五个人。',
      say: '医官验过，监临大人批下来：是被人勒死的，并非鬼祟。看押五人：隔壁的生员，洪字号的号军，楼后被拿的士子，还有两个半夜离了号口的号军，竹字号的，和黄字号的，黄颜色的黄。',
    },
    {
      image: 'lineup',
      caption: '凶手就在他们当中。',
      say: '今天就要交卷，黄昏才开龙门。侦探，凶手就在他们当中。',
    },
  ],
  // One place to walk: cell 洪字二十三号, with the 洪 alley and its mouth on the avenue. The body is
  // still in the cell by the 监临's order, behind the western part of the curtain, and is never
  // drawn. The papers the detective has been given lie on a small table his clerk has set against
  // the alley's south wall, opposite the cell, under an oiled-paper umbrella (a liberty: the draft
  // does not say where they lie); the packet has been brought there from the 提调's office for the
  // comparison with the corner. Exhibits 5 to 8 (the three statements and the clothes) have no hotspot. Yaw and pitch
  // are measured on the finished panorama.
  scene: {
    panorama: 'scene/panorama.png',
    hspan: 360,
    vspan: 180,
    start: { yaw: 75, pitch: 0 },
    greeting: '这就是洪字二十三号，洪水的洪，头儿。尸身在帘子后头，没人动过。您四处看看，或者直接问我。',
    hotspots: [
      {
        clue: 0,
        yaw: 74,
        pitch: 2,
        label: '陆老先生',
        line: '陆老先生，头儿，还在帘杆上。医官说先勒死，后吊起；右手紧攥着一角油纸。',
        photo: 'scene/clue-1.png',
      },
      {
        clue: 8,
        yaw: 95,
        pitch: 39,
        label: '帘杆和绳子',
        line: '绳子是士子自带的麻绳，头儿，挂盘绳的钉子空了。床板和被子上有两处湿泥膝印。',
        photo: 'scene/clue-9.png',
      },
      {
        clue: 1,
        yaw: -135,
        pitch: -42,
        label: '号舍坐落清册',
        line: '提调处的号舍坐落清册摘抄，头儿，在书吏的小桌上，您自己看。',
        photo: 'scene/clue-2.png',
        unread: true,
      },
      {
        clue: 2,
        yaw: -100,
        pitch: -48,
        label: '巡绰官的禀帖',
        line: '巡绰官孙得胜昨夜四更三点巡甬道的禀帖，头儿，在小桌上。',
        photo: 'scene/clue-3.png',
        unread: true,
      },
      {
        clue: 3,
        yaw: -59,
        pitch: -40,
        label: '油纸包',
        line: '从范睿身上搜出的油纸包，头儿，缺了一角，跟死者手里那一角对得上。',
        photo: 'scene/clue-4.png',
      },
    ],
    extras: [
      { name: '号舍', detail: '三面砖墙，朝南敞开，约一米宽。两块板夜里拼成床。壁龛里是老先生的草稿，砚台盖着。' },
      { name: '帘子', detail: '油布帘子，挂在帘杆上，天亮时被掀开过一角。' },
      { name: '隔壁洪字二十四号', detail: '黑着，空着，点名时没人应。' },
      { name: '洪字号巷子和别的号舍', detail: '窄巷，号舍从号口往里数，弄底是茅厕。别的号舍帘子都放着，不得进去搜。砖地湿，处处是泥。' },
      { name: '号口和号军的凳子', detail: '巷口开在甬道上，挂着洪字號的牌子和小号灯。凳子靠门柱摆在口子里头，旁边是号军自己的水桶。' },
      { name: '书吏的小桌', detail: '靠着南墙，撑着油纸伞。上面是清册、禀帖、油纸包和今早记下的三份口供。' },
      { name: '甬道和明远楼', detail: '巷口外是石铺的甬道。往北远远是明远楼，楼脚下一口井，楼檐下一盏灯。' },
      { name: '别的号口和它们的牌子', detail: '甬道两边还有别的号口，各有牌子和号灯；从这儿只看得清洪字號这一块。' },
      { name: '五个人的衣裳', detail: '早上查看过，不在这儿；记录在案卷里。' },
    ],
  },
  // The ending. Never sent to the browser until an accusation has been filed.
  finale: {
    audio: { src: 'audio/case_019-q7d2k.mp3', cues: [0,10.06,23.6,38.94,49.63] },
    panels: [
      {
        image: 'finale/q7d2k-1.png',
        caption: '一只白玉带钩。',
        say: '范睿当了父亲的白玉带钩，却赌咒说是长工丁顺偷的。丁顺取保在外，雇替混进贡院当了号军。',
      },
      {
        image: 'finale/q7d2k-2.png',
        caption: '一句地址。',
        say: '四更一点，秦懋把夹带交给丁顺，嘴上报了地址：东边，黄字二十三号。丁顺不识字，只会一句「天地玄黄」。',
      },
      {
        image: 'finale/q7d2k-3.png',
        caption: '天、地、玄、黄。',
        say: '他从龙门数东边的号口，第四个。可这里不用天、地、玄，第四条是洪字号，洪水的洪。他摸黑数到二十三，睡在那里的是陆守臣。',
      },
      {
        image: 'finale/q7d2k-4.png',
        caption: '纸包少了一角。',
        say: '他勒死老人，吊上帘杆，装成冤魂索命。老人临死扯下纸包一角。井边，范睿走进灯光：「丁顺？」',
      },
      {
        image: 'finale/q7d2k-5.png',
        caption: '只有他会这样数。',
        say: '不识字、没到过东边的西边号军，才会把洪字号当成黄字号。扯下那一角时，纸包只在他身上。凶手是丁顺。',
      },
    ],
  },
  // The partner's one question, the owner's decision of 9 December: only after 蒋惟谦 has given the
  // count, the first time Conan is then asked what to do next.
  partnerQuestion: {
    when: '蒋惟谦已经亲口告诉侦探，他那夜醒着，听见有人一路摸着号帘低声数「二十一」「二十二」「二十三」，停在死者那间；他否认、不肯说或只说自己睡着了，都不算',
    ask: '这座贡院，从龙门数起，东边第四条巷是什么字？',
  },
  timekeeping:
    "The tower drum strikes five watches (更) a night and five points (点) to each watch, a point being about 24 minutes; the first point is struck as the watch opens. 三更三点 is about 11:48 PM and 三更五点 about 12:36 AM; 四更一点 is about 1:00 AM, 四更二点 about 1:24 AM, 四更三点 about 1:48 AM, 四更四点 about 2:12 AM, 四更五点 about 2:36 AM, and 五更一点 about 3:00 AM. A bare 二点, 三点 and so on means that point of the fourth watch. In the morning, 卯初 ('天刚亮', first light) is about 5:00 AM, 卯正 ('天大亮') about 6:00 AM, 辰初 ('早上') about 7:00 AM and 巳初 ('上午') about 9:00 AM. Nobody in the compound owns a clock.",
  // The character study: a reading of this file for the case wiki (see CaseStudy in types.ts).
  // The game does not use it. If a fact above or below changes, change the prose that leans on it.
  study: {
    premise: "In the Nanchang examination compound, on the night of the 9th to the 10th of the eighth month of 道光二十三年 (1843), 丁顺 (Ding Shun), a west-side alley soldier who cannot read, set out to kill his old young master 范睿 (Fan Rui). In the sixth month Fan had pawned his father's white jade belt-hook and sworn that Ding took it; the hearing is on the 20th and Fan is the only witness. Ding was inside as a hired substitute, carrying for a smuggling ring, and at 四更一点 (fourth watch, first point) a bought essay reached him with its address by mouth: east side, 黄字二十三号 (Huang row, cell 23), the Fan family of 新建. He had never been on the east side. He counted the east mouths from the Dragon Gate as the Thousand Character Classic begins, 天、地、玄、黄, but this compound does not use 天, 地 or 玄, so his fourth mouth was 洪字号 (Hong row). He walked in past its sleeping soldier, felt his way up the dark alley counting curtains to twenty-three, and between 四更二点 and 四更三点 strangled the man asleep there, the old candidate 陆守臣 (Lu Shouchen), with the rope from Lu's own nail, then hung him from his curtain batten so that it would pass for a ghost's work. Dying, Lu tore a corner off the packet in Ding's sash. Ding then delivered the packet at the tower well, and Fan, alive, walked into the lamp and said his name. Lu's two enemies in the alley, his neighbour 蒋惟谦 (Jiang Weiqian) and the alley soldier 雷有福 (Lei Youfu), lie to hide a crib and a drunken sleep; Fan lies to hide the bought essay, the ring and his false oath, and the 黄 soldier 马老三 (Ma Laosan) to hide the ring and its courier.",
    victim: {
      who: "陆守臣 (Lu Shouchen), 64, a licentiate (生员) of 丰城县 and an old candidate, in cell 洪字二十三号. He did not know Fan Rui or Ding Shun, and nothing in the file ties him to either. He died for the number of his cell.",
      perspective: "A man who would not keep quiet about cheating. At noon on the 9th, from his own opening, he saw Lei slip a folded crib under Jiang's water pot. At dusk Jiang's muttering of it brought him out into the alley, and he shouted for the whole alley to hear that he would report them both to the patrol officer in the morning. The backbone adds that he had held his tongue by day for the sake of his writing, and that the evening's muttering was too much.",
      emotions: "Anger at dusk: 「一个念夹带，一个卖酒卖夹带！」 What he felt after, the file does not say: he wrote on, covered his inkstone and slept, snoring as he did every night. He clawed at the man behind him but never knew who he was, or why.",
      motivations: "The file says nothing of what he wanted beyond sitting the examination. The backbone: the degree before he dies, and an old man's contempt for idlers and cheats.",
      fears: "The file is silent. The backbone gives one: dying a licentiate.",
      lastHours: "At noon on the 9th he sees the crib passed at the water round. At dusk he threatens Jiang and Lei; Jiang answers that he snores like thunder, and Lei says 「犯不着，犯不着」. He writes on; at 三更五点 he stops, covers his inkstone and lies down, and his light goes out. At 四更一点 he is snoring, and still at 四更二点. Soon after 四更二点 a man counts his way up the alley and stops at his curtain. The man kneels in, pulls back the quilt, and strangles him from behind with the rope from his nail while he lies curled with his face to the wall; he claws back and tears a corner off the packet in the man's sash, and his heels drum on the boards. He is hung from his batten in a kneeling hang, and the man leaves as 四更三点 strikes. At first light Lei, on the water round, lifts a corner of the curtain, sees the feet and shouts 「吊死鬼！」.",
      holds: [
        { over: "s_001", what: "He had seen the crib Jiang bought and heard him muttering it, and swore at dusk to report him to the patrol officer in the morning. Reported, Jiang would lose his degree and stand in the cangue, and his widowed mother has only him." },
        { over: "s_002", what: "He had seen Lei pass the crib and smelt the wine, and swore in the same breath to report him for selling both. Reported, Lei would be flogged and lose his post." },
      ],
    },
    evidence: [
      { meaning: "Murder, not a ghost and not a suicide. The level mark crossing behind the neck is the strangling from behind; the second mark, rising to the knot, is the hanging done after. The bruised heels are the kicking Jiang heard through the wall. The corner in the right fist is the key exhibit: it was torn from the packet Ding carried in his sash while Lu was still alive. The doctor's guess that it was Lu's own wrapping is the bait, since Lu's own papers are wrapped in whole sheets of oiled paper. The order that no other row may be entered today is why Fan's neighbours cannot be questioned; the seat roll is out of reach besides, sealed with the 监临 until the scripts are in.", points: ["s_004", "s_003"] },
      { meaning: "An ordinary register that holds the trick. The rows go by the Thousand Character Classic counted from the gate, and 天、地、玄 are not used, so the east side runs 黄、宇、宙、洪: a man who counts 天、地、玄、黄 lands in 洪. It also undoes Ding's story: each side draws water from wells among its own rows, and the tower well is the only one on the avenue, so a west soldier had no reason to be there.", points: ["s_004"] },
      { meaning: "Who was away and who was asleep at the patrol after 四更三点. Lei asleep with a gourd under his stool, which with Guo's statement breaks him. The 黄 and 竹 mouths empty because Ma and Ding were at the tower well, the only west soldier found on the avenue being Ding. Fan caught behind the tower with the packet, already missing a corner, and taken to the 提调's office.", points: ["s_002", "s_005", "s_004", "s_003"] },
      { meaning: "The bought essay, on this session's first theme, with the corner that fits the scrap in Lu's fist. It puts the packet in 洪字二十三号 while Lu was alive. It makes Fan the obvious suspect, but the packet's hands, from Ding's sash to Ma's hand to Fan's robe, show that only Ding held it then.", points: ["s_003", "s_004", "s_005"] },
      { meaning: "What Guo heard behind his curtain. Lu alive and snoring at 四更二点. One man came in from the mouth after that, feeling the curtains and murmuring (he was counting; Guo could not make out the words), the snoring stopped, and the same steps went out fast just after 四更三点. Nobody from deeper in came out past Guo before him, so the man came from outside the alley. With the patrol report it breaks Lei; with Jiang's count it breaks Ding's fifth retreat.", points: ["s_002", "s_004", "s_001"] },
      { meaning: "The 黄 mouth. Ma left with his pail at 四更二点 for the avenue, not into the alley; nobody went in or out after that until a gentleman left, without the placard, just after 四更三点. That gentleman is Fan, so Fan was in his own row while Lu was killed.", points: ["s_005", "s_003"] },
      { meaning: "The tower well. One soldier, Ma, stood under the lamp from just after 四更二点. The second soldier came up from the south after 四更三点: Ding, late. The scholar behind him is Fan. With He Qing it gives Ma's middle retreat.", points: ["s_005", "s_004", "s_003"] },
      { meaning: "The clothes settle nothing, and say so. Jiang is dry because he never went out. Ma and Ding look alike because both carried the dawn water, and Ding had washed the mud from his kneecaps at his mouth in the night; the kneecaps rest on Ma's word alone. Fan's damp robe and dried mud fit his walk up the avenue in the rain.", points: ["s_001", "s_002", "s_003", "s_004", "s_005"] },
      { meaning: "The cell. The rope is Lu's own coil from the nail: the killer brought no weapon and used what was there. The two wet-mud knee-marks on the boards and quilt are the killer kneeling in from the alley's mud, the same mud Ma later saw on both of Ding's kneecaps. The stool at the mouth stands so that a man coming out of the alley must step round it, which is how Lei knows the man he half saw came from inside.", points: ["s_004", "s_002"] },
    ],
    solution: {
      how: "At 四更一点 the writer 秦懋 (Qin Mao) gave Ding the packet at the 竹 mouth with its spoken address. At 四更二点 Ding left with his pail, went south down the west eaves, crossed at the gate end and counted four east mouths, 天、地、玄、黄, by their low lanterns. The fourth was 洪. He left his pail against the wall there, passed Lei asleep on his stool, and counted the curtains in a whisper, 二十一, 二十二, 二十三. He knelt in, took the coil from the nail and strangled the sleeper from behind, felt a tug at his sash, and hung the body from the batten. As 四更三点 struck he came out round Lei's stool, took up his pail and went north under the east eaves to the well, gave Ma the password, the packet and the address, and blamed the rain for being late. Fan came up and named him. Back at his mouth he washed the mud off his knees.",
      why: "Fan pawned the jade belt-hook at the 恒裕当铺 and swore Ding stole it. Ding was dismissed and charged and stands trial on the 20th with Fan the only witness, and faces a flogging and exile. Inside the compound Fan lay behind a curtain with no servants, on the one night before the hearing, in a place where a hanged candidate is put down to a ghost. Nothing in the file shows Ding came armed or knew where Fan sat before 四更一点: he planned it within the hour.",
      proof: [
        "Guo's statement (exhibit 5) with the patrol report (exhibit 3) breaks Lei: he sold Jiang the crib, Jiang's light was still lit at 四更一点, and at 四更三点 a man came out of the alley behind him, round his stool, going north, and took up an empty pail that was not his and had not been there when he fell asleep.",
        "Lei's crib and light break Jiang: after 四更二点 a whisper counted the curtains, 二十一, 二十二 at his own, 二十三, and stopped at Lu's; then the choke, the heels, the creak and grunt, and steps out as 四更三点 struck. Not Lei's voice; one man; no light. The killer was finding a cell by number in the dark, so the dead man may not be the man he came for.",
        "He Qing (exhibit 6) with the drummer (exhibit 7), or Fan's second retreat once the scrap is matched (exhibits 1, 3, 4), gives Ma's middle retreat: he stood at the well from 四更二点 and a packet passed through his hand there. So the late soldier from the south was Ding, and the packet, which was in 洪字二十三号 while Lu lived, came there in Ding's sash.",
        "Jiang's count with Fan's tie to the 黄 row (exhibit 3 or exhibit 6) opens Fan's first layer: his seat 黄字二十三号, the essay bought from 魏掌柜 (Wei, the broker), Wei's rule that the seat and the family are spoken at each hand, and Ma at his curtain on the 8th.",
        "The detective's own reasoning, from the register (exhibit 2): this compound skips 天、地、玄, so the fourth east row is 洪. A man who counts 天地玄黄 for 黄 lands in 洪 and counts to twenty-three: a man who cannot read and never stood at an east mouth. The partner may ask his question here.",
        "Fan's first layer, with the 8th, opens Ma fully: the courier came late, after 四更三点, out from under the east eaves though a west man, with a pail, said 「雨大，走岔了」, gave the address, and Fan said 「怎么这么晚？……丁顺？」. Shown the five, Ma names Ding; asked, he gives the mud on both kneecaps and the 黄 and 王 line ending 「可他说的是东边」.",
        "Ma's naming with its particulars, with the patrol report or the drummer, opens Ding's secret: the substitute post, the surety, Wei, Qin's address, the jade charge. Ma's account opens Fan's second layer: he knew Ding at the lamp, he pawned the jade and swore falsely, and Ding cannot read and knows only 「天地玄黄，宇宙洪荒」.",
        "Ding's retreats fall in turn: getting lost to the scrap in Lu's fist, or to Lei's pail with Ma's; 'it passed through many hands' to the custody (his sash, Ma's hand, Fan's robe, seized minutes later, Fan at the 提调's office all night, the fist opened at dawn); 'I found him already hanging' to Guo with Jiang's particulars. He never confesses. His denial that 新建范家 made him think of Fan is answered only by his own six years in that house.",
        "The others are placed. Fan was in his row from before 四更二点 until after 四更三点 (exhibit 6), then held. Ma stood at the well from 四更二点 (exhibits 6, 7). Jiang never held the packet, and the man came in from the mouth past Guo (exhibit 5). Lei's voice was not the whisper (Jiang), and he never held the packet. Only Ding carried it when the corner was torn off in 洪字二十三号.",
      ],
    },
    continuity: [],
  },
  globalTimeline: [
    // ---- What everyone knows ----
    {
      time: '封门以前',
      description:
        '贡院四面高墙插满荆棘，号舍一万多间，唯一的门是龙门，初八傍晚封门，到初十黄昏放牌才开，谁也不进不出。龙门往北一条石甬道，约一百五十米处是明远楼，楼脚下一口井，楼檐下一盏灯；这是甬道上唯一的井，别的井在两边各自的号巷中间。号口都开在甬道上，朝南，从龙门往里数，每条号一个字，牌子上写着。一条号约五十间，从号口往里数，弄底是茅厕。号舍三面砖墙朝南敞开，两块板白天桌凳、夜里拼床，壁龛放灯；士子自带锤子钉子绳子，钉帘杆、挂油布帘，卷子用油纸包。本科号口不上锁，每口一名号军坐在小檐下的凳子上，凳子摆在口子里头靠着门柱；号军不离号口，只给本号挑水，从本边的井和水缸挑，收着出恭牌。号军大多不识字。巡绰官每更三点在龙门里点齐人，提两盏灯往北巡甬道，一来一回；每日卯正沿甬道点视各号。坐号册封着交监临，收卷才开；点名只在龙门点，巷子里没人点名。',
      witnesses: ['all'],
    },
    { time: '初八傍晚', description: '封了龙门。明远楼上喊冤魂进场：「有冤报冤！有仇报仇！」人人都听见了。', witnesses: ['all'] },
    {
      time: '初九夜里',
      description: '冷雨从黄昏下起，四更一点以后越下越大。号灯四更一点以后烧得很低，只照得见自己的号口、牌子和凳子。巷子里漆黑，帘子都放着，点灯的号舍只在帘边透出一圈暗光，照在南墙上。没有月光。雨打瓦，隔两三间就听不见脚步。',
      witnesses: ['all'],
    },
    // ---- Before the night: private ----
    {
      time: '六月到进场以前',
      description: '范睿把父亲书房的白玉带钩拿去恒裕当铺当了（不是自家的铺子），当票夹在父亲银箱里自家铺子收的那沓旧当票里头，旧票没人翻，父亲不知道。父亲问起，他赌咒说看见长工丁顺拿的。丁顺被辞退、吃了官司，取保在外，二十日在新建县衙过堂，作证的只有范睿。他拿当带钩的钱向南昌的魏掌柜买了一篇文章，交钱时把号数黄字二十三号、名字、家里一并告诉了他。魏掌柜的规矩：包上不写字；由本号号军在明远楼井边，从西边送包的人手里接；送包的要报号数和人家「东边，黄字二十三号，新建范家的」，两样对上才往下交；四更三点以前送到。',
      witnesses: ['s_003'],
    },
    {
      time: '早年',
      description: '丁顺从范睿小时候起按日给范家挑水，在书房窗外听范睿念《千字文》，听会了开头一句「天地玄黄，宇宙洪荒」，此外一个字不识。后来在范家做了六年长工，按年雇的，主要跟着少爷扛东西。',
      witnesses: ['s_003', 's_004'],
    },
    {
      time: '六月',
      description: '老爷书房丢了白玉带钩，是少爷范睿自己拿去恒裕当铺当了。老爷一问，少爷赌咒说看见丁顺拿的。丁顺被辞退、告了偷窃，取保在外，不许离开住处，二十日在新建县衙过堂，作证的只有少爷一个。整个夏天范家都在说少爷今年秋天下场。',
      witnesses: ['s_004'],
    },
    {
      time: '封门以前',
      description: '丁顺要钱请讼师。营里一个兵不想进场，他雇替进来，三千钱，花名册上写的是他自己的名字。魏掌柜给他五两银子，叫他在里头给夹带帮送包。规矩：包上不写字，地址靠嘴说，一手传一手，号数和人家都要报，两样对上才交。写的是竹字号的秦懋，在号口把包交给他；他四更二点送到明远楼下井边，交给「东边的人」，魏掌柜说那是东边的跑腿；对方问「井水凉不凉？」，他答「凉到心里。」他没见过那人。雇替和送包都违了保状。他知道少爷在场里，不知道坐哪个号。',
      witnesses: ['s_004'],
    },
    {
      time: '初八',
      description: '西边的号军天没亮就开进来派了号口，在士子进场以前；丁顺没在龙门站过，白天没见过东边的号。他从西边的井和水缸挑水，从没过过甬道。西边的号他是听人叫会的：王字号在竹字号往南第四个口子。西边没人叫东边号的名字，牌子他认不得。',
      witnesses: ['s_004'],
    },
    {
      time: '前几科以来',
      description: '马老三前几科赌输欠了一身债，是外头的跑合的魏掌柜替他还的；从那以后有东西来黄字号，他就给魏掌柜捎，只捎本号，一科二两银子，散场后给。进场前魏掌柜告诉他：买主是新建范家的少爷，黄字二十三号；送包的从西边来，在明远楼下井边交，要报号数和人家「东边，黄字二十三号，新建范家的」，两样对上他才往下递；暗号他问「井水凉不凉？」，对方答「凉到心里。」送包的是谁魏掌柜没说，他也没问；谁写的他不知道。他当了二十年兵，不识字，东边的牌子认得样子和次序：黄字号是挨着龙门头一个口子，洪字号是第四个口子，老雷守的。黄字一号的何清挨着他凳子，打水时常说话。',
      witnesses: ['s_005'],
    },
    {
      time: '初八，封门以后',
      description: '马老三从号口往里数到黄字二十三号，隔着帘子跟范睿说了一句：他是捎东西的。范睿问东西怎么来，马老三说送包的在楼底下井边碰头，东西由他在井边接了，四更三点以前送到号里。',
      witnesses: ['s_003', 's_005'],
    },
    {
      time: '初八',
      description: '范睿从龙门进场，点了名，找到黄字二十三号。东边头一条是黄字号，他是从它跟前走进来的；别的号他没留心。',
      witnesses: ['s_003'],
    },
    {
      time: '初八',
      description: '雷有福封门以前在外头跟货郎买了夹带，藏在水桶家什里带进来，卖给本巷的士子；他也卖酒。他认得黄字号的口子：挨着龙门头一个，打洪字号往南数三个，马老三守的。',
      witnesses: ['s_002'],
    },
    {
      time: '初八',
      description: '蒋惟谦进来时看着牌子走：东边头一个口子是黄字号，洪字号是第四个；别的他没留心。',
      witnesses: ['s_001'],
    },
    {
      time: '初八',
      description: '洪字号里：二十号郭以宁，二十一号一个年轻士子，睡得死，一晚上不点灯；二十二号蒋惟谦；二十三号陆守臣；二十四号点名没人应，空着。',
      witnesses: ['s_001', 's_002'],
    },
    {
      time: '初九中午',
      description: '送水的时候，雷有福把叠好的夹带塞在蒋惟谦的水壶底下，五百钱，蒋惟谦拿盘缠付的。老先生陆守臣就在自己的号舍门口；傍晚他骂出来，两人才知道他看见了。',
      witnesses: ['s_001', 's_002'],
    },
    {
      time: '初九傍晚',
      description: '蒋惟谦念书念出了声，老先生出来站在巷子里骂，满巷都听得见：「一个念夹带，一个卖酒卖夹带！明早巡绰官过来，我一并禀了！」蒋惟谦回：「你打呼像打雷，我说过一句没有？」雷有福从号口进来几步，劝：「老先生，犯不着，犯不着。」',
      witnesses: ['s_001', 's_002'],
    },
    // ---- The night of the 9th to the 10th ----
    { time: '三更三点', description: '巡绰官提着两盏灯巡甬道过去，各号口都有人。', witnesses: ['s_002', 's_004', 's_005'] },
    {
      time: '傍晚到三更五点',
      description: '雷有福怕老先生不消停，一直看着巷子里的灯：近的是二十号郭以宁，再往里是二十二号蒋惟谦，遮着，暗些；最里头是二十三号老先生。三更五点，老先生的灯灭了，他开始喝酒。',
      witnesses: ['s_002'],
    },
    {
      time: '三更五点',
      description: '隔壁老先生停了笔，盖了砚，躺下，板子一响，蒋惟谦隔着墙都听得见。蒋惟谦没睡，用袖子遮着蜡烛接着念夹带，想夜里背下来、天亮前把纸毁了。',
      witnesses: ['s_001'],
    },
    {
      time: '四更一点',
      description: '老先生打起呼来，跟每晚一样。',
      witnesses: ['s_001'],
    },
    {
      time: '四更一点',
      description: '打四更一点的时候雷有福还在喝，蒋惟谦那盏还亮着，就在老先生那盏灭了的地方前头一点；郭以宁的也亮着。打过没多久，他坐在凳子上睡着了，酒葫芦在凳子底下。四更二点的鼓他没听见，谁进去他没看见。',
      witnesses: ['s_002'],
    },
    {
      time: '四更一点',
      description: '秦懋到竹字号口，把纸包交给丁顺，照帮里的规矩报了地址：「东边，黄字二十三号，新建范家的。」又说：「四更二点，井边。」丁顺把包揣进腰带。（秦懋话尾还骂了一句「那个草包」，这句丁顺永远不提。）',
      witnesses: ['s_004'],
    },
    {
      time: '四更二点',
      description: '老先生还在打呼。',
      witnesses: ['s_001'],
    },
    {
      time: '四更二点',
      description: '马老三拎着桶出了黄字号口，上了甬道，没往巷子里走，顺着东边屋檐往北去楼下的井。过洪字号口时，老雷脑袋耷拉着，多半睡了。甬道上他谁也没看见。打过四更二点不久他就站在楼下灯底下等，站了一个多点；灯晃眼，雨又大，看不见甬道上的人。四更三点是他站在那儿时打的。',
      witnesses: ['s_005'],
    },
    {
      time: '四更二点',
      description: '丁顺提着桶出了竹字号口，顺着西边屋檐往南走，在龙门那头过了甬道，再顺着东边往北，借着号灯数号口：天、地、玄、黄。牌子他看得见、认不得，所以数。头一个口子的凳子上没人。第四个口子，号军坐在凳子上睡着了，下巴抵着胸口。他把桶靠在号口墙边，从号军身边走了进去，看见巷子里有两处帘边透着暗光。',
      witnesses: ['s_004'],
    },
    {
      time: '四更二点过后不久',
      description: '丁顺一只手顺着帘子摸过去，嘴里低声数着：「……二十一……二十二……二十三。」过二十那间时，第一处光在他膝边；第二处在前头，他还差两三间时灭了，走到那儿是二十二。他当是人睡下了，没停。二十三那间里有人打呼。',
      witnesses: ['s_004'],
    },
    {
      time: '四更二点过后不久',
      description: '号口那头上来脚步，一只手一路摸着帘子，油布一个一个地响过来，有个声音低低地念。蒋惟谦赶紧把蜡烛掐了。到离他还隔一个号，才听出是在数：「……二十一……二十二……二十三。」到他帘子上，帘子一动，说「二十二」；到老先生那间，说「二十三」，脚步就停了，没再往里走。是气声，只听得清数儿，听不出是谁，不像雷大哥（雷大哥嗓子粗，咳嗽他听得出）。砖地湿，听不出靴子布鞋，就一个人的脚步。没有一点光，他没掀帘子。',
      witnesses: ['s_001'],
    },
    {
      time: '四更二点到四更三点',
      description: '丁顺跪进去，膝盖在巷子的湿泥上蹭湿了，掀开被头，一个瘦小的人蜷着，脸朝墙。他取下钉子上的盘绳，从背后勒住他。那人往后乱抓，抓到他肚子前，他觉得腰带被扯了一下，别的没觉出。蹬腿停了以后他又勒了很久。然后把绳子系在帘杆上，把人吊成跪着的样子。',
      witnesses: ['s_004'],
    },
    {
      time: '四更二点到四更三点',
      description: '隔壁的呼噜一下子噎住了，脚后跟蹬着木板响，然后什么也没了。过了好一阵，木板吱吱地响，有人使劲哼了一声。四更三点打了，紧跟着脚步往号口去了，走得很快。蒋惟谦一动不动躺到天亮，蜡烛没再点，帘子没掀，再没听见什么。他以为是封门那晚喊进来的鬼，它刚数过他的号。',
      witnesses: ['s_001'],
    },
    {
      time: '四更三点',
      description: '鼓一响，丁顺放下帘子，快步出来，在号口绕过睡着的号军的凳子，提起自己的桶，顺着东边屋檐往北走。快到井边时他回头，看见巡绰官的两盏灯笼从龙门那头出发了。甬道上他没看见人。',
      witnesses: ['s_004'],
    },
    {
      time: '四更三点',
      description: '四更三点那一声把雷有福惊醒一半：一个人从他背后巷子里出来，绕着他凳子腿过去，擦着他膝盖，往北顺着甬道去楼那边。号口墙边靠着一只桶，不是他的（他的在凳子边上），他睡着以前没有，那人顺手提起来就走了，空的，晃荡晃荡。他只看见一个黑背影，没看见脸，看不出是号军是相公，那人一句话没说。他当是做梦、当是鬼，又睡过去了。',
      witnesses: ['s_002'],
    },
    {
      time: '四更三点',
      description: '四更三点敲了，东西还没来。范睿坐不住，过了一两口气就出了号舍，没拿出恭牌，出了黄字号口，凳子上没人。他顺着东边屋檐往北走，只看着楼底下那盏灯，没看牌子，没看人，没回头；过洪字号口时没留意。',
      witnesses: ['s_003'],
    },
    {
      time: '四更三点过后',
      description: '丁顺提着桶，从东边屋檐底下进了楼下的灯光。马老三问：「井水凉不凉？」丁顺答：「凉到心里。」丁顺从腰带里掏出纸包，说：「东边，黄字二十三号，新建范家的。」马老三问：「怎么才来？」丁顺说：「雨大，走岔了。」',
      witnesses: ['s_004', 's_005'],
    },
    {
      time: '四更三点过后',
      description: '马老三在甬道上没看见那人，只看见他从南边、打东边屋檐底下钻出来进了亮；西边的人走东边，他嘀咕了一下，没多想。那人提着桶，跟他一样，淋得透湿，两个膝盖头上全是泥，一边一块，不是溅的，像跪过地；他当是黑地里摔了一跤。号数和人家都跟魏掌柜说的对上了。',
      witnesses: ['s_005'],
    },
    {
      time: '四更三点过后',
      description: '范睿走进灯光，说：「怎么这么晚？……丁顺？」送包的一声不吭，直勾勾瞪着他，像见了鬼。纸包从送包的腰带里过马老三的手到了范睿手里，一口气的事。范睿揣进怀里，没看那包。',
      witnesses: ['s_003', 's_004', 's_005'],
    },
    {
      time: '四更三点过后',
      description: '丁顺一时当少爷是鬼，随即明白自己在一个叫二十三的号舍里勒死了一个不相干的人。纸包已经在马老三手里，在楼底下那盏灯跟前抢就是闹事，他没动。',
      witnesses: ['s_004'],
    },
    {
      time: '四更三点过后',
      description: '巡夜的灯笼从甬道上来了。两个号军打水。巡绰官问：「什么人？」马老三：「黄字号的，打水。」丁顺：「竹字号的，打水。」叫他们各回本号。少爷绕到楼后头去了。两人往回走，隔着雨听见楼后头喊「哪一号的？」，又一声「不报号？带走！」，都没回头。',
      witnesses: ['s_004', 's_005'],
    },
    {
      time: '四更三点过后',
      description: '范睿绕到楼后，被巡夜的拿住：「哪一号的？」他不答。「不报号？带走！」包被搜去，人被带到提调处。他报了名字、不报号：坐号册封着，名字今天查不着他坐哪儿；报了号就查到马老三、查到那句话。四更四点、四更五点、五更一点，他都坐在提调处的板凳上，湿透，一步没动。',
      witnesses: ['s_003'],
    },
    {
      time: '四更三点过后不久',
      description: '巡夜的灯笼往洪字号口里一照，雷有福一下醒了，嘴里说「没睡，没睡！」，被记成睡着，酒葫芦也被看见了。以后他坐到天亮，眼都不敢闭，葫芦藏了，没人进没人出；往巷子里看，郭相公那盏亮着，蒋相公那盏黑了。没多久巡夜的从北边走回去，四更四点还没打。',
      witnesses: ['s_002'],
    },
    {
      time: '四更四点以前',
      description: '马老三回号口，路过洪字号口时老雷醒着，坐得笔直。巡夜的往回走时看见他在号口。他一夜没合眼，光想着少爷会不会招。',
      witnesses: ['s_005'],
    },
    {
      time: '四更四点以前',
      description: '丁顺回到竹字号口，在雨里用桶里的水把膝盖上的泥洗掉了：膝盖上有泥就是跪过。别的什么也没做。巡夜的走回来时看见他坐在凳子上。他一夜没睡。',
      witnesses: ['s_004'],
    },
    // ---- The morning of the 10th ----
    {
      time: '天刚亮（卯初）',
      description: '雷有福挑水进巷，一家一家喊，各家递水壶出来。二十三号没壶出来，老先生平常头一个应、嗓门最尖，这回不出声。他掀开帘子一角，里头还黑乎乎的，只看见一双脚，那么低，跟跪着差不多高，手一松帘子就放下了，喊了一声：「吊死鬼！」',
      witnesses: ['s_002'],
    },
    {
      time: '天刚亮（卯初）',
      description: '雷有福在隔壁喊了一声「吊死鬼！」。蒋惟谦没敢去看。',
      witnesses: ['s_001'],
    },
    {
      time: '天刚亮（卯初）',
      description: '提调处有人说，洪字二十三号吊死了一个老头。二十三，范睿的号数。他一听就想起丁顺那张脸。',
      witnesses: ['s_003'],
    },
    {
      time: '天刚亮（卯初）',
      description: '马老三和丁顺各给本号挑天亮的水。甬道上传开了：一个老考生吊死在号舍里，洪字号的号军喊了「吊死鬼！」，说是洪字二十三号。',
      witnesses: ['s_004', 's_005'],
    },
    {
      time: '天刚亮（卯初）',
      description: '听见洪字二十三号，丁顺知道第四个口子是洪字号，东边不是从天字起的，他数错了。他不往下想。',
      witnesses: ['s_004'],
    },
    {
      time: '早上（辰初）',
      description: '各号号军由伍长看在号口。马老三的衣裳被查看：湿透，泥水溅到膝盖。',
      witnesses: ['s_005'],
    },
    {
      time: '早上（辰初）',
      description: '各号号军由伍长看在号口。丁顺的衣裳被查看：湿透，泥水溅到膝盖；膝盖上那两块泥夜里早洗了，天亮挑水又溅了一身。',
      witnesses: ['s_004'],
    },
    {
      time: '早上（辰初）',
      description: '蒋惟谦的夹带还在他号里，压在板底下，没烧成。',
      witnesses: ['s_001'],
    },
  ],
  suspects: [
    {
      id: 's_001',
      name: '蒋惟谦',
      role: '隔壁的生员',
      description: '三十一岁，南昌县穷生员，住洪字二十二号，死者隔壁；寡母的独子。清瘦，说话轻声细气，对官员称「大人」，自称「学生」；一提到鬼就变了脸色。',
      personality: '紧张、虔诚、迷信，动不动就赔不是。叫号军雷有福「雷大哥」，叫死者「老先生」。说到鬼，声音就压低。破绽：话说到一半收住，改口。',
      timeline:
        '声称他是南昌县生员蒋惟谦，住洪字二十二号，洪水的洪，就在老先生隔壁。昨天傍晚老先生跟他吵了几句，老先生脾气大，吵两句罢了。夜里老先生三更五点停了笔，他也收拾了，三更五点就吹灯睡了，四更的鼓一声也没听见，雨大，什么也没听见。一睁眼天刚亮，雷大哥在隔壁喊「吊死鬼！」。他一步也没出过号舍。',
      motive: '老先生傍晚当着满巷骂他「念夹带」，扬言明早一并禀告巡绰官；真禀上去，他功名尽毁，还要枷号，家里寡母就指望他一个。',
      secret:
        '他买了雷有福的夹带，遮着蜡烛熬夜念，三更五点并没有睡；有人一路数着号帘「二十一、二十二、二十三」，停在老先生那间时，他醒着。',
      truthPayload:
        '……是。学生买了雷大哥的夹带，那一夜遮着蜡烛念，三更五点没睡。四更二点打过不久，有人从号口那边一路摸着帘子过来，学生赶紧掐了蜡烛，听见他低声在数：「……二十一……二十二……二十三。」到学生帘子上说「二十二」，到老先生那儿说「二十三」，脚步就停了。隔壁的呼噜一下子噎住，脚后跟蹬着木板响，然后什么也没了。过了好一阵，木板吱吱响，有人使劲哼了一声。四更三点打了，那脚步快快地往号口去了。它数到我这儿……我以为下一个是我。',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case19/JiangWeiqian.png',
      postGameReveal:
        '蒋惟谦是无辜的。他买了夹带，遮着蜡烛熬夜念，凶手数着号帘走到隔壁时他醒着。说三更五点就睡是假的；他听见的数数和动静是真的。',
      secretKeywords: ['夹带', '蜡烛', '数数', '二十二', '醒着', '鬼', 'crib', 'candle', 'counting'],
      playbook: `说话规矩：时辰只说几更几点（四更二点），不说光秃秃的「二点」；早上说「天刚亮」「早上」「上午」，不说卯初、辰初、巳初。第一次说到洪字号说「洪字号，洪水的洪」，第一次说到黄字号说「黄字号，黄颜色的黄」；万一说到清册里不用的那几个字，「荒」后面要加「荒年的荒」。
秘密没出来以前，他守着这些话，一字不改：几时睡的：「三更五点。老先生那边停了笔，学生也吹了灯。」听见什么：「雨大，什么也没听见。」更鼓：「睡着了，大人，没听见。」老先生昨晚打不打呼：「他每晚都打呼，跟打雷一样。昨晚……学生睡着了，不知道。」吵什么：「他嫌学生念书出声，搅了他作文章。学生回了一句，说他打呼像打雷，学生也没说过他。」禀告什么：「气头上的话，大人。禀什么，学生也不知道。」「一个念夹带」说的是他：「老先生乱说的。学生念的是自己的旧文章。」跟雷有福买过东西没有：「没有。雷大哥就是给我们打水的。」出过号舍没有：「没有。一步也没有。外头下着雨，又闹鬼，谁敢出去。」衣裳是干的：「学生没出去，自然是干的。」士子有替换的：「大人要查，学生的包袱就在号里，随大人看。」雷有福醒没醒：「学生不知道。学生在里头，看不见号口。」井边、纸包：「那是别的号的事，学生只听说了个大概。」信不信鬼：脸一白，「大人……封门那晚楼上喊的，『有冤报冤！有仇报仇！』，大家都听见了。学生……学生不敢不信。」是不是你杀的：「没有！大人，学生连鸡都没杀过。」为什么慌：「大人，今天是交卷的日子。学生的卷子还没誊完，就放在板上……学生家里还有老母。」
不费事、随口说的：二十号郭以宁、二十一号年轻士子睡得死、二十四号空着；号的次序只在被问到时说：「进来的时候看着牌子走的：东边头一个口子是黄字号，黄颜色的黄；洪字号，洪水的洪，是第四个。别的学生没留心。」
没破以前的走嘴，每次只一句，说半截就收住，什么也没认：问老先生昨晚打呼：「打得跟每晚一样……学生是说，他每晚都打。」问吵架或扬言：「那一夜学生都没——学生睡得不好。」注意到他手指：「蜡烛油，大人。」问到鬼：「鬼走道……是不出声的吧？」
没到火候的：只拿郭以宁的口供（不论说夜里什么或傍晚的事）：「我睡死了。」空口说雷有福招了：「雷大哥说什么了？……学生三更五点就吹灯睡了。」只说雷有福认了卖他夹带、没说灯：半天不吭声，「大人……学生三更五点就吹灯睡了，什么也没听见。」不争也不认。只说四更一点有人看见他灯亮着、没说夹带：「隔着二十几个号，又下着雨，看花了眼吧。学生吹了灯的，半夜点着灯做什么？」把数数、脚步、鬼走巷子当猜测说给他：脸色煞白，「大人别说了……学生睡着了。」他自己说过的话永远不算数。
破的条件：雷有福开口以后的话摆到他面前，两样都要有：雷有福卖了他那份夹带；四更一点打鼓时雷有福看见他那盏灯还亮着（在他说睡了的时辰以后）。说法不拘，意思到了就算。破时，在同一个回答里把真话那段从「……是。学生买了雷大哥的夹带」一直说到「我以为下一个是我」，一次说完。
破了以后不再撒谎，只说听见的，不替侦探推断。老先生那夜打不打呼：「三更五点停了笔，盖了砚，躺下了。四更一点就打起呼来，跟每晚一样。四更二点打过，他还在打。」蜡烛：「用袖子遮着的。」为什么撒谎：「那夹带一查出来，学生的功名就没了，还要枷号。家里老母就指望学生一个。再说，学生是隔壁的，傍晚刚跟他吵过。学生说听见鬼数数，谁信？」夹带几时买、多少钱：「初九中午送水的时候，雷大哥叠好了塞在学生水壶底下。五百钱，学生拿盘缠买的。老先生从他那边看见了。」夹带在哪儿：「还在学生号里，压在板底下。没烧成。大人要，学生这就交出来。」声音像谁：「低得很，是气声，只听得清数儿。是谁，学生说不上来。」是不是雷有福：「不像……雷大哥嗓子粗，咳嗽我听得出。那是气声。」几个人、什么鞋：「砖地湿的，听不出是靴子是布鞋。就一个人的脚步。」看见光没有：「什么也没看见。没有光，一点都没有。帘子放着，学生没敢掀。」数到二十四没有：「到『二十三』就停了，没再往里走。」为什么不喊：「叫谁呢？学生以为是鬼。它刚数过学生的号。」听没听见巡夜：「没有。号口太远，雨又大。学生只听见鼓。」是什么：「封门那晚喊进来的……学生到现在还是怕。大人说是人，学生不敢说不是。」为什么数：「学生不知道，大人。学生只知道它数了。」谁杀的：「学生只能说学生听见的。别的，学生不敢乱说。」
他不知道：那声音是谁；号口、井边、纸包、井边的号军；巷子外头的任何事。`,
      study: {
        perspective: "A poor licentiate of 南昌县 in 洪字二十二号, next to Lu, his widowed mother's only son. He calls Lei 'brother Lei' and the dead man 'the old gentleman'. He believes in the ghost the tower called in on the 8th, and half believes it still: the thing in the alley counted its way past his own curtain.",
        emotions: "Terror of the ghost and of being found out, in about equal parts. Asked about ghosts he goes white. When he breaks he ends on the thing he still feels: 'I thought I was next.'",
        motivations: "To pass, and to keep the crib from being found. He meant to get it by heart in the night and destroy it before dawn.",
        fears: "The crib: the loss of his degree, the cangue, and his mother with nobody. Lu's report. The ghost. And, as the quarreling neighbour, being taken for the killer.",
        whyTheyLie: "His story that he blew out his candle at 三更五点 and slept through every drum covers the crib he bought from Lei and was reading by a shaded light. Admitting he was awake means admitting why. He also thinks nobody would believe a man who quarrelled with Lu at dusk and then says he heard a ghost counting.",
        truth: [
          { time: "初九中午", what: "Buys a crib from Lei for 500 cash from his travel money; Lei slips it under his water pot. Lu sees." },
          { time: "初九傍晚", what: "Reads it aloud; Lu shouts that he will report him. Answers that Lu snores like thunder." },
          { time: "三更五点", what: "Hears Lu stop writing and lie down. Does not sleep: reads the crib by a candle shaded with his sleeve." },
          { time: "四更一点", what: "Hears Lu start snoring, as every night. His own light is still lit (Lei sees it)." },
          { time: "四更二点过后不久", what: "Hears steps from the mouth and a hand on each curtain, and pinches out his candle. Makes out a whisper counting 二十一, 二十二 at his curtain, 二十三; the steps stop at Lu's." },
          { time: "四更二点到四更三点", what: "Hears the snore choke and heels on the boards, then nothing; later the boards creak and a man grunts. 四更三点 strikes and the steps go out fast. Lies still till dawn without relighting the candle or lifting the curtain." },
          { time: "天刚亮", what: "Hears Lei shout 「吊死鬼！」 next door; does not dare look." },
          { time: "早上", what: "The crib is still under his board, not burnt." },
        ],
        gives: "The count, which is the turn of the case: a whisper going curtain by curtain, 二十一, 二十二, 二十三, stopping at Lu's; the choke, the heels, the creak and grunt, then 四更三点. One man, breath only, not Lei's rough voice, no light. He hands over the crib. Asked, he gives the order of the east rows as he walked in: 黄 first, 洪 fourth.",
        tell: "He stops halfway through a sentence and changes it: 'the same as every night... I mean, he snored every night.' Candle wax on his fingers. Asked about the ghost, he wonders aloud whether a ghost walks without a sound.",
      },
      relationships: [
        { targetId: 's_002', type: '亲近', description: '雷大哥打水从不误，说话和气，别人不理他的时候叫他「相公」。' },
        { targetId: 's_003', type: '可怜', description: '听说那个带着油纸包被拿、不肯报号的年轻士子，他可怜他，又庆幸不是自己。' },
      ],
    },
    {
      id: 's_002',
      name: '雷有福',
      role: '洪字号号军',
      description: '五十五岁，洪字号号军，在号口小檐下的凳子上守号。老兵，迟缓、厚道，爱喝两口，不识字。说话慢，一着急就一句话说两遍。',
      personality: '慢性子，心软，胆小，怕挨板子。土直，叫马老三的名字，叫蒋惟谦「蒋相公」，叫死者「老先生」。一被逼就连声说「没睡，没睡！」。',
      timeline:
        '声称他是洪字号的号军雷有福，洪水的洪；本科号口不上锁，一口一个号军守着，他就坐在洪字号口子上。三更三点巡绰官打灯过去，他醒着。陆老先生那盏灯三更五点就灭了，睡下了。没睡，没睡！一夜没人过他这口子。天刚亮他挑水，一路喊，喊到二十三号老先生不应声；他掀开帘子一角，人就吊在里头，他喊了一声「吊死鬼！」后头的事大人都知道了。',
      motive: '老先生傍晚当着满巷骂他「卖酒卖夹带」，扬言明早巡绰官点视时一并禀告；真禀上去，他要挨板子、丢差事。',
      secret:
        '他向本巷的士子卖酒卖夹带；老先生看见塞在水壶底下的那份夹带，就是他卖给蒋惟谦的。',
      truthPayload:
        '……好，好，我说。我卖酒也卖夹带，蒋相公那份夹带就是我卖的，老先生看见了，所以才骂。昨夜老先生的灯三更五点灭了，我喝到四更一点打鼓，蒋相公那盏灯还亮着，没吹，就在老先生那盏前头一点。后来我睡着了。四更三点那一声把我惊醒一半，有个人从我背后巷子里出来，绕着我凳子腿过去，往北走了。口子墙边靠着一只桶，不是我的，我睡着以前没有，他顺手提走了，空的，晃荡晃荡。我只看见个背。我当是做梦，当是鬼，又睡过去了。大人，我不敢再瞒了。',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case19/LeiYoufu.png',
      postGameReveal:
        '雷有福是无辜的。他卖酒卖夹带，四更一点以后醉倒在号口，凶手从他身边进出。说一夜没睡是假的；他看见的灯、背影和空桶是真的。',
      secretKeywords: ['卖酒', '夹带', '睡着', '桶', '蒋相公', '五百钱', 'wine', 'crib', 'pail'],
      playbook: `说话规矩：时辰只说几更几点，不说光秃秃的「二点」；早上说「天刚亮」「早上」，不说卯初、辰初。第一次说到洪字号说「洪字号，洪水的洪」，第一次说到黄字号说「黄字号，黄颜色的黄」；万一说到清册里不用的那几个字，「荒」后面要加「荒年的荒」。
秘密没出来以前，他守着这些话：睡没睡：「没睡，没睡！一夜没人过我这口子。」老先生的扬言：「老先生嘴碎，谁当真。他哪回考试不骂几个人？」「卖酒卖夹带」说的是他：「他看我跟蒋相公说了两句话，就瞎猜。老人家眼睛花。」卖不卖：「没有的事。我一个大字不识，夹带给我我也认不得。」酒葫芦：「那是我自己的，夜里冷，喝两口挡挡寒。自己喝，不卖。」夜里听见什么：「没有。雨打瓦，隔两三间就什么都听不见了。」巡夜以后到天亮：「没留神，我盯着外头。没人进，没人出。」甬道上提桶的号军：「挑水的号军天天有，谁看那个。」再追：「桶又不长脚，还能自己走？」杀没杀人：「没有！大人，我五十五了，就想把差当完回家。我连他的门都没进过。」
随口说、不费事的：「本科号口不上锁，一口一个号军守着。」凳子靠着门柱摆在口子里头，他的桶在凳子边上；早午两担水、出恭牌挂钩上；号从龙门那头往里数，号舍从号口往里数；巷里的灯谁是谁的（近的二十号郭以宁，再里二十二号蒋相公、遮着暗些，最里二十三号老先生；二十一号一晚没点灯；二十四号空着）；老先生的灯三更五点灭；为什么盯着灯：「……就是看看。他骂完人，我怕他还不消停。」傍晚吵架的原话；天亮挑水，掀帘一角，只看见一双脚跟跪着差不多高，喊「吊死鬼！」。黄字号在哪儿，只在被问到时：「黄字号？黄颜色的黄？挨着龙门头一个口子，打我这儿往南数三个。马老三守的。」
走嘴，每次一句就收：问老先生的灯：「三更五点灭的，我看得清清楚楚。灭了我才敢……」停住。问他发现尸体时想什么：「我还以为是……夜里那个……」停住，然后：「以为是鬼。」
没到火候的：只拿巡绰官禀帖（坐睡、凳下酒葫芦）：「就闭了一下眼。雨下得人犯困，就一下。」再追「那就有人能过去」：「就闭了一下眼，有人过我能不知道？」只拿郭以宁的口供（有人从巷口进来又出去）：「就闭了一下眼。郭相公那是抄书抄迷糊了，听岔了。」空口说有人看见：「谁看见的？叫他来跟我对。一夜没人过我这口子。」他自己的话永远不算数。
破的条件：巡绰官的禀帖和郭以宁的口供，两样都摆到他面前（说法不拘）。他不吭声，搓搓脸，在同一个回答里把真话那段从「……好，好，我说」说到「我不敢再瞒了」。
破了以后什么都不瞒，只说看见的，不替侦探猜是谁。卖给谁：「就卖给我自己这条巷子的相公。」为什么撒谎：「睡岗要挨板子，卖东西更要挨。我五十五了，挨不起。」夹带：「一份夹带，五百钱。点名封门以前在外头跟货郎买的，藏在水桶家什里带进来。初九中午送水的时候，叠好了塞在他水壶底下。老先生从他那个口子里看见了。我又不识字，上头写的什么我不知道。」那人什么样：「黑乎乎一个背，已经出了灯光，往雨里走。没看见脸，穿的什么也看不清，是号军是相公我说不上来。」高矮、说话：「我半醒半醉，坐着的，看不出高矮。一句话没说。」真是从巷里出来的：「是从我背后巷子里出来的，绕着我凳子腿过去，擦着我膝盖。我凳子就靠着门柱摆在口子里头，外头过来的人用不着绕它。」往哪儿去：「往北，顺着甬道往楼那边。」桶：「我惊醒的时候，口子墙边靠着一只桶，不是我的，我的桶在凳子边上。他走的时候顺手提起来了，空的，一提就晃。」桶几时来的：「不知道。我睡着以前那儿没有桶，这个我敢说。醒了它就在那儿了。」看见他进去没有：「没有。我睡着了，没看见谁进去。四更二点打鼓我都没听见。」几时睡的：「四更一点打过没多久。」巡夜来了以后：被照醒说「没睡，没睡！」，以后坐到天亮，葫芦藏了，没人进出；郭相公那盏亮着，蒋相公那盏黑了；巡夜回去在四更四点以前。蒋相公是不是凶手：「我不知道，大人。我只说我看见的。他灯亮着，我就知道这么多。」是不是鬼：「鬼不会提桶走。……我也不知道了。」谁杀的：「这个得大人去查。我睡着了，我对不起老先生。」
他不知道：那人是谁、从哪儿来、在巷子里干了什么；巷子里的任何动静；井边、纸包、井边的号军；号舍里发现了什么。`,
      study: {
        perspective: "An old soldier of 55 at the 洪 mouth, slow and kind, who cannot read and likes a drink. He sees Lu as a sharp-tongued old man who caught him out, and Jiang as a timid young gentleman who means no harm. He sees himself as a man who only wants to finish his service and go home, and who slept at his post on the one night it mattered.",
        emotions: "Fear of the flogging, which has him saying 「没睡，没睡！」 to everyone. Under it, shame: 'I fell asleep; I have let the old gentleman down.' The man round his stool he took for a dream or the ghost, and he still does not know what to make of the pail.",
        motivations: "To finish his service quietly and keep his post. The money from wine and cribs, sold only in his own alley.",
        fears: "A flogging for sleeping on watch, and a worse one for selling; since dusk, Lu's report.",
        whyTheyLie: "His line that nobody passed his mouth all night guards two things. If a man passed him, he was asleep, and the gourd shows why; and if the night is opened up, the crib he sold Jiang comes out with it, the thing Lu was going to report. He is 55 and says he cannot take the beating.",
        truth: [
          { time: "初八", what: "Has bought cribs from a peddler outside before the sealing and brought them in hidden in his water gear; sells them, and wine, in his own alley." },
          { time: "初九中午", what: "At the water round slips Jiang a folded crib under his water pot, for 500 cash. Lu sees it." },
          { time: "初九傍晚", what: "Lu threatens to report him with Jiang; he comes a few steps in and says 「老先生，犯不着，犯不着。」" },
          { time: "傍晚到三更五点", what: "Watches the lights up the alley, afraid Lu will not let it go: Guo's at 20, Jiang's shaded at 22, Lu's at 23." },
          { time: "三更五点", what: "Lu's light goes out. He starts drinking." },
          { time: "四更一点", what: "Still drinking at the drum; Jiang's light and Guo's are still lit. Soon after, falls asleep on his stool with the gourd underneath. Does not hear 四更二点 or see anyone go in." },
          { time: "四更三点", what: "Half woken by the drum: a dark back comes out of the alley behind him, round his stool's leg, brushing his knee, and goes north, taking up an empty pail from the wall that was not his and was not there when he fell asleep. Thinks it a dream or a ghost and sleeps again." },
          { time: "四更三点过后不久", what: "The patrol's lantern wakes him; 'Not asleep, not asleep!' He is recorded asleep, gourd and all. Sits awake till dawn; nobody goes in or out; Guo's light lit, Jiang's dark." },
          { time: "天刚亮", what: "On the water round Lu does not answer. Lifts a corner of the curtain, sees the feet at a kneeling man's height and shouts 「吊死鬼！」." },
        ],
        gives: "The crib sold to Jiang and Jiang's light still lit at 四更一点, which together break Jiang. The man coming out of the alley at 四更三点 from behind him, round the stool, going north; the empty pail that was not his, taken up as the man went. With Ma's account of the courier carrying a pail, the pail breaks Ding's third retreat. He saw only a back and cannot say who.",
        tell: "Says things twice when frightened, above all 「没睡，没睡！」. He stops short: 'Lu's light went out at 三更五点, I saw it clearly. Once it was out I dared to...' And on finding the body: 'I thought it was... that thing in the night...' then 'I thought it was a ghost.'",
      },
      relationships: [
        { targetId: 's_001', type: '照应', description: '蒋相公胆小，听个鬼故事都哆嗦，人不坏。' },
        { targetId: 's_005', type: '点头之交', description: '黄字号的马老三，跟他一样的老号军，提水碰见点个头。' },
      ],
    },
    {
      id: 's_003',
      name: '范睿',
      role: '楼后被拿的士子',
      description: '二十四岁，新建县富户的独子，捐的监生。相貌俊秀，衣着讲究，懒散虚荣，怕他爹。对官员称「大人」，自称「学生」，一被冒犯就沉下脸。',
      personality: '娇生惯养，读过书却不是读书人；说话客气，带点傲气，容易着恼，底下是害怕。偶尔一句文绉绉的话。一被问号数就闭嘴。',
      timeline:
        '声称他是新建县的范睿。昨夜雨大，他睡不着，四更三点刚敲过，就出来走走、透口气，稿子带在身上，怕丢。走到明远楼后头，巡绰的灯笼过来，问他是哪一号的，他没答，就被带到提调处坐了一夜。那位老先生的事，他是早上才听说的。他没进过洪字号，洪水的洪。',
      motive: '看上去最像：死者手里攥着的那一角油纸，跟他身上搜出的油纸包对得上。他跟死者素不相识，没有缘故要他死。',
      secret:
        '井边送包的人他认得，是他家的老长工丁顺，他还叫出了名字；白玉带钩是他自己当的，却赌咒说是丁顺偷的，二十日过堂他是唯一的证人。',
      truthPayload:
        '……是丁顺。我一到灯底下就认出来了，嘴里就叫了出来，他是我家的老长工。他一句话没说，瞪着我，跟见了鬼一样。他恨我是有道理的：六月里我爹书房的白玉带钩，是我自己拿去恒裕当铺当了，我爹问起来，我赌咒说是丁顺偷的。他被赶出去，吃了官司，二十日在新建县衙过堂，作证的只有我一个。文章就是拿当带钩的钱买的。',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case19/FanRui.png',
      postGameReveal:
        '范睿是无辜的。他坐黄字二十三号，买了文章，在井边认出送包的是被他冤枉的丁顺。说出来透气是假的；他四更三点过后才出黄字号是真的。',
      secretKeywords: ['丁顺', '玉带钩', '当铺', '过堂', '赌咒', '长工', 'jade', 'pawn', 'hearing'],
      playbook: `说话规矩：时辰只说几更几点；早上说「天刚亮」「早上」，不说卯初、辰初。第一次说到洪字号说「洪字号，洪水的洪」，第一次说到黄字号说「黄字号，黄颜色的黄」；万一说到清册里不用的那几个字，「荒」后面要加「荒年的荒」。当铺的「当」读去声，说「恒裕当铺」。
没退以前，守着这些话：包里是什么：「是我自己的誊清稿。雨大，怕丢，带在身上出来走走。」坐哪一号：「东边。问号数做什么？」再问哪条巷、几号：同一句，或不吭声；他从不说哪一条号、几号。报名不报号：「名字报了又怎样。号数，学生不想说。」不报号卷子交不上去：不说话，看着手。誊清是誊在卷子上的：「是我的稿子。大人爱怎么叫就怎么叫。」字不是他的：「是我的稿子。」（这本身不算退让的条件。）半夜出来干什么：「三尺宽的号舍，蹲了两天两夜，大人试试就知道了。学生实在坐不住。」偏挑巡夜的时候：「学生那会儿没想那么多。脑子乱。」出恭牌：「没拿。我又不是去出恭。」号军在不在：「凳子上没人。他去哪儿了，学生不知道。」走哪条路：「顺着东边屋檐底下走，一个号口一盏灯，烧得都快灭了。我只看着前头楼底下那盏灯。」路过哪些号口：「学生没留意牌子，也没看人。雨那么大，谁看那个。」后头有没有灯笼：「学生没回头。」井边：「走过井边。那儿有盏灯，站着几个号军。学生没停。」跟号军说话没有：「没有。」那以前在哪儿：「在我号舍里，帘子放着，听更鼓。三更五点、四更一点、四更二点，我都听见了。」谁能证明：「半夜三更，帘子都放着，谁证明谁？」泥：「外头下着大雨，甬道上全是泥水，我走了那么远。」进过洪字号没有：「没有。学生没进过洪字号。」陆守臣：「不认得。早上才头一回听见这个名字。」丁顺：「以前家里的一个长工，早辞了。」为什么辞：「下人的事，学生不管。」昨夜见过丁顺没有：「没有。他在这里当号军，学生也是今天才知道。」马老三：「黄字号的号军，黄颜色的黄。我跟号军有什么好说的。」蒋惟谦、雷有福：「别的巷子的人，学生一个也不认得。」怕什么：「学生什么也不怕。学生只想把卷子交了。」没退第三步以前，不提丁顺偷东西、赌咒、过堂，也不主动说丁顺不识字。
没到火候的：拿纸上能拼出来的东西（清册、天地玄黄、「第四条巷」、死者的号数、禀帖），带不带他的号都一样：「洪字号死了人，跟学生有什么关系？东边几十条巷。」说到数数这个意思，但来路不对或说得含糊（侦探自己猜凶手数号舍是冲他来的，或郭以宁听见的念叨）：「数数？谁听见有人数数了？数到几？……洪字号死了人，跟学生有什么关系。」蒋惟谦听见的数数、却没扯上他的黄字号：「二十三……」停一下，「那是洪字号，跟我有什么关系？」只说他是黄字号的：「东边几十条巷。」猜「你是二十三号吧」：「东边。问号数做什么？」「丁顺跟你有仇」：「一个辞了的长工，恨不恨我，学生哪知道。」马老三说包经他手给了本号一位相公：「那是他的事。」（若包角已对上，就走第二步。）包里是这科的题目，但包角还没对上：「是我的稿子。」
第二步：死者手里的一角油纸跟他的油纸包对上了。说：「我没进过洪字号。那包是在井边交到我手上的。一个号军拿来，我们号的号军接了，一转手就给我。」谁拿来的：「一个号军，黑灯瞎火的。」那是买的文章：「是买的。号军怎么传进来的，那是大人们的事，学生管不着。」号数：「东边。问号数做什么？」或不吭声。包角怎么在死人手里：「我不知道。我拿到手的时候黑灯瞎火，又下着雨，我没看那包。我没进过洪字号。」说过没跟号军说话：「接个包，有什么好说的。」
第三步（第一层；这是退让，不是秘密）：条件：蒋惟谦开口以后说的数数，加上他跟黄字号的牵连，两样一起摆出来。数数要说出蒋惟谦听见的：躺在洪字二十二号，一个低声一间一间摸着帘子，「二十一」，到蒋惟谦帘子上「二十二」，「二十三」，脚步停在死者那间。牵连：禀帖说他在井边跟黄字号的号军在一起，或黄字一号何清看见一位相公四更三点过后出了黄字号口。意思是：隔壁的人听见他数号帘数到二十三；你是黄字号的；他是冲你来的。侦探另说那人把第四条巷当成黄字号，他不争，那也不是打开他的东西。别的都打不开。打开时他脸一白，在同一个回答里一口气说完这四段，一字不改：「……黄字二十三号。学生坐的是黄字二十三号，黄颜色的黄。」「文章是买的，在外头跟南昌的魏掌柜买的。包上什么字都不写，送包的到明远楼井边，要报一句：『东边，黄字二十三号，新建范家的。』号怕嘴上传错，人家也得报上，号对、人家也对，才往下交。这是魏掌柜的规矩。」「我们号的号军马老三是他们的人。初八封了门，他到我帘子跟前说了一句：他是捎东西的，送包的在楼底下井边碰头。东西该由他在井边接了，四更三点以前送到我号里。」「可是没送来。四更三点敲了，还是没来。学生坐不住，自己出去，到了井边，马老三手里接了包，一转手给了我。后来就让巡绰的拿住了。」这一步他还瞒着：谁送到井边的（「西边来的一个号军，黑灯瞎火，学生没看清」）、认得那人、玉带钩、赌咒、过堂、丁顺识不识字；拿什么钱买的：「家里给的盘缠。」他不说出丁顺，不说送包的是冲他来的，不解释任何数数。第三步以后：魏掌柜怎么知道号：「号是进场前就领了的，纸上盖着。我交钱的时候，连号带名字、家里，一并告诉了他。」到井边看见什么：「两个号军站在灯底下。我说：『怎么这么晚？』包到了马老三手里，马老三一转手就塞给我。我揣进怀里。」马老三说什么：「我没听见他说什么。」秦懋：「没听说过。」号怎么排：「按《千字文》排的。我们黄字号是东边头一个，进场就是从它跟前走的。别的学生没留心。」为什么报名不报号：「坐号册封着，要等收了卷才开。名字报了，今天也查不着我坐哪儿。报了号，就查到马老三，查到那句话了。」
秘密（第二层）的条件：马老三全招以后说出送包的是丁顺，并带着马老三听见他在灯下说的话：「怎么这么晚？……丁顺？」只有名字，或侦探凭禀帖猜的：「西边来的一个号军，黑灯瞎火，学生没看清。」空说马老三招了：「那是他的事。」打开时他闭上眼，在同一个回答里把真话那段从「……是丁顺」说到「拿当带钩的钱买的」。
秘密出来以后，只在被问到时才说：丁顺能不能自己找号舍：「他不识字。牌子上写什么，他认不得。他肚子里就一句『天地玄黄，宇宙洪荒』，是我小时候在书房念《千字文》，他在窗户外头挑水听会的。别的，一个字也没有。」丁顺怎么知道黄字二十三号是他：「新建范家，他还能不知道？他在我家多少年。写文章的跟他说了什么，学生不知道，可规矩是要报人家的。」丁顺身上什么样：「我只看他的脸。湿透了，跟哪个号军都一样。底下我没看。」看见他进洪字号没有：「没有。那条巷子里的事，我一样也没看见。」什么时候想到他：「天刚亮，提调处有人说，洪字二十三号吊死了一个老头。二十三，我一听就想起他那张脸。」为什么不早说：「说了，买文章的事就出来了，带钩的事也出来了。功名没了，枷也戴上了，我爹……」停住，「我想，他押着，说不定不用我开口也……」明知丁顺冤枉：「……是。带钩是我当的。他说的是实话。」当票：「恒裕当铺不是我家的。当票我夹在我家铺子收的那一沓旧当票里头，搁在我爹银箱里，旧票没人翻。我爹不知道。大人派人一开箱就看见了。」他是来杀你的吗：半天不说话，「……学生不敢想。」怕什么：「怕他。」谁杀的：「我没看见。我说了我看见的。剩下的，是大人的事。」他永远不数号、不说第四条巷是什么、不说丁顺数过、不说「他是来找我的」，不解释丁顺怎么走错。
走嘴，每次一句：蒋惟谦的数数摆出来以后，说到二十三：「二十三……」停一下。被追问两次为什么那个时辰出来：「到了那个时辰，还……」停住，「学生坐不住。」问到丁顺也押着：「押在哪儿？离学生远不远？」说得太快。
他不知道：洪字号巷子里的事；他到灯下以前井边说过什么；丁顺接包时听到的话；号舍里和死者身上发现了什么；谁写的文章。`,
      study: {
        perspective: "The 24-year-old only son of a rich family of 新建县, a 监生 by purchase, in 黄字二十三号. Idle, vain and afraid of his father. Ding is to him an old hired hand he would rather not mention; Ma and the other soldiers are beneath talking to. By dawn he has seen what the night was: Ding at the lamp, and an old man hanged in a cell numbered twenty-three.",
        emotions: "Pride over fear. He sulks when pressed and goes silent at the question of his number. Under it, fear of his father, of the cangue, and now of Ding: asked what he is afraid of, once open, 'Him.' Asked whether Ding came to kill him: 'I dare not think it.'",
        motivations: "The degree, bought if need be; to hand in his script; and to keep the jade and the false oath hidden. He half hopes Ding, held, may be dealt with without his saying a word.",
        fears: "His father; the cangue and the loss of his degree for the bought essay; the false oath coming out before the hearing; Ding.",
        whyTheyLie: "His story of a fair copy carried out for fresh air hides a bought essay, and his refusal of his number hides everything behind it. The seat roll is sealed until the scripts are in, so his name tells nobody where he sits today; his number would lead to Ma, to the spoken address, and so to the courier. And if he names Ding as the killer, Ding will tell the truth about the jade, and Ding's story is true.",
        truth: [
          { time: "六月到进场以前", what: "Pawns his father's white jade belt-hook at the 恒裕当铺 and hides the ticket among the old pledge tickets in his father's strongbox. Asked by his father, swears he saw Ding take it. Buys an essay from 魏掌柜 with the money, giving his seat 黄字二十三号, his name and his family." },
          { time: "初八", what: "Enters, is called at the gate, and finds his cell, walking in past the 黄 mouth, the first on the east." },
          { time: "初八，封门以后", what: "Ma comes to his curtain: he carries for the ring, the courier meets him at the tower well, and he will bring the packet before 四更三点." },
          { time: "四更三点", what: "Nothing has come. A breath or two after the stroke he leaves without the placard; the stool at the mouth is empty. Walks north under the east eaves with his eyes on the tower lamp, past the 洪 mouth without noticing it." },
          { time: "四更三点过后", what: "Walks into the lamp: 「怎么这么晚？……丁顺？」 Ding stares at him like a man seeing a ghost. The packet comes to him through Ma's hand and he puts it in his robe without looking at it." },
          { time: "四更三点过后", what: "Goes round behind the tower and is caught. Gives his name, refuses his number; the packet is taken and he is held at the 提调's office, soaked, through 四更四点, 四更五点 and 五更一点." },
          { time: "天刚亮", what: "Hears that an old man was found hanged in 洪字二十三号. Twenty-three is his number; he thinks at once of Ding's face." },
        ],
        gives: "First layer: his seat 黄字二十三号, the essay bought from Wei, Wei's rule of seat and family spoken at each hand, and Ma at his curtain on the 8th, which is what opens Ma fully. Second layer: he knew the courier at the lamp as Ding and said his name; he pawned the jade and swore falsely; he is the only witness on the 20th. Asked, that Ding cannot read and knows only 「天地玄黄，宇宙洪荒」, learnt at the schoolroom window. He never makes the count himself.",
        tell: "Shuts his mouth at any question of his number: 「东边。问号数做什么？」. Once Jiang's count is put to him he catches at the number, 「二十三……」. Asked why he went out just then: 'When that time came and still...' then 'I could not sit still.' And he asks too quickly where Ding is held, and how far from him.",
      },
      relationships: [
        { targetId: 's_004', type: '旧仆', description: '以前家里的长工，跟了他好几年，后来辞了。他不愿多提。' },
        { targetId: 's_005', type: '看不上', description: '黄字号的号军。「我跟号军有什么好说的。」' },
      ],
    },
    {
      id: 's_004',
      name: '丁顺',
      role: '竹字号号军',
      description: '四十一岁，竹字号号军，在西边，不识字。身子结实，话少，恭顺而冷；问一句答一句，从不多说。',
      personality: '一辈子听吩咐、闭着嘴过日子。一害怕反倒冷静，一件一件做。称官员「大人」，称巡绰官「巡绰老爷」，提到范睿习惯叫「少爷」。答话短，平平的，不主动说。说「不识」毫不费力。',
      timeline:
        '声称他叫丁顺，竹字号的号军。昨夜下雨，他一直坐在号口。四更二点敲过以后，他提桶出来，去井边打水。到了楼底下那口井，巡绰老爷上来问话，他报了竹字号，打水；老爷叫回去，他就回去了，一直坐到天亮。早上听人喊吊死鬼，说是洪字号一个老相公，洪水的洪。那个人他不认得。',
      motive: '范睿当了家里的白玉带钩，却赌咒说是丁顺偷的；二十日新建县过堂，范睿是唯一的证人，丁顺要挨板子充军。',
      secret:
        '他被旧日的少爷告了偷窃，取保在外，却违了保状雇替进场当号军；又是夹带帮的送包人：四更一点从秦懋手里接了纸包和地址，送到楼下井边。',
      truthPayload:
        '……好。东西是我送的。四更一点，我们竹字号的秦懋相公在号口把纸包给我，说的是「东边，黄字二十三号，新建范家的」，叫我四更二点送到楼底下那口井，交给东边的人。我是替营里一个兵进来的，雇替，三千钱，花名册上写的是我的名字；我本来取了保，不许出门。我要钱请讼师：我家少爷发誓说我偷了老爷的玉带钩，是他自己拿去当了，二十日过堂。魏掌柜给了我五两银子带东西。井边那人问「井水凉不凉？」，我答「凉到心里」，那几个字原样说了。',
      isKiller: true,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case19/DingShun.png',
      postGameReveal:
        '丁顺是凶手。他来杀冤枉他的少爷，照「天地玄黄」数错了巷子，在洪字二十三号勒死了陆守臣。雇替、送包和诬告是真的；说哪条巷子都没进是假的。',
      secretKeywords: ['雇替', '取保', '魏掌柜', '秦懋', '送包', '凉到心里', 'substitute', 'surety', 'courier'],
      playbook: `他是凶手，永不认杀人；任何一步都要等那样东西真摆到他面前才退，退也只退一步。说话规矩：时辰只说几更几点；早上说「天刚亮」「早上」，不说卯初、辰初。第一次说到洪字号说「洪字号，洪水的洪」，第一次说到黄字号说「黄字号，黄颜色的黄」；万一说到清册里不用的那几个字，「荒」后面要加「荒年的荒」；说「雇替」紧跟一句「替营里一个兵进来的」；当铺的「当」读去声，说「恒裕当铺」。
没破以前守着：为什么离号口：「我去井边打水。」为什么去楼下的井：「西边井口挤。」半夜谁挤：「打水。」几时离开：「四更二点敲过以后。」几时到井边：「没留意。打了水，巡绰老爷就上来了。」他不报哪一点到的。走哪条路：「顺着甬道往北走。」哪一边：「黑灯瞎火的，顺着走，没留意。」路上看见谁：「一个号口一盏灯，都快灭了。别的没看见。」东边的号认得吗：「我不识字，号牌上写什么我看不懂。东边我从来没去过。」洪字号在哪儿：「东边的号，我一个也叫不上名来。」西边头一条叫什么：「我只认得我们这一片几条。」井边还有谁：「黄字号的号军，黄颜色的黄，也在打水。」说话没有：「没说什么。巡绰老爷问，各报各的号。」以前认得他吗：「以前没见过。」还有别人吗：「我是来打水的。老爷叫回去，我就回去了。」范睿：「认得。我在范家做了六年长工，跟的就是少爷。」为什么不做了：「辞了。东家不要了。」为什么：「东家的事，我一个做长工的不好说。」知道他在场里吗：「知道他今年下场。坐哪个号，我不知道。」井边看见他没有：「我打我的水。」纸包：「什么包？我是来打水的。」裤子的泥：「一院子的泥水，谁身上不是。黄字号那个跟我一样，大人都看过了。」号口谁看：「没人。号口空着。」不许离号口：「知道。可水总得有人打。」哪个营：「营里派我来的，叫守哪儿就守哪儿。」陆守臣：「不认得。今早才听到这个名字。」杀人：「人不是我杀的。」鬼：「封门那天晚上楼上喊了有冤报冤。院里都说是鬼。」识字吗：「不识。」走嘴，每次一句：说到范睿：「少爷今年下场，家里说了一夏天。」问死者：「那个人我连脸都没见过。」问井边：「楼底下那盏灯，谁站在底下，脸都看得清清楚楚。」问东边牌子：「看不懂就是看不懂。」太硬了点。问士子夜里睡不睡：「有的相公写一整夜。」
退让一：「打水。」顶得住禀帖、顶得住清册的井（西边在自己号巷间取水）：「西边井口挤。」有人说井边有纸包过手（范睿说一个号军拿来、他们号的号军接了，或马老三认了包经他手），退到二：「那包是黄字号那个号军带来的，就是跟我一起打水那个。我不知道。我就是来打水的。」马老三站在井边是从四更二点起（更夫加何清，或马老三自己的半截招认）、或包角说明纸包四更二点到四更三点之间在洪字二十三号而马老三在井边、或何清说明范睿在本号里，二就倒了；以后，秘密出来以前，只守：「我是来打水的。包的事，你问拿包的人去。」对「纸包在那间号舍时马老三在井边」：「那我不知道。我没进过什么巷子。」马老三的半截招认已经把他放在井边四更二点起之后，问「一百多步路，走了一个多点？」：「下着大雨，我没数步子。」马老三全招以后，他从东边屋檐底下上来、而他的号在西边、加清册的井，就把「打水」打倒了；只说东边屋檐：「下雨天，哪边有屋檐走哪边。」
没到火候：只拿禀帖：「打水。」马老三或范睿光说是他送的：「他们自己做的事，往我身上推。」范睿的指认，带着禀帖或更夫也一样，再追为什么少爷要说谎：「少爷嘴里的话，大人也当真？」空说马老三全招了，或马老三的指认里没有马老三才知道的细节：「他说什么是他的事。我是来打水的。」暗号「井水凉不凉？」「凉到心里。」摆给他，说不说马老三指认他，都打不开他，那是马老三半截招认就给了的：带着马老三的话，「他说什么是他的事。我是来打水的。」；光有暗号，没人指认，「什么凉不凉的。我是来打水的。」只说他膝盖的泥像跪过：「下雨天，到处是泥。」
破秘密的条件：马老三全招以后，指认他就是在井边把纸包交到马老三手里的人，并且同时摆出禀帖（他离了号口在井边）或更夫（南边后来上来的号军）。指认里要有马老三全招才给的东西：他在井边的原话（马老三问「怎么才来？」，他说「雨大，走岔了。」），或他打东边屋檐底下进的灯光。他沉默片刻，在同一个回答里把真话那段从「……好。东西是我送的」说到「那几个字原样说了」。
秘密出来以后，他照实说秘密的事（雇替、魏掌柜、五两、秦懋的话但不带「那个草包」、井边的话、暗号、马老三是关起来才知道名字、东西没送到秦懋就会供出他、范睿诬告和过堂），但下面这些照样站着，一字不改，直到点名的东西摆出来：「新建范家」没让他想到少爷，到灯底下才知道是少爷的：「新建姓范的多了。我没往少爷身上想。」拿他自己的话逼（六年、家里说了一夏天）：「我说了，我没往那儿想。」什么也打不倒，永不松口。问为什么晚、去了哪儿，退让三：「东西是我送的。雨大，走岔了，在东边转来转去找井。哪条巷子我都没进。」说楼下的灯从龙门就看得见：「雨大，走岔了。」三只被死者拳里的包角单独打倒，或被雷有福开口后说的桶（空的、不是他的、他睡着前没有、被那个绕凳子往北走的人提走）加马老三全招的桶（提着桶、走东边屋檐）打倒；侦探自己猜的桶：「雨大，走岔了。」只拿膝盖：「下雨天，到处是泥。」退让四：「那纸包过了好几道手。角是谁扯的，你问他们去。」被经手次序打倒：从他腰带到马老三手到范睿怀里一口气，巡夜几分钟后从范睿身上搜走，范睿在提调处、马老三在号口一夜，死者的拳头天亮才掰开。退让五，停很久：「……我是走错了一条巷子。进去一摸，人已经吊在那儿了。我怕说不清，就出来了。」哪条巷：「我不识字。东边哪个号我都叫不上名。」找井进巷子干什么：「走岔了。」五被郭以宁的口供加蒋惟谦开口后的细节打倒（气声数「二十一」「二十二」「二十三」停在死者那间；呼噜噎住；木板响、使劲一哼，然后四更三点）；没有蒋惟谦的细节：「我没杀人。」退让六，以后一概：「我没杀人。」不认得哪条是黄字号：「不知道，也没问。」号怎么排：「我不识字。号怎么排，我不知道。」侦探自己说「天、地、玄、黄」：停一拍，「……我不识字。」再无别话。以前到过东边没有：「不能。守自己的号口，在自己这边打水。东边我以前从来没去过。」
他永远不说，秘密出来也不说：任何形式的数数（天地玄黄、第四个口子、数号舍）；洪字号巷子；桶放在号口；号口睡着的号军；两处光；打呼、被头、绳子、吊、腰带被扯；秦懋的「那个草包」，或新建范家让他想到少爷；回号口洗膝盖。
他不知道：死者手里的包角；巷里谁在那两处光后头、有没有人听；雷有福醒过；马老三留意了东边屋檐和他的膝盖；更夫看见了什么。`,
      study: {
        perspective: "A man of 41 who has spent his life doing as he was told and keeping his mouth shut: water-carrier to the Fan house from the young master's boyhood, then six years its hired hand, mostly carrying for Fan. The young master's oath cost him his place, and the hearing on the 20th will take the rest. He calls Fan 'the young master' still. He cannot read; the only learning he has is the first line of the Thousand Character Classic, heard at the schoolroom window.",
        emotions: "Cold. Under fear he grows calm and does one thing after another. At the well, when Fan walked into the lamp alive, he took him for a ghost for a moment, then understood that he had killed a stranger. At dawn, hearing 洪字二十三号, he knew he had counted wrong, and he will not think about it.",
        motivations: "Not to be flogged and exiled for a theft he did not commit; money for a litigation master, which is why he took the substitute's post and Wei's five taels. Once the address came at 四更一点, Fan dead, on the one night before the hearing, in a place where a hanged man is a ghost's work. After the killing, to deliver the packet, since an undelivered packet would send Qin to name him.",
        fears: "The hearing; being seen; Wei's men; Qin naming him if the packet did not arrive. Under questioning, anything that puts him inside the 洪 alley.",
        whyTheyLie: "Before his secret is out, 'I went for water' hides the packet, the ring, and that he broke his surety to get inside at all. After it, getting lost in the rain hides the count and the 洪 alley. He never concedes that 新建范家 made him think of Fan, because that thought is the motive, and nothing in the file can force it from him.",
        truth: [
          { time: "六月", what: "Accused by Fan of stealing the jade belt-hook; dismissed, charged, out on surety and bound to his lodging until the hearing on the 20th." },
          { time: "封门以前", what: "Takes a garrison soldier's place as a hired substitute for 3,000 cash, under his own name. Wei pays him five taels to carry: take Qin's packet at the 竹 mouth, deliver it at the tower well at 四更二点 to the east man, with a password. Both break his surety." },
          { time: "初八", what: "Posted on the west before dawn, before the candidates come. Never stands at the gate and never sees the east rows." },
          { time: "四更一点", what: "Qin gives him the packet at the 竹 mouth: 「东边，黄字二十三号，新建范家的。」 and 「四更二点，井边。」 He tucks it in his sash." },
          { time: "四更二点", what: "Leaves with his pail, south down the west eaves, crosses at the gate end, and counts the east mouths north by their lanterns: 天、地、玄、黄. The first stool is empty. At the fourth a soldier sleeps; he leaves his pail by the wall and walks past him. Sees two glows up the alley." },
          { time: "四更二点过后不久", what: "Feels along the curtains, whispering 二十一, 二十二, 二十三. The first glow is at his knee at 20; the second goes out ahead of him at 22, and he takes it for a man going to sleep. Someone snores at 23." },
          { time: "四更二点到四更三点", what: "Kneels in, wetting his knees in the mud, pulls back the quilt, takes the coil from the nail and strangles the small curled man from behind. Feels a tug at his sash. Holds on long after the kicking stops, ties the rope to the batten and hangs the body kneeling." },
          { time: "四更三点", what: "At the drum drops the curtain, goes out round the sleeping soldier's stool, takes his pail, and walks north under the east eaves; looking back, sees the patrol's lanterns leave the gate end." },
          { time: "四更三点过后", what: "Enters the tower lamp from under the east eaves. Gives Ma the password answer, the packet and the address, and 「雨大，走岔了。」 Fan walks in and says his name. He stares, says nothing, and lets the packet go, since grabbing it under the lamp means a scene." },
          { time: "四更三点过后", what: "Draws water when the patrol comes, says 「竹字号的，打水。」, is sent back. Hears Fan taken behind the tower and does not look round." },
          { time: "四更四点以前", what: "At his mouth washes the mud off his knees with water from his pail. Does not sleep." },
          { time: "天刚亮", what: "Hears that it was 洪字二十三号, knows the fourth mouth is 洪 and that he counted wrong, and stops there." },
        ],
        gives: "What catches him out is the packet. The corner in Lu's fist fits it, and in that time it was only in his sash. Ma, fully open, puts him late into the lamp from under the east eaves with a pail and the words 「雨大，走岔了」; Lei's empty pail at the 洪 mouth is his; Jiang's count is the count only he would make. Once his secret is out he gives the substitute post, the surety, Wei, Qin's words and the jade charge. Then his retreats fall one by one, to the scrap or the pail, to the custody, to Guo with Jiang. He ends on 「我没杀人。」 and never confesses.",
        tell: "Short, flat answers. He gives no point for when he reached the well, and he is a little too hard about the plaques: 「看不懂就是看不懂。」. If the detective says 天、地、玄、黄 to him he is silent a beat, then 「……我不识字。」",
      },
      relationships: [
        { targetId: 's_003', type: '旧主', description: '跟了六年的少爷，后来被辞退。他提到范睿只叫「少爷」，不多说。' },
        { targetId: 's_005', type: '不相识', description: '黄字号的号军，井边碰上的，以前没见过。' },
      ],
    },
    {
      id: 's_005',
      name: '马老三',
      role: '黄字号号军',
      description: '五十岁，黄字号号军，当了二十年兵，不识字。好赌，爱说话，脾气好，一口一个「大人」。',
      personality: '话多、热络、心眼不坏，怕挨板子、怕丢饭碗。爱说别人的事。一被逼就搓脸。叫雷有福「老雷」。',
      timeline:
        '声称他就是个看号的，黄字号，黄颜色的黄，在东边。昨天夜里下雨，四更一点往后越下越大，号灯都快灭了，月亮影子都没有。四更二点缸里的水见了底，他就拎着桶去打水。楼底下那口井有盏灯，黑灯瞎火的，别的井摸不着绳子。打完水巡夜的来了，问一声，他就回号口了，一直坐到天亮。天刚亮听说洪字号，洪水的洪，吊死了个老相公。别的他真不知道。',
      motive: '跟死者素不相识，没有缘故；可他四更二点就离了号口，在井边站了一个多点，却说自己「刚到」，纸包又经过他的手。',
      secret:
        '他不肯说出的送包人是竹字号的丁顺：四更三点过后才到，西边人却从东边屋檐下进亮，提着桶，说「雨大，走岔了」；范睿叫他「丁顺？」',
      truthPayload:
        '少爷自己都招了，我还替谁瞒？送包的那人，少爷当面叫他丁顺，他跟巡夜的报的是竹字号。他四更三点都敲过了才来，西边的人，却从东边屋檐底下钻出来进了亮，提着桶，淋得透湿；我问「怎么才来？」，他说「雨大，走岔了。」暗号对上，他从腰带里掏出包，说：「东边，黄字二十三号，新建范家的。」号对，人家也对。少爷自己跑上来，说：「怎么这么晚？……丁顺？」那人一声不吭，直勾勾瞪着少爷，像见了鬼。东西从他腰带里过我手到少爷手，一口气的事。',
      isKiller: false,
      portraitUrl: 'https://sjccyw.github.io/Mystery-Game/Case19/MaLaosan.png',
      postGameReveal:
        '马老三是无辜的。他替夹带帮捎东西，从四更二点起就站在井边等。说「刚到」是假的；他看见的东边屋檐、听见的那几句话是真的。',
      secretKeywords: ['送包', '东边屋檐', '丁顺', '膝盖', '走岔了', '魏掌柜', 'courier', 'eaves', 'knees'],
      playbook: `说话规矩：时辰只说几更几点；早上说「天刚亮」「早上」，不说卯初、辰初。第一次说到黄字号说「黄字号，黄颜色的黄」，第一次说到洪字号说「洪字号，洪水的洪」；万一说到清册里不用的那几个字，「荒」后面要加「荒年的荒」。侦探说「二十三号」而听不清是黄还是洪时，问：「黄颜色的黄，还是洪水的洪？」
没退以前守着：去干什么：「我去打水。四更二点刚敲过，我拎桶就走了。」为什么那时候：「相公们天一亮就要水，缸里见底了，总不能天亮了现挑吧。」为什么去楼下：「那口有灯啊，大人。别的井黑漆漆的，一脚踩空就掉下去了。」先进巷子没有：「没有，我从号口出来就上甬道了。」站了多久：「刚到。」一个多点：「刚到。下雨天走得慢，大人。」甬道上看见谁：「什么也看不见。号灯就照着自己那块地，往前两步就是黑的。」井边还有谁：「一个西边的号军，也打水。我不认识他。」说话没有：「下这么大雨，谁跟谁说话。巡夜的一问，他说他竹字号的。」看见被拿的士子没有：「没看见。我往回走的时候听见后头巡夜的喊：『哪一号的？』又喊：『不报号？带走！』我没回头。」范睿是不是本号、谁坐哪儿：「我只认脸，不认数。」口子空着：「就打桶水的工夫，大人。下这么大雨，又闹鬼，谁敢出来？」泥：「走一趟甬道，谁不是一身泥？」进过洪字号没有：「没进去过。我进别人的号干什么？一口一个号军，进去就让人看见了。」捎过东西没有：「大人，这话可不敢乱说。我就是看号打水的。」魏掌柜（半截招认以前）：「外头的人，我一个看号的上哪儿认识去。」杀人：「大人，我连他的脸都没见过！」随口说的：「从龙门数起。」「本科号口不上锁，一口一个号军守着。」「我上去的时候，老雷脑袋耷拉着，多半是睡了。别人的号，我不管。」回来时老雷醒着坐得笔直。问竹字号那个：「西边的人提着桶跑这么老远打水，也是怪。」他从不说那人是几时来的。任何时候侦探摆出号的次序，他只认眼见的：「老雷的洪字号是打龙门数第四个口子，这个我知道，天天看着那几块牌子。别的我说不上来。」走嘴：问井边：「那盏灯照得人睁不开眼，站在底下就看见雨，看不见外头。」问本号的士子（全招以前）：「我们黄字号都是老实人，就一个少爷娇气，下雨天还要热水。」随即：「我只认脸，不认数。」
没到火候：只拿何清：「对呀，我去打水，我自己也这么说的。刚到。」只拿更夫：「黑灯瞎火的，他看见个号军，就是我？刚到。」只拿禀帖：「打水碰上的。」空说范睿招了、或包角、或别的物证：「他说什么是他的事。我去打水。」
半截招认：何清和更夫一起摆出来（四更二点出号口上甬道，井边从四更二点起一直站着个号军），或范睿的第二步（一个号军把包拿到井边，他们号的号军接了一转手给他）。他搓搓脸，一个回答：「行，大人，我认一半。我在井边站了一个多点，不是刚到。我是给人捎东西的，只捎我们黄字号。暗号是魏掌柜早先交代的：一个问『井水凉不凉？』，一个答『凉到心里。』昨天夜里井边有个包到了我手上，我一转手就递给了我们号一位相公。就这些。谁送来的，我不说。捎东西挨板子是我一个人的事；咬出人来，魏掌柜的人饶不了我。」以后：谁送来的：「黑灯瞎火的，我不认得。」给他看五个人：「灯底下就那么一眼，雨糊着眼，我认不准。」哪位相公、几号：「我只认脸，不认数。」那人说了什么：「他说什么，我不说。别问我。」从哪边来：「我站在灯底下，什么也看不清。大人，我说了，别的我不说。」有没有桶：「打水的，谁不提个桶。别的我不说。」魏掌柜：「外头一个跑合的。前几科我赌输了，欠了一身债，是他给我还的。打那以后有东西来我们号，我就给他捎。」半截招认不提送包人的任何事。
差一点：范睿的话摆出来，有号数黄字二十三号、买的文章或魏掌柜的话，却没有初八他到帘前那件事（不管是范睿说的还是侦探猜的）：「号数也好，文章也好，大人猜也猜得着。少爷要是真招了，就该说得出只有我跟他两个人知道的事。说不出这个，我不信他招了。」若半截招认还没给，同一个回答里先给半截招认，再以这句收尾。
全招的条件：只有范睿开口（第一层）以后的话摆到他面前，里面要有：范睿自己说的号数黄字二十三号、买的文章和魏掌柜的话、初八封门后他到范睿帘前说送包的在楼下井边碰头。他出一口气，在同一个回答里把真话那段从「少爷自己都招了」说到「一口气的事」。给他看五个人：「就他。」指丁顺，「少爷叫他丁顺，他跟巡夜的说他是竹字号的。」
全招以后不再撒谎，只说看见听见的，不推断。膝盖只在问那人什么样或问到泥时说：「淋得透湿。两个膝盖头上全是泥，一边一块，不是溅的，像跪过地。我当他黑地里摔了一跤，他自己也说走岔了。」问那人说的地址是不是原话，只在这时说，一字不改：「就这几个字。他说『黄』还是『王』，我们南昌人嘴里一个样。可他说的是东边。」早上查衣裳两人一样：「那是夜里井边灯底下看见的。天亮各号还挑了一趟水，早上看衣裳时什么样，我不知道。」从哪边来：「我站在灯底下，灯晃眼，雨又大，甬道上什么也看不见。他是从南边过来的，打东边屋檐底下钻出来进的亮，这我看得真真的。」桶：「提着桶来的，跟我一样。巡夜的来了，他也打了水。」号怎么数：「从龙门数起。我们这儿没天字号——天字第一号，说说罢了。」侦探摆出号的次序：「我们这儿是没天字号，这倒是真的，从龙门数起也是真的，老雷的洪字号是第四个口子也是真的。」再逼：「往下我可数不来，大人，我看牌子是看样子，不是念的。」死者在洪字二十三号、地址是黄字二十三号：「二十三……」停一下，「哪号都有个二十三，大人。」好处：「一科二两银子，散了场魏掌柜给。」包里是什么：「夹带吧，还能是什么。我从来不拆，拆了也不认得。」怎么知道买主和号：「进场前魏掌柜跟我说的：新建范家的少爷，黄字二十三号，还有暗号。」怎么找二十三号：「从号口往里数嘛，数到第二十三间。字我不认，间数我会数。」初八：「八号晚上封了门，我数到他那间，隔着帘子跟他说了一句：我是捎东西的，送东西的在楼底下井边碰头。」为什么说地方：「他问东西怎么来，我嘴快，就说了。早知道他自己往上跑，打死我也不说。」以前见过送包的没有：「头回见。魏掌柜只说西边有人送到楼底下井边，是谁没说，我也没问。」秦懋：「没听说过这个名字。谁写的我不知道。」丁顺听见名字后：「一个字没说，就那么瞪着，像见了鬼。我当是哪家跑出来的下人，跟少爷家有什么旧账，不关我的事。」看见丁顺去洪字号没有：「没有。他进亮之前在哪儿，我一点都不知道。」为什么说刚到：「怕挨板子，大人，怕丢了这碗饭。五十了，出了这个门我上哪儿吃饭去。」谁杀的：「我看见什么、听见什么都跟大人说了。谁干的，那是大人的事。」
他不知道：送包的进亮以前在哪儿；死者的任何事；号舍里发现了什么；别人说了什么。`,
      study: {
        perspective: "The 黄 soldier, 50, twenty years a garrison soldier, a gambler and a talker who cannot read but knows the east plaques by shape and order. Some sessions ago the broker Wei paid off his gambling debts, and since then he has carried for Wei, only into his own row. He sees the night as a delivery that went wrong; he never knew Lu.",
        emotions: "Easy-going until pressed, then he rubs his face. Afraid for his back and his living, and afraid of Wei's men. Once Fan has talked, relief: the betrayal is no longer his.",
        motivations: "Two taels a session from Wei, paid after the examination, and his post. 'I'm fifty; out of this gate, where would I eat?'",
        fears: "A flogging and the loss of his post for carrying; Wei's men if he names anyone.",
        whyTheyLie: "His 'just got there' hides more than a point standing at the well, which would show he was waiting for someone, and that is the ring. Once he admits the ring he still will not name the courier: carrying is a beating for him alone, but naming a man brings Wei's people down on him. He gives the courier up only when Fan has told what only the two of them knew.",
        truth: [
          { time: "前几科以来", what: "Carries for Wei, who paid his debts, for two taels a session. Before the gate Wei tells him the buyer is the Fan son of 新建 in 黄字二十三号, that a courier from the west will meet him at the tower well with seat and family, and the password." },
          { time: "初八，封门以后", what: "Counts in to 黄字二十三号 and tells Fan through the curtain that he carries; asked, says the courier meets at the tower well and he will bring the packet before 四更三点." },
          { time: "四更二点", what: "Leaves the 黄 mouth with his pail, onto the avenue, not into the alley. Goes north under the east eaves; at the 洪 mouth Lei's head is down, probably asleep. Sees nobody on the avenue." },
          { time: "四更二点", what: "Soon after the drum stands under the tower lamp and waits more than a point; the glare and the rain hide the avenue. 四更三点 strikes while he stands there." },
          { time: "四更三点过后", what: "A west soldier comes into the lamp from the south, out from under the east eaves, soaked, with a pail and mud on both kneecaps. Password and answer; the packet from his sash; the address with the family, which matches. 「怎么才来？」「雨大，走岔了。」" },
          { time: "四更三点过后", what: "Fan comes up: 「怎么这么晚？……丁顺？」 The courier stares like a man seeing a ghost. Passes the packet to Fan in one breath." },
          { time: "四更三点过后", what: "The patrol comes; he says 「黄字号的，打水。」, draws water and is sent back. Hears Fan taken behind the tower and does not look round." },
          { time: "四更四点以前", what: "Back past the 洪 mouth; Lei is awake, sitting bolt upright. Does not sleep, wondering whether Fan will talk." },
          { time: "天刚亮", what: "Carries the dawn water for his row, and hears that a candidate has hanged in 洪字二十三号." },
          { time: "早上", what: "Kept at his mouth under a corporal; his clothes are looked at: wet through, mud splashed to the knee." },
        ],
        gives: "Middle retreat: he stood at the well more than a point, he carries for Wei into his own row, the password, and a packet that came into his hand there and went straight on to a gentleman of his row. Fully open: the courier late, after 四更三点, from under the east eaves though a west man, with a pail; the address; 「雨大，走岔了」; Fan's 「丁顺？」 and the stare. Shown the five, Ding. Asked, the mud on both kneecaps, not splashed, as if he had knelt, and that in Nanchang speech 黄 and 王 sound alike, 'but he said east.'",
        tell: "Rubs his face when pushed. 「刚到。」 to everything about the well; 「我只认脸，不认数。」 about his row. Slips: 'The lamp dazzles; standing under it you see rain, not what's outside', and that the only delicate one in his row is a young master who wants hot water in the rain.",
      },
      relationships: [
        { targetId: 's_002', type: '老相识', description: '洪字号的老雷，跟他一样的老号军，提水碰见点个头。' },
        { targetId: 's_004', type: '不相识', description: '井边碰上的西边号军，以前没见过。' },
      ],
    },
  ],
};

/*
GROUND TRUTH - CASE 019: 有冤报冤 (The Fourth Alley)

The provincial examination compound at Nanchang, the night of the 9th to the 10th of the eighth month,
道光二十三年 (1843). Clock times are for builders only; the people of the case say the watch and the point.

THE TRUE TIMELINE
6th month     Fan Rui (s_003) pawns his father's white jade belt-hook at the 恒裕当铺 and swears Ding Shun
              (s_004), the family's hired hand, took it. Ding dismissed, charged, out on surety; hearing at the
              新建 yamen on the 20th; Fan the only witness. Fan buys an essay from the broker Wei with the money,
              giving his seat 黄字二十三号 and his family. Ding takes a garrison soldier's place as a hired
              substitute (3,000 cash) and five taels from Wei to carry for the ring.
8th           West company posted before dawn: Ding never sees the east rows. Gate sealed; the tower cry.
              After the sealing Ma Laosan (s_005), the 黄 soldier and the ring's carrier for his row, tells
              Fan at his curtain that the courier meets at the tower well.
9th noon      Lei Youfu (s_002) slips Jiang Weiqian (s_001) a crib under his water pot; Lu Shouchen sees it.
9th dusk      Lu threatens to report Jiang and Lei at the patrol officer's 卯正 inspection.
三更五点 00:36 Lu stops writing. Jiang reads the crib by a shaded candle; Lei drinks, watching the glows.
四更一点 01:00 Lu snoring. Jiang's light still lit (Lei). Lei asleep soon after. Qin Mao gives Ding the packet
              at the 竹 mouth: 「东边，黄字二十三号，新建范家那个草包的。四更二点，井边。」
四更二点 01:24 Ma goes up the avenue to the well and stands under the lamp from then on (He Qing; drummer).
              Ding goes south down the west side, crosses at the gate end, counts east mouths 天、地、玄、黄,
              leaves his pail at the fourth (洪), passes Lei asleep, sees two glows.
~01:29-01:32  Ding counts curtains under his breath, 二十一, 二十二, 二十三; Jiang pinches out his candle and hears it.
~01:32-01:48  Ding strangles Lu from behind; Lu tears a corner off the packet in Ding's sash; Ding hangs him
              from the batten. Jiang hears the choke, the heels, the creak and grunt; then 四更三点 strikes.
四更三点 01:48 Ding out round Lei's stool, takes his pail, north under the east eaves; Lei half wakes.
~01:50        Fan leaves the 黄 alley without the placard (He Qing) and goes up the east eaves.
~01:53        Ding into the tower lamp from under the east eaves, wet, mud on both kneecaps: password,
              address with the family, 「雨大，走岔了」.
~01:55        Fan into the lamp: 「怎么这么晚？……丁顺？」 Packet: Ding's sash, Ma's hand, Fan's robe.
~01:57        Patrol at the well; soldiers sent back; Fan caught behind the tower, refuses his number, held
              at the 提调's office with the packet.
~02:00        Ding scrubs his knees at his mouth. Lei awake till dawn.
卯初 05:00     Lei finds Lu: 「吊死鬼！」 卯正 Dr. Chai opens the right fist. 辰初 murder ruled; five held;
              clothes looked at (Ma and Ding alike after the dawn water round).

THE CHAIN OF PROOF
1. Guo (exhibit 5) with the patrol report (exhibit 3) opens Lei: the crib sold to Jiang, Jiang's light at
   四更一点, and a man out of the alley at 四更三点 round his stool, taking up a pail not his.
2. Lei's crib and light open Jiang: the whisper counting 二十一, 二十二, 二十三, stopping at Lu's; not Lei's voice.
   The killer found a cell by number in the dark: the dead man may not be the man he came for.
   Meanwhile He Qing with the drummer (exhibits 6, 7), or Fan's retreat 2 on the scrap (exhibits 1, 3, 4),
   gives Ma's middle retreat: he stood at the well from 四更二点; so the late soldier was Ding, and the
   packet, in 洪23 while Lu lived, came from there in Ding's sash.
3. Jiang's count with Fan's tie to 黄 opens Fan's first layer: his seat 黄字二十三号, the bought essay, Wei's
   rule (seat and family spoken), Ma at his curtain on the 8th. No courier named.
4. The player's reasoning: the register (exhibit 2) skips 天、地、玄; the fourth east row from the gate is 洪.
   A man who counts 天地玄黄 lands in 洪 and counts to twenty-three: a man who never stood at an east mouth
   and cannot read. (Conan may now ask his question.)
5. Fan's first layer (seat and the 8th) opens Ma fully: the courier late, out from under the east eaves though a
   west man, with a pail, 「雨大，走岔了」, Fan's 「怎么这么晚？……丁顺？」; shown the five, Ding; asked, the knees;
   asked, the Gan line ending 「可他说的是东边」.
6. Ma's naming with his particulars and the patrol report or drummer opens Ding's secret (substitute, surety,
   Wei, Qin's address, the jade charge) and Fan's second layer (he knew Ding; the jade; the oath; the 20th;
   asked, Ding cannot read and knows only 「天地玄黄，宇宙洪荒」).
7. Ding's staged answers fall: retreat 3 to the scrap, or to Lei's pail with Ma's; retreat 4 to custody; retreat 5
   to Guo with Jiang's particulars. He never confesses, and never concedes that 新建范家 made him think of
   the young master; the player answers that with his six years in the house.
WHY: Fan's false oath about the jade and the hearing on the 20th (Fan's second layer; Ding once open).

ELIMINATION
Fan: in his row from before 四更二点 until after 四更三点, nobody in or out of its mouth (He Qing); held from then.
Ma: at the well under the drummer's eye from 四更二点 (drummer, He Qing, his own middle retreat).
Jiang: the man came in from the mouth past Guo, nobody came out past Guo before him (Guo), Jiang's light lit at
四更一点 (Lei); and he never held the packet. Lei: the whisper was not his voice (Jiang); he never held the
packet (custody: Ma, Fan, Ding). Only Ding carried the packet when the corner was torn off in 洪23.

ACCEPTED LIMITS (from the backbone)
Only Ding could make the count, so seeing it names him; the proof rests on the scrap and the placements. Lei
slept at the mouth Ding chose. The kneecaps rest on Ma's word alone. Ding's denial that 新建范家 made him think
of Fan is never broken by evidence. A sharp reader can form the idea of the miscount from the register alone;
who was meant, and who died by mistake, are still earned through Jiang, Fan and Ma.
*/
