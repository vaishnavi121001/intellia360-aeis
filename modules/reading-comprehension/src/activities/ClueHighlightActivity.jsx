import React, { useState } from 'react';
import PassageReader from '../components/PassageReader.jsx';
import FeedbackBanner from '../components/FeedbackBanner.jsx';
import { PASSAGES } from '../data/passages.js';

export default function ClueHighlightActivity({ activity, muted, onComplete }) {
  const [promptIdx, setPromptIdx] = useState(0);
  const [tappedIdx, setTappedIdx] = useState(null);
  const [status, setStatus] = useState(null); // 'correct' | 'retry' | null

  const passage = PASSAGES[activity.passageId];
  const item = activity.prompts[promptIdx];

  const handleTapSentence = (sIdx) => {
    setTappedIdx(sIdx);
    if (sIdx === item.targetSentenceIdx) {
      setStatus('correct');
    } else {
      setStatus('retry');
    }
  };

  const handleNext = () => {
    if (promptIdx + 1 < activity.prompts.length) {
      setPromptIdx((i) => i + 1);
      setTappedIdx(null);
      setStatus(null);
    } else {
      onComplete && onComplete(activity.id);
    }
  };

  return (
    <div className="reading-workspace">
      <PassageReader
        passage={passage}
        muted={muted}
        interactiveTap
        selectedSentenceIdx={status === 'retry' ? tappedIdx : null}
        highlightedSentenceIdx={status === 'correct' ? item.targetSentenceIdx : null}
        onTapSentence={handleTapSentence}
      />

      <div className="learn-card" style={{ padding: 20 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-muted)', marginBottom: 6 }}>
          Clue {promptIdx + 1} of {activity.prompts.length}
        </div>
        <h3 className="lesson-heading" style={{ fontSize: 22, marginBottom: 10 }}>
          {item.question}
        </h3>
        <p style={{ fontSize: 17, color: 'var(--color-muted)', marginBottom: 12 }}>
          Tap any sentence inside the reading card on the left.
        </p>

        <FeedbackBanner
          status={status}
          message={status === 'correct' ? item.successText : status === 'retry' ? 'That sentence does not answer this question yet.' : ''}
          hint={status === 'retry' ? item.hint : ''}
        />

        {status === 'correct' && (
          <div style={{ marginTop: 16 }}>
            <button type="button" className="btn-main" onClick={handleNext} style={{ width: '100%' }}>
              {promptIdx + 1 < activity.prompts.length ? 'Next Clue →' : 'Activity Complete! ✓'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
