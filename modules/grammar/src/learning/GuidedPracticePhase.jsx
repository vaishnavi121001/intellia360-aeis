/**
 * Phase 3 — Try Together
 * "Find the naming word" — a short sentence as word tiles. The child
 * taps the noun. Wrong taps give a hint and allow another try.
 */

import { useEffect, useState } from 'react';
import { GUIDED_SENTENCES } from '../data/nounLearningData.js';
import { GameFeedback } from '../components/nouns/GameFeedback.jsx';

export function GuidedPracticePhase({ onPhaseComplete, color }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [tried, setTried] = useState([]);
  const [done, setDone] = useState([]);  // sentence ids correctly answered

  const sentence = GUIDED_SENTENCES[idx];
  const isCorrect = picked === sentence.correctIdx;

  useEffect(() => {
    if (done.length === GUIDED_SENTENCES.length) onPhaseComplete?.();
  }, [done.length, onPhaseComplete]);

  const tap = (wi) => {
    if (isCorrect) return;
    setPicked(wi);
    if (wi === sentence.correctIdx) {
      setDone((d) => (d.includes(sentence.id) ? d : [...d, sentence.id]));
    } else {
      setTried((t) => (t.includes(wi) ? t : [...t, wi]));
    }
  };

  const next = () => {
    if (idx < GUIDED_SENTENCES.length - 1) {
      setIdx(idx + 1); setPicked(null); setTried([]);
    }
  };

  return (
    <div>
      <p className="lp-step-instruction">
        Sentence <strong>{idx + 1}</strong> of {GUIDED_SENTENCES.length} — tap the word that <strong>names something</strong>.
      </p>

      <div className="noun-word-row">
        {sentence.words.map((w, wi) => {
          const isRight = isCorrect && wi === sentence.correctIdx;
          const isWrong = tried.includes(wi);
          return (
            <button
              key={wi}
              type="button"
              className={`noun-word-tile${isRight ? ' is-correct' : ''}${isWrong && !isRight ? ' is-wrong' : ''}`}
              onClick={() => tap(wi)}
              disabled={isRight}
            >
              {w}
            </button>
          );
        })}
      </div>

      {picked != null && !isCorrect && (
        <GameFeedback state="hint">{sentence.hint}</GameFeedback>
      )}
      {isCorrect && (
        <GameFeedback state="success">{sentence.successReason}</GameFeedback>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
        {isCorrect && idx < GUIDED_SENTENCES.length - 1 && (
          <button type="button" className="lp-btn lp-btn-primary" style={{ background: color }} onClick={next}>
            Next sentence →
          </button>
        )}
        {isCorrect && idx === GUIDED_SENTENCES.length - 1 && (
          <span style={{ color: '#065f46', fontWeight: 700 }}>
            🎉 All {GUIDED_SENTENCES.length} sentences solved — tap <strong>Next</strong> for the game.
          </span>
        )}
      </div>
    </div>
  );
}
