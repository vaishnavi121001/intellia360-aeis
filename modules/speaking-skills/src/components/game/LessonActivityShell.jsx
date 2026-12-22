import { useState } from 'react';
import { useGame } from '../../context/GameContext';
import SentenceBuilderGame from './SentenceBuilderGame';
import MissingWordGame from './MissingWordGame';
import MatchPairsGame from './MatchPairsGame';
import SpeakingSimGame from './SpeakingSimGame';
import {
  ParkExploreActivity,
  LikeDislikeActivity,
  SpotDiffActivity,
  ConversationScenesActivity,
  FavouriteWheelActivity,
} from './SignatureActivities';
import './LessonActivityShell.css';

export default function LessonActivityShell({
  lesson,
  nextLesson,
  soundEnabled,
  onGoHome,
  onGoToLesson,
}) {
  const [pageIdx, setPageIdx] = useState(0);
  const [completedIds, setCompletedIds] = useState([]);
  const { xp, starsByLesson, addXp, completeLessonStage } = useGame();

  const totalActivities = lesson.activities.length;
  const isCompletionPage = pageIdx >= totalActivities;
  const currentActivity = !isCompletionPage ? lesson.activities[pageIdx] : null;
  const earnedStars = starsByLesson[lesson.code] || 0;

  const markActivityDone = (actId) => {
    if (!completedIds.includes(actId)) {
      setCompletedIds((prev) => [...prev, actId]);
      addXp(20);
    }
  };

  const handleNext = () => {
    const next = pageIdx + 1;
    setPageIdx(next);
    if (next === totalActivities) {
      const ratio = completedIds.length / Math.max(1, totalActivities);
      const stars = ratio >= 0.8 ? 3 : ratio >= 0.4 ? 2 : 1;
      completeLessonStage(lesson.code, stars);
    }
  };

  const renderActivity = (act) => {
    if (act.type === 'park_explore') {
      return (
        <ParkExploreActivity
          key={act.id}
          soundEnabled={soundEnabled}
          onComplete={() => markActivityDone(act.id)}
        />
      );
    }
    if (act.type === 'like_dislike') {
      return (
        <LikeDislikeActivity
          key={act.id}
          soundEnabled={soundEnabled}
          onComplete={() => markActivityDone(act.id)}
        />
      );
    }
    if (act.type === 'spot_diff') {
      return (
        <SpotDiffActivity
          key={act.id}
          soundEnabled={soundEnabled}
          onComplete={() => markActivityDone(act.id)}
        />
      );
    }
    if (act.type === 'conversation_scenes') {
      return (
        <ConversationScenesActivity
          key={act.id}
          soundEnabled={soundEnabled}
          onComplete={() => markActivityDone(act.id)}
        />
      );
    }
    if (act.type === 'favourite_wheel') {
      return (
        <FavouriteWheelActivity
          key={act.id}
          soundEnabled={soundEnabled}
          onComplete={() => markActivityDone(act.id)}
        />
      );
    }
    if (act.type === 'builder') {
      return (
        <SentenceBuilderGame
          key={act.id}
          prompt={act.prompt}
          words={act.words}
          target={act.target}
          hint={act.hint}
          image={act.image}
          onComplete={() => markActivityDone(act.id)}
        />
      );
    }
    if (act.type === 'missing') {
      return (
        <MissingWordGame
          key={act.id}
          prompt={act.prompt}
          sentenceBefore={act.sentenceBefore}
          sentenceAfter={act.sentenceAfter}
          options={act.options}
          correctOption={act.correctOption}
          explanation={act.explanation}
          image={act.image}
          onComplete={() => markActivityDone(act.id)}
        />
      );
    }
    if (act.type === 'match') {
      return (
        <MatchPairsGame
          key={act.id}
          prompt={act.prompt}
          pairs={act.pairs}
          onComplete={() => markActivityDone(act.id)}
        />
      );
    }
    return (
      <SpeakingSimGame
        key={act.id}
        speaker={act.speaker}
        prompt={act.prompt}
        example={act.example}
        starters={act.starters}
        image={act.image}
        soundEnabled={soundEnabled}
        onComplete={() => markActivityDone(act.id)}
      />
    );
  };

  return (
    <div className="act-shell">
      {/* Compact Top Bar */}
      <div className="act-shell__topbar">
        <button type="button" className="act-shell__home-btn" onClick={onGoHome}>
          Home
        </button>

        <div className="act-shell__title-wrap">
          <span className="act-shell__code">{lesson.code}</span>
          <span className="act-shell__lesson-title">{lesson.title}</span>
        </div>

        <div className="act-shell__stats">
          <span className="act-shell__pill">XP: {xp}</span>
          <span className="act-shell__pill act-shell__pill--star">★ {earnedStars}/3</span>
        </div>
      </div>

      {/* Activity Progress Dots */}
      <div className="act-shell__progress" role="navigation" aria-label="Lesson activities">
        {lesson.activities.map((act, idx) => {
          const isActive = idx === pageIdx;
          const isDone = completedIds.includes(act.id);
          return (
            <button
              key={act.id}
              type="button"
              className={`act-shell__dot ${isActive ? 'is-active' : ''} ${
                isDone ? 'is-done' : ''
              }`}
              onClick={() => setPageIdx(idx)}
            >
              {idx + 1}. {act.title}
            </button>
          );
        })}
        <button
          type="button"
          className={`act-shell__dot ${isCompletionPage ? 'is-active' : ''}`}
          onClick={() => setPageIdx(totalActivities)}
        >
          Finish
        </button>
      </div>

      {/* Single Focused Viewport Screen */}
      <main className="act-shell__main">
        {!isCompletionPage && currentActivity ? (
          renderActivity(currentActivity)
        ) : (
          <div className="completion-card">
            <div className="completion-card__stars" aria-label="Stars earned">
              {'★'.repeat(earnedStars || 1)}
              {'☆'.repeat(3 - (earnedStars || 1))}
            </div>
            <span className="completion-card__badge">Badge Unlocked: {lesson.badge}</span>
            <h2 className="completion-card__title">
              {lesson.code}: {lesson.title} Complete!
            </h2>
            <p className="completion-card__subtitle">
              You finished {completedIds.length} of {totalActivities} interactive activities.
              Total XP: <strong>{xp}</strong>
            </p>
            <div className="completion-card__actions">
              <button
                type="button"
                className="game-btn game-btn--secondary"
                onClick={onGoHome}
              >
                Home
              </button>
              {nextLesson && (
                <button
                  type="button"
                  className="game-btn game-btn--primary"
                  onClick={() => {
                    setPageIdx(0);
                    setCompletedIds([]);
                    onGoToLesson(nextLesson.id);
                  }}
                >
                  Next Lesson: {nextLesson.code} →
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Pinned Bottom Controls */}
      <footer className="act-shell__footer">
        <button
          type="button"
          className="game-btn game-btn--secondary"
          disabled={pageIdx === 0}
          onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
        >
          ← Previous
        </button>

        <span className="act-shell__page-counter">
          {isCompletionPage
            ? 'Lesson Complete'
            : `${pageIdx + 1} / ${totalActivities} • ${currentActivity.title}`}
        </span>

        {!isCompletionPage ? (
          <button
            type="button"
            className="game-btn game-btn--primary"
            onClick={handleNext}
          >
            {pageIdx === totalActivities - 1 ? 'Complete Lesson →' : 'Next Activity →'}
          </button>
        ) : nextLesson ? (
          <button
            type="button"
            className="game-btn game-btn--primary"
            onClick={() => {
              setPageIdx(0);
              setCompletedIds([]);
              onGoToLesson(nextLesson.id);
            }}
          >
            Next Lesson →
          </button>
        ) : (
          <button
            type="button"
            className="game-btn game-btn--primary"
            onClick={onGoHome}
          >
            Home ★
          </button>
        )}
      </footer>
    </div>
  );
}
