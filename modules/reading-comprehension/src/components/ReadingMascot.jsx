import React from 'react';

/**
 * Pip: Original Intellia360 Reading Buddy mascot (flat friendly owl in Royal Violet scarf).
 * Moods: 'happy' | 'curious' | 'encouraging' | 'celebrating'
 */
export default function ReadingMascot({ mood = 'happy', size = 86 }) {
  const scarfColor =
    mood === 'celebrating' ? '#ffc83d' : mood === 'encouraging' ? '#0f766e' : '#6a3cf0';

  return (
    <div
      style={{
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
      aria-label={`Pip the Reading Owl looking ${mood}`}
    >
      <svg viewBox="0 0 120 120" width={size} height={size}>
        {/* Wings */}
        <ellipse cx="26" cy="70" rx="14" ry="22" fill="#4c1d95" transform="rotate(14 26 70)" />
        <ellipse cx="94" cy="70" rx="14" ry="22" fill="#4c1d95" transform="rotate(-14 94 70)" />

        {/* Body */}
        <ellipse cx="60" cy="72" rx="34" ry="34" fill="#6a3cf0" />
        <ellipse cx="60" cy="78" rx="23" ry="22" fill="#ece6ff" />

        {/* Head & Ear Tufts */}
        <polygon points="30,22 44,32 34,42" fill="#5228d6" />
        <polygon points="90,22 76,32 86,42" fill="#5228d6" />
        <circle cx="60" cy="46" r="28" fill="#6a3cf0" />

        {/* Eyes + Reading Glasses */}
        <circle cx="47" cy="45" r="11" fill="#ffffff" stroke="#1b1238" strokeWidth="2.5" />
        <circle cx="73" cy="45" r="11" fill="#ffffff" stroke="#1b1238" strokeWidth="2.5" />
        <line x1="58" y1="45" x2="62" y2="45" stroke="#1b1238" strokeWidth="2.5" />

        {mood === 'celebrating' ? (
          <g>
            <path d="M42 46 Q47 40 52 46" fill="none" stroke="#1b1238" strokeWidth="3" strokeLinecap="round" />
            <path d="M68 46 Q73 40 78 46" fill="none" stroke="#1b1238" strokeWidth="3" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <circle cx="48" cy="45" r="4.5" fill="#1b1238" />
            <circle cx="72" cy="45" r="4.5" fill="#1b1238" />
            <circle cx="49.5" cy="43.5" r="1.5" fill="#ffffff" />
            <circle cx="73.5" cy="43.5" r="1.5" fill="#ffffff" />
          </g>
        )}

        {/* Beak */}
        <polygon points="56,51 64,51 60,59" fill="#ffc83d" />

        {/* Scarf */}
        <rect x="36" y="64" width="48" height="10" rx="5" fill={scarfColor} />
        <rect x="68" y="68" width="10" height="16" rx="4" fill={scarfColor} />

        {/* Small Book Badge */}
        <rect x="48" y="82" width="24" height="16" rx="3" fill="#fff9ee" stroke="#1b1238" strokeWidth="1.5" />
        <line x1="60" y1="82" x2="60" y2="98" stroke="#6a3cf0" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
