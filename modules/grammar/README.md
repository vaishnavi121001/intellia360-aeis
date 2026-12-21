# Grammar Explorer

A standalone, interactive **English Grammar Learning Module** featuring **12 complete lessons**, visual diagrams, interactive mini-labs, guided practice sets, audio narration, and an end-of-module exam.

## 12 Lessons

1. **Noun** — Meaning, 5 types (common, proper, collective, abstract, material), gender, singular & plural
2. **Pronoun** — Meaning, personal, possessive & demonstrative pronouns
3. **Verb** — Action verbs, main verbs & helping verbs
4. **Adjective** — Meaning, quality, quantity & number
5. **Adverb** — Meaning, manner, time & place
6. **Articles** — `a`, `an`, `the` and usage rules
7. **Preposition** — Place, time & direction
8. **Conjunction** — `and`, `but`, `or`, `because`, `so`
9. **Tenses** — Present, past & future with basic sentence patterns
10. **Sentences** — Meaning, 4 types & sentence formation
11. **Subject & Predicate** — Meaning and identification
12. **Punctuation** — Capital letters, full stop, comma, question mark & exclamation mark

## Features

- **Adaptive 3–5 Page Interactive Lesson Flow:** Topic-sized pages (3 pages for crisp topics, 4 pages for standard topics, 5 pages for Noun) featuring uncropped 16:9 visuals, side-by-side intro & objectives, visual diagrams, examples, common mistakes, interactive mini-lab, quick check & summary + Congratulations popup
- **24 Visual Diagrams & 12 Mini-Labs:** Bespoke SVG/photo diagrams (`src/components/SubtopicVisuals.jsx`) and dedicated interactive labs (`src/labs/GrammarLabs.jsx`)
- **12 Practice Sets × 5 Questions (`60` total):** Guided CBT workspace with voice narration, voice hints, and step-by-step explanations
- **151 ElevenLabs MP3 Narrations:** Single-channel zero-overlap audio controller (`src/utils/sound.js`) that cancels immediately when skipping screens, switching sets, or muting
- **8 Scene Illustrations + Brand Logo:** Bundled locally in `public/assets/`
- **12-Question Exam:** Clean start gate, no hints during the exam, topic-by-topic mastery breakdown, explanations, retake flow, mastery badge & printable certificate

## Commands

```bash
npm install
npm run dev      # local development
npm run test     # Vitest unit & asset integrity tests
npm run build    # production build into dist/
npm run preview  # serve production build locally
```
