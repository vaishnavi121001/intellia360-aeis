import React, { useState } from 'react';
import PassageReader from '../components/PassageReader.jsx';
import FeedbackBanner from '../components/FeedbackBanner.jsx';
import { PASSAGES } from '../data/passages.js';

export default function DescriptionMatcherActivity({ activity, muted, onComplete }) {
  const [pickedLeft, setPickedLeft] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState({});
  const [status, setStatus] = useState(null);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const passage = PASSAGES[activity.passageId];
  const allMatched = activity.leftItems.every((l) => Boolean(matchedPairs[l.id]));

  const handleRightPick = (rightId) => {
    if (!pickedLeft) {
      setStatus('retry');
      setFeedbackMsg('First tap one pupil description on the left!');
      return;
    }

    if (activity.correctPairs[pickedLeft] === rightId) {
      const nextPairs = { ...matchedPairs, [pickedLeft]: rightId };
      setMatchedPairs(nextPairs);
      setPickedLeft(null);
      setStatus('correct');
      setFeedbackMsg('Great keyword match!');
      if (activity.leftItems.every((l) => Boolean(nextPairs[l.id]))) {
        setFeedbackMsg(activity.successText);
        onComplete && onComplete(activity.id);
      }
    } else {
      setStatus('retry');
      setFeedbackMsg('Check the keywords inside the club board on the left and try another match.');
    }
  };

  return (
    <div className="reading-workspace">
      <PassageReader passage={passage} muted={muted} />

      <div className="learn-card" style={{ padding: 20 }}>
        <h3 className="lesson-heading" style={{ fontSize: 22, marginBottom: 8 }}>
          {activity.instruction}
        </h3>

        <div className="grid-2" style={{ gap: 12, marginTop: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="small-label" style={{ color: 'var(--color-muted)' }}>1. Tap a Pupil</div>
            {activity.leftItems.map((left) => {
              const done = Boolean(matchedPairs[left.id]);
              const selected = pickedLeft === left.id;
              return (
                <button
                  key={left.id}
                  type="button"
                  disabled={done}
                  onClick={() => {
                    setPickedLeft(left.id);
                    setStatus(null);
                  }}
                  className={`btn-option ${selected ? 'is-selected' : done ? 'is-correct' : ''}`}
                  style={{ fontSize: 16 }}
                >
                  <span>{left.text}</span>
                  <span>{done ? '✓' : selected ? '👉' : ''}</span>
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="small-label" style={{ color: 'var(--color-muted)' }}>2. Tap Matching Club</div>
            {activity.rightItems.map((right) => {
              const alreadyUsed = Object.values(matchedPairs).includes(right.id);
              return (
                <button
                  key={right.id}
                  type="button"
                  disabled={alreadyUsed || allMatched}
                  onClick={() => handleRightPick(right.id)}
                  className={`btn-option ${alreadyUsed ? 'is-correct' : ''}`}
                  style={{ fontSize: 16 }}
                >
                  <span>{right.text}</span>
                  <span>{alreadyUsed ? '✓' : ''}</span>
                </button>
              );
            })}
          </div>
        </div>

        <FeedbackBanner status={status} message={feedbackMsg} />
      </div>
    </div>
  );
}
