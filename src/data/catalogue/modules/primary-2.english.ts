/**
 * Primary 2 English modules — all five are standalone React + Vite apps
 * built to `/public/modules/{slug}/` by `npm run build:modules` and
 * launched from the catalogue via a static-app launch target.
 */

import type { ModuleRecord } from "../types";

const base = {
  levelId: "primary-2" as const,
  subjectId: "english" as const,
  availability: "available" as const,
  learningContentGrade: "Primary 2",
  curriculumStatus: "draft" as const,
  aeisAdmissionTargets: [],
};

export const primary2EnglishModules: ModuleRecord[] = [
  {
    ...base,
    id: "p2-english-reading-comprehension",
    slug: "reading-comprehension",
    title: "Reading Comprehension",
    summary: "11 teachable subtopics with illustrated stories, a 10-stage learning journey, four Explore activities and two challenge games.",
    objectives: [
      "Read short illustrated stories and informational texts",
      "Find main ideas and supporting details",
      "Understand characters, events and settings",
      "Answer WH questions (Who / What / Where / When / Why)",
      "Order events using time words",
      "Work out word meanings from context",
      "Make simple inferences",
    ],
    estimatedMinutes: 25,
    interactionTags: ["story", "evidence-hunt", "sequencing", "games", "assessment"],
    launch: { kind: "static-app", staticPath: "/modules/reading-comprehension/index.html" },
    icon: "book-open",
    color: "#6a3cf0",
  },
  {
    ...base,
    id: "p2-english-grammar",
    slug: "grammar",
    title: "Grammar",
    summary: "Grammar Explorer — 12 interactive lessons, 12 practice sets with 60 unique questions, audio narration and a final exam.",
    objectives: [
      "Identify nouns, verbs and adjectives",
      "Choose the right article: a, an, the",
      "Use the right tense: past, present, future",
      "Form questions and statements",
      "Use capital letters and punctuation correctly",
    ],
    estimatedMinutes: 20,
    interactionTags: ["interactive-lab", "practice", "exam"],
    launch: { kind: "static-app", staticPath: "/modules/grammar/index.html" },
    icon: "pencil-ruler",
    color: "#0f766e",
  },
  {
    ...base,
    id: "p2-english-writing-skills",
    slug: "writing-skills",
    title: "Writing Skills",
    summary: "Writing Explorer — 12 lessons (W-01 to W-12), 12 practice sets with 60 questions, interactive writing mini-labs, a scored exam and an unscored writing performance task.",
    objectives: [
      "Build full sentences using word tiles",
      "Describe pictures in complete sentences",
      "Write short messages, notes and emails",
      "Use capital letters, full stops and question marks correctly",
      "Join ideas with and, but, because and so",
      "Plan and write a short paragraph",
    ],
    estimatedMinutes: 25,
    interactionTags: ["writing-lab", "practice", "exam", "performance-task"],
    launch: { kind: "static-app", staticPath: "/modules/writing-skills/index.html" },
    icon: "pen-line",
    color: "#c2740f",
  },
  {
    ...base,
    id: "p2-english-listening-skills",
    slug: "listening-skills",
    title: "Listening Skills",
    summary: "Eight interactive lessons with a 10-stage learning journey, 40 practice activities across six activity types, and ElevenLabs voice narration.",
    objectives: [
      "Understand short everyday conversations",
      "Listen for names, places and numbers",
      "Follow spoken instructions",
      "Match what you hear with pictures",
      "Understand opinions and preferences",
      "Complete short notes from audio",
    ],
    estimatedMinutes: 20,
    interactionTags: ["audio", "mission", "listen-select", "note-completion"],
    launch: { kind: "static-app", staticPath: "/modules/listening-skills/index.html" },
    icon: "ear",
    color: "#3647d4",
  },
  {
    ...base,
    id: "p2-english-speaking-skills",
    slug: "speaking-skills",
    title: "Speaking Skills",
    summary: "Interactive speaking practice for Primary 2 — introduce yourself, describe pictures, share opinions and answer questions.",
    objectives: [
      "Introduce yourself and answer personal questions",
      "Describe a picture using full sentences",
      "Talk about hobbies, likes and dislikes",
      "Ask and answer simple questions",
      "Express opinions politely",
    ],
    estimatedMinutes: 20,
    interactionTags: ["speaking", "listen-and-repeat", "self-recording"],
    launch: { kind: "static-app", staticPath: "/modules/speaking-skills/index.html" },
    icon: "mic",
    color: "#db2777",
  },
];
