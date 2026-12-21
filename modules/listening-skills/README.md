# README – Intellia360 Primary 2 English: Listening Skills

A complete, interactive Primary 2 English Listening Skills learning application inspired by the Intellia360 AEIS Reading Comprehension module, featuring **Pip the Owl**, cohesive **3D-style illustrations**, **eight three-phase lessons**, and pre-generated **ElevenLabs** studio narration.

---

## Structure & Features

- **Welcome & Objectives:** Hero landing screen featuring Pip the Owl, 8-lesson quick-jump map, and dedicated Learning Goals view.
- **8 Lessons (`L-01` – `L-08`) in One Combined App:**
  1. `L-01` Understanding Everyday Conversations
  2. `L-02` Listening for Specific Information
  3. `L-03` Identifying Names, Places and Numbers
  4. `L-04` Following Instructions
  5. `L-05` Understanding Announcements
  6. `L-06` Matching Spoken Information with Pictures
  7. `L-07` Identifying Speakers' Opinions and Preferences
  8. `L-08` Completing Notes Based on Audio
- **Three Phases in Every Lesson:** `1. Introduction` → `2. Story` (4 animated scenes + synchronized audio) → `3. Practice` (listen & select, picture match, speaker match, drag-and-drop / tap-to-place, sequence ordering, and note completion).
- **Floating Pip the Owl Mascot:** Smooth continuous floating/swaying, natural blinking, speaking pulse, and 8 reactive expressions (`happy`, `excited`, `thinking`, `listening`, `explaining`, `surprised`, `encouraging`, `celebrating`).

---

## Setup & Commands

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment (`.env`):**
   ```env
   ELEVENLABS_API_KEY=your_api_key_here
   ELEVENLABS_VOICE_ID=your_voice_id_here
   ELEVENLABS_MODEL_ID=eleven_multilingual_v2
   ```
3. **Generate ElevenLabs MP3 audio assets (`public/audio/`):**
   ```bash
   npm run generate-audio
   ```
4. **Run development server:**
   ```bash
   npm run dev
   ```
5. **Run tests & content checks:**
   ```bash
   npm test
   npm run check-content
   ```
6. **Build & preview production bundle:**
   ```bash
   npm run build
   npm run preview
   ```

---

## Deploying to Vercel

1. Push the repository (with `.env` ignored by `.gitignore`) to GitHub.
2. Create a new Vercel project using the **Vite** preset (`npm run build` → `dist`).
3. Add `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID`, and `ELEVENLABS_MODEL_ID` in **Vercel Project Settings → Environment Variables**.
4. Deploy. `api/elevenlabs.js` serves as the secure serverless fallback endpoint while pre-generated MP3 assets in `public/audio/` load directly from CDN.
