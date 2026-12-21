/**
 * Answer matching utilities for typed inputs, option IDs, and sequences.
 */

export function checkOptionAnswer(selectedId, expectedId) {
  if (!selectedId || !expectedId) return false;
  return String(selectedId).trim().toLowerCase() === String(expectedId).trim().toLowerCase();
}

export function checkTypedAnswer(inputText, expectedText) {
  if (typeof inputText !== 'string' || typeof expectedText !== 'string') return false;
  const normalize = (s) => s.trim().replace(/\s+/g, ' ').toLowerCase();
  return normalize(inputText) === normalize(expectedText);
}

export function checkOrderSequence(currentIds = [], expectedIds = []) {
  if (currentIds.length !== expectedIds.length) return false;
  return expectedIds.every((id, idx) => currentIds[idx] === id);
}
