import React from 'react';

export function WelcomeHeroIllustration() {
  return (
    <svg
      viewBox="0 0 720 260"
      width="100%"
      style={{ display: 'block', maxHeight: 260, borderRadius: 18, background: 'linear-gradient(135deg, #eaf1fc 0%, #fff9ee 52%, #e6f6f4 100%)' }}
      role="img"
      aria-label="Children and Byte the mascot listening to everyday conversations and school sounds"
    >
      {/* Decorative soft clouds */}
      <circle cx="95" cy="52" r="28" fill="#ffffff" opacity="0.85" />
      <circle cx="122" cy="56" r="22" fill="#ffffff" opacity="0.85" />
      <circle cx="605" cy="48" r="26" fill="#ffffff" opacity="0.85" />
      <circle cx="632" cy="54" r="20" fill="#ffffff" opacity="0.85" />

      {/* Ground hill */}
      <path d="M0 212 Q180 182 360 205 T720 198 L720 260 L0 260 Z" fill="#d9efe9" />

      {/* Left: Child A speaking */}
      <circle cx="170" cy="118" r="30" fill="#FDBA74" />
      <path d="M142 114 C142 86 198 86 198 114" fill="#1F2937" />
      <circle cx="160" cy="118" r="3.5" fill="#1F2937" />
      <circle cx="180" cy="118" r="3.5" fill="#1F2937" />
      <path d="M162 130 Q170 137 178 130" fill="none" stroke="#1F2937" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="142" y="148" width="56" height="58" rx="18" fill="#1F5FBF" />

      {/* Speech Bubble with Sound Waves */}
      <rect x="218" y="64" width="120" height="56" rx="18" fill="#ffffff" stroke="#1F5FBF" strokeWidth="3" />
      <polygon points="222,102 204,116 232,114" fill="#ffffff" stroke="#1F5FBF" strokeWidth="2.5" />
      <rect x="242" y="84" width="7" height="16" rx="3.5" fill="#1F5FBF" />
      <rect x="256" y="76" width="7" height="32" rx="3.5" fill="#0F766E" />
      <rect x="270" y="80" width="7" height="24" rx="3.5" fill="#FFC83D" />
      <rect x="284" y="74" width="7" height="36" rx="3.5" fill="#1F5FBF" />
      <rect x="298" y="82" width="7" height="20" rx="3.5" fill="#0F766E" />

      {/* Center: Byte Mascot with Headphones */}
      <line x1="360" y1="68" x2="360" y2="82" stroke="#1F5FBF" strokeWidth="4" strokeLinecap="round" />
      <circle cx="360" cy="64" r="6" fill="#FFC83D" stroke="#1F2937" strokeWidth="2" />
      <path d="M326 112 C326 84 394 84 394 112" fill="none" stroke="#1F5FBF" strokeWidth="7" strokeLinecap="round" />
      <rect x="328" y="88" width="64" height="46" rx="20" fill="#0F766E" />
      <rect x="336" y="96" width="48" height="30" rx="12" fill="#ffffff" />
      <rect x="318" y="100" width="12" height="22" rx="6" fill="#FFC83D" stroke="#1F2937" strokeWidth="2" />
      <rect x="390" y="100" width="12" height="22" rx="6" fill="#FFC83D" stroke="#1F2937" strokeWidth="2" />
      <circle cx="348" cy="109" r="4" fill="#1F2937" />
      <circle cx="372" cy="109" r="4" fill="#1F2937" />
      <path d="M352 118 Q360 124 368 118" fill="none" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="332" y="134" width="56" height="58" rx="16" fill="#1F5FBF" />
      <rect x="342" y="144" width="36" height="24" rx="8" fill="#FFF9EE" />

      {/* Right: Child B listening with yellow star */}
      <circle cx="546" cy="118" r="30" fill="#FCD5B5" />
      <path d="M518 112 C518 82 574 82 574 112" fill="#7C2D12" />
      <circle cx="536" cy="118" r="3.5" fill="#1F2937" />
      <circle cx="556" cy="118" r="3.5" fill="#1F2937" />
      <path d="M538 130 Q546 136 554 130" fill="none" stroke="#1F2937" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="518" y="148" width="56" height="58" rx="18" fill="#0F766E" />

      {/* Right Speech/Listening Ear Card */}
      <rect x="424" y="68" width="84" height="52" rx="16" fill="#FFF9EE" stroke="#FFC83D" strokeWidth="3" />
      <polygon points="466,80 472,92 486,94 476,102 478,114 466,108 454,114 456,102 446,94 460,92" fill="#FFC83D" />

      {/* Musical notes */}
      <text x="80" y="168" fontSize="28" fill="#1F5FBF" fontWeight="bold">♪</text>
      <text x="625" y="164" fontSize="30" fill="#0F766E" fontWeight="bold">♫</text>
    </svg>
  );
}

export function LessonIllustration({ lessonId, height = 148 }) {
  const scenes = {
    'lesson-01': {
      bg: 'linear-gradient(135deg, #eaf1fc 0%, #dbeafe 100%)',
      accent: '#1F5FBF',
      render: () => (
        <g>
          <circle cx="110" cy="86" r="24" fill="#FDBA74" />
          <rect x="88" y="110" width="44" height="44" rx="14" fill="#1F5FBF" />
          <circle cx="210" cy="86" r="24" fill="#FCD5B5" />
          <rect x="188" y="110" width="44" height="44" rx="14" fill="#0F766E" />
          <rect x="118" y="24" width="66" height="34" rx="12" fill="#ffffff" stroke="#1F5FBF" strokeWidth="3" />
          <circle cx="138" cy="41" r="4" fill="#1F5FBF" />
          <circle cx="151" cy="41" r="4" fill="#0F766E" />
          <circle cx="164" cy="41" r="4" fill="#FFC83D" />
        </g>
      ),
    },
    'lesson-02': {
      bg: 'linear-gradient(135deg, #e6f6f4 0%, #ccfbf1 100%)',
      accent: '#0F766E',
      render: () => (
        <g>
          <rect x="76" y="34" width="110" height="92" rx="14" fill="#ffffff" stroke="#0F766E" strokeWidth="3" />
          <line x1="94" y1="58" x2="164" y2="58" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
          <line x1="94" y1="80" x2="148" y2="80" stroke="#FFC83D" strokeWidth="8" strokeLinecap="round" />
          <line x1="94" y1="102" x2="156" y2="102" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
          <circle cx="212" cy="82" r="26" fill="#fff9ee" stroke="#1F5FBF" strokeWidth="5" />
          <line x1="230" y1="101" x2="250" y2="122" stroke="#1F5FBF" strokeWidth="7" strokeLinecap="round" />
        </g>
      ),
    },
    'lesson-03': {
      bg: 'linear-gradient(135deg, #fff4cc 0%, #fef3c7 100%)',
      accent: '#B45309',
      render: () => (
        <g>
          <rect x="52" y="36" width="66" height="84" rx="14" fill="#ffffff" stroke="#1F5FBF" strokeWidth="3" />
          <text x="85" y="92" textAnchor="middle" fontSize="36" fontWeight="800" fill="#1F5FBF">12</text>
          <rect x="128" y="36" width="66" height="84" rx="14" fill="#ffffff" stroke="#0F766E" strokeWidth="3" />
          <path d="M161 52 C148 52 140 62 140 73 C140 90 161 106 161 106 C161 106 182 90 182 73 C182 62 174 52 161 52 Z" fill="#0F766E" />
          <circle cx="161" cy="73" r="7" fill="#ffffff" />
          <rect x="204" y="36" width="66" height="84" rx="14" fill="#ffffff" stroke="#B45309" strokeWidth="3" />
          <circle cx="237" cy="68" r="14" fill="#FFC83D" />
          <rect x="218" y="88" width="38" height="20" rx="10" fill="#B45309" />
        </g>
      ),
    },
    'lesson-04': {
      bg: 'linear-gradient(135deg, #eaf1fc 0%, #e0e7ff 100%)',
      accent: '#1F5FBF',
      render: () => (
        <g>
          <rect x="64" y="32" width="192" height="96" rx="18" fill="#ffffff" stroke="#1F5FBF" strokeWidth="3" />
          <circle cx="106" cy="80" r="20" fill="#FFC83D" stroke="#1F2937" strokeWidth="2.5" />
          <path d="M138 80 L176 80 M166 68 L178 80 L166 92" fill="none" stroke="#0F766E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="192" y="58" width="44" height="44" rx="10" fill="#1F5FBF" />
        </g>
      ),
    },
    'lesson-05': {
      bg: 'linear-gradient(135deg, #e6f6f4 0%, #d1fae5 100%)',
      accent: '#0F766E',
      render: () => (
        <g>
          <polygon points="84,78 164,42 164,114 84,88" fill="#1F5FBF" />
          <rect x="66" y="72" width="22" height="22" rx="6" fill="#0F766E" />
          <rect x="86" y="92" width="14" height="30" rx="6" fill="#1F2937" />
          <path d="M182 54 Q202 78 182 102" fill="none" stroke="#FFC83D" strokeWidth="6" strokeLinecap="round" />
          <path d="M202 42 Q230 78 202 114" fill="none" stroke="#0F766E" strokeWidth="6" strokeLinecap="round" />
        </g>
      ),
    },
    'lesson-06': {
      bg: 'linear-gradient(135deg, #fff9ee 0%, #fde68a 100%)',
      accent: '#B45309',
      render: () => (
        <g>
          <rect x="60" y="34" width="88" height="88" rx="16" fill="#ffffff" stroke="#1F5FBF" strokeWidth="3" />
          <circle cx="104" cy="68" r="18" fill="#FFC83D" />
          <polygon points="80,108 104,84 128,108" fill="#0F766E" />
          <rect x="172" y="34" width="88" height="88" rx="16" fill="#ffffff" stroke="#0F766E" strokeWidth="3" />
          <polygon points="216,52 224,70 244,72 229,85 233,104 216,95 199,104 203,85 188,72 208,70" fill="#1F5FBF" />
        </g>
      ),
    },
    'lesson-07': {
      bg: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)',
      accent: '#BE185D',
      render: () => (
        <g>
          <circle cx="108" cy="78" r="34" fill="#ecfdf5" stroke="#1B7F3B" strokeWidth="3.5" />
          <circle cx="97" cy="72" r="4" fill="#1B7F3B" />
          <circle cx="119" cy="72" r="4" fill="#1B7F3B" />
          <path d="M94 86 Q108 98 122 86" fill="none" stroke="#1B7F3B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="212" cy="78" r="34" fill="#fffbeb" stroke="#B45309" strokeWidth="3.5" />
          <circle cx="201" cy="72" r="4" fill="#B45309" />
          <circle cx="223" cy="72" r="4" fill="#B45309" />
          <path d="M198 92 Q212 82 226 92" fill="none" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
        </g>
      ),
    },
    'lesson-08': {
      bg: 'linear-gradient(135deg, #eaf1fc 0%, #e0f2fe 100%)',
      accent: '#1F5FBF',
      render: () => (
        <g>
          <rect x="90" y="24" width="140" height="108" rx="16" fill="#ffffff" stroke="#1F5FBF" strokeWidth="3" />
          <rect x="132" y="16" width="56" height="18" rx="7" fill="#FFC83D" stroke="#1F2937" strokeWidth="2" />
          <line x1="112" y1="54" x2="206" y2="54" stroke="#1F5FBF" strokeWidth="6" strokeLinecap="round" />
          <line x1="112" y1="78" x2="188" y2="78" stroke="#0F766E" strokeWidth="6" strokeLinecap="round" />
          <line x1="112" y1="102" x2="196" y2="102" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
        </g>
      ),
    },
  };

  const scene = scenes[lessonId] || scenes['lesson-01'];

  return (
    <div
      style={{
        width: '100%',
        height,
        background: scene.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <svg viewBox="0 0 320 156" width="100%" height={height} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {scene.render()}
      </svg>
    </div>
  );
}

export function BadgeMedalSvg({ color = '#1F5FBF', earned = true, size = 84, isFinal = false }) {
  const fill = earned ? color : '#cbd5e1';
  const starFill = earned ? '#FFC83D' : '#e2e8f0';

  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
      {/* Ribbons */}
      <polygon points="38,76 26,112 46,102 54,114 58,78" fill={earned ? '#0F766E' : '#cbd5e1'} />
      <polygon points="82,76 94,112 74,102 66,114 62,78" fill={earned ? '#1F5FBF' : '#94a3b8'} />
      {/* Medal Outer Ring */}
      <circle cx="60" cy="52" r="36" fill={fill} stroke="#ffffff" strokeWidth="4" />
      <circle cx="60" cy="52" r="28" fill="#FFF9EE" stroke={starFill} strokeWidth="4" />
      {isFinal ? (
        <g>
          <path d="M44 40 H76 V52 C76 61 68 67 60 67 C52 67 44 61 44 52 Z" fill="#FFC83D" stroke="#B45309" strokeWidth="2.5" />
          <rect x="57" y="66" width="6" height="8" fill="#B45309" />
          <rect x="49" y="73" width="22" height="5" rx="2.5" fill="#B45309" />
        </g>
      ) : (
        <polygon
          points="60,31 66,44 80,46 70,55 72,69 60,62 48,69 50,55 40,46 54,44"
          fill={starFill}
          stroke={earned ? '#B45309' : '#94a3b8'}
          strokeWidth="2"
        />
      )}
    </svg>
  );
}
