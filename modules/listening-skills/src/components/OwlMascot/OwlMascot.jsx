import React from 'react';
import { Volume2, Square } from 'lucide-react';
import { useAudio } from '../../hooks/useAudio.js';

/**
 * Pip the Owl — Recreated directly from the AEIS Reading Comprehension mascot
 * (Royal Violet #6A3CF0 owl, round glasses, yellow beak, scarf, sound-wave badge)
 * with continuous smooth floating, swaying, natural blinking, speaking pulse,
 * and 8 child-friendly expressions:
 * 'happy' | 'excited' | 'thinking' | 'listening' | 'explaining' | 'surprised' | 'encouraging' | 'celebrating'
 */
export default function OwlMascot({
  mood = 'happy',
  size = 90,
  floating = true,
  speaking = false,
  altLabel,
}) {
  const scarfColor =
    mood === 'celebrating' || mood === 'excited'
      ? '#FFC83D'
      : mood === 'encouraging'
      ? '#0F766E'
      : '#6A3CF0';

  const isListening = mood === 'listening';
  const isThinking = mood === 'thinking';
  const isExplaining = mood === 'explaining';
  const isSurprised = mood === 'surprised';
  const isCelebrating = mood === 'celebrating' || mood === 'excited';

  return (
    <div
      className={floating ? `owl-float-loop ${isCelebrating ? 'is-celebrating' : ''}` : ''}
      style={{
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
      role="img"
      aria-label={altLabel || `Pip the Owl looking ${mood}`}
    >
      <svg viewBox="0 0 120 120" width={size} height={size}>
        {/* Sound wave arcs when listening or speaking */}
        {(isListening || speaking) && (
          <g fill="none" stroke="#FFC83D" strokeWidth="3" strokeLinecap="round">
            <path d="M12 44 Q6 55 12 66" />
            <path d="M108 44 Q114 55 108 66" />
          </g>
        )}

        {/* Wings */}
        {isCelebrating ? (
          <g>
            <ellipse cx="22" cy="58" rx="13" ry="22" fill="#4c1d95" transform="rotate(42 22 58)" />
            <ellipse cx="98" cy="58" rx="13" ry="22" fill="#4c1d95" transform="rotate(-42 98 58)" />
          </g>
        ) : isExplaining ? (
          <g>
            <ellipse cx="26" cy="70" rx="14" ry="22" fill="#4c1d95" className="owl-wing-left" />
            <ellipse cx="97" cy="60" rx="13" ry="21" fill="#4c1d95" transform="rotate(-38 97 60)" />
          </g>
        ) : (
          <g>
            <ellipse cx="26" cy="70" rx="14" ry="22" fill="#4c1d95" className="owl-wing-left" />
            <ellipse cx="94" cy="70" rx="14" ry="22" fill="#4c1d95" className="owl-wing-right" />
          </g>
        )}

        {/* Body */}
        <ellipse cx="60" cy="72" rx="34" ry="34" fill="#6a3cf0" />
        <ellipse cx="60" cy="78" rx="23" ry="22" fill="#ece6ff" />

        {/* Head & Ear Tufts */}
        <polygon points="30,22 44,32 34,42" fill="#5228d6" />
        <polygon points="90,22 76,32 86,42" fill="#5228d6" />
        <circle cx="60" cy="46" r="28" fill="#6a3cf0" />

        {/* Listening Ear Cup Accents when in listening mood */}
        {isListening && (
          <g>
            <path d="M30 46 C30 16, 90 16, 90 46" fill="none" stroke="#FFC83D" strokeWidth="4.5" strokeLinecap="round" />
            <rect x="23" y="39" width="8" height="16" rx="4" fill="#0F766E" stroke="#1B1238" strokeWidth="1.8" />
            <rect x="89" y="39" width="8" height="16" rx="4" fill="#0F766E" stroke="#1B1238" strokeWidth="1.8" />
          </g>
        )}

        {/* Eyes + Iconic Round Reading Glasses */}
        <circle cx="47" cy="45" r="11" fill="#ffffff" stroke="#1b1238" strokeWidth="2.5" />
        <circle cx="73" cy="45" r="11" fill="#ffffff" stroke="#1b1238" strokeWidth="2.5" />
        <line x1="58" y1="45" x2="62" y2="45" stroke="#1b1238" strokeWidth="2.5" />

        {/* Animated Eyes with natural blinking */}
        <g className="owl-blink-eyes">
          {isCelebrating ? (
            <g>
              <path d="M42 46 Q47 40 52 46" fill="none" stroke="#1b1238" strokeWidth="3" strokeLinecap="round" />
              <path d="M68 46 Q73 40 78 46" fill="none" stroke="#1b1238" strokeWidth="3" strokeLinecap="round" />
            </g>
          ) : isThinking ? (
            <g>
              <circle cx="49" cy="43.5" r="4.3" fill="#1b1238" />
              <circle cx="74" cy="43.5" r="4.3" fill="#1b1238" />
              <circle cx="50.5" cy="42" r="1.5" fill="#ffffff" />
              <circle cx="75.5" cy="42" r="1.5" fill="#ffffff" />
              <line x1="41" y1="36" x2="52" y2="37" stroke="#1b1238" strokeWidth="2" strokeLinecap="round" />
              <path d="M67 36 Q73 33 79 36" fill="none" stroke="#1b1238" strokeWidth="2" strokeLinecap="round" />
            </g>
          ) : isSurprised ? (
            <g>
              <circle cx="47" cy="45" r="5.5" fill="#1b1238" />
              <circle cx="73" cy="45" r="5.5" fill="#1b1238" />
              <circle cx="49" cy="43" r="2" fill="#ffffff" />
              <circle cx="75" cy="43" r="2" fill="#ffffff" />
            </g>
          ) : (
            <g>
              <circle cx="48" cy="45" r="4.5" fill="#1b1238" />
              <circle cx="72" cy="45" r="4.5" fill="#1b1238" />
              <circle cx="49.5" cy="43.5" r="1.5" fill="#ffffff" />
              <circle cx="73.5" cy="43.5" r="1.5" fill="#ffffff" />
            </g>
          )}
        </g>

        {/* Beak (pulses softly while speaking) */}
        <polygon
          points="56,51 64,51 60,59"
          fill="#ffc83d"
          className={speaking ? 'owl-beak-speaking' : ''}
        />

        {/* Scarf */}
        <rect x="36" y="64" width="48" height="10" rx="5" fill={scarfColor} />
        <rect x="68" y="68" width="10" height="16" rx="4" fill={scarfColor} />

        {/* Listening Sound-Wave Badge on Chest */}
        <rect x="48" y="82" width="24" height="16" rx="4" fill="#fff9ee" stroke="#1b1238" strokeWidth="1.5" />
        <rect x="53" y="87" width="2.5" height="6" rx="1.2" fill="#6a3cf0" />
        <rect x="58.5" y="84.5" width="2.5" height="11" rx="1.2" fill="#0f766e" />
        <rect x="64" y="87" width="2.5" height="6" rx="1.2" fill="#6a3cf0" />

        {/* Mood Sparkles / Thought Dots */}
        {isThinking && (
          <g>
            <circle cx="96" cy="24" r="3" fill="#ffc83d" />
            <circle cx="105" cy="15" r="4.5" fill="#ffc83d" />
          </g>
        )}
        {isCelebrating && (
          <polygon
            points="103,12 105,18 111,19 106,23 108,29 103,25 98,29 100,23 95,19 101,18"
            fill="#ffc83d"
          />
        )}
      </svg>
    </div>
  );
}

/**
 * Non-overlapping floating Pip the Owl companion bar with short spoken guidance.
 */
export function OwlCompanionBar({
  mood = 'happy',
  message,
  audioId = '',
  muted = false,
  autoPlay = false,
  resetKey = '',
  showAudioButton = true,
  accentColor = '#6a3cf0',
}) {
  const { isPlaying, isLoading, autoplayBlocked, play, stop } = useAudio({
    muted,
    resetKey: `owl-${resetKey}-${audioId || message}`,
    autoPlay,
    autoPlayAudioId: audioId,
    autoPlayText: audioId ? '' : message,
    autoPlayVoiceRole: 'owl',
    autoPlayStyle: mood === 'celebrating' || mood === 'excited' ? 'celebration' : 'instruction',
  });

  const handleToggle = () => {
    if (isPlaying || isLoading) {
      stop();
    } else {
      play(message, {
        audioId,
        isUserGesture: true,
        voiceRole: 'owl',
        style: mood === 'celebrating' || mood === 'excited' ? 'celebration' : 'instruction',
      });
    }
  };

  return (
    <div className="owl-companion-bar" style={{ borderColor: `${accentColor}38` }}>
      <OwlMascot mood={isPlaying ? 'explaining' : mood} size={78} floating={true} speaking={isPlaying} />
      <div style={{ flex: 1, minWidth: 200 }}>
        <div
          style={{
            fontSize: 12.5,
            fontWeight: 800,
            color: accentColor,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            marginBottom: 2,
          }}
        >
          Pip the Owl · Listening Companion
        </div>
        <p style={{ fontSize: 16.5, fontWeight: 700, color: 'var(--color-ink)', lineHeight: 1.45 }}>
          {message}
        </p>
      </div>
      {showAudioButton && (
        <button
          type="button"
          className={autoplayBlocked && !muted ? 'btn-accent' : 'btn-outline'}
          onClick={handleToggle}
          disabled={muted}
          aria-label={isPlaying ? 'Stop Pip speaking' : autoplayBlocked ? 'Enable Sound and hear Pip' : 'Listen to Pip'}
          style={{
            minHeight: 48,
            padding: '8px 16px',
            borderRadius: 999,
            borderColor: muted ? '#cbd5e1' : autoplayBlocked ? '#d97706' : accentColor,
            background: isPlaying ? accentColor : autoplayBlocked && !muted ? '#ffc83d' : '#ffffff',
            color: muted ? '#64748b' : isPlaying ? '#ffffff' : autoplayBlocked ? '#1b1238' : accentColor,
            fontSize: 14.5,
          }}
        >
          {isPlaying ? (
            <>
              <Square size={14} fill="currentColor" /> Stop
            </>
          ) : isLoading ? (
            <span>Loading...</span>
          ) : autoplayBlocked && !muted ? (
            <>
              <Volume2 size={17} /> Enable Sound
            </>
          ) : (
            <>
              <Volume2 size={17} /> {muted ? 'Muted' : 'Hear Pip'}
            </>
          )}
        </button>
      )}
    </div>
  );
}
