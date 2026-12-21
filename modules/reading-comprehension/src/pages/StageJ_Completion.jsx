import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Printer, RotateCcw } from 'lucide-react';
import ReadingMascot from '../components/ReadingMascot.jsx';
import ReadAloudButton from '../components/ReadAloudButton.jsx';

const CELEBRATE_SPEECH =
  'Hooray! You completed Primary 2 Reading Comprehension! You are a true Reading Clue Detective!';

export default function StageJ_Completion({ assessmentScore, completedLessons = [], practiceSolved = {}, muted, onPlayAgain }) {
  useEffect(() => {
    try {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        confetti({ particleCount: 70, spread: 68, origin: { y: 0.65 } });
      }
    } catch {}
  }, []);

  const practiceCount = Object.values(practiceSolved).reduce((acc, m) => acc + Object.keys(m || {}).length, 0);

  return (
    <div style={{ maxWidth: 780, margin: '0 auto' }}>
      <div className="learn-card" style={{ padding: 28, textAlign: 'center' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 18px',
            borderRadius: 999,
            background: '#fef3c7',
            border: '2px solid #ffc83d',
            color: '#78350f',
            fontWeight: 800,
            fontSize: 16,
            marginBottom: 14,
          }}
        >
          🏅 Reading Comprehension Explorer Badge
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
          <ReadingMascot mood="celebrating" size={108} />
        </div>

        <h2 className="screen-title" style={{ marginBottom: 8 }}>
          Well Done, Reading Detective!
        </h2>
        <p style={{ fontSize: 18, color: 'var(--color-muted)', marginBottom: 14 }}>
          {CELEBRATE_SPEECH}
        </p>

        <div style={{ marginBottom: 18 }}>
          <ReadAloudButton text={CELEBRATE_SPEECH} muted={muted} label="Hear Celebration" style="celebration" />
        </div>

        {/* Non-PII Certificate & 3-Line Summary */}
        <div
          style={{
            padding: 18,
            borderRadius: 18,
            background: 'var(--color-cream)',
            border: '2px dashed #c9b8ff',
            marginBottom: 20,
            textAlign: 'left',
          }}
        >
          <div style={{ fontWeight: 800, fontSize: 18, color: '#2a0f63', marginBottom: 8 }}>
            Certificate of Reading Achievement (Primary 2)
          </div>
          <p style={{ fontSize: 16, marginBottom: 4 }}>
            ✓ Explored stories, fact passages, main ideas, settings, WH clues, and timelines.
          </p>
          <p style={{ fontSize: 16, marginBottom: 4 }}>
            ✓ Solved context words, inferences, school notices, description matches, emails, and articles.
          </p>
          <p style={{ fontSize: 16 }}>
            ✓ Progress: <strong>{completedLessons.length}/11</strong> lessons · <strong>{practiceCount}/110</strong> practice ·{' '}
            <strong>{assessmentScore ? `${assessmentScore.correct}/${assessmentScore.total}` : 'Completed'}</strong> final check.
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button type="button" className="btn-outline" onClick={() => window.print()}>
            <Printer size={17} /> Print Certificate
          </button>
          <button type="button" className="btn-main" onClick={onPlayAgain}>
            <RotateCcw size={17} /> Play Again from Start
          </button>
        </div>
      </div>
    </div>
  );
}
