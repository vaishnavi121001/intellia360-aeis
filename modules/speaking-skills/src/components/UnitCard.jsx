import './UnitCard.css';

export default function UnitCard({ unit }) {
  return (
    <article
      className="unit-card"
      style={{
        '--unit-accent': unit.accentColor,
        '--unit-tint': unit.bgTint,
      }}
    >
      <div className="unit-card__top">
        <span className="unit-card__badge">{unit.badgeLabel}</span>
        <span className="unit-card__icon" aria-hidden="true">
          {unit.icon}
        </span>
      </div>

      <h3 className="unit-card__title">{unit.title}</h3>
      <p className="unit-card__description">{unit.description}</p>

      <div className="unit-card__footer">
        <span className="unit-card__missions">{unit.missionsCount} Missions</span>
      </div>
    </article>
  );
}
