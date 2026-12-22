/**
 * Phase 4 (Play) — content for the two mini-games.
 */

/* --- Noun Sorting Garden — 12 picture cards + 4 baskets --- */

export const NOUN_SORTING_BASKETS = [
  { id: 'people',  title: 'People',  color: '#f97316', softBg: '#fff7ed', icon: '👧' },
  { id: 'places',  title: 'Places',  color: '#16a34a', softBg: '#f0fdf4', icon: '🏫' },
  { id: 'animals', title: 'Animals', color: '#0ea5e9', softBg: '#f0f9ff', icon: '🐶' },
  { id: 'things',  title: 'Things',  color: '#a855f7', softBg: '#faf5ff', icon: '🧸' },
];

export const NOUN_SORTING_CARDS = [
  // People
  { id: 'c-teacher',  word: 'Teacher',  emoji: '👩‍🏫', basket: 'people' },
  { id: 'c-doctor',   word: 'Doctor',   emoji: '👨‍⚕️', basket: 'people' },
  { id: 'c-girl',     word: 'Girl',     emoji: '👧',    basket: 'people' },
  // Places
  { id: 'c-school',   word: 'School',   emoji: '🏫', basket: 'places' },
  { id: 'c-park',     word: 'Park',     emoji: '🌳', basket: 'places' },
  { id: 'c-library',  word: 'Library',  emoji: '📚', basket: 'places' },
  // Animals
  { id: 'c-rabbit',   word: 'Rabbit',   emoji: '🐰', basket: 'animals' },
  { id: 'c-dog',      word: 'Dog',      emoji: '🐶', basket: 'animals' },
  { id: 'c-elephant', word: 'Elephant', emoji: '🐘', basket: 'animals' },
  // Things
  { id: 'c-pencil',   word: 'Pencil',   emoji: '✏️', basket: 'things' },
  { id: 'c-ball',     word: 'Ball',     emoji: '⚽', basket: 'things' },
  { id: 'c-chair',    word: 'Chair',    emoji: '🪑', basket: 'things' },
];

export const NOUN_SORTING_HINTS = {
  people:  'Is it a person — someone with a name?',
  places:  'Is it a place where you go?',
  animals: 'Is it an animal?',
  things:  'Is it an object you can see or touch?',
};

/* --- Noun or Not? — 8 rounds, deliberately mixed --- */

export const NOUN_OR_NOT_ROUNDS = [
  { word: 'School',    isNoun: true,  reason: 'School names a place — a noun.' },
  { word: 'Beautiful', isNoun: false, reason: 'Beautiful describes something — not a naming word.' },
  { word: 'Dog',       isNoun: true,  reason: 'Dog names an animal — a noun.' },
  { word: 'Run',       isNoun: false, reason: 'Run is an action — not a naming word.' },
  { word: 'Pencil',    isNoun: true,  reason: 'Pencil names a thing — a noun.' },
  { word: 'Slowly',    isNoun: false, reason: 'Slowly tells us how — not a noun.' },
  { word: 'Doctor',    isNoun: true,  reason: 'Doctor names a person — a noun.' },
  { word: 'Happy',     isNoun: false, reason: 'Happy is a feeling word — not a noun.' },
];
