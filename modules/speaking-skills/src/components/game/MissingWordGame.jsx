import { useState } from 'react';
import './GameComponents.css';

export default function MissingWordGame({
  prompt,
  sentenceBefore,
  sentenceAfter = '',
  options,
  correctOption,
  explanation,
  image,
  onComplete,
}) {
  const [selected, setSelected] = useState(null);
  const isCorrect = selected === correctOption;

  const handleSelect = (opt) => {
    setSelected(opt);
    if (opt === correctOption && onComplete) {
      onComplete();
    }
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

        <div className="puzzle-sentence">
          <span>{sentenceBefore}</span>
          <span
            className={`puzzle-blank ${selected ? (isCorrect ? 'is-correct' : 'is-wrong') : ''}`}
          >
            {selected || '_____'}
          </span>
          <span>{sentenceAfter}</span>
        </div>

        <div className="word-pool">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              className={`word-tile ${
                selected === opt ? (opt === correctOption ? 'is-correct' : 'is-wrong') : ''
              }`}
              onClick={() => handleSelect(opt)}
            >
              {opt}
            </button>
          ))}
        </div>

        {selected && (
          <p
            className={`game-feedback ${
              isCorrect ? 'game-feedback--correct' : 'game-feedback--wrong'
            }`}
            role="status"
          >
            {isCorrect
              ? explanation || 'Spot on! You found the missing word!'
              : 'Not quite — try another word!'}
          </p>
        )}
      </div>
    </div>
  );
}
