export function DetectiveHeroBanner() {
  return (
    <img
      src="/assets/images/s07/hero.jpg"
      alt="Ollie the Owl holding a magnifying glass with a kitten and a puppy in a sunny garden"
      style={{ width: '100%', height: 'auto', borderRadius: '18px', display: 'block', border: '2px solid var(--color-border)' }}
    />
  );
}

export function BigSmallVisual() {
  return (
    <img
      src="/assets/images/s07/big-small.png"
      alt="A big red ball beside a small blue ball"
      style={{ width: '100%', height: '140px', objectFit: 'contain', display: 'block' }}
    />
  );
}

export function TallShortVisual() {
  return (
    <img
      src="/assets/images/s07/tall-short.png"
      alt="A tall green tree beside a short green tree"
      style={{ width: '100%', height: '140px', objectFit: 'contain', display: 'block' }}
    />
  );
}

export function MoreFewerVisual() {
  return (
    <img
      src="/assets/images/s07/more-fewer.png"
      alt="Five colourful flowers on the left and two flowers on the right"
      style={{ width: '100%', height: '140px', objectFit: 'contain', display: 'block' }}
    />
  );
}

export function GardenPictureA({ selectedId, onSelect }) {
  const spotStyle = (id) => ({
    cursor: onSelect ? 'pointer' : 'default',
    filter: selectedId === id ? 'drop-shadow(0 0 8px #FFC83D)' : 'none',
  });

  return (
    <svg
      viewBox="0 0 400 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Picture A: Sunny garden with a large tree, a pond, a kitten, three flowers, and a red ball"
      style={{ width: '100%', height: 'auto', borderRadius: '16px', display: 'block', border: '2px solid var(--color-border)' }}
    >
      <rect width="400" height="150" fill="#DBEAFE" />
      <circle cx="350" cy="42" r="24" fill="#FFC83D" />
      <path d="M0 140 Q150 115 400 135 L400 260 L0 260 Z" fill="#86EFAC" />

      {/* Large Tree (Same) */}
      <g style={spotStyle('tree')} onClick={() => onSelect && onSelect('tree')}>
        <rect x="48" y="105" width="22" height="75" rx="6" fill="#92400E" />
        <circle cx="59" cy="82" r="40" fill="#16A34A" />
      </g>

      {/* Pond (Same) */}
      <g style={spotStyle('pond')} onClick={() => onSelect && onSelect('pond')}>
        <ellipse cx="315" cy="210" rx="65" ry="28" fill="#60A5FA" stroke="#3B82F6" strokeWidth="3" />
      </g>

      {/* Kitten (Different) */}
      <g style={spotStyle('animal')} onClick={() => onSelect && onSelect('animal')}>
        <polygon points="145,155 150,138 160,150" fill="#FDBA74" />
        <polygon points="185,155 180,138 170,150" fill="#FDBA74" />
        <circle cx="165" cy="170" r="20" fill="#FDBA74" stroke="#D97706" strokeWidth="2.5" />
        <circle cx="158" cy="168" r="2.8" fill="#1F2937" />
        <circle cx="172" cy="168" r="2.8" fill="#1F2937" />
        <path d="M161 176 Q165 180 169 176" stroke="#1F2937" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* 3 Flowers (Different) */}
      <g style={spotStyle('flowers')} onClick={() => onSelect && onSelect('flowers')}>
        <circle cx="70" cy="218" r="9" fill="#EC4899" />
        <circle cx="95" cy="226" r="9" fill="#FFC83D" />
        <circle cx="120" cy="218" r="9" fill="#EC4899" />
      </g>

      {/* Red Ball (Different) */}
      <g style={spotStyle('ball')} onClick={() => onSelect && onSelect('ball')}>
        <circle cx="225" cy="215" r="16" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

export function GardenPictureB({ selectedId, onSelect }) {
  const spotStyle = (id) => ({
    cursor: onSelect ? 'pointer' : 'default',
    filter: selectedId === id ? 'drop-shadow(0 0 8px #FFC83D)' : 'none',
  });

  return (
    <svg
      viewBox="0 0 400 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Picture B: Sunny garden with a large tree, a pond, a puppy, five flowers, and a blue ball"
      style={{ width: '100%', height: 'auto', borderRadius: '16px', display: 'block', border: '2px solid var(--color-border)' }}
    >
      <rect width="400" height="150" fill="#DBEAFE" />
      <circle cx="350" cy="42" r="24" fill="#FFC83D" />
      <path d="M0 140 Q150 115 400 135 L400 260 L0 260 Z" fill="#86EFAC" />

      {/* Large Tree (Same) */}
      <g style={spotStyle('tree')} onClick={() => onSelect && onSelect('tree')}>
        <rect x="48" y="105" width="22" height="75" rx="6" fill="#92400E" />
        <circle cx="59" cy="82" r="40" fill="#16A34A" />
      </g>

      {/* Pond (Same) */}
      <g style={spotStyle('pond')} onClick={() => onSelect && onSelect('pond')}>
        <ellipse cx="315" cy="210" rx="65" ry="28" fill="#60A5FA" stroke="#3B82F6" strokeWidth="3" />
      </g>

      {/* Puppy (Different) */}
      <g style={spotStyle('animal')} onClick={() => onSelect && onSelect('animal')}>
        <ellipse cx="144" cy="168" rx="6" ry="13" fill="#92400E" />
        <ellipse cx="186" cy="168" rx="6" ry="13" fill="#92400E" />
        <circle cx="165" cy="170" r="21" fill="#D97706" />
        <circle cx="158" cy="168" r="2.8" fill="#1F2937" />
        <circle cx="172" cy="168" r="2.8" fill="#1F2937" />
        <ellipse cx="165" cy="175" rx="4.5" ry="3" fill="#1F2937" />
      </g>

      {/* 5 Flowers (Different) */}
      <g style={spotStyle('flowers')} onClick={() => onSelect && onSelect('flowers')}>
        <circle cx="55" cy="218" r="9" fill="#8B5CF6" />
        <circle cx="78" cy="226" r="9" fill="#FFC83D" />
        <circle cx="101" cy="218" r="9" fill="#8B5CF6" />
        <circle cx="124" cy="226" r="9" fill="#FFC83D" />
        <circle cx="147" cy="218" r="9" fill="#8B5CF6" />
      </g>

      {/* Blue Ball (Different) */}
      <g style={spotStyle('ball')} onClick={() => onSelect && onSelect('ball')}>
        <circle cx="225" cy="215" r="16" fill="#1F5FBF" stroke="#FFFFFF" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

export function S07CompletionBadge() {
  return (
    <svg viewBox="0 0 120 120" width="88" height="88" fill="none" aria-label="S-07 Picture Detectives Star Badge">
      <circle cx="60" cy="60" r="52" fill="#E6F4F1" stroke="#0F766E" strokeWidth="6" />
      <polygon
        points="60,22 70,45 95,48 76,65 81,90 60,77 39,90 44,65 25,48 50,45"
        fill="#FFC83D"
        stroke="#D97706"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
