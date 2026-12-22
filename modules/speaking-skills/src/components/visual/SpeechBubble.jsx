import './SpeechBubble.css';

export default function SpeechBubble({
  speaker,
  text,
  tail = 'left',
  accent = 'primary',
  soundEnabled = true,
}) {
  const handleSpeak = () => {
    if (!soundEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className={`speech-bubble speech-bubble--${tail} speech-bubble--${accent}`}>
      {speaker && <span className="speech-bubble__speaker">{speaker}</span>}
      <p className="speech-bubble__text">{text}</p>
      {soundEnabled && typeof window !== 'undefined' && 'speechSynthesis' in window && (
        <button
          type="button"
          className="speech-bubble__listen"
          onClick={handleSpeak}
          aria-label={`Listen to ${speaker || 'example'}`}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
            <path
              d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Listen</span>
        </button>
      )}
    </div>
  );
}
