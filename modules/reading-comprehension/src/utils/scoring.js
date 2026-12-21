/**
 * Pure scoring & progress helpers (tested in scripts/run_tests.js).
 */

export function scoreAssessment(items = [], answersById = {}) {
  const results = items.map((item) => {
    const picked = answersById[item.id] ?? '';
    const isCorrect =
      typeof item.correctOptionId === 'string' &&
      picked.trim().toLowerCase() === item.correctOptionId.trim().toLowerCase();
    return {
      questionId: item.id,
      subtopicId: item.subtopicId,
      isCorrect,
      studentAnswer: picked,
      correctOptionId: item.correctOptionId,
      explanation: item.explanation,
    };
  });

  const correct = results.filter((r) => r.isCorrect).length;
  const total = results.length;
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

  return { correct, total, percentage, results };
}

export function getResultBand(percentage) {
  if (percentage >= 80) {
    return { label: 'Star Reader!', badge: '🌟', tone: 'success', message: 'You read carefully and found strong clues in every text!' };
  }
  if (percentage >= 60) {
    return { label: 'Good Detective Work!', badge: '👍', tone: 'success', message: 'Well done! Check the tricky clues below to get even stronger.' };
  }
  if (percentage >= 40) {
    return { label: 'Keep Practising!', badge: '💪', tone: 'retry', message: 'You are getting better! Review the clues below and have another try.' };
  }
  return { label: 'Let Us Review Together', badge: '📖', tone: 'retry', message: 'Good try! Look through the guided lessons and try the check again.' };
}

export function summarizeStrengths(results = [], subtopics = []) {
  const bySubtopic = new Map();
  for (const r of results) {
    if (!bySubtopic.has(r.subtopicId)) {
      bySubtopic.set(r.subtopicId, { right: 0, total: 0 });
    }
    const rec = bySubtopic.get(r.subtopicId);
    rec.total += 1;
    if (r.isCorrect) rec.right += 1;
  }

  const strong = [];
  const review = [];
  for (const [subId, counts] of bySubtopic.entries()) {
    const info = subtopics.find((s) => s.id === subId);
    const title = info ? info.title : subId;
    if (counts.right === counts.total) strong.push(title);
    else review.push({ id: subId, title });
  }
  return { strong, review };
}
