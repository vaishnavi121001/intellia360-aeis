/**
 * SortingBasket — a large drop zone on the Noun Sorting Garden game.
 * Supports click-to-drop (primary), drag-and-drop (desktop enhancement).
 *
 * Props:
 *   basket: { id, title, color, softBg, icon }
 *   items: PictureWordCard[] that have been dropped here
 *   onDrop: (basketId) => void       — called when learner taps "Drop here"
 *   onRemove: (cardId) => void       — called when learner moves a card out
 *   ready: boolean                   — a card is selected and ready to drop
 */

import { PictureWordCard } from './PictureWordCard.jsx';

export function SortingBasket({ basket, items = [], onDrop, onRemove, ready }) {
  return (
    <div className="noun-basket" style={{ ['--basket-color']: basket.color, background: basket.softBg }}>
      <div className="noun-basket-head" style={{ color: basket.color }}>
        <span className="noun-basket-icon" aria-hidden>{basket.icon}</span>
        <span className="noun-basket-title">{basket.title}</span>
        <span className="noun-basket-count">{items.length}</span>
      </div>

      <div className="noun-basket-area" aria-live="polite">
        {items.length === 0 && !ready && (
          <p className="noun-basket-empty">Empty basket — add cards here.</p>
        )}
        {items.map((c) => (
          <PictureWordCard key={c.id} card={c} state="placed" onClick={() => onRemove(c.id)} />
        ))}
      </div>

      {ready && (
        <button
          type="button"
          onClick={() => onDrop(basket.id)}
          className="noun-basket-drop"
          style={{ background: basket.color }}
        >
          Drop here
        </button>
      )}
    </div>
  );
}
