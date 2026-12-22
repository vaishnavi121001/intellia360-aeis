export function S05GardenBanner() {
  return (
    <img
      src="/assets/images/s05-garden.jpg"
      alt="Ollie the Owl and Maya in the Favourite Things Garden with fruit, ice cream, a cat, a dog, a rabbit, a football, books, painting palette, bicycle, guitar, and like/dislike signs"
      style={{
        width: '100%',
        height: 'auto',
        borderRadius: '18px',
        display: 'block',
        border: '2px solid var(--color-border)',
      }}
    />
  );
}

export function S05ItemIllustration({ id, size = 56 }) {
  if (id === 'apples' || id === 'p4') {
    return (
      <svg viewBox="0 0 64 64" width={size} height={size} fill="none" aria-hidden="true">
        <circle cx="32" cy="36" r="18" fill="#EF4444" />
        <path d="M32 18V11" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="40" cy="15" rx="7" ry="4" transform="rotate(-20 40 15)" fill="#22C55E" />
      </svg>
    );
  }
  if (id === 'mangoes' || id === 'p1') {
    return (
      <svg viewBox="0 0 64 64" width={size} height={size} fill="none" aria-hidden="true">
        <ellipse cx="32" cy="34" rx="16" ry="20" transform="rotate(-15 32 34)" fill="#FFC83D" stroke="#D97706" strokeWidth="2.5" />
        <ellipse cx="38" cy="14" rx="6" ry="3.5" fill="#22C55E" />
      </svg>
    );
  }
  if (id === 'icecream') {
    return (
      <svg viewBox="0 0 64 64" width={size} height={size} fill="none" aria-hidden="true">
        <polygon points="22,34 42,34 32,56" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
        <circle cx="32" cy="24" r="12" fill="#EC4899" />
        <circle cx="26" cy="28" r="7" fill="#60A5FA" />
      </svg>
    );
  }
  if (id === 'cats') {
    return (
      <svg viewBox="0 0 64 64" width={size} height={size} fill="none" aria-hidden="true">
        <polygon points="16,24 20,10 28,20" fill="#FDBA74" />
        <polygon points="48,24 44,10 36,20" fill="#FDBA74" />
        <circle cx="32" cy="34" r="16" fill="#FDBA74" stroke="#D97706" strokeWidth="2" />
        <circle cx="26" cy="32" r="2.5" fill="#1F2937" />
        <circle cx="38" cy="32" r="2.5" fill="#1F2937" />
        <path d="M29 38 Q32 41 35 38" stroke="#1F2937" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'dogs') {
    return (
      <svg viewBox="0 0 64 64" width={size} height={size} fill="none" aria-hidden="true">
        <ellipse cx="16" cy="32" rx="6" ry="12" fill="#92400E" />
        <ellipse cx="48" cy="32" rx="6" ry="12" fill="#92400E" />
        <circle cx="32" cy="34" r="16" fill="#D97706" />
        <circle cx="26" cy="32" r="2.5" fill="#1F2937" />
        <circle cx="38" cy="32" r="2.5" fill="#1F2937" />
        <ellipse cx="32" cy="38" rx="4" ry="3" fill="#1F2937" />
      </svg>
    );
  }
  if (id === 'spiders') {
    return (
      <svg viewBox="0 0 64 64" width={size} height={size} fill="none" aria-hidden="true">
        <circle cx="32" cy="34" r="11" fill="#374151" />
        <path d="M21 30L10 24M21 34L8 34M21 38L10 44M43 30L54 24M43 34L56 34M43 38L54 44" stroke="#374151" strokeWidth="3" strokeLinecap="round" />
        <circle cx="28" cy="32" r="2" fill="#FFFFFF" />
        <circle cx="36" cy="32" r="2" fill="#FFFFFF" />
      </svg>
    );
  }
  if (id === 'football' || id === 'p2') {
    return (
      <svg viewBox="0 0 64 64" width={size} height={size} fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="18" fill="#FFFFFF" stroke="#1F2937" strokeWidth="3" />
        <polygon points="32,22 39,28 36,36 28,36 25,28" fill="#1F2937" />
      </svg>
    );
  }
  if (id === 'p3') {
    return (
      <svg viewBox="0 0 64 64" width={size} height={size} fill="none" aria-hidden="true">
        <path d="M22 46c8-12 18-18 24-26 4 6 2 20-8 26-6 4-12 3-16 0z" fill="#EF4444" />
        <path d="M46 20l4-6" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'p5') {
    return (
      <svg viewBox="0 0 64 64" width={size} height={size} fill="none" aria-hidden="true">
        <path d="M16 26h10l12-10v32L26 38H16V26z" fill="#1F5FBF" />
        <path d="M44 24a10 10 0 010 16M50 18a18 18 0 010 28" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} fill="none" aria-hidden="true">
      <rect x="14" y="14" width="36" height="36" rx="8" fill="#E8F0FE" stroke="#1F5FBF" strokeWidth="3" />
      <circle cx="26" cy="28" r="4" fill="#FFC83D" />
      <circle cx="38" cy="28" r="4" fill="#EC4899" />
      <circle cx="32" cy="38" r="4" fill="#0F766E" />
    </svg>
  );
}

export function S05CompletionBadge() {
  return (
    <svg viewBox="0 0 120 120" width="88" height="88" fill="none" aria-label="S-05 Favourite Things Star Badge">
      <circle cx="60" cy="60" r="52" fill="#FFF5D6" stroke="#FFC83D" strokeWidth="6" />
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
