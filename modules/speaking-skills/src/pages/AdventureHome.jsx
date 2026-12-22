import { useGame } from '../context/GameContext';
import { LESSONS_CONFIG } from '../data/lessonsConfig';
import './AdventureHome.css';

export default function AdventureHome({ onSelectLesson }) {
  const { xp, totalStars, starsByLesson, completedLessons } = useGame();

  return (
    <main className="adv-home">
      <div className="adv-home__banner">
        <div>
          <h1 className="adv-home__title">The Great Speaking Adventure</h1>
          <p className="adv-home__subtitle">
            Pick a mission to play, speak, and earn stars!
          </p>
        </div>

        <div className="adv-home__stats">
          <div className="adv-stat">
            <span className="adv-stat__val">{xp}</span>
            <span className="adv-stat__lbl">Total XP</span>
          </div>
          <div className="adv-stat adv-stat--gold">
            <span className="adv-stat__val">★ {totalStars}</span>
            <span className="adv-stat__lbl">Stars</span>
          </div>
          <div className="adv-stat adv-stat--teal">
            <span className="adv-stat__val">{completedLessons.length}/9</span>
            <span className="adv-stat__lbl">Missions</span>
          </div>
        </div>
      </div>

      <div className="adv-grid">
        {LESSONS_CONFIG.map((lesson) => {
          const stars = starsByLesson[lesson.code] || 0;
          const isDone = completedLessons.includes(lesson.code);
          return (
            <button
              key={lesson.id}
              type="button"
              className={`adv-card ${isDone ? 'is-done' : ''}`}
              onClick={() => onSelectLesson(lesson.id)}
            >
              <div className={`adv-card__img-wrap ${lesson.image.includes('maya') ? 'is-portrait' : ''}`}>
                <img src={lesson.image} alt={lesson.title} className="adv-card__img" />
                <span className="adv-card__code">{lesson.code}</span>
              </div>
              <div className="adv-card__body">
                <h2 className="adv-card__title">{lesson.title}</h2>
                <p className="adv-card__theme">{lesson.theme}</p>
                <div className="adv-card__footer">
                  <span className="adv-card__stars">
                    {'★'.repeat(stars)}
                    {'☆'.repeat(3 - stars)}
                  </span>
                  <span className="adv-card__cta">{isDone ? 'Replay' : 'Play →'}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </main>
  );
}
