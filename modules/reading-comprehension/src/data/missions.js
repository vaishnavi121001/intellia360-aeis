/**
 * Reading Comprehension missions — 3 flagship patterns from the
 * Intellia360 Primary 2 English Gamification Redesign §6.
 *
 * Each mission follows the 8-step journey. Activities are declared as
 * data; the UI (MissionsPage) picks the right React component.
 */

export const READING_MISSIONS = [
  // 1 — Main idea → Big Idea Tree
  {
    id: 'rm-big-idea-tree',
    skill: 'Main idea & details',
    world: 'Story Detective Agency',
    title: 'Big Idea Tree',
    summary: 'Plant the main idea on the trunk and the supporting details on the branches.',
    color: '#6a3cf0',
    tags: ['main idea', 'supporting details'],
    passage: {
      title: 'The baker who starts early',
      paragraphs: [
        'The baker opens her shop at six o\'clock every morning. She bakes fresh bread so it is warm when people come to buy it.',
        'Every day, she makes bread, pastries and biscuits. Some customers travel a long way to try her cakes.',
      ],
    },
    steps: [
      { kind: 'brief', text: 'Story detectives — find the big idea of this passage and three branches that support it.' },
      { kind: 'discover', text: 'A main idea is what the passage is mostly about. Supporting details give facts that help prove it.' },
      { kind: 'tryTogether', text: 'Pick the main idea — then add three details that support it.', activityKind: 'tree' },
      { kind: 'play', text: 'All three branches must be true to the passage. Red means not in the passage.', activityKind: 'tree' },
      { kind: 'guided', text: 'Re-check your branches — each should be something the passage says.', activityKind: 'tree' },
      { kind: 'challenge', text: 'Only one main idea is right. The others are details, not the big idea.', activityKind: 'tree' },
      { kind: 'checkpoint', text: 'Keep all branches green to master the mission.', activityKind: 'tree' },
      { kind: 'celebrate', text: 'Great reading! You earned the Big Idea Grower sticker 🌳' },
    ],
    activity: {
      kind: 'tree',
      mainIdea: {
        correctId: 'm2',
        options: [
          { id: 'm1', text: 'The baker uses a big oven.' },
          { id: 'm2', text: 'A baker starts early so the bread is warm.' },
          { id: 'm3', text: 'Some customers travel a long way.' },
        ],
      },
      detailsPool: [
        { id: 'd1', text: 'She opens at six o\'clock every morning.', supports: true },
        { id: 'd2', text: 'She bakes bread so it is warm for customers.', supports: true },
        { id: 'd3', text: 'Some customers travel a long way to try her cakes.', supports: true },
        { id: 'd4', text: 'She rides her bicycle to work.', supports: false },
        { id: 'd5', text: 'Her shop sells shoes.', supports: false },
      ],
      successMessage: 'Perfect tree! All branches are supported by the passage.',
    },
  },

  // 2 — WH questions → Question Word Scanner
  {
    id: 'rm-qw-scanner',
    skill: 'WH questions',
    world: 'Story Detective Agency',
    title: 'Question Word Scanner',
    summary: 'Pick the right question word, then highlight the sentence that proves your answer.',
    color: '#3647d4',
    tags: ['who', 'what', 'where', 'evidence'],
    passage: {
      title: 'Maya at the park',
      paragraphs: [
        'Maya went to the park with her little brother on Saturday morning.',
        'She took her kite and he brought his red bicycle. They played until lunch.',
      ],
    },
    steps: [
      { kind: 'brief', text: 'Detectives, use question words to find clues in the passage.' },
      { kind: 'discover', text: 'Who asks about a person. Where asks about a place. When asks about time. What asks about a thing.' },
      { kind: 'tryTogether', text: 'The question is "Who went to the park with Maya?" — pick a question word and a clue sentence.', activityKind: 'scanner' },
      { kind: 'play', text: 'Pick WHO, then highlight the sentence that tells you.', activityKind: 'scanner' },
      { kind: 'guided', text: 'The clue is in the first sentence.', activityKind: 'scanner' },
      { kind: 'challenge', text: 'If you pick the wrong word, both answers go wrong!', activityKind: 'scanner' },
      { kind: 'checkpoint', text: 'Master both: the right word AND the right clue sentence.', activityKind: 'scanner' },
      { kind: 'celebrate', text: 'Clue found! Evidence Finder sticker earned 🔍' },
    ],
    activity: {
      kind: 'scanner',
      question: 'Who went to the park with Maya?',
      correctWh: 'Who',
      sentences: [
        { id: 's1', text: 'Maya went to the park with her little brother on Saturday morning.' },
        { id: 's2', text: 'She took her kite and he brought his red bicycle.' },
        { id: 's3', text: 'They played until lunch.' },
      ],
      correctSentenceId: 's1',
      successMessage: 'Correct — "Who" + sentence 1 gives the answer: her little brother.',
      hint: 'A person went with Maya — which question word asks about a person?',
    },
  },

  // 3 — Sequence → Story Strip Repair
  {
    id: 'rm-story-strip',
    skill: 'Sequence of events',
    world: 'Story Detective Agency',
    title: 'Story Strip Repair',
    summary: 'The story strip was cut and shuffled. Put the events back in order: first, next, then, finally.',
    color: '#0f766e',
    tags: ['order', 'first-next-finally'],
    steps: [
      { kind: 'brief', text: 'Tom\'s morning got shuffled! Put the events back in the right order.' },
      { kind: 'discover', text: 'Look for words like first, then and finally — they show the order.' },
      { kind: 'tryTogether', text: 'The first event should be at the top. Use the arrows to move cards.', activityKind: 'strip' },
      { kind: 'play', text: 'Think about what Tom would do first in the morning.', activityKind: 'strip' },
      { kind: 'guided', text: 'He can\'t go to school before putting on his shoes!', activityKind: 'strip' },
      { kind: 'challenge', text: 'Put EVERY event in the right spot — green means it\'s in position.', activityKind: 'strip' },
      { kind: 'checkpoint', text: 'All four cards green — then the story is fixed.', activityKind: 'strip' },
      { kind: 'celebrate', text: 'Story repaired! Story Strip Repairer sticker earned 🪡' },
    ],
    activity: {
      kind: 'strip',
      events: [
        { id: 'e1', text: 'Tom woke up and brushed his teeth.' },
        { id: 'e2', text: 'He put on his shoes.' },
        { id: 'e3', text: 'He opened the front door.' },
        { id: 'e4', text: 'He walked to school.' },
      ],
      successMessage: 'Order correct: wake → shoes → door → walk!',
      hint: 'You can\'t walk to school with no shoes on.',
    },
  },
];

export function getReadingMission(id) {
  return READING_MISSIONS.find((m) => m.id === id);
}
