import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));
const generated = resolve(root, '../generated');
function catalog() {
  try {
    return readdirSync(generated, { withFileTypes: true }).filter(d => d.isDirectory()).flatMap(d => {
      try {
        const manifest = JSON.parse(readFileSync(resolve(generated, d.name, 'manifest.json'), 'utf8'));
        return ['NOIR_PUPPET_V1','NOIR_PUPPET_V2'].includes(manifest.schema) ? [{ name: manifest.name, displayName:manifest.displayName??manifest.name, version:manifest.schema, url: `/${encodeURIComponent(d.name)}/manifest.json` }] : [];
      } catch { return []; }
    }).sort((a,b)=>b.version.localeCompare(a.version)||a.name.localeCompare(b.name));
  } catch { return []; }
}
export default defineConfig({
  root, publicDir: generated, plugins: [react(), {
    name: 'local-puppet-catalog',
    configureServer(server) {
      server.middlewares.use('/puppets.json', (_req, res) => {
        res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(catalog()));
      });
    },
    closeBundle() { writeFileSync(resolve(root, '../dist/puppets.json'), JSON.stringify(catalog())); },
  }],
  server: { port: 5173, strictPort: true, host: '127.0.0.1', watch:{ignored:['**/.noir-*','**/.noir-*/**']} },
  build: { outDir: '../dist', emptyOutDir: true },
  test: { include: ['src/**/*.test.ts'], environment: 'node' },
});
