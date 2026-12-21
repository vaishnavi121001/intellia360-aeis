/**
 * Deterministic-capable Fisher-Yates shuffle returning a new array.
 * Answer validation always compares option IDs or values, never positions.
 */
export function shuffleItems(list = []) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
