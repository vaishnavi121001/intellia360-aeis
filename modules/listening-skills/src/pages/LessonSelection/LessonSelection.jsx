import React from 'react';
import { Award, RotateCcw, Star } from 'lucide-react';
import { LESSONS } from '../../data/lessons.js';
import { getActivitiesByLesson } from '../../data/activities.js';
import LessonCard from '../../components/LessonCard/LessonCard.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import { OwlCompanionBar } from '../../components/OwlMascot/OwlMascot.jsx';
import { getLessonProgress } from '../../utils/storage.js';

export default function LessonSelection({
  progress,
  muted,
  onOpenLesson,
  onOpenRewards,
  onResetProgress,
}) {
  const completedCount = LESSONS.filter(
    (l) => getLessonProgress(progress, l.id).status === 'completed'
  ).length;
  const totalStars = LESSONS.reduce(
    (sum, l) => sum + Object.keys(getLessonProgress(progress, l.id).practiceSolved || {}).length,
    0
  );
  const maxStars = LESSONS.reduce((sum, l) => sum + getActivitiesByLesson(l.id).length, 0);
  const hasAnyProgress = LESSONS.some(
    (l) => getLessonProgress(progress, l.id).status !== 'not_started'
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Top Progress Banner */}
      <div className="learn-card" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#6a3cf0', textTransform: 'uppercase' }}>
              All 8 Listening Lessons
            </div>
            <h1 className="screen-title" style={{ fontSize: 28 }}>
              Choose Your Listening Adventure
            </h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span className="status-chip is-completed" style={{ fontSize: 14, padding: '6px 14px' }}>
              ✓ {completedCount} / {LESSONS.length} Completed
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 14px',
                borderRadius: 999,
                background: 'var(--color-accent-soft)',
                color: '#92400e',
                fontSize: 14,
                fontWeight: 800,
              }}
            >
              <Star size={15} fill="#ffc83d" color="#d97706" /> {totalStars} / {maxStars} Stars
            </span>
            <button type="button" className="btn-outline" onClick={onOpenRewards} style={{ minHeight: 44 }}>
              <Award size={16} color="#6a3cf0" /> View Badges
            </button>
          </div>
        </div>

        <ProgressBar
          value={Math.round((completedCount / LESSONS.length) * 100)}
          color="#6a3cf0"
          label="Overall lessons progress"
        />
      </div>

      {/* Floating Pip the Owl */}
      <OwlCompanionBar
        mood={completedCount === LESSONS.length ? 'celebrating' : 'happy'}
        message={
          completedCount === LESSONS.length
            ? 'Hoo-hoo! You finished every single listening lesson! Check out your Super Listening Explorer trophy in Badges!'
            : 'Pick any lesson below! Inside each lesson you will explore an Introduction, an Animated Story, and Fun Practice.'
        }
        audioId={completedCount === LESSONS.length ? 'common-final-celebration' : 'common-dashboard'}
        autoPlay={true}
        muted={muted}
        resetKey={`sel-${completedCount}`}
        showAudioButton={true}
        accentColor="#6a3cf0"
      />

      {/* 8 Lesson Cards */}
      <section aria-label="Eight Listening Lessons" className="grid-3">
        {LESSONS.map((lesson) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            lessonProgress={getLessonProgress(progress, lesson.id)}
            totalTasks={getActivitiesByLesson(lesson.id).length}
            onOpen={onOpenLesson}
          />
        ))}
      </section>

      {hasAnyProgress && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              if (window.confirm('Reset all saved listening progress and badges on this browser?')) {
                onResetProgress();
              }
            }}
          >
            <RotateCcw size={16} /> Reset Progress
          </button>
        </div>
      )}
    </div>
  );
}
