import React from 'react';
import { ArrowLeft, BookOpen, ClipboardCheck, Home, Layers, Sparkles, Volume2, VolumeX } from 'lucide-react';

export default function HeaderNav({
  currentStage,
  onSelectStage,
  onGoAllLessons,
  onBack,
  onGoHome,
  audioMuted,
  onToggleMute,
}) {
  const showBackHome = currentStage !== 'welcome';
  const isLessons = currentStage === 'lessons' || currentStage === 'explore';
  const isPractice = currentStage === 'practice' || currentStage === 'games';
  const isExam = currentStage === 'assessment' || currentStage === 'results' || currentStage === 'completion';

  return (
    <header className="aeis-header">
      <div className="container-page aeis-header-inner">
        {/* Intellia360 AEIS Brand Mark */}
        <button
          type="button"
          onClick={onGoHome}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'transparent',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          <span
            style={{
              width: 38,
              height: 38,
              borderRadius: 11,
              background: 'linear-gradient(135deg, #2a0f63, #6a3cf0)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: 16,
              fontFamily: 'var(--font-heading)',
              boxShadow: '0 4px 10px -2px rgba(106, 60, 240, 0.35)',
            }}
            aria-hidden="true"
          >
            360
          </span>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15.5, color: 'var(--color-ink)', lineHeight: 1.15 }}>
              Intellia360 · P2 English
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--color-muted)', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              AEIS PREPARATION
            </div>
          </div>
        </button>

        {/* Clean Exam-Prep Top Navigation (No Cluttered Goals/Idea/Badge Strip) */}
        <nav aria-label="AEIS Exam Prep Navigation" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {showBackHome && (
            <button type="button" className="btn-outline" onClick={onBack} style={{ minHeight: 40, padding: '6px 12px', fontSize: 14.5 }}>
              <ArrowLeft size={16} /> Back
            </button>
          )}

          <button
            type="button"
            className="btn-outline"
            onClick={onGoHome}
            style={{
              minHeight: 40,
              padding: '6px 13px',
              fontSize: 14.5,
              borderColor: currentStage === 'welcome' ? 'var(--color-royal)' : undefined,
              background: currentStage === 'welcome' ? 'var(--color-lavender-soft)' : undefined,
              color: currentStage === 'welcome' ? 'var(--color-royal)' : undefined,
            }}
          >
            <Home size={16} /> Home
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={onGoAllLessons}
            style={{
              minHeight: 40,
              padding: '6px 13px',
              fontSize: 14.5,
              borderColor: isLessons ? 'var(--color-royal)' : undefined,
              background: isLessons ? 'var(--color-lavender-soft)' : undefined,
              color: isLessons ? 'var(--color-royal)' : undefined,
            }}
          >
            <Layers size={16} /> All Lessons
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={() => onSelectStage('missions')}
            style={{
              minHeight: 40,
              padding: '6px 13px',
              fontSize: 14.5,
              borderColor: currentStage === 'missions' ? 'var(--color-royal)' : undefined,
              background: currentStage === 'missions' ? 'var(--color-lavender-soft)' : undefined,
              color: currentStage === 'missions' ? 'var(--color-royal)' : undefined,
            }}
          >
            <Sparkles size={16} /> Missions
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={() => onSelectStage('practice')}
            style={{
              minHeight: 40,
              padding: '6px 13px',
              fontSize: 14.5,
              borderColor: isPractice ? 'var(--color-royal)' : undefined,
              background: isPractice ? 'var(--color-lavender-soft)' : undefined,
              color: isPractice ? 'var(--color-royal)' : undefined,
            }}
          >
            <BookOpen size={16} /> Exam Practise
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={() => onSelectStage('assessment')}
            style={{
              minHeight: 40,
              padding: '6px 13px',
              fontSize: 14.5,
              borderColor: isExam ? 'var(--color-royal)' : undefined,
              background: isExam ? 'var(--color-lavender-soft)' : undefined,
              color: isExam ? 'var(--color-royal)' : undefined,
            }}
          >
            <ClipboardCheck size={16} /> Mock Exam
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={onToggleMute}
            aria-label={audioMuted ? 'Turn audio on' : 'Mute audio'}
            style={{ minHeight: 40, padding: '6px 13px', fontSize: 14.5 }}
          >
            {audioMuted ? <VolumeX size={16} color="#b45309" /> : <Volume2 size={16} color="#6a3cf0" />}
            <span>{audioMuted ? 'Sound Off' : 'Sound On'}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
