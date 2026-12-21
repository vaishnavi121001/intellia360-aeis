import dns from 'node:dns';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VOICE_SETTINGS, VOICE_ID, MODEL_ID } from './src/utils/voiceConfig.js';

dns.setDefaultResultOrder('ipv4first');

function readDotEnvKey(rootDir) {
  try {
    const envPath = path.join(rootDir, '.env');
    if (!fs.existsSync(envPath)) return '';
    const raw = fs.readFileSync(envPath, 'utf8');
    const match = raw.match(/^\s*ELEVENLABS_API_KEY\s*=\s*(.+)\s*$/m);
    if (!match) return '';
    return match[1].trim().replace(/^["']|["']$/g, '');
  } catch {
    return '';
  }
}

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [
    react(),
    {
      name: 'elevenlabs-dev-middleware',
      configureServer(server) {
        server.middlewares.use('/api/elevenlabs', async (req, res) => {
          const currentEnv = loadEnv(mode, process.cwd(), '');
          const dotEnvKey = readDotEnvKey(process.cwd());
          const liveKey = (
            dotEnvKey ||
            currentEnv.ELEVENLABS_API_KEY ||
            process.env.ELEVENLABS_API_KEY ||
            ''
          ).trim();

          if (req.method === 'GET') {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                configured: Boolean(liveKey),
                mode: liveKey ? 'elevenlabs' : 'fallback',
                voiceId: VOICE_ID,
                message: liveKey
                  ? 'ElevenLabs narration endpoint is ready.'
                  : 'ELEVENLABS_API_KEY not configured yet. Using built-in browser speech fallback.',
              })
            );
            return;
          }

          if (req.method !== 'POST') {
            res.statusCode = 405;
            res.end();
            return;
          }

          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', async () => {
            try {
              const { text, style = 'statement' } = JSON.parse(body || '{}');
              if (!text || typeof text !== 'string' || text.length > 900) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: 'Invalid text' }));
                return;
              }
              if (!liveKey) {
                res.statusCode = 503;
                res.setHeader('Content-Type', 'application/json');
                res.end(
                  JSON.stringify({
                    error: 'ELEVENLABS_API_KEY not configured',
                    fallback: true,
                    message: 'Audio not configured yet.',
                  })
                );
                return;
              }
              const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
                method: 'POST',
                signal: AbortSignal.timeout(20000),
                headers: {
                  'xi-api-key': liveKey,
                  'Content-Type': 'application/json',
                  Accept: 'audio/mpeg',
                },
                body: JSON.stringify({
                  text,
                  model_id: MODEL_ID,
                  voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.statement,
                }),
              });
              if (!r.ok) {
                res.statusCode = r.status;
                res.end();
                return;
              }
              const buf = Buffer.from(await r.arrayBuffer());
              res.setHeader('Content-Type', 'audio/mpeg');
              res.end(buf);
            } catch (err) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err.message }));
            }
          });
        });
      },
    },
  ],
  server: {
    port: 3004,
    open: true,
  },
}));
