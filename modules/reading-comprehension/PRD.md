# Product Requirements Document (PRD)
## Intellia360 AEIS Primary 2 — English — Module 1: Reading Comprehension

---

## 1. Project Overview & Purpose

**Module Name:** AEIS Primary 2 — English — Module 1: Reading Comprehension  
**Platform:** Intellia360 (`intellia360-aeis-English`)  
**Target Age Group:** Primary 2 learners (ages 7–8 years) preparing foundational Primary 2 reading comprehension skills in a Singapore context  
**Primary Syllabus Authority:** Uploaded `P-2-English.docx` (Module 1: Reading Comprehension) & `P2 English Standalone Module Development` handbook standards  
**UI/UX Benchmark:** Intellia360 AEIS Primary 2 Mathematics web application (`https://intellia360-aeis.vercel.app/` / `https://github.com/maibishsheikh/intellia360-aeis`)

This standalone educational web module teaches young learners how to read with understanding rather than merely memorising text. Through short, original Singapore-flavoured passages (stories, animal facts, school notices, friendly messages, and activity adverts), visual clue highlighting, interactive comprehension games, on-tap Alice read-aloud narration, and encouraging feedback, a 7- to 8-year-old student progresses from welcoming exploration through a 10-question independent assessment and badge celebration.

---

## 2. Target Audience & Learner Profile

- **Age & Grade:** Primary 2 students (approx. 7–8 years old), early/developing readers building English comprehension fluency.
- **Language Standard:** Consistent **British English** (`colour`, `favourite`, `practise` as verb, `programme`, `centre`, `cancelled`) matching Singapore Primary 2 classrooms.
- **Cognitive & Motor Constraints (per Handbook Section 3):**
  - Reads slowly and skips dense walls of text -> keep UI instructions **12 words or fewer**, split reading passages cleanly into **40–120 word short chunks**, and keep the passage **always visible alongside every question**.
  - Needs concrete scaffolds -> worked example before independent attempt ("Show, then ask").
  - Developing fine motor control -> large touch-friendly controls (`>= 48x48px`, primary CTAs `56px` tall, `>= 16px` spacing), full tap-to-place alternatives for all drag/order/match interactions, full keyboard tab/Enter support.
  - Sensitive to failure -> warm encouraging guidance, instant hints during Practice, never harsh buzzers or red-X shaming.
  - Child safety -> zero ads, zero external links, zero sign-in/accounts, zero personal student data collection.

---

## 3. Learning Goals & Measurable Objectives

By completing Module 1, learners will achieve all 11 Reading Comprehension objectives mapped from the 10 company syllabus points:

| # | Subtopic Area | Measurable "I can..." Learning Objective |
|---|---|---|
| **1** | Reading Short Stories | I can read a short story and identify its beginning, middle, ending, and key story events. |
| **2** | Reading Informational Passages | I can read a short fact passage, name its topic, and tell facts apart from story events. |
| **3** | Main Ideas & Supporting Details | I can find what a paragraph is mostly about (main idea) and pick details that support it. |
| **4** | Characters, Events & Settings | I can spot who the characters are, what they do/feel, and where/when a story takes place. |
| **5** | Answering WH Questions | I can use Who, What, When, Where, Why, and How clues inside the passage to answer questions. |
| **6** | Sequence of Events | I can arrange story events in order using words like *first*, *next*, *then*, and *finally*. |
| **7** | Vocabulary in Context | I can work out the meaning of an unfamiliar word using surrounding sentence and picture clues. |
| **8** | Making Simple Inferences | I can combine passage clues with what I already know to infer feelings and outcomes. |
| **9** | Instructions & Notices | I can read simple steps and school notices to find dates, times, places, and required actions. |
| **10** | Matching Descriptions with Information | I can match short descriptions to the right person, book, place, or school club using keywords. |
| **11** | Emails, Messages & Short Articles | I can spot the sender, receiver, purpose, date/time, and main point in emails, chats, and short articles. |

---

## 4. Complete Syllabus-to-Subtopic Mapping

Per `P-2-English.docx`, syllabus point #1 (*"Reading short stories and informational passages"*) combines two distinct reading genres (also split as `R-01` and `R-02` in the company handbook). This module preserves all **11 distinct teachable areas** cleanly while strictly excluding Grammar (`G-01..G-14`), standalone Vocabulary word lists (`V-01..V-10`), and Writing (`W-01..W-12`) modules.

Detailed stage-by-stage mapping is documented in [docs/subtopic-mapping.md](file:///C:/Users/tanvi/OneDrive/Desktop/intellia360-aeis-English/docs/subtopic-mapping.md).

---

## 5. Ten-Stage Student Learning Journey (Stages A to J)

Aligning with the Handbook (`Section 6`) and Intellia360 AEIS Maths design flow:

| Stage | Name | Experience & Core Elements |
|---|---|---|
| **A** | **Welcome** | Friendly title (`Reading Explorer — P2 Comprehension`), custom Reading Buddy illustration, 2 encouraging intro sentences, on-tap Sound/Read-Aloud toggle, and prominent **Start Learning** CTA. |
| **B** | **Learning Objectives** | 4 cheerful "I can..." milestone pills covering stories & facts, main ideas & WH clues, ordering & inferring, and real-world notices & messages, plus Subtopic Explorer overview (`11 Areas`). |
| **C** | **Concept Introduction** | Real-life Reading Detective scenario ("How do good readers find answers like detectives?") with 3 concrete visual examples (Story Book, School Notice, Chat Message) + worked example. |
| **D** | **Guided Lessons** | Interactive subtopic lesson decks grouped cleanly across all **11 teachable areas** (story snippet, bright custom SVG scene illustration, highlighted clue words, 1 worked example, and 1 ungraded quick check per card). |
| **E** | **Interactive Learning Zone** | Hands-on **unscored** exploration labs covering distinct reading verbs: (1) *Tap-the-Clue Passage Highlighter* (WH & Inference clues), (2) *Story Timeline Sorter* (First / Next / Then / Finally), (3) *Notice Board Inspector* & *Description-to-Card Matcher*, and (4) *Mock Inbox Message Inspector*. |
| **F** | **Guided Practice** | Structured practice bank spanning all 11 areas (**110 questions total = 10 per subtopic**, or configurable 55/110 — *see Open Questions #2*) graded Easy (~40%) / Medium (~40%) / Stretch (~20%), with passage pinned beside the question, optional **Hint**, instant explanatory feedback, and **Try Again** on mistakes. |
| **G** | **Challenge / Game Zone** | Two engaging skill-connected Reading Games (no countdown timer stress!): **Game 1: Clue Detective Mystery** (read short clues, spotlight evidence in the passage to solve everyday Singapore mysteries) & **Game 2: Mailroom & Notice Sorter** (match messages, club descriptions, and notice steps to the right recipient/order). |
| **H** | **Assessment** | **10 scored questions** sampling all learning objectives cleanly (Easy/Medium/Stretch balance, shuffled options compared by ID/value, **NO hints during test**, passage stays visible, Back/Refresh safe). |
| **I** | **Results & Feedback** | Score breakdown (`X / 10`, percentage, first-try vs retry note), clear review of every right and mistaken item with positive explanation, areas of strength & "Review Lesson" button — low scores never lock the learner out! |
| **J** | **Completion** | Warm celebration confetti & message, earned **Reading Comprehension Explorer** badge, 3-line summary of mastery across the 11 areas, optional printable non-PII summary card, and **Play Again**. |

---

## 6. Reading Passage & Content Standards

- **Length:** 45–115 words per passage, broken into 1–3 short paragraphs.
- **Settings:** Relatable Singapore Primary 2 scenes — classroom library, Void Deck garden, East Coast Park, school canteen noticeboard, Public Library visit, hawker fruit stall, Bukit Timah nature trail, class WhatsApp/email note.
- **Cultural Fairness:** Multicultural names (*Aisha*, *Wei Ming*, *Siti*, *Kavita*, *Lucas*, *Uncle Muthu*) free of stereotypes.
- **Passage Visibility:** Split two-column reading workspace on desktop (`passage pinned left`, `question/activity right`); clean collapsible/sticky passage card on narrow screens so the child never answers from memory.
- **Accuracy:** Zero duplicate lessons, zero trick questions, unambiguous single-correct-answer items, and 100% British English verified in `docs/content-check.md`.

---

## 7. Interactive, Feedback & Scoring Requirements

- **Variety of Interactions:** Clickable sentence/word clue highlighting, tap-or-drag Story Timeline ordering, tap-to-match Description Matcher, Sort into Main Idea vs Detail baskets, True/False with passage proof selector, Notice Board detail finder, Mock Inbox inspector, and Multiple-Choice with illustration support.
- **Feedback Rules:**
  - *Correct:* Green highlight + tick icon (`#1B7F3B`), brief gentle bounce, specific explanation (*"Yes! The notice says Assembly starts at 8:00 a.m."*).
  - *Wrong (Practice):* Warm amber nudge (`#B45309`, `"Good try! Look at sentence 2 for the place clue."`), shows hint, unlocks Retry.
  - *Assessment (Stage H):* Evaluates immediately per submission (no mid-test hints); full explanation shown in Stage I Results.
- **No Anti-Patterns:** No stressful countdown clocks, no finite "lives" ending the session, no red crosses alone, no flashing backgrounds.

---

## 8. UI/UX, Accessibility & Audio Requirements

- **Platform Identity (Consistent with AEIS Intellia360 Maths):**
  - Clean light cream/mist canvas (`#F6F4FC` / `#FFF9EE`), crisp white rounded cards (`#FFFFFF`, border `#E7E3F3`), Intellia360 Royal Violet (`#6A3CF0`), Deep Purple (`#2A0F63`), Ink headings (`#1B1238`), Muted copy (`#5D5878`), Semantic Teal (`#0F766E`), Emerald Success (`#1B7F3B`), Warm Amber Retry (`#B45309`), and Soft Gold (`#FFC83D`) stars/accents.
  - Sticky frosted-white top header with Intellia360 brand mark, linear stage progress bar in plain words/icons (`Stage 3 of 10 · Explore`, NOT bare letters), Home/Back navigation, and explicit Audio toggle.
- **Typography:** Large literacy-friendly sizing (`>= 18px` body on mobile, `20px` on tablet/desktop; `26–36px` headings; line-height `>= 1.5`; left-aligned passages; no all-caps paragraphs). Bundled `Andika` + `Plus Jakarta Sans` + `Nunito` locally/cleanly so offline/headless renders work reliably.
- **Audio Narration (ElevenLabs Alice + Safe On-Tap Playback):**
  - Uses organization ElevenLabs voice **Alice** (`Xb7hH8MSUJpSbSDYk0k2`, `eleven_multilingual_v2`) to pre-generate clear, gentle, child-paced MP3s under `public/assets/audio/` plus `/api/elevenlabs` server proxy (`ELEVENLABS_API_KEY` stored only in `.env`, never `VITE_`).
  - **Mandatory Rule:** Sound **NEVER autoplays**. Plays strictly when the child clicks **Listen / Read Aloud** or **Play Again**, stops automatically upon leaving any screen, never overlaps, and falls back gracefully to silent/browser speech if offline or unconfigured.

---

## 9. Scope, Out-of-Scope & Open Questions for Approval

### Out of Scope
- Standalone Grammar lessons (`G-01..G-14`), standalone Vocabulary word drills (`V-01..V-10`), free-form Composition/Writing grading (`W-01..W-12`), Listening-only audio tests (`L-01..L-08`), Speaking (`S-01..S-09`), and Mathematics modules.
- Official AEIS examination simulation claims (module must include clear non-official practice scope note like AEIS Maths reference).

### Open Questions / Conflicts Flagged for Checkpoint Review (Phase 3)
1. **Tech Stack Confirmation:** AEIS Maths reference uses **Next.js 15 + React 19 + Tailwind CSS v4**, whereas the P2 English Handbook (`Section 10`) specifies **React + Vite + JavaScript (`base: './'`)** (matching your previous Intellia360 modules). **Proposal:** Use **React + Vite + JavaScript + Tailwind CSS / CSS design tokens (`base: './'`)** paired with the **exact AEIS Intellia360 light visual design** unless you prefer Next.js.
2. **Guided Practice Count (`55` vs `110` questions):** The Master Prompt asks for *"at least 10 practice questions per relevant learning section"* (`11 subtopics × 10 = 110 questions`), whereas the Handbook baseline suggests ~10–12 items total. Should we ship **110 structured Practice items (10 per subtopic across all 11 subtopics, grouped cleanly by subtopic so kids can play any subtopic 10-pack at their own pace)** PLUS the **10-question final Assessment**, or a tighter **55-item set (5 per subtopic)**?
3. **Visual Theme Alignment:** Confirm adopting the **Bright Light Intellia360 AEIS Maths aesthetic** (`#F6F4FC` mist / `#FFF9EE` cream / `#FFFFFF` cards + `#6A3CF0` Royal Violet & `#2A0F63` Deep Purple) rather than the dark cosmic Grade 4/5 Python theme, matching both `intellia360-aeis.vercel.app` and Section 8 of the PDF Handbook.
4. **Module Packaging:** Confirm delivering **all 11 Reading Comprehension subtopics together inside this single `intellia360-aeis-English` app** (per your Master Prompt) rather than splitting into 11 separate repos (`R-01..R-11` in the Handbook).
