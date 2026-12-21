import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Play, RotateCcw, Star } from 'lucide-react';
import ProgressBar from '../ProgressBar.jsx';
import { getStatusLabel } from '../../utils/storage.js';

export default function LessonCard({ lesson, lessonProgress, totalTasks = 5, onOpen }) {
  const [imgErr, setImgErr] = useState(false);
  const status = lessonProgress?.status || 'not_started';
  const solvedCount = Object.keys(lessonProgress?.practiceSolved || {}).length;
  const completedPhasesCount = (lessonProgress?.completedPhases || []).length;
  const progressPct = status === 'completed' ? 100 : Math.round((completedPhasesCount / 3) * 100);

  const statusClass =
    status === 'completed'
      ? 'is-completed'
      : status === 'in_progress'
      ? 'is-in-progress'
      : 'is-not-started';

  const ctaLabel =
    status === 'completed'
      ? 'Review Lesson'
      : status === 'in_progress'
      ? 'Continue'
      : 'Open Lesson';

  return (
    <article
      className="learn-card learn-card--interactive"
      style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      {/* 3D Illustration Header */}
      <div style={{ position: 'relative', width: '100%', height: 164, background: '#ede9fe', overflow: 'hidden' }}>
        {!imgErr ? (
          <img
            src={lesson.image}
            alt={`${lesson.title} illustration`}
            loading="eager"
            decoding="async"
            onError={() => setImgErr(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 35%',
              display: 'block',
            }}
          />
        ) : (
          <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, ${lesson.color}, #0f766e)` }} />
        )}

        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(27,18,56,0.14) 100%)',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            right: 10,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span
            style={{
              padding: '4px 11px',
              borderRadius: 999,
              background: lesson.color,
              color: '#ffffff',
              fontSize: 12.5,
              fontWeight: 800,
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
            }}
          >
            Lesson {lesson.num}
          </span>

          <span className={`status-chip ${statusClass}`}>
            {status === 'completed' && <CheckCircle2 size={13} />}
            <span>{getStatusLabel(status)}</span>
          </span>
        </div>
      </div>

      {/* Body */}
      <div
        style={{
          padding: '15px 17px 17px',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--color-ink)', marginBottom: 5 }}>
            {lesson.title}
          </h3>
          <p style={{ fontSize: 14.5, color: 'var(--color-muted)', lineHeight: 1.45 }}>
            {lesson.shortDescription}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, fontWeight: 800, color: 'var(--color-muted)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Star size={14} fill={solvedCount > 0 ? '#ffc83d' : 'none'} color={solvedCount > 0 ? '#d97706' : '#94a3b8'} />
              Practice: {solvedCount}/{totalTasks}
            </span>
            <span style={{ color: lesson.color }}>{progressPct}%</span>
          </div>

          <ProgressBar value={progressPct} color={lesson.color} label={`${lesson.title} progress`} />

          <button
            type="button"
            className="btn-main"
            onClick={() => onOpen(lesson.id)}
            style={{
              width: '100%',
              minHeight: 48,
              background: status === 'completed' ? '#0f766e' : lesson.color,
              boxShadow: 'none',
            }}
          >
            {status === 'completed' ? <RotateCcw size={16} /> : <Play size={16} fill="currentColor" />}
            <span>{ctaLabel}</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
