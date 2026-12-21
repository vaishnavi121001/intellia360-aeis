import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Play, Sparkles } from 'lucide-react';
import { LESSON_PHASES } from '../../utils/storage.js';
import { LESSON_STORIES } from '../../data/stories.js';
import { getActivitiesByLesson } from '../../data/activities.js';
import { OwlCompanionBar } from '../../components/OwlMascot/OwlMascot.jsx';
import AudioPlayer from '../../components/AudioPlayer/AudioPlayer.jsx';
import FeedbackPanel from '../../components/FeedbackPanel.jsx';
import PictureCardSvg from '../../components/PictureCardSvg.jsx';
import StoryPlayer from '../../components/InteractiveActivities/StoryPlayer.jsx';
import PracticeActivityView from '../../components/InteractiveActivities/PracticeActivityView.jsx';
import { playAudioEntry, stopAllAudio } from '../../utils/audioCache.js';
import { checkOptionAnswer, shuffleItems } from '../../utils/scoring.js';

const PHASE_ICONS = {
  introduction: BookOpen,
  story: Play,
  practice: Sparkles,
};

export default function LessonPlayer({
  lesson,
  lessonProgress,
  muted,
  onGoPhase,
  onMarkIntroDone,
  onMarkStoryDone,
  onMarkActivitySolved,
  onBackToLessons,
  onOpenRewards,
}) {
  const currentPhase = lessonProgress.currentPhase || 'introduction';
  const completedPhases = lessonProgress.completedPhases || [];
  const story = LESSON_STORIES[lesson.id];
  const activities = useMemo(() => getActivitiesByLesson(lesson.id), [lesson.id]);

  const [discPick, setDiscPick] = useState('');
  const [discStatus, setDiscStatus] = useState(null);
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    setDiscPick('');
    setDiscStatus(null);
    setImgErr(false);
  }, [lesson.id]);

  const discOptions = useMemo(
    () => shuffleItems(lesson.introduction.discovery.options || []),
    [lesson.id]
  );

  const solvedCount = activities.filter(
    (a) => Boolean((lessonProgress.practiceSolved || {})[a.id])
  ).length;

  const switchPhase = (phaseId, markCurDone = false) => {
    stopAllAudio();
    onGoPhase(lesson.id, phaseId, markCurDone ? currentPhase : null);
  };

  const handleDiscoveryPick = (optId) => {
    if (discStatus === 'correct') return;
    setDiscPick(optId);
    if (checkOptionAnswer(optId, lesson.introduction.discovery.correctAnswer)) {
      setDiscStatus('correct');
      onMarkIntroDone(lesson.id);
      playAudioEntry({ audioId: 'common-correct', muted });
    } else {
      setDiscStatus('retry');
      playAudioEntry({ audioId: 'common-retry', muted });
    }
  };

  const intro = lesson.introduction;

  return (
    <div style={{ maxWidth: 1020, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Clean Lesson Breadcrumb + 3-Phase Hierarchy Tabs (Exact AEIS Reference Match) */}
      <div className="learn-card" style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-outline"
              onClick={onBackToLessons}
              style={{ minHeight: 44, padding: '5px 12px', fontSize: 14 }}
            >
              <ArrowLeft size={15} /> All Lessons
            </button>
            <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--color-ink)' }}>
              <span style={{ color: lesson.color }}>Lesson {lesson.num}:</span> {lesson.title}
            </div>
          </div>

          <span style={{ fontSize: 14, fontWeight: 800, color: lesson.color }}>
            Practice: {solvedCount} / {activities.length}
          </span>
        </div>

        <div className="lesson-stepper-tabs" role="tablist" aria-label="Lesson phases">
          {LESSON_PHASES.map((p) => {
            const Icon = PHASE_ICONS[p.id];
            const isAct = currentPhase === p.id;
            const isDone = completedPhases.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={isAct}
                onClick={() => switchPhase(p.id, false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  minHeight: 48,
                  padding: '8px 12px',
                  borderRadius: 12,
                  border: isAct ? `2px solid ${lesson.color}` : isDone ? '1.5px solid #86efac' : '1.5px solid var(--color-line)',
                  background: isAct ? lesson.color : isDone ? '#ecfdf5' : '#ffffff',
                  color: isAct ? '#ffffff' : isDone ? '#1b7f3b' : 'var(--color-ink)',
                  fontWeight: 800,
                  fontSize: 15,
                  cursor: 'pointer',
                  transition: 'all 180ms ease',
                }}
              >
                <Icon size={16} />
                <span>
                  {p.num}. {p.label} {isDone && !isAct ? '✓' : ''}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================== PHASE 1: INTRODUCTION ==================== */}
      {currentPhase === 'introduction' && (
        <div className="learn-card" style={{ maxWidth: 900, width: '100%', margin: '0 auto', padding: '24px 26px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <span style={{ fontSize: 12.5, fontWeight: 800, color: lesson.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Phase 1 · Introduction
            </span>
            <h2 className="lesson-heading" style={{ fontSize: 26 }}>
              {lesson.title}
            </h2>
          </div>

          {/* Floating Pip the Owl Welcome with Automatic Audio */}
          <OwlCompanionBar
            mood={discStatus === 'correct' ? 'celebrating' : discStatus === 'retry' ? 'encouraging' : 'happy'}
            message={intro.owlWelcome}
            audioId={intro.welcomeAudioId}
            autoPlay={true}
            muted={muted}
            resetKey={`intro-owl-${lesson.id}-${currentPhase}`}
            accentColor={lesson.color}
          />

          {/* Glossy 3D Lesson Artwork */}
          <div
            style={{
              borderRadius: 22,
              padding: 5,
              background: `linear-gradient(135deg, ${lesson.color}66, #ffc83d88, #0f766e66)`,
              boxShadow: '0 16px 36px -14px rgba(42, 15, 99, 0.25)',
            }}
          >
            <div style={{ borderRadius: 18, overflow: 'hidden', background: '#ffffff' }}>
              {!imgErr ? (
                <img
                  src={lesson.image}
                  alt={`${lesson.title} 3D illustration`}
                  loading="eager"
                  decoding="async"
                  onError={() => setImgErr(true)}
                  style={{ display: 'block', width: '100%', height: 260, objectFit: 'cover', objectPosition: 'center 35%' }}
                />
              ) : (
                <div style={{ height: 260, background: `linear-gradient(135deg, ${lesson.color}, #0f766e)` }} />
              )}
            </div>
          </div>

          {/* What You Will Learn + Key Listening Strategy */}
          <div style={{ padding: 18, borderRadius: 18, background: 'var(--color-cream)', border: '1.5px solid var(--color-warm-border)', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontWeight: 800, fontSize: 18, color: lesson.color }}>
              {intro.conceptTitle}
            </div>
            <p style={{ fontSize: 17.5, fontWeight: 700, color: 'var(--color-ink)', lineHeight: 1.5 }}>
              {intro.conceptSummary}
            </p>

            <div className="grid-3" style={{ gap: 10 }}>
              {intro.tips.map((tip) => (
                <div
                  key={tip}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: '#ffffff',
                    border: `1.5px solid ${lesson.color}30`,
                    fontSize: 15,
                    fontWeight: 800,
                    textAlign: 'center',
                  }}
                >
                  {tip}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--color-muted)', textTransform: 'uppercase' }}>
                What You Will Learn:
              </div>
              {lesson.objectives.map((obj) => (
                <div key={obj} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 15.5, fontWeight: 700 }}>
                  <CheckCircle2 size={17} color={lesson.color} style={{ flexShrink: 0 }} />
                  <span>{obj}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Small Interactive Discovery Activity */}
          <div className="learn-card" style={{ padding: 18, border: `2px solid ${lesson.color}30`, background: '#faf8ff' }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: lesson.color, textTransform: 'uppercase', marginBottom: 4 }}>
              Try a Quick Listening Discovery
            </div>
            <p style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 12 }}>{intro.discovery.prompt}</p>

            <div className="listening-workspace">
              <AudioPlayer
                audioId={intro.discovery.audioId}
                title={intro.demoVisualLabel}
                subtitle="Listen carefully first!"
                muted={muted}
                resetKey={`disc-${lesson.id}`}
                accentColor={lesson.color}
                revealTranscript={discStatus === 'correct'}
              />

              <div>
                <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 10 }}>{intro.discovery.question}</h3>

                {intro.discovery.type === 'picture' ? (
                  <div className="grid-3" style={{ gap: 10 }}>
                    {discOptions.map((opt, oIdx) => {
                      const sel = discPick === opt.id;
                      const cls = sel && discStatus === 'correct' ? 'is-correct' : sel && discStatus === 'retry' ? 'is-retry' : '';
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={`visual-choice-card ${cls}`}
                          aria-label={`Picture option ${oIdx + 1}`}
                          onClick={() => handleDiscoveryPick(opt.id)}
                        >
                          <PictureCardSvg sceneType={opt.sceneType} />
                          <span style={{ fontWeight: 800, fontSize: 13.5, color: 'var(--color-muted)' }}>
                            Picture {oIdx + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {discOptions.map((opt) => {
                      const sel = discPick === opt.id;
                      const cls = sel && discStatus === 'correct' ? 'is-correct' : sel && discStatus === 'retry' ? 'is-retry' : '';
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={`btn-option ${cls}`}
                          onClick={() => handleDiscoveryPick(opt.id)}
                        >
                          <span>{opt.text}</span>
                          {sel && discStatus === 'correct' && <span>✓</span>}
                        </button>
                      );
                    })}
                  </div>
                )}

                <FeedbackPanel
                  status={discStatus}
                  message={
                    discStatus === 'correct'
                      ? intro.discovery.explanation
                      : discStatus === 'retry'
                      ? 'Replay the audio clip and listen once more!'
                      : ''
                  }
                />
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="btn-main"
              onClick={() => {
                onMarkIntroDone(lesson.id);
                switchPhase('story', true);
              }}
              style={{ background: lesson.color }}
            >
              <Play size={18} fill="currentColor" />
              <span>Next Phase: Animated Story</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* ==================== PHASE 2: STORY ==================== */}
      {currentPhase === 'story' && story && (
        <StoryPlayer
          lesson={lesson}
          story={story}
          muted={muted}
          onMarkStoryDone={() => onMarkStoryDone(lesson.id)}
          onGoPractice={() => switchPhase('practice', true)}
        />
      )}

      {/* ==================== PHASE 3: PRACTICE ==================== */}
      {currentPhase === 'practice' && (
        <PracticeActivityView
          lesson={lesson}
          activities={activities}
          solvedMap={lessonProgress.practiceSolved || {}}
          muted={muted}
          onMarkSolved={(actId) => onMarkActivitySolved(lesson.id, actId, activities.length)}
          onFinishLesson={() => {
            stopAllAudio();
            onOpenRewards();
          }}
        />
      )}
    </div>
  );
}
