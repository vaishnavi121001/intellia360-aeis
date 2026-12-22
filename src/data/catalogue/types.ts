/**
 * Catalogue domain model — based on the Intellia360 Platform TRD (§4).
 *
 * The catalogue describes the hierarchy of learning content the service
 * offers (or plans to offer). It is deliberately independent of the AEIS
 * admission level a student is applying for: a Primary 2 learning module
 * is not automatically a Primary 2 AEIS admission-preparation module.
 *
 * This is a frontend-only reference model. No API or database is involved.
 */

/** Canonical availability status shown on catalogue cards. */
export type Availability =
  | "available"       // The content is built and launchable right now.
  | "in-development"  // Partial content exists and is being iterated on.
  | "coming-soon"     // Explicitly planned for the next release window.
  | "planned";        // Named on the roadmap but not yet scheduled.

export type SchoolStage = "primary" | "secondary";

export type SubjectId = "mathematics" | "english" | "reasoning";

export type LaunchKind =
  | "next-route"     // Routed inside this Next.js app (e.g. in-app P2 maths).
  | "static-app"     // Standalone Vite app served from /public/modules/{slug}/.
  | "preview-only"   // No launch target — card is informational.
  | "none";          // Not launchable (coming-soon or planned).

export type CurriculumStatus = "draft" | "reviewed" | "approved";

export interface LearningLevel {
  id: string;                    // e.g. "primary-2"
  code: string;                  // short code shown on chips, e.g. "P2"
  label: string;                 // display name, e.g. "Primary 2"
  schoolStage: SchoolStage;
  sortOrder: number;
  availability: Availability;
  description: string;
  /** Short line shown on the level card next to the status chip. */
  availabilityNote?: string;
}

export interface LearningSubject {
  id: SubjectId;
  label: string;
  description: string;
  /** Lucide icon name resolved by the UI. */
  icon: string;
  sortOrder: number;
  /** Button-safe brand accent used across the catalogue. */
  color: string;
}

export interface ModuleLaunchTarget {
  kind: LaunchKind;
  /** Internal Next.js route (used when kind === "next-route"). */
  href?: string;
  /** Public static path (used when kind === "static-app"). */
  staticPath?: string;
  /** Optional note shown on preview-only / none cards. */
  note?: string;
}

export interface ModuleRecord {
  /** Stable key. Never derive from the display title. */
  id: string;                    // e.g. "p2-maths-place-value"
  levelId: string;
  subjectId: SubjectId;
  /** URL slug within its (level, subject). */
  slug: string;
  title: string;
  summary: string;
  objectives: string[];
  availability: Availability;
  launch: ModuleLaunchTarget;
  /** Educational level the content is written for. */
  learningContentGrade: string;
  /** AEIS admission targets this content may support AFTER curriculum review. */
  aeisAdmissionTargets?: string[];
  estimatedMinutes?: number;
  /** Short tags used to show WHAT the learner will do (not just the topic). */
  interactionTags: string[];
  curriculumStatus: CurriculumStatus;
  /** Optional icon override; otherwise the subject icon is used. */
  icon?: string;
  /** Optional per-module accent colour; otherwise the subject colour is used. */
  color?: string;
}

export interface CatalogueRegistry {
  levels: LearningLevel[];
  subjects: LearningSubject[];
  modules: ModuleRecord[];
}

/* --------------- Helpers (small, pure, single source of truth) --------------- */

export const availabilityLabel: Record<Availability, string> = {
  "available": "Available",
  "in-development": "In development",
  "coming-soon": "Coming soon",
  "planned": "Planned",
};

/** Colour tokens that pair with the Intellia brand palette and meet AA. */
export const availabilityTone: Record<Availability, { bg: string; fg: string; dot: string }> = {
  "available":      { bg: "#ecfdf5", fg: "#047857", dot: "#10b981" },
  "in-development": { bg: "#fef3c7", fg: "#92400e", dot: "#f59e0b" },
  "coming-soon":    { bg: "#eff6ff", fg: "#1d4ed8", dot: "#3b82f6" },
  "planned":        { bg: "#f6f4fc", fg: "#5d5878", dot: "#a78bfa" },
};

/** A module is launchable only when the content is ready AND has a target. */
export function isModuleLaunchable(m: ModuleRecord): boolean {
  if (m.availability !== "available") return false;
  if (m.launch.kind === "next-route") return !!m.launch.href;
  if (m.launch.kind === "static-app") return !!m.launch.staticPath;
  return false;
}
