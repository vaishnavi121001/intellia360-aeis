import { useState } from 'react';
import './GameComponents.css';

export default function MatchPairsGame({ prompt, pairs, onComplete }) {
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [matched, setMatched] = useState([]);
  const [feedback, setFeedback] = useState('');

  const handleRightClick = (pair) => {
    if (!selectedLeft) {
      setFeedback('Tap an item on the left first!');
      return;
    }
    if (selectedLeft.id === pair.id) {
      const nextMatched = matched.includes(pair.id) ? matched : [...matched, pair.id];
      setMatched(nextMatched);
      setSelectedLeft(null);
      setFeedback(`Great match! ${pair.left} → ${pair.right}`);
      if (nextMatched.length === pairs.length && onComplete) {
        onComplete();
      }
    } else {
      setFeedback('Not a match yet — try another pair!');
    }
  };

  const rightList = [...pairs].reverse();

  return (
    <div className="game-card game-card--stack">
      <div className="match-header">
        <h3 className="game-card__prompt">{prompt}</h3>
        <span className="match-counter">
          {matched.length} / {pairs.length} matched
        </span>
      </div>

      <div className="match-grid">
        <div className="match-col">
          {pairs.map((p) => {
            const isMatched = matched.includes(p.id);
            const isSelected = selectedLeft?.id === p.id;
            return (
              <button
                key={`l-${p.id}`}
                type="button"
                disabled={isMatched}
                className={`match-item ${isSelected ? 'is-selected' : ''} ${
                  isMatched ? 'is-matched' : ''
                }`}
                onClick={() => setSelectedLeft(p)}
              >
                {p.left}
              </button>
            );
          })}
        </div>

        <div className="match-col">
          {rightList.map((p) => {
            const isMatched = matched.includes(p.id);
            return (
              <button
                key={`r-${p.id}`}
                type="button"
                disabled={isMatched}
                className={`match-item ${isMatched ? 'is-matched' : ''}`}
                onClick={() => handleRightClick(p)}
              >
                {p.right}
              </button>
            );
          })}
        </div>
      </div>

      {feedback && (
        <p
          className={`game-feedback ${
            matched.length === pairs.length ? 'game-feedback--correct' : ''
          }`}
          role="status"
        >
          {feedback}
        </p>
      )}
    </div>
  );
}
