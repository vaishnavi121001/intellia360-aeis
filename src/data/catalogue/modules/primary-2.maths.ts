/**
 * Primary 2 Mathematics modules — rendered in-app by the Next.js
 * simulation components under /learn/primary-2/mathematics/[moduleId].
 */

import type { ModuleRecord } from "../types";

const base = {
  levelId: "primary-2" as const,
  subjectId: "mathematics" as const,
  availability: "available" as const,
  learningContentGrade: "Primary 2",
  curriculumStatus: "draft" as const,
  aeisAdmissionTargets: ["Primary 3"],
};

export const primary2MathsModules: ModuleRecord[] = [
  {
    ...base,
    id: "p2-maths-place-value",
    slug: "place-value",
    title: "Numbers & Place Value",
    summary: "Build and explore numbers with base-ten blocks — hundreds, tens and ones.",
    objectives: [
      "Represent numbers up to 1,000 with place-value models",
      "Compose and decompose numbers",
      "Compare and order three-digit numbers",
    ],
    estimatedMinutes: 12,
    interactionTags: ["simulation", "guided-practice", "quiz"],
    launch: { kind: "next-route", href: "/learn/primary-2/mathematics/place-value/simulate" },
    icon: "blocks",
    color: "#6a3cf0",
  },
  {
    ...base,
    id: "p2-maths-addition-subtraction",
    slug: "addition-subtraction",
    title: "Addition & Subtraction",
    summary: "Add and take away within 1,000, with clear step-by-step regrouping.",
    objectives: [
      "Add numbers within 1,000",
      "Subtract numbers within 1,000",
      "Regroup across tens and hundreds",
    ],
    estimatedMinutes: 15,
    interactionTags: ["simulation", "number-line", "quiz"],
    launch: { kind: "next-route", href: "/learn/primary-2/mathematics/addition-subtraction/simulate" },
    icon: "plus-minus",
    color: "#3647d4",
  },
  {
    ...base,
    id: "p2-maths-multiplication-division",
    slug: "multiplication-division",
    title: "Multiplication & Division",
    summary: "Discover multiplication as equal groups and division as fair sharing.",
    objectives: [
      "Understand multiplication as repeated addition",
      "Share equally and group fairly",
      "Solve simple word problems",
    ],
    estimatedMinutes: 15,
    interactionTags: ["simulation", "manipulatives", "quiz"],
    launch: { kind: "next-route", href: "/learn/primary-2/mathematics/multiplication-division/simulate" },
    icon: "grid",
    color: "#c2740f",
  },
  {
    ...base,
    id: "p2-maths-shapes-geometry",
    slug: "shapes-geometry",
    title: "Shapes & Geometry",
    summary: "Explore 2D and 3D shapes, count sides and corners, and find hidden shapes.",
    objectives: [
      "Identify basic 2D shapes and count their sides",
      "Recognise the five Primary 2 solid shapes",
      "Find shapes inside larger figures",
    ],
    estimatedMinutes: 10,
    interactionTags: ["visual-exploration", "sorting", "quiz"],
    launch: { kind: "next-route", href: "/learn/primary-2/mathematics/shapes-geometry/simulate" },
    icon: "shapes",
    color: "#0f766e",
  },
  {
    ...base,
    id: "p2-maths-patterns-logic",
    slug: "patterns-logic",
    title: "Patterns & Logic",
    summary: "Crack number patterns, shape sequences and friendly logic puzzles.",
    objectives: [
      "Continue repeating patterns",
      "Find the odd one out",
      "Solve logic puzzles with clues",
    ],
    estimatedMinutes: 10,
    interactionTags: ["puzzle", "visual-patterns", "quiz"],
    launch: { kind: "next-route", href: "/learn/primary-2/mathematics/patterns-logic/simulate" },
    icon: "puzzle",
    color: "#db2777",
  },
];
