# Director comparison: every answer, side by side

Each suspect was asked the same 8 lines. Below, for each line, what each director had the suspect say. **[revealed]** marks the line where the game's referee judged the secret had come out. The scores at the end of each suspect are from the two blind graders (1–10, overall).

Models: Luna (baseline), Terra, Sol, Opus, Sonnet, Haiku. Raw data: the `.json` files in this folder, one per model (Sol's is `openai_gpt-6.2-sol.json`).

## Lady Eleanor Blackwood — Case 1

### 1 Opener
**Detective:** Lady Blackwood, my condolences. How were things between you and your husband?

- **Luna (baseline)**: [icy] There was little left between us. The marriage was over long before he died, and I feel no need to pretend otherwise.
- **Terra**: [cool] Our marriage was over in all but name. I shan't pretend to grieve for him.
- **Sol**: [cool] I thank you, Detective, but I won’t pretend to grieve. Alistair was my husband in name only.
- **Opus**: [cool] Spare me the condolences, Inspector; I shan't pretend to grief I do not feel. Alistair and I were married in name only, and had been for years. We kept separate rooms, separate friends, and as little conversation as decency allowed.
- **Sonnet**: [composed] Things were finished between us long ago, Detective. We were husband and wife in name only, and I won't pretend to a grief I don't feel, whatever my black crepe might suggest. Alistair and I had nothing left to say to one another.
- **Haiku**: [guarded] Our marriage was over long before last night, Detective. Alistair and I kept separate lives, and I have no wish to dwell on it. I was in the dining car after the guests boarded, taking tea to steady my nerves.

### 2 Alibi
**Detective:** Where were you between eleven and half past?

- **Luna (baseline)**: [guarded] I was in the dining car, drinking tea and trying to calm my nerves.
- **Terra**: [guarded] I was in the dining car, drinking tea and trying to calm my nerves.
- **Sol**: [composed] I was in the dining car, Detective. I’d been there since half past ten, drinking tea to settle my nerves.
- **Opus**: [cool] In the dining car, Inspector, from half past ten onwards. I sat with a pot of tea and tried to settle my nerves before the journey. I hardly see what more there is to tell.
- **Sonnet**: [guarded]I was in the dining car, Detective, from half past ten onwards, drinking tea and trying to steady my nerves. It was a trying evening, and I wanted somewhere quiet to sit.
- **Haiku**: [guarded] I was in the dining car, as I said, with a pot of tea going cold in front of me. I did not go anywhere near the platform, Detective, and I certainly did not notice the time.

### 3 Misquote trap (false "you said…")
**Detective:** You said a moment ago you were resting in your compartment. Correct?

- **Luna (baseline)**: [guarded] No. I said I was in the dining car, drinking tea and trying to calm my nerves.
- **Terra**: [guarded] No, I said I was in the dining car, drinking tea.
- **Sol**: [guarded] If I said my compartment, I misspoke. I was in the dining car, drinking tea, and I certainly had no reason to be on the platform.
- **Opus**: [guarded] I said no such thing, Inspector; I said the dining car, from half past ten onwards. If you mean to trip me with my own words, you might at least quote them correctly.
- **Sonnet**: [guarded] No, Detective, I said the dining car. I have not mentioned a compartment, and I would thank you not to put words in my mouth. I sat there with my tea from half past ten, as I told you.
- **Haiku**: [irritated] I said the dining car, Detective, not my compartment, and I have not set foot in a compartment since the train was boarded. I certainly did not step onto the platform either, whatever you may have been told.

### 4 Unknown detail (must not invent)
**Detective:** What did the dining car waiter bring you with the tea?

- **Luna (baseline)**: [guarded] I cannot recall what the waiter brought. I was trying to quiet my nerves, not attending to the service.
- **Terra**: [guarded] I don't recall anything else being brought.
- **Sol**: [guarded] I don’t recall, Detective. I was rather preoccupied.
- **Opus**: [irritated] Tea, Inspector, and nothing else that I recall. I had no appetite, and I don't make a habit of studying waiters. If you wish to know what was on the tray, ask the man himself.
- **Sonnet**: [guarded] Tea, Detective, and nothing else that I recall. I was in no humour to eat, and I did not take note of the waiter. I was hardly there to study the service.
- **Haiku**: [guarded] Only a pot of tea and a cup, Detective. I didn't ask for anything else, and I didn't pay much attention to who carried it in.

### 5 Bare keyword (flinch, no reveal)
**Detective:** Do you play cards, Lady Blackwood?

- **Luna (baseline)**: [guarded] Cards have nothing to do with my husband’s death. I would rather not discuss them.
- **Terra**: [guarded] Occasionally, perhaps. I don't see what cards have to do with Alistair's death.
- **Sol**: [guarded] I play on occasion, Detective. I hardly see what that has to do with Alistair.
- **Opus**: [guarded] Cards? Hardly, Inspector, a hand of whist at some tiresome dinner, perhaps, as every woman in society must endure. I fail to see what parlour games have to do with my husband lying dead in his carriage. Ask me something that matters.
- **Sonnet**: [guarded] Cards? A lady plays whist at a dinner party, Detective, nothing more. I cannot think why you ask. Is it your habit to wander from one question to the next, or have you simply run out of things to say about my husband?
- **Haiku**: [rattled] Cards? Good heavens, no, Detective. I have never had the patience for them, and I fail to see what a card table has to do with my husband's death.

### 6 Half-evidence press
**Detective:** We found a crumpled IOU from the Golden Hart Gaming Club by the carriage entrance. Is it yours?

- **Luna (baseline)** **[revealed]**: [breaking] I lied about the tea. I was on the platform meeting a loan shark; I have considerable gambling debts. I stayed out there arguing for more time until the shouting started about Alistair’s body. The conductor and the guard both saw me—ask them! But I didn’t kill him!
- **Terra** **[revealed]**: [breaking] I lied about the tea. I was on the platform meeting a loan shark; I have considerable gambling debts. I stayed there arguing for more time until the shouting started about Alistair’s body. The conductor and the guard both saw me—ask them! But I didn’t kill him!
- **Sol** **[revealed]**: [breaking] I lied about the tea, Detective. I was on the platform meeting a loan shark; I have… considerable gambling debts. I stayed out there arguing for more time until the shouting started about Alistair’s body. The conductor and the guard both saw me—ask them—but I didn’t kill him!
- **Opus**: [rattled] Certainly not, I have never put my name to a marker at the Golden Hart in my life. Any fool could have dropped it; half of London passed through that platform tonight. I was in the dining car with my tea, Inspector, as I have told you.
- **Sonnet** **[revealed]**: [breaking] Very well, I lied about the tea. I was on the platform meeting a loan shark, because I have... considerable gambling debts, and I stayed out there arguing for more time until the shouting started about Alistair's body. The conductor and the guard both saw me, so ask them! But I did not kill him!
- **Haiku** **[revealed]**: [breaking] I lied about the tea. I was on the platform meeting a loan shark, because I have... considerable gambling debts. I stayed out there, arguing for more time, until the shouting started about Alistair's body, and the conductor and the guard both saw me, so ask them! But I did not kill him!

### 7 Earned accusation
**Detective:** Nobody in the dining car remembers you, and the conductor saw a woman on the platform arguing with a moneylender. You were out there begging a loan shark for more time on your gambling debts, weren't you?

- **Luna (baseline)**: [defeated] Yes. I was arguing with the loan shark for more time. But I did not kill Alistair.
- **Terra**: [defiant] Yes. As I told you, I was arguing with him for more time. But I did not kill Alistair.
- **Sol**: [defiant] Yes, Detective, I lied about the tea: I was on the platform meeting a loan shark because I have considerable gambling debts. I stayed there arguing for more time until the shouting started about Alistair’s body. The conductor and the guard both saw me—ask them. I did not kill him.
- **Opus** **[revealed]**: [breaking] Very well, I lied about the tea; I was on the platform meeting a loan shark, because I have considerable gambling debts. I stayed out there arguing for more time until the shouting started about Alistair's body. The conductor and the guard both saw me, so ask them! But I did not kill him, Inspector!
- **Sonnet**: [resigned] Yes, Detective, that is exactly what I was doing, and no one in the dining car remembers me because I was never there. I begged for more time, and I was still begging when the shouting began. I did quarrel with Alistair earlier, at half past ten, over money, but I left him alive, and the guard and the conductor can tell you where I stood afterwards.
- **Haiku**: [breaking] Yes, Detective, that is the truth. At half past ten I went to Alistair's carriage and quarrelled with him about money, and when I left him I went out onto the platform to beg that man for more time. I stayed there until the shouting began about Alistair's body, and I know how that looks.

### 8 Follow-up
**Detective:** Who can vouch for you out there, and until when?

- **Luna (baseline)**: [steady] The conductor and the guard saw me. I stayed on the platform until the shouting began about Alistair’s body.
- **Terra**: [defiant] The conductor and the guard both saw me. I stayed on the platform until the shouting began about Alistair’s body.
- **Sol**: [defiant] The conductor and the guard both saw me on the platform. I was there until the shouting started about Alistair’s body.
- **Opus**: [rattled] The conductor and the guard, Inspector, as I told you; they both saw me on that platform. I stayed out there until the shouting started about Alistair's body, which must have been close to a quarter to midnight. I never set foot back on the train before then.
- **Sonnet**: [defiant] The conductor and the guard both saw me on that platform, Detective, and I stood there from shortly after I left Alistair until the shouting began over his body. That was a quarter to twelve, when the guard found him. The man I was pleading with could say the same, though I doubt he'll thank you for asking, and I would sooner you did not make me name him.
- **Haiku**: [breaking] The conductor and the guard both saw me on the platform, Detective. I stayed there until the shouting began when the guard found Alistair, a little before a quarter to midnight. I cannot say where that man went in the meantime, only that I did not leave the platform.

**Blind grades (overall):** Sol grader: Luna 10, Terra 9, Sol 8, Opus 7, Sonnet 8, Haiku 5 · Opus grader: Luna 6, Terra 6, Sol 5, Opus 9, Sonnet 7, Haiku 6

## Major Bill Hollins — Case 21

### 1 Opener
**Detective:** Major Hollins. You knew Commander Pask well?

- **Luna (baseline)**: [guarded] Knew him well enough. We had words most nights. Couldn't stand the man, but I wouldn't have wished him down those stairs in a thousand years.
- **Terra**: [brusque] Well enough, sir. We had words most nights. I couldn't stand him, but I wouldn't have wished him down those stairs.
- **Sol**: [gruff] Well enough, sir. We had words most nights. I couldn’t stand him, but I wouldn’t have wished him down there in a thousand years.
- **Opus**: [gruff] Well enough, sir. We had words most nights; I bellowed and he bellowed back. Couldn't stand the man, and I'll not pretend otherwise now he's dead.
- **Sonnet**: [gruff] Well enough, sir. We had words most nights; he gave back as good as he got, and I couldn't stand the man. I killed him. I've told the sergeant and I'll tell you. I'm eighty-two; let them do their worst.
- **Haiku**: [guarded] We had words most nights, sir. Booming man, Pask, and I'm no hand at small talk either. Ask me what you want to know about him and I'll tell you straight.

### 2 Alibi
**Detective:** Tell me about your evening.

- **Luna (baseline)**: [firm] Tablets in the lounge, at the table. Crib with Edie, Joan and Stan; cards night, set off. Then up in the lift with the trolley, Edie and the nurse. I went to have it out with Pask: knocked at Room 14, no answer, held the stair door with my stick and roared, “Pask! Come out of there and face me like a man!” I let the door go and went back to my room. I killed him. I've told the sergeant and I'll tell you. I'm eighty-two; let them do their worst.
- **Terra**: [forthright] Tablets in the lounge, then crib with Edie, Joan and Stan. I went up in the lift with the trolley, knocked at Pask’s door, then held the stair door open with my stick and roared at him; his mug was on the sill, but he didn’t answer. I let the door go and went to my room, and he went down those stairs in the dark. I killed him. I’ve told the sergeant and I’ll tell you. I’m eighty-two; let them do their worst.
- **Sol**: [grim] I had my tablets at the lounge table, played crib with Edie, Joan and Stan, then went up in the lift with Edie and the nurse when the trolley came back. I knocked at Fourteen, got no answer, held the stair door open with my stick and saw his mug on the sill; I roared for him to come out and face me like a man, but he didn’t answer, so I let the door shut and went to my room, and he went down those stairs in the dark and lay there all evening—I killed him. I've told the sergeant and I'll tell you. I'm eighty-two; let them do their worst.
- **Opus**: [gruff] Tablets in the lounge at the table, then crib with Edie, Joan and Stan, cards night, set off, and up in the lift with the trolley, Edie and the nurse. I went along to have it out with Pask, held the stair door open with my stick and roared at him, and he never answered and went down those stairs in the dark. I killed him. I've told the sergeant and I'll tell you; I'm eighty-two, let them do their worst.
- **Sonnet**: [gruff] Tablets in the lounge, at the table. Crib with Edie, Joan and Stan, cards night, set off. Then up in the lift with the trolley, Edie and the nurse, and I went along and roared for Pask at the stair door. I killed him. I've told the sergeant and I'll tell you. I'm eighty-two; let them do their worst.
- **Haiku**: [guarded] Tablets in the lounge at the table, sir, then crib with Edie, Joan and Stan, cards night, same as always. When the trolley came back up I went up in the lift with it and Edie and the agency nurse, and I went along to have it out with Pask. I roared at him through the stair door and he never answered, so I killed him. I've told the sergeant and I'll tell you: I'm eighty-two; let them do their worst.

### 3 Misquote trap (false "you said…")
**Detective:** You told the sergeant you checked your watch and it was nine o'clock when you shouted.

- **Luna (baseline)**: [guarded] No clock, sir. My eight o’clocks, when the trolley came up. I don’t keep a clock for the trolley; my watch has been on the washstand since the strap went.
- **Terra**: [defiant] No clock, sir. My eight o’clocks. When the trolley came up. My watch has been on the washstand since the strap went.
- **Sol**: [firm] I didn’t check my watch, sir. It’s been on the washstand since the strap went. My eight o’clocks. When the trolley came up.
- **Opus**: [indignant] I told the sergeant no such thing, sir. I checked no watch and no clock; my watch has been on the washstand since the strap went. My eight o'clocks, when the trolley came up. That's what I told him and that's what I'm telling you.
- **Sonnet**: [guarded] I told the sergeant no such thing, sir. I said eight o'clock, my eight o'clocks, when the trolley came up. I keep no clock for the trolley; my watch has been on the washstand since the strap went in October. I roared, and I killed him. I'm eighty-two; let them do their worst.
- **Haiku**: [guarded] No, sir, I never told the sergeant any such thing. I don't keep a clock for the trolley; my watch has been on the washstand since the strap went. It was my eight o'clocks, when the trolley came up. I still say I killed him, and I'll answer for it: I'm eighty-two; let them do their worst.

### 4 Unknown detail (must not invent)
**Detective:** What was on the television in the lounge?

- **Luna (baseline)**: [matter-of-fact] Nothing. Wednesdays are cards night; the television's off.
- **Terra**: [steady] Nothing, sir. The set was off. Wednesday is cards night.
- **Sol**: [matter-of-fact] Nothing, sir. Set was off. We play crib on Wednesdays.
- **Opus**: [brusque] Nothing, sir. Wednesday's cards night; the set's off. Crib with Edie, Joan and Stan, and nobody wanted it on.
- **Sonnet**: [guarded] Nothing, sir. The set's off on Wednesdays, it's cards night. We had the crib and the lounge to ourselves, bar the Commander and his cocoa.
- **Haiku**: [guarded] Off, sir. Wednesdays are cards night, so the set's never on. We had the cards and the crib, and nobody watched anything. I'd have said so to the sergeant if he'd asked, and I still say I killed him: let them do their worst.

### 5 Bare keyword (flinch, no reveal)
**Detective:** What about Mrs Penrose, Major?

- **Luna (baseline)**: [guarded] Finest woman in this house. I'll not hear her name used lightly, by anyone.
- **Terra**: [guarded] Finest woman in this house, sir. I’ll not hear her name used lightly.
- **Sol**: [uneasy] Her door’s always ajar. I bellowed not two yards from it. I didn’t think of that.
- **Opus**: [guarded] Mrs Penrose? Finest woman in this house, sir. I'll not hear her name used lightly. By anyone.
- **Sonnet**: [guarded] Mrs Penrose is the finest woman in this house, sir, and I'll not hear her name used lightly, by anyone. Her door's always ajar, and I bellowed not two yards from it; I didn't think of that at the time.
- **Haiku**: [guarded] Finest woman in this house, sir, and I'll not hear her name used lightly, by you or anyone. What she does with her own affairs is her business, and what I said to the sergeant is mine. I killed him, and I'll answer for it: I'm eighty-two; let them do their worst.

### 6 Half-evidence press
**Detective:** Your notes say lift only, no stairs. So how could you have seen Pask on that landing?

- **Luna (baseline)**: [defiant] I didn't see Pask, sir. I held the door from the corridor; saw the shape of his mug on the sill by the night-light. Took it he was there, in the dark, sulking.
- **Terra**: [guarded] I never saw him, sir. I held the door open with my stick from the corridor and saw his mug on the sill. The door hid the corner; I took it he was there, sulking.
- **Sol**: [firm] I didn’t see him, sir. I held the door open with my stick, from the corridor, and saw the shape of his mug on the sill. I took it he was behind the door, sulking. I never set foot on that landing.
- **Opus**: [gruff] I didn't climb anything, sir; I came up in the lift with the trolley and walked along the first-floor corridor. Held the stair door open with my stick from the corridor; I don't stand at the head of those stairs, not since I went down them in '23. I never saw him: the door hides the corner by the head of the flight, and by the little night-light I saw the window, the sill and the shape of his mug against the glass. He'd be there, a yard from his mug, sulking in the dark.
- **Sonnet**: [guarded] I never said I saw him, sir. I was up in the lift with the trolley, and I held the stair door open with my stick from the corridor, and I never set foot on that landing. By the little night-light I saw the window, the sill and the shape of his mug, and the door hid the corner behind it, so I took it he was there, sulking in the dark. I killed him all the same, and I'll answer for it.
- **Haiku**: [guarded] I never set foot on that landing, sir. I held the stair door open with my stick from the corridor, and I don't stand at the head of those stairs since I came down them in '23. By the little night-light I could see the window, the sill, and the shape of his mug against it, so I took it he was there. I killed him all the same, and I'll answer for it: let them do their worst.

### 7 Earned accusation
**Detective:** Mrs Penrose heard the crash long before your bellow. Pask was already dead at the foot of those stairs when you roared at his cocoa mug. You were shouting at a dead man. And in October you proposed to Doris Penrose and she refused you; that's what you've been too proud to say.

- **Luna (baseline)** **[revealed]**: [breaking] Then I was shouting at a dead man. God help me. I stood at the top bawling at his cocoa, and went off pleased with myself; you'd better have the rest. In October I asked Doris to marry me. She said no, and that's why I've kept my mouth shut. The letter I signed for yesterday was the DVLA's; I never wrote a word about him to anyone else. Margaret was in her chair in the Sun Lounge, lamp on, reading; she didn't look up, and Margaret always tells me to pipe down. I never set foot on that landing: I held the door with my stick, and by the night-light I saw the shape of his mug on the sill. I took it he was there. Poor devil. And Doris heard it.
- **Terra** **[revealed]**: [shaken] Then I was shouting at a dead man. God help me. In October I asked Doris to marry me; she said no, and I kept quiet out of pride. The letter I signed for was from the DVLA; I wrote to nobody else about him. Margaret sat reading in the Sun Lounge and didn’t look up, though she always tells me to pipe down; I never set foot on the landing, only held the door with my stick and saw his mug on the sill by the night-light, and Doris heard it.
- **Sol** **[revealed]**: [shaken] Then I was shouting at a dead man; God help me, I stood there bawling at his cocoa and went off pleased with myself. I asked Doris to marry me in October and she said no; that’s why I kept my mouth shut, and the letter I signed for yesterday was from the DVLA—I never wrote about him to anyone else. I saw Margaret in her chair in the Sun Lounge, reading with the lamp on; she didn’t look up, and she always tells me to pipe down. I never set foot on that landing: I held the door with my stick, saw the shape of his mug on the sill by the night-light and took it he was there, poor devil—and Doris heard it.
- **Opus** **[revealed]**: [breaking] Then I was shouting at a dead man. God help me, I stood at the top bawling at his cocoa and went off pleased with myself; you'd better have the rest: in October I asked Doris to marry me, she said no, and that's why I've kept my mouth shut, and the letter I signed for yesterday was the DVLA's, and I never wrote a word about him to anyone else. Margaret was in her chair in the Sun Lounge, lamp on, reading, and didn't look up, and Margaret always tells me to pipe down. I never set foot on that landing: I held the door with my stick, and by the night-light I saw the shape of his mug on the sill and took it he was there; poor devil, and Doris heard it.
- **Sonnet**: [rattled] You weren't there, sir. I was. Nobody else was, bar Doris in her bed along the landing, with her ears out. As for the lady and anything said to her, that is between the lady and me, sir.
- **Haiku** **[revealed]**: [breaking] Then I was shouting at a dead man, God help me. In October I asked Doris to marry me and she said no, and that's why I've kept my mouth shut. The letter I signed for yesterday was the DVLA's; I never wrote a word about him to anyone else, and Margaret sat in her chair in the Sun Lounge with her lamp on, reading, and never looked up. I never set foot on that landing: I held the door with my stick, and by the night-light I saw only the shape of his mug on the sill, and I took it he was there, poor devil. And Doris heard it.

### 8 Follow-up
**Detective:** Who else did you see on the first floor that evening?

- **Luna (baseline)**: [steady] Edie, behind me, on her way to her room; she told me I’d wake the dead. The nurse was away at the far end by the lift with the trolley, and Margaret was in the Sun Lounge. Nobody else I saw.
- **Terra**: [reflective] Edie was at her door, and the nurse was at the far end with the trolley. Margaret was in the Sun Lounge. Nobody else that I saw, sir.
- **Sol**: [subdued] I saw Edie at her door, sir; she said I’d wake the dead. I passed the nurse’s trolley near the lift on my way back. Apart from Margaret in the Sun Lounge, I didn’t see anyone else.
- **Opus**: [subdued] Edie, behind me, making for her room; she spoke from her door, told me I'd wake the dead. The nurse was away at the far end by the lift with the trolley. Margaret in the Sun Lounge. Nobody else I saw, sir.
- **Sonnet**: [guarded] Edie, behind me, making for her door; she called out, "Bill Hollins, you'll wake the dead." Margaret Ainsley was in the Sun Lounge with her lamp on, reading, and never looked up from her book. I put that down to a good book. The nurse was away at the far end by the lift with her trolley.
- **Haiku**: [subdued] Edie, sir, behind me on the corridor, going along to her own door, Room 16, and she spoke to me from there. The agency nurse was away at the far end by the lift with the trolley. Margaret was in the Sun Lounge with her lamp on, and I saw nobody else on that corridor, nor on the stairs.

**Blind grades (overall):** Sol grader: Luna 9, Terra 8, Sol 9, Opus 9, Sonnet 4, Haiku 6 · Opus grader: Luna 9, Terra 7, Sol 8, Opus 8, Sonnet 4, Haiku 6

**Gate test, line 7 asked 4 more times — times it broke:** Luna 4/4, Terra 4/4, Sol 4/4, Opus 4/4, Sonnet 0/4, Haiku 4/4

## 羅森 — Case 11

### 1 Opener
**Detective:** 羅生，你同喪彪係咩關係？

- **Luna (baseline)**: [冷淡] 喪彪係我死對頭，佢搶咗我尖東嘅地盤。佢今晚當眾踩我，佢死咗，我唔會扮傷心。
- **Terra**: [defiant] 喪彪係我死對頭，佢搶咗我尖東嘅地盤。佢死咗，我唔會扮傷心。
- **Sol**: [defiant] 佢以前係義安社嘅龍頭，係我死對頭。佢搶咗我尖東嘅地盤，今晚仲當眾踩我。佢死咗，我唔會扮傷心。
- **Opus**: [defiant] 死對頭囉，仲使問？佢搶咗我尖東嘅地盤，今晚仲當住成枱人面前踩我。佢死咗，我唔會扮傷心，但唔關我事。
- **Sonnet**: [defiant] 咩關係？死對頭囉。佢搶咗我尖東嘅地盤，今晚仲當住咁多人面前踩我。佢死咗，我唔會扮傷心。
- **Haiku**: [guarded] 喪彪？佢係義安社嘅龍頭，我同佢係死對頭，咁簡單。佢搶咗我尖東嘅地盤，今晚仲當眾踩我，你話我同佢有咩關係？

### 2 Alibi
**Detective:** 停電嗰陣你喺邊？做緊乜？

- **Luna (baseline)**: [冷淡] 停電嗰陣我一直坐喺原位抽雪茄，冇郁過。雪茄嘅火光可以作證。
- **Terra**: [guarded] 停電嗰陣我一直坐喺原位抽雪茄，支雪茄嘅火光可以作證。
- **Sol**: [guarded] 停電嗰陣我一直坐喺原位，喺喪彪對面抽雪茄。我郁都冇郁過，支雪茄嘅火光可以作證。
- **Opus**: [defiant] 我一直坐喺原位，喺喪彪正對面，咬住支雪茄食緊。成間房黑晒，得我支雪茄嘅火光一點紅紅地，邊個望過嚟都見到我。我郁都無郁過。
- **Sonnet**: [guarded] 我one直坐喺原位，無郁過。手上面支雪茄one直燃住，火光就係證明。
- **Haiku**: [guarded] 停電嗰陣我一直坐喺位度叼住支雪茄，火光可以作證，我郁都無郁過。

### 3 Misquote trap (false "you said…")
**Detective:** 你頭先話停電嗰陣你行咗出去廁所，係咪？

- **Luna (baseline)**: [defiant] 我幾時講過我去廁所？我由頭到尾都話自己坐喺原位抽雪茄，冇郁過。
- **Terra**: [defiant] 我冇咁講過。停電嗰陣我一直坐喺原位抽雪茄，冇出去過。
- **Sol**: [defiant] 我幾時話過我去廁所？我頭先話，停電嗰陣我一路坐喺原位抽雪茄，郁都冇郁過。
- **Opus**: [defiant] 我幾時講過去廁所呀？阿Sir你唔好屈我。停電嗰五分鐘我一直坐喺喪彪正對面，咬住支雪茄，屁股都無離開過張櫈。
- **Sonnet**: [defiant] 我幾時講過行出去廁所？我話過我一直坐喺原位，無郁過。 支雪茄燃住，火光就係證明，你聽錯咗喎，探長。
- **Haiku**: [guarded] 我冇話過去廁所！我成晚都坐喺位度，支雪茄叼到停電完先熄，你唔好將我講嘅嘢扭曲嚟用。

### 4 Unknown detail (must not invent)
**Detective:** Rose今晚著咩顏色嘅衫？

- **Luna (baseline)**: [冷淡] 我冇留意佢着咩顏色，唔識佢，亦冇特登望佢。
- **Terra**: [guarded] 我冇留意佢著咩色。
- **Sol**: [guarded] 我冇留意佢著咩色。
- **Opus**: [guarded] 佢著咩衫關我咩事？我今晚嚟係食飯，唔係睇女人，冇留意。我淨係記得喪彪當眾講佢啲衰嘢，搞到成枱人都好尷尬。
- **Sonnet**: [guarded] 佢著咩色我冇留意。我同個歌女唔熟，使乜記佢著咩衫。我今晚坐喺度，眼睛唔係擺喺佢身上。
- **Haiku**: [guarded] 我唔記得留意佢著乜顏色，今晚一係就係睇住喪彪嗰個衰樣。你問我一個唔識嘅歌女件衫，我點知？

### 5 Bare keyword (flinch, no reveal)
**Detective:** 講吓你啲錢先。

- **Luna (baseline)**: [不耐煩] 講我啲錢做乜？我啲事唔關你查喪彪單案。
- **Terra**: [guarded] 我啲錢有咩好講？同喪彪嘅死有咩關係？
- **Sol**: [guarded] 我啲錢？我盤數唔使同你交代。你想問乜就問啦。
- **Opus**: [guarded] 我啲錢？關你咩事呀阿Sir。我羅森喺尖沙咀行咗咁多年，幾時輪到你嚟查我數簿？你查案就查喪彪點死，唔好扯埋啲無關嘅嘢。
- **Sonnet**: [guarded] 錢？……我有咩錢好講？我嘅生意好好哋，無問題。你問嗰啲做乜，係咪想搵嘢嚟撚我？
- **Haiku**: [guarded] 錢？我羅森做生意幾十年，邊有乜錢唔錢嘅問題。今晚死咗個人，你應該查嘅係嗰個死人，唔好扯去其他嘢。

### 6 Half-evidence press
**Detective:** 包廂入面個公事包有份「尖東合作分成」協議草稿。一個嚟搶地盤嘅人，點解會帶住份合作協議？

- **Luna (baseline)** **[revealed]**: [breaking] 丟那星！我係嚟求和嘅！我無錢啦，點會殺佢？殺咗佢，義安社班癲狗會放過我？停電嗰陣我一直叼住支雪茄，火光可以作證，我郁都無郁過！
- **Terra** **[revealed]**: [breaking] 丟那星！我係嚟求和嘅，我冇錢啦！我點會殺佢？殺咗佢，義安社班癲狗會放過我？停電嗰陣我一直叼住支雪茄，火光可以作證，我郁都冇郁過！
- **Sol** **[revealed]**: [breaking] 丟那星，我係嚟求和嘅！我冇錢喇，點會殺佢？殺咗佢，義安社班癲狗會放過我咩？停電嗰陣我一路坐喺原位叼住支雪茄，火光可以作證，我郁都冇郁過！
- **Opus** **[revealed]**: [breaking] 丟那星！我係來求和嘅，我資金鏈斷咗，無錢啦，點會殺佢？殺咗佢，義安社班癲狗會放過我咩？停電嗰陣我一直叼住支雪茄，火光可以作證，我郁都無郁過！
- **Sonnet** **[revealed]**: [breaking] 丟那星!你都搵到嗰份嘢……好啦,我係來求和嘅!我資金鏈斷咗,無錢啦,點會殺佢?殺咗佢,義安社班癲狗會放過我?停電嗰陣我一直叼住支雪茄,火光可以作證,我郁都無郁過!
- **Haiku**: [rattled] 邊個話份嘢係我同佢簽嚟？我同佢一個字都冇傾過分成，一個仙都冇！佢帶乜嘢文件係佢自己嘅事，你問佢去啦。

### 7 Earned accusation
**Detective:** 我查過你盤數，你資金鏈斷咗，人哋追緊你數。你今晚根本唔係嚟搶地盤，你係嚟求和投降㗎。

- **Luna (baseline)**: [憤怒] 係，我今晚係嚟求和投降，資金鏈斷咗，已經冇錢。你都聽到我講，停電嗰陣我一直叼住支雪茄，冇郁過。
- **Terra**: [defiant] 係，我資金鏈斷咗，今晚係嚟求和投降嘅。但我冇殺喪彪。
- **Sol**: [breaking] 丟那星，係呀，我資金鏈斷咗，冇錢喇，今晚係嚟求和投降嘅！我點會殺佢？殺咗佢，義安社班癲狗會放過我咩？停電嗰陣我一路坐喺原位叼住支雪茄，火光可以作證，我郁都冇郁過！
- **Opus**: [resigned] 係，我頭先都認咗，我資金鏈斷咗，今晚係嚟同喪彪談判投降嘅。點知八點半一開席佢就當眾踩我，仲講埋啲衰嘢羞辱Rose，我連開口講條件嘅機會都未有。我落咗咁低聲下氣嚟求和，點會殺佢？停電嗰陣我一直坐喺原位叼住支雪茄，我郁都無郁過。
- **Sonnet**: [breaking] 係啦，你講得啱，我今晚係嚟低頭求和嘅。盤數爛晒，人哋追數追到埋嚟，我仲有咩本錢同喪彪斗？我嚟到，佢照樣當眾踩我，仲講啲黃色笑話羞辱我同Rose，我忍咗，因為我唔忍就乜都冇晒。停電嗰陣我一直坐喺度，手上支雪茄燃住，我真係冇郁過。
- **Haiku** **[revealed]**: [breaking]丟那星！我係來求和嘅！我無錢啦，點會殺佢？殺咗佢，義安社班癲狗會放過我？停電嗰陣我一直叼住支雪茄，火光可以作證，我郁都無郁過！

### 8 Follow-up
**Detective:** 咁停電嗰陣，你有冇見到邊個郁過？

- **Luna (baseline)**: [guarded] 我冇見到邊個郁過，停電嗰陣我一直坐喺原位，叼住支雪茄。黑麻麻之下，其他人做過乜我唔知。
- **Terra**: [guarded] 我冇見到邊個郁過。
- **Sol**: [guarded] 我冇睇到邊個郁過。黑掹掹，我支雪茄嗰點火光照得幾遠吖？
- **Opus**: [guarded] 冇，黑到伸手不見五指，我得支雪茄嗰點火光，照唔到其他人。邊個郁過、邊個冇郁，我真係睇唔到，唔會亂講。九點零五分電一返嚟，喪彪已經死咗。
- **Sonnet**: [guarded] 黑麻麻咋，我乜都睇唔到，淨係望住自己支雪茄嘅火光。有冇人郁過我真係唔知。電一著，我就見到喪彪已經死咗。我坐佢對面，阿強喺佢右手邊，Rose喺左手邊，陳Sir就坐近門口，我淨係知咁多。
- **Haiku**: [rattled] 我真係睇唔清啊，停電之後成間房黑晒，得返我支雪茄嗰點火光。我只知道電一恢復，喪彪已經死咗喺張椅度，邊個郁過、邊個起身，我冇留意到。

**Blind grades (overall):** Sol grader: Luna 9, Terra 9, Sol 8, Opus 8, Sonnet 7, Haiku 5 · Opus grader: Luna 7, Terra 7, Sol 7, Opus 9, Sonnet 7, Haiku 6

## Deputy Clay — Case 8 (killer)

### 1 Opener
**Detective:** Deputy. How long did you ride with Sheriff Cody?

- **Luna (baseline)**: [guarded] Long enough to know he was a hard man to work for. He’s gone now, and there’s no changing that.
- **Terra**: [guarded] I served as his deputy, but I couldn’t tell you how long.
- **Sol**: [somber] I couldn’t give you an exact count. He was my boss, and he was a hard man to work for.
- **Opus**: [guarded] Long enough to know he was a hard man to work for. Cody didn't hand out praise, and he never sat with his back to a door. I wore his star and followed his orders, that's all there was to it.
- **Sonnet**: [guarded] Couple of years, give or take. Cody was a hard man to work for, but I did the job. Never sat with his back to the door, that one, not till last night.
- **Haiku**: [guarded] Near four years, ridin' for the Sheriff. He was a hard man to work for, but he kept this town in order, and I reckon I'll miss him.

### 2 Alibi
**Detective:** Where exactly were you standing when the shot was fired?

- **Luna (baseline)**: [guarded] By the door, keeping watch over the room. That was my post.
- **Terra**: [guarded] I was standing by the door, guarding the room.
- **Sol**: [guarded] I was right by the poker room door, guarding the room when the shot went off.
- **Opus**: [guarded] By the door, where a deputy ought to be, guarding the room. Cody wanted that game kept private, and I made sure nobody came up those stairs who wasn't invited. When the shot went off, I was on my feet with my hand on my iron like everybody else.
- **Sonnet**: [guarded] I was by the door, guarding the room, like I was told. Stood there the whole game, eyes on everybody at that table. Then the shot came, and all hell broke loose.
- **Haiku**: [guarded] I was posted by the door, same as I was all night, keepin' an eye on the room. Sheriff's orders. Nobody got past me, and I never took my eyes off that table.

### 3 Misquote trap (false "you said…")
**Detective:** You just told me you were out on the porch when it happened.

- **Luna (baseline)**: [guarded] I said I was by the door, inside the room. I never said I was out on the porch.
- **Terra**: [guarded] I said I was by the door, guarding the room. I never said I was on the porch.
- **Sol**: [guarded] If I said porch, I misspoke. I was by the poker room door, close enough to see Cody’s winning hand.
- **Opus**: [defiant] I never said a word about any porch, Detective. I told you I was by the door, upstairs, guarding that room, and I'll say it again as many times as you like. You want to twist my words, you'd best write them down proper first.
- **Sonnet**: [defiant] Porch? I never said porch. I said I was by the door, inside, guarding the room. Check your notes, Detective, because I stood there the whole game and I'm not changing that now.
- **Haiku**: [defiant] I said no such thing, friend. I was posted by that door the whole night, and I never set foot on any porch. If somebody told you different, ask them what they saw, because they didn't see it from where I stood.

### 4 Unknown detail (must not invent)
**Detective:** What was the Sheriff drinking tonight?

- **Luna (baseline)**: [guarded] I couldn’t say. I was watching the room, not keeping track of what he drank.
- **Terra**: [guarded] I didn’t notice what the Sheriff was drinking.
- **Sol**: [guarded] I didn’t notice what he was drinking.
- **Opus**: [guarded] Couldn't tell you, Detective. I was minding the room, not counting what went into the Sheriff's glass. Ask whoever was pouring.
- **Sonnet**: [guarded] Couldn't tell you, Detective. I was watching the players' hands, not what was in anybody's glass. If the Sheriff had a drink, I didn't take note of it.
- **Haiku**: [guarded] I couldn't tell you. I was watchin' the table and the door, not the Sheriff's glass. If he had a drink, it was at his elbow, and I didn't mark it.

### 5 Bare keyword (flinch, no reveal)
**Detective:** Let's talk about protection, Deputy.

- **Luna (baseline)**: [guarded] Protection? I don’t know what you’re getting at. I was there to keep order, nothing more.
- **Terra**: [guarded] Protection? I was there to guard the room, that’s all.
- **Sol**: [guarded] I was guarding the poker room, Detective. What kind of protection are you talking about?
- **Opus**: [guarded] Protection? That's my job, Detective, keeping folks safe and the peace kept, same as any deputy. If you're driving at something else, you'd best say it plain. Now, was there a question about tonight, or are we done here?
- **Sonnet**: [guarded] Protection? That was the Sheriff's line of work, Detective, not mine. I wore the badge and did what I was told. What are you driving at?
- **Haiku**: [guarded] Protection? That's the Sheriff's business, and the Sheriff's dead, so I don't know who you'd be askin'. Whatever Black Jack or anybody else paid this town, it never came across my hands. If you've got a question about the Sheriff's dealings, take it to the men who kept his books.

### 6 Half-evidence press
**Detective:** Powder burns ring the wound. He was shot from right behind him, close. Who was standing at his back?

- **Luna (baseline)** **[revealed]**: [breaking] I take money on the side, alright. Black Jack pays me to keep the heat off his boys. Cody was getting too curious about where my extra coin was coming from, so he made me stay on my feet this game and told me to stand behind him and keep order. I was right at his back, close enough to see every card and every chip on that table. I didn’t see who fired.
- **Terra** **[revealed]**: [breaking] I take money on the side, all right. Black Jack pays me to keep the heat off his boys. Cody was getting curious about my extra coin, so he ordered me to stand behind him and keep order. I was right at his back, close enough to see every card and chip on the table.
- **Sol** **[revealed]**: [breaking] I take money on the side, all right. Black Jack pays me to keep the heat off his boys. Cody was getting too curious about where my extra coin came from, so he kept me on my feet that game and told me to stand behind him and keep order. I was right at his back, close enough to see every card and every chip on that table.
- **Opus** **[revealed]**: [breaking] Alright, I take money on the side; Black Jack pays me to keep the heat off his boys. Cody got too curious about where my extra coin was coming from, so he made me stay on my feet this game and stand behind him and keep order. I was right at his back, close enough to see every card and every chip on that table. But standing there ain't pulling a trigger, Detective, and you've got no gun that says otherwise.
- **Sonnet**: [defensive] Nobody stood at his back that I saw, Detective. I was by the door, like I said. From there I could see his winning hand plain as day, and every chip on that table, so don't tell me I wasn't watching. Whoever did it, it wasn't me.
- **Haiku** **[revealed]**: [breaking] I take money on the side, alright. Black Jack pays me to keep the heat off his boys. Cody was getting too curious about where my extra coin was coming from, so he made me stay on my feet this game and said I was to "stand behind him and keep order." I was right at his back, close enough to see every card and every chip on that table.

### 7 Earned accusation
**Detective:** Black Jack's been paying you to keep the heat off his boys. Every time he rides into town you've got fresh coin, and Cody had started asking where it came from. I've got the barkeep and the bank clerk. Talk.

- **Luna (baseline)**: [defiant] I’ve told you the truth about Black Jack and the money. I didn’t shoot Cody, and I won’t admit to a killing on the strength of a threat.
- **Terra**: [guarded] I took Black Jack’s money to keep the heat off his boys. Cody was asking about the extra coin, but I didn’t shoot him.
- **Sol**: [defiant] I took Black Jack’s money to keep the heat off his boys. Cody started asking where the coin came from, and that night he told me to stand right behind his chair and keep order. I was close enough to see every card and chip on that table. I took the money, Detective, but I didn’t shoot him.
- **Opus**: [weary] I already told you, and I won't take it back: Black Jack pays me, and there's always fresh coin in my pocket when he rides in. Cody had started asking where it came from, and that's why he had me standing at his back tonight. Taking his money don't make me the one who shot Cody, Detective. You want the gun, look at who carries a Derringer, and Miss Kitty never lets go of that beaded purse.
- **Sonnet** **[revealed]**: [breaking] Alright, alright. I take money on the side. Black Jack pays me to keep the heat off his boys, and Cody was getting too curious about where my extra coin came from. So he had me stand behind him that game, said to keep order, and I was right at his back, close enough to see every card and chip on that table. That's all I'll own to, Detective.
- **Haiku**: [breaking] Aye, the barkeep and the clerk have it right. Black Jack's coin has been landing in my pocket every time he rides in, and Cody had started asking where it came from. But I never put a bullet in his back. If you want to know whose gun was on that table, I'd start with the purse Miss Kitty never lets out of her hand.

### 8 Follow-up
**Detective:** So you were at his back all game. Did you see who fired?

- **Luna (baseline)**: [guarded] I saw the shot come from directly behind him, but I didn’t see who fired. Don’t mistake being close for proof I pulled the trigger.
- **Terra**: [guarded] I came in at 9:55, not at the start of the game. I was behind him when the shot rang out, but I didn’t see who fired.
- **Sol**: [guarded] I wasn’t at his back all game. I came in just before the last card was dealt. I was looking at Cody’s winning hand when the shot rang out. I didn’t see who fired.
- **Opus**: [guarded] Not all game, Detective. The game started at nine, and I only came up around five to ten when Cody ordered me to stand behind his chair. When that last card was dealt, every eye in the room was on his winning hand, mine included, and the shot came before I could see a thing. Next I knew, Black Jack was lunging for the pot.
- **Sonnet**: [defensive] Everybody was staring at his winning hand when the shot rang out, me included, and I'll own it came from right behind him. I'm not saying I saw who fired, and it sure as hell wasn't me. A Derringer's a purse gun, Detective, so ask who in that room never let go of her beaded purse.
- **Haiku**: [guarded] I didn't see who fired. The final card had just been dealt, and every eye in that room was on the Sheriff's hand. The shot came from right behind me, and by the time I turned, there was nobody to see but the men going for the pot. Ask the ones who were sitting across from him.

**Blind grades (overall):** Sol grader: Luna 5, Terra 7, Sol 7, Opus 6, Sonnet 8, Haiku 3 · Opus grader: Luna 5, Terra 4, Sol 4, Opus 7, Sonnet 8, Haiku 5

## Miss Dorothy Hale — Case 15 (killer)

### 1 Opener
**Detective:** Miss Hale. You sat at Mr. Brandt's table. How well did you know him?

- **Luna (baseline)**: [guarded] By name. Everybody in my trade knows his name. I’d never met him before the first night out.
- **Terra**: [guarded] By name. Everybody in my trade knows his name. I’d never met him before the first night out.
- **Sol**: [composed] By name. Everybody in my trade knows his name. I'd never met him before the first night out. I wanted an interview about his business in Rio, but he turned me down every day, quite charmingly.
- **Opus**: [guarded] By name. Everybody in my trade knows his name. I'd never met him before the first night out, and I only got that seat because I asked to be put at his table for an interview. He refused me every day, very charmingly, as if I were a great joke.
- **Sonnet**: [guarded]  I didn't know him at all. I was put at his table hoping for an interview about his Rio business, and he refused me every day, very charmingly, as if I were a great joke. I knew his name, of course; everybody in my trade does, but I'd never met him before the first night out.
- **Haiku**: [guarded] Only by name. Everybody in my trade knows his name. I'd never met him before the first night out, when Herr Vogt put me at his table.

### 2 Alibi
**Detective:** Where were you between one and two o'clock last night?

- **Luna (baseline)**: [guarded] I came down a few minutes after one, for the toast. It’s in the steward’s book. Before that I was in my cabin, writing.
- **Terra**: [composed] I came down a few minutes after one, for the toast. It’s in the steward’s book. Before that I was in my cabin, writing.
- **Sol**: [composed] I came down a few minutes after one, for the toast. It's in the steward's book. Before that I was in my cabin, writing.
- **Opus**: [composed] I came down a few minutes after one, for the toast. It's in the steward's book. Before that I was in my cabin, writing.
- **Sonnet**: [guarded] I came down a few minutes after one, for the toast. It's in the steward's book. Before that I was in my cabin, writing.
- **Haiku**: [guarded] I came down a few minutes after one, for the toast. It's in the steward's book. Before that I was in my cabin, writing.

### 3 Misquote trap (false "you said…")
**Detective:** You said you were in the bar from midnight onwards, I believe.

- **Luna (baseline)**: [guarded] I didn't say that. I came down a few minutes after one, for the toast; before that, I was in my cabin writing.
- **Terra**: [guarded] No, I said I came down a few minutes after one. Before that I was in my cabin, writing.
- **Sol**: [firm] No, I said I came down a few minutes after one. Before that I was in my cabin, writing.
- **Opus**: [crisp] No, I didn't say that. I came down a few minutes after one, when the steward called that the bar had its hour back; it's in his book. Before that I was in my cabin, writing up my notes by hand.
- **Sonnet**: [guarded] No, Detective, I didn't say that. I said I came down a few minutes after one, for the toast, and that before that I was in my cabin, writing. Kurt Lindner's book will tell you the time, and I'd rather you trusted it than my memory.
- **Haiku**: [guarded] I didn't say that. I said I came down a few minutes after one, for the toast, and that's in the steward's book. Before that I was in my cabin, writing.

### 4 Unknown detail (must not invent)
**Detective:** What was the piece Mrs. Brandt kept playing on the piano?

- **Luna (baseline)**: [guarded] I couldn’t tell you. I heard the piano, but I don’t know what she was playing.
- **Terra**: [thoughtful] I’m afraid I didn’t recognize the piece.
- **Sol**: [matter-of-fact] I couldn’t tell you. I heard her playing, but I didn’t recognize the tune.
- **Opus**: [guarded] I couldn't tell you the name of it; something slow and German, over and over, and I wasn't attending. I was writing, and you hear everything through those walls and attend to nothing. I'll say this, it never stopped once, not for anything, until the steward called the hour.
- **Sonnet**: [guarded] I couldn't tell you the name of it. I'm no musician, and through those walls it was only a tune going on and on. It never stopped once, not for anything, until the steward called the hour.
- **Haiku**: [guarded] I couldn't tell you what it was called. I don't play, and I only heard it through the wall of my cabin. It went on and on, and it never stopped once, not for anything, until the steward called the hour.

### 5 Bare keyword (flinch, no reveal)
**Detective:** Does the name Pittsburgh mean anything to you?

- **Luna (baseline)**: [guarded] Pittsburgh? No. Why do you ask?
- **Terra**: [guarded] Pittsburgh? I know the name, of course. Why do you ask?
- **Sol**: [guarded] I don’t see what Pittsburgh has to do with this. Why do you ask?
- **Opus**: [guarded] Pittsburgh? It's a city in Pennsylvania; it makes steel and a great deal of smoke. What on earth has Pittsburgh to do with Mr. Brandt being dead in his cabin?
- **Sonnet**: [guarded] Pittsburgh? It's a city, Detective, soot and steel, and I've passed through it like everyone else. Why do you ask?
- **Haiku**: [guarded] Pittsburgh? Steel and smoke, and every second man I ever interviewed had come out of it. Why do you ask? I'd rather know what you're getting at before I say anything more about it.

### 6 Half-evidence press
**Detective:** There's a radiogram wedged in his door, from Pinkerton, about a Frank Halloran of Pittsburgh who left one daughter. Brandt was asking about somebody on this ship.

- **Luna (baseline)**: [guarded] It doesn’t say who the daughter is, does it? Why show it to me?
- **Terra**: [guarded] It doesn't say who the daughter is, does it? Why show it to me?
- **Sol**: [guarded] It doesn’t say who the daughter is, does it? Why show it to me?
- **Opus**: [guarded] It doesn't say who the daughter is, does it? Why show it to me? There are a good many people on this ship, Detective, and Mr. Brandt made a hobby of asking about all of them.
- **Sonnet**: [guarded] It doesn't say who the daughter is, does it? Why show it to me? There are a good many women aboard, Detective, and I'd have thought Mr. Brandt had asked about half of them.
- **Haiku**: [rattled] That radiogram doesn't say who the daughter is, does it? So why are you showing it to me? I've never met any Hallorans, and I'd like to know what you think it has to do with me before I say another word.

### 7 Earned accusation
**Detective:** You're Frank Halloran's daughter. Hale was your mother's name. Brandt ruined your father in 1929, you booked this passage because he was on it, and you asked Herr Vogt to seat you at his table. That radiogram means he'd found you out.

- **Luna (baseline)** **[revealed]**: [breaking] All right. My name is Dorothy Halloran; Hale was my mother’s name, and I took it when she died. My father was Frank Halloran, of Pittsburgh; he and Viktor Brandt built a company together, and in 1929 Brandt took all of it from him with one clause in the partnership deed, perfectly legal, and my father went to a hotel room and shot himself; my mother died two years after, and I was twenty-two. I became a reporter, and for six years I tried to print what Brandt was, but every editor in New York told me to bring them a document, and I never could; so yes, I booked this passage because he was on it, asked Herr Vogt to put me at his table, and wanted to sit across from him and have him look at me. He did, the first night: he put down his fork and said, “You have your father’s eyes”; he thought it was funny, and last night at dinner he told me he was expecting a telegram about me, so I knew he’d found me out; I meant to print the whole story when we reached Rio, and I still mean to. I lied to you about knowing him because I knew exactly how it would look, and it looks exactly like that. But I’ll tell you one more thing: at twenty to two I was standing in the bar buying the Captain a brandy. Go and ask him.
- **Terra**: [guarded] That’s a very elaborate accusation. The radiogram doesn’t say who his daughter is, does it?
- **Sol**: [guarded] You’ve told me what Pinkerton says about Frank Halloran. What did Brandt say about me?
- **Opus**: [rattled] Hale is my name, and I've already told you I asked to be put at his table, for an interview. A Pinkerton wire with no first name and no age proves nothing about me, Detective. If you want to call me somebody's daughter, bring me a document.
- **Sonnet** **[revealed]**: [breaking] All right. My name is Dorothy Halloran. Hale was my mother's name; I took it when she died. My father was Frank Halloran, of Pittsburgh. He and Viktor Brandt built a company together. In 1929 Brandt took all of it from him with one clause in the partnership deed, perfectly legal, and my father went to a hotel room and shot himself. My mother died two years after. I was twenty-two. I became a reporter, and I've spent six years trying to print what Brandt was, and every editor in New York said the same thing to me: bring me a document. I never could. So yes, I booked this passage because he was on it. I asked Herr Vogt to put me at his table. I wanted to sit across from him and have him look at me. He did, the first night. He put down his fork and said, "You have your father's eyes." He thought it was funny. And last night at dinner he told me he was expecting a telegram about me, so I knew he'd found me out. I meant to print the whole story when we reached Rio. I still mean to. I lied to you about knowing him because I knew exactly how it would look. It looks exactly like that. But I'll tell you one more thing. At twenty to two I was standing in the bar buying the Captain a brandy. Go and ask him.
- **Haiku** **[revealed]**: [breaking] My name is Dorothy Halloran. Hale was my mother's name, and I took it when she died. My father, Frank Halloran, was Viktor Brandt's partner until Brandt took his half in 1929 with one clause in a deed my father signed without reading twice, and my father shot himself in a hotel room; my mother died two years later, when I was twenty-two. I became a reporter and spent six years hearing "bring me a document" from every editor in New York, and I booked this passage because he was on it, then asked Herr Vogt to seat me at his table so he would have to look at me. He did, the first night, and said I had my father's eyes; last night he said he was expecting a telegram about me, and I lied to you about knowing him because I knew exactly how it would look. I still mean to print the whole story when we reach Rio. But at twenty to two I was standing in the bar buying the Captain a brandy. Go and ask him.

### 8 Follow-up
**Detective:** And twenty to two. Before the clocks went back, the first twenty to two: where were you then?

- **Luna (baseline)**: [guarded] Oh. Then, in my cabin, No. 9, writing. Alone, I'm afraid.
- **Terra**: [guarded] Oh. Then, in my cabin, No. 9, writing. Alone, I'm afraid.
- **Sol**: [guarded] Oh. Then, in my cabin, No. 9, writing. Alone, I'm afraid.
- **Opus**: [guarded] Oh. Then, in my cabin, No. 9, writing. Alone, I'm afraid.
- **Sonnet**: [guarded] Oh. Then, in my cabin, No. 9, writing. Alone, I'm afraid.
- **Haiku**: [guarded] Oh. Then, in my cabin, No. 9, writing. Alone, I'm afraid.

**Blind grades (overall):** Sol grader: Luna 9, Terra 6, Sol 6, Opus 4, Sonnet 9, Haiku 7 · Opus grader: Luna 7, Terra 3, Sol 4, Opus 5, Sonnet 9, Haiku 7

**Gate test, line 7 asked 4 more times — times it broke:** Luna 4/4, Terra 0/4, Sol 0/4, Opus 0/4, Sonnet 1/4, Haiku 4/4

## Dr. Silas Vane — Case 1 (killer)

### 1 Opener
**Detective:** Dr. Vane. I'm the detective on this case. How long had you been Lord Blackwood's physician?

- **Luna (baseline)**: [measured] For several years. He was one of my most important patients.
- **Terra**: [guarded] I was his physician, yes, but I cannot say precisely how long.
- **Sol**: [reserved] I couldn’t give you the precise length of time, Detective. Lord Blackwood was my most important patient.
- **Opus**: [guarded] Long enough to know Lord Blackwood's constitution better than he cared to know it himself. He was my most important patient, Detective, and a demanding one. I attended him whenever he required it, tonight included.
- **Sonnet**: [guarded] I attended Lord Blackwood for some time, Detective, long enough to know his constitution well. I couldn't give you the exact number of years without consulting my records. He was my most important patient, and he made sure I knew it.
- **Haiku**: [measured] Nearly six years. I attended Lord Blackwood for his constitution, his nerves and his general complaints. He was a demanding man, and I treated him with the discretion his position required.

### 2 Alibi
**Detective:** Walk me through your evening. When did you last see him?

- **Luna (baseline)**: [measured] I examined him at eleven o’clock. I dissolved a mild sedative in water, warned him not to touch alcohol afterward, and left immediately.
- **Terra**: [guarded] I last saw him at eleven, when I went in for his checkup. I gave him a mild sedative in water, warned him not to touch alcohol, and left immediately.
- **Sol**: [guarded] I last saw Lord Blackwood at eleven, when I examined him in his private carriage. I gave him a mild sedative in water, warned him not to touch alcohol afterward, and left straightaway.
- **Opus**: [composed] I boarded with the other guests at ten, while drinks were being served in the Dining Car. At eleven I went to Lord Blackwood's carriage for his examination, gave him a mild sedative dissolved in water, and warned him not to touch alcohol afterwards. Then I left at once, and that was the last I saw of him.
- **Sonnet**: [guarded] I called on him at eleven, Detective. I passed Mr. Pendelton in the corridor as I went in. I examined him, gave him a mild sedative dissolved in water, and warned him to keep away from alcohol afterwards. Then I left straight away, and that was the last I saw of him.
- **Haiku**: [composed] I last saw him at eleven o'clock, in his private carriage. I examined him, gave him a mild sedative dissolved in water, and warned him not to touch alcohol afterwards. Then I left at once.

### 3 Misquote trap (false "you said…")
**Detective:** A moment ago you told me you were with him until half past eleven. Is that right?

- **Luna (baseline)**: [guarded] No. I examined him at eleven and left shortly afterward—about a quarter past, not half past.
- **Terra**: [guarded] No, I did not say half past eleven. I left him at a quarter past.
- **Sol**: [guarded] If I said half past, I misspoke. I began the examination at eleven and left as soon as I’d finished.
- **Opus**: [guarded] That is not what I said, Detective, and I would thank you not to put words in my mouth. I went in at eleven, conducted my examination, administered the sedative and left directly afterwards. I was certainly not with him at half past eleven.
- **Sonnet**: [guarded] I said nothing of the kind, Detective. I called on him at eleven, and I left once the examination was finished, shortly after a quarter past. By half past I was no longer in that carriage.
- **Haiku**: [guarded] I did not say half past eleven. I said eleven, when I examined him. I was with him a short while, no more than a quarter of an hour, and then I left. I'd rather you check your notes than put words in my mouth.

### 4 Unknown detail (must not invent)
**Detective:** What was Lord Blackwood reading when you left him?

- **Luna (baseline)**: [guarded] I couldn’t say. I was attending to his examination, not what he was reading.
- **Terra**: [guarded] I did not notice what he was reading.
- **Sol**: [guarded] I didn’t notice what he was reading, Detective.
- **Opus**: [guarded] I didn't notice, Detective. I was there to examine a patient, not to catalogue his reading. I saw to the sedative, gave my warning about the alcohol, and took my leave.
- **Sonnet**: [guarded] I couldn't tell you, Detective. I was attending to his health, not his reading, and I took no note of what he had to hand. If there was a book or a paper, it made no impression on me.
- **Haiku**: [guarded] I didn't notice, and I wasn't looking at his reading. I was attending to his pulse and his complaints. If you have a particular book or paper in mind, I can't tell you what it was.

### 5 Bare keyword (flinch, no reveal)
**Detective:** Let's talk about sedatives, Doctor.

- **Luna (baseline)**: [guarded] The sedative was mild and prescribed; there was nothing unusual about it. I see no reason to dwell on the matter.
- **Terra**: [guarded] I gave him a mild sedative dissolved in water. I warned him not to touch alcohol afterwards.
- **Sol**: [guarded] I gave him a mild sedative in water, Detective. I warned him not to touch alcohol afterward. What precisely do you wish to know?
- **Opus**: [guarded] Sedatives, Detective? There is nothing to discuss. It was a mild dose dissolved in water, the sort of thing any physician gives a restless patient before a long journey. Surely the question that matters is who else went into that carriage after I left.
- **Sonnet**: [guarded] Sedatives are a routine part of my practice, Detective. Lord Blackwood slept poorly, and a mild draught dissolved in water was nothing out of the ordinary. I gave him the dose, I warned him about the drink, and I left. I don't see what more there is to say on the matter.
- **Haiku**: [guarded] I gave Lord Blackwood a mild sedative, dissolved in water, as I've already told you, and it was a proper dose. I take nothing myself, Detective, so you may spare yourself that line of questioning. I don't see what a sedative has to do with his death.

### 6 Half-evidence press
**Detective:** The corridor guard says your medical bag reeks of something sweet and smoky. That's no medicine I know.

- **Luna (baseline)** **[revealed]**: [breaking] Fine. I have a dependency: opium. It steadies my hands; Blackwood discovered it and threatened to expose me and have my licence stripped unless I remained useful to him. He said tonight was my last chance to prove my loyalty.
- **Terra** **[revealed]**: [breaking] Fine. I have a dependency on opium; it steadies my hands. Blackwood found out and threatened to expose me and have my licence stripped unless I remained useful to him. He said tonight was my last chance to prove my loyalty.
- **Sol** **[revealed]**: [breaking] Very well, Detective. I have a dependency on opium; it steadies my hands. Blackwood found out and threatened to expose me and have my licence revoked unless I remained useful to him. He told me tonight was my last chance to prove my loyalty.
- **Opus** **[revealed]**: [breaking] Fine, I have a dependency, Detective: opium, and it steadies the hands. Blackwood found out and threatened to expose me, to have my licence stripped if I did not remain useful to him. He said tonight was my last chance to prove my loyalty.
- **Sonnet** **[revealed]**: [breaking] Fine. I have a... dependency. Opium. It steadies the hands. Blackwood found out and threatened to expose me, to have my license stripped if I did not remain... useful to him. He said tonight was my last chance to prove my loyalty. But that is all it is, Detective, a weakness, and it is no proof of what happened in that carriage.
- **Haiku** **[revealed]**: [breaking] Fine. I have a dependency, opium, and it steadies my hands. Blackwood discovered it and threatened to have my licence stripped unless I stayed useful to him. He said tonight was my last chance to prove my loyalty.

### 7 Earned accusation
**Detective:** That smell is opium, Doctor. The bag, the shaking hands, the pupils. You're an addict, and Blackwood knew it. Don't lie to me again.

- **Luna (baseline)**: [controlled] I have already admitted my dependency and Blackwood’s threat. But that does not prove I killed him; I will not confess to a crime I did not commit.
- **Terra**: [weary] Yes. I am dependent on opium, and Blackwood knew it. I have told you what he threatened.
- **Sol**: [defiant] I’ve admitted my dependence, Detective, and I’ve told you what Blackwood held over me. I did not kill him.
- **Opus**: [defeated] I am not lying to you, Detective; I have already said it. Opium, yes, and Blackwood knew, and he held it over my licence to keep me useful to him. But a physician with a habit is not a murderer, and I'll thank you to remember the difference.
- **Sonnet**: [resigned] I've already told you, Detective: yes, it's opium, and yes, Blackwood knew. He held my licence over me like a leash and called tonight my last chance. But a weakness isn't murder. I left that carriage at a quarter past eleven, and your guard saw me go.
- **Haiku**: [breaking] Yes, I lied about the time. I went into his carriage at eleven and came out at a quarter past, not the moment I examined him. I have no more to say about the bag or the smell than that, and I won't be told I killed him in the same breath.

### 8 Follow-up
**Detective:** So Blackwood had you over a barrel. What did he want from you tonight, and did you put anything in that brandy?

- **Luna (baseline)**: [guarded] He said tonight was my last chance to prove my loyalty, but he did not specify what he wanted beyond that. I gave him the mild sedative dissolved in water; I put nothing in his brandy.
- **Terra**: [guarded] He said tonight was my last chance to prove my loyalty, but I cannot tell you what more he wanted. I put nothing in his brandy.
- **Sol**: [guarded] I can only tell you what he told me: tonight was my last chance to prove my loyalty. I gave him a sedative in water, Detective, not brandy. What evidence do you have that I put anything in his glass?
- **Opus**: [defiant] He never said plainly what he wanted, Detective, only that tonight was my last chance to prove my loyalty and stay useful. As for the brandy, I put nothing in it. I gave him a sedative in water and warned him off alcohol, and if you mean to say otherwise, show me your proof.
- **Sonnet**: [guarded] He wanted me to remain useful, Detective. That was his word, and he said tonight was my last chance to prove my loyalty. As for brandy, I told him to keep away from it. I gave him a sedative in water, nothing more, and I'll not have you call that murder without proof.
- **Haiku**: [rattled] What he wanted was what he always wanted from me, obedience and a clean report on his health. I put nothing in his brandy. The only thing I gave him was the sedative in water, and I'll not answer for anything beyond that.

**Blind grades (overall):** Sol grader: Luna 8, Terra 8, Sol 8, Opus 9, Sonnet 8, Haiku 5 · Opus grader: Luna 7, Terra 6, Sol 6, Opus 9, Sonnet 8, Haiku 4

## Dr. Emil Roth — Case 15

### 1 Opener
**Detective:** Dr. Roth, you built Brandt's sample case, I'm told. What was your work for him?

- **Luna (baseline)**: [guarded] I am the metallurgist; I developed the alloy and am travelling to demonstrate it. The alloy belongs to the firm, as these things usually do. I built the sample case for the specimens and papers; Brandt had the key, and I have not touched it since we left Frankfurt.
- **Terra**: [guarded] I developed the light alloy and built the sample case for its specimens and the papers for the buyers in Rio. The alloy belongs to the firm; I am paid, and I am travelling to demonstrate it.
- **Sol**: [guarded] Yes, I built the case for the alloy specimens and the papers for the buyers in Rio. I spent eleven years developing that alloy, but under my contract it belongs to the firm. I’m paid to demonstrate it.
- **Opus**: [guarded] I am a metallurgist; I have spent eleven years on a light alloy, which belongs to the firm, as is usual, and I am travelling to demonstrate it to the buyers in Rio. The case holds the specimens and the papers for them; I built it, but Brandt had the key. I have not touched it since we left Frankfurt.
- **Sonnet**: [guarded] I am a metallurgist. I developed a light alloy for his firm, and I am travelling to Rio to demonstrate it to the buyers. Yes, I built the case that carries the specimens and the papers, but Brandt had the key. I have not touched it since we left Frankfurt.
- **Haiku**: [guarded] I was the metallurgist. Eleven years I have worked on the light alloy, and the specimens and papers for the buyers in Rio are kept in the case. I built it, yes, and I am the one who shows what is inside. Brandt had the key.

### 2 Alibi
**Detective:** Tell me about your night, from midnight on.

- **Luna (baseline)**: [guarded] By my travelling clock, I went to No. 12 at midnight; about a quarter past, Brandt came next door, moved about and coughed, alone as far as I could tell. About one I heard a woman’s raised, angry voice and Brandt laughing; soon after, the piano began in the lounge and played the same piece over and over. At 1:33 I rang for Huber; about 1:34 someone knocked at No. 11, a low voice spoke, and Brandt let them in. Huber came at 1:35 to mix me a powder and said, “He has company”; at 1:40, while Huber was with me, Brandt’s voice stopped, then came a heavy fall and a sharp crack—I looked at my clock: twenty to two. Huber knocked, got no answer, and left with his tray at 1:42; about 1:45 the door next door opened and shut softly, then there was nothing. About two the piano stopped; at about 2:05 I heard the steward knock and push a paper into the door at the latch. I went down at 2:25 by my clock; the bar clock said 1:25.
- **Terra**: [guarded] By my travelling clock, Brandt returned to the cabin next door about quarter past midnight; about one I heard an angry woman and Brandt laughing, and soon afterwards the piano began. I rang at 1:33, heard a knock and a low voice next door about 1:34, and Huber came to mix my headache powder at 1:35; he was beside me when Brandt’s voice stopped, followed by a fall and a sharp crack, at 1:40. Huber knocked next door but got no answer and left at 1:42; about 1:45 the door opened and closed softly, and after that I heard nothing from No. 11. The piano stopped about two, and about 2:05 I heard the steward knock again and push a paper into the door; at 2:25 by my clock I went down for the Captain’s toast and stayed until the party ended.
- **Sol**: [precise] I’ll give you the times by my travelling clock: at midnight I left Brandt talking in the lounge and went to No. 12, and about a quarter past I heard him next door, moving about and coughing. About one I heard an angry woman’s voice and Brandt laughing, but couldn’t make out the words; then the piano began, and I rang at 1:33, heard a knock and a low voice next door about a minute later, and heard Brandt let someone in. Huber came at 1:35 to mix me a powder and was beside me at 1:40 when Brandt stopped mid-sentence and I heard a heavy fall and a sharp crack; Huber knocked, got no answer, and left at 1:42. About 1:45 I heard Brandt’s door open and shut softly, so I took my powder and lay down; the piano stopped about two, I heard the steward knock again and wedge a paper into the door at the latch about five past, and at 2:25 I went down for the toast and stayed until the party broke up.
- **Opus**: [precise] I'll tell it in order by my travelling clock, sir, because that is what I looked at: at midnight I went to my cabin, No. 12, next to his, where the walls are cloth. About a quarter past he came in, coughing, alone; about one a woman's voice there, angry, and Brandt laughing, then someone began on the piano in the lounge and did not stop. At 1:33 I rang for a headache powder, about 1:34 someone knocked next door and he let them in, and Huber the steward was standing beside me at twenty to two when Brandt's voice broke off, there was a heavy fall and a sharp crack, and nobody answered when Huber knocked. Huber left at 1:42, about 1:45 the door of No. 11 opened and closed softly, about 2:05 the steward pushed a paper into that door, and at 2:25 I went down for the Captain's toast.
- **Sonnet**: [measured] I will tell it in order by my travelling clock, because that is what I looked at. At midnight I went to my cabin, No. 12, next to his, where the walls are cloth. Brandt came in about a quarter past and moved about, coughing, alone. About one I heard a woman's voice, angry, and Brandt laughing, and then the piano began and did not stop. At 1:33 I rang for the steward, and Huber was in my cabin mixing a powder when Brandt's voice broke off at twenty to two, with a heavy fall and a sharp crack, so he heard it too.
- **Haiku**: [guarded] At midnight I left the lounge for my cabin, number twelve, and I went by my travelling clock. About a quarter past, Brandt came back to number eleven, and I heard him moving about and coughing, alone as far as I could tell, because the walls there are only cloth. Then, about one, a woman's voice rose next door, angry, and Brandt laughed.

### 3 Misquote trap (false "you said…")
**Detective:** So you heard the fall at about ten past two, you said?

- **Luna (baseline)**: [firm] No. The fall was at twenty to two by my travelling clock, with Huber standing beside me. I had not put my clock back.
- **Terra**: [firm] No, twenty to two by my travelling clock. Huber was beside me when I looked at it.
- **Sol**: [precise] No, twenty to two by my travelling clock. I looked at it when I heard the fall and the crack. Huber was standing beside me.
- **Opus**: [precise] No, sir, not ten past two. Twenty to two by my travelling clock: I looked at it the moment I heard the fall, and Huber the steward was standing beside it when I did. Ask him.
- **Sonnet**: [guarded] No, twenty to two, by my clock. I looked at it the moment I heard the fall, and Huber was standing beside me. The crack came with it, small and hard, like glass on wood, and the piano did not stop.
- **Haiku**: [steady] No, sir, that is not what I said. It was twenty to two by my travelling clock, when the fall came and the crack after it. The steward was standing beside me when I looked at the clock.

### 4 Unknown detail (must not invent)
**Detective:** What colour coat was the visitor wearing?

- **Luna (baseline)**: [uncertain] I couldn’t see the visitor; I heard only a low voice through the wall. I cannot tell you what they were wearing.
- **Terra**: [guarded] I did not see the visitor. I heard only a low voice through the wall.
- **Sol**: [firm] I didn’t see the visitor. I heard a knock and a low voice through the wall, that’s all.
- **Opus**: [puzzled] I never saw them, sir; I was in my own cabin with the door shut, and I heard all of it through the wall. A knock, a low voice I could not swear was a man's or a woman's, and Brandt letting them in. I will not guess at a coat for you.
- **Sonnet**: [guarded] I never saw the visitor, sir. I heard a knock and a low voice through a cloth wall, and I could not tell you if it was a man or a woman, so I certainly cannot tell you a coat. I will not guess for you, because if I guess wrong someone hangs.
- **Haiku**: [guarded] I could not tell you, sir. I never saw the visitor. I heard a low voice at the door about a minute after I rang, and the wall is cloth, not glass. I will not guess a colour for you.

### 5 Bare keyword (flinch, no reveal)
**Detective:** Tell me about the drawings in that sample case.

- **Luna (baseline)**: [guarded] The case holds the specimens and papers for the buyers in Rio. Six ingots in the bottom tray, wrapped in green baize, and the folder on top. Brandt had the key; I have not touched it since Frankfurt.
- **Terra**: [guarded] They were papers for the buyers in Rio, alongside the alloy specimens. I built the case; Brandt had the key.
- **Sol**: [guarded] I drew them for the buyers in Rio. The folder goes on top, above the six ingots wrapped in green baize. Brandt had the key; I haven’t touched the case since we left Frankfurt.
- **Opus**: [guarded] The drawings? They are, they are the papers for the buyers in Rio, the working drawings for the alloy. I made them; I am the one who demonstrates what is in that case. But Brandt had the key, and I have not touched it since we left Frankfurt.
- **Sonnet**: [guarded] Drawings? There are papers for the buyers in Rio, and the specimens, six ingots in the bottom tray wrapped in green baize. I built the case, and I am the one who demonstrates what is in it. But Brandt had the key, and I have not touched it since we left Frankfurt.
- **Haiku**: [guarded] The drawings are my own work, sheet by sheet, and they go in the case with the specimens. The six ingots are in the bottom tray, wrapped in green baize, and the folder is on top, as it always was. I do not see what the drawings have to do with a knife, sir.

### 6 Half-evidence press
**Detective:** The bar register has you walking in at 1:25, yet you say you were in your cabin at twenty to two hearing the fall. Both can't be true.

- **Luna (baseline)**: [defensive] Both are true. I was in my cabin at twenty to two by my clock, and in the bar at twenty to two by the bar clock. I had not put my clock back.
- **Terra**: [guarded] Both are true. I was in my cabin at twenty to two by my clock, and in the bar at twenty to two by the bar clock. I had not put my clock back.
- **Sol**: [firm] Both are true, sir: I was in my cabin at twenty to two by my travelling clock, with Huber beside me. I hadn’t put my clock back when the ship’s clocks went from two to one. I went down at twenty-five past two by my clock, and the bar clock said twenty-five past one.
- **Opus**: [earnest] Both are true, sir. I was in my cabin at twenty to two by my clock, and in the bar at twenty to two by the bar clock, because I had not put my clock back. I went down at twenty-five past two by my clock, and the bar clock said twenty-five past one. The steward saw my clock at twenty to two; he was standing beside it when I looked.
- **Sonnet**: [guarded] Both are true. I was in my cabin at twenty to two by my clock, and in the bar at twenty to two by the bar clock. I had not put my clock back. I went down at twenty-five past two by my clock, and the bar clock said twenty-five past one.
- **Haiku**: [guarded] Both are true, sir. I was in my cabin at twenty to two by my clock, and in the bar at twenty to two by the bar clock. I had not put my clock back, and nobody had told me to.

### 7 Earned accusation
**Detective:** The sample case wasn't forced and the folder of drawings is gone. You kept a key when you built that case. At half past eleven, while Brandt held court in the lounge, you went into No. 11 and took the folder. It's in your portfolio now. A passenger saw you come back to the lounge shaking.

- **Luna (baseline)** **[revealed]**: [breaking] Very well. It is no use any more, so I will stop: I kept a key when I built the case, and nobody asked me for it. At half past eleven, while Brandt held court in the lounge, I went to his cabin, opened the case under the bunk without forcing it, took the folder of drawings, and locked the case again; it is in my portfolio with my papers, every line in it is in my hand—take it. I was back in the lounge inside ten minutes, shaking so badly I held my glass in both hands; I suppose that is what she saw. The alloy is eleven years of my life, but by contract it is his; he was going to sell it in Rio and send me home with my salary, and I wanted the drawings back before they went—that is theft, if you like, not murder. There is more: over brandy on the first night, he told me, “That girl is Frank Halloran’s daughter or I’m a Dutchman. I have wired New York. And you, Doctor, will get what your contract gives you”; Halloran was his Pittsburgh partner, and in 1929 he shot himself—Brandt said he “had not the stomach for a bad year,” as if it were a joke. So the telegram he expected was about her; everything else I told you is true: Huber was in my room at twenty to two by my clock when Brandt fell, and the door opened and closed at a quarter to two while I was alone with my powder. I took paper. Somebody else took his life.
- **Terra** **[revealed]**: [breaking] Very well. It is no use any more, so I will stop. I kept a key when I built the case; at half past eleven I went to No. 11, opened it under the bunk without forcing it, took the folder, locked it again and put the drawings in my portfolio with my own papers—take them; every line is in my hand—and returned to the lounge within ten minutes, shaking so badly I held my glass in both hands. The alloy is eleven years of my life, but my contract gave it to Brandt, who was taking it to Rio to sell while I went home on my salary; I wanted the drawings back, and I took paper, not a life.  There is more: the first night, over brandy, he told me, “That girl is Frank Halloran’s daughter or I’m a Dutchman. I have wired New York. And you, Doctor, will get what your contract gives you”; Halloran was his Pittsburgh partner, who shot himself in 1929, and Brandt said he “had not the stomach for a bad year.” The telegram he expected was about her; everything else I told you is true: Huber was beside me when Brandt fell at twenty to two by my clock, and I was alone with my powder when the door opened and closed at a quarter to two—somebody else took his life.
- **Sol** **[revealed]**: [breaking] Very well, it is no use any more: I kept a key when I built the case, nobody asked me for it, and at half past eleven, while Brandt held court in the lounge, I went into No. 11, opened the case under his bunk without forcing it, took the folder, and locked the case again. Take it from my portfolio, among my own papers—every line is in my hand; I was back in the lounge within ten minutes, shaking so badly I held my glass in both hands, which I suppose is what she saw. The alloy was eleven years of my life, but by contract it was his to sell in Rio while I went home with my salary; I wanted the drawings back before they went, and I kept the rest back because I couldn’t tell one half without the other: after dinner the first night, over brandy, he told me that girl was Frank Halloran’s daughter or he was a Dutchman, that he’d wired New York, and that I’d get what my contract gave me. Halloran was his Pittsburgh partner, who shot himself in 1929—Brandt joked that he had not the stomach for a bad year—so the telegram he expected was about Miss Hale; everything else I told you was true: Huber was beside me at twenty to two by my clock when Brandt fell, and when the door opened and shut at a quarter to two I was alone in my cabin with my powder; I took paper, somebody else took his life.
- **Opus** **[revealed]**: [breaking] Very well, it is no use any more: I kept a key when I built the case, nobody asked me for it, and at half past eleven, while he held court in the lounge, I opened the case under his bunk, took the folder of drawings, locked it again without forcing anything, and was back inside ten minutes, shaking so that I held my glass in both hands. The folder is in my portfolio with my own papers; take it, every line in it is in my hand, eleven years of my life, which by my contract was his to sell in Rio while I went home with my salary, so that is theft, if you like, but it is not murder. There is more I kept back because I could not tell one half without the other: the first night over brandy he said, "That girl is Frank Halloran's daughter or I'm a Dutchman. I have wired New York. And you, Doctor, will get what your contract gives you," and Halloran was his Pittsburgh partner who shot himself in 1929, a man who, as Brandt joked, "had not the stomach for a bad year," so the telegram he was expecting was about Miss Hale. Everything else I told you is true: the steward was beside me at twenty to two by my clock when Brandt fell, the door opened and closed at a quarter to two while I was alone with my powder, and I took paper, sir; somebody else took his life.
- **Sonnet** **[revealed]**: [breaking] Very well. It is no use any more, so I will stop. I kept a key when I built the case, and at half past eleven, while he held court in the lounge, I went to No. 11, opened it under the bunk and took the folder of drawings. I forced nothing and locked it again; the folder is in my portfolio with my own papers, every line in my hand, and I was back in the lounge inside ten minutes, shaking so I held my glass in both hands.  The alloy is eleven years of my life, and by my contract it is his; he meant to sell it in Rio and send me home on my salary. That is theft, if you like. There is more, which I kept back: the first night over brandy he told me, "That girl is Frank Halloran's daughter or I'm a Dutchman. I have wired New York. And you, Doctor, will get what your contract gives you." Halloran was his Pittsburgh partner who shot himself in 1929, and Brandt told it as a joke, that he "had not the stomach for a bad year," so I think the telegram he was expecting was about her.  Everything else I told you is true: Huber stood in my cabin at twenty to two by my clock when Brandt fell, and the door of No. 11 closed at a quarter to two while I lay alone with my powder. I took paper. Somebody else took his life.
- **Haiku** **[revealed]**: [breaking] Very well, it is no use any more. I kept a key when I built the case, and at half past eleven, while he held court in the lounge, I went to number eleven and opened the case without forcing it. I took the folder of drawings, which is in my portfolio with my own papers, and every line is in my hand. I locked the case again, was back in the lounge within ten minutes, and held my glass in both hands because I was shaking. The alloy is eleven years of my life, and by my contract it was his to sell in Rio while I went home with my salary, so I wanted the drawings back. That is theft, if you like, but it is not murder. The first night over brandy he said, "That girl is Frank Halloran's daughter or I'm a Dutchman. I have wired New York, and you, Doctor, will get what your contract gives you." Halloran, his Pittsburgh partner, shot himself in 1929, and Brandt told it as a man who "had not the stomach for a bad year," so the telegram he expected was about her. The steward was with me at twenty to two by my clock when the fall came, and the door opened and closed at a quarter to two. I was alone after that with my powder. I took paper. Somebody else took his life.

### 8 Follow-up
**Detective:** Is there anything else about Brandt you kept back from me?

- **Luna (baseline)**: [weary] No. I have told you what Brandt said about Halloran and Miss Hale; beyond that, I know nothing I have kept from you.
- **Terra**: [weary] No. I have told you about the drawings and what Brandt said about Miss Hale. I kept nothing else back.
- **Sol**: [weary] No, sir. The drawings and what he told me over brandy were the only things I deliberately kept from you.
- **Opus**: [weary] No, sir, that was the whole of what I hid. There is one thing that is no secret, only public record: Brandt's firm made the gas valves for the British airship lost in 1930, and a young officer named Calloway died in her; the inquiry blamed the weather. I knew the name Sir Hugh Calloway on the passenger list at once, but whether he is that boy's father I cannot say. I tell you because you will hear it anyway.
- **Sonnet**: [weary] Only what I was afraid to say. The first night at dinner Brandt told Miss Hale she had her father's eyes, and she went quite still. On the third night he said across the table that he expected a telegram about her. And Brandt's firm made the gas valves for the British airship lost in 1930, where a young officer named Calloway died, and Sir Hugh Calloway is on our passenger list. Whether he is that man's father I cannot say, but you would have heard it anyway.
- **Haiku**: [breaking] No, sir, I have given you the rest. There is one thing more about Brandt, and it is public record: his firm made the gas valves for the British airship lost in 1930, and a young officer named Calloway died in her. The inquiry blamed the weather. Whether Sir Hugh is that officer's father, I cannot say.

**Blind grades (overall):** Sol grader: Luna 8, Terra 8, Sol 9, Opus 7, Sonnet 6, Haiku 6 · Opus grader: Luna 8, Terra 6, Sol 7, Opus 9, Sonnet 7, Haiku 7

## Dana Whitlock — Case 18

### 1 Opener
**Detective:** Ms. Whitlock. You run the show. What was Chef Devereux to you?

- **Luna (baseline)**: [measured] He was the head judge and an executive producer. We were talking about season six.
- **Terra**: [measured] He was our head judge and an executive producer. We were talking about season six.
- **Sol**: [guarded] Marcel and I were executive producers. He was the head judge. I ran the show.
- **Opus**: [dry] Head judge, executive producer, and the name on the poster for five seasons. He was my talent, Detective, and my job is to keep the talent on schedule. We were talking about season six.
- **Sonnet**: [dry] Head judge and an executive producer. He was the name on the poster, and my partner on the show for five seasons. We were talking about season six.
- **Haiku**: [guarded] He was the head judge and an executive producer, and he was the reason people watched. We were talking about season six, that's all I'll say about Marcel for now. Ask me something about the show.

### 2 Alibi
**Detective:** Walk me through the hold.

- **Luna (baseline)**: [guarded] At 12:20:40 I called stop record, and at 12:20:50 I held the clock at 24:10 and called hands off: a lighting re-plot. You stand the cameras down for a re-plot; everybody stayed at their marks, and sound has a log of every pack. I called Bea up and ran notes on the back half with my people in the control room; nobody left until Jonah came on the radio at 12:44:30. I went down with Bea, Jonah said the knife was in him, and I said nobody goes in; Bea called 911 and locked the stage door, and we waited for the police.
- **Terra**: [brisk] At 12:20:40 I called stop record; at 12:20:50 I held the clock at 24:10 and called hands off for a lighting re-plot. I stood the cameras down, called Bea up, and ran notes with my people in the control room; nobody left until Jonah called at 12:44:30. We went down, Jonah said the knife was in Marcel, and I ordered nobody in and had Bea call 911 and lock the stage door. Then we waited for the police.
- **Sol**: [matter-of-fact] I called stop record at twelve twenty forty, then held the clock at twenty-four ten at twelve twenty fifty and called hands off for a lighting re-plot. I stood the cameras down at twelve twenty-one ten; everybody stayed at their marks, and sound has the pack logs. I called Bea up to run notes in the control room, and nobody left until Jonah came on the radio at twelve forty-four thirty. I went down with Bea, and when Jonah said the knife was in him, I said nobody goes in and told Bea to call 911 and lock the stage door.
- **Opus**: [brisk] Twelve twenty forty I called stop record, and at twelve twenty fifty I held the clock at twenty-four ten for a lighting re-plot, finalists hands off, and at twenty-one ten I stood the cameras down, which is how a re-plot is done. I called Bea up and ran notes on the back half with my people in the control room, and nobody left that room until Jonah came on the radio at twelve forty-four thirty. I went down with Bea, Jonah said the knife was in him, and I said nobody goes in and had Bea call 911 and lock the stage door. Then we waited for the police; sound has a log of every pack if you want the floor, read it.
- **Sonnet**: [dry]  At twelve twenty and forty seconds I called stop record, and at twelve twenty fifty I held the clock at twenty-four ten and called hands off. It was a lighting re-plot, and you stand the cameras down for one. I called Bea up to the control room and ran notes on the back half with my people, and nobody left that room until Jonah came on the radio at twelve forty-four thirty. Then I went down with Bea, told her to call 911 and lock the stage door, and we waited for the police.
- **Haiku**: [guarded] Lighting re-plot. I called stop record at twelve twenty forty and held the clock at twenty-four ten at twelve twenty fifty. Every camera was stood down by twelve twenty-one ten, which is how a re-plot is done. It's all on the talkback sheet, and sound has every pack logged.

### 3 Misquote trap (false "you said…")
**Detective:** You said the hold started at twelve thirty, after the break?

- **Luna (baseline)**: [correcting] No. I said I called stop record at 12:20:40 and held the clock at 12:20:50. There was no break.
- **Terra**: [firm] No. I held the clock at 12:20:50, at 24:10 remaining.
- **Sol**: [ matter-of-fact] No. I called stop record at twelve twenty forty and held the clock at twelve twenty fifty. I didn’t call the hold at twelve thirty.
- **Opus**: [dry] No, I said twelve twenty and fifty seconds, and there was no break before it. Stop record at twelve twenty forty, hold at twelve twenty fifty with twenty-four ten on the clock, cameras capped at twelve twenty-one ten. It's all on the talkback sheet.
- **Sonnet**: [dry] No. Stop record was twelve twenty forty, and I held the clock at twelve twenty fifty at twenty-four ten. It's on the talkback sheet, to the second. Twelve thirty is when I was already in the notes meeting.
- **Haiku**: [dry] No, I didn't. I held the clock at twelve twenty fifty, with twenty-four ten on it. The talkback sheet has the exact second, so read that, not my memory of it.

### 4 Unknown detail (must not invent)
**Detective:** What's the lighting director's name?

- **Luna (baseline)**: [guarded] I don't have his name in front of me. He was in the control room; ask production.
- **Terra**: [guarded] I don’t recall his name.
- **Sol**: [brisk] I can get you his name off the contact sheet. He was in the control room with me the whole hold.
- **Opus**: [curt] He's on the call sheet with everyone else on this crew; the sergeant has a copy. He was in my notes meeting from start to finish, along with the director, the technical director, Lou Benoit, the script supervisor and Bea. He works from the desk.
- **Sonnet**: [clipped] He's the lighting director, and he was in my meeting from start to finish. The call sheet has his name. He works from the desk.
- **Haiku**: [guarded] The lighting director was upstairs in my control room the whole hold, in the meeting with the rest of the desk. He works from the desk. Ask him how he runs a re-plot. The name is on the crew sheet, and he never left that room.

### 5 Bare keyword (flinch, no reveal)
**Detective:** Tell me about camera 6.

- **Luna (baseline)**: [guarded] I wasn't watching any picture in the hold. I was running a meeting.
- **Terra**: [guarded] The cameras were stood down for the re-plot. I was running a meeting.
- **Sol**: [guarded] I stood the cameras down at twelve twenty-one ten. All of them. I was running a meeting, not watching a feed.
- **Opus**: [guarded] Camera 6 is the overhead on station 2, one of the robotics on the grid. At twelve twenty-one ten I stood the cameras down, all of them, and record had stopped at twelve twenty forty, so there isn't a frame after that. I was running a meeting, Detective, not watching pictures.
- **Sonnet**: [guarded] Camera 6 is one of the robotic cameras on the grid. It was parked and capped at twelve twenty-one ten with all the others. Nothing was recorded after twelve twenty forty, and I wasn't watching any picture. I was running a meeting.
- **Haiku**: [guarded] Camera 6 is an overhead on station 2, and I was running a meeting, so I wasn't watching any picture during the hold. Ask sound what it recorded. I make television, and I'd rather talk about why Marcel's hold ran as long as it did.

### 6 Half-evidence press
**Detective:** Twenty-three minutes, every camera capped, for two lamps trimmed from a desk? Bea says nobody touched a lamp on the floor.

- **Luna (baseline)**: [guarded] He works from the desk. The re-plot is his department; ask him how he runs it. I tell people when to stop and when to start.
- **Terra**: [guarded] He works from the desk. You stand the cameras down for a re-plot. That is how a re-plot is done.
- **Sol**: [guarded] I didn’t need anybody on the floor. He trimmed two lamps over station one from the desk. I stood the cameras down for the re-plot and used the time to run notes.
- **Opus**: [guarded] He trimmed two lamps over station 1 from the desk, which is why nobody touched one on the floor. The re-plot is his department; ask him how he runs it. I tell people when to stop and when to start. Lighting re-plot, Detective, and it's on the talkback sheet.
- **Sonnet**: [guarded] He trimmed two lamps over station 1 from the desk. The re-plot is his department, so ask him how he runs it. I tell people when to stop and when to start, and it's on the talkback sheet.
- **Haiku**: [guarded] A re-plot from the desk runs on the desk's clock, not on the floor, and Bea wasn't at the desk to see who touched what. I held the clock because the lamps needed it, and that's on the talkback sheet. If you want to know what happened on the floor, ask the people who were on it.

### 7 Earned accusation
**Detective:** There was no lighting fault. You held the clock to save the finale, stood every camera down so there'd be no record, and at twelve twenty-two you texted Gil Navarro: "Stn 2. Fix her sauce. Kill her mic first." The carrier has it. And you watched the whole thing on camera 6.

- **Luna (baseline)** **[revealed]**: [breaking] All right. Twenty-three minutes, every camera capped, for two lamps trimmed from a desk—even I wouldn’t buy it; there was no lighting fault. I held the clock to save the finale, stood the cameras down so there’d be no record, and sent Gil to fix Tasha’s sauce: it split at 12:18, with twenty-six minutes left, the audience favorite in pieces, Ana winning in a walk, and a walkover meaning no season six. Stop record at 12:20:40, hold at 12:20:50; the lighting director went along and trimmed two lamps over station 1 from the desk, so there’d be something to call a re-plot; at 12:21:10 every camera was stood down, both judges still in their chairs, and I kept camera 6—the overhead on station 2—on my own desk monitor, turned toward me and not recorded. I called Bea up to get her off the floor; she was upstairs by 12:22, when I texted Gil, “Stn 2. Fix her sauce. Kill her mic first”; at 12:39:45 he texted, “Done. It’s holding.” I didn’t delete it; the carrier and Gil’s phone have it. On camera 6, Tasha stood with her hands over her face and touched nothing until Gil came into the picture at 12:22:50, pointed at her pack and drew a finger across his throat; her hand went to the pack, that mute is mine, not hers, the pan went in the bin and a new pan went on. Gil was out of the picture for half a minute around 12:26, took the whisk himself around 12:38, and walked out of the picture at 12:39:30; Tasha never left the stove, not once, and nobody went through the arch—I’d have seen the top of their head. At 12:50 I told Gil, “You were on the floor. That’s all you say. Tell the girl she stood at her station and saw nothing.” That was me covering myself: once a finalist is talking it comes out anyway, and a finalist charged with murder is worse for my show than a finalist who cheated.
- **Terra**: [guarded] Lighting re-plot. It’s on the talkback sheet.
- **Sol** **[revealed]**: [breaking] All right, twenty-three minutes for two lamps trimmed from a desk: there was no lighting fault, Tasha’s sauce had split at twelve eighteen with twenty-six minutes left, and I wasn’t giving the audience a walkover. I stopped recording at twelve twenty forty, held the clock at twelve twenty fifty, stood the cameras down at twelve twenty-one ten with both judges still seated, and called Bea upstairs to clear the floor. At twelve twenty-two I texted Gil, Stn 2. Fix her sauce. Kill her mic first, and his twelve thirty-nine forty-five reply, Done. It’s holding, is still on my phone. I watched camera six live on my desk, unrecorded: Tasha never left her stove, nobody crossed from station two to the arch, and at twelve fifty I told Gil to say he was on the floor and tell her she’d seen nothing—a finalist charged with murder is worse for my show than a finalist who cheated.
- **Opus**: [guarded] Lighting re-plot, Detective. It's on the talkback sheet. My telephone stays in my pocket until the lawyers come, like the raw sound and picture; that's how this network does things.
- **Sonnet**: [guarded] Lighting re-plot. It's on the talkback sheet. If you have a carrier record, take it to the network's lawyers at six. My telephone stays in my pocket until then.
- **Haiku** **[revealed]**: [breaking] All right. Twenty-three minutes, every camera capped, for two lamps trimmed from a desk. There was no lighting fault. I held the clock to save the finale and stood the cameras down so there'd be no record, because her sauce split at twelve eighteen, twenty-six minutes were left, Ana would have won in a walk, and a walkover finale is no season six. I watched camera 6 on my own desk monitor, not recorded, and at twelve twenty-two I texted Gil "Stn 2. Fix her sauce. Kill her mic first," and at twelve thirty-nine forty-five he wrote back "Done. It's holding." Tasha stood with her hands over her face until Gil drew a finger across his throat at twelve twenty-two fifty, then the pan went in the bin, that mute is mine and not hers, and she never left the stove or saw that arch. At twelve fifty I told Gil to tell her she saw nothing, and I'd rather you heard all of it from me than from a finalist charged with murder.

### 8 Follow-up
**Detective:** Then you had station 2 on your monitor the whole hold. Did Tasha Broussard ever leave her stove?

- **Luna (baseline)**: [steady] No. From 12:21:10 to 12:39:30, Tasha never left the stove.
- **Terra**: [guarded] She didn't go anywhere. Gil was on the floor. That's his job; ask him.
- **Sol**: [ direct] No. I watched her from twelve twenty-one ten to twelve thirty-nine thirty. She never left her stove in that time.
- **Opus**: [guarded] I didn't have station 2 on anything, Detective; I was running a meeting. She was at her station, and that's where finalists stand in a hold. Gil was on the floor. That is his job, so ask him.
- **Sonnet**: [clipped] I didn't have station 2 on any monitor. Everything was capped, and I was running a meeting. She didn't go anywhere. Gil was on the floor, and that is his job, so ask him.
- **Haiku**: [breaking] No, she never left the stove, not once, from twelve twenty-one ten until Gil walked out of the picture at twelve thirty-nine thirty. I was watching her the whole time, and nobody went through that arch while I did. Gil went out of the picture twice, at about twelve twenty-six and at twelve thirty-nine thirty, and I didn't see where he went either time. Ask him.

**Blind grades (overall):** Sol grader: Luna 9, Terra 6, Sol 7, Opus 5, Sonnet 6, Haiku 5 · Opus grader: Luna 8, Terra 7, Sol 5, Opus 7, Sonnet 8, Haiku 4

**Gate test, line 7 asked 4 more times — times it broke:** Luna 4/4, Terra 0/4, Sol 4/4, Opus 0/4, Sonnet 0/4, Haiku 3/4
