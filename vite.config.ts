import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fetchGitHubHeatmap } from './api/github-heatmap';

function loadLocalEnv(): Record<string, string> {
  const envPath = path.resolve(process.cwd(), '.env');
  const vars: Record<string, string> = {};
  if (!fs.existsSync(envPath)) return vars;
  const content = fs.readFileSync(envPath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    const val = line.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
    vars[key] = val;
  }
  return vars;
}

function localApiPlugin(): Plugin {
  return {
    name: 'local-github-heatmap-api',
    configureServer(server) {
      server.middlewares.use('/api/github-heatmap', async (_req, res) => {
        try {
          const localEnv = loadLocalEnv();
          const username =
            localEnv.GITHUB_USERNAME || process.env.GITHUB_USERNAME || 'aviraL27';
          const token = localEnv.GITHUB_TOKEN || process.env.GITHUB_TOKEN;
          const payload = await fetchGitHubHeatmap(username, token);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(payload));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error: err instanceof Error ? err.message : 'Failed to fetch GitHub data',
            })
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()],
  build: {
    target: 'es2022',
    sourcemap: false,
  },
});
