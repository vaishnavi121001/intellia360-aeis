# Credits

- **Fonts:** `@fontsource/andika` and `@fontsource/nunito` (SIL OFL 1.1), bundled locally for offline use.
- **Libraries:** `react`, `react-dom`, `vite`, `@vitejs/plugin-react`, `vitest` (MIT).
- **Illustrations & Branding:**
  - Newly generated bespoke 16:9 flat-vector storybook illustrations created for Writing Skills: `hero-writing.jpg`, `writing-desk-scene.jpg`, `routine-scene.jpg` (stored in `public/assets/`).
  - Shared flat-vector scene illustrations and brand mark reused from Intellia360's P2 English Grammar Explorer reference (`Intellia-SG/P2-AEIS-English-Grammar`): `park-scene.jpg`, `picnic-scene.jpg`, `market-scene.jpg`, `classroom-scene.jpg`, `pronouns-scene.jpg`, `compare-scene.jpg`, `prepositions-scene.jpg`, `intellia-360-logo.png`.
- **Audio:** Zero-overlap Web Audio API feedback tones plus ElevenLabs narration served strictly via the server-side `/api/tts` endpoint (`process.env.ELEVENLABS_API_KEY`), with automatic browser `speechSynthesis` (`en-GB`) fallback. No API keys or trackers are exposed to browser code.
