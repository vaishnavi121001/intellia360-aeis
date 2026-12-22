export const STAGE_IDS = [
  'welcome',
  'objectives',
  'concept',
  'lessons',
  'explore',
  'missions',
  'practice',
  'games',
  'assessment',
  'results',
  'completion',
];

export const STAGES_META = [
  { id: 'welcome', num: 1, label: 'Welcome', icon: '👋' },
  { id: 'objectives', num: 2, label: 'Goals', icon: '🎯' },
  { id: 'concept', num: 3, label: 'Idea', icon: '💡' },
  { id: 'lessons', num: 4, label: 'Lessons', icon: '📖' },
  { id: 'explore', num: 5, label: 'Explore', icon: '🔍' },
  { id: 'practice', num: 6, label: 'Practise', icon: '✍️' },
  { id: 'games', num: 7, label: 'Games', icon: '🎮' },
  { id: 'assessment', num: 8, label: 'Check', icon: '📝' },
  { id: 'results', num: 9, label: 'Results', icon: '📊' },
  { id: 'completion', num: 10, label: 'Badge', icon: '🏅' },
];

const STORAGE_KEY = 'intellia_aeis_p2_reading_v1';

export function createDefaultProgress() {
  return {
    currentStage: 'welcome',
    visitedStages: ['welcome'],
    completedStages: [],
    completedLessons: [],
    lessonAssessments: {},  // { [subtopicId]: { correct, total, percentage } }
    completedExplore: [],
    practiceSolved: {},     // { [subtopicId]: { [questionId]: true } }
    gamesCompleted: [],     // ['detective-game', 'mailroom-game']
    assessmentScore: null,  // { correct, total, percentage, results }
    audioMuted: false,
  };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw);
    const base = { ...createDefaultProgress(), ...parsed };
    if (!STAGE_IDS.includes(base.currentStage)) base.currentStage = 'welcome';
    return base;
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Graceful no-op when storage is blocked
  }
}

export function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Safe fallback
  }
  return createDefaultProgress();
}
