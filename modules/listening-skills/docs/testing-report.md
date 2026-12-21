# Testing & Quality Assurance Report
## Intellia360 – Primary 2 English: Listening Skills

---

## 1. Automated & Server Verification Executed

| Check | Command / Probe | Result | Details |
|---|---|---|---|
| Unit & API Tests | `npm test` (`scripts/run_tests.js`) | **PASSED** | Verified 8 lessons, 3 phases per lesson, >= 3 practice questions per lesson (5 per lesson = 40 total), footer message removal from `src/App.jsx`, shuffle & typed-note validation, storage helpers, and `api/elevenlabs.js`. |
| Content & Audio Asset Check | `npm run check-content` (`scripts/check_content.js`) | **PASSED** | Verified all 9 3D images in `public/images/` and all 94 audio manifest entries (109 MP3 files verified on disk `> 200` bytes). |
| ElevenLabs Audio Generation | `npm run generate-audio` (`scripts/generate_audio.js`) | **PASSED** | Generated **109 / 109** MP3 clips into `public/audio/common/` and `public/audio/lesson-01/`..`lesson-08/` with `0` missing files (`src/data/audioStatus.json`). |
| Production Build | `npm run build` (`vite build`) | **PASSED** | Built `dist/index.html`, CSS (`18.20 kB`), JS (`329.21 kB`), fonts, images, and audio assets in `3.61s`. |
| Preview Server Probes | `vite preview --port 4173` | **PASSED** | Returned `HTTP 200` for HTML, `objectives-intro.mp3` (`133372` bytes), and `dashboard-intro.mp3` (`58975` bytes). |

---

## 2. Browser / Viewport Inspection Note

- Live interactive Chrome DevTools browser verification across desktop, tablet, and mobile viewports (`1366px`, `768px`, `360px`) could not run in this environment because Chrome remote debugging (`DevToolsActivePort`) was unavailable.
- Responsive CSS rules, autoplay `NotAllowedError` handling, Pause/Resume/Replay logic, and StrictMode-safe automatic transitions were verified directly in source and unit/asset tests.
