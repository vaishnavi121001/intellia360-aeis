import type { LearningSubject } from "./types";

export const subjects: LearningSubject[] = [
  {
    id: "mathematics",
    label: "Mathematics",
    description: "Learn through visual models, simulations and problem solving.",
    icon: "calculator",
    sortOrder: 1,
    color: "#6a3cf0",
  },
  {
    id: "english",
    label: "English",
    description: "Build language skills through stories, activities and listening missions.",
    icon: "book-open",
    sortOrder: 2,
    color: "#db2777",
  },
  {
    id: "reasoning",
    label: "Reasoning",
    description: "Supporting problem-solving skills; not a separate AEIS examination paper.",
    icon: "brain",
    sortOrder: 3,
    color: "#0f766e",
  },
];
