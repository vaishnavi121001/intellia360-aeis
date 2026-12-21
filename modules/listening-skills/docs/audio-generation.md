# ElevenLabs Audio Generation & Integration Guide
## Intellia360 – Primary 2 English: Listening Skills

---

## 1. Environment Configuration

Create `.env` (already excluded by `.gitignore`) based on `.env.example`:

```env
ELEVENLABS_API_KEY=your_api_key_here
ELEVENLABS_VOICE_ID=your_voice_id_here
ELEVENLABS_MODEL_ID=eleven_multilingual_v2
```

- Never expose `ELEVENLABS_API_KEY` in frontend JavaScript or use a `VITE_` prefix.
- Server-side synthesis runs through `api/elevenlabs.js` (Vercel Serverless Function) and Vite dev middleware (`vite.config.js`).

---

## 2. Pre-Generated Audio Asset Architecture

- **Manifest:** `src/data/audioManifest.js` maps 92 audio IDs (107 spoken turns including multi-speaker dialogues) to organized paths:
  - `public/audio/common/` (Pip the Owl welcome, celebration, retry encouragement)
  - `public/audio/lesson-01/` through `public/audio/lesson-08/` (`intro-welcome.mp3`, `intro-discover*.mp3`, `story-scene-1..4.mp3`, `practice-01..05.mp3`)
- **Multi-Speaker Role Mapping (`src/utils/voiceConfig.js`):**
  - `owl` / `narrator` / `speakerA`: Primary configured `ELEVENLABS_VOICE_ID` (defaults to Alice `Xb7hH8MSUJpSbSDYk0k2`)
  - `speakerB`: Liam (`TX3LPaxmHKxFdv7VOQHJ`)
  - `speakerC`: Sarah (`EXAVITQu4vr4xnSDxMaL`)
  - `announcer`: Daniel (`onwK4e9ZLuTAKqWW03F9`)

---

## 3. Generating / Updating Audio Assets

Run:

```bash
npm run generate-audio
```

`scripts/generate_audio.js` reads `.env`, skips any MP3 already cached on disk (`> 200` bytes), handles `429` rate-limit retries cleanly, saves new MP3 files to `public/audio/...`, and writes a verified report to `src/data/audioStatus.json`.

---

## 4. Runtime Playback Order (`src/utils/audioCache.js`)

1. Loads pre-generated `./audio/.../*.mp3` files from `public/audio/` first.
2. Falls back to `POST /api/elevenlabs` (with memory caching and duplicate-request prevention) only if a static MP3 file is missing.
3. Uses browser `SpeechSynthesis` solely as an emergency fallback if neither pre-generated MP3s nor the server endpoint are available.
