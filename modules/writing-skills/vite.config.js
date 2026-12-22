import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import ttsHandler from './api/tts.js';

function localTtsDevMiddleware(apiKey) {
  return {
    name: 'local-elevenlabs-tts-middleware',
    configureServer(server) {
      server.middlewares.use('/api/tts', async (req, res) => {
        // Keep ELEVENLABS_API_KEY strictly server-side; never expose via client env.
        if (apiKey && !process.env.ELEVENLABS_API_KEY) {
          process.env.ELEVENLABS_API_KEY = apiKey;
        }
        await ttsHandler(req, res);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const serverEnv = loadEnv(mode, process.cwd(), '');

  return {
    base: './',
    css: {
      postcss: {
        plugins: [],
      },
    },
    plugins: [react(), localTtsDevMiddleware(serverEnv.ELEVENLABS_API_KEY)],
    test: {
      environment: 'node',
    },
  };
});
