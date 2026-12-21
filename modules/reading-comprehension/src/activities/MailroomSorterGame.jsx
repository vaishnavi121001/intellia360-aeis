import React, { useMemo, useState } from 'react';
import PassageReader from '../components/PassageReader.jsx';
import FeedbackBanner from '../components/FeedbackBanner.jsx';
import { MAILROOM_TASKS } from '../data/gamesData.js';
import { PASSAGES } from '../data/passages.js';
import { shuffleItems } from '../utils/shuffle.js';
import { checkOptionAnswer } from '../utils/answerCheck.js';
import { speakRightWrong, stopAudio } from '../utils/audio.js';

export default function MailroomSorterGame({ muted, onComplete }) {
  const [idx, setIdx] = useState(0);
  const [pickedId, setPickedId] = useState('');
  const [status, setStatus] = useState(null);

  const task = MAILROOM_TASKS[idx];
  const passage = PASSAGES[task.passageId];
  const shuffledChoices = useMemo(() => shuffleItems(task.choices), [task.id]);

  const pickOption = (id) => {
    if (status === 'correct') return;
    setPickedId(id);
    if (checkOptionAnswer(id, task.correctOptionId)) {
      setStatus('correct');
      speakRightWrong(true, muted);
    } else {
      setStatus('retry');
      speakRightWrong(false, muted);
    }
  };

  const handleNext = () => {
    stopAudio();
    if (idx + 1 < MAILROOM_TASKS.length) {
      setIdx(idx + 1);
      setPickedId('');
      setStatus(null);
    } else {
      onComplete && onComplete('mailroom-game');
    }
  };

  return (
    <div className="reading-workspace">
      <PassageReader passage={passage} muted={muted} />

      <div className="learn-card" style={{ padding: 20 }}>
        <div style={{ fontSize: 13.5, fontWeight: 800, color: '#0f766e', textTransform: 'uppercase', marginBottom: 6 }}>
          📬 Mail Bag {idx + 1} of {MAILROOM_TASKS.length} · {task.label}
        </div>
        <h3 className="lesson-heading" style={{ fontSize: 22, marginBottom: 14 }}>
          {task.question}
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {shuffledChoices.map((ch) => {
            const sel = pickedId === ch.id;
            const cls = sel && status === 'correct' ? 'is-correct' : sel && status === 'retry' ? 'is-retry' : '';
            return (
              <button key={ch.id} type="button" className={`btn-option ${cls}`} onClick={() => pickOption(ch.id)}>
                <span>{ch.text}</span>
                {sel && status === 'correct' && <span>✓</span>}
              </button>
            );
          })}
        </div>

        <FeedbackBanner
          status={status}
          message={status === 'correct' ? task.explanation : status === 'retry' ? 'Check the names, times, and keywords in the message on the left.' : ''}
        />

        {status === 'correct' && (
          <div style={{ marginTop: 14 }}>
            <button type="button" className="btn-teal" onClick={handleNext} style={{ width: '100%' }}>
              {idx + 1 < MAILROOM_TASKS.length ? 'Next Delivery →' : 'Mailroom Challenge Complete! 🏆'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
