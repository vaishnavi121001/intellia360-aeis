/**
 * Catalogue registry — single source of truth for the Levels → Subjects →
 * Modules hierarchy described in the Intellia360 Platform PRD & TRD.
 *
 * All P2 modules use the real slugs in `/learn/primary-2/{subject}/{slug}`.
 * P3 and P4 ship as honest "coming-soon" shells so the breadth of the
 * service is visible without implying unfinished content is playable.
 */

import type {
  Availability, CatalogueRegistry, LearningLevel, LearningSubject, ModuleRecord, SubjectId,
} from "./types";
import { levels } from "./levels";
import { subjects } from "./subjects";
import { primary2MathsModules } from "./modules/primary-2.maths";
import { primary2EnglishModules } from "./modules/primary-2.english";

/** Honest coming-soon placeholder for a level × subject that has no content yet. */
function comingSoon(levelId: string, subjectId: SubjectId, humanLevel: string): ModuleRecord {
  return {
    id: `${levelId}-${subjectId}-coming-soon`,
    levelId,
    subjectId,
    slug: "coming-soon",
    title: subjectId === "mathematics" ? "Mathematics modules" : subjectId === "english" ? "English modules" : "Reasoning modules",
    summary: "This level is being prepared. Topic modules will appear here as they are authored and reviewed.",
    objectives: [],
    availability: "coming-soon",
    launch: { kind: "none", note: "Content is not available yet." },
    learningContentGrade: humanLevel,
    interactionTags: [],
    curriculumStatus: "draft",
  };
}

/** Planned-level placeholder — no content, no launch, just an honest marker. */
function planned(levelId: string, subjectId: SubjectId, humanLevel: string): ModuleRecord {
  return {
    id: `${levelId}-${subjectId}-planned`,
    levelId,
    subjectId,
    slug: "planned",
    title: subjectId === "mathematics" ? "Mathematics modules" : subjectId === "english" ? "English modules" : "Reasoning modules",
    summary: "This level is on the roadmap but not yet scheduled for authoring.",
    objectives: [],
    availability: "planned",
    launch: { kind: "none", note: "Planned for a future release." },
    learningContentGrade: humanLevel,
    interactionTags: [],
    curriculumStatus: "draft",
  };
}

// Generate shells for every level × subject that has no real content yet.
const subjectIdsPerLevel: Record<string, SubjectId[]> = {
  "primary-2": ["mathematics", "english"],                 // real content
  "primary-3": ["mathematics", "english"],                 // coming-soon
  "primary-4": ["mathematics", "english"],                 // coming-soon
  "primary-5": ["mathematics", "english"],                 // planned
  "secondary-1": ["mathematics", "english"],               // planned
  "secondary-2": ["mathematics", "english"],               // planned
  "secondary-3": ["mathematics", "english"],               // planned
};

const shellModules: ModuleRecord[] = [];
for (const level of levels) {
  if (level.id === "primary-2") continue;
  const subjectIds = subjectIdsPerLevel[level.id] ?? [];
  const factory = level.availability === "planned" ? planned : comingSoon;
  for (const sid of subjectIds) shellModules.push(factory(level.id, sid, level.label));
}

export const catalogue: CatalogueRegistry = {
  levels: [...levels].sort((a, b) => {
    // primary before secondary, then by sort order
    if (a.schoolStage !== b.schoolStage) return a.schoolStage === "primary" ? -1 : 1;
    return a.sortOrder - b.sortOrder;
  }),
  subjects: [...subjects].sort((a, b) => a.sortOrder - b.sortOrder),
  modules: [...primary2MathsModules, ...primary2EnglishModules, ...shellModules],
};

/* -------------------- Lookup helpers -------------------- */

export function getLevel(levelId: string): LearningLevel | undefined {
  return catalogue.levels.find((l) => l.id === levelId);
}

export function getSubject(subjectId: SubjectId): LearningSubject | undefined {
  return catalogue.subjects.find((s) => s.id === subjectId);
}

export function getModule(levelId: string, subjectId: SubjectId, slug: string): ModuleRecord | undefined {
  return catalogue.modules.find(
    (m) => m.levelId === levelId && m.subjectId === subjectId && m.slug === slug,
  );
}

export function getModulesFor(levelId: string, subjectId: SubjectId): ModuleRecord[] {
  return catalogue.modules.filter((m) => m.levelId === levelId && m.subjectId === subjectId);
}

export function getSubjectsForLevel(levelId: string): LearningSubject[] {
  const ids = subjectIdsPerLevel[levelId] ?? [];
  return catalogue.subjects.filter((s) => ids.includes(s.id));
}

/** Stage group for the level-catalogue page. */
export function levelsByStage(): { stage: "primary" | "secondary"; items: LearningLevel[] }[] {
  const primary = catalogue.levels.filter((l) => l.schoolStage === "primary");
  const secondary = catalogue.levels.filter((l) => l.schoolStage === "secondary");
  return [
    { stage: "primary", items: primary },
    { stage: "secondary", items: secondary },
  ];
}

export type { Availability, CatalogueRegistry, LearningLevel, LearningSubject, ModuleRecord, SubjectId };
export { availabilityLabel, availabilityTone, isModuleLaunchable } from "./types";
