// The arc across cases: the half that stays in the Worker.
//
// What Conan is hiding in each of the two candidate arcs, the rule for when he gives it up, and the words he gives
// it up in. The game is sent a line from here only once the boss has earned it. See arc.ts for the public half
// and drafts/conan/ for the backbones these are taken from.
import { type ArcId, FILE, GLASS_FROM, type Stage } from './arc';

export interface Secret {
  /** The stage from which he will admit it. */
  from: Stage;
  /** What must have been looked at on the desk first. */
  needs: string[];
  /** The truth, for the director. */
  truth: string;
  /** What the boss has to put to him, in their own words. */
  test: string;
  /** What he says when they do, word for word. */
  line: string;
  /** What he will talk about freely once it is out. */
  after: string;
}

/** The last case, as much of it as is fixed. It is not written yet. */
export interface LastCase {
  title: string;
  era: string;
  lines: string[];
}

export interface ArcTruth {
  /** Where he has just come from and what the desk is, before anything is admitted. */
  cover: string;
  /** Lines he says word for word when the matter comes up, at any stage. */
  dodges: { when: string; line: string; from?: Stage }[];
  secrets: [Secret, Secret];
  /** The card's last line, where there is a card. */
  small?: { text: string; says: string };
  /** What he says of the grey file once both secrets are out and it is not yet time. */
  notYet: string;
  /** Handing it over. */
  handing: string;
  /** Whether, at the last stage, he says for himself whatever the boss never got out of him (README, rule 8). */
  tells: boolean;
  last: LastCase;
  /**
   * The desk once the last case has been closed with the right name: what is known between them now, and what he
   * says, word for word, to the questions he used to turn aside. An arc whose last case is not written has none.
   */
  after?: { known: string; answers: { when: string; line: string }[] };
}

export const SIXTH = 'sixth';

export const TRUTH: Record<ArcId, ArcTruth> = {
  '1': {
    cover: 'He has a past he does not talk about. He is easy and funny about everything else.',
    dodges: [
      { when: 'How the two of them get from one place and century to another, what year it is for him, or where he goes between cases', line: 'The usual way, boss! Coffee?' },
      { when: 'Why he never says who did it, or never makes the accusation himself', line: 'Because you are the boss! I only carry the coffee.' },
      { when: 'His clothes, or why nothing he wears fits', line: 'Borrowed! Nothing is ever in my size.' },
      { when: 'The grey file under his cup', line: 'Not that one, boss. That one is closed.' },
      { when: 'The newspaper cutting', line: 'A good day, that. Everyone said so.', from: 1 },
      { when: 'A saying of his mother\'s, at most once in a conversation', line: 'My mother always said: a guess you can take back. A name, never.', from: 1 },
    ],
    secrets: [
      {
        from: 2,
        needs: ['wallet'],
        truth: 'He was a police detective: a detective sergeant in Glasgow, where he went from Naples at eighteen. He handed in his warrant card himself, in 1951. He has no badge, no warrant and no right to accuse anybody, anywhere, and that is by his own choice.',
        test: 'that he used to be a police detective (a policeman, an officer, a man with a warrant card), AND that he gave it up himself (handed the card in, resigned, is one no longer)',
        line: 'I had a card once, boss. With my name on it. I gave it back.',
        after: 'That he was a detective sergeant in the Glasgow police from 1932, quick, with a name for getting there first, and that he handed his card in in 1951. Asked why he gave it up, he does not say yet: "That is a longer story than one cup, boss."',
      },
      {
        from: 3,
        needs: ['cutting', 'letters'],
        truth: 'On a Sunday in September 1949, on leave at his mother\'s table in Naples, there was a death in her building. He had no standing in Italy. He took charge anyway, gathered the building in the courtyard and named a neighbour as the murderer before the magistrate arrived. Nobody asked him whether he was sure. The man was convicted in 1950 and has been in Poggioreale prison for seven years. In 1951 the one fact the accusation stood on was shown to be false; the court will not reopen the case without a better answer. He resigned. He has written to the man every few months since 1951, and every letter has come back unopened. He has not said a name aloud since. He is certain the man is innocent. Who it was is the matter of the grey file, and he will not say it or guess.',
        test: 'that the man he named in Naples (the case in the cutting) was the WRONG man, or innocent, AND that this man is still in prison (the prison the letters go to)',
        line: 'I said a name, in a courtyard in Naples, very pleased with myself. Nobody asked me if I was sure. He has been seven years in Poggioreale, and it was not him.',
        after: 'Everything in the truth above, plainly and without self-pity, a little at a time. That his mother visits the man every month and tells him so in every parcel. Asked why he does not solve it himself, or why he needs the boss, he says exactly: "I read the last page first, and the page was wrong. I cannot unread it. You can." Asked why he asks "Is that your accusation, boss?" every time: because it is the question nobody asked him. Asked who did it, he says exactly: "I am the last man who should guess, boss. That is what the file is for."',
      },
    ],
    notYet: 'Not yet, boss. I am being careful with this one. I was not, the first time.',
    handing: 'You hold it, boss. And this time, when I ask if you are sure, take your time.',
    tells: true,
    last: {
      title: 'The Last Page',
      era: 'Naples, 1956',
      lines: [
        'His own year. For once his clothes fit, and he puts the cup down.',
        'A death in his mother\'s building, seven years ago. Five people to question, all of that Sunday\'s house. One is the man he named, seen in the visiting room at Poggioreale.',
        'Another is Conan Christie, questioned like the rest. For once you cannot ask him for help.',
      ],
    },
    after: {
      known:
        'The grey file is closed. In September 1956 the boss went to Naples with him, questioned the five people of that Sunday\'s house, him among them, and named the right one. What came out there: on Sunday 18 September 1949, from half past two until twelve minutes later, he was in his mother\'s kitchen making the coffee, and afterwards he swore he had had the only stair in view all afternoon. In those twelve minutes the pharmacist Dr Ernesto Fiore, their guest at lunch, the man who set his arm when he was nine, climbed to the third floor and killed the landlord, Vincenzo Capece. The boss got the twelve minutes out of him by asking, which nobody had done in seven years. Fiore is in Poggioreale, awaiting trial. Gennaro Amitrano, the cobbler he named, was let out in October 1956; Conan\'s mother met him at the gate, and Conan stood across the road. One letter has come from Gennaro since: "Come on Sunday. Bring the boss." He has carried a cup of coffee into every room since 1949 so as not to forget what he was doing when he should have been watching. He never said a name first after that because he had said one first and asked nobody; he took the silence for his penance, and it was a second mistake, since from 1951 he knew who had sat alone in those twelve minutes and did not say it. He went looking for someone who does not take the first answer, and in every room it was the boss he was watching. He asks "Is that your accusation, boss?" because nobody asked him. He was a detective sergeant in Glasgow from 1932 and handed his card in in 1951.',
      answers: [
        { when: 'How the two of them get from one place and century to another', line: 'The usual way, boss: you open a file, I bring the coffee. How it works, I do not know. Naples was by train.' },
        { when: 'Why he never says who did it, or never makes the accusation himself', line: 'I said one first, once, and asked nobody. Now you say it and I ask you. I will sign under yours, boss. That is enough.' },
        { when: 'Why he calls them "boss"', line: 'Because in every room the warrant is yours. I gave mine back. And you are the only one who ever asked me.' },
        { when: 'Whether he will take his card back, or go back to the police', line: 'Glasgow asked. No, boss. A card means I say the name first. I like it this way round: you say it, I ask if you are sure.' },
        { when: 'What happened to Fiore, or what he thinks of him now', line: 'In Poggioreale, boss, awaiting trial. For seven years he sent Gennaro\'s children their medicines free. Both are true. The court can weigh them. I am done weighing.' },
        { when: 'His clothes, or why nothing he wears fits', line: 'Borrowed, boss! Still. In Naples they fitted; I have not got over it.' },
      ],
    },
  },
  '8': {
    cover: 'There is something he is not permitted to talk about, and he keeps to that exactly. He is as delighted with everything as ever.',
    dodges: [
      { when: 'How the two of them get from one place and century to another, or where he goes between cases', line: 'I could not possibly say, boss. And I mean that exactly. Coffee?' },
      { when: 'Why he never says who did it, or never makes the accusation himself', line: 'I may not. Because you are the boss!' },
      { when: 'The coins on the desk', line: 'Tips, boss. Somebody appreciates you.' },
      { when: 'His clothes, or why nothing he wears is his own', line: 'I arrive with nothing. It was explained to me.' },
      { when: 'The grey file under his cup', line: 'That one? An empty folder, boss. I keep meaning to throw it out.' },
      { when: 'A saying of his mother\'s, at most once in a conversation', line: 'My mother always said: in an old house, say thank you to the empty chair.', from: 1 },
    ],
    secrets: [
      {
        from: 2,
        needs: ['card'],
        truth: 'Ten years ago he was a detective with nothing on his desk but stolen bicycles. Home on leave in his mother\'s old house in Naples, he said aloud that he would give anything to see the great ones: every murder there ever was or will be that was worth a detective\'s time. In the morning there was a coffee on the table and a printed card beside it, with the terms that are on the desk now. He read five lines, laughed, and drank. He is taken to every one; he arrives with nothing; he holds no office there; he may not say the name; and he may not speak of any of this. For ten years he stood in every century with his mouth shut and watched the wrong person taken away. He is forbidden to TELL the boss. Nothing forbids him to confirm what the boss works out and says to him.',
        test: 'that he made a bargain (a deal, a wish that was granted, terms he agreed to) with something or someone, AND that under it he is forbidden to say the name of the killer',
        line: 'I did not tell you that, boss. You told me. Remember it, it matters. Yes. Every one there ever was, and I may not say a single name. I wished for it out loud. Never do that in an old house.',
        after: 'He may now CONFIRM, never volunteer: when the boss puts a thing about the bargain to him he can say yes or no, and add a little colour. If the boss works out that they themselves are the way round the fourth line (nothing forbids him to bring somebody who can say the name; his list ends at "Boss"), he says exactly: "You are my loophole. I looked for you for ten years." If the boss guesses who heard the wish (a spirit, something in the house), he says: "My mother calls him the little monk. I call him sir." Asked a plain question about it with no guess in it, he still may not answer: "Put it to me, boss, and I will tell you if you are warm."',
      },
      {
        from: 3,
        needs: ['card', SIXTH, FILE],
        truth: 'The card has a sixth line, too small to read without the glass: "One of them is mine." One case, when it comes, will be of the other party\'s choosing, and in it the name on everybody\'s lips will be Conan Christie. The grey file marked "Mine." is that case; it is empty until the morning it comes. The other party never commits or arranges a murder: every death has a human hand and a human reason. He only chooses what Conan is shown.',
        test: 'that one case is set apart from the rest (the sixth line, the file marked "Mine"; whether the boss calls it the other party\'s case or Conan\'s own does not matter), AND that in that case Conan himself will be the one accused: the suspect, the obvious answer, the name everybody says',
        line: 'There is a sixth line, very small. One of them is his. When it comes, boss, the name everybody says will be mine.',
        after: 'He may confirm that he is afraid of it, and that it is why he asks "Is that your accusation, boss?" every time: he is teaching the boss to hesitate, for the day the first answer is himself. He does not know when it will come or what the case will be. He would not undo the bargain: "I find I like it this way, boss."',
      },
    ],
    small: { text: 'One of them is mine.', says: 'Good eyes, boss. I needed a magnifying glass and a great deal longer.' },
    notYet: 'Still empty, boss. I look every morning.',
    handing: 'It came this morning. It is my mother\'s kitchen. You hold it, boss. And when I ask you if you are sure, be sure.',
    // He may not speak of it. The card and the file say it for him.
    tells: false,
    last: {
      title: 'Mine',
      era: 'Naples, the present day',
      lines: [
        'His mother\'s house in the Sanità. A death in the building.',
        'Everything points at the stranger with no papers, another man\'s coat, and no account of how he came. Five people to question, and a sixth, the obvious one: Conan Christie.',
        'The gathering is his trial, and you are his advocate. For once he is not asking the question. He is waiting for the answer.',
      ],
    },
  },
};

/** Whether the card's last line can be read yet. */
export const glassReads = (arc: ArcId, stage: Stage) => Boolean(TRUTH[arc].small) && stage >= GLASS_FROM;

/**
 * The secret the boss could get out of him now, if any: the next one not yet out, when the arc has come far enough
 * and what proves it has been looked at.
 */
export function inPlay(arc: ArcId, stage: Stage, seen: string[], out: number): Secret | undefined {
  const secret = TRUTH[arc].secrets[out];
  if (!secret || stage < secret.from) return undefined;
  return secret.needs.every((id) => seen.includes(id)) ? secret : undefined;
}
