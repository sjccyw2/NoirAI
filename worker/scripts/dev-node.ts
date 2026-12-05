// Runs the Worker's fetch handler under plain Node, for environments where
// `wrangler dev` cannot reach the network directly.
//   OPENAI_API_KEY=sk-... npx tsx scripts/dev-node.ts
import { createServer } from 'node:http';
import worker from '../src/index';
import type { Env } from '../src/types';

const env: Env = {
  OPENAI_API_KEY: process.env.OPENAI_API_KEY ?? '',
  ACCESS_CODE: process.env.ACCESS_CODE,
  ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS ?? '*',
  LIVE_MODEL: process.env.LIVE_MODEL,
  DIRECTOR_MODEL: process.env.DIRECTOR_MODEL,
  JUDGE_MODEL: process.env.JUDGE_MODEL,
  PARTNER_MODEL: process.env.PARTNER_MODEL,
  TEXT_MODEL: process.env.TEXT_MODEL,
  DIRECTOR_MODE: process.env.DIRECTOR_MODE,
  IDLE_TIMEOUT_S: process.env.IDLE_TIMEOUT_S,
  DEBUG_EVENTS: process.env.DEBUG_EVENTS,
};
const port = Number(process.env.PORT ?? 8787);

createServer(async (req, res) => {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  const request = new Request(`http://localhost:${port}${req.url}`, {
    method: req.method,
    headers: req.headers as Record<string, string>,
    body: req.method === 'GET' || req.method === 'HEAD' ? undefined : Buffer.concat(chunks),
  });
  const response = await worker.fetch(request, env);
  res.writeHead(response.status, Object.fromEntries(response.headers));
  res.end(Buffer.from(await response.arrayBuffer()));
}).listen(port, () => console.log(`Five Liars worker (node) on http://localhost:${port}`));
