# AEIS Primary 2 — English — Module 1: Reading Comprehension

**Topic Coverage:** `R-01` through `R-11` (All 11 Reading Comprehension teachable areas)  
**Intern / Developer:** Tanvi  
**Target Learners:** Primary 2 students (ages 7–8 years, British English)

---

## About
An interactive, calm, light-themed standalone learning module aligned with the **Intellia360 AEIS Primary 2** visual design system (`#F6F4FC` mist surface, `#FFFFFF` cards, `#6A3CF0` Royal Violet & `#2A0F63` Deep Purple accents, `#FFF9EE` paper cards). Learners read original Singapore Primary 2 passages kept pinned on screen alongside every question while exploring stories, facts, WH clues, event sequences, vocabulary in context, inferences, notices, matching descriptions, emails, and short articles.

---

## Module Map (Stages A to J)
| Stage | Screen | Activity |
|---|---|---|
| **A** | **Welcome** | Friendly hero, *Pip the Reading Owl*, 2 intro sentences, on-tap sound control |
| **B** | **Learning Objectives** | 4 *"I can..."* milestone goals & 11 reading skills overview |
| **C** | **Concept Introduction** | Visual *Reading Detective* worked examples (Story, Notice, Message) |
| **D** | **Guided Lessons** | 11 interactive subtopic lesson cards with clue highlighter & quick self-check |
| **E** | **Interactive Learning Zone** | Unscored labs: *Clue Tap*, *Story Timeline Sorter*, *Club Match*, *Notice Inspector* |
| **F** | **Guided Practice** | **110 items** (`10 × 11` skills; Easy/Medium/Stretch) with hints, feedback & retry |
| **G** | **Challenge / Game Zone** | *Game 1: Clue Detective Mystery* & *Game 2: Mailroom & Notice Sorter* (no timer) |
| **H** | **Assessment** | 10 scored independent items covering module objectives (no hints shown) |
| **I** | **Results & Feedback** | Score summary, strengths, item-by-item clue explanations, Review & Try Again |
| **J** | **Completion** | Celebratory Owl badge, 3-line summary, non-PII printable certificate, Play Again |

---

## Setup & Commands (Node.js LTS v20+ / v26+)
```bash
npm install
npm run dev            # Start local dev server (http://localhost:3004)
npm run build          # Build standalone bundle into dist/ (base: './')
npm run preview        # Preview production bundle locally
npm test               # Run scoring, shuffle & answer-checking unit tests
npm run check-content  # Verify 110 practice items, 10 assessment items & British spelling
npm run generate-audio # Pre-generate Alice MP3 clips into public/assets/audio/
```

---

## Dependencies & Why Needed
- `react` & `react-dom` — Interactive component UI and stage state machine.
- `@fontsource/andika`, `@fontsource/nunito`, `@fontsource/plus-jakarta-sans` — Bundled offline literacy fonts matching AEIS Maths & Handbook typography standards.
- `lucide-react` — Crisp accessible icons (audio, navigation arrows, checkmarks, hints).
- `canvas-confetti` — Optional gentle completion burst in Stage J (respects `prefers-reduced-motion`).

---

## Testing & Viewports
Verified via automated checks (`npm test`, `npm run check-content`, `npm run build`) and responsive layout rules for `360px` (phone), `768px` (tablet), and `1366px` (laptop/desktop) with zero horizontal overflow.

## Known Issues
None known. Audio plays strictly on tap (never autoplays) and gracefully falls back to browser speech synthesis when offline.

## Credits & AI Use
Original passages, comprehension questions, illustrations, and narration script data were drafted for educational Primary 2 practice and verified in [docs/content-check.md](file:///C:/Users/tanvi/OneDrive/Desktop/intellia360-aeis-English/docs/content-check.md) and [CREDITS.md](file:///C:/Users/tanvi/OneDrive/Desktop/intellia360-aeis-English/CREDITS.md). Voice audio uses ElevenLabs (`Alice`) generated securely via `.env` server tooling.
