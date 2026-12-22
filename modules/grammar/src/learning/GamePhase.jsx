/**
 * Phase 4 — Play & Practise
 * Hosts the primary Noun Sorting Garden game and the Noun or Not mini-game.
 * The phase is marked complete when BOTH are finished.
 */

import { useState } from 'react';
import { NounSortingGarden } from '../activities/NounSortingGarden.jsx';
import { NounOrNotGame } from '../activities/NounOrNotGame.jsx';

export function GamePhase({ onPhaseComplete, color }) {
  const [sortedDone, setSortedDone] = useState(false);
  const [notGameDone, setNotGameDone] = useState(false);

  const handleSortComplete = () => {
    setSortedDone(true);
    if (notGameDone) onPhaseComplete?.();
  };
  const handleGameComplete = () => {
    setNotGameDone(true);
    if (sortedDone) onPhaseComplete?.();
  };

  return (
    <div>
      <p className="lp-step-instruction">
        <strong>Game time!</strong> First, sort the cards into the four baskets.
      </p>

      <section aria-labelledby="noun-garden-title" style={{ marginBottom: 32 }}>
        <h3 id="noun-garden-title" style={{ fontSize: 18, fontWeight: 800, color: '#1b1238', margin: '0 0 12px' }}>
          🌱 Noun Sorting Garden
        </h3>
        <NounSortingGarden onComplete={handleSortComplete} />
      </section>

      {sortedDone && (
        <section aria-labelledby="noun-or-not-title" style={{ marginTop: 20 }}>
          <h3 id="noun-or-not-title" style={{ fontSize: 18, fontWeight: 800, color: '#1b1238', margin: '0 0 12px' }}>
            🎯 Noun or Not? (8 rounds)
          </h3>
          <NounOrNotGame onComplete={handleGameComplete} />
        </section>
      )}

      {sortedDone && notGameDone && (
        <div style={{
          marginTop: 24, padding: 18, textAlign: 'center',
          background: '#ecfdf5', border: '1.5px solid #a7f3d0', color: '#065f46',
          borderRadius: 16, fontWeight: 700,
        }}>
          🏆 Both games complete! Tap <strong>Next</strong> for the Challenge.
        </div>
      )}
    </div>
  );
}
