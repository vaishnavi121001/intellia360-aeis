import React, { useMemo, useState } from 'react';
import PassageReader from '../components/PassageReader.jsx';
import FeedbackBanner from '../components/FeedbackBanner.jsx';
import { PASSAGES } from '../data/passages.js';
import { shuffleItems } from '../utils/shuffle.js';
import { checkOptionAnswer } from '../utils/answerCheck.js';

export default function InboxNoticeInspector({ activity, muted, onComplete }) {
  const [idx, setIdx] = useState(0);
  const [pickedId, setPickedId] = useState('');
  const [status, setStatus] = useState(null);

  const passage = PASSAGES[activity.passageId];
  const item = activity.checks[idx];

  const shuffledOpts = useMemo(() => shuffleItems(item.options), [item.id]);

  const handleChoose = (optId) => {
    if (status === 'correct') return;
    setPickedId(optId);
    if (checkOptionAnswer(optId, item.correctOptionId)) {
      setStatus('correct');
    } else {
      setStatus('retry');
    }
  };

  const handleNext = () => {
    if (idx + 1 < activity.checks.length) {
      setIdx((i) => i + 1);
      setPickedId('');
      setStatus(null);
    } else {
      onComplete && onComplete(activity.id);
    }
  };

  return (
    <div className="reading-workspace">
      <PassageReader passage={passage} muted={muted} />

      <div className="learn-card" style={{ padding: 20 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-muted)', marginBottom: 6 }}>
          Notice Check {idx + 1} of {activity.checks.length}
        </div>
        <h3 className="lesson-heading" style={{ fontSize: 22, marginBottom: 14 }}>
          {item.question}
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {shuffledOpts.map((opt) => {
            const isSel = pickedId === opt.id;
            const cls =
              isSel && status === 'correct'
                ? 'is-correct'
                : isSel && status === 'retry'
                ? 'is-retry'
                : '';
            return (
              <button key={opt.id} type="button" className={`btn-option ${cls}`} onClick={() => handleChoose(opt.id)}>
                <span>{opt.text}</span>
                {isSel && status === 'correct' && <span>✓</span>}
              </button>
            );
          })}
        </div>

        <FeedbackBanner
          status={status}
          message={status === 'correct' ? item.explanation : status === 'retry' ? 'Look closely at the Venue and Rule lines in the Notice!' : ''}
        />

        {status === 'correct' && (
          <div style={{ marginTop: 14 }}>
            <button type="button" className="btn-main" onClick={handleNext} style={{ width: '100%' }}>
              {idx + 1 < activity.checks.length ? 'Next Clue →' : 'Notice Exploration Complete! ✓'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
