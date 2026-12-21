# Technical Requirements Document (TRD)
## Intellia360 AEIS Primary 2 — English — Module 1: Reading Comprehension

---

## 1. Recommended Technology Stack & Justification

| Layer | Technology | Alignment & Rationale |
|---|---|---|
| **Runtime & Build** | **React 18 + Vite 5 (`base: './'`)** | Mandated default stack in Handbook Section 10; supports sub-folder hosting, fast static builds, and matches Tanvi's existing Intellia360 setup. |
| **Styling & Tokens** | **Tailwind CSS + CSS Custom Properties (`src/styles/tokens.css`)** | Mirrors AEIS Maths (`intellia360-aeis`) light-surface token architecture (`--color-ink`, `--color-royal`, `--color-mist`, `--shadow-card`) combined with Handbook WCAG tokens (`#1F5FBF`, `#0F766E`, `#FFF9EE`, `#FFC83D`). |
| **Fonts** | **Bundled `@fontsource/andika` + `@fontsource/plus-jakarta-sans` + `@fontsource/nunito`** | Satisfies Handbook Section 8 typography without relying on external CDN availability during offline testing. |
| **Animation** | **CSS transitions (`200–400ms`) + subtle purposeful keyframes (with `@media (prefers-reduced-motion: reduce)`)** | Respects calm light UI standards; zero flashing or continuous text-distracting animations. |
| **Icons & Celebration** | **`lucide-react` + lightweight `canvas-confetti` (optional Stage J)** | Matches Intellia360 icon vocabulary cleanly. |
| **Audio / Narration** | **Pre-generated ElevenLabs Alice MP3s (`public/assets/audio/`) + server-side `/api/elevenlabs` + Web Speech fallback** | Zero autoplay; instant local playback with graceful fallback when offline or unconfigured. |
| **Testing** | **Vitest (or Node ESM test suite) + answer-key integrity & parity script** | Tests scoring helpers, zero/perfect/retry flows, shuffle-by-ID validation, and answer-key completeness. |

---

## 2. Application Architecture & Independence

- Completely self-contained inside `C:\Users\tanvi\OneDrive\Desktop\intellia360-aeis-English`.
- Zero runtime dependencies on other intern repositories or external Intellia360 folders.
- Clean separation of concerns:
  - **`src/data/`**: All reading passages, guided lesson cards, interactive Zone labs, 11-subtopic practice banks, 2 challenge games, and 10-item assessment live purely as typed/structured JS data objects — editing or adding passages/questions never requires touching React UI components.
  - **`src/utils/`**: Pure stateless domain logic (`scoring.js`, `shuffle.js`, `storage.js`, `answerCheck.js`, `audio.js`, `spokenText.js`, `audioMap.js`).
  - **`src/components/`**: Shared reusable UI (`HeaderNav`, `StageProgressBar`, `PassageReader`, `ReadAloudButton`, `FeedbackBanner`, `ReadingMascot`, `StoryIllustration`).
  - **`src/activities/`**: Reusable interactive engines (`ClueHighlightActivity`, `SequenceSorterActivity`, `DescriptionMatcherActivity`, `CategorySortActivity`, `InboxNoticeInspector`, `DetectiveGame`, `MailroomSorterGame`).
  - **`src/pages/`**: One dedicated stage view per stage **A through J** (`WelcomePage`, `ObjectivesPage`, `ConceptIntroPage`, `GuidedLessonsPage`, `ExploreZonePage`, `PracticePage`, `GamesPage`, `AssessmentPage`, `ResultsPage`, `CompletionPage`).

---

## 3. Proposed Project Folder Structure

```text
intellia360-aeis-English/
├── api/
│   └── elevenlabs.js                 # Server-side ElevenLabs TTS proxy (Vercel)
├── docs/
│   ├── ui-ux-analysis.md             # Inspection of AEIS Maths & Handbook tokens
│   ├── subtopic-mapping.md           # Complete 11-area syllabus mapping matrix
│   ├── content-check.md              # Answer-key, British English & P2 readability log
│   └── screenshots/                  # Verified viewport captures (360, 768, 1366)
├── public/
│   ├── assets/
│   │   ├── illustrations/            # Custom SVG/flat illustrations per passage theme
│   │   └── audio/                    # Pre-generated Alice MP3 files (on-tap only)
├── scripts/
│   ├── generate_audio.js             # Pre-generates MP3s using .env ELEVENLABS_API_KEY
│   ├── check_content.js              # Automated validator for IDs, answer keys, British spelling
│   └── run_tests.js                  # Unit tests (scoring, shuffle, answer matching)
├── src/
│   ├── activities/                   # Interactive learning widgets & 2 Games
│   ├── components/                   # Header, StageBar, PassageReader, ReadAloudButton, Mascot
│   ├── data/
│   │   ├── subtopics.js              # 11 syllabus areas & objectives metadata
│   │   ├── lessons.js                # Stage C examples + Stage D guided lesson cards
│   │   ├── exploreActivities.js      # Stage E unscored interactive labs
│   │   ├── practiceBank.js           # Stage F guided practice items (all 11 subtopics)
│   │   ├── gamesData.js              # Stage G 2 comprehension games datasets
│   │   └── assessment.js             # Stage H 10 scored items (no hints, ID-checked)
│   ├── pages/                        # 10 stage components (StageA_Welcome .. StageJ_Completion)
│   ├── styles/
│   │   └── tokens.css                # Design tokens, typography, responsive & reduced-motion CSS
│   ├── utils/                        # scoring, shuffle, storage, audio, narration helpers
│   ├── App.jsx
│   └── main.jsx
├── .env                              # ELEVENLABS_API_KEY (gitignored, NEVER VITE_)
├── .gitignore
├── CREDITS.md
├── index.html
├── package.json
├── PRD.md
├── TRD.md
├── README.md
└── vite.config.js                    # base: './' + dev /api/elevenlabs middleware
```

---

## 4. Navigation, State & Persistence Design

- **State & Hash Router (`useReducer` + `window.location.hash` sync):**
  - Clean stage state machine `currentStage: 'welcome' | 'objectives' | 'concept' | 'lessons' | 'explore' | 'practice' | 'games' | 'assessment' | 'results' | 'completion'`.
  - Every screen after **A (Welcome)** shows consistent **Back**, **Home**, and a plain-language **Stage Progress Bar** (`Step 4 of 10 · Guided Lessons` — no cryptic letters).
  - Navigating backward preserves completed state safely (`going back never erases completed work without asking`).
  - Browser refresh (`F5`) restores saved stage & progress seamlessly from `localStorage` wrapped in `try/catch` (`intellia_aeis_p2_reading_v1`). Runs cleanly in memory if `localStorage` is disabled.

---

## 5. Data Models (`src/data/`)

### Lesson Card Schema (`lessons.js`)
```js
{
  id: 'les-r01-stories',
  subtopicId: 'short-stories',
  title: 'Reading Short Stories',
  explanation: 'Every story has a beginning, middle, and ending.',
  highlightWords: ['First', 'Next', 'Finally'],
  passage: {
    id: 'p-story-park',
    title: 'A Rainy Walk at Bishan Park',
    type: 'story', // 'story' | 'info' | 'notice' | 'email' | 'article' | 'description'
    text: ['...'],
    illustrationId: 'park-umbrella',
    alt: 'A girl sharing a bright yellow umbrella with her little brother on a park path',
  },
  workedExample: {
    question: 'What happened at the beginning of the story?',
    answer: 'Dark clouds covered the sky.',
    clueSentenceIdx: 0,
  },
  quickCheck: { /* single unscored self-check question */ }
}
```

### Question Schema (`practiceBank.js` & `assessment.js`)
```js
{
  id: 'rc-wh-04',
  subtopicId: 'wh-questions',
  objectiveNum: 5,
  level: 'medium', // 'easy' | 'medium' | 'challenging'
  type: 'multiple-choice', // 'multiple-choice' | 'clue-tap' | 'order' | 'match' | 'true-false-proof'
  passageId: 'p-canteen-notice',
  question: 'Where will the Primary 2 Book Swap take place?',
  options: [
    { id: 'opt-a', text: 'School Hall' },
    { id: 'opt-b', text: 'School Library' },
    { id: 'opt-c', text: 'Music Room' }
  ],
  correctOptionId: 'opt-b', // ALWAYS validated by ID/value, never index!
  clueQuote: 'Come to the School Library on Friday!',
  hint: 'Look for a place word after the words "Come to".',
  explanation: 'The notice clearly states to come to the School Library on Friday.'
}
```

---

## 6. Activity, Assessment & Scoring Logic

1. **Passage-Pinned Layout:** `PassageReader` renders cleanly alongside interactive prompts (`grid-template-columns: minmax(300px, 1fr) minmax(320px, 1.05fr)` desktop; stacked top-sticky card mobile) so students never flip back and forth while answering.
2. **Shuffle by Value / ID (`src/utils/shuffle.js`):** Multiple-choice options are shuffled deterministically per session/attempt; answer validation strictly compares `selectedOption.id === question.correctOptionId` (or trimmed case-insensitive value for typed short inputs).
3. **Interactive Learning Zone Engines (Stage E, Unscored):**
   - `ClueHighlightActivity`: Student taps sentences/words directly inside the passage to highlight evidence for WH / Inference / Context Clue prompts.
   - `SequenceSorterActivity`: Reorders 4 story event cards via either drag-and-drop OR tap-to-swap / Up-Down keyboard buttons.
   - `DescriptionMatcherActivity`: Tap-to-pair learner profiles to matching library books or school clubs (mobile + keyboard friendly).
   - `InboxNoticeInspector`: Realistic P2 classroom email/chat & notice board with interactive hotspot questions.
4. **Practice Logic (Stage F):** Unlimited retries with progressive hint reveal on mistake (`wrongOnce` -> reveals hint & supportive amber banner, `second attempt` or `Try Again` allowed, tracks per-subtopic completion).
5. **Assessment Logic (Stage H):** Exactly **10 items** covering all learning objectives (`>= 1` item per core comprehension skill cluster), **hints disabled**, one score recorded per item (no double-counting), full explanation breakdown in **Stage I (Results)** with instant `"Review Guided Lessons"` and `"Retry Assessment"` pathways.

---

## 7. Audio Architecture (On-Tap Only, Zero Autoplay)

- **Strict Compliance:** Zero `useEffect` auto-narration on page/stage entry. Audio plays **strictly on explicit user click** (`ReadAloudButton`: `"Listen"` / `"Stop"` / `"Play Again"`).
- **Security:** `ELEVENLABS_API_KEY` stored only in `.env` (gitignored). Accessed server-side by `vite.config.js` dev middleware and `api/elevenlabs.js`. Static pre-generated `.mp3` clips in `public/assets/audio/` enable full playback on Vite builds with zero client API key exposure.
- **Lifecycle:** `stopAudio()` executes automatically whenever the learner changes stage, navigates Back/Home, or advances questions.

---

## 8. Responsive Design, Accessibility & Testing

- **Responsive Breakpoints:** Verified without horizontal overflow at **`360px` (phone)**, **`768px` (tablet)**, and **`1366px` (laptop/desktop)**.
- **Accessibility:** Semantic `<header>`, `<main>`, `<nav>`, visible `:focus-visible` outlines (`2px solid #6A3CF0`), contrast ratio >= `4.5:1`, icon + text pairing on every state badge (never colour alone), `prefers-reduced-motion` support, descriptive alt text that never leaks answers.
- **Automated Tests (`scripts/run_tests.js` & `scripts/check_content.js`):**
  - Scoring edge cases: `10/10` (100%), `0/10` (0%), `6/10` mixed, retry reset state.
  - Answer check invariance under option shuffling (`correctOptionId`).
  - Content audit: verifies all 11 subtopics exist, every question has non-empty hint/explanation (Practice) and valid `correctOptionId`, and scans for forbidden American spellings (`color`, `favorite`) or secret leaks.
  - Fresh-build check: `npm install && npm run build && npm run preview` verified cleanly.
