import React from 'react';

/**
 * Pure visual SVG illustrations for listening picture-matching & instruction tasks.
 * IMPORTANT: Never renders text labels inside the image that could reveal the spoken answer.
 */
export default function PictureCardSvg({ sceneType, size = 132 }) {
  return (
    <svg
      viewBox="0 0 180 128"
      width="100%"
      style={{ maxWidth: size * 1.4, height: 'auto', display: 'block', borderRadius: 12, background: '#FFF9EE' }}
      aria-hidden="true"
    >
      {renderScene(sceneType)}
    </svg>
  );
}

function renderScene(type) {
  switch (type) {
    /* Conversations (L-01) */
    case 'conv-fruit-shop':
      return (
        <g>
          <rect x="16" y="76" width="148" height="34" rx="6" fill="#d97706" />
          <circle cx="52" cy="58" r="14" fill="#ef4444" />
          <circle cx="88" cy="58" r="14" fill="#FFC83D" />
          <circle cx="124" cy="58" r="14" fill="#1B7F3B" />
          <path d="M52 44 L55 36" stroke="#1B7F3B" strokeWidth="3" />
        </g>
      );
    case 'conv-library':
      return (
        <g>
          <rect x="24" y="24" width="132" height="84" rx="8" fill="#eaf1fc" stroke="#1F5FBF" strokeWidth="3" />
          <rect x="38" y="40" width="18" height="52" rx="3" fill="#1F5FBF" />
          <rect x="60" y="36" width="18" height="56" rx="3" fill="#0F766E" />
          <rect x="82" y="44" width="18" height="48" rx="3" fill="#FFC83D" />
          <rect x="104" y="38" width="18" height="54" rx="3" fill="#ef4444" />
        </g>
      );
    case 'conv-playground':
      return (
        <g>
          <rect x="12" y="96" width="156" height="22" rx="6" fill="#86efac" />
          <line x1="44" y1="30" x2="44" y2="96" stroke="#1F5FBF" strokeWidth="5" />
          <line x1="112" y1="30" x2="112" y2="96" stroke="#1F5FBF" strokeWidth="5" />
          <line x1="40" y1="30" x2="116" y2="30" stroke="#1F5FBF" strokeWidth="5" />
          <line x1="66" y1="30" x2="66" y2="76" stroke="#64748b" strokeWidth="2.5" />
          <line x1="90" y1="30" x2="90" y2="76" stroke="#64748b" strokeWidth="2.5" />
          <rect x="60" y="76" width="36" height="8" rx="3" fill="#FFC83D" />
          <circle cx="144" cy="84" r="14" fill="#ef4444" />
        </g>
      );
    case 'conv-classroom':
      return (
        <g>
          <rect x="26" y="20" width="128" height="56" rx="6" fill="#0F766E" stroke="#92400e" strokeWidth="4" />
          <rect x="48" y="88" width="84" height="24" rx="4" fill="#d97706" />
          <rect x="62" y="80" width="24" height="8" rx="2" fill="#1F5FBF" />
        </g>
      );

    /* Picture Matching (L-06) - shapes, colours, positions, actions */
    case 'red-ball-under-table':
      return (
        <g>
          <rect x="34" y="54" width="112" height="12" rx="4" fill="#b45309" />
          <rect x="42" y="66" width="10" height="44" fill="#92400e" />
          <rect x="128" y="66" width="10" height="44" fill="#92400e" />
          <circle cx="90" cy="96" r="15" fill="#dc2626" />
        </g>
      );
    case 'red-ball-on-table':
      return (
        <g>
          <rect x="34" y="62" width="112" height="12" rx="4" fill="#b45309" />
          <rect x="42" y="74" width="10" height="36" fill="#92400e" />
          <rect x="128" y="74" width="10" height="36" fill="#92400e" />
          <circle cx="90" cy="47" r="15" fill="#dc2626" />
        </g>
      );
    case 'blue-ball-on-table':
      return (
        <g>
          <rect x="34" y="62" width="112" height="12" rx="4" fill="#b45309" />
          <rect x="42" y="74" width="10" height="36" fill="#92400e" />
          <rect x="128" y="74" width="10" height="36" fill="#92400e" />
          <circle cx="90" cy="47" r="15" fill="#1F5FBF" />
        </g>
      );
    case 'blue-ball-beside-box':
      return (
        <g>
          <rect x="44" y="56" width="46" height="46" rx="6" fill="#FFC83D" stroke="#92400e" strokeWidth="3" />
          <circle cx="120" cy="87" r="15" fill="#1F5FBF" />
        </g>
      );
    case 'two-yellow-stars-big-circle':
      return (
        <g>
          <circle cx="56" cy="64" r="30" fill="#1F5FBF" />
          <polygon points="120,26 125,38 138,39 128,48 131,60 120,54 109,60 112,48 102,39 115,38" fill="#FFC83D" stroke="#b45309" strokeWidth="2" />
          <polygon points="146,66 151,78 164,79 154,88 157,100 146,94 135,100 138,88 128,79 141,78" fill="#FFC83D" stroke="#b45309" strokeWidth="2" />
        </g>
      );
    case 'one-yellow-star-small-circle':
      return (
        <g>
          <circle cx="58" cy="66" r="14" fill="#1F5FBF" />
          <polygon points="126,42 132,56 147,57 136,67 139,82 126,74 113,82 116,67 105,57 120,56" fill="#FFC83D" stroke="#b45309" strokeWidth="2" />
        </g>
      );
    case 'two-green-triangles-square':
      return (
        <g>
          <rect x="28" y="42" width="42" height="42" rx="4" fill="#FFC83D" />
          <polygon points="98,40 78,86 118,86" fill="#1B7F3B" />
          <polygon points="142,40 122,86 162,86" fill="#1B7F3B" />
        </g>
      );
    case 'three-blue-squares':
      return (
        <g>
          <rect x="24" y="48" width="34" height="34" rx="4" fill="#1F5FBF" />
          <rect x="72" y="48" width="34" height="34" rx="4" fill="#1F5FBF" />
          <rect x="120" y="48" width="34" height="34" rx="4" fill="#1F5FBF" />
        </g>
      );
    case 'cat-on-green-mat':
      return (
        <g>
          <ellipse cx="90" cy="96" rx="64" ry="16" fill="#1B7F3B" />
          <circle cx="90" cy="54" r="18" fill="#fb923c" />
          <polygon points="75,42 78,24 88,38" fill="#fb923c" />
          <polygon points="105,42 102,24 92,38" fill="#fb923c" />
          <ellipse cx="90" cy="80" rx="20" ry="16" fill="#fb923c" />
          <circle cx="84" cy="52" r="2.5" fill="#1F2937" />
          <circle cx="96" cy="52" r="2.5" fill="#1F2937" />
        </g>
      );
    case 'cat-under-tree':
      return (
        <g>
          <rect x="116" y="54" width="16" height="54" fill="#92400e" />
          <circle cx="124" cy="40" r="28" fill="#1B7F3B" />
          <circle cx="62" cy="86" r="14" fill="#fb923c" />
          <polygon points="50,76 52,64 60,74" fill="#fb923c" />
          <polygon points="74,76 72,64 64,74" fill="#fb923c" />
          <ellipse cx="62" cy="102" rx="16" ry="10" fill="#fb923c" />
        </g>
      );
    case 'dog-with-hat':
      return (
        <g>
          <ellipse cx="90" cy="88" rx="24" ry="18" fill="#a16207" />
          <circle cx="90" cy="58" r="18" fill="#a16207" />
          <rect x="70" y="34" width="40" height="8" rx="4" fill="#dc2626" />
          <rect x="78" y="20" width="24" height="16" rx="4" fill="#dc2626" />
          <circle cx="84" cy="56" r="2.5" fill="#1F2937" />
          <circle cx="96" cy="56" r="2.5" fill="#1F2937" />
        </g>
      );
    case 'bird-in-cage-open':
      return (
        <g>
          <path d="M52 104 L52 46 C52 24 128 24 128 46 L128 104 Z" fill="#e0f2fe" stroke="#1F5FBF" strokeWidth="3" />
          <circle cx="90" cy="70" r="14" fill="#FFC83D" />
          <polygon points="104,70 114,74 104,78" fill="#b45309" />
        </g>
      );
    case 'boy-reading-under-tree':
      return (
        <g>
          <rect x="34" y="48" width="16" height="64" fill="#92400e" />
          <circle cx="42" cy="34" r="26" fill="#1B7F3B" />
          <circle cx="108" cy="70" r="14" fill="#FDBA74" />
          <rect x="94" y="84" width="28" height="26" rx="8" fill="#1F5FBF" />
          <rect x="108" y="88" width="24" height="16" rx="2" fill="#ffffff" stroke="#1F2937" strokeWidth="2" />
        </g>
      );
    case 'girl-riding-red-bike':
      return (
        <g>
          <circle cx="58" cy="92" r="18" fill="none" stroke="#1F2937" strokeWidth="4" />
          <circle cx="122" cy="92" r="18" fill="none" stroke="#1F2937" strokeWidth="4" />
          <line x1="58" y1="92" x2="90" y2="68" stroke="#dc2626" strokeWidth="4" />
          <line x1="90" y1="68" x2="122" y2="92" stroke="#dc2626" strokeWidth="4" />
          <circle cx="88" cy="40" r="12" fill="#FCD5B5" />
          <rect x="78" y="52" width="20" height="22" rx="6" fill="#0F766E" />
        </g>
      );
    case 'girl-watering-flowers':
      return (
        <g>
          <circle cx="58" cy="48" r="14" fill="#FCD5B5" />
          <rect x="44" y="62" width="28" height="42" rx="8" fill="#0F766E" />
          <rect x="76" y="72" width="24" height="18" rx="4" fill="#1F5FBF" />
          <line x1="100" y1="78" x2="116" y2="68" stroke="#1F5FBF" strokeWidth="4" />
          <circle cx="132" cy="84" r="10" fill="#FFC83D" />
          <circle cx="152" cy="88" r="10" fill="#ef4444" />
          <line x1="132" y1="94" x2="132" y2="112" stroke="#1B7F3B" strokeWidth="4" />
          <line x1="152" y1="98" x2="152" y2="112" stroke="#1B7F3B" strokeWidth="4" />
        </g>
      );
    case 'boy-eating-apple':
      return (
        <g>
          <circle cx="84" cy="52" r="18" fill="#FDBA74" />
          <rect x="64" y="70" width="40" height="40" rx="12" fill="#1F5FBF" />
          <circle cx="116" cy="76" r="12" fill="#dc2626" />
          <line x1="116" y1="64" x2="118" y2="58" stroke="#1B7F3B" strokeWidth="3" />
        </g>
      );
    case 'green-bag-with-pencil':
      return (
        <g>
          <rect x="52" y="38" width="60" height="66" rx="14" fill="#1B7F3B" />
          <rect x="64" y="64" width="36" height="24" rx="6" fill="#86efac" />
          <rect x="122" y="42" width="12" height="58" rx="3" fill="#FFC83D" />
          <polygon points="122,42 128,28 134,42" fill="#FDBA74" />
        </g>
      );
    case 'blue-cup-and-spoon':
      return (
        <g>
          <rect x="46" y="46" width="52" height="56" rx="10" fill="#1F5FBF" />
          <path d="M98 58 C114 58 114 84 98 84" fill="none" stroke="#1F5FBF" strokeWidth="6" />
          <ellipse cx="136" cy="52" rx="10" ry="14" fill="#94a3b8" />
          <rect x="133" y="66" width="6" height="36" rx="3" fill="#94a3b8" />
        </g>
      );
    case 'clock-three-oclock':
      return (
        <g>
          <circle cx="90" cy="64" r="40" fill="#ffffff" stroke="#1F5FBF" strokeWidth="5" />
          <line x1="90" y1="64" x2="90" y2="34" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" />
          <line x1="90" y1="64" x2="112" y2="64" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
          <circle cx="90" cy="64" r="4" fill="#1F2937" />
        </g>
      );
    case 'umbrella-rain-boots':
      return (
        <g>
          <path d="M40 58 C40 28 110 28 110 58 Z" fill="#1F5FBF" />
          <line x1="75" y1="58" x2="75" y2="98" stroke="#1F2937" strokeWidth="4" />
          <rect x="116" y="66" width="18" height="38" rx="4" fill="#FFC83D" />
          <rect x="116" y="92" width="28" height="12" rx="4" fill="#FFC83D" />
        </g>
      );
    default:
      return (
        <g>
          <circle cx="90" cy="64" r="28" fill="#1F5FBF" />
          <circle cx="90" cy="64" r="14" fill="#FFC83D" />
        </g>
      );
  }
}
