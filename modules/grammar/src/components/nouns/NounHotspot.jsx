/**
 * NounHotspot — an interactive region sitting over the discovery scene.
 * Positions are percentage-based so the image stays responsive.
 */

export function NounHotspot({ hotspot, discovered, onTap }) {
  return (
    <button
      type="button"
      onClick={() => onTap(hotspot)}
      aria-label={`${hotspot.label} — ${hotspot.explanation}`}
      className={`noun-hotspot${discovered ? ' is-discovered' : ''}${hotspot.background ? ' is-background' : ''}`}
      style={{
        left:   `${hotspot.x}%`,
        top:    `${hotspot.y}%`,
        width:  `${hotspot.width}%`,
        height: `${hotspot.height}%`,
      }}
    >
      <span className="noun-hotspot-ping" aria-hidden />
      {discovered && (
        <span className="noun-hotspot-label">
          <span aria-hidden>{hotspot.emoji}</span> {hotspot.label}
        </span>
      )}
    </button>
  );
}
