# Writing Explorer — Primary 2 English Writing Skills

A standalone, interactive **Primary 2 English Writing Skills Learning Module** covering **W-01 to W-12**, built to match the exact visual language, typography, layout, and interaction patterns of the Intellia360 Grammar Explorer reference (`p2-aeis-english-grammar`).

## 12 Writing Skills Lessons

1. **W-01 · Sentence Construction** — Word order, subject + action + detail, capitals & end marks
2. **W-02 · Completing Sentences** — Finishing starters from place, feeling and time clues
3. **W-03 · Describing Pictures** — Who, What, Where frame + colour, number and position details
4. **W-04 · Writing Short Paragraphs** — Opening, 2–3 details & ending (3–5 sentences)
5. **W-05 · Writing Informal Emails** — Subject, Greeting, Body, Closing & Name + comma rule
6. **W-06 · Writing Messages & Notes** — Key facts only, polite words & signing your name
7. **W-07 · Describing People & Places** — Character & place cards using sight, sound & feeling words
8. **W-08 · Writing About Daily Routines** — Clock times, time words & present simple habits
9. **W-09 · Personal Experiences** — Memory prompts, past tense verbs & closing feelings
10. **W-10 · Picture-Based Story Writing** — Beginning, Middle & End sequence with story starters
11. **W-11 · Basic Spelling & Punctuation** — Capitals (`S-I-N`), end marks, list commas & P2 spellings
12. **W-12 · Vocabulary & Connectors** — Upgrading plain words and joining ideas (`and`, `but`, `because`, `so`)

## Features

- **Adaptive 3–4 Page Interactive Lessons:** Uncropped 16:9 storybook illustrations, short definition, "I can…" objectives, 24 bespoke SVG diagrams (`src/components/SubtopicVisuals.jsx`), 12 touch/keyboard interactive mini-labs (`src/labs/WritingLabs.jsx`), model examples, Avoid vs Better comparisons, quick checks with hints, summary, and Congratulations popup.
- **12 Practice Sets × 5 Questions (`60` unique items):** Guided CBT workspace with `Read Aloud`, hints, explanations, keyboard shortcuts (`A`/`B`/`C`, `1`/`2`/`3`, `←`/`→`), and Question Navigator sidebar.
- **Sentence Builder Challenge:** Untimed 6-round tap-to-order word tile game with zero stress timers or lives.
- **12-Question Scored Exam + Unscored Writing Task:** Clean start gate, no hints on scored items, flag for review, topic mastery bars, explanations, retake flow, plus an unscored picture-writing task with clickable word bank, model answer & self-check checklist.
- **Mastery Badge & Printable Certificate:** Saves progress safely in `localStorage` (`try/catch`), collects zero personal data, and prints a blank name line for paper certificates.

## Setup & Commands

Requires Node.js LTS (tested with Vite 6 and React 18).

```bash
npm install
npm run dev      # local development
npm run test     # Vitest unit, curriculum & asset integrity tests
npm run build    # production build into dist/ (base: './')
npm run preview  # serve production build locally
```

## Dependencies

- `react`, `react-dom` — UI rendering
- `@fontsource/andika`, `@fontsource/nunito` — locally bundled literacy-friendly fonts (offline-safe)
- `vite`, `@vitejs/plugin-react` — bundling and dev server
- `vitest` — automated scoring, curriculum, and asset verification

## ElevenLabs Narration & Static Audio Setup

All 357 narration items are inventoried in [src/data/audioManifest.js](./src/data/audioManifest.js) and served as static local MP3 files under `public/audio/` (with automatic browser `speechSynthesis` fallback if any file is missing).

- **Generate static MP3 files (batched, hash-cached, skips already-valid files):**
  ```bash
  npm run audio:manifest              # rebuild inventory & src/data/audioManifest.js
  node scripts/generate-audio.mjs --dry-run
  npm run audio:generate              # calls ElevenLabs server-side using ELEVENLABS_API_KEY in .env
  ```
- **Local development:** Put a valid `ELEVENLABS_API_KEY` (`sk_...`) in `.env` (gitignored).
- **Vercel deployment:** Generated MP3s in `public/audio/` are served statically; optionally set `ELEVENLABS_API_KEY` in **Project Settings → Environment Variables** for the server-side `POST /api/tts` endpoint ([api/tts.js](./api/tts.js)).
- Never expose the key with a `VITE_` prefix or call ElevenLabs directly from browser code.

## Credits & Notes

See [CREDITS.md](./CREDITS.md) for asset attribution, [docs/module-plan.md](./docs/module-plan.md) for the module map, and [docs/content-check.md](./docs/content-check.md) for content verification. AI image generation (`Nano Banana`) was used to produce the 3 bespoke Writing Skills illustrations (`hero-writing.jpg`, `writing-desk-scene.jpg`, `routine-scene.jpg`), all verified visually for style consistency and zero embedded text.
