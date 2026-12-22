import OwlMascot from '../components/OwlMascot';
import './WelcomePage.css';

export default function WelcomePage({ onStartAdventure }) {
  return (
    <main className="welcome-page">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero__content">
          <span className="hero__theme-tag">The Great Speaking Adventure</span>
          <h1 id="hero-heading" className="hero__title">
            Hello, Little Speaker!
          </h1>
          <p className="hero__description">
            Get ready to talk, play and share your ideas in English!
          </p>
          <div className="hero__actions">
            <button
              type="button"
              className="hero__cta"
              onClick={onStartAdventure}
            >
              <span>Start My Adventure</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div className="hero__mascot">
          <OwlMascot />
        </div>
      </section>
    </main>
  );
}
