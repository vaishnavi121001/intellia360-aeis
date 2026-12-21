export function toSpokenText(text) {
  if (typeof text !== 'string') return '';
  return text
    .replace(/\bWH\b/g, 'W H')
    .replace(/a\.m\./gi, 'A M')
    .replace(/p\.m\./gi, 'P M')
    .replace(/"([^"]*)"/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}
