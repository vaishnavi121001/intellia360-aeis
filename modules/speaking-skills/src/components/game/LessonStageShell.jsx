import { useState } from 'react';
import { useGame } from '../../context/GameContext';
import './LessonStageShell.css';

const STAGES = [
  { id: 'wonder', label: '1. Wonder' },
  { id: 'story', label: '2. Story' },
  { id: 'practice', label: '3. Practice' },
  { id: 'play', label: '4. Play' },
  { id: 'reward', label: '5. Reward' },
];

export default function LessonStageShell({
  lessonId,
  lessonTitle,
  children,
  onBackToWelcome,
}) {
  const [stageIndex, setStageIndex] = useState(0);
  const { xp, starsByLesson, completeLessonStage, addXp } = useGame();
  const currentStage = STAGES[stageIndex];
  const earnedStars = starsByLesson[lessonId] || 0;

  const handleNext = () => {
    if (stageIndex < STAGES.length - 1) {
      addXp(15);
      const next = stageIndex + 1;
      setStageIndex(next);
      if (next === STAGES.length - 1) {
        completeLessonStage(lessonId, 3);
      }
    }
  };

  return (
    <div className="stage-shell">
      {/* Compact Stage Progress Bar */}
      <div className="stage-shell__bar">
        <button
          type="button"
          className="stage-shell__home-btn"
          onClick={onBackToWelcome}
        >
          ← Home
        </button>

        <div className="stage-shell__steps" role="tablist" aria-label="Lesson stages">
          {STAGES.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              role="tab"
              aria-selected={idx === stageIndex}
              className={`stage-shell__step ${idx === stageIndex ? 'is-active' : ''} ${
                idx < stageIndex ? 'is-done' : ''
              }`}
              onClick={() => setStageIndex(idx)}
            >
              {st.label}
            </button>
          ))}
        </div>

        <div className="stage-shell__stats">
          <span className="stage-shell__pill">XP: {xp}</span>
          <span className="stage-shell__pill stage-shell__pill--star">
            ★ {earnedStars}/3
          </span>
        </div>
      </div>

      {/* Flexible 100dvh Content Area */}
      <div className="stage-shell__content">
        {currentStage.id === 'reward' ? (
          <div className="stage-shell__reward-card">
            <div className="stage-shell__reward-stars" aria-label="Three stars earned">
              ★ ★ ★
            </div>
            <h2 className="stage-shell__reward-title">
              {lessonId}: {lessonTitle} Complete!
            </h2>
            <p className="stage-shell__reward-text">
              Amazing speaking! You earned <strong>+50 XP</strong> and{' '}
              <strong>3 Stars</strong>!
            </p>
            <div className="stage-shell__reward-actions">
              <button
                type="button"
                className="stage-shell__btn stage-shell__btn--secondary"
                onClick={() => setStageIndex(0)}
              >
                Replay Lesson
              </button>
              <button
                type="button"
                className="stage-shell__btn stage-shell__btn--primary"
                onClick={onBackToWelcome}
              >
                Back to Adventure
              </button>
            </div>
          </div>
        ) : (
          children
        )}
      </div>

      {/* Pinned Bottom Controls */}
      <footer className="stage-shell__footer">
        <button
          type="button"
          className="stage-shell__btn stage-shell__btn--secondary"
          disabled={stageIndex === 0}
          onClick={() => setStageIndex((i) => Math.max(0, i - 1))}
        >
          ← Back
        </button>

        <span className="stage-shell__stage-name">
          {lessonId} • {currentStage.label}
        </span>

        {stageIndex < STAGES.length - 1 ? (
          <button
            type="button"
            className="stage-shell__btn stage-shell__btn--primary"
            onClick={handleNext}
          >
            Next Stage →
          </button>
        ) : (
          <button
            type="button"
            className="stage-shell__btn stage-shell__btn--primary"
            onClick={onBackToWelcome}
          >
            Finish ★
          </button>
        )}
      </footer>
    </div>
  );
}
