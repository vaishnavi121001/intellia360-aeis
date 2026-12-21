/**
 * Primary 2 English modules.
 *
 * The English programme is delivered as a set of self-contained React + Vite
 * apps. Their source lives under `modules/{slug}/` and they are built to
 * `public/modules/{slug}/` by `npm run build:modules`. The Next.js app links
 * out to them — it does not host their UI.
 *
 * Numbering follows the AEIS P2 English programme set by the content team:
 *   1. Reading Comprehension
 *   2. Grammar
 *   3. Writing Skills            — standalone app coming later
 *   4. Listening Skills
 *   5. Speaking Skills           — standalone app coming later
 *
 * Modules 3 and 5 are not listed here yet and will be added when their
 * standalone apps are delivered.
 */

import type { Topic, Question } from "./learn";

export const englishTopics: Topic[] = [
  {
    id: "reading-comprehension",
    subject: "english",
    title: "Reading Comprehension",
    description: "11 subtopics with illustrated stories, WH questions, sequencing and inference — a 10-stage learning journey.",
    icon: "book-open",
    color: "#6a3cf0",
    tone: "violet",
    objectives: [
      "Read short illustrated stories and informational texts",
      "Find main ideas and supporting details",
      "Understand characters, events and settings",
      "Answer WH questions (Who, What, Where, When, Why)",
      "Order events using time words",
      "Work out word meanings from context",
      "Make simple inferences",
    ],
    introduction:
      "A 10-stage learning journey across 11 reading subtopics, with narrated stories, interactive activities and practice tasks. Opens in a dedicated reading app.",
    simulationType: "standalone-app",
    externalUrl: "/modules/reading-comprehension/index.html",
  },
  {
    id: "grammar",
    subject: "english",
    title: "Grammar",
    description: "Grammar Explorer: 12 interactive lessons with 60 practice questions, narration and a final exam.",
    icon: "pencil-ruler",
    color: "#0f766e",
    tone: "teal",
    objectives: [
      "Identify nouns, verbs and adjectives",
      "Choose the right article: a, an, the",
      "Use the right tense: past, present, future",
      "Use capital letters and punctuation correctly",
      "Understand subject-verb agreement",
      "Form questions and statements",
    ],
    introduction:
      "Grammar Explorer takes you through 12 bite-sized lessons with 60 practice questions, audio narration and an end-of-module exam. Opens in a dedicated grammar app.",
    simulationType: "standalone-app",
    externalUrl: "/modules/grammar/index.html",
  },
  {
    id: "listening-skills",
    subject: "english",
    title: "Listening Skills",
    description: "8 interactive lessons with a 10-stage learning journey and ElevenLabs voice narration.",
    icon: "ear",
    color: "#3647d4",
    tone: "blue",
    objectives: [
      "Understand short, everyday conversations",
      "Listen for names, places and numbers",
      "Follow spoken instructions",
      "Match what you hear with pictures",
      "Understand opinions and preferences",
      "Complete short notes from audio",
    ],
    introduction:
      "Eight interactive listening lessons with high-quality narration. Each lesson follows a 10-stage learning journey from warm-up to practice and review. Opens in a dedicated listening app.",
    simulationType: "standalone-app",
    externalUrl: "/modules/listening-skills/index.html",
  },
];

/**
 * Quiz questions for English modules are owned by the standalone apps.
 * We keep an empty list here so the aggregate `questions` export in
 * learn.ts still type-checks and filters by topicId cleanly.
 */
export const englishQuestions: Question[] = [];
