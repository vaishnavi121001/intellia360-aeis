import { useState } from 'react';
import './GameComponents.css';

export default function SentenceBuilderGame({
  prompt,
  words,
  target,
  hint,
  image,
  onComplete,
}) {
  const [pool, setPool] = useState(() =>
    words.map((text, idx) => ({ id: `${idx}-${text}`, text }))
  );
  const [placed, setPlaced] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | correct | wrong

  const moveToPlaced = (item) => {
    setStatus('idle');
    setPool((prev) => prev.filter((w) => w.id !== item.id));
    setPlaced((prev) => [...prev, item]);
  };

  const moveToPool = (item) => {
    setStatus('idle');
    setPlaced((prev) => prev.filter((w) => w.id !== item.id));
    setPool((prev) => [...prev, item]);
  };

  const handleDropOnZone = (e) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    const item = pool.find((w) => w.id === id);
    if (item) moveToPlaced(item);
  };

  const handleCheck = () => {
    const attempt = placed.map((w) => w.text).join(' ').trim();
    if (attempt === target.trim()) {
      setStatus('correct');
      if (onComplete) onComplete();
    } else {
      setStatus('wrong');
    }
  };

  const handleReset = () => {
    setPool(words.map((text, idx) => ({ id: `${idx}-${text}`, text })));
    setPlaced([]);
    setStatus('idle');
  };

  return (
    <div className="game-card">
      {image && (
        <div className="game-card__media">
          <img src={image} alt={prompt} className="game-card__img" />
        </div>
      )}
      <div className="game-card__body">
        <h3 className="game-card__prompt">{prompt}</h3>

        <div
          className={`drop-zone ${status === 'correct' ? 'is-correct' : ''} ${
            status === 'wrong' ? 'is-wrong' : ''
          }`}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDropOnZone}
          aria-label="Sentence drop area"
        >
          {placed.length === 0 ? (
            <span className="drop-zone__placeholder">
              Drag or tap word tiles below to build your sentence
            </span>
          ) : (
            placed.map((item) => (
              <button
                key={item.id}
                type="button"
                className="word-tile word-tile--placed"
                onClick={() => moveToPool(item)}
                title="Tap to remove"
              >
                {item.text}
              </button>
            ))
          )}
        </div>

        <div className="word-pool" aria-label="Word bank">
          {pool.map((item) => (
            <button
              key={item.id}
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', item.id)}
              className="word-tile"
              onClick={() => moveToPlaced(item)}
            >
              {item.text}
            </button>
          ))}
        </div>

        <div className="game-card__actions">
          <button
            type="button"
            className="game-btn game-btn--primary"
            disabled={placed.length === 0}
            onClick={handleCheck}
          >
            Check Sentence
          </button>
          <button
            type="button"
            className="game-btn game-btn--secondary"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>

        {status === 'correct' && (
          <p className="game-feedback game-feedback--correct" role="status">
            Well done! &ldquo;{target}&rdquo;
          </p>
        )}
        {status === 'wrong' && (
          <p className="game-feedback game-feedback--wrong" role="status">
            Almost there! {hint || 'Try putting the words in a different order.'}
          </p>
        )}
      </div>
    </div>
  );
}
