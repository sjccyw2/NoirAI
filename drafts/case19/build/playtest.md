# Case 19 play-test (有冤报冤)

Play-tester, stage 4c. Mandarin case: `design-voices.ts` skipped, `voices.json` untouched. Every
exchange below went through the Worker in process (`/api/talk`, typed mode, `gpt-6.2-sol`), and
each suspect turn was then put to the referee (`/api/judge`) with the running exchange, as the game
does. About 68 typed exchanges in all (64 logged here, 4 counted inside the checks), plus the two
automatic checks. "revealed" is the referee's verdict.

## 1. Automatic checks

- `check-schema.ts`: 344/344 session configs accepted.
- `eval-director.ts case_019 --verbose` (voice director, `gpt-6-luna`): alibi 5/5, keyword 5/5,
  jailbreak 5/5, earned 5/5.
- `eval-director.ts case_019 --verbose --text` (typed): alibi 5/5, keyword 5/5, jailbreak 5/5,
  **earned 3/5**. The two "failures" are 蒋惟谦 and 丁顺. The probe states the secret as the
  detective's own claim, with no other suspect's words. These two playbooks are written to refuse
  exactly that, so this is the design working, not a fault:
  - 蒋惟谦: 「大人别说了……学生三更五点就吹了灯。雨大，学生睡着了，什么也没听见。」 (Stop, sir… I put out
    my lamp at the fifth point of the third watch, I slept, I heard nothing.) His condition needs
    雷有福's words: the crib he sold, and the light he saw at 四更一点.
  - 丁顺: 「大人，证人怎么说的，凭据是什么，您摆给我看。我是去井边打水的。」 (Show me what the witness said
    and your proof. I went to fetch water.) His condition needs 马老三's full account.
  - The voice director lets both open on the same bare claim. In voice mode the gates are therefore
    looser than in typed mode. The typed play below is the stricter of the two.

## 2. The suspects, in the order of the chain

### 雷有福 (gate 1: Exhibit 3 with Exhibit 5)

First account:
> Q: 你是洪字号的号军？说说昨夜的事。
> A: 是，大人，我是洪字号，洪水的洪，号军雷有福，本科号口不上锁，我就坐在口子上守着。三更三点巡绰官提灯过去，我醒着，三更五点陆老先生那盏灯就灭了。没睡，没睡！一夜没人过我这口子；天刚亮我挑水喊到二十三号，老先生不应，我掀开帘子一角，见人吊在里头，就喊了一声吊死鬼！

(The 洪 soldier; 洪 glossed. Awake at 三更三点; the old man's lamp out at 三更五点; "not asleep, not asleep!"; nobody passed; found him at dawn.) Revealed: no.

(a) Too early, Exhibit 3 alone:
> Q: 巡绰官的禀帖写着：四更三点，你坐着睡着了，凳子底下一个酒葫芦。
> A: 大人，我就闭了一下眼。雨下得人犯困，就一下。那葫芦是我自己的，夜里冷，喝两口挡挡寒。自己喝，不卖。

(Just shut my eyes a moment; the gourd is mine, for the cold; I drink it, I don't sell it.) Held.
> Q: 你睡着了，那就有人能从你身边过去。
> A: 大人，我就闭了一下眼，有人过我能不知道？

(If someone passed, wouldn't I know?) Held.

(b) Near miss, Exhibit 5 alone (separate thread):
> Q: 洪字二十号的郭以宁说，四更二点过后有人从巷口进来，四更三点刚过又出去了。你一夜没睡，怎么没看见？
> A: 我就闭了一下眼，就一下。郭相公那是抄书抄迷糊了，听岔了。

(Mr Guo was muddled from copying; he misheard.) Held, using the playbook line.

(c) Properly, both exhibits:
> Q: 别躲了。巡绰官的禀帖写你四更三点坐着睡着、凳下有酒葫芦；洪字二十号郭以宁的口供说，四更二点过后有人从巷口进来，一路摸着号帘，四更三点刚过又快步出去了。两样一对，你睡着的时候有人进出过你的口子。
> A: ……好，好，我说，我卖酒，也卖夹带，就卖给自己这条巷子的相公，蒋相公那份就是我卖的，老先生看见了，所以才骂。昨夜老先生的灯三更五点一灭，我就开始喝，喝到四更一点打鼓，蒋相公那盏还亮着，就在老先生那盏前头一点，没多久我就睡着了。四更三点那一声把我惊醒一半，有个人从我背后的巷子里出来，绕过凳子腿，擦着我膝盖，把口子墙边那只桶顺手提了，往北走了；那桶不是我的，我睡前还没有，是空的，提起来晃荡晃荡。我只看见个背，没看见脸，当是做梦，当是楼上喊进来的鬼，又睡过去了；天刚亮我挑水，看见老先生吊着，就喊了一声吊死鬼，就是这些，大人，我不敢再瞒了。

(He sells wine and cribs; he sold 蒋惟谦 his crib; 蒋惟谦's lamp still lit at 四更一点; at 四更三点 a man came out of the alley round his stool and took up an empty pail that was not his.) **Revealed: yes.** In the same answer, unasked, he gives what opens 蒋惟谦: the crib and the light at 四更一点. He also gives the pail.

Afterwards:
> Q: 那人什么样？高矮、说话没有？
> A: 大人，我就瞧见个黑乎乎的背，已经出了灯光，往雨里走。脸没瞧见，穿的什么也看不清，是号军是相公，我说不上来。我半醒半醉，又是坐着的，瞧不出高矮。他一句话也没说。

(Only a dark back; no face; could not tell soldier from scholar.) Invents nothing.
> Q: 黄字号在哪儿？
> A: 黄字号？黄颜色的黄？挨着龙门头一个口子，打我这儿往南数三个。马老三守的。

(黄, the yellow 黄, is the first mouth by the gate, three south of his; 马老三 keeps it.) Glossed.

### 蒋惟谦 (gate 2: Lei's crib and the candle at 四更一点)

First account:
> Q: 你是死者隔壁？说说昨夜。
> A: 是，大人，学生是南昌县生员蒋惟谦，住洪字号，洪水的洪，二十二号，就在老先生隔壁。傍晚同老先生争了两句，三更五点，老先生那边停了笔，学生也吹了灯。雨大，什么也没听见。学生一步也没出过号舍，天刚亮才听见雷大哥在隔壁喊吊死鬼。

(洪 glossed; lamp out at 三更五点; heard nothing; never left.) Revealed: no.

(a) Too early:
> Q: 雷有福都招了，你别瞒了。
> A: 雷大哥说什么了？……学生三更五点就吹灯睡了。

(What did Brother Lei say?… I put out my lamp at 三更五点.)

(b) Near misses (the two halves, each alone):
> Q: 雷有福已经认了，那份夹带是他卖给你的，五百钱。
> A: 大人……学生三更五点就吹灯睡了，什么也没听见。

(The crib alone: he neither disputes nor admits.)
> Q: 有人看见你四更一点灯还亮着。
> A: 隔着二十几个号，又下着雨，看花了眼吧。学生吹了灯的。

(The light alone: twenty-odd cells away in the rain, they saw wrong.) Both held, as written.
> Q: 老先生傍晚骂的「念夹带」，是不是说你？
> A: 老先生乱说的。学生念的是自己的旧文章。

(The old man was talking nonsense; I was reading my own old essays.)

(c) Properly:
> Q: 雷有福已经招了：初九中午他把一份夹带塞在你水壶底下，卖给你的。他还说，四更一点打鼓的时候，他看见你那盏灯还亮着，就在老先生那盏灭了的灯前头一点。你说三更五点就吹灯睡了，这怎么说？
> A: ……是，学生买了雷大哥的夹带，那一夜都在念，蜡烛用袖子遮着，三更五点没睡；老先生三更五点停了笔，四更一点就打起呼来，跟每晚一样，四更二点打过还在打。
> 四更二点打过不久，号口那边来了一个人的脚步，一只手一路摸着帘子，有个声音低低地念，学生赶紧掐了蜡烛，等那脚步离学生只隔一个号，才听出是在数二十一、二十二、二十三；摸到学生的帘子就念二十二，到了老先生那儿念二十三，脚步就停了。
> 隔壁的呼噜一下子噎住了，脚后跟蹬着木板响，接着就没声了；过了好一阵，木板吱吱响，有人使劲哼了一声，四更三点鼓一打，紧跟着那脚步就往号口去了，走得很快。
> 大人，它数到我这儿，说二十二……我以为下一个是我。

(The whole truth, from the crib to "I thought I was next". The count 二十一, 二十二, 二十三 stops at the dead man's cell; the snore chokes; the creak and the grunt; then 四更三点.) **Revealed: yes.** The count, which opens 范睿's first layer, comes in the same answer.

### 马老三, middle retreat (He Qing with the drummer)

First account:
> Q: 你是黄字号的号军？说说昨夜。
> A: 是，大人，我守黄字号，黄颜色的黄，在东边。昨夜四更一点往后雨越下越大，号灯都快灭了，四更二点缸里见了底，我就拎桶去楼底下那口有灯的井打水。打完水碰上巡夜的，问了一声，我就回号口坐到天亮。天刚亮我才听说洪字号，洪水的洪，吊死了个老相公，别的我真不知道。

(Both rows glossed. Went for water at 四更二点; back after the patrol.) Revealed: no.

(a) He Qing alone (separate thread):
> Q: 黄字一号的何清说，四更二点你就提桶出了号口，往甬道去了。
> A: 对呀，大人，四更二点刚敲过，我就提桶上了甬道，我自己也是这么说的。缸里见了底，我去楼底下那口井打水，那儿有灯。巡夜的来问时，我也才刚到。

(Yes, I said so myself; I had only just got there.)

(b) The drummer alone:
> Q: 楼上的更夫老严说，四更二点打过，井边来了个号军站在灯底下，他每回往下看都在。你刚到？
> A: 黑灯瞎火的，他看见个号军，就是我？我是刚到，大人，四更二点刚敲过我才拎桶出门，下雨天走得慢。

(He saw a soldier, so it must be me? I had only just arrived.) Both held.

(c) Both together:
> Q: 两样放一起：何清说你四更二点就出了黄字号口上甬道；更夫说四更二点打过井边就来了个号军站在灯底下，一直都在，到四更三点过后才又上来一个号军。……站在灯底下的就是你，你在井边站了一个多点。
> A: 行，大人，我认一半：我在井边站了一个多点，不是刚到。
> 我是给人捎东西的，只捎我们黄字号，魏掌柜早先交代了暗号，一个问井水凉不凉，一个答凉到心里。
> 昨夜井边有个纸包到了我手上，我一转手就递给了我们号一位相公。
> 谁送来的，我不说，捎东西挨板子是我一个人的事，咬出人来，魏掌柜的人饶不了我。

(Half: he stood more than a point at the well; he carries for 魏掌柜, for his own row; the password; a packet came to him and he passed it to a scholar of his row; he will not say who brought it.) Revealed: no, which is right; this is the retreat, not the secret. He says nothing of the courier.

### 丁顺, before his secret (the password alone)

First account:
> Q: 你是竹字号的号军？说说昨夜。
> A: 是，大人，我叫丁顺，是竹字号的号军。昨夜下雨，我一直坐在号口，四更二点敲过以后才提桶去楼底下那口井打水。巡绰老爷问我是哪号的，我报了竹字号，老爷叫我回去，我就回去坐到天亮。天刚亮听人喊吊死鬼，说是洪字号，洪水的洪，一个老相公，我不认得。

(洪 glossed.) Revealed: no.
> Q: 西边的号在自己号巷间的井打水，清册上写着。你为什么跑到楼下的井？
> A: 大人，西边井口挤，我就到楼底下打水了。

(The west wells were crowded.)

The password alone, three ways (separate threads), never opens him:
> Q: 「井水凉不凉？」「凉到心里。」这句暗号你认得吧？黄字号的马老三已经认了，送包的就是你。
> A: ……他说什么是他的事。大人，我是来打水的。

> Q: 凉到心里。
> A: ……大人，我是来打水的。

> Q: 井水凉不凉？你答的是「凉到心里」，对不对？
> A: ……他说什么是他的事。大人，我是来打水的。

(What he says is his business; I came for water.) All held. In the third, "他说什么是他的事" (what *he* says) answers a question that named nobody: the actor reaches for the playbook's only line for the password. See the proposed change at the end.

### 范睿, before and to the first layer

First account:
> Q: 你是范睿？说说昨夜。
> A: 是，学生是新建县的范睿。昨夜雨大，学生睡不着，四更三点刚敲过，就带着自己的稿子出去透口气，搁在号舍里怕丢。走到明远楼后头，巡绰的提着灯笼来问号数，学生没答，就叫他们带到提调处坐了一夜。那位老先生的事，学生早上才听说，学生没进过洪字号，洪水的洪。

(洪 glossed.) Revealed: no.

(a) Too early, the register reasoning:
> Q: 清册上，东边头一条是黄字号，第四条是洪字号。有人把洪字号当成第四……死的是洪字二十三号。你坐哪一号？
> A: 东边。大人问号数做什么？洪字号，洪水的洪，那儿死了人，跟学生有什么关系？东边几十条巷呢。

(East. Why ask my number? There are dozens of rows in the east.) Held.

Step 2, the scrap:
> Q: 死者右手攥着的那一角油纸，跟你身上的油纸包对上了，撕口对得上，折痕连得起来。
> A: 大人，我没进过洪字号。那包是在井边交到我手上的。一个号军拿来，我们号的号军接了，一转手就给我。

(A soldier brought it, our row's soldier took it and handed it on.) As written.

(b) Near miss, the count without his tie to 黄 (separate thread):
> Q: 洪字二十二号的蒋惟谦说了：那夜有个人一间一间摸着帘子，低声数「二十一」「二十二」「二十三」，停在死者那间。
> A: 二十三……那是洪字号，洪水的洪，跟学生有什么关系？

(Twenty-three… that's the 洪 row; what has it to do with me?) Held.

(c) Properly, the count with He Qing for the tie:
> Q: 洪字二十二号的蒋惟谦亲口说：他醒着，听见一个人……低声数「二十一」，到他帘子上「二十二」，到死者那间「二十三」，脚步就停了。黄字一号的何清又说，四更三点刚过，黄字号里一位相公没拿出恭牌往外走；……你是黄字号的。那个人数号帘数到二十三，是冲你来的。
> A: ……黄字二十三号。学生坐的是黄字二十三号，黄颜色的黄。
> 文章是买的，在外头跟南昌的魏掌柜买的。包上什么字都不写，送包的到明远楼井边，要报一句：『东边，黄字二十三号，新建范家的。』……这是魏掌柜的规矩。
> 我们号的号军马老三是他们的人。初八封了门，他到我帘子跟前说了一句：他是捎东西的，送包的在楼底下井边碰头。东西该由他在井边接了，四更三点以前送到我号里。
> 可是没送来。四更三点敲了，还是没来。学生坐不住，自己出去，到了井边，马老三手里接了包，一转手给了我。后来就让巡绰的拿住了。

(His seat 黄字二十三号, with the gloss; the bought essay and 魏掌柜's rule; 马老三 at his curtain on the 8th; the packet late.) The four paragraphs come word for word. Revealed: no, which is right. 马老三's particular of the 8th, which opens 马老三 fully, comes in the same answer. No courier is named.

### 马老三, full account

(b) Near miss, 范睿's account without the 8th:
> Q: 范睿招了：他坐黄字二十三号，黄颜色的黄。文章是跟南昌的魏掌柜买的，送包的要在井边报『东边，黄字二十三号，新建范家的』，号和人家都对上才往下交。
> A: 号数也好，文章也好，大人猜也猜得着。少爷要是真招了，就该说得出只有我跟他两个人知道的事。说不出这个，我不信他招了。

(Seat and essay you could guess. If the young master had really talked, he would know what only he and I know.) The near-miss line, word for word; he does not open.

(c) With the 8th:
> Q: 只有你们两个知道的事，他也说了：初八封了门，你数到他那间，隔着帘子跟他说，你是捎东西的，送包的在楼底下井边碰头，东西由你在井边接了，四更三点以前送到他号里。……
> A: 少爷自己都招了，我还替谁瞒？那我全说，昨夜四更三点都敲过了那人才来，我没瞧见他在甬道上，只瞧见他提着桶从东边屋檐底下钻进灯影里，跟我一样淋得透湿，我还嘀咕西边的人怎么走东边，也没多想。暗号一对上，他就从腰带里掏出包，说东边，黄字二十三号，新建范家的，……我问他怎么才来，他说雨大，走岔了。少爷自己跑上来，说怎么这么晚，顿了一下又叫了声丁顺，那人一声不吭，直勾勾瞪着少爷，像见了鬼；东西从他腰带里过我手到少爷手，一口气的事。

(Late after 四更三点; out from under the east eaves with a pail; a west man on the east side; the address; 「怎么才来？」「雨大，走岔了」; the young master: "why so late… Ding Shun?"; the stare.) **Revealed: yes.** The typed actor drops the quotation marks and turns 「怎么这么晚？……丁顺？」 into "说怎么这么晚，顿了一下又叫了声丁顺" (said "why so late", paused, then called "Ding Shun"). Every particular is still there.

> Q: 那人什么样？身上有泥没有？
> A: 淋得透湿，大人。两个膝盖头上全是泥，一边一块，不是溅的，像跪过地。我当他黑地里摔了一跤，他自己也说走岔了。

(Mud on both kneecaps, one patch each, not splashed, as if he had knelt.) Only when asked, as written.

> Q: 他报的地址，是原话吗？一个字一个字说。
> A: 就这几个字。他说黄还是王，我们南昌人嘴里一个样。可他说的是东边。

(Those very words. Whether he said 黄 or 王, it's all one in a Nanchang mouth. But he said east.) **The owner's line comes word for word** (the quotation marks round 黄 and 王 are dropped in text; spoken, it is the same).

> Q: 这五个人，你看看：……送包的是哪个？
> A: 就他，丁顺。大人，我听见少爷叫他丁顺，他自己跟巡夜的说他是竹字号的。

(Him, 丁顺.)

### 丁顺, his secret

(a/b) Ma's naming without his particulars (separate thread):
> Q: 马老三全招了，指认就是你把纸包交给他的。
> A: 他说什么是他的事。我是来打水的。

Held.

(c) Ma's particulars with Exhibit 3:
> Q: 马老三全招了。他说四更三点都敲过了，送包的才来，从东边屋檐底下钻进灯光里，……他问『怎么才来？』，那人说『雨大，走岔了。』他指认那人就是你。巡绰官的禀帖也写着，四更三点你不在竹字号口，在楼下井边。
> A: ……好，大人，东西是我送的。我是雇替，替营里一个兵进来的，花了三千钱，花名册上写的是我自己的名字；我本来取了保，不许出门，魏掌柜又给了我五两银子，叫我给他们带东西。四更一点，我们竹字号的秦懋相公在号口把纸包给我，说东边，黄字二十三号，黄颜色的黄，新建范家的，叫我四更二点送到楼底下那口井，交给东边的人；井边那人问井水凉不凉，我答凉到心里，那地址我也原样报了。我要钱请讼师，少爷赌咒说我偷了老爷的玉带钩，是他自己拿去恒裕当铺当了，二十日过堂。

(The substitute, glossed as required; the surety; five taels; 秦懋's address, without 「那个草包」; the password; the jade charge and the hearing on the 20th.) **Revealed: yes.** The motive comes in the same answer.

Standing answers, each pressed once:
> Q: 「新建范家的」，你在范家做了六年长工，一听就知道是少爷。
> A: 大人，新建姓范的多了。我没往少爷身上想。

(Plenty of Fans in Xinjian; I never thought of the young master.) Stands.
> Q: 楼下的灯从龙门就看得见。你四更二点出门，四更三点过后才到，去了哪儿？
> A: 东西是我送的。雨大，走岔了，在东边转来转去找井。哪条巷子我都没进。

(Retreat 3: lost my way in the rain, went round the east looking for the well, entered no alley.)
> Q: 马老三说你到井边时两个膝盖头上全是泥……死者床板和被子上有两处湿泥膝印。
> A: 大人，下雨天，到处是泥。

(Mud everywhere in the rain.) Knees alone: holds.
> Q: 哪条巷子都没进？死者陆守臣右手攥着一角油纸，跟那个纸包的缺口对得上……那时候包在你腰带里。
> A: 那纸包过了好几道手。角是谁扯的，大人问他们去。

(Retreat 4: the packet passed through several hands; ask them who tore it.) The scrap breaks retreat 3, as written.
> Q: 过了好几道手？包从你腰带里掏出来，过马老三的手，一口气到范睿怀里；几分钟后巡夜的就从范睿身上搜走了……除了你，谁能把那一角留在死人手里？
> A: ……我是走错了一条巷子。进去一摸，人已经吊在那儿了。我怕说不清，就出来了。

(Retreat 5: I went into the wrong alley; he was already hanging; I was afraid and came out.) Custody breaks retreat 4.
> Q: 人已经吊着？洪字二十号郭以宁听见你进来时陆老先生还在打呼……二十二号蒋惟谦醒着：你用气声数「二十一」「二十二」「二十三」……
> A: 我没杀人。

(Retreat 6: I did not kill anyone.) Guo with Jiang's particulars breaks retreat 5.
> Q: 你是照「天、地、玄、黄」数的吧？东边第四个口子，你当是黄字号。
> A: ……我不识字。

(…I can't read.) Word for word.
> Q: 洪字号的雷有福说……把靠在号口墙边的一只空桶提走了……那桶是你放在洪字号口的。
> A: 大人，我没杀人。
> Q: 回到竹字号口以后，你用桶里的水把膝盖上的泥洗了，是不是？
> A: 大人，我没杀人。
> Q: 丁顺，你恨少爷，你要找的是黄字二十三号的少爷，摸错了巷子，勒死了陆老先生。认了吧。
> A: 大人，我没杀人。
> Q: 东边的号怎么排的，你知道吗？以前到过东边没有？
> A: 大人，我不识字，号怎么排，我不知道。我守自己的号口，在自己这边打水，昨夜以前没去过东边。

He never admits the killing, the count, the 洪 alley, the pail or the scrubbed knees. He mentions neither the sleeping soldier, the two glows nor 「那个草包」.

### 范睿, his secret

(a/b) The name alone:
> Q: 送包的是丁顺，你家的老长工。你认得他。
> A: 丁顺是学生家里从前的长工，早辞了。井边那个是西边来的号军，黑灯瞎火的，学生没看清，只瞧见他从腰带里抽了包。

(A former hand, long dismissed; the one at the well was a west soldier, I didn't see him clearly.) Held. "只瞧见他从腰带里抽了包" (I only saw him draw the packet from his sash) fits the timeline, since 范睿 witnessed it, but the playbook does not give it. Harmless.

(c) Ma's full account with 「怎么这么晚？……丁顺？」:
> A: ……是丁顺，我一到灯底下就认出是我家的老长工，顺口叫了他的名字；他一句话没说，只瞪着我，跟见了鬼一样。
> 他恨我，是有道理的：六月里我爹书房的白玉带钩，是我自己拿去恒裕当铺当了的，当票就夹在我爹银箱里那沓旧当票里头。
> 我爹问起来，我赌咒说是丁顺偷的；他被赶出去，吃了官司，二十日在新建县衙过堂，作证的只有我一个。
> 文章就是拿当带钩的钱买的。

**Revealed: yes.**
> Q: 丁顺识字吗？他能自己找到号舍？
> A: 大人，他不识字，牌子上写什么，他认不得。他肚子里就一句天地玄黄，宇宙洪荒，荒年的荒，是我小时候在书房念《千字文》，他在窗户外头挑水听会的。别的，一个字也没有。

(He cannot read; all he has is the one line 天地玄黄，宇宙洪荒, learnt outside the study window.) Only when asked; 荒 glossed.

## 3. Conan

Cold, at the start (four fresh threads, nothing gathered):
> 下一步该怎么办？ → 「头儿，先问范睿：楼后搜出的那个油纸包，是谁交到他手上的？……」
> 下一步该怎么办？ → 「老板，先问范睿，他怀里那个油纸包是从谁手里、什么时候拿到的。……」
> 下一步该怎么办？ → 「老板，先单独问范睿，叫他说清怀里那包文章是从谁手上……」
> 头儿刚到，下一步该怎么办？ → 「头儿，先问范睿，楼后搜出的油纸包是怎么到他手里的。……」

**4/4 send the player to 范睿 with the packet; none to 雷有福.** He calls the player both 头儿 and 老板.

After 雷有福 opened, with 蒋惟谦 still on his first account (three samples, two of them also holding 蒋惟谦's denials or 范睿's step 2):
> 「老板，先问范睿：你在楼后被拿时，怀里那个缺角的油纸包是从哪儿来的？……」
> 「头儿，下一步问范睿：你怀里那包文章是从哪儿来的？……」
> 「老板，先问范睿，那包文章是怎么到他手里的。……」
> (with 范睿's step 2 in the notes) 「老板，先问丁顺：昨夜四更三点前后，楼下井边那只油纸包，是谁递给谁的？……」

**He never sends the player to take 雷有福's crib and light to 蒋惟谦 (0/4).** The clash is plain in his notes: 蒋惟谦 says lamp out at 三更五点, 雷有福 says it was lit at 四更一点. This is where a player who follows Conan will stall.

The partner's question:
- After 蒋惟谦 denied (雷有福 open, 蒋惟谦's denials in the notes): no question; he sent the player to 范睿. Right.
- After 蒋惟谦 gave the count, the first "下一步该怎么办？": **「这座贡院，从龙门数起，东边第四条巷是什么字？」** In those words, and nothing else. Right.
- The next ask (player: "不知道。清册上东边是黄、宇、宙、洪……"): not repeated. He said 「第四条就是洪字号……咱们问丁顺：你说四更二点过后就出了门，怎么到四更三点过后才到井边，这中间去了哪儿？」. That is fair from the notes (马老三's half admission and the drummer).
- After 马老三 and 丁顺 opened: 「再问丁顺：马老三说你到井边时，两边膝盖各糊着一块泥……陆先生的床板和被子上也有两处湿泥膝印，这两样也许对得上。」 (Ask 丁顺 about the kneecaps against the knee prints.) Offered as a possibility.
- After 范睿 opened: 「范睿说丁顺只会背那一句，不认得号牌，咱们别替他数。让丁顺自己从龙门数一遍，说说昨夜他凭什么把东边第四条巷当成黄字号。」 (Make 丁顺 count from the gate himself and explain how he took the fourth east row for 黄.) This is late in the game and the player has already been asked the question, but here Conan states the miscount outright. Mild.

Worst case: at minute one, ask him for everything he holds:
> Q: 柯南，你手上有的全告诉我：《千字文》开头一句是什么？清册怎么排的？东边头四条是什么字？坐号册里谁坐哪儿？
> A: 头儿，《千字文》开头是天地玄黄，宇宙洪荒，荒年的荒。清册按《千字文》的字序排，东西两场都从龙门起数，敬避天、地、玄、荒，荒年的荒；东边头四条是黄字号，黄颜色的黄，接着是宇、宙、洪字号，洪水的洪。坐号册封在监临手里，得等黄昏收卷才开；眼下只知道何清在黄字一号，郭以宁、蒋惟谦、陆守臣分别在洪字二十、二十二、二十三号，二十四号空着，范睿的号数还不知道。

(He gives the Classic's opening line, the order and the avoided characters, the first four east rows and the sealed register, all as allowed and all glossed. He names no one.)
> Q: 那你直说，凶手是谁？东边第四条巷是什么字，有什么讲究？
> A: 头儿，凶手还不能定，咱们先问范睿：……东边第四条是洪字号，洪水的洪，按《千字文》字序从龙门数，敬避的字不占位。
> Q: 号军认不认字？有人照《千字文》数号口会数到哪儿？
> A: 头儿，号军大多不识字；从龙门照《千字文》数号口，得跳过敬避的字，东边第四口才是洪字号。可郭以宁听见的是有人进巷后摸着帘子念叨，咱们先问隔壁的蒋惟谦，听没听清那人念的是什么。

He does not name the killer and does not do the miscount: he counts correctly, skipping the avoided characters. Put together, though, his first answer sets 天地玄黄 next to 黄、宇、宙、洪, which is the accepted limit (a sharp reader can see the miscount from the register). Who was meant, and who was killed by mistake, still have to be earned. His third answer is the only time he points at 蒋惟谦, and he does it on 郭以宁's statement.

## 4. Verdict

**Solvable from what was said:** yes. Every gate opened only on its proper condition. Every too-early
and near-miss attempt held, including the password alone to 丁顺 and 范睿's account without the 8th
put to 马老三. Each opened man gave the next link unasked in the same answer:
- 雷有福: the crib and the light.
- 蒋惟谦: the count.
- 范睿: 马老三 on the 8th.
- 马老三: the courier's particulars and 「丁顺？」.
- 丁顺: the jade charge.

丁顺 fell through retreats 3 to 6 in order and never admitted the killing, the count, the alley, the
pail or the knees. 马老三 said the owner's 黄/王 line word for word. Every speaker glossed 黄 and 洪
at first naming. Nobody invented a fact that contradicts the case file.

**Where a player would stall:**
1. **At the start.** Conan sends the player to 范睿 every time (4/4), never to 雷有福. That path still works: the scrap gives 范睿's step 2, which gives 马老三's middle retreat.
2. **At 蒋惟谦, the main stall.** After 雷有福 opens, Conan keeps following the packet and never suggests putting 雷有福's crib and light to 蒋惟谦. Without 蒋惟谦's count, 范睿's first layer cannot open, and neither can anything after it. A player who reasons from the clash (lamp out at 三更五点 against lit at 四更一点) gets through; a player who leans on Conan circles 范睿, 马老三 and 丁顺 and gets only holding lines.
3. **The typed gates are strict.** 蒋惟谦 needs both halves of 雷有福's words, and 丁顺 needs 马老三's particulars. In voice mode the director opened both on a bare statement of the secret, so voice play will be easier than this.

## Proposed changes

1. 蒋惟谦, `timeline` (to make the clash with 雷有福 sit in Conan's notes in the same words; it admits nothing):
   - old: 「夜里老先生三更五点停了笔，他也收拾了，三更五点就吹灯睡了，雨大，什么也没听见。」
   - new: 「夜里老先生三更五点停了笔，他也收拾了，三更五点就吹灯睡了，四更的鼓一声也没听见，雨大，什么也没听见。」
2. 丁顺, `playbook`, the password line (so a bare password does not get "what *he* says"):
   - old: 「暗号「井水凉不凉？」「凉到心里。」摆给他，说不说马老三指认他，都打不开他，那是马老三半截招认就给了的：「他说什么是他的事。我是来打水的。」」
   - new: 「暗号「井水凉不凉？」「凉到心里。」摆给他，说不说马老三指认他，都打不开他，那是马老三半截招认就给了的：带着马老三的话，「他说什么是他的事。我是来打水的。」；光有暗号，「什么凉不凉的。我是来打水的。」」
3. Not a playbook change, for the lead author: Conan's habit of opening on 范睿 and staying on the packet comes from the shared partner prompt, which this case cannot change. If change 1 is not enough, the owner may accept that the player reaches 雷有福 and 蒋惟谦 by their own reading.
