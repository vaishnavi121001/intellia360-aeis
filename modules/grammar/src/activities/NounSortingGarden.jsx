/**
 * NounSortingGarden — Phase 4 primary game.
 * Children sort 12 picture cards into 4 baskets (People / Places /
 * Animals / Things). Tap-to-select + tap-to-drop is the primary input
 * so mobile works first. Drag-and-drop is an enhancement.
 */

import { useState, useEffect } from 'react';
import { NOUN_SORTING_BASKETS, NOUN_SORTING_CARDS, NOUN_SORTING_HINTS } from '../data/nounGameData.js';
import { PictureWordCard } from '../components/nouns/PictureWordCard.jsx';
import { SortingBasket } from '../components/nouns/SortingBasket.jsx';
import { GameFeedback } from '../components/nouns/GameFeedback.jsx';
import { recordSortedCard } from '../utils/nounProgress.js';

export function NounSortingGarden({ onComplete }) {
  // state.cardId -> basketId (null = still in pool)
  const [placements, setPlacements] = useState({});
  const [picked, setPicked] = useState(null);
  const [lastResult, setLastResult] = useState(null);  // { kind, message }

  const allPlaced = NOUN_SORTING_CARDS.every((c) => placements[c.id]);
  const score = NOUN_SORTING_CARDS.filter((c) => placements[c.id] === c.basket).length;

  useEffect(() => {
    if (allPlaced && score === NOUN_SORTING_CARDS.length) onComplete?.(score);
  }, [allPlaced, score, onComplete]);

  const place = (basketId) => {
    if (!picked) return;
    const card = NOUN_SORTING_CARDS.find((c) => c.id === picked);
    if (card.basket === basketId) {
      setPlacements((p) => ({ ...p, [card.id]: basketId }));
      recordSortedCard(card.id);
      setLastResult({ kind: 'success', message: `${card.word} belongs in ${capital(basketId)} — well done!` });
    } else {
      // Return to pool; show a useful hint tied to the basket.
      setLastResult({
        kind: 'retry',
        message: `${card.word} isn't in ${capital(basketId)}. ${NOUN_SORTING_HINTS[card.basket]}`,
      });
    }
    setPicked(null);
  };

  const remove = (cardId) => {
    setPlacements((p) => ({ ...p, [cardId]: null }));
    setLastResult(null);
  };

  const cardState = (cardId) => {
    if (picked === cardId) return 'selected';
    if (placements[cardId]) return 'placed';
    return 'idle';
  };

  const pool = NOUN_SORTING_CARDS.filter((c) => !placements[c.id]);

  return (
    <div>
      <p style={{ fontSize: 15, color: '#1b1238', margin: '0 0 12px', fontWeight: 600 }}>
        Tap a card, then tap the basket it belongs in.
      </p>

      <div className="noun-garden">
        <div className="noun-garden-cards">
          <p className="noun-garden-cards-head">Cards to sort ({pool.length} left)</p>
          <div className="noun-garden-card-pool">
            {pool.map((c) => (
              <PictureWordCard key={c.id} card={c} state={cardState(c.id)} onClick={() => setPicked(picked === c.id ? null : c.id)} />
            ))}
            {pool.length === 0 && (
              <p style={{ fontSize: 14, color: '#6b6886', margin: 0 }}>All cards placed!</p>
            )}
          </div>
        </div>

        <div className="noun-baskets">
          {NOUN_SORTING_BASKETS.map((b) => {
            const items = NOUN_SORTING_CARDS.filter((c) => placements[c.id] === b.id);
            return (
              <SortingBasket key={b.id} basket={b} items={items} onDrop={place} onRemove={remove} ready={!!picked} />
            );
          })}
        </div>
      </div>

      {lastResult && <GameFeedback state={lastResult.kind}>{lastResult.message}</GameFeedback>}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
        <span style={{ fontSize: 13, color: '#6b6886', fontWeight: 700 }}>
          Score: {score} / {NOUN_SORTING_CARDS.length}
        </span>
        {allPlaced && score === NOUN_SORTING_CARDS.length && (
          <span style={{ color: '#065f46', fontWeight: 800 }}>🌟 All sorted! Scroll down for the mini-game.</span>
        )}
      </div>
    </div>
  );
}

function capital(s) { return s[0].toUpperCase() + s.slice(1); }
