export const MODULE_META = {
  id: 'AEIS-GRAMMAR-12',
  brand: 'Intellia360 · English',
  eyebrow: 'AEIS PREPARATION',
  heroEyebrow: 'AEIS Preparation · English Grammar',
  title: 'Grammar Explorer',
  subtitle: 'AEIS PREPARATION',
  tagline: 'Hello Explorer! I am Pip the Owl. Join me to master all 12 English grammar lessons step by step!',
};

export const STAGES = [
  { id: 'welcome', hash: 'welcome', label: 'Home', icon: 'home' },
  { id: 'lessons', hash: 'lessons', label: 'All Lessons', icon: 'book' },
  { id: 'missions', hash: 'missions', label: 'Missions', icon: 'spark' },
  { id: 'practice', hash: 'practise', label: 'Exam Practise', icon: 'compass' },
  { id: 'quiz', hash: 'exam', label: 'Exam', icon: 'check' },
  { id: 'results', hash: 'results', label: 'Results', icon: 'chart' },
  { id: 'finish', hash: 'finish', label: 'Badge', icon: 'badge' },
];

// Unique pastel theme colours matching the Intellia360 syllabus cards (1–12)
export const CARD_THEMES = [
  { accent: '#4f46e5', border: '#c7d2fe', bg: '#eef2ff', badge: 'linear-gradient(135deg,#3730a3,#6366f1)' },
  { accent: '#1d4ed8', border: '#bfdbfe', bg: '#eff6ff', badge: 'linear-gradient(135deg,#1e3a8a,#2563eb)' },
  { accent: '#7c3aed', border: '#ddd6fe', bg: '#f5f3ff', badge: 'linear-gradient(135deg,#5b21b6,#8b5cf6)' },
  { accent: '#0284c7', border: '#bae6fd', bg: '#f0f9ff', badge: 'linear-gradient(135deg,#075985,#0284c7)' },
  { accent: '#b45309', border: '#fde68a', bg: '#fffbeb', badge: 'linear-gradient(135deg,#92400e,#d97706)' },
  { accent: '#0f766e', border: '#99f6e4', bg: '#f0fdfa', badge: 'linear-gradient(135deg,#115e59,#0d9488)' },
  { accent: '#be185d', border: '#fbcfe8', bg: '#fdf2f8', badge: 'linear-gradient(135deg,#9d174d,#ec4899)' },
  { accent: '#4338ca', border: '#c7d2fe', bg: '#f3f2ff', badge: 'linear-gradient(135deg,#312e81,#6366f1)' },
  { accent: '#047857', border: '#a7f3d0', bg: '#ecfdf5', badge: 'linear-gradient(135deg,#065f46,#10b981)' },
  { accent: '#c2410c', border: '#fed7aa', bg: '#fff7ed', badge: 'linear-gradient(135deg,#9a3412,#f97316)' },
  { accent: '#6d28d9', border: '#ddd6fe', bg: '#f5f3ff', badge: 'linear-gradient(135deg,#4c1d95,#7c3aed)' },
  { accent: '#0369a1', border: '#bae6fd', bg: '#f0f9ff', badge: 'linear-gradient(135deg,#0c4a6e,#0ea5e9)' },
];

export const CORE_TOPICS = [
  { id: 'noun', num: 1, phase: 'Word Builders', title: 'Noun', summary: 'Meaning, 5 types, gender, singular & plural.', skillPill: 'Naming Words', icon: 'tag', image: './assets/park-scene.jpg' },
  { id: 'pronoun', num: 2, phase: 'Word Builders', title: 'Pronoun', summary: 'Personal, possessive & demonstrative pronouns.', skillPill: 'Swap Words', icon: 'user', image: './assets/pronouns-scene.jpg' },
  { id: 'verb', num: 3, phase: 'Word Builders', title: 'Verb', summary: 'Action verbs, main verbs & helping verbs.', skillPill: 'Action Words', icon: 'bolt', image: './assets/picnic-scene.jpg' },
  { id: 'adjective', num: 4, phase: 'Describing Words', title: 'Adjective', summary: 'Quality, quantity & number describing words.', skillPill: 'Describing', icon: 'spark', image: './assets/compare-scene.jpg' },
  { id: 'adverb', num: 5, phase: 'Describing Words', title: 'Adverb', summary: 'Manner (how), time (when) & place (where).', skillPill: 'How & When', icon: 'dial', image: './assets/classroom-scene.jpg' },
  { id: 'articles', num: 6, phase: 'Connecting Words', title: 'Articles', summary: 'A, an, the and simple usage rules.', skillPill: 'A · An · The', icon: 'book', image: './assets/market-scene.jpg' },
  { id: 'preposition', num: 7, phase: 'Connecting Words', title: 'Preposition', summary: 'Place, time & direction words.', skillPill: 'Place & Time', icon: 'pin', image: './assets/prepositions-scene.jpg' },
  { id: 'conjunction', num: 8, phase: 'Connecting Words', title: 'Conjunction', summary: 'And, but, or, because & so.', skillPill: 'Joining Words', icon: 'link', image: './assets/hero-grammar.jpg' },
  { id: 'tenses', num: 9, phase: 'Sentence Mastery', title: 'Tenses', summary: 'Present, past & future basic patterns.', skillPill: 'Time Machine', icon: 'clock', image: './assets/park-scene.jpg' },
  { id: 'sentences', num: 10, phase: 'Sentence Mastery', title: 'Sentences', summary: 'Meaning, 4 types & sentence formation.', skillPill: '4 Types', icon: 'compass', image: './assets/classroom-scene.jpg' },
  { id: 'subject-predicate', num: 11, phase: 'Sentence Mastery', title: 'Subject & Predicate', summary: 'Meaning & how to spot both parts.', skillPill: 'Two Parts', icon: 'scale', image: './assets/picnic-scene.jpg' },
  { id: 'punctuation', num: 12, phase: 'Sentence Mastery', title: 'Punctuation', summary: 'Capitals, full stop, comma, ? and ! marks.', skillPill: 'Smart Marks', icon: 'check', image: './assets/hero-grammar.jpg' },
];
