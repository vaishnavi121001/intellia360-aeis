import { WORLDS_PART_1 } from './worldsPart1';
import { WORLDS_PART_2 } from './worldsPart2';

export const PRACTICE_WORLDS = [...WORLDS_PART_1, ...WORLDS_PART_2];

export const PRACTICE_ITEMS = PRACTICE_WORLDS.flatMap((world) =>
  world.questions.map((q) => ({
    ...q,
    worldId: world.id,
    worldNumber: world.number,
    worldTitle: world.title,
  }))
);
