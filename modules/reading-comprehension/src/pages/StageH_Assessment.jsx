import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSESSMENT_ITEMS } from '../data/assessment.js';
import { PASSAGES } from '../data/passages.js';
import PassageReader from '../components/PassageReader.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import ReadAloudButton from '../components/ReadAloudButton.jsx';
import { shuffleItems } from '../utils/shuffle.js';
import { scoreAssessment } from '../utils/scoring.js';
import { playOnTap, stopAudio } from '../utils/audio.js';

export default function StageH_Assessment({ muted, onFinishAssessment }) {
  const [idx, setIdx] = useState(0);
  const [answersById, setAnswersById] = useState({});

  const item = ASSESSMENT_ITEMS[idx];
  const passage = PASSAGES[item.passageId];
  const shuffledOpts = useMemo(() => shuffleItems(item.options), [item.id]);

  const currentPick = answersById[item.id] || '';
  const allAnswered = ASSESSMENT_ITEMS.every((q) => Boolean(answersById[q.id]));

  const selectOption = (optId) => {
    setAnswersById((prev) => ({ ...prev, [item.id]: optId }));
  };

  const handleNext = () => {
    stopAudio();
    if (idx < ASSESSMENT_ITEMS.length - 1) {
      setIdx(idx + 1);
    } else if (allAnswered) {
      const scored = scoreAssessment(ASSESSMENT_ITEMS, answersById);
      playOnTap(`Well done! You scored ${scored.correct} out of ${scored.total}!`, { muted, style: 'celebration' });
      onFinishAssessment(scored);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="learn-card" style={{ padding: '14px 18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
          <span className="small-label" style={{ color: '#2a0f63' }}>
            Final Understanding Check · Independent Mode (No Hints)
          </span>
          <span className="small-label" style={{ color: '#6a3cf0' }}>
            Question {idx + 1} of {ASSESSMENT_ITEMS.length}
          </span>
        </div>
        <ProgressBar value={((idx + 1) / ASSESSMENT_ITEMS.length) * 100} />
      </div>

      <div className="reading-workspace">
        <PassageReader passage={passage} muted={muted} />

        <div className="learn-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 14 }}>
            <h2 className="lesson-heading" style={{ fontSize: 22 }}>{item.question}</h2>
            <ReadAloudButton text={item.question} muted={muted} label="Listen" style="question" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
            {shuffledOpts.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`btn-option ${currentPick === opt.id ? 'is-selected' : ''}`}
                onClick={() => selectOption(opt.id)}
              >
                <span>{opt.text}</span>
                <span>{currentPick === opt.id ? '●' : '○'}</span>
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', borderTop: '1px solid var(--color-line)', paddingTop: 14 }}>
            <button
              type="button"
              className="btn-outline"
              disabled={idx === 0}
              onClick={() => {
                stopAudio();
                setIdx(Math.max(0, idx - 1));
              }}
            >
              Previous
            </button>

            <button
              type="button"
              className="btn-main"
              disabled={!currentPick || (idx === ASSESSMENT_ITEMS.length - 1 && !allAnswered)}
              onClick={handleNext}
            >
              <span>{idx < ASSESSMENT_ITEMS.length - 1 ? `Next Question (${idx + 2}/10)` : 'See My Results'}</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
