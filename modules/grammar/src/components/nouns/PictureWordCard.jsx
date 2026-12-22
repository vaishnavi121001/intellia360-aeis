/**
 * PictureWordCard — one draggable/tappable card in the Noun Sorting Garden.
 * Shows an illustration (emoji) + word label. Selected / correct / wrong
 * states are visually distinct and never rely on colour alone.
 */

import { Check, X } from 'lucide-react';

export function PictureWordCard({ card, state = 'idle', onClick, disabled }) {
  // state: 'idle' | 'selected' | 'placed' | 'wrong'
  const colors = {
    idle:     { border: '#e7e3f3', bg: '#fff',    fg: '#1b1238' },
    selected: { border: '#6a3cf0', bg: '#f5f0ff', fg: '#4b3f85' },
    placed:   { border: '#10b981', bg: '#ecfdf5', fg: '#065f46' },
    wrong:    { border: '#fb7185', bg: '#fef2f2', fg: '#9f1239' },
  }[state];

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={`${card.word} card`}
      className="noun-picture-card"
      style={{
        border: `2.5px solid ${colors.border}`,
        background: colors.bg,
        color: colors.fg,
        opacity: disabled && state !== 'placed' ? 0.4 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
    >
      <span className="noun-picture-emoji" aria-hidden>{card.emoji}</span>
      <span className="noun-picture-word">{card.word}</span>
      {state === 'placed' && <Check size={14} aria-hidden style={{ color: '#10b981' }} />}
      {state === 'wrong'  && <X     size={14} aria-hidden style={{ color: '#fb7185' }} />}
    </button>
  );
}
