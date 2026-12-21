import React from 'react';
import { ArrowRight, CheckCircle2, Play, RotateCcw, Sparkles } from 'lucide-react';
import ReadingMascot from '../components/ReadingMascot.jsx';
import ReadAloudButton from '../components/ReadAloudButton.jsx';
import { SUBTOPICS } from '../data/subtopics.js';

const WELCOME_SPEECH =
  'Hello Reader! I am Pip the Owl. Join me across Singapore to master Primary 2 reading comprehension step by step!';

const WHAT_YOU_WILL_LEARN = [
  { num: 1, text: 'Reading short stories and informational passages.', subId: 'short-stories', color: '#6a3cf0', bg: '#f4efff' },
  { num: 2, text: 'Identifying main ideas and supporting details.', subId: 'main-idea-details', color: '#1f5fbf', bg: '#edf4ff' },
  { num: 3, text: 'Understanding characters, events and settings.', subId: 'characters-events-settings', color: '#7c3aed', bg: '#f6f0ff' },
  { num: 4, text: 'Answering WH questions.', subId: 'wh-questions', color: '#0284c7', bg: '#ecfaff' },
  { num: 5, text: 'Identifying sequence of events.', subId: 'sequence-events', color: '#b45309', bg: '#fff7e6' },
  { num: 6, text: 'Understanding vocabulary in context.', subId: 'vocabulary-context', color: '#0f766e', bg: '#e9fbf4' },
  { num: 7, text: 'Making simple inferences.', subId: 'simple-inferences', color: '#be185d', bg: '#fdf0f7' },
  { num: 8, text: 'Understanding instructions and notices.', subId: 'instructions-notices', color: '#4338ca', bg: '#eef1ff' },
  { num: 9, text: 'Matching descriptions with information.', subId: 'matching-descriptions', color: '#0d9488', bg: '#ebfbf9' },
  { num: 10, text: 'Reading emails, messages and short articles.', subId: 'emails-messages-articles', color: '#6a3cf0', bg: '#f4efff' },
];

export default function StageA_Welcome({
  completedCount = 0,
  completedLessonsCount = 0,
  muted,
  onStart,
  onOpenTopic,
  onResetProgress,
}) {
  const hasStarted = completedCount > 0 || completedLessonsCount > 0;

  return (
    <div style={{ maxWidth: 960, margin: '0 auto' }}>
      <div className="learn-card">
        {/* COMPACT HEADER: READING COMPREHENSION */}
        <div
          className="card-hero-band"
          style={{
            padding: '16px 22px',
            textAlign: 'center',
          }}
        >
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
            <Sparkles size={14} /> AEIS PREPARATION · PRIMARY 2 ENGLISH
          </div>
          <h1 className="screen-title" style={{ margin: 0, fontSize: 'clamp(24px, 3vw, 32px)' }}>
            Reading Comprehension
          </h1>
        </div>

        <div style={{ padding: '22px 24px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* HORIZONTALLY WIDER CUTE OWL STORY ARTWORK + ONE CLEAR START/CONTINUE ACTION */}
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
              <img
                src="./assets/images/welcome-owl-story.jpg"
                alt="Pip the Owl reading a glowing storybook to Primary 2 children in the clouds"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                style={{
                  display: 'block',
                  width: '100%',
                  maxHeight: 285,
                  borderRadius: 19,
                  objectFit: 'cover',
                  objectPosition: 'center 42%',
                }}
              />
            </div>

            <button type="button" className="btn-main" onClick={onStart} style={{ minWidth: 240 }}>
              <Play size={18} fill="currentColor" />
              <span>{hasStarted ? 'Continue Learning' : 'Start Learning'}</span>
              <ArrowRight size={18} />
            </button>
          </div>

          {/* EXTRA-GLOSSY SHINY "WHAT YOU WILL LEARN" BOX (TAP ANY TOPIC TO OPEN LESSON) */}
          <section
            aria-label="What You Will Learn"
            style={{
              position: 'relative',
              borderRadius: 26,
              padding: 4,
              background: 'linear-gradient(135deg, rgba(106,60,240,0.42), rgba(255,200,61,0.55), rgba(15,118,110,0.42))',
              boxShadow: '0 22px 46px -18px rgba(42, 15, 99, 0.28)',
            }}
          >
            <div
              style={{
                position: 'relative',
                borderRadius: 22,
                padding: '22px 22px 20px',
                background: 'linear-gradient(155deg, #ffffff 0%, #f5f1ff 50%, #edfdf8 100%)',
                boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.98)',
                overflow: 'hidden',
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: -48,
                  left: '-8%',
                  width: '116%',
                  height: 112,
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.22) 70%, rgba(255,255,255,0) 100%)',
                  borderRadius: '50%',
                  pointerEvents: 'none',
                }}
              />

              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
                  <div>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '4px 13px',
                        borderRadius: 999,
                        background: 'linear-gradient(90deg, #6a3cf0, #1f5fbf, #0f766e)',
                        color: '#ffffff',
                        fontSize: 12.5,
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        boxShadow: '0 4px 12px -4px rgba(106,60,240,0.45)',
                        marginBottom: 6,
                      }}
                    >
                      ✨ AEIS Primary 2 Syllabus · Tap Any Topic
                    </span>
                    <h2 className="lesson-heading" style={{ color: '#2a0f63', fontSize: 24 }}>
                      What You Will Learn
                    </h2>
                  </div>
                  <ReadAloudButton
                    text={`What you will learn: ${WHAT_YOU_WILL_LEARN.map((item) => item.text).join(' ')}`}
                    muted={muted}
                    label="Listen to Topics"
                  />
                </div>

                <div className="grid-2" style={{ gap: 11 }}>
                  {WHAT_YOU_WILL_LEARN.map((item) => (
                    <button
                      key={item.num}
                      type="button"
                      onClick={() => onOpenTopic(item.subId)}
                      className="learn-card--interactive"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        padding: '12px 14px',
                        borderRadius: 15,
                        background: `linear-gradient(135deg, rgba(255,255,255,0.98) 0%, ${item.bg} 100%)`,
                        border: `1.5px solid ${item.color}38`,
                        borderLeft: `5px solid ${item.color}`,
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.96), 0 8px 18px -10px rgba(27,18,56,0.18)',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: 10,
                            background: `linear-gradient(145deg, ${item.color}, #2a0f63)`,
                            color: '#ffffff',
                            fontSize: 13.5,
                            fontWeight: 800,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.45), 0 4px 10px -3px ${item.color}70`,
                          }}
                        >
                          {item.num}
                        </span>
                        <span style={{ fontSize: 15.5, fontWeight: 700, color: '#1b1238', lineHeight: 1.35 }}>
                          {item.text}
                        </span>
                      </div>
                      <ArrowRight size={16} color={item.color} style={{ flexShrink: 0 }} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CLEAN PIP SPEECH FOOTER + PROGRESS */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              flexWrap: 'wrap',
              padding: '14px 18px',
              borderRadius: 18,
              background: 'var(--color-cream)',
              border: '1.5px solid #f3e6c8',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1, minWidth: 240 }}>
              <ReadingMascot mood="happy" size={70} />
              <div>
                <p style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 6 }}>&ldquo;{WELCOME_SPEECH}&rdquo;</p>
                <ReadAloudButton text={WELCOME_SPEECH} muted={muted} label="Listen to Pip" />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              {completedLessonsCount > 0 && (
                <span style={{ padding: '5px 12px', borderRadius: 999, background: '#ecfdf5', color: '#1b7f3b', fontWeight: 800, fontSize: 14 }}>
                  <CheckCircle2 size={14} style={{ verticalAlign: 'text-bottom', marginRight: 4 }} />
                  {completedLessonsCount} / {SUBTOPICS.length} Lessons Done
                </span>
              )}
              {hasStarted && (
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    if (window.confirm('Reset your saved reading progress on this browser?')) {
                      onResetProgress();
                    }
                  }}
                >
                  <RotateCcw size={16} /> Reset Progress
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
