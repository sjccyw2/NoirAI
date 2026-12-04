// A stand-in for GPT-Live used with ?mock in the address bar. It lets the whole
// interface be exercised, by hand or in automated tests, with no server, no
// microphone and no cost. Type in the box in the room to play the detective.
import type { SessionRequest } from '../shared';
import type { LiveHandlers, Transport } from './session';

declare global {
  interface Window {
    __noirMock?: { say: (text: string) => void };
    /** Mock mode: what the narrator reads for a comic. The real narrator gets the script from the Worker. */
    __noirMockScript?: string;
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export class MockTransport implements Transport {
  private open = true;

  constructor(
    private request: Omit<SessionRequest, 'sdp'>,
    private emit: (event: unknown) => void,
    private handlers: LiveHandlers,
  ) {
    window.__noirMock = { say: (text) => void this.hear(text) };
    void this.begin();
  }

  /** One line at a time: a second line waits for the first to finish, as a real voice would. */
  private speaking: Promise<void> = Promise.resolve();

  private speak(text: string): Promise<void> {
    this.speaking = this.speaking.then(() => this.utter(text));
    return this.speaking;
  }

  private async utter(text: string): Promise<void> {
    for (const word of text.split(' ')) {
      if (!this.open) return;
      this.emit({ type: 'session.output_transcript.delta', delta: `${word} ` });
      this.handlers.onLevel(0.3 + Math.random() * 0.6);
      await sleep(45);
    }
    this.handlers.onLevel(0);
  }

  private async begin(): Promise<void> {
    await sleep(150);
    this.handlers.onStatus(this.request.mode === 'interrogation' ? 'standby' : 'live');
    if (this.request.mode === 'partner' && !this.request.history?.length) await this.speak('Boss. Coffee here is terrible. What do you need?');
    if (this.request.mode === 'narration') {
      const comic = this.request.script && this.request.script !== 'briefing' ? window.__noirMockScript : undefined;
      await this.speak(comic ?? 'London, 1885. The city is a labyrinth of shadows and gaslight. This is the mock narrator reading the briefing.');
    }
    if (this.request.mode === 'scene') await this.speak('Here we are, boss. Look around, and tap anything that catches your eye.');
    if (this.request.mode === 'accusation') this.handlers.onStatus('standby');
    if (this.request.mode === 'confession') await this.speak('Very well. You have me. I did it, and I would do it again.');
  }

  private async hear(text: string): Promise<void> {
    this.emit({ type: 'session.resumed' });
    this.emit({ type: 'session.input_transcript.delta', delta: text });
    // Like the real suspects, the mock one says nothing when the detective turns to speak to Conan.
    if (this.request.mode === 'interrogation' && /\bconan\b/i.test(text)) return;
    await sleep(300);
    this.emit({ type: 'session.delegation.created', delegation: { id: 'mock' } });
    await sleep(400);
    const reply =
      this.request.mode === 'scene'
        ? 'Nothing there that helps us, boss.'
        : this.request.mode === 'accusation'
          ? 'You cannot prove a word of that, detective.'
          : /evidence|proof|saw you/i.test(text)
            ? 'All right. I lied about where I was. The truth is I was somewhere I should not have been.'
            : 'I have told the constable everything already. I was exactly where I said I was.';
    await this.speak(reply);
  }

  send(event: Record<string, unknown>): void {
    if (event.type !== 'session.instructions.append') return;
    // A line the character was told to say word for word is said; anything else gets the stock reaction.
    const line = /<say>([\s\S]*?)<\/say>/.exec(String(event.content ?? ''))?.[1];
    void this.speak(line ?? 'Where did you get that? That proves nothing.');
  }

  setMuted(): void {}

  async close(): Promise<void> {
    this.open = false;
    delete window.__noirMock;
  }
}
