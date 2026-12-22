export function S09WorldScene({ worldId }) {
  const imageWorlds = {
    pets: {
      src: '/assets/images/s09/pets.jpg',
      alt: 'Pet Paradise with an orange kitten, brown puppy, white rabbit, and blue bird',
    },
    food: {
      src: '/assets/images/s09/food.jpg',
      alt: 'Food Festival with a mango, apple, strawberry, and ice cream cone',
    },
    activities: {
      src: '/assets/images/s09/activities.jpg',
      alt: 'Fun Activity Park with a football, painting palette, and open book',
    },
    places: {
      src: '/assets/images/s09/places.jpg',
      alt: 'Dream Destination showing a sunny beach, green park, and snowy mountains',
    },
  };

  if (imageWorlds[worldId]) {
    const w = imageWorlds[worldId];
    return (
      <img
        src={w.src}
        alt={w.alt}
        style={{ width: '100%', height: 'auto', borderRadius: '18px', display: 'block', border: '2px solid var(--color-border)' }}
      />
    );
  }

  if (worldId === 'colour') {
    return (
      <svg
        viewBox="0 0 640 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Colourful world with blue, yellow, teal, and pink balloons and flowers"
        style={{ width: '100%', height: 'auto', borderRadius: '18px', display: 'block', border: '2px solid var(--color-border)' }}
      >
        <rect width="640" height="220" rx="18" fill="#FFF9EE" />
        {/* Balloons */}
        <ellipse cx="140" cy="85" rx="34" ry="42" fill="#1F5FBF" />
        <line x1="140" y1="127" x2="140" y2="180" stroke="#4B5563" strokeWidth="2.5" />
        <ellipse cx="260" cy="75" rx="34" ry="42" fill="#FFC83D" />
        <line x1="260" y1="117" x2="260" y2="180" stroke="#4B5563" strokeWidth="2.5" />
        <ellipse cx="380" cy="85" rx="34" ry="42" fill="#0F766E" />
        <line x1="380" y1="127" x2="380" y2="180" stroke="#4B5563" strokeWidth="2.5" />
        <ellipse cx="500" cy="75" rx="34" ry="42" fill="#EC4899" />
        <line x1="500" y1="117" x2="500" y2="180" stroke="#4B5563" strokeWidth="2.5" />
      </svg>
    );
  }

  if (worldId === 'activities') {
    return (
      <svg
        viewBox="0 0 640 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Fun Activity Park with football, painting, reading, and cycling"
        style={{ width: '100%', height: 'auto', borderRadius: '18px', display: 'block', border: '2px solid var(--color-border)' }}
      >
        <rect width="640" height="135" rx="18" fill="#DBEAFE" />
        <path d="M0 125 Q200 105 420 125 T640 115 L640 220 L0 220 Z" fill="#86EFAC" />
        {/* Football */}
        <circle cx="135" cy="150" r="28" fill="#FFFFFF" stroke="#1F2937" strokeWidth="3.5" />
        <polygon points="135,136 147,145 142,158 128,158 123,145" fill="#1F2937" />
        {/* Painting palette */}
        <ellipse cx="320" cy="150" rx="44" ry="28" fill="#FDE68A" stroke="#D97706" strokeWidth="3" />
        <circle cx="302" cy="145" r="7" fill="#EF4444" />
        <circle cx="322" cy="138" r="7" fill="#1F5FBF" />
        <circle cx="340" cy="148" r="7" fill="#0F766E" />
        {/* Book */}
        <path d="M460 125c14-6 30-6 42 4 12-10 28-10 42-4v48c-14-6-30-6-42 4-12-10-28-10-42-4v-48z" fill="#FFFFFF" stroke="#1F5FBF" strokeWidth="3.5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Dream Destination showing a sunny beach, green park, and snowy mountains"
      style={{ width: '100%', height: 'auto', borderRadius: '18px', display: 'block', border: '2px solid var(--color-border)' }}
    >
      <rect width="640" height="220" rx="18" fill="#DBEAFE" />
      {/* Snowy Mountains */}
      <polygon points="40,180 125,60 210,180" fill="#64748B" />
      <polygon points="96,101 125,60 154,101 138,94 125,104 112,94" fill="#FFFFFF" />
      {/* Green Park */}
      <path d="M210 180 Q320 130 430 180 Z" fill="#4ADE80" />
      <circle cx="320" cy="115" r="28" fill="#16A34A" />
      <rect x="314" y="138" width="12" height="36" fill="#92400E" />
      {/* Sunny Beach */}
      <circle cx="555" cy="48" r="24" fill="#FFC83D" />
      <rect x="430" y="150" width="180" height="40" rx="12" fill="#FDE68A" />
      <path d="M430 140 Q520 128 610 140 L610 158 L430 158 Z" fill="#38BDF8" />
    </svg>
  );
}

export function S09SpinningWheel({ rotation = 0 }) {
  const labels = [
    { text: 'Animal', angle: 36 },
    { text: 'Food', angle: 108 },
    { text: 'Colour', angle: 180 },
    { text: 'Activity', angle: 252 },
    { text: 'Place', angle: 324 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem' }}>
      <div
        aria-hidden="true"
        style={{
          width: 0,
          height: 0,
          borderLeft: '12px solid transparent',
          borderRight: '12px solid transparent',
          borderTop: '20px solid #EF4444',
        }}
      />
      <svg
        viewBox="0 0 220 220"
        width="230"
        height="230"
        role="img"
        aria-label="Colourful spinning wheel with Animal, Food, Colour, Activity, and Place"
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: 'transform 1.4s cubic-bezier(0.17, 0.89, 0.32, 1.05)',
        }}
      >
        <circle cx="110" cy="110" r="102" fill="#FFFFFF" stroke="#1F5FBF" strokeWidth="6" />
        {/* 5 colourful slices (72 deg each) */}
        <path d="M110 110 L110 12 A98 98 0 0 1 203 80 Z" fill="#FFC83D" />
        <path d="M110 110 L203 80 A98 98 0 0 1 168 189 Z" fill="#0F766E" />
        <path d="M110 110 L168 189 A98 98 0 0 1 52 189 Z" fill="#1F5FBF" />
        <path d="M110 110 L52 189 A98 98 0 0 1 17 80 Z" fill="#EC4899" />
        <path d="M110 110 L17 80 A98 98 0 0 1 110 12 Z" fill="#8B5CF6" />

        {labels.map((item) => (
          <text
            key={item.text}
            x="110"
            y="46"
            textAnchor="middle"
            fill={item.text === 'Animal' ? '#1F2937' : '#FFFFFF'}
            fontSize="12"
            fontWeight="800"
            fontFamily="Nunito, sans-serif"
            transform={`rotate(${item.angle} 110 110)`}
          >
            {item.text}
          </text>
        ))}

        <circle cx="110" cy="110" r="22" fill="#FFFFFF" stroke="#1F5FBF" strokeWidth="5" />
      </svg>
    </div>
  );
}

export function S09ChampionCelebration() {
  return (
    <svg
      viewBox="0 0 240 120"
      width="220"
      height="110"
      fill="none"
      aria-label="Speaking Champion Trophy and Stars"
    >
      <circle cx="45" cy="50" r="14" fill="#FFC83D" />
      <circle cx="195" cy="50" r="14" fill="#FFC83D" />
      <path d="M85 24h70v32c0 20-16 34-35 34s-35-14-35-34V24z" fill="#FFC83D" stroke="#D97706" strokeWidth="4" />
      <rect x="108" y="90" width="24" height="14" fill="#D97706" />
      <rect x="92" y="104" width="56" height="10" rx="4" fill="#1F5FBF" />
    </svg>
  );
}
