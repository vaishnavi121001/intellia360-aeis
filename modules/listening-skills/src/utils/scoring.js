/**
 * Pure scoring, shuffling, and answer validation helpers.
 */

export function shuffleItems(list = []) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function checkOptionAnswer(selectedId, expectedId) {
  if (!selectedId || !expectedId) return false;
  return String(selectedId).trim().toLowerCase() === String(expectedId).trim().toLowerCase();
}

export function normalizeTextAnswer(text) {
  if (typeof text !== 'string') return '';
  return text
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:'"()]/g, '')
    .replace(/\s+/g, ' ');
}

export function checkTypedAnswer(inputText, expectedOrList) {
  const cleanInput = normalizeTextAnswer(inputText);
  if (!cleanInput) return false;
  const accepted = Array.isArray(expectedOrList) ? expectedOrList : [expectedOrList];
  return accepted.some((candidate) => normalizeTextAnswer(String(candidate)) === cleanInput);
}

export function checkOrderSequence(currentIds = [], expectedIds = []) {
  if (currentIds.length !== expectedIds.length) return false;
  return expectedIds.every((id, idx) => currentIds[idx] === id);
}

export function scoreAssessment(items = [], answersById = {}) {
  const results = items.map((item) => {
    const rawAnswer = answersById[item.id] ?? '';
    let isCorrect = false;

    if (item.questionType === 'typed-note' || item.acceptedAnswers) {
      isCorrect = checkTypedAnswer(
        String(rawAnswer),
        item.acceptedAnswers || item.correctAnswer
      );
    } else {
      isCorrect = checkOptionAnswer(rawAnswer, item.correctAnswer);
    }

    return {
      questionId: item.id,
      objective: item.objective,
      isCorrect,
      studentAnswer: rawAnswer,
      correctAnswer: item.correctAnswer,
      explanation: item.explanation,
      transcript: item.transcript || '',
    };
  });

  const correct = results.filter((r) => r.isCorrect).length;
  const total = results.length;
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

  return { correct, total, percentage, results };
}

export function getResultBand(percentage) {
  if (percentage >= 80) {
    return {
      label: 'Super Listener!',
      badge: '🌟',
      tone: 'success',
      message: 'Amazing listening! You caught the important clues clearly.',
    };
  }
  if (percentage >= 60) {
    return {
      label: 'Good Listening Work!',
      badge: '👍',
      tone: 'success',
      message: 'Well done! Listen again to any tricky questions below to grow even stronger.',
    };
  }
  if (percentage >= 40) {
    return {
      label: 'Keep Listening!',
      badge: '💪',
      tone: 'retry',
      message: 'You are improving! Review the explanations below and try the check again.',
    };
  }
  return {
    label: 'Let Us Listen Together',
    badge: '🎧',
    tone: 'retry',
    message: 'Good try! Replay the audio clues in the lesson and have another go.',
  };
}

export function summarizeAreas(results = []) {
  const byObjective = new Map();
  for (const r of results) {
    const obj = r.objective || 'Listening Skill';
    if (!byObjective.has(obj)) {
      byObjective.set(obj, { right: 0, total: 0 });
    }
    const rec = byObjective.get(obj);
    rec.total += 1;
    if (r.isCorrect) rec.right += 1;
  }

  const strengths = [];
  const improve = [];
  for (const [objective, counts] of byObjective.entries()) {
    if (counts.right === counts.total) {
      strengths.push(objective);
    } else {
      improve.push(objective);
    }
  }
  return { strengths, improve };
}
