/**
 * Phase 5 — Challenge
 * 8 questions covering the breadth of the Grade 2 noun scope.
 * On wrong answer: hint first, then reveal on second miss. Retries OK.
 */

import { useEffect, useState } from 'react';
import { NOUN_CHALLENGE_QUESTIONS, NOUN_CHALLENGE_GRADES } from '../data/nounChallengeData.js';
import { GameFeedback } from '../components/nouns/GameFeedback.jsx';
import { recordChallenge, markLessonCompleted } from '../utils/nounProgress.js';

export function ChallengePhase({ onPhaseComplete, color }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [wrongOnce, setWrongOnce] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [results, setResults] = useState([]);  // { qid, correct, chosen }
  const [finished, setFinished] = useState(false);

  const q = NOUN_CHALLENGE_QUESTIONS[idx];
  const isCorrect = picked != null && picked === q.correctAnswer;
  const revealed = results.find((r) => r.qid === q.id);

  useEffect(() => {
    if (finished) {
      onPhaseComplete?.();
      const correct = results.filter((r) => r.correct).length;
      recordChallenge(correct, results.length);
      markLessonCompleted();
    }
  }, [finished, results, onPhaseComplete]);

  const pick = (opt) => {
    if (revealed) return;
    setPicked(opt);
    if (opt === q.correctAnswer) {
      setResults((r) => [...r, { qid: q.id, correct: !wrongOnce, chosen: opt }]);
    } else {
      if (!wrongOnce) { setWrongOnce(true); setShowHint(true); }
      else setResults((r) => [...r, { qid: q.id, correct: false, chosen: opt }]);
    }
  };

  const next = () => {
    if (idx === NOUN_CHALLENGE_QUESTIONS.length - 1) { setFinished(true); return; }
    setIdx(idx + 1); setPicked(null); setWrongOnce(false); setShowHint(false);
  };

  const retry = () => {
    setIdx(0); setPicked(null); setWrongOnce(false); setShowHint(false);
    setResults([]); setFinished(false);
  };

  if (finished) {
    const correct = results.filter((r) => r.correct).length;
    const pct = Math.round((correct / results.length) * 100);
    const grade = NOUN_CHALLENGE_GRADES.find((g) => pct >= g.min);
    return (
      <div className="noun-result">
        <div className="noun-result-emoji">{grade.emoji}</div>
        <div className="noun-result-text" style={{ color: grade.color }}>{grade.text}</div>
        <div className="noun-result-pct">You scored <strong style={{ color: grade.color }}>{pct}%</strong> ({correct} / {results.length}).</div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button type="button" className="lp-btn lp-btn-ghost" onClick={retry}>🔁 Try again</button>
          <button type="button" className="lp-btn lp-btn-primary" style={{ background: '#6a3cf0' }} onClick={() => onPhaseComplete?.()}>
            Back to lessons
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="noun-challenge-head">
        <span style={{ fontSize: 13, fontWeight: 800, color }}>Q {idx + 1} / {NOUN_CHALLENGE_QUESTIONS.length}</span>
        <div className="noun-challenge-progress">
          <div className="noun-challenge-progress-fill" style={{ width: `${((idx + (revealed ? 1 : 0)) / NOUN_CHALLENGE_QUESTIONS.length) * 100}%` }} />
        </div>
        <span style={{ fontSize: 12, color: '#6b6886', fontWeight: 700, textTransform: 'uppercase' }}>{q.difficulty}</span>
      </div>

      <p className="lp-step-instruction">{q.prompt}</p>

      {q.sentence && (
        <div className="noun-word-row" style={{ background: '#fff', marginBottom: 14 }}>
          {q.sentence.map((w, i) => <span key={i} style={{ padding: '6px 10px', fontWeight: 600, color: '#1b1238' }}>{w}</span>)}
        </div>
      )}

      {q.before != null && (
        <p style={{ textAlign: 'center', fontSize: 18, fontWeight: 600, color: '#1b1238', margin: '0 0 14px' }}>
          {q.before}<span style={{ display: 'inline-block', minWidth: 80, borderBottom: `3px solid ${color}`, margin: '0 6px' }}>{picked && picked === q.correctAnswer ? picked : '____'}</span>{q.after}
        </p>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
        {q.options.map((opt) => {
          const label = typeof opt === 'string' ? opt : opt.label;
          const isPickedWrong = picked === label && label !== q.correctAnswer;
          const isPickedRight = picked === label && label === q.correctAnswer;
          const revealedRight = revealed && label === q.correctAnswer;
          return (
            <button
              key={label}
              type="button"
              onClick={() => pick(label)}
              disabled={!!revealed}
              className={`noun-word-tile${isPickedRight || revealedRight ? ' is-correct' : ''}${isPickedWrong ? ' is-wrong' : ''}`}
              style={{ flexDirection: 'column' }}
            >
              {typeof opt !== 'string' && opt.emoji && <span style={{ fontSize: 28 }}>{opt.emoji}</span>}
              {label}
            </button>
          );
        })}
      </div>

      {showHint && !isCorrect && !revealed && (
        <GameFeedback state="hint">{q.hint}</GameFeedback>
      )}
      {revealed && revealed.correct && (
        <GameFeedback state="success">{q.explanation}</GameFeedback>
      )}
      {revealed && !revealed.correct && (
        <GameFeedback state="retry">
          Correct answer: <strong>{q.correctAnswer}</strong>. {q.explanation}
        </GameFeedback>
      )}

      {revealed && (
        <div style={{ textAlign: 'right', marginTop: 14 }}>
          <button type="button" className="lp-btn lp-btn-primary" style={{ background: color }} onClick={next}>
            {idx === NOUN_CHALLENGE_QUESTIONS.length - 1 ? 'See results 🏆' : 'Next question →'}
          </button>
        </div>
      )}
    </div>
  );
}
