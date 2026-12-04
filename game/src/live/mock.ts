// A stand-in for GPT-Live used with ?mock in the address bar. It lets the whole
// interface be exercised, by hand or in automated tests, with no server, no
// microphone and no cost. Type in the box in the room to play the detective.
import type { SessionRequest } from '../shared';
import type { LiveHandlers, Transport } from './session';

declare global {
  interface Window {
    __noirMock?: { say: (text: string) => void };
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export class MockTransport implements Transport {
  private open = true;
  private ear = { say: (text: string) => void this.hear(text) };

  constructor(
    private request: Omit<SessionRequest, 'sdp'>,
    private emit: (event: unknown) => void,
    private handlers: LiveHandlers,
  ) {
    // Readers hear nobody, so they never take over the box that stands in for the microphone.
    if (request.mode !== 'line' && request.mode !== 'narration') window.__noirMock = this.ear;
    void this.begin();
  }

  private async speak(text: string): Promise<void> {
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
    this.handlers.onStatus(this.request.mode === 'interrogation' || this.request.mode === 'listen' ? 'standby' : 'live');
    if (this.request.mode === 'line') await this.speak(this.request.line ?? '');
    if (this.request.mode === 'partner' && !this.request.history?.length) await this.speak('Boss. Coffee here is terrible. What do you need?');
    if (this.request.mode === 'narration') await this.speak('London, 1885. The city is a labyrinth of shadows and gaslight. This is the mock narrator reading the briefing.');
    if (this.request.mode === 'confession') await this.speak('Very well. You have me. I did it, and I would do it again.');
  }

  private async hear(text: string): Promise<void> {
    this.emit({ type: 'session.resumed' });
    this.emit({ type: 'session.input_transcript.delta', delta: text });
    if (this.request.mode === 'listen') return; // the listener only writes it down
    // Like the real suspects, the mock one says nothing when the detective turns to speak to Conan.
    if (this.request.mode === 'interrogation' && /\bconan\b/i.test(text)) return;
    await sleep(300);
    this.emit({ type: 'session.delegation.created', delegation: { id: 'mock' } });
    await sleep(400);
    const reply = /evidence|proof|saw you/i.test(text)
      ? 'All right. I lied about where I was. The truth is I was somewhere I should not have been.'
      : 'I have told the constable everything already. I was exactly where I said I was.';
    await this.speak(reply);
  }

  send(event: Record<string, unknown>): void {
    if (event.type === 'session.instructions.append') void this.speak('Where did you get that? That proves nothing.');
  }

  setMuted(): void {}

  async close(): Promise<void> {
    this.open = false;
    if (window.__noirMock === this.ear) delete window.__noirMock;
  }
}
