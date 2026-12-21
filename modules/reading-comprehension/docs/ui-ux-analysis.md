# UI/UX Reference Analysis
## Comparing `intellia360-aeis` (Maths Reference), P2 English Handbook & Platform Design System

---

## 1. Sources Inspected Directly
1. **AEIS Reference Repository & Live Site:** `https://github.com/maibishsheikh/intellia360-aeis` (cloned locally for source audit) and `https://intellia360-aeis.vercel.app/` (`HTTP 200` live check).
2. **P2 English Standalone Module Development Handbook (38 pages):** Uploaded PDF guidelines (Sections 3, 6, 8, 9, 10, 14).
3. **Prior Intellia360 Modules (`Intellia360` / `intellia360-g8-patterns`):** Audio pipeline (`ElevenLabs` Alice `Xb7hH8MSUJpSbSDYk0k2`) and custom inline SVG mascot/illustration patterns.

---

## 2. Actual Design System Extracted from `intellia360-aeis` (Maths Reference)

From inspecting `src/app/globals.css`, `src/app/learn/layout.tsx`, `src/app/learn/page.tsx`, `src/app/learn/[topicId]/page.tsx`, `src/app/learn/[topicId]/quiz/page.tsx`, and `src/components/learn/*`:

| UI Layer | AEIS Mathematics Implementation (`intellia360-aeis`) | How We Adapt It for P2 Reading Comprehension |
|---|---|---|
| **Overall Canvas** | Calm bright **mist-lavender** page background (`#F6F4FC` `--color-mist`) with crisp white cards (`#FFFFFF`, hairline `#E7E3F3`) and dark ink (`#1B1238`) text + muted copy (`#5D5878`). | Preserve exact bright light Intellia360 AEIS surface (`#F6F4FC` + `#FFFFFF` cards, or optional `#FFF9EE` soft cream accent in reading paper cards) so it clearly belongs to the exact same AEIS Intellia360 product family! |
| **Brand Accent Palette** | Deep purple (`#2A0F63`), Royal Violet (`#6A3CF0`), Cobalt Blue (`#3647D4`), Teal (`#0F766E`), Gold/Amber (`#E9A23B`/`#FFC83D`), plus distinct per-module colour bands (`violet`, `blue`, `amber`, `teal`, `pink`). | Use Royal Violet (`#6A3CF0`) & Deep Purple (`#2A0F63`) for primary shell & progress; Emerald Success (`#1B7F3B`), Amber Retry (`#B45309`), Teal Secondary (`#0F766E`), and distinct pastel category ribbons for the 11 Reading areas. |
| **Header & Navigation** | Sticky frosted white top bar (`h-16 bg-white/85 backdrop-blur-xl border-b border-line`) showing Intellia360 Logo on the left + `"All Modules / Home"` & `"Back"` pill controls on the right. | Keep identical sticky frosted header + add plain-word **10-Stage Progress Bar** (`Stage 4 of 10 · Guided Lessons` + clickable completed icons) and **Sound On/Off** pill cleanly aligned on every stage after Welcome. |
| **Hero / Module Cards** | Coloured top banner band (`rounded-[1.75rem]` card, tinted icon badge in `bg-white/20`, soft gradient wash, clean white lower body with tag chips, best score bar, and rounded CTA button). | Reuse the exact `learn-card` & tinted header-band card anatomy across Home/Objectives, Guided Lessons, Subtopic Packs, and Results! |
| **Read-Aloud Control** | `ReadAloud.tsx`: Explicit tap-triggered pill button (`Volume2` / `Square`, never autoplay, cancels cleanly on screen/question change, shows `"Read aloud"` / `"Stop"`). | Keep exact UX (`on-tap only`, never autoplay, stops on navigation) powered by pre-generated **ElevenLabs Alice MP3s** (`public/assets/audio/`) with Web Speech fallback so voice sounds warm and natural for 7–8-year-olds! |
| **Practice / Quiz UX** | Split card with **ProgressBar** on top, large touch-friendly `min-h-12 rounded-2xl` buttons (`learn-btn`), optional **Hint** revealed gently when wrong, explanation panel that never covers the question, and encouraging Result bands (`🌟 80%+`, `👍 60%+`, `💪 <60%`, never locking out the learner). | Enhance with **Side-by-Side Passage Reader** (`passage stays visible on the left while answering on the right`), **value/ID-shuffled options**, and non-MCQ interactive tasks (clue-tapping, timeline ordering, notice inspection, description matching). |
| **Honest Scope Footer** | Subtle footer reminding families this is browser-saved practice and not an official AEIS exam paper. | Include the same calm footer in soft `#5D5878` text + browser-only `localStorage` safeguard (`try/catch`). |

---

## 3. Specific Reading-Friendly Adaptations Beyond Maths

1. **Always-Visible Passage Frame (`PassageReader`):** Unlike short Maths equations, Reading Comprehension requires looking back at clues. Desktop displays Passage (`left`) + Activity/Question (`right`); phone docks the Passage cleanly at the top with a 1-tap toggle/scroll inside a bounded paper card (`#FFF9EE` warm reading tint) so there is zero horizontal scroll and zero blind guessing.
2. **Evidence Spotlight Animation:** When a student solves a lesson or taps **"Show Clue"** after answering, the matching proof sentence inside the passage illuminates smoothly in soft gold (`#FFC83D` background highlight) with a reading badge (`200–350ms` transition, disabled under `prefers-reduced-motion`).
3. **Purposeful Mascot Character (*Pip the Reading Owl / Book Buddy*):** Custom lightweight original flat-vector SVG mascot (`Pip` in Intellia360 Royal Violet & Gold scarf — original design, zero external film/cartoon IP) that demonstrates *How Good Readers Spot Clues* and gives warm encouragement without distracting text bounce.

---

## 4. Key Architecture Differences Identified (To Confirm at Phase 3)

| Aspect | AEIS Reference (`intellia360-aeis`) | Handbook Default (`Section 10`) | Recommended Choice for Module |
|---|---|---|---|
| **Framework** | Next.js 15 + React 19 | React + Vite + JavaScript (`base: './'`) | **React 18 + Vite + JS (`base: './'`)** per Handbook Section 10 & portable standalone folder spec |
| **Theme** | Calm Light (`#F6F4FC` + `#FFFFFF` + `#6A3CF0`) | Calm Light (`#FFF9EE` + `#1F5FBF` + `#FFFFFF`) | **AEIS Light (`#F6F4FC` mist + `#FFF9EE` reading paper + `#FFFFFF` cards + `#6A3CF0` Royal Violet + `#1B7F3B`/`#B45309` WCAG semantics)** |
| **Stages** | Landing -> Module Intro -> 1 Sim -> Quiz -> Results | Mandatory **10 Stages (A to J)** | **10 Mandatory Stages (A to J)** cleanly styled with AEIS Light UI |
