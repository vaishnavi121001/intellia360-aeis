import './Header.css';

export default function Header({ currentPage, soundEnabled, onToggleSound, onGoHome }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <button
          type="button"
          className="site-header__brand"
          onClick={onGoHome}
          aria-label="Let's Speak English! Home"
        >
          <span className="site-header__logo-badge" aria-hidden="true">
            🎙️
          </span>
          <span className="site-header__title">Let&apos;s Speak English!</span>
        </button>

        <div className="site-header__controls">
          <nav aria-label="Current location" className="site-header__nav-indicator">
            <span className="site-header__nav-dot" aria-hidden="true" />
            <span>{currentPage === 'welcome' ? 'Welcome' : 'Adventure Map'}</span>
          </nav>

          <button
            type="button"
            className={`sound-toggle ${soundEnabled ? 'sound-toggle--on' : 'sound-toggle--off'}`}
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Turn sound off' : 'Turn sound on'}
          >
            <span aria-hidden="true">{soundEnabled ? '🔊' : '🔇'}</span>
            <span className="sound-toggle__label">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
