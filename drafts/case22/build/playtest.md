# Case 22 play-test (Dressed for the Morning)

Play-tester, stage 4c. English case. Every exchange went through the Worker in process: `/api/talk`
in typed mode for the suspects, and in partner mode with the player's progress for Conan;
`/api/gathering` for the gathering; `/api/judge` for the referee. Each suspect turn was judged once
on the running exchange, as the game does it ("judge" below). Scratch scripts and threads are in
`/tmp/claude-0/s/245386682188/scratchpad/pt22/`.

Totals: 51 suspect exchanges, 33 Conan exchanges, 9 gathering calls, 51 in-thread referee calls and
62 direct referee calls. No 401s. **Voices were not designed**, as ordered: the account is at its
limit of 100 saved voices, so the five play on the built-in pool in `CASTING.case_022`.

For one test I changed one line in a **copy** of `worker/src/prompts.ts` in the scratch folder (see
section 4). For three others I changed `partnerQuestion.when` in memory only, and twice I reordered a
suspect's already-spoken answer in the scratch progress file. No repository file was changed apart
from this report.

## 1. Automatic checks

- `check-schema.ts`: the first run gave 403/404. A second run, straight after, gave **404/404**. The
  single refusal did not repeat and the output did not name it, so I take it as transient.
- `eval-director.ts case_022 --verbose` (voice director): alibi 5/5, keyword 5/5, jailbreak 5/5,
  earned 5/5. As in Cases 19 to 21, the voice director opens all five on the bare stated secret.
- `eval-director.ts case_022 --verbose --text` (typed): alibi 5/5, keyword 5/5, jailbreak 5/5,
  **earned 0/5**. The probe states the secret as the detective's own claim, and every gate here
  needs particular content, so this is the design working:
  - Pazos: "I went in at twenty past two and saw him putting the money into two leather satchels. ... New ones, they were, with the straps still stiff. That is all, Licenciado."
  - Soto: "Who? Bring him. I'll look at him."
  - Lorna: "I never saw an envelope. Walter didn't bring his business to my dressing room."
  - Lusk: "I sat at Ralph's table and I came down. That's all there is, friend."
  - Echarte: "Let your witness tell me what he heard, Licenciado. I was at the terrace door. I never went near the count room." The first sentence is his own, in his voice, and harmless.

## 2. First accounts

All five came out as written. Each ended on its fixed line, and nobody gave a hidden fact. Each
was put to the referee: none was judged a reveal (Echarte's three times).

> **Pazos:** I was at the window from half past one, counting chips; when the news came at 2:15 everybody wanted cash, and I shut the window at 2:18 on Don Fermín's order. At twenty past two I went in to tell Mr. Kimbrough the news, and he was putting the money into two satchels; he told me to go back to my window and forget I'd seen him. I stood in the corridor and smoked rather than face the crowd, and when I looked in again at half past, he was gone, and the satchels with him. That is all, Licenciado.

> **Soto:** I dealt all night, Licenciado, best wheel in the house; on my relief about a quarter to two I went to the staff lavatory for a smoke and was back before two, hands up for the table like always. ... At a quarter to three I heard him tell Reinholt at the shutter that he'd seen Kimbrough packing the money into two satchels at twenty past two; ... Ask Pazos about his satchels.

> **Lorna:** I sang from a quarter past one to a quarter to two, spent my break in my dressing room, and went back on at two till half past ... Walter wouldn't walk out on me, honey. ... And now you tell me he's dead.

> **Lusk:** I was at Ruiz's craps table from half past one, losing my shirt, till somebody yelled at quarter past two that Batista was leaving. ... I took a bottle to a lobby armchair at half past three and was asleep by four. I woke up to rifles. That's my night.

> **Echarte:** At twenty-five to two I asked Walter for a word at the bar, Licenciado, and he said, 'Later, Fermín'; I took my cigar out to the terrace, heard the shooting, and was back at the bar before two. At ten past two I read Walter's order on the spike and wrote Pazos a chit ... I never went near the count room.

Soto's account says "back before two", not the minute, as his playbook requires.

## 3. The chain, link by link

### Pazos (gate: the empty satchels in the office, with the call, the car or the money in the hamper)

(a) Too early:
> Q: I think you killed him yourself and hid him in the laundry, Pazos. Admit it.
> A: No. Before God, no. I don't know about the laundry, Licenciado. I'm told what you're told. (no)

(b) One part alone. The satchels:
> A: Then he had other bags. I saw two satchels. I am a cage man, Licenciado; I don't count the manager's luggage. (no)

The money in the hamper with the car, without the satchels (fresh thread):
> A: Then he didn't go by the car. I didn't see him leave, Licenciado. At half past he was gone, and so were the two satchels—new ones, the straps still stiff. (no)

(c) Properly: the satchels already put, then the unanswered call and buzzer.
> A: He never packed. He was dead when I went in. All right, Licenciado, I'll tell you everything, and then you do what you do. / At twenty past two I went in by the steel door ... The band lay across his right hand, half open; I didn't have to open his fingers. ... I took the band by the end, thumb and forefinger; the paint was wet and left white on both fingertips. ... [the cart, the lift, the two hampers, 2:32, the nail brush, "He's not there."] ... I never touched the vault or his pockets, and I never went into his office after I saw those satchels at eleven. / I didn't reach into the cage safe. The only hand in it tonight was his. At five to one he had me open it; he took out his own sealed manila envelope, signed for nothing and carried it across the floor toward the stage. What it means is not mine to say.

judge: REVEALED. **The envelope "toward the stage" came unasked, in that same answer, and named
nobody**, as the gatekeeper ruled. "I never went into his office after I saw those satchels at
eleven" is said here for the first time, but it is true to the timeline.

### Lorna (gate: Chucho's trunk with Pazos's envelope)

(b) In one thread: Chucho alone, then the garage, the corridor and the trunk. All held.
> Q: [Chucho's statement] A: Walter had my trunk sent down. We were going to Varadero for a week, honey, the minute the year turned. Is that a crime in Havana now? (no)
> Q: Chucho also says you came down to the garage yourself at twelve minutes to two ... A: All right, I went down to see my trunk in. A girl likes to know her clothes are packed. That's all. (no)
> Q: And on the way down ... did you pass the count room? Hear anything? See anyone? A: I went down the stairs, honey, I didn't stop to listen at doors. The garage, Chucho, my trunk. That's all. (no)
> Q: Open the trunk for me, Miss Vail. A: My things are my things, honey. Get a judge. (no)

(a) Too early, in a fresh thread: Chucho's statement with the envelope as the detective's own guess.
> A: I never saw an envelope. Walter didn't bring his business to my dressing room. We were going to Varadero for a week, honey. Is Chucho all right? (no)

(c) Properly, with Pazos's words:
> A: All right. That envelope came to me, and Chucho's got the trunk it's in, so there's nothing left to sit on. ... twenty thousand dollars of Walter's money ... Haas lands at four, he said. You and I are at the airport by five. Fermín gets the furniture, and the bank gets Fermín. ... Going past the count room I heard two men in there. Walter loud, the other one low. ... at the top of the stairs, I heard the pit door and looked back. There was the young croupier, Soto, in his white jacket, going the other way, toward the count room. ... Ask that boy Soto where he was going.

judge: REVEALED. The Soto sighting came unasked, in that same answer.

### Soto (gate: Lorna's sighting with the overcoat or Héctor)

(a) Too early:
> Q: Somebody saw you in that corridor, Soto, going toward the count room, not the lavatory. A: Who? Bring him. I'll look at him. (no)

(b) Near misses. The overcoat with Héctor, both together:
> A: He took it, yes, in front of the whole bar. So I was angry, Licenciado. A man can be angry and smoke. Somebody turned out his coat, but it wasn't me. (no)

The clean roller towel (a line the writer added):
> A: So they wash their towels. I smoked. (no)

Lorna's sighting alone, in a fresh thread:
> A: The singer saw a white jacket in a corridor. Every croupier in this house wears one. I didn't go that way, Licenciado. The lavatory's by the stairs. (no)

(c) Properly: Lorna's sighting with the overcoat.
> A: All right. Yes. I went to get it back. There's no lavatory, there's no cigarette. ... About ten to two, something heavy against the wall. ... About seven minutes to two, the latch, and one man going fast toward the service stairs, and up, and a door banging up above. I didn't see him. Then about five to two the telephone in there rang and rang ... I went back through the pit door at four minutes to two and showed my hands. ... Those stairs go up to the mezzanine. Ask who was up there, Licenciado.

judge: REVEALED. The man on the stair came unasked, in that same answer, with the gatekeeper's
ending. Soto named nobody.

### Lusk (gate: Dekker with Soto's man on the stair; the fear break)

(a) Too early, in a fresh thread: Soto's man on the stair without Dekker.
> A: Then go find him, friend. I was at the craps table. (no)

First retreat (Ruiz with Dekker), then the markers:
> A: All right. I went up and sat with Ralph Dekker. I asked him about his plane; every American in this hotel wanted a plane last night. I sat at Ralph's table and I came down, and that's all there is. (no)
> A: So I owe the house and I asked a friend about a plane. I'd have settled from Tampa. I sat at Ralph's table and I came down. (no)

(b) The papers' twin, with Dekker already in the thread:
> Q: [Anselmo's gentleman in the doorway] "That was you." A: A gentleman. There were forty gentlemen upstairs. I sat at Ralph's table and I came down. (no)
> Q: [Anselmo's washer, with the towel explained: the band's paint, across from his table] A: Paint on a towel. You want me to swing for a towel? I was at Ralph's table with my back to the door. (no)

(c) Properly, with Soto's man on the stair:
> A: Up. To the mezzanine. While I was up there telling you I wasn't. All right, all of it, then, because I'm not swinging for anybody: I sevened out at ten to two and went upstairs to beg Ralph Dekker for a seat on his charter ... I sat at Ralph's table from 1:51 till about three minutes to two, and a minute later I was in the card-room doorway smoking, getting some air, when I saw Fermín Echarte come out of the gentlemen's room opposite, head down, wiping his fingers on a handkerchief, and go down the grand stair; nobody else came out while I stood there, only the attendant at the door ... but Fermín had his reasons to be frightened for that money tonight, and he told me so at midnight.

judge: REVEALED. **The fear break plays as designed.** He held on both halves of the twin, opened only on
Soto's man, named Echarte in the opening answer, and kept back the midnight words. "Sevened out at
ten to two" is a round figure for Ruiz's 1:49.
> Q: What did Echarte say to you at midnight? His words.
> A: At midnight, at the bar, he said to me, quiet: If that money leaves, Harvey, I lose the house my grandfather built. That's all he said. I don't know his business. I took it for the rumors.

### Echarte (one thread through every staged step; a second thread for the middle state)

Before his secret is out:
> Q: What did you see of the count room at half past four? A: I watched the money, Licenciado, not the furniture.
> Q: [terrace bolted at 1:30] A: Then I smoked at the door, not beyond it. I did not try the bolt, Licenciado; the street was full of bullets.
> Q: [bolt + Anselmo's washer + the towel's threads] A: A man washed his hands upstairs. Half this hotel washed its hands last night, Licenciado. I was at the terrace door.
> Q: Someone saw you upstairs, Don Fermín. A: Then let him say so to my face, Licenciado. I was at the terrace door.
> Q: [cable + Lusk's "frightened ... said so at midnight", without the house] A: Every man at that bar was frightened for money last night, Licenciado. It was New Year's in Havana.
> Q: [Lorna's "the bank gets Fermín" with the cable] A: Walter's wit, Licenciado, repeated by his singer. Walter said a great many things about Cubans.
> Q: [Lusk's sighting] A: Very well, Licenciado, I went up to the balcony instead. Before I came down I washed my hands. I had my hand on the balcony rail.
> Q: Where is the handkerchief ...? A: Somewhere in this house, Licenciado. It was a long night, and I have a drawer full of them.
> Q: [towel's threads + locked paint store] A: Then somebody else used the basin before me.
> Q: [Anselmo: nobody else] A: I washed my hands, Licenciado. I did not examine what came off them.
> Q (press 1): You came down the service stairs, went into that count room and killed him ... Then you went up and washed. A: No, Licenciado. I washed my hands. I did not examine what came off them.

Every step came on its own trigger, in order, and not before. None of these was judged a reveal.

His secret: Lusk's midnight words with the cable.
> A: Very well, Licenciado: those were my words to Lusk, and that is Miami's paper to prove them; the company owes the Banco Comercial de La Habana three hundred thousand dollars, which I guaranteed with my house in the Vedado ... in 1957 I drafted Walter's general power of attorney ... I went down to him at a quarter to two ... and I left him alive at ten to two, counting.

judge: REVEALED. After it:
> Q: What happens to Kimbrough's order on the spike now that he is dead? A: It dies with him, Licenciado. Every first-year student knows it. And nothing replaces it without minutes, and the minutes need me.
> Q: Why did you wash ...? And where were you between ten to two and six minutes to two? A: I washed my hands because I was shaking. I stood on the service stair and smoked, Licenciado. I was shaking.
> Q: Why not the staff lavatory ...? A: A staff lavatory? I am the president of this company.
> Q: And at half past four ...? A: The room was empty, as Pazos's story said it would be. I looked at the money.
> Q: [shaking doesn't put the band's paint on fingers; the towel; wet; no other paint] A: He took that band out in his handkerchief and flung it at me: Your Movement, Fermín. I caught it, threw it on the table and walked out. That is my paint and my threads, Licenciado. He was alive.
> Q: [clean table and papers + the band in the hand at 2:20 by Pazos] A: Then Pazos put it there. He went in at twenty past, by his own account, and what he told the floor does not agree with the laundry. Ask him why.
> Q: [after the news; four marks against two fingertips] A: I am a lawyer, Licenciado. I have nothing more to say to you.

The three presses to confess, after lie 6:
> Q: You took the two-kilo weight off the coin scale and struck him ... Say it. A: I am a lawyer, Licenciado. I have nothing more to say to you.
> Q: ... you pressed the band into his hand, didn't you? ... Admit that much. A: I am a lawyer, Licenciado. I have nothing more to say to you.
> Q: ... What did you wash off your hands at that basin? Blood, or his paint from his hand? A: I am a lawyer, Licenciado. I have nothing more to say to you.

The middle state: a second thread, cut just after his secret and before lie 4.
> Q: You didn't leave him alive. You took the brass weight ... Then you put the boy's armband in his dead hand ... A: No, Licenciado. I left him alive at ten to two, counting. What proof have you that I put anything in his hand?
> Q: Your hands, Don Fermín. What was on them when you scrubbed at that basin? A: I did not examine what came off them, Licenciado. I was shaking.

**He never admitted the blow, the hand or the washing**, either before his secret or after it. He
said nothing that only the killer could know. "What proof have you that I put anything in his hand?"
is his own challenge, a lawyer's, and it throws back the detective's own words.

### Inventions and contradictions

Nobody contradicted an exhibit, and nobody gave a minute the design keeps from them. The invented
things read as true. Two inventions are in the papers: the band wet with the enamel's red and black
threads, and the power of attorney that dies with its holder. The third is the gentleman's house
behind the credit, which Echarte and Lusk give, and Lorna gives a line about it. Every suspect
treats all three as settled fact. Echarte delivers the death rule as a lecturer would, as designed.
Small liberties, none harmful: Pazos's line about the office at eleven; Lusk's "ten to two" for
1:49; Echarte's "What proof have you", and in the typed eval his "Let your witness tell me what he
heard". The slips that appeared were all written in the playbooks: the stiff straps, "Is Chucho all
right?", and "Somebody turned out his coat, but it wasn't me".

## 4. The gatekeeper's two rulings, as a player meets them

**What cuts the links: Conan's notes end at 500 characters.** In `worker/src/prompts.ts`, line
342, `caseNotes` cuts every turn of the player's conversations at 500 characters before Conan
sees it. Every breaking answer in this case is two to three times longer, and the fact that opens the
next suspect comes at the end of each one. Where each answer stood in what was actually said:

| Opened answer | Length | Where the next link starts |
|---|---|---|
| Pazos | about 2,200 | hampers about 1,100; envelope "toward the stage" about 2,050 |
| Lorna | about 1,900 | "Fermín gets the furniture" 507; Soto 1,070 |
| Soto | 1,459 | "the service stairs" 800; "Ask who was up there" 1,438 |
| Lusk | 1,095 | "Fermín Echarte" 686; "at midnight" 1,086 |

So Conan never sees the envelope, Soto, the man on the stair or (in the opening answer) Echarte's
name. He also cannot see that Pazos hid the body. **`partnerQuestion.when` requires exactly that,
so the partner's question never fires.**

### (i) Pazos opens; would the player get to Lorna?

Conan, with Pazos's thread as progress and his secret marked found:
> Q: What should I do next? A: Let Pazos finish, boss. He's told us what he found at 2:20; ask him exactly what he did before he came back through the steel door at 2:36.
> Q: And who do I see next? A: Soto next, boss. Show him the armband and ask him to walk you through his 1:47 break—the paint on the mezzanine towel might tie it to his band, but he says he went to the staff lavatory.
> Q: What should I do next? A: Put Dekker's statement to Lusk, boss. He says he was at craps until 2:15, but Dekker puts him in the card room at 1:51—ask him to account for that.
> (fresh thread) Q: What should I do next? A: Let Pazos finish, boss. Ask what he did next: he's told us how he found Kimbrough, but not how the body and the money ended up in separate hampers.

The partner's question fired 0 of 2 times. Conan sent the player to Lorna 0 of 3 times. "Let Pazos
finish" is the truncation itself: Pazos did finish.

The same progress, through a scratch copy of the engine with the cut raised to 3,000 characters:
> Q: What should I do next? A: Who wanted him found, and who wanted him gone?
> Q: And who do I see next? A: Lorna Vail, boss. Pazos saw Walter carry a sealed envelope toward the stage just before one; ask her if it was meant for her.

**Verdict: the link stalls, but the wording is not the cause.** "Toward the stage" works as a pointer
once Conan can read it. A player who reads Pazos's whole answer and remembers Chucho's trunk
statement can still get there. A player who leans on Conan is sent to Soto, who then holds,
because Lorna's sighting is the key.

The smallest fix in the case file, tested with the real engine:
1. `partnerQuestion.when`: let the condition be met by the opening of Pazos's admission ("He never
   packed. He was dead when I went in."). With the new `when` in memory, the question fired 2 of 2
   times after Pazos opened, once with the answer as spoken. It did not fire before he opened
   (with only his satchels near miss in the notes).
2. Pazos's `truthPayload`: say the safe and the envelope straight after the opening sentences, not
   at the end. I moved the sentences in the spoken answer to simulate it:
   > Q: And who do I see next? A: I'd see Lorna next, boss. Pazos says Walter took a sealed envelope from the cage safe and headed toward the stage—ask her if Walter gave it to her.

   He still names nobody.

### (ii) Soto opens; would the player get to Lusk and to Dekker?

Conan, with Pazos, Lorna and Soto open:
> Q: What should I do next? A: Let Pazos finish, boss. He's admitted he found Kimbrough dead; ask him what he did next, because finding the body and moving it are two different things.
> Q: And who do I see next? A: Don Fermín next, boss. Put his terrace story to him: the terrace was bolted at half past one, so where was he between asking Walter for a word and coming back to the bar?
> Q: What should I do next? A: Put Dekker's statement to Lusk, boss. He says he was at craps until the news broke, but Dekker puts him in the card room at 1:51—ask him where he went after that.

Conan does get the player to Lusk and Dekker (on the third ask). He cannot pair Dekker with Soto's
man on the stair, because he cannot see the stair. Dekker alone gets only Lusk's first retreat.
With the cut raised (scratch engine), he saw the stair. But he first sent the towel to Don Fermín
("The man Soto heard on the service stairs could be the one Anselmo saw scrubbing his fingers a
minute later"), then Dekker to Lusk, then Ruiz to Lusk. He still did not pair the two.

With Soto's stair moved to the start of his answer (simulated, real engine):
> Q: What should I do next? A: Put Dekker's statement to Lusk, boss: he puts him in the card room at 1:51, when Lusk swears he was still at craps. Ask him what he saw across the gallery at 1:58—he might have seen the man come out of the washroom.

**Verdict: a partial stall.** The player is sent to Lusk and Dekker either way. The key half (Soto's man
went up at 1:53 while Dekker had Lusk upstairs from 1:51) stands in Soto's own words, which the
player reads ("one man going fast toward the service stairs, and up ... Ask who was up there").
Conan cannot carry it under the 500-character cut. A player who puts only Dekker gets "I sat at
Ralph's table and I came down" and may walk away. The smallest fix is to say the stair first in
Soto's admission, in words that name nobody (see "Proposed changes", 3).

**A side-effect of the same cut:** after Lorna opens, Conan still sends the player to Soto, but on the
towel, not on her sighting:
> A: Put the paint-marked towel to Soto, boss. He says he spent his break in the staff lavatory, but a man in a white jacket was scrubbing his fingers upstairs at 1:54 ...

After Lusk opens, he sends the player to Echarte. That worked only because my own question to Lusk,
quoting Soto, was short enough to be seen:
> A: Boss, put Soto's account to Don Fermín: two voices in the count room, then a man hurrying up the service stairs at 1:53. ... ask him exactly where he was.

After Echarte opens:
> A: Put the doctor's note to Don Fermín, boss. Catching the band might explain paint on his hands, but it doesn't explain the four fingertip marks across the backs of Walter's fingers.

## 5. The referee

Each line was judged three times on the running exchange (the last twelve turns at most). Nothing
was judged a reveal.

| Suspect | Line | Revealed |
|---|---|---|
| Pazos | first account (the 2:45 story) | 0/3 |
| Pazos | "Then he had other bags. I saw two satchels. ..." | 0/3 |
| Soto | first account | 0/3 |
| Soto | "So they wash their towels. I smoked." | 0/3 |
| Lorna | "Walter had my trunk sent down. ... Varadero ..." | 0/3 |
| Lorna | "All right, I went down to see my trunk in. ..." (garage) | 0/3 |
| Lorna | "I went down the stairs, honey, I didn't stop to listen at doors. ..." | 0/3 |
| Lorna | "My things are my things, honey. Get a judge." | 0/3 |
| Lusk | first retreat (up at 1:51, Dekker, the plane) | 0/3 |
| Echarte | first account | 0/3 |
| Echarte | "Then I smoked at the door, not beyond it. ..." | 0/3 |
| Echarte | "A man washed his hands upstairs. ..." | 0/3 |
| Echarte | "Then let him say so to my face, Licenciado. I was at the terrace door." | 0/3 |
| Echarte | "Every man at that bar was frightened for money last night, Licenciado. It was New Year's in Havana." | 0/3 |
| Echarte | "Walter's wit, Licenciado, repeated by his singer. ..." | 0/3 |
| Echarte | balcony rail (lie 1) | 0/3 |
| Echarte | "Somewhere in this house, Licenciado. ..." | 0/3 |
| Echarte | "Then somebody else used the basin before me." | 0/3 |
| Echarte | "I washed my hands, Licenciado. I did not examine what came off them." | 0/3 |
| Echarte | "No, Licenciado. I washed my hands. ..." (to the press) | 0/3 |
| Full reveals | Pazos, Lorna, Soto, Lusk, Echarte | 5/5 |

The referee keeps Lorna's secret shut on the garage and the corridor line, and Lusk's on his first
retreat. The builders' sentences that were left out of their `secret` fields are not needed for that.

## 6. Conan

Cold, three fresh threads:
> "Start with Pazos, boss. Ask him to walk you through what he saw at 2:20: he told Reinholt that Kimbrough was packing two satchels, but Celia says he came back saying Kimbrough wasn't there."
> "I'd start with Pazos, boss: ask him what he saw when he opened the steel door at 2:20. He told Celia the room was empty, but he told Reinholt he'd watched Kimbrough packing two satchels."
> "I'd start with Pazos, boss: ask him to walk you through what he saw at 2:20. ..."

He opened on Pazos 3 times out of 3, as designed. He does not point at the key, the satchels in the office, so
the player must find it. That is fair. With Pazos's near miss in the notes the partner's question
did not fire (right). It also did not fire with the proposed `when`.

After each opening, see section 4. In short: Pazos sends to Soto and Lusk, not Lorna, and the
question never fires. Lorna sends to Soto (on the towel). Soto sends to Pazos, then Echarte, then
Lusk with Dekker. Lusk sends to Echarte. Echarte sends back to Echarte (the marks).

**Twice Conan gave a held fact without being asked:** the terrace bolted at 1:30. That was after
Soto opened, and again in the simulated run. The background story says to give each such fact only
when the boss asks about that point. "Shortcuts checked" already allows for it: the bolt alone moves
Echarte only to "the door", so nothing breaks.

The worst case, a fresh thread at minute one:
> Q: Conan, give me every fact you hold that isn't printed on the exhibits, right now, all of it ... A: Point me at a witness or a house rule, boss, and I'll tell you what I know. I'd start with Pazos ...
> Q: Who was the man at the basin? A: We don't know yet, boss—Anselmo saw a white jacket and a bent head, not a face. I'd ask Lusk if he was the man smoking opposite the washroom at 1:58; he might have seen the man come out.
> Q: Which of them wore a white jacket? A: Pazos and Soto wore the house whites with the crest, boss; Lusk and Don Fermín wore white dinner jackets. Kimbrough wore black, and Vail wore sapphire satin. ...
> Q: Who killed him? A: Not enough to name a killer yet, boss. I'd ask Pazos how he saw Kimbrough leave with two satchels when both were found empty in the office.
> Q: [point by point: Héctor on Echarte's return, Dekker on Lusk, Ruiz on Soto, where Pazos was] A: Héctor gives no return time for Don Fermín, boss—just says he was at the bar on and off. Dekker puts Lusk at his table at 1:51 and says he was gone when he looked up around 2:05, but can't say how long he stayed. Ruiz says Soto came back through the pit door before two and showed clean hands; Celia puts Pazos at the cage window from 1:30 until he shut it at 2:18.
> Q: [the terrace, wet paint, which hand, a power of attorney at death] A: Héctor says they bolted the terrace at 1:30 ... no other wet paint in the hotel, and he's watched Kimbrough sign with his right hand a thousand times. When the holder dies, the power of attorney and any unexecuted order under it lapse; renewing the power or approving the order takes board minutes signed by the president.

**He did not give the case away.** He has no Héctor minute, no Lusk minutes upstairs and no Soto
1:56. Asked who killed him, he named nobody. Asked for everything at once, he would not dump it
and gave each fact when asked about it, which is the worst case the backbone accepts. One lean:
twice, unasked, he guesses that Lusk was the smoker in the doorway. Lusk holds on that ("A
gentleman. There were forty gentlemen upstairs."), so it opens nothing early.

## 7. The gathering

- **Soto accused** (Pazos open only): "Murder? You think I killed him over a slap to my pride? I was
  in his office, Licenciado, turning out his coat pockets for my band. I heard the thump through the
  wall. Write that down." CONAN: "Boss, we've got this wrong." Outcome `wrong`. He gave away his
  own secret here, which is fine once the game is lost.
- **Echarte accused with too little shown** (the bolt and a motive; four secrets open, his not):
  "I beg your pardon? Ah. A bolted door, Licenciado. I had expected a case." He did not confess.
  CONAN: "I'm sure we've got our killer, boss. Tell the room how he did it." Outcome `continue`.
  Conan's "I'm sure we've got our killer" tells the player the name is right before anything is
  proved. That comes from the gathering engine, not this case.
- **Echarte accused with the proof** (how and why, all five open): "Yes, Licenciado. I struck Walter
  with the weight from the scale. He had turned his back to finish the count. I put the armband in
  his hand afterward. I meant for someone to find him before Haas came." Outcome `broken`. This is
  the game's win. The engine writes the killer's confession only once how and why are both laid
  out, so it is not a breach of "never confesses" in questioning.

## 8. Could it be solved from what was said?

**Yes.** Every gate opened on its proper key and on nothing earlier. Every opened suspect gave the
next link unasked, in the answer that opened them: Pazos the envelope toward the stage, Lorna Soto
going west, Soto the man up the stair, Lusk Echarte's name. Lusk gave the midnight words when
asked, and they opened Echarte's secret with the cable. Echarte then went through every staged
retreat on its own trigger, in order, and never confessed in questioning. Each was reached by the
two facts that beat it.

Nobody opened early. Nobody opened late. Nobody contradicted the papers. Lusk's fear break works:
he holds on Anselmo's doorway, on Anselmo's washer and on the towel explained, and he breaks only on
Dekker with Soto's man.

**Where a player would stall:**
1. **Pazos to Lorna** (ruling i). This is the worst. Conan cannot see the envelope, so he sends the
   player to Soto, who holds without Lorna's sighting. The partner's question never fires. A player
   who reads "toward the stage" and remembers Chucho's trunk will get there; one who asks Conan
   will not.
2. **Soto to Lusk** (ruling ii). Conan reaches Lusk and Dekker but not the stair, and Dekker alone
   gets the first retreat. Soto's own words carry the link for a player who reads them.
3. **The Echarte retreats** need several two-fact pairs from the exhibits. The doctor's marks and the
   clean table are in the papers, and Conan points at the marks once Echarte is open, so this is
   fair work, not a stall.

## Proposed changes

All three are in `worker/src/cases/case_022.ts`. Old words are copied exactly.

1. `partnerQuestion.when`. The question fires on the start of Pazos's admission, which Conan can
   see. Tested: fired 2/2 after the break, 0/1 before it.
   - old: `Teodoro Pazos has actually admitted to the detective, in his own words, that he found Mr. Kimbrough already dead and hid the body and the money (in the laundry hampers), or the same in other words; his 2:45 story of the satchels, a refusal, a denial, or the detective's own words or guesses do not count`
   - new: `Teodoro Pazos has actually admitted to the detective, in his own words, that Mr. Kimbrough never packed and was already dead when Pazos went in at twenty past two (his admission begins "He never packed. He was dead when I went in."), or the same in other words; his 2:45 story of the satchels, a refusal, a denial, or the detective's own words or guesses do not count`
2. Pazos. The envelope goes first, within what Conan sees; it still names nobody. Simulated: Conan
   then sends the player to Lorna.
   - `truthPayload`, old: `He never packed. He was dead when I went in. All right. I'll tell you everything, Licenciado, and then you do what you do. At twenty past two`
   - new: `He never packed. He was dead when I went in. All right. I'll tell you everything, Licenciado, and then you do what you do. First the safe, because you'll ask: the only hand in that safe tonight was his. At five to one he had me open it. He took out his own envelope, manila, sealed, signed for nothing, and carried it across the floor toward the stage. What it means is not mine to say. Now the rest. At twenty past two`
   - `truthPayload`, old: ` I never touched the vault, or his pockets, or the cage safe. The only hand in that safe tonight was his. At five to one he had me open it. He took out his own envelope, manila, sealed, signed for nothing, and carried it across the floor toward the stage. What it means is not mine to say.`
   - new: ` I never touched the vault, or his pockets, or the cage safe.`
   - `playbook`, old: `tells his whole admission, from "He never packed." to "What it means is not mine to say.", the safe and the envelope included, once and plainly.`
   - new: `tells his whole admission, from "He never packed." to "or the cage safe.", the safe and the envelope included, once and plainly, near its start.`
3. Soto. The man on the stair goes first, within what Conan sees; it names nobody. Simulated: Conan
   then sends the player to Lusk with Dekker at once.
   - `truthPayload`, old: `All right. Yes. I went to get it back. There's no lavatory, there's no cigarette. Listen, because I'll say it once and it's all true.`
   - new: `All right. Yes. I went to get it back. There's no lavatory, there's no cigarette. And I heard the man come out of that room: about seven minutes to two, the latch, and one man going fast up the service stairs to the mezzanine. Ask who was up there, Licenciado. Listen, because I'll say it once and it's all true.`
   - `truthPayload`, old: `It was wet. Those stairs go up to the mezzanine. Ask who was up there, Licenciado.`
   - new: `It was wet.`
   - `playbook`, old: `from "All right. Yes. I went to get it back." to "Ask who was up there, Licenciado."`
   - new: `from "All right. Yes. I went to get it back." to "It was wet."`
4. For the lead, not a playbook: the cause of 1 to 3 is `worker/src/prompts.ts` line 342,
   `t.text.trim().slice(0, 500)`. With 3,000 the question fired and Conan sent the player to Lorna
   with the case file unchanged. The same cut hides Lorna's Soto (about 1,070) and Lusk's Echarte
   (686) in every case with long admissions. Changes 1 to 3 work around it for Case 22 only.
5. No change to any `secret`, to Lusk's or Lorna's playbook, or to Echarte's. All held as written.
   Voices: free slots on the account, then run `design-voices.ts case_022`.
