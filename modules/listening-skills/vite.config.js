import dns from 'node:dns';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import {
  DEFAULT_MODEL_ID,
  DEFAULT_VOICE_ID,
  ROLE_VOICE_IDS,
  VOICE_SETTINGS,
} from './src/utils/voiceConfig.js';

dns.setDefaultResultOrder('ipv4first');

const PLACEHOLDER_VALUES = new Set([
  '',
  'your_api_key_here',
  'your_elevenlabs_api_key_here',
  'your_voice_id_here',
]);

function readDotEnvVar(rootDir, keyName) {
  try {
    const envPath = path.join(rootDir, '.env');
    if (!fs.existsSync(envPath)) return '';
    const raw = fs.readFileSync(envPath, 'utf8');
    const regex = new RegExp(`^\\s*${keyName}\\s*=\\s*(.+)\\s*$`, 'm');
    const match = raw.match(regex);
    if (!match) return '';
    return match[1].trim().replace(/^["']|["']$/g, '');
  } catch {
    return '';
  }
}

function isConfigured(val) {
  const clean = String(val || '').trim();
  return Boolean(clean) && !PLACEHOLDER_VALUES.has(clean);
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
          const liveKey = (
            readDotEnvVar(process.cwd(), 'ELEVENLABS_API_KEY') ||
            currentEnv.ELEVENLABS_API_KEY ||
            process.env.ELEVENLABS_API_KEY ||
            ''
          ).trim();
          const envVoiceId = (
            readDotEnvVar(process.cwd(), 'ELEVENLABS_VOICE_ID') ||
            currentEnv.ELEVENLABS_VOICE_ID ||
            process.env.ELEVENLABS_VOICE_ID ||
            ''
          ).trim();
          const envModelId = (
            readDotEnvVar(process.cwd(), 'ELEVENLABS_MODEL_ID') ||
            currentEnv.ELEVENLABS_MODEL_ID ||
            process.env.ELEVENLABS_MODEL_ID ||
            ''
          ).trim();

          const hasKey = isConfigured(liveKey);
          const primaryVoiceId = isConfigured(envVoiceId) ? envVoiceId : DEFAULT_VOICE_ID;
          const modelId = isConfigured(envModelId) ? envModelId : DEFAULT_MODEL_ID;

          if (req.method === 'GET') {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                configured: hasKey,
                mode: hasKey ? 'elevenlabs' : 'fallback',
                modelId,
                message: hasKey
                  ? 'ElevenLabs narration endpoint is ready.'
                  : 'ELEVENLABS_API_KEY not configured yet. Using built-in browser speech fallback.',
              })
            );
            return;
          }

          if (req.method !== 'POST') {
            res.statusCode = 405;
            res.end(JSON.stringify({ error: 'Method not allowed' }));
            return;
          }

          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', async () => {
            try {
              const { text, style = 'narration', voiceRole = 'narrator' } = JSON.parse(body || '{}');
              const cleanText = typeof text === 'string' ? text.trim() : '';
              if (!cleanText || cleanText.length > 900) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Invalid text length' }));
                return;
              }
              if (!hasKey) {
                res.statusCode = 503;
                res.setHeader('Content-Type', 'application/json');
                res.end(
                  JSON.stringify({
                    error: 'ELEVENLABS_API_KEY not configured',
                    fallback: true,
                  })
                );
                return;
              }

              const chosenVoice =
                !voiceRole || voiceRole === 'narrator' || voiceRole === 'byte' || voiceRole === 'speakerA'
                  ? primaryVoiceId
                  : ROLE_VOICE_IDS[voiceRole] || primaryVoiceId;

              let r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(chosenVoice)}`, {
                method: 'POST',
                signal: AbortSignal.timeout(20000),
                headers: {
                  'xi-api-key': liveKey,
                  'Content-Type': 'application/json',
                  Accept: 'audio/mpeg',
                },
                body: JSON.stringify({
                  text: cleanText,
                  model_id: modelId,
                  voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.narration,
                }),
              });

              if (!r.ok && chosenVoice !== primaryVoiceId && (r.status === 400 || r.status === 404)) {
                r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(primaryVoiceId)}`, {
                  method: 'POST',
                  signal: AbortSignal.timeout(20000),
                  headers: {
                    'xi-api-key': liveKey,
                    'Content-Type': 'application/json',
                    Accept: 'audio/mpeg',
                  },
                  body: JSON.stringify({
                    text: cleanText,
                    model_id: modelId,
                    voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.narration,
                  }),
                });
              }

              if (!r.ok) {
                res.statusCode = [401, 403, 429, 500, 502].includes(r.status) ? r.status : 502;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: `Upstream status ${r.status}`, fallback: true }));
                return;
              }

              const buf = Buffer.from(await r.arrayBuffer());
              res.statusCode = 200;
              res.setHeader('Content-Type', 'audio/mpeg');
              res.end(buf);
            } catch {
              res.statusCode = 502;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Audio service unavailable', fallback: true }));
            }
          });
        });
      },
    },
  ],
  server: {
    port: 3005,
    open: false,
  },
}));
