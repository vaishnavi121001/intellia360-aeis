import React from 'react';
import { ArrowLeft, Award, Home, Layers, Sparkles, Target, Volume2, VolumeX } from 'lucide-react';

export default function Navigation({
  view,
  activeLessonCode,
  audioMuted,
  onToggleMute,
  onGoWelcome,
  onGoObjectives,
  onGoLessons,
  onGoRewards,
  onGoMissions,
  onBack,
  completedCount = 0,
}) {
  const showBack = view !== 'welcome';

  return (
    <header className="aeis-header">
      <div className="container-page aeis-header-inner">
        {/* Intellia360 AEIS Brand Mark (Exact Reference Match) */}
        <button
          type="button"
          onClick={onGoWelcome}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'transparent',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            textAlign: 'left',
            minHeight: 48,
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
              flexShrink: 0,
            }}
            aria-hidden="true"
          >
            360
          </span>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15.5, color: 'var(--color-ink)', lineHeight: 1.15 }}>
              Intellia360 · P2 English
            </div>
            <div
              style={{
                fontSize: 11.5,
                color: 'var(--color-muted)',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              {activeLessonCode ? `LISTENING · ${activeLessonCode}` : 'LISTENING SKILLS'}
            </div>
          </div>
        </button>

        {/* Top Navigation Controls */}
        <nav aria-label="Main navigation" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {showBack && (
            <button
              type="button"
              className="btn-outline"
              onClick={onBack}
              style={{ minHeight: 44, padding: '6px 12px', fontSize: 14.5 }}
            >
              <ArrowLeft size={16} /> Back
            </button>
          )}

          <button
            type="button"
            className="btn-outline"
            onClick={onGoWelcome}
            style={{
              minHeight: 44,
              padding: '6px 13px',
              fontSize: 14.5,
              borderColor: view === 'welcome' ? 'var(--color-royal)' : undefined,
              background: view === 'welcome' ? 'var(--color-lavender-soft)' : undefined,
              color: view === 'welcome' ? 'var(--color-royal)' : undefined,
            }}
          >
            <Home size={16} /> Home
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={onGoObjectives}
            style={{
              minHeight: 44,
              padding: '6px 13px',
              fontSize: 14.5,
              borderColor: view === 'objectives' ? 'var(--color-royal)' : undefined,
              background: view === 'objectives' ? 'var(--color-lavender-soft)' : undefined,
              color: view === 'objectives' ? 'var(--color-royal)' : undefined,
            }}
          >
            <Target size={16} /> Goals
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={onGoLessons}
            style={{
              minHeight: 44,
              padding: '6px 13px',
              fontSize: 14.5,
              borderColor: view === 'dashboard' || view === 'lesson' ? 'var(--color-royal)' : undefined,
              background: view === 'dashboard' || view === 'lesson' ? 'var(--color-lavender-soft)' : undefined,
              color: view === 'dashboard' || view === 'lesson' ? 'var(--color-royal)' : undefined,
            }}
          >
            <Layers size={16} /> All Lessons
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={onGoMissions}
            style={{
              minHeight: 44,
              padding: '6px 13px',
              fontSize: 14.5,
              borderColor: view === 'missions' ? 'var(--color-royal)' : undefined,
              background: view === 'missions' ? 'var(--color-lavender-soft)' : undefined,
              color: view === 'missions' ? 'var(--color-royal)' : undefined,
            }}
          >
            <Sparkles size={16} /> Missions
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={onGoRewards}
            style={{
              minHeight: 44,
              padding: '6px 13px',
              fontSize: 14.5,
              borderColor: view === 'results' ? 'var(--color-royal)' : undefined,
              background: view === 'results' ? 'var(--color-lavender-soft)' : undefined,
              color: view === 'results' ? 'var(--color-royal)' : undefined,
            }}
          >
            <Award size={16} /> Badges ({completedCount}/8)
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={onToggleMute}
            aria-label={audioMuted ? 'Turn audio on' : 'Mute audio'}
            aria-pressed={audioMuted}
            style={{ minHeight: 44, padding: '6px 13px', fontSize: 14.5 }}
          >
            {audioMuted ? <VolumeX size={16} color="#b45309" /> : <Volume2 size={16} color="#6a3cf0" />}
            <span>{audioMuted ? 'Sound Off' : 'Sound On'}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
