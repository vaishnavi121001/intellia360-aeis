/**
 * NounOrNotGame — Phase 4 secondary mini-game.
 * 8 rounds, "IS A NOUN" vs "NOT A NOUN", with a short explanation after
 * each answer. No timer, no streak penalty.
 *
 * Deliberately generic — the component takes a `rounds` prop so it can
 * be re-used for other grammar topics later (Verb or Not, etc.).
 */

import { useState, useEffect, useMemo } from 'react';
import { NOUN_OR_NOT_ROUNDS } from '../data/nounGameData.js';
import { GameFeedback } from '../components/nouns/GameFeedback.jsx';
import { recordNounOrNotResult } from '../utils/nounProgress.js';

/** Controlled shuffle so ordering is stable per session. */
function shuffle(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function NounOrNotGame({ rounds = NOUN_OR_NOT_ROUNDS, label = 'Noun or not?', onComplete }) {
  const order = useMemo(() => shuffle(rounds), [rounds]);
  const [idx, setIdx] = useState(0);
  const [choice, setChoice] = useState(null);
  const [correct, setCorrect] = useState(0);
  const [history, setHistory] = useState([]);  // { word, chosen, wasCorrect }

  const round = order[idx];
  const done = idx >= order.length;
  const isCorrect = choice === null ? null : choice === round?.isNoun;

  useEffect(() => {
    if (done) {
      recordNounOrNotResult(correct, order.length);
      onComplete?.({ correct, total: order.length });
    }
  }, [done, correct, order.length, onComplete]);

  const pick = (guess) => {
    if (choice !== null) return;
    setChoice(guess);
    const ok = guess === round.isNoun;
    if (ok) setCorrect((c) => c + 1);
    setHistory((h) => [...h, { word: round.word, chosen: guess, wasCorrect: ok }]);
  };

  const next = () => { setChoice(null); setIdx(idx + 1); };

  if (done) {
    return (
      <div className="noun-or-not-card">
        <p style={{ fontSize: 13, color: '#6b6886', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{label}</p>
        <div className="noun-or-not-word">🎉 {correct} / {order.length}</div>
        <p style={{ fontSize: 14, color: '#5d5878' }}>
          {correct === order.length ? 'Perfect! You can tell nouns apart.' :
           correct >= order.length * 0.75 ? 'Great job — you nearly got them all.' :
           'Good try — review the Understand phase and try again.'}
        </p>
      </div>
    );
  }

  return (
    <div className="noun-or-not-card">
      <p style={{ fontSize: 13, color: '#6b6886', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0 }}>
        {label} — round {idx + 1} of {order.length}
      </p>
      <div className="noun-or-not-word">{round.word}</div>

      <div className="noun-or-not-buttons">
        <button type="button" className="noun-or-not-btn is-yes"
          onClick={() => pick(true)} disabled={choice !== null}
          style={choice === true ? { borderWidth: 3 } : {}}>
          ✅ IS A NOUN
        </button>
        <button type="button" className="noun-or-not-btn is-no"
          onClick={() => pick(false)} disabled={choice !== null}
          style={choice === false ? { borderWidth: 3 } : {}}>
          ❌ NOT A NOUN
        </button>
      </div>

      {choice !== null && (
        <>
          <GameFeedback state={isCorrect ? 'success' : 'retry'}>
            {round.reason}
          </GameFeedback>
          <div style={{ marginTop: 14, textAlign: 'right' }}>
            <button type="button" className="lp-btn lp-btn-primary" style={{ background: '#f59e0b' }} onClick={next}>
              {idx + 1 === order.length ? 'See score' : 'Next word'} →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
