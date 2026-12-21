# Reference Design Audit & Implementation Plan
## Intellia360 – Primary 2 English: Listening Skills

**Primary Design References:**
- Teammate Repository: `https://github.com/Intellia-SG/AEIS-Reading-Comprehension`
- Teammate Deployed App: `https://aeis-reading-comprehension.vercel.app/`

---

## 1. Inspection Scope & Limitation Note

- **Live Browser Tool Limitation:** Direct live rendering of `https://aeis-reading-comprehension.vercel.app/` in Chrome DevTools failed in this environment because local Chrome remote debugging was unavailable (`DevToolsActivePort` missing).
- **Direct Reference Source Inspection:** Every visual token, layout component, owl mascot vector SVG, 3-tab lesson flow, story simulation player, and ElevenLabs audio generation script was inspected directly from `Intellia-SG/AEIS-Reading-Comprehension` (`src/styles/tokens.css`, `src/components/HeaderNav.jsx`, `src/components/ReadingMascot.jsx`, `src/components/StorySimulationPlayer.jsx`, `src/components/StoryIllustration.jsx`, `src/pages/StageA_Welcome.jsx`, `src/pages/StageD_GuidedLessons.jsx`, `scripts/generate_audio.js`, and `api/elevenlabs.js`).

---

## 2. Recreated Reference Patterns

1. **Visual Identity & Tokens (`tokens.css`):**
   - Mist Lavender canvas (`#F6F4FC`), Surface White cards (`#FFFFFF`), Warm Cream paper panels (`#FFF9EE`), Royal Violet (`#6A3CF0`), Deep Purple (`#2A0F63`), Teal (`#0F766E`), Accent Yellow (`#FFC83D`), Ink (`#1B1238`), Success (`#1B7F3B`), Retry (`#B45309`).
   - Locally bundled `@fontsource/andika` (body) and `@fontsource/nunito` (headings).
2. **Header & Navigation (`Navigation.jsx`):**
   - Sticky frosted white top bar with the `360` brand badge (`Intellia360 · P2 English / LISTENING SKILLS`), `Back`, `Home`, `Goals`, `All Lessons`, `Badges`, and `Sound On/Off`.
3. **Pip the Owl Mascot (`OwlMascot.jsx`):**
   - Recreated directly from `ReadingMascot.jsx`: Royal Violet `#6A3CF0` body, `#5228D6` ear tufts, `#4C1D95` wings, `#ECE6FF` belly, white round glasses with `#1B1238` rims, `#FFC83D` beak, scarf, and chest sound-wave badge.
   - Enhanced with continuous smooth floating & sway keyframes, natural blinking, speaking beak pulse, 8 expressions (`happy`, `excited`, `thinking`, `listening`, `explaining`, `surprised`, `encouraging`, `celebrating`), and `prefers-reduced-motion` support.
4. **3-Phase Lesson Flow (`LessonPlayer.jsx` + `StoryPlayer.jsx`):**
   - Matches `StageD_GuidedLessons.jsx`'s 3-tab stepper (`1. Introduction`, `2. Story`, `3. Practice`) and `StorySimulationPlayer.jsx`'s split scene-theater + interactive comprehension mission, adapted for audio-first listening!
5. **3D-Style Illustrations (`public/images/`):**
   - Generated cohesive 3D animated-movie-style illustrations for the Welcome screen (Pip the Owl + children listening) and all 8 Lessons.
