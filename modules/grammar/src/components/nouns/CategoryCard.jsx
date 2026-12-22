/**
 * CategoryCard — a large, colourful tile used in Phase 2 to represent
 * one of the four noun categories. Children tap a card to see animated
 * examples.
 *
 * Props:
 *   category: { id, title, color, softBg, icon, tagline, examples: [{ word, emoji }] }
 *   selected: boolean
 *   onSelect: () => void
 */

export function CategoryCard({ category, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`${category.title} — ${category.tagline}`}
      className="noun-category-card"
      style={{
        ['--cat-color']: category.color,
        ['--cat-bg']: category.softBg,
        borderColor: selected ? category.color : '#e7e3f3',
        transform: selected ? 'translateY(-3px) scale(1.02)' : 'none',
      }}
    >
      <span className="noun-category-head" style={{ background: `linear-gradient(135deg, ${category.color} 0%, ${category.color}cc 100%)` }}>
        <span className="noun-category-icon" aria-hidden>{category.icon}</span>
        <span className="noun-category-title">{category.title}</span>
      </span>
      <span className="noun-category-body">
        <span className="noun-category-tag">{category.tagline}</span>
        <span className="noun-category-examples">
          {category.examples.map((ex) => (
            <span key={ex.id} className={`noun-category-chip${selected ? ' is-wake' : ''}`}>
              <span aria-hidden>{ex.emoji}</span>
              <span>{ex.word}</span>
            </span>
          ))}
        </span>
      </span>
    </button>
  );
}
