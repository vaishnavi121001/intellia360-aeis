export const GAMES_META = [
  {
    id: 'detective-game',
    title: 'Game 1: Clue Detective Mystery',
    subtitle: 'Find the hidden proof in Singapore reading passages to unlock clues!',
    icon: '🕵️',
    color: '#6a3cf0',
  },
  {
    id: 'mailroom-game',
    title: 'Game 2: Mailroom & Notice Sorter',
    subtitle: 'Sort messages, notices, and event steps to the exact match!',
    icon: '📬',
    color: '#0f766e',
  },
];

export const DETECTIVE_CASES = [
  {
    id: 'case-1',
    caseName: 'The Missing Umbrella Mystery',
    passageId: 'p-bishan-rain',
    prompt: 'Tap the exact clue sentence showing WHY Kai did not get soaked when rain fell.',
    targetSentenceIdx: 3,
    explanation: 'Mei opened her bright yellow umbrella quickly and held it wide over Kai!',
  },
  {
    id: 'case-2',
    caseName: 'The Shy Forest Creature',
    passageId: 'p-pangolin-facts',
    prompt: 'Tap the clue sentence showing HOW the pangolin protects itself when scared.',
    targetSentenceIdx: 2,
    explanation: 'When scared, it curls into a tight ball so its hard scales protect it!',
  },
  {
    id: 'case-3',
    caseName: 'The Dripping Hallway Mystery',
    passageId: 'p-wet-shoes',
    prompt: 'Tap the clue sentence that proves Sam was outdoors in heavy rain.',
    targetSentenceIdx: 0,
    explanation: 'Holding a dripping blue umbrella outside the front door proves he came in from rain!',
  },
  {
    id: 'case-4',
    caseName: 'Book Week Mystery',
    passageId: 'p-mini-article',
    prompt: 'Tap the sentence telling WHEN Book Week took place.',
    targetSentenceIdx: 0,
    explanation: 'Sentence 1 gives the time clue: Last Friday!',
  },
];

export const MAILROOM_TASKS = [
  {
    id: 'mail-1',
    label: 'School Notice Check',
    passageId: 'p-art-notice',
    question: 'Which item belongs inside a pupil’s bag for Eco-Craft Morning?',
    choices: [
      { id: 'c1', text: 'Two clean plastic bottles and a pencil case' },
      { id: 'c2', text: 'A yellow umbrella and canvas slippers' },
      { id: 'c3', text: 'Sweet green kaya and wooden tongs' },
    ],
    correctOptionId: 'c1',
    explanation: 'The "What to bring" line lists two clean plastic bottles and your own pencil case.',
  },
  {
    id: 'mail-2',
    label: 'Grandma’s Inbox Check',
    passageId: 'p-grandma-email',
    question: 'At what time should Ryan be ready outside his house on Sunday?',
    choices: [
      { id: 'c1', text: '8:30 a.m.' },
      { id: 'c2', text: '7:30 a.m.' },
      { id: 'c3', text: '9:00 a.m.' },
    ],
    correctOptionId: 'c1',
    explanation: 'Grandma writes: We will pick you up from your house at 8:30 a.m.',
  },
  {
    id: 'mail-3',
    label: 'Club Mail Match',
    passageId: 'p-club-adverts',
    question: 'Noah loves reading animal tales every Friday. Where should we deliver his club pass?',
    choices: [
      { id: 'c1', text: 'Story Sprouts Club (Card A)' },
      { id: 'c2', text: 'Sunshine Gardeners (Card B)' },
      { id: 'c3', text: 'Bounce Buddies (Card C)' },
    ],
    correctOptionId: 'c1',
    explanation: 'Card A matches both quiet Fridays and reading animal tales.',
  },
  {
    id: 'mail-4',
    label: 'Classroom News Dispatch',
    passageId: 'p-mini-article',
    question: 'Who praised the pupils for sharing books and saving paper?',
    choices: [
      { id: 'c1', text: 'Miss Farah, the school librarian' },
      { id: 'c2', text: 'Grandpa Lucas' },
      { id: 'c3', text: 'Uncle Ben at the Zoo' },
    ],
    correctOptionId: 'c1',
    explanation: 'Sentence 3 states the school librarian, Miss Farah, praised pupils.',
  },
];
