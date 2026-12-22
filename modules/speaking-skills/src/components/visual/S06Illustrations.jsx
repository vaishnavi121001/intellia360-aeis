export function S06GardenBanner() {
  return (
    <img
      src="/assets/images/s06-garden.jpg"
      alt="Ollie the Owl with a cat, dog, rabbit, and fox in the Question Quest garden under five question bubbles for What, Where, Who, When, and How"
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

export function S06CompletionBadge() {
  return (
    <svg viewBox="0 0 120 120" width="88" height="88" fill="none" aria-label="S-06 Question Quest Star Badge">
      <circle cx="60" cy="60" r="52" fill="#E8F0FE" stroke="#1F5FBF" strokeWidth="6" />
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
