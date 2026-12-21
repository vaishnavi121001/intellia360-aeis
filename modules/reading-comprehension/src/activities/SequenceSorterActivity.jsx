import React, { useState } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import PassageReader from '../components/PassageReader.jsx';
import FeedbackBanner from '../components/FeedbackBanner.jsx';
import { PASSAGES } from '../data/passages.js';
import { checkOrderSequence } from '../utils/answerCheck.js';

export default function SequenceSorterActivity({ activity, muted, onComplete }) {
  const [cards, setCards] = useState(() => [...activity.cards]);
  const [dragIdx, setDragIdx] = useState(null);
  const [status, setStatus] = useState(null);

  const passage = PASSAGES[activity.passageId];

  const moveCard = (idx, dir) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= cards.length) return;
    const copy = [...cards];
    [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
    setCards(copy);
    setStatus(null);
  };

  const handleDrop = (dropIdx) => {
    if (dragIdx === null || dragIdx === dropIdx) return;
    const copy = [...cards];
    const [picked] = copy.splice(dragIdx, 1);
    copy.splice(dropIdx, 0, picked);
    setCards(copy);
    setDragIdx(null);
    setStatus(null);
  };

  const handleCheck = () => {
    const ok = checkOrderSequence(
      cards.map((c) => c.id),
      activity.correctOrderIds
    );
    if (ok) {
      setStatus('correct');
      onComplete && onComplete(activity.id);
    } else {
      setStatus('retry');
    }
  };

  return (
    <div className="reading-workspace">
      <PassageReader passage={passage} muted={muted} />

      <div className="learn-card" style={{ padding: 20 }}>
        <h3 className="lesson-heading" style={{ fontSize: 22, marginBottom: 8 }}>
          {activity.instruction}
        </h3>
        <p style={{ fontSize: 16, color: 'var(--color-muted)', marginBottom: 14 }}>
          Drag cards or tap the Up / Down arrows to put the story in order.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
          {cards.map((card, idx) => (
            <div
              key={card.id}
              draggable
              onDragStart={() => setDragIdx(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(idx)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                padding: '10px 14px',
                borderRadius: 14,
                border: status === 'correct' ? '2px solid var(--color-success)' : '1.5px solid var(--color-line)',
                background: status === 'correct' ? 'var(--color-success-bg)' : '#ffffff',
                cursor: 'grab',
              }}
            >
              <span style={{ fontWeight: 700, fontSize: 16.5 }}>
                {idx + 1}. {card.text}
              </span>
              <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                <button
                  type="button"
                  className="btn-outline"
                  disabled={idx === 0}
                  onClick={() => moveCard(idx, -1)}
                  aria-label={`Move step ${idx + 1} up`}
                  style={{ minHeight: 40, minWidth: 40, padding: 6 }}
                >
                  <ArrowUp size={16} />
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  disabled={idx === cards.length - 1}
                  onClick={() => moveCard(idx, 1)}
                  aria-label={`Move step ${idx + 1} down`}
                  style={{ minHeight: 40, minWidth: 40, padding: 6 }}
                >
                  <ArrowDown size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button type="button" className="btn-main" onClick={handleCheck} style={{ width: '100%' }}>
          Check Timeline Order
        </button>

        <FeedbackBanner
          status={status}
          message={
            status === 'correct'
              ? activity.successText
              : status === 'retry'
              ? 'Not quite in order yet! Look at the time words: First, Next, Then, Finally.'
              : ''
          }
        />
      </div>
    </div>
  );
}
