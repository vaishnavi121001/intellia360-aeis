/**
 * Phase 2 — Understand
 * Shows the 4 noun categories as big colourful cards. Tapping a card
 * animates its examples. A "Noun or Not?" concept demo closes the phase.
 */

import { useEffect, useState } from 'react';
import { NOUN_CATEGORIES, NOUN_OR_NOT_DEMO } from '../data/nounLearningData.js';
import { CategoryCard } from '../components/nouns/CategoryCard.jsx';

export function ConceptPhase({ onPhaseComplete }) {
  const [opened, setOpened] = useState([]);  // categoryIds the child has looked at

  useEffect(() => {
    // The child "understands" once they've opened all four category cards.
    if (opened.length === NOUN_CATEGORIES.length) onPhaseComplete?.();
  }, [opened.length, onPhaseComplete]);

  const open = (id) => { setOpened((o) => (o.includes(id) ? o : [...o, id])); };

  return (
    <div>
      <p className="lp-step-instruction">
        A <strong>noun</strong> is a <strong>naming word</strong>. Tap each basket to meet some nouns.
      </p>

      <div className="noun-categories">
        {NOUN_CATEGORIES.map((c) => (
          <CategoryCard key={c.id} category={c}
            selected={opened.includes(c.id)}
            onSelect={() => open(c.id)}
          />
        ))}
      </div>

      <p style={{ textAlign: 'center', marginTop: 20, fontSize: 12, color: '#6b6886' }}>
        {opened.length < NOUN_CATEGORIES.length
          ? `Opened ${opened.length} / ${NOUN_CATEGORIES.length} baskets — tap the rest to continue.`
          : '✓ You met all four noun families!'}
      </p>

      {opened.length === NOUN_CATEGORIES.length && (
        <div style={{ marginTop: 24 }}>
          <h3 style={{ fontSize: 17, fontWeight: 800, color: '#1b1238', margin: '0 0 6px' }}>Noun or not?</h3>
          <p style={{ fontSize: 13, color: '#5d5878', margin: '0 0 10px' }}>
            Green = noun. Pink = not a naming word.
          </p>
          <div className="noun-demo-grid">
            {NOUN_OR_NOT_DEMO.map((w) => (
              <div key={w.word} className={`noun-demo-item ${w.isNoun ? 'is-noun' : 'not-noun'}`}>
                {w.word}
                <small>{w.reason}</small>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
