import './PlaceholderAdventurePage.css';

export default function PlaceholderAdventurePage({ onBackToWelcome }) {
  return (
    <main className="placeholder-page">
      <section className="placeholder-card" aria-labelledby="placeholder-heading">
        <span className="placeholder-card__icon" aria-hidden="true">
          🗺️
        </span>
        <h1 id="placeholder-heading" className="placeholder-card__title">
          Adventure Map Coming Soon!
        </h1>
        <p className="placeholder-card__text">
          Your nine speaking missions are being prepared. Check back soon to start
          exploring!
        </p>
        <button
          type="button"
          className="placeholder-card__back-btn"
          onClick={onBackToWelcome}
        >
          ← Back to Welcome
        </button>
      </section>
    </main>
  );
}
