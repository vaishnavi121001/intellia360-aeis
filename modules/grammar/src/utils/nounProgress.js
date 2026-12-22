/**
 * LocalStorage helpers for the Nouns pilot.
 *
 * Isolated from the rest of the grammar app's progress key so resetting
 * Nouns never clobbers the other 11 lessons (spec §12).
 */

const KEY = 'grammar-nouns-pilot-v1';

const DEFAULT = {
  phasesCompleted: [],
  discoveredHotspots: [],
  sortedCards: [],
  nounOrNotScore: 0,
  nounOrNotTotal: 0,
  challengeScore: null,      // { correct, total, percentage, dateIso }
  challengeAttempts: 0,
  lessonCompleted: false,
};

export function loadNounProgress() {
  if (typeof window === 'undefined') return { ...DEFAULT };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT, ...parsed };
  } catch {
    return { ...DEFAULT };
  }
}

export function saveNounProgress(update) {
  if (typeof window === 'undefined') return;
  try {
    const current = loadNounProgress();
    window.localStorage.setItem(KEY, JSON.stringify({ ...current, ...update }));
  } catch {
    // ignore (private mode, quota, etc.)
  }
}

export function resetNounProgress() {
  if (typeof window === 'undefined') return;
  try { window.localStorage.removeItem(KEY); } catch {}
}

export function markPhaseComplete(phaseId) {
  const p = loadNounProgress();
  if (!p.phasesCompleted.includes(phaseId)) {
    saveNounProgress({ phasesCompleted: [...p.phasesCompleted, phaseId] });
  }
}

export function recordHotspot(id) {
  const p = loadNounProgress();
  if (!p.discoveredHotspots.includes(id)) {
    saveNounProgress({ discoveredHotspots: [...p.discoveredHotspots, id] });
  }
}

export function recordSortedCard(id) {
  const p = loadNounProgress();
  if (!p.sortedCards.includes(id)) {
    saveNounProgress({ sortedCards: [...p.sortedCards, id] });
  }
}

export function recordNounOrNotResult(correct, total) {
  saveNounProgress({ nounOrNotScore: correct, nounOrNotTotal: total });
}

export function recordChallenge(correct, total) {
  const p = loadNounProgress();
  saveNounProgress({
    challengeScore: {
      correct, total,
      percentage: Math.round((correct / total) * 100),
      dateIso: new Date().toISOString(),
    },
    challengeAttempts: p.challengeAttempts + 1,
  });
}

export function markLessonCompleted() {
  saveNounProgress({ lessonCompleted: true });
}
