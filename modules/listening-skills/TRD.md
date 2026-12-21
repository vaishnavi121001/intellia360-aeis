# Technical Requirements Document (TRD)
## Intellia360 – Primary 2 English: Listening Skills

### 1. Technology Stack
- **Frontend:** React 18, Vite 5, JavaScript (ES Modules), HTML5, CSS3
- **Typography:** Locally bundled `@fontsource/andika` (body) and `@fontsource/nunito` (headings)
- **Icons & Celebration:** `lucide-react`, `canvas-confetti`
- **Voice Synthesis:** ElevenLabs Text-to-Speech API via Vercel Serverless Function (`api/elevenlabs.js`) + Vite dev server middleware, with client-side caching and browser SpeechSynthesis fallback.

### 2. Security & Environment Configuration
- `.env` and `.env.example` define `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID`, and `ELEVENLABS_MODEL_ID`.
- No `VITE_` prefix is ever used for secrets; `.env` is excluded in `.gitignore`.
- `api/elevenlabs.js` validates request method, non-empty string input (`<= 900` chars), voice role mapping, upstream status codes (`401`, `403`, `429`, `500`, `502`, `503`), and never logs secret keys.

### 3. Audio Architecture
- **Category A (Interface Narration):** Byte greetings, stage introductions, feedback.
- **Category B (Exercise Audio):** Multi-turn conversations, instructions, announcements, descriptions, opinions, and note-taking passages stored separately from visible answers.
- **Concurrency & Caching:** Global audio controller (`src/utils/audioCache.js` + `src/hooks/useAudio.js`) cancels active audio and stale async fetches using request tokens on navigation, caches fetched MP3 object URLs in memory, and throttles duplicate in-flight requests.

### 4. Accessibility & Responsiveness
- Tested widths: `360px` (mobile), `768px` (tablet), `1366px` (desktop), portrait and landscape, zero horizontal scroll.
- Minimum `48px` touch targets, visible `:focus-visible` rings, keyboard-accessible interactive activities (tap-to-select + tap-to-place alongside drag/move), WCAG AA contrast, and `@media (prefers-reduced-motion: reduce)` support.
