import React, { useState } from 'react';
import PassageReader from '../components/PassageReader.jsx';
import FeedbackBanner from '../components/FeedbackBanner.jsx';
import { DETECTIVE_CASES } from '../data/gamesData.js';
import { PASSAGES } from '../data/passages.js';
import { speakRightWrong, stopAudio } from '../utils/audio.js';

export default function DetectiveGame({ muted, onComplete }) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [tappedIdx, setTappedIdx] = useState(null);
  const [status, setStatus] = useState(null);
  const [solvedCount, setSolvedCount] = useState(0);

  const curCase = DETECTIVE_CASES[caseIdx];
  const passage = PASSAGES[curCase.passageId];

  const handleTap = (sIdx) => {
    if (status === 'correct') return;
    setTappedIdx(sIdx);
    if (sIdx === curCase.targetSentenceIdx) {
      setStatus('correct');
      setSolvedCount((c) => c + 1);
      speakRightWrong(true, muted);
    } else {
      setStatus('retry');
      speakRightWrong(false, muted);
    }
  };

  const handleNext = () => {
    stopAudio();
    if (caseIdx + 1 < DETECTIVE_CASES.length) {
      setCaseIdx(caseIdx + 1);
      setTappedIdx(null);
      setStatus(null);
    } else {
      onComplete && onComplete('detective-game');
    }
  };

  return (
    <div className="reading-workspace">
      <PassageReader
        passage={passage}
        muted={muted}
        interactiveTap
        selectedSentenceIdx={status === 'retry' ? tappedIdx : null}
        highlightedSentenceIdx={status === 'correct' ? curCase.targetSentenceIdx : null}
        onTapSentence={handleTap}
      />

      <div className="learn-card" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: '#6a3cf0', textTransform: 'uppercase' }}>
            🕵️ Case {caseIdx + 1} of {DETECTIVE_CASES.length} · {curCase.caseName}
          </span>
          <span style={{ fontSize: 14, fontWeight: 800, color: '#1b7f3b' }}>
            Clues Solved: {solvedCount}
          </span>
        </div>

        <h3 className="lesson-heading" style={{ fontSize: 22, marginBottom: 10 }}>
          {curCase.prompt}
        </h3>
        <p style={{ fontSize: 16.5, color: 'var(--color-muted)', marginBottom: 12 }}>
          Tap the exact proof sentence inside the story card on the left. No timers — take your time!
        </p>

        <FeedbackBanner
          status={status}
          message={status === 'correct' ? curCase.explanation : status === 'retry' ? 'Not that sentence yet — read each line carefully and tap again!' : ''}
        />

        {status === 'correct' && (
          <div style={{ marginTop: 14 }}>
            <button type="button" className="btn-main" onClick={handleNext} style={{ width: '100%' }}>
              {caseIdx + 1 < DETECTIVE_CASES.length ? 'Next Mystery Case →' : 'Complete Detective Game! 🏆'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
