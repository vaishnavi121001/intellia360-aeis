/**
 * Phase 5 (Challenge) — 8 age-appropriate questions mixing formats
 * per spec §8. Every question carries correctAnswer, explanation,
 * hint and difficulty.
 */

export const NOUN_CHALLENGE_QUESTIONS = [
  {
    id: 'ch-1',
    type: 'pick-word-in-sentence',
    difficulty: 'easy',
    prompt: 'Which word is a noun?',
    sentence: ['The', 'cat', 'ran', 'fast'],
    options: ['The', 'cat', 'ran', 'fast'],
    correctAnswer: 'cat',
    explanation: 'Cat names an animal. Animal names are nouns.',
    hint: 'Look for a word that names an animal.',
  },
  {
    id: 'ch-2',
    type: 'pick-from-image',
    difficulty: 'easy',
    prompt: 'Which picture shows a noun?',
    options: [
      { label: 'School', emoji: '🏫', isNoun: true },
      { label: 'Jump',   emoji: '🤾', isNoun: false },
      { label: 'Happy',  emoji: '😀', isNoun: false },
    ],
    correctAnswer: 'School',
    explanation: 'School names a place. Places are nouns.',
    hint: 'A place name is a noun.',
  },
  {
    id: 'ch-3',
    type: 'pick-category',
    difficulty: 'easy',
    prompt: 'Which category does "Doctor" belong to?',
    options: ['People', 'Places', 'Animals', 'Things'],
    correctAnswer: 'People',
    explanation: 'A doctor is a person.',
    hint: 'Doctors help us when we are ill.',
  },
  {
    id: 'ch-4',
    type: 'noun-vs-other',
    difficulty: 'medium',
    prompt: 'Only one of these is a noun. Which one?',
    options: ['Quickly', 'Pencil', 'Pretty', 'Jump'],
    correctAnswer: 'Pencil',
    explanation: 'Pencil names a thing — a noun. The others describe or act.',
    hint: 'Three of these are not naming words.',
  },
  {
    id: 'ch-5',
    type: 'pick-word-in-sentence',
    difficulty: 'medium',
    prompt: 'Pick the noun in: "Mum bought a big cake."',
    sentence: ['Mum', 'bought', 'a', 'big', 'cake'],
    options: ['Mum', 'bought', 'big', 'cake'],
    correctAnswer: 'cake',
    explanation: 'Cake names a thing. (Mum is also a noun — it names a person!)',
    hint: 'A naming word usually comes after "the" or "a".',
  },
  {
    id: 'ch-6',
    type: 'complete-sentence',
    difficulty: 'medium',
    prompt: 'Complete the sentence with a noun.',
    before: 'I play with my ',
    after: '.',
    options: ['happily', 'friend', 'quickly', 'bright'],
    correctAnswer: 'friend',
    explanation: 'Friend names a person. The others describe or tell us how.',
    hint: 'Which word names a person?',
  },
  {
    id: 'ch-7',
    type: 'classify-new',
    difficulty: 'medium',
    prompt: 'Which word names a PLACE?',
    options: ['Chair', 'Beach', 'Rabbit', 'Teacher'],
    correctAnswer: 'Beach',
    explanation: 'Beach is a place — a seaside spot.',
    hint: 'A place is somewhere you can go.',
  },
  {
    id: 'ch-8',
    type: 'apply',
    difficulty: 'challenging',
    prompt: 'Lily saw three animals at the zoo. Which word is a noun?',
    options: ['saw', 'at', 'animals', 'three'],
    correctAnswer: 'animals',
    explanation: '"Animals" names things — a noun. "Three" is a number word.',
    hint: 'Numbers tell us how many. We need a NAMING word.',
  },
];

/* Grade-friendly thresholds for the result screen. */
export const NOUN_CHALLENGE_GRADES = [
  { min: 90, emoji: '🌟', text: 'Amazing!', color: '#10b981' },
  { min: 70, emoji: '👍', text: 'Great work!', color: '#16a34a' },
  { min: 50, emoji: '💪', text: 'Good try!', color: '#f59e0b' },
  { min: 0,  emoji: '📚', text: 'Keep practising!', color: '#ef4444' },
];
