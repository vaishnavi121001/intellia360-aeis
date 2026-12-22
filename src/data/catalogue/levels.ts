/**
 * Learning levels.
 *
 * Primary 2 is the only Available level today. Primary 3 and 4 are shown
 * as Coming soon so the breadth of the service is visible without
 * suggesting unfinished content is playable. Primary 5 and Secondary 1-3
 * are Planned.
 */

import type { LearningLevel } from "./types";

export const levels: LearningLevel[] = [
  {
    id: "primary-2",
    code: "P2",
    label: "Primary 2",
    schoolStage: "primary",
    sortOrder: 2,
    availability: "available",
    description: "Our first fully published level — with interactive maths simulations and five standalone English modules.",
    availabilityNote: "Available now",
  },
  {
    id: "primary-3",
    code: "P3",
    label: "Primary 3",
    schoolStage: "primary",
    sortOrder: 3,
    availability: "coming-soon",
    description: "The next level in authoring. Modules will appear here as they are reviewed and released.",
    availabilityNote: "Coming soon",
  },
  {
    id: "primary-4",
    code: "P4",
    label: "Primary 4",
    schoolStage: "primary",
    sortOrder: 4,
    availability: "coming-soon",
    description: "Content planning is underway. Expect modules in the next release window.",
    availabilityNote: "Coming soon",
  },
  {
    id: "primary-5",
    code: "P5",
    label: "Primary 5",
    schoolStage: "primary",
    sortOrder: 5,
    availability: "planned",
    description: "Planned future level. Named on our roadmap but not yet scheduled.",
    availabilityNote: "Planned",
  },
  {
    id: "secondary-1",
    code: "Sec 1",
    label: "Secondary 1",
    schoolStage: "secondary",
    sortOrder: 1,
    availability: "planned",
    description: "Planned future level for lower secondary learners.",
    availabilityNote: "Planned",
  },
  {
    id: "secondary-2",
    code: "Sec 2",
    label: "Secondary 2",
    schoolStage: "secondary",
    sortOrder: 2,
    availability: "planned",
    description: "Planned future level for lower secondary learners.",
    availabilityNote: "Planned",
  },
  {
    id: "secondary-3",
    code: "Sec 3",
    label: "Secondary 3",
    schoolStage: "secondary",
    sortOrder: 3,
    availability: "planned",
    description: "Planned future level for upper secondary learners.",
    availabilityNote: "Planned",
  },
];
