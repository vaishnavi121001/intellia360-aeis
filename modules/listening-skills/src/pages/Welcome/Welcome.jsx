import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Play, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { LESSONS } from '../../data/lessons.js';
import { OwlCompanionBar } from '../../components/OwlMascot/OwlMascot.jsx';
import { getLessonProgress } from '../../utils/storage.js';
import { getAutoplayState, markAudioUnlocked, playAudioEntry, subscribeAutoplayState } from '../../utils/audioCache.js';

const WELCOME_SPEECH =
  'Hello, listening explorer! I am Pip the Owl. Put on your listening ears and explore eight fun listening lessons with me!';

export default function Welcome({ progress, muted, onStart, onOpenLesson, onResetProgress }) {
  const [imgErr, setImgErr] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(() => getAutoplayState().autoplayBlocked);

  useEffect(() => {
    return subscribeAutoplayState((state) => {
      setAutoplayBlocked(state.autoplayBlocked);
    });
  }, []);
  const completedCount = LESSONS.filter(
    (l) => getLessonProgress(progress, l.id).status === 'completed'
  ).length;
  const hasStarted = LESSONS.some(
    (l) => getLessonProgress(progress, l.id).status !== 'not_started'
  );

  return (
    <div style={{ maxWidth: 960, margin: '0 auto' }}>
      <div className="learn-card">
        {/* Compact Reference Header Band */}
        <div className="card-hero-band" style={{ padding: '16px 22px', textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '3px 12px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.18)',
              fontSize: 12.5,
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            <Sparkles size={14} /> INTELLIA360 · PRIMARY 2 ENGLISH
          </div>
          <h1 className="screen-title" style={{ margin: 0, fontSize: 'clamp(24px, 3vw, 32px)' }}>
            Listening Skills Explorer
          </h1>
        </div>

        <div style={{ padding: '22px 24px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Wide 3D Owl Story Artwork + Primary Action */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: '100%',
                maxWidth: 700,
                borderRadius: 24,
                padding: 5,
                background: 'linear-gradient(135deg, #a78bfa 0%, #ffc83d 48%, #2dd4bf 100%)',
                boxShadow: '0 20px 42px -16px rgba(42, 15, 99, 0.34)',
              }}
            >
              {!imgErr ? (
                <img
                  src="./images/welcome-owl-listening.jpg"
                  alt="Pip the Owl with headphones beside two Primary 2 children listening happily"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  onError={() => setImgErr(true)}
                  style={{
                    display: 'block',
                    width: '100%',
                    maxHeight: 285,
                    borderRadius: 19,
                    objectFit: 'cover',
                    objectPosition: 'center 42%',
                  }}
                />
              ) : (
                <div style={{ height: 240, borderRadius: 19, background: 'linear-gradient(135deg, #2a0f63, #6a3cf0)' }} />
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-main"
                onClick={() => {
                  markAudioUnlocked();
                  onStart();
                }}
                style={{ minWidth: 245 }}
              >
                <Play size={18} fill="currentColor" />
                <span>{hasStarted ? 'Continue Learning' : 'Start Learning'}</span>
                <ArrowRight size={18} />
              </button>

              {autoplayBlocked && !muted && (
                <button
                  type="button"
                  className="btn-accent"
                  onClick={() =>
                    playAudioEntry({
                      audioId: 'common-welcome',
                      muted,
                      isUserGesture: true,
                    })
                  }
                  style={{ minHeight: 54 }}
                >
                  <Volume2 size={18} />
                  <span>Enable Sound</span>
                </button>
              )}
            </div>
          </div>

          {/* Glossy "What You Will Learn" 8-Lesson Quick Jump Grid */}
          <section
            aria-label="What You Will Learn"
            style={{
              borderRadius: 24,
              padding: 4,
              background: 'linear-gradient(135deg, rgba(106,60,240,0.42), rgba(255,200,61,0.48), rgba(15,118,110,0.4))',
              boxShadow: '0 14px 32px -14px rgba(42, 15, 99, 0.2)',
            }}
          >
            <div
              style={{
                borderRadius: 20,
                background: 'linear-gradient(160deg, #ffffff 0%, #f8f5ff 100%)',
                padding: '18px 20px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 800, color: '#6a3cf0', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Eight Interactive Lessons · Introduction, Story &amp; Practice
                  </div>
                  <h2 className="lesson-heading">What You Will Learn</h2>
                </div>
                {completedCount > 0 && (
                  <span className="status-chip is-completed">
                    <CheckCircle2 size={14} /> {completedCount} / {LESSONS.length} Lessons Done
                  </span>
                )}
              </div>

              <div className="grid-2" style={{ gap: 10 }}>
                {LESSONS.map((lesson) => {
                  const done = getLessonProgress(progress, lesson.id).status === 'completed';
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => onOpenLesson(lesson.id)}
                      className="btn-outline"
                      style={{
                        width: '100%',
                        justifyContent: 'space-between',
                        textAlign: 'left',
                        padding: '10px 14px',
                        minHeight: 54,
                        borderColor: done ? '#86efac' : '#e7e3f3',
                        background: done ? '#f0fdf4' : '#ffffff',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                        <span
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: 10,
                            background: `linear-gradient(145deg, ${lesson.color}, #2a0f63)`,
                            color: '#ffffff',
                            fontSize: 13.5,
                            fontWeight: 800,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          {lesson.num}
                        </span>
                        <span style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--color-ink)' }}>
                          {lesson.title}
                        </span>
                      </div>
                      <ArrowRight size={16} color={lesson.color} style={{ flexShrink: 0 }} />
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Pip the Owl Greeting Bar + Reset */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <OwlCompanionBar
              mood="happy"
              message={WELCOME_SPEECH}
              audioId="common-welcome"
              autoPlay={true}
              muted={muted}
              resetKey="app-welcome"
              accentColor="#6a3cf0"
            />

            {hasStarted && (
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    if (window.confirm('Reset your saved listening progress on this browser?')) {
                      onResetProgress();
                    }
                  }}
                >
                  <RotateCcw size={16} /> Reset Progress
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
