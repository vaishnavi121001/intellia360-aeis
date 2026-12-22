export const MODULE_META = {
  id: 'P2-WRITING-12',
  brand: 'Intellia360 · English',
  eyebrow: 'AEIS PREPARATION',
  heroEyebrow: 'AEIS Preparation · Writing Skills',
  title: 'Writing Explorer',
  subtitle: 'AEIS PREPARATION',
  tagline: 'Hello Explorer! I am Pip the Owl. Join me to master all 12 Primary 2 writing skills step by step!',
};

export const STAGES = [
  { id: 'welcome', hash: 'welcome', label: 'Home', icon: 'home' },
  { id: 'lessons', hash: 'lessons', label: 'All Lessons', icon: 'book' },
  { id: 'practice', hash: 'practise', label: 'Exam Practise', icon: 'compass' },
  { id: 'challenge', hash: 'challenge', label: 'Challenge', icon: 'spark' },
  { id: 'quiz', hash: 'exam', label: 'Exam', icon: 'check' },
  { id: 'results', hash: 'results', label: 'Results', icon: 'chart' },
  { id: 'finish', hash: 'finish', label: 'Badge', icon: 'badge' },
];

// Unique pastel theme colours matching the Intellia360 Explorer syllabus cards (1–12)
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
  { id: 'sentence-construction', code: 'W-01', num: 1, phase: 'Building Sentences', title: 'Sentence Construction', summary: 'Put words in order to build clear sentences.', skillPill: 'Word Order', icon: 'link', image: './assets/classroom-scene.jpg' },
  { id: 'completing-sentences', code: 'W-02', num: 2, phase: 'Building Sentences', title: 'Completing Sentences', summary: 'Finish sentences using picture and word clues.', skillPill: 'Fill & Finish', icon: 'check', image: './assets/park-scene.jpg' },
  { id: 'describing-pictures', code: 'W-03', num: 3, phase: 'Building Sentences', title: 'Describing Pictures', summary: 'Use who, what and where to describe a scene.', skillPill: 'Who · What · Where', icon: 'compass', image: './assets/picnic-scene.jpg' },
  { id: 'writing-short-paragraphs', code: 'W-04', num: 4, phase: 'Structured Writing', title: 'Writing Short Paragraphs', summary: 'Write 3 to 5 sentences with opening and ending.', skillPill: '3–5 Sentences', icon: 'book', image: './assets/hero-writing.jpg' },
  { id: 'writing-informal-emails', code: 'W-05', num: 5, phase: 'Structured Writing', title: 'Writing Informal Emails', summary: 'Order and fill friendly email parts neatly.', skillPill: 'Email Parts', icon: 'tag', image: './assets/writing-desk-scene.jpg' },
  { id: 'writing-messages-notes', code: 'W-06', num: 6, phase: 'Structured Writing', title: 'Writing Messages & Notes', summary: 'Pick key facts and write short, clear notes.', skillPill: 'Short Notes', icon: 'pin', image: './assets/market-scene.jpg' },
  { id: 'describing-people-places', code: 'W-07', num: 7, phase: 'Creative & Real Life', title: 'Describing People & Places', summary: 'Share look, feeling and detail words from cards.', skillPill: 'People & Places', icon: 'user', image: './assets/pronouns-scene.jpg' },
  { id: 'daily-routines', code: 'W-08', num: 8, phase: 'Creative & Real Life', title: 'Writing About Daily Routines', summary: 'Use clock times and present simple in order.', skillPill: 'Daily Order', icon: 'clock', image: './assets/routine-scene.jpg' },
  { id: 'personal-experiences', code: 'W-09', num: 9, phase: 'Creative & Real Life', title: 'Personal Experiences', summary: 'Write about past events, places and feelings.', skillPill: 'Past Events', icon: 'spark', image: './assets/park-scene.jpg' },
  { id: 'picture-stories', code: 'W-10', num: 10, phase: 'Stories & Polishing', title: 'Picture-Based Story Writing', summary: 'Order pictures into beginning, middle and end.', skillPill: 'Story Frames', icon: 'dial', image: './assets/picnic-scene.jpg' },
  { id: 'spelling-punctuation', code: 'W-11', num: 11, phase: 'Stories & Polishing', title: 'Basic Spelling & Punctuation', summary: 'Proofread notes for capitals, stops and spelling.', skillPill: 'Proofread', icon: 'scale', image: './assets/compare-scene.jpg' },
  { id: 'vocabulary-connectors', code: 'W-12', num: 12, phase: 'Stories & Polishing', title: 'Vocabulary & Connectors', summary: 'Upgrade plain sentences with vivid words and linkers.', skillPill: 'Better Words', icon: 'bolt', image: './assets/prepositions-scene.jpg' },
];
