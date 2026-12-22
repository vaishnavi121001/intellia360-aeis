export const LESSON_PHASES = [
  { id: 'introduction', num: 1, label: 'Introduction' },
  { id: 'story', num: 2, label: 'Story' },
  { id: 'practice', num: 3, label: 'Practice' },
];

export const LESSON_PHASE_IDS = LESSON_PHASES.map((p) => p.id);

const STORAGE_KEY = 'intellia360_p2_listening_v2';

export function createDefaultLessonProgress() {
  return {
    status: 'not_started', // 'not_started' | 'in_progress' | 'completed'
    currentPhase: 'introduction',
    completedPhases: [],
    introDone: false,
    storyDone: false,
    practiceSolved: {},
    badgeEarned: false,
  };
}

export function createDefaultProgress() {
  return {
    view: 'welcome', // 'welcome' | 'objectives' | 'dashboard' | 'lesson' | 'results'
    activeLessonId: null,
    audioMuted: false,
    lessons: {},
  };
}

export function getLessonProgress(progress, lessonId) {
  const existing = progress?.lessons?.[lessonId];
  return {
    ...createDefaultLessonProgress(),
    ...(existing || {}),
  };
}

export function loadProgress() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return createDefaultProgress();
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw);
    const base = { ...createDefaultProgress(), ...parsed };
    if (!['welcome', 'objectives', 'dashboard', 'lesson', 'results', 'missions'].includes(base.view)) {
      base.view = 'welcome';
    }
    return base;
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(state) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Graceful no-op when storage is unavailable
  }
}

export function clearProgress() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Graceful no-op
  }
  return createDefaultProgress();
}

export function getStatusLabel(status) {
  if (status === 'completed') return 'Completed';
  if (status === 'in_progress') return 'In Progress';
  return 'Not Started';
}
