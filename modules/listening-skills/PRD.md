# Product Requirements Document (PRD)
## Intellia360 – Primary 2 English: Listening Skills

### 1. Overview
- **Product:** Intellia360 – Primary 2 English: Listening Skills (`p2-english-listening-skills`)
- **Target Learners:** Primary 2 students (ages 7–8)
- **Format:** Single combined React + Vite interactive learning module housing 8 progressive listening lessons (`L-01` to `L-08`).
- **Design Reference:** Closely matches the Intellia360 AEIS Reading Comprehension UI/UX (`https://aeis-reading-comprehension.vercel.app/`).

### 2. Learning Goals & Lesson Scope
1. **L-01:** Understanding Everyday Conversations
2. **L-02:** Listening for Specific Information
3. **L-03:** Identifying Names, Places and Numbers
4. **L-04:** Following Instructions
5. **L-05:** Understanding Announcements
6. **L-06:** Matching Spoken Information with Pictures
7. **L-07:** Identifying Speakers' Opinions and Preferences
8. **L-08:** Completing Notes Based on Audio

### 3. Core Functional Requirements
- **Welcome & Main Dashboard:** Single welcome screen leading to an 8-card lesson dashboard showing lesson status (`Not Started`, `In Progress`, `Completed`), best score, illustrations, and badge progress.
- **10-Stage Lesson Journey:** Every lesson provides Welcome, Learning Goals, Let's Discover, Learn Together, Interactive Exploration, Guided Practice (10+ items with hints), Listening Challenge (lesson-specific game), Assessment (10 scored items without hints), Results, and Completion (unique badge).
- **Audio-First Pedagogy:** Play/Replay/Stop controls, loading & progress indicators, no autoplay of exercises, no simultaneous audio, transcript hidden until after answering, multi-speaker voice differentiation, and graceful fallback when ElevenLabs credentials are not yet configured.
- **Byte Mascot:** Consistent companion across screens with 5 expressions (`listening`, `thinking`, `explaining`, `encouraging`, `celebrating`) and non-overlapping placement.
- **Privacy & Storage:** Zero PII collection; progress saved locally via `localStorage` with `try/catch` fallback and confirmation before reset.
