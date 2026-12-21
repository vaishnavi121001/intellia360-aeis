import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, Award, Layers, Printer, RotateCcw, Star } from 'lucide-react';
import OwlMascot from '../../components/OwlMascot/OwlMascot.jsx';
import { BadgeMedalSvg } from '../../components/LessonIllustrations.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import { FINAL_BADGE, LESSON_BADGES } from '../../data/badges.js';
import { LESSONS } from '../../data/lessons.js';
import { getActivitiesByLesson } from '../../data/activities.js';
import { useAudio } from '../../hooks/useAudio.js';
import { getLessonProgress } from '../../utils/storage.js';

export default function Results({
  progress,
  muted,
  onOpenLesson,
  onBackToLessons,
  onResetProgress,
}) {
  const completedLessonsCount = LESSONS.filter(
    (l) => getLessonProgress(progress, l.id).status === 'completed'
  ).length;
  const allCompleted = completedLessonsCount === LESSONS.length;

  const totalStars = LESSONS.reduce(
    (sum, l) => sum + Object.keys(getLessonProgress(progress, l.id).practiceSolved || {}).length,
    0
  );
  const maxStars = LESSONS.reduce((sum, l) => sum + getActivitiesByLesson(l.id).length, 0);

  useEffect(() => {
    if (!allCompleted) return;
    try {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        confetti({ particleCount: 70, spread: 68, origin: { y: 0.65 } });
      }
    } catch {
      // Safe fallback
    }
  }, [allCompleted]);

  const { isPlaying, play, stop } = useAudio({
    muted,
    resetKey: `results-${completedLessonsCount}`,
    autoPlay: allCompleted,
    autoPlayAudioId: allCompleted ? 'common-final-celebration' : '',
  });

  const celebrateLine = allCompleted
    ? 'Hooray! You completed all eight Primary 2 Listening Skills lessons! You are a Super Listening Explorer!'
    : `Great listening work! You earned ${totalStars} out of ${maxStars} stars and unlocked ${completedLessonsCount} out of ${LESSONS.length} lesson badges!`;

  return (
    <div style={{ maxWidth: 920, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Main Celebration & Summary Card */}
      <div className="learn-card" style={{ padding: 28, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '7px 18px',
            borderRadius: 999,
            background: '#fef3c7',
            border: '2px solid #ffc83d',
            color: '#78350f',
            fontWeight: 800,
            fontSize: 15.5,
          }}
        >
          <Award size={17} /> {allCompleted ? FINAL_BADGE.title : 'Listening Achievements & Badges'}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, flexWrap: 'wrap' }}>
          <OwlMascot
            mood={allCompleted ? 'celebrating' : completedLessonsCount > 0 ? 'excited' : 'happy'}
            size={108}
            floating={true}
            speaking={isPlaying}
          />
          {allCompleted && (
            <BadgeMedalSvg color="#6a3cf0" earned={true} size={104} isFinal={true} />
          )}
        </div>

        <h1 className="screen-title">
          {allCompleted ? 'Hooray, Super Listening Explorer!' : 'Your Listening Progress & Rewards'}
        </h1>

        <p style={{ fontSize: 18, color: 'var(--color-muted)', maxWidth: 580 }}>
          {celebrateLine}
        </p>

        <button
          type="button"
          className="btn-outline"
          disabled={muted}
          onClick={() =>
            isPlaying
              ? stop()
              : play(celebrateLine, {
                  audioId: allCompleted ? 'common-final-celebration' : '',
                  voiceRole: 'owl',
                  style: 'celebration',
                })
          }
          style={{ minHeight: 48 }}
        >
          {isPlaying ? 'Stop Owl Audio' : muted ? 'Sound Off' : 'Hear Pip Celebrate'}
        </button>

        {/* Overall Progress Bar & Stats */}
        <div
          style={{
            width: '100%',
            maxWidth: 640,
            padding: 16,
            borderRadius: 18,
            background: 'var(--color-cream)',
            border: '1.5px solid var(--color-warm-border)',
            textAlign: 'left',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontWeight: 800, marginBottom: 8 }}>
            <span>Lessons Completed: {completedLessonsCount} / {LESSONS.length}</span>
            <span style={{ color: '#b45309' }}>
              <Star size={15} fill="#ffc83d" color="#d97706" style={{ verticalAlign: 'text-bottom' }} /> {totalStars} / {maxStars} Practice Stars
            </span>
          </div>
          <ProgressBar value={Math.round((completedLessonsCount / LESSONS.length) * 100)} color="#6a3cf0" />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginTop: 4 }}>
          <button type="button" className="btn-main" onClick={onBackToLessons}>
            <Layers size={17} /> Back to All Lessons
          </button>
          {allCompleted && (
            <button type="button" className="btn-outline" onClick={() => window.print()}>
              <Printer size={17} /> Print Certificate
            </button>
          )}
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              if (window.confirm('Reset all saved listening progress and badges on this browser?')) {
                onResetProgress();
              }
            }}
          >
            <RotateCcw size={17} /> Play Again from Start
          </button>
        </div>
      </div>

      {/* 8 Lesson Badges Grid */}
      <section className="learn-card" style={{ padding: 22 }} aria-label="Lesson Badges">
        <h2 className="lesson-heading" style={{ marginBottom: 14 }}>
          Eight Lesson Listening Badges
        </h2>
        <div className="grid-4" style={{ gap: 12 }}>
          {LESSONS.map((lesson) => {
            const lp = getLessonProgress(progress, lesson.id);
            const badge = LESSON_BADGES[lesson.id];
            const earned = Boolean(lp.badgeEarned || lp.status === 'completed');
            const solved = Object.keys(lp.practiceSolved || {}).length;
            const total = getActivitiesByLesson(lesson.id).length;

            return (
              <button
                key={badge.id}
                type="button"
                onClick={() => onOpenLesson(lesson.id)}
                className="visual-choice-card"
                style={{
                  padding: 14,
                  borderColor: earned ? badge.color : '#e2e8f0',
                  background: earned ? '#fffdf5' : '#f8fafc',
                  textAlign: 'center',
                }}
              >
                <BadgeMedalSvg color={badge.color} earned={earned} size={68} />
                <div style={{ fontWeight: 800, fontSize: 14.5, color: 'var(--color-ink)' }}>
                  {badge.title}
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: earned ? '#1b7f3b' : 'var(--color-muted)' }}>
                  {earned ? `✓ Unlocked (${solved}/${total})` : `Lesson ${lesson.num} · ${solved}/${total} Stars`}
                </div>
                <span style={{ fontSize: 12, fontWeight: 800, color: lesson.color, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  Open <ArrowRight size={12} />
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
