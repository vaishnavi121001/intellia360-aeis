/**
 * Content for the Nouns Grade 2 pilot module.
 * Keeps learning text, hotspots, categories and example words separate
 * from the React components that render them (spec §13).
 *
 * Grade-2 scope is deliberately narrow — the advanced noun classifications
 * (abstract, material, gender, irregular plurals) remain in the original
 * lesson data and surface only as an optional extension panel.
 */

export const NOUN_MODULE_META = {
  id: 'noun-core',
  title: 'Nouns',
  grade: 'P2',
  scope: 'core',
  pipLine: "Hi explorer! Let's find all the naming words around us.",
};

/** Phase descriptors for the LearningPhaseShell progress bar. */
export const NOUN_PHASES = [
  { id: 'discover',  title: 'Discover',     short: 'Discover',  type: 'scene-exploration', icon: '🔎', color: '#0ea5e9' },
  { id: 'understand', title: 'Understand',  short: 'Understand', type: 'visual-concept',   icon: '💡', color: '#6a3cf0' },
  { id: 'guided',    title: 'Try together', short: 'Try',       type: 'word-identification', icon: '✨', color: '#0f766e' },
  { id: 'play',      title: 'Play',         short: 'Play',      type: 'noun-sorting',     icon: '🎯', color: '#f59e0b' },
  { id: 'challenge', title: 'Challenge',    short: 'Challenge', type: 'assessment',       icon: '🏆', color: '#ef4444' },
];

/* ----------- PHASE 1 — DISCOVER ----------- */
/**
 * Park scene hotspots. Positions are percentage-based so the illustration
 * stays responsive — see spec §4.
 *
 * The image file (public/assets/park-scene.jpg) already ships with the
 * app. We approximate hotspot positions that work for a typical park
 * illustration; adjust per actual asset before release.
 */
export const DISCOVER_SCENE = {
  imageSrc: './assets/park-scene.jpg',
  imageAlt: 'A sunny park with a child, a dog, trees, a bench, a duck and a kite.',
  prompt: 'Look around! Everything has a name. Tap to find some of them.',
  reveal: {
    question: 'What do we call words that name people, places, animals and things?',
    answer: 'They are called NOUNS!',
  },
  hotspots: [
    { id: 'child', x: 32, y: 55, width: 14, height: 30,
      label: 'Child',  type: 'Person',
      explanation: 'Child — a person.',
      emoji: '🧒' },
    { id: 'dog',   x: 60, y: 68, width: 14, height: 18,
      label: 'Dog',    type: 'Animal',
      explanation: 'Dog — an animal.',
      emoji: '🐶' },
    { id: 'bench', x: 10, y: 70, width: 16, height: 16,
      label: 'Bench',  type: 'Thing',
      explanation: 'Bench — a thing.',
      emoji: '🪑' },
    { id: 'tree',  x: 72, y: 20, width: 18, height: 45,
      label: 'Tree',   type: 'Thing',
      explanation: 'Tree — a thing you can name.',
      emoji: '🌳' },
    { id: 'duck',  x: 22, y: 82, width: 12, height: 12,
      label: 'Duck',   type: 'Animal',
      explanation: 'Duck — an animal.',
      emoji: '🦆' },
    { id: 'kite',  x: 46, y: 10, width: 14, height: 16,
      label: 'Kite',   type: 'Thing',
      explanation: 'Kite — a thing you can fly.',
      emoji: '🪁' },
    { id: 'park',  x: 0,  y: 0,  width: 100, height: 100,  // ambient fallback hotspot (tapping background)
      label: 'Park',   type: 'Place',
      explanation: 'Park — a place.',
      emoji: '🏞️',
      background: true },
  ],
  /** How many unique hotspots the child should tap before the reveal unlocks. */
  revealThreshold: 4,
};

/* ----------- PHASE 2 — UNDERSTAND ----------- */

/**
 * Four noun categories. Each category links to a CategoryCard with
 * an SVG illustration (see components/nouns/CategoryCard.jsx) plus
 * child-friendly example words.
 */
export const NOUN_CATEGORIES = [
  {
    id: 'people', title: 'People',
    color: '#f97316', softBg: '#fff7ed',
    icon: '👧',
    tagline: 'People are nouns too!',
    examples: [
      { id: 'teacher', word: 'Teacher', emoji: '👩‍🏫' },
      { id: 'doctor',  word: 'Doctor',  emoji: '👨‍⚕️' },
      { id: 'girl',    word: 'Girl',    emoji: '👧' },
      { id: 'boy',     word: 'Boy',     emoji: '👦' },
    ],
  },
  {
    id: 'places', title: 'Places',
    color: '#16a34a', softBg: '#f0fdf4',
    icon: '🏫',
    tagline: 'Places are where we go and live.',
    examples: [
      { id: 'school',  word: 'School',  emoji: '🏫' },
      { id: 'park',    word: 'Park',    emoji: '🌳' },
      { id: 'library', word: 'Library', emoji: '📚' },
      { id: 'beach',   word: 'Beach',   emoji: '🏖️' },
    ],
  },
  {
    id: 'animals', title: 'Animals',
    color: '#0ea5e9', softBg: '#f0f9ff',
    icon: '🐶',
    tagline: 'All animals are naming words.',
    examples: [
      { id: 'dog',      word: 'Dog',      emoji: '🐶' },
      { id: 'cat',      word: 'Cat',      emoji: '🐱' },
      { id: 'rabbit',   word: 'Rabbit',   emoji: '🐰' },
      { id: 'elephant', word: 'Elephant', emoji: '🐘' },
    ],
  },
  {
    id: 'things', title: 'Things',
    color: '#a855f7', softBg: '#faf5ff',
    icon: '🧸',
    tagline: 'Things we can see or touch.',
    examples: [
      { id: 'book',   word: 'Book',   emoji: '📖' },
      { id: 'pencil', word: 'Pencil', emoji: '✏️' },
      { id: 'chair',  word: 'Chair',  emoji: '🪑' },
      { id: 'ball',   word: 'Ball',   emoji: '⚽' },
    ],
  },
];

/** "Noun or Not?" concept demo — 6 words with a simple verdict + reason. */
export const NOUN_OR_NOT_DEMO = [
  { word: 'Dog',     isNoun: true,  reason: 'Dog names an animal — a noun.' },
  { word: 'Quickly', isNoun: false, reason: 'Quickly tells us how — not a naming word.' },
  { word: 'School',  isNoun: true,  reason: 'School names a place — a noun.' },
  { word: 'Happy',   isNoun: false, reason: 'Happy describes a feeling — not a naming word.' },
  { word: 'Pencil',  isNoun: true,  reason: 'Pencil names a thing — a noun.' },
  { word: 'Jump',    isNoun: false, reason: 'Jump is an action — not a naming word.' },
];

/* ----------- PHASE 3 — TRY TOGETHER ----------- */

/** 5 guided sentences for the "Find the naming word" activity. */
export const GUIDED_SENTENCES = [
  {
    id: 'g1',
    words: ['The', 'dog', 'is', 'playing'],
    correctIdx: 1,
    hint: 'Which word names an animal?',
    successReason: 'Dog names an animal, so it is a noun.',
  },
  {
    id: 'g2',
    words: ['The', 'girl', 'reads', 'a', 'book'],
    correctIdx: 1,
    hint: 'A naming word usually comes after "the" or "a".',
    successReason: 'Girl names a person, so it is a noun. (Book is also a noun!)',
  },
  {
    id: 'g3',
    words: ['A', 'bird', 'sits', 'on', 'the', 'tree'],
    correctIdx: 1,
    hint: 'Look for an animal word.',
    successReason: 'Bird names an animal — a noun.',
  },
  {
    id: 'g4',
    words: ['My', 'teacher', 'is', 'kind'],
    correctIdx: 1,
    hint: 'Teacher is a person.',
    successReason: 'Teacher names a person — a noun.',
  },
  {
    id: 'g5',
    words: ['The', 'children', 'play', 'in', 'the', 'park'],
    correctIdx: 5,
    hint: 'A place name is also a noun. "Children" is one, too!',
    successReason: 'Park names a place — a noun. (So does "children".)',
  },
];
