import { useRef, useState } from 'react';
import OwlGuide from '../../components/visual/OwlGuide';
import SpeechBubble from '../../components/visual/SpeechBubble';
import SpeakingPracticePanel from '../../components/visual/SpeakingPracticePanel';
import { S01_DATA } from '../../data/lessons/s01';
import './S01IntroGarden.css';

function ProfileCardIcon({ id }) {
  if (id === 'name') {
    return (
      <svg viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">
        <rect x="8" y="14" width="48" height="36" rx="8" fill="#FFFFFF" stroke="#1F5FBF" strokeWidth="3" />
        <circle cx="24" cy="30" r="6" fill="#FFC83D" />
        <path d="M16 42c0-4 3.5-7 8-7s8 3 8 7" stroke="#1F5FBF" strokeWidth="3" strokeLinecap="round" />
        <path d="M36 27h14M36 35h10" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'age') {
    return (
      <svg viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">
        <rect x="14" y="28" width="36" height="24" rx="6" fill="#FFC83D" stroke="#D97706" strokeWidth="3" />
        <path d="M32 14v14" stroke="#1F5FBF" strokeWidth="4" strokeLinecap="round" />
        <path d="M32 8c3 3 3 6 0 8-3-2-3-5 0-8z" fill="#EF4444" />
        <path d="M16 38c4 3 8 3 12 0s8-3 12 0 6 3 8 0" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'colour') {
    return (
      <svg viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">
        <path
          d="M32 12c-12 0-22 9-22 20 0 10 8 18 18 18 4 0 6-2 6-5 0-2-1-4-1-5 0-2 2-4 5-4h6c6 0 10-4 10-10 0-8-10-14-22-14z"
          fill="#FFFFFF"
          stroke="#1F5FBF"
          strokeWidth="3"
        />
        <circle cx="22" cy="28" r="4" fill="#1F5FBF" />
        <circle cx="32" cy="22" r="4" fill="#FFC83D" />
        <circle cx="42" cy="28" r="4" fill="#0F766E" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">
      <path d="M16 46l24-24 8 8-24 24-10 2 2-10z" fill="#FFC83D" stroke="#D97706" strokeWidth="3" strokeLinejoin="round" />
      <path d="M36 26l8 8" stroke="#1F5FBF" strokeWidth="3" />
    </svg>
  );
}

function HobbyIllustration({ id }) {
  if (id === 'drawing') {
    return (
      <svg viewBox="0 0 72 72" width="56" height="56" fill="none" aria-hidden="true">
        <circle cx="36" cy="36" r="32" fill="#FFF5D6" />
        <rect x="18" y="18" width="28" height="34" rx="5" fill="#FFFFFF" stroke="#1F5FBF" strokeWidth="3" />
        <path d="M24 38c4-6 8-6 12 0" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
        <path d="M40 46l14-14 5 5-14 14-7 2 2-7z" fill="#FFC83D" stroke="#D97706" strokeWidth="2.5" />
      </svg>
    );
  }
  if (id === 'reading') {
    return (
      <svg viewBox="0 0 72 72" width="56" height="56" fill="none" aria-hidden="true">
        <circle cx="36" cy="36" r="32" fill="#E8F0FE" />
        <path d="M16 24c6-3 14-3 20 2 6-5 14-5 20-2v26c-6-3-14-3-20 2-6-5-14-5-20-2V24z" fill="#FFFFFF" stroke="#1F5FBF" strokeWidth="3" strokeLinejoin="round" />
        <path d="M36 26v26" stroke="#1F5FBF" strokeWidth="2.5" />
        <path d="M21 33h9M21 40h7M42 33h9M42 40h7" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'dancing') {
    return (
      <svg viewBox="0 0 72 72" width="56" height="56" fill="none" aria-hidden="true">
        <circle cx="36" cy="36" r="32" fill="#FCE7F3" />
        <circle cx="36" cy="20" r="7" fill="#FDBA74" />
        <path d="M26 32c4-4 16-4 20 0l-4 16H30l-4-16z" fill="#EC4899" />
        <path d="M26 32l-8-6M46 32l8-8M32 48l-4 11M40 48l5 11" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'singing') {
    return (
      <svg viewBox="0 0 72 72" width="56" height="56" fill="none" aria-hidden="true">
        <circle cx="36" cy="36" r="32" fill="#E6F4F1" />
        <circle cx="34" cy="26" r="8" fill="#374151" />
        <rect x="30" y="34" width="8" height="20" rx="4" fill="#0F766E" />
        <path d="M48 20v12a4 4 0 11-3-3.8V20h7v4h-4z" fill="#FFC83D" />
      </svg>
    );
  }
  if (id === 'football') {
    return (
      <svg viewBox="0 0 72 72" width="56" height="56" fill="none" aria-hidden="true">
        <circle cx="36" cy="36" r="32" fill="#D1FAE5" />
        <circle cx="36" cy="36" r="18" fill="#FFFFFF" stroke="#1F2937" strokeWidth="3" />
        <polygon points="36,26 43,32 40,40 32,40 29,32" fill="#1F2937" />
        <path d="M36 18v8M43 32l9-3M40 40l6 8M32 40l-6 8M29 32l-9-3" stroke="#1F2937" strokeWidth="2.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 72 72" width="56" height="56" fill="none" aria-hidden="true">
      <circle cx="36" cy="36" r="32" fill="#EDE9FE" />
      <ellipse cx="22" cy="28" rx="6" ry="10" transform="rotate(-15 22 28)" fill="#FDBA74" />
      <ellipse cx="50" cy="28" rx="6" ry="10" transform="rotate(15 50 28)" fill="#FDBA74" />
      <circle cx="36" cy="38" r="15" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
      <circle cx="31" cy="35" r="2.5" fill="#1F2937" />
      <circle cx="41" cy="35" r="2.5" fill="#1F2937" />
      <ellipse cx="36" cy="41" rx="3.5" ry="2.5" fill="#1F2937" />
    </svg>
  );
}

function MayaGardenIllustration({ className = 's01-maya-img' }) {
  return (
    <img
      src="/assets/images/maya.jpg"
      alt="Maya, a friendly Primary 2 girl smiling and holding a green book"
      className={className}
    />
  );
}

export default function S01IntroGarden({ soundEnabled, onBackToMap }) {
  const [selectedCardId, setSelectedCardId] = useState('name');
  const [myAge, setMyAge] = useState('7');
  const [myColour, setMyColour] = useState('Blue');
  const [myHobby, setMyHobby] = useState('Drawing');
  const [showFinalSpeech, setShowFinalSpeech] = useState(false);
  const [owlMood, setOwlMood] = useState('waving');
  const [owlMessage, setOwlMessage] = useState(S01_DATA.owlIntro);

  const practiceRef = useRef(null);

  const selectedCard = S01_DATA.profileCards.find((c) => c.id === selectedCardId);
  const customSentence = `My name is [Your Name]. I am ${myAge} years old. My favourite colour is ${myColour.toLowerCase()}. I love ${myHobby.toLowerCase()}.`;

  const handleSelectCard = (card) => {
    setSelectedCardId(card.id);
    setOwlMood('pointing');
    setOwlMessage(`Look! Maya says: "${card.sentence}"`);
  };

  const handlePractiseMyIntro = () => {
    setShowFinalSpeech(true);
    setOwlMood('speaking');
    setOwlMessage('Hoot! Look at your big speech bubble. Now it is your turn to speak!');
    practiceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="s01-page">
      <div className="s01-topbar">
        <button type="button" className="s01-back-btn" onClick={onBackToMap}>
          ← Back to Welcome
        </button>
        <span className="s01-lesson-pill">
          {S01_DATA.id}: {S01_DATA.themeName}
        </span>
      </div>

      <OwlGuide message={owlMessage} mood={owlMood} />

      {/* Section 1: Meet Maya in the Garden */}
      <section className="s01-scene-card" aria-labelledby="s01-meet-heading">
        <div className="s01-scene-card__header">
          <h1 id="s01-meet-heading" className="s01-heading">
            Meet Maya in the Garden
          </h1>
          <p className="s01-subtext">
            Tap each card below to see how Maya introduces herself.
          </p>
        </div>

        <div className="s01-scene-grid">
          <div className="s01-character-box">
            <MayaGardenIllustration />
          </div>

          <div className="s01-dialogue-box">
            <SpeechBubble
              speaker="Maya"
              text={S01_DATA.character.exampleSpeech}
              tail="left"
              accent="primary"
              soundEnabled={soundEnabled}
            />

            <div className="s01-profile-grid">
              {S01_DATA.profileCards.map((card) => {
                const isSelected = card.id === selectedCardId;
                return (
                  <button
                    key={card.id}
                    type="button"
                    className={`s01-profile-card ${isSelected ? 'is-selected' : ''}`}
                    style={{
                      '--card-accent': card.accent,
                      '--card-tint': card.bgTint,
                    }}
                    onClick={() => handleSelectCard(card)}
                    aria-pressed={isSelected}
                  >
                    <ProfileCardIcon id={card.id} />
                    <span className="s01-profile-card__label">{card.label}</span>
                    <span className="s01-profile-card__value">{card.value}</span>
                  </button>
                );
              })}
            </div>

            {selectedCard && (
              <div className="s01-highlight-sentence" role="status">
                <span>Maya says: </span>
                <strong>&ldquo;{selectedCard.sentence}&rdquo;</strong>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 2: Build Your Own Introduction */}
      <section className="s01-builder-card" aria-labelledby="s01-builder-heading">
        <h2 id="s01-builder-heading" className="s01-heading">
          Build Your Own Introduction
        </h2>
        <p className="s01-subtext">
          Choose your age, favourite colour, and what you love! You can change your choices anytime.
        </p>

        <div className="s01-builder-groups">
          {/* Age */}
          <div className="s01-builder-group">
            <span className="s01-builder-label">1. How old are you?</span>
            <div className="s01-chip-row">
              {S01_DATA.builderOptions.ages.map((age) => (
                <button
                  key={age}
                  type="button"
                  className={`s01-choice-chip ${myAge === age ? 'is-active' : ''}`}
                  onClick={() => setMyAge(age)}
                  aria-pressed={myAge === age}
                >
                  {age} years old
                </button>
              ))}
            </div>
          </div>

          {/* 6 Favourite Colours */}
          <div className="s01-builder-group">
            <span className="s01-builder-label">2. What is your favourite colour?</span>
            <div className="s01-colour-grid">
              {S01_DATA.builderOptions.colours.map((colour) => {
                const isActive = myColour === colour.label;
                return (
                  <button
                    key={colour.id}
                    type="button"
                    className={`s01-colour-card ${isActive ? 'is-active' : ''}`}
                    onClick={() => setMyColour(colour.label)}
                    aria-pressed={isActive}
                  >
                    <span
                      className="s01-colour-swatch"
                      style={{ backgroundColor: colour.hex }}
                      aria-hidden="true"
                    />
                    <span className="s01-colour-name">{colour.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6 What I Love */}
          <div className="s01-builder-group">
            <span className="s01-builder-label">3. What do you love?</span>
            <div className="s01-hobby-grid">
              {S01_DATA.builderOptions.hobbies.map((hobby) => {
                const isActive = myHobby === hobby.label;
                return (
                  <button
                    key={hobby.id}
                    type="button"
                    className={`s01-hobby-card ${isActive ? 'is-active' : ''}`}
                    onClick={() => setMyHobby(hobby.label)}
                    aria-pressed={isActive}
                  >
                    <HobbyIllustration id={hobby.id} />
                    <span className="s01-hobby-name">{hobby.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Personalised Introduction Preview */}
        <div className="s01-preview-box">
          <span className="s01-preview-label">Your Personalised Introduction:</span>
          <ul className="s01-preview-lines">
            <li>My name is <strong>[Your Name]</strong>.</li>
            <li>I am <strong>{myAge}</strong> years old.</li>
            <li>My favourite colour is <strong>{myColour.toLowerCase()}</strong>.</li>
            <li>I love <strong>{myHobby.toLowerCase()}</strong>.</li>
          </ul>
          <button
            type="button"
            className="s01-practise-btn"
            onClick={handlePractiseMyIntro}
          >
            Practise My Introduction →
          </button>
        </div>
      </section>

      {/* Large Final Speech Bubble */}
      {showFinalSpeech && (
        <section className="s01-final-bubble-wrap" aria-label="Your final introduction speech bubble">
          <SpeechBubble
            speaker="Your Introduction"
            text={customSentence}
            tail="bottom"
            accent="teal"
            soundEnabled={soundEnabled}
          />
        </section>
      )}

      {/* Section 3: Dedicated Speaking Practice */}
      <div ref={practiceRef}>
        <SpeakingPracticePanel
          instruction={S01_DATA.speakingPractice.instruction}
          exampleAnswer={S01_DATA.character.exampleSpeech}
          sentenceStarters={S01_DATA.speakingPractice.sentenceStarters}
          customPromptPreview={customSentence}
          illustration={<MayaGardenIllustration />}
          onComplete={() => {
            setOwlMood('celebrating');
            setOwlMessage('Hoot-hoot! Fantastic speaking! You introduced yourself so clearly!');
          }}
        />
      </div>
    </main>
  );
}
