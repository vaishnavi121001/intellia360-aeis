import { useState } from 'react';
import OwlGuide from '../../components/visual/OwlGuide';
import SpeechBubble from '../../components/visual/SpeechBubble';
import HobbyWorldScene from '../../components/visual/HobbyWorldScene';
import SpeakingPracticePanel from '../../components/visual/SpeakingPracticePanel';
import { S04_DATA } from '../../data/lessons/s04';
import './S04HobbyWorld.css';

export default function S04HobbyWorld({ soundEnabled, onBackToWelcome }) {
  const [owlMood, setOwlMood] = useState('waving');
  const [owlMessage, setOwlMessage] = useState(S04_DATA.owlIntro);

  // Activity A: Explore Hobby World
  const [selectedHotspot, setSelectedHotspot] = useState('drawing');

  // Activity B: Guess the Hobby
  const [guessAnswers, setGuessAnswers] = useState({});

  // Activity C: Build My Hobby Sentence
  const [starter, setStarter] = useState('I love');
  const [hobby, setHobby] = useState('drawing');

  // Activity D: My Favourite Hobby
  const [favHobby, setFavHobby] = useState('drawing');

  // Guided Practice
  const [gpAnswers, setGpAnswers] = useState({});
  const [gpShowHint, setGpShowHint] = useState({});

  // Speaking Game: Hobby Detective
  const [missionIndex, setMissionIndex] = useState(0);
  const [missionStars, setMissionStars] = useState(0);
  const [missionFeedback, setMissionFeedback] = useState('');

  // Assessment
  const [assessAnswers, setAssessAnswers] = useState({});
  const [assessSubmitted, setAssessSubmitted] = useState(false);

  const hotspotInfo = S04_DATA.hobbyHotspots[selectedHotspot];
  const builtSentence = `${starter} ${hobby}.`;
  const favSentence = `My favourite hobby is ${favHobby}.`;
  const currentMission = S04_DATA.detectiveMissions[missionIndex];

  const handleExploreSelect = (id) => {
    setSelectedHotspot(id);
    const info = S04_DATA.hobbyHotspots[id];
    if (info) {
      setOwlMood('pointing');
      setOwlMessage(`${info.name}! "${info.sentence}"`);
    }
  };

  const handleMissionTap = (id) => {
    if (currentMission.validTargets.includes(id)) {
      setMissionStars((s) => Math.max(s, missionIndex + 1));
      setMissionFeedback(currentMission.success);
      setOwlMood('celebrating');
    } else {
      setMissionFeedback('Keep looking! Try tapping another child in Hobby World.');
    }
  };

  const assessScore = S04_DATA.assessmentQuestions.reduce((acc, q, idx) => {
    return acc + (assessAnswers[idx] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <main className="s04-page">
      <div className="s04-topbar">
        <button type="button" className="s04-back-btn" onClick={onBackToWelcome}>
          ← Back to Welcome
        </button>
        <span className="s04-lesson-pill">
          {S04_DATA.id}: {S04_DATA.themeName}
        </span>
      </div>

      <OwlGuide message={owlMessage} mood={owlMood} />

      {/* Section 1: Lesson Introduction & Sentence Patterns */}
      <section className="s04-card" aria-labelledby="s04-intro-heading">
        <h1 id="s04-intro-heading" className="s04-heading">
          What Is a Hobby?
        </h1>
        <div className="s04-intro-row">
          <img
            src="/assets/images/maya.jpg"
            alt="Maya smiling in Hobby World"
            className="s04-maya-img"
          />
          <SpeechBubble
            speaker="Ollie the Owl"
            text="A hobby is something we love doing! An activity is anything we do, and a hobby is the fun activity we choose to do often."
            tail="left"
            accent="primary"
            soundEnabled={soundEnabled}
          />
        </div>

        <div className="s04-patterns-grid">
          {S04_DATA.sentencePatterns.map((p) => (
            <article key={p.id} className="s04-pattern-card">
              <span className="s04-pattern-title">{p.pattern}</span>
              <p className="s04-pattern-example">&ldquo;{p.example}&rdquo;</p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 2: Activity A – Explore Hobby World */}
      <section className="s04-card" aria-labelledby="s04-explore-heading">
        <h2 id="s04-explore-heading" className="s04-heading">
          Activity A: Explore Hobby World
        </h2>
        <p className="s04-subtext">
          Tap any child in Hobby World to see their hobby and hear a complete sentence!
        </p>

        <HobbyWorldScene
          selectedId={selectedHotspot}
          onSelectHotspot={handleExploreSelect}
        />

        {hotspotInfo && (
          <div className="s04-sentence-panel" role="status">
            <div className="s04-sentence-panel__top">
              <span className="s04-sentence-panel__tag">Selected: {hotspotInfo.name}</span>
              <span className="s04-sentence-panel__prompt">Now you say it!</span>
            </div>
            <SpeechBubble
              speaker="Ollie the Owl"
              text={hotspotInfo.sentence}
              tail="bottom"
              accent="teal"
              soundEnabled={soundEnabled}
            />
          </div>
        )}
      </section>

      {/* Section 3: Activity B – Guess the Hobby */}
      <section className="s04-card" aria-labelledby="s04-guess-heading">
        <h2 id="s04-guess-heading" className="s04-heading">
          Activity B: Guess the Hobby
        </h2>
        <div className="s04-list">
          {S04_DATA.guessTheHobby.map((item, idx) => {
            const chosen = guessAnswers[item.id];
            return (
              <div key={item.id} className="s04-subcard">
                <p className="s04-question-text">
                  {idx + 1}. {item.prompt}
                </p>
                <div className="s04-chip-row">
                  {item.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      className={`s04-option-btn ${
                        chosen === optIdx
                          ? optIdx === item.correctIndex
                            ? 'is-correct'
                            : 'is-wrong'
                          : ''
                      }`}
                      onClick={() =>
                        setGuessAnswers((prev) => ({ ...prev, [item.id]: optIdx }))
                      }
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {chosen !== undefined && (
                  <p className="s04-feedback">{item.explanation}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: Activity C – Build My Hobby Sentence */}
      <section className="s04-card" aria-labelledby="s04-build-heading">
        <h2 id="s04-build-heading" className="s04-heading">
          Activity C: Build My Hobby Sentence
        </h2>
        <div className="s04-subcard">
          <span className="s04-builder-label">1. Choose a starter:</span>
          <div className="s04-chip-row">
            {S04_DATA.builderStarters.map((st) => (
              <button
                key={st}
                type="button"
                className={`s04-choice-chip ${starter === st ? 'is-active' : ''}`}
                onClick={() => setStarter(st)}
              >
                {st}
              </button>
            ))}
          </div>

          <span className="s04-builder-label">2. Choose a hobby:</span>
          <div className="s04-chip-row">
            {S04_DATA.builderHobbies.map((hb) => (
              <button
                key={hb}
                type="button"
                className={`s04-choice-chip ${hobby === hb ? 'is-active' : ''}`}
                onClick={() => setHobby(hb)}
              >
                {hb}
              </button>
            ))}
          </div>

          <SpeechBubble
            speaker="Your Hobby Sentence"
            text={builtSentence}
            tail="bottom"
            accent="primary"
            soundEnabled={soundEnabled}
          />
        </div>
      </section>

      {/* Section 5: Activity D – My Favourite Hobby */}
      <section className="s04-card" aria-labelledby="s04-fav-heading">
        <h2 id="s04-fav-heading" className="s04-heading">
          Activity D: My Favourite Hobby
        </h2>
        <p className="s04-subtext">Choose your favourite hobby and say the sentence aloud!</p>
        <div className="s04-chip-row">
          {S04_DATA.builderHobbies.map((hb) => (
            <button
              key={hb}
              type="button"
              className={`s04-choice-chip ${favHobby === hb ? 'is-active' : ''}`}
              onClick={() => setFavHobby(hb)}
            >
              {hb}
            </button>
          ))}
        </div>
        <SpeechBubble
          speaker="Your Favourite Hobby"
          text={favSentence}
          tail="bottom"
          accent="teal"
          soundEnabled={soundEnabled}
        />
      </section>

      {/* Section 6: Dedicated Speaking Practice */}
      <SpeakingPracticePanel
        instruction="Tell Ollie the Owl about your hobbies using your sentence!"
        exampleAnswer="I like drawing pictures. My favourite hobby is drawing."
        sentenceStarters={['I like...', 'I love...', 'I enjoy...', 'My favourite hobby is...']}
        customPromptPreview={`${builtSentence} ${favSentence}`}
        illustration={
          <img
            src="/assets/images/maya.jpg"
            alt="Maya ready to talk about hobbies"
            className="s04-maya-img"
          />
        }
        onComplete={() => {
          setOwlMood('celebrating');
          setOwlMessage('Hoot-hoot! Great job talking about your hobbies!');
        }}
      />

      {/* Section 7: Guided Practice (10 questions) */}
      <section className="s04-card" aria-labelledby="s04-gp-heading">
        <h2 id="s04-gp-heading" className="s04-heading">
          Guided Practice (10 Questions)
        </h2>
        <div className="s04-list">
          {S04_DATA.guidedPractice.map((q, idx) => {
            const chosen = gpAnswers[q.id];
            return (
              <div key={q.id} className="s04-subcard">
                <p className="s04-question-text">
                  {idx + 1}. {q.question}
                </p>
                <div className="s04-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      className={`s04-option-btn ${
                        chosen === optIdx
                          ? optIdx === q.correctIndex
                            ? 'is-correct'
                            : 'is-wrong'
                          : ''
                      }`}
                      onClick={() => setGpAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="s04-hint-btn"
                  onClick={() =>
                    setGpShowHint((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                >
                  {gpShowHint[q.id] ? 'Hide Hint' : 'Show Hint'}
                </button>
                {gpShowHint[q.id] && <p className="s04-hint-text">Hint: {q.hint}</p>}
                {chosen !== undefined && <p className="s04-feedback">{q.explanation}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 8: Speaking Game – Hobby Detective */}
      <section className="s04-card" aria-labelledby="s04-game-heading">
        <div className="s04-header-row">
          <h2 id="s04-game-heading" className="s04-heading">
            Speaking Game: Hobby Detective
          </h2>
          <span className="s04-stars-badge">Stars Earned: {missionStars} / 5</span>
        </div>

        <div className="s04-subcard">
          <p className="s04-question-text">{currentMission.prompt}</p>
          {missionFeedback && <p className="s04-feedback">{missionFeedback}</p>}
          <div className="s04-nav-row">
            <button
              type="button"
              className="s04-back-btn"
              disabled={missionIndex === 0}
              onClick={() => {
                setMissionIndex((m) => Math.max(0, m - 1));
                setMissionFeedback('');
              }}
            >
              ← Previous Mission
            </button>
            <button
              type="button"
              className="s04-back-btn"
              disabled={missionIndex === S04_DATA.detectiveMissions.length - 1}
              onClick={() => {
                setMissionIndex((m) =>
                  Math.min(S04_DATA.detectiveMissions.length - 1, m + 1)
                );
                setMissionFeedback('');
              }}
            >
              Next Mission →
            </button>
          </div>
        </div>

        <HobbyWorldScene onSelectHotspot={handleMissionTap} />
      </section>

      {/* Section 9: Assessment */}
      <section className="s04-card" aria-labelledby="s04-assess-heading">
        <h2 id="s04-assess-heading" className="s04-heading">
          Lesson S-04 Assessment
        </h2>
        <div className="s04-list">
          {S04_DATA.assessmentQuestions.map((q, idx) => {
            const chosen = assessAnswers[idx];
            return (
              <div key={q.id} className="s04-subcard">
                <p className="s04-question-text">{q.question}</p>
                <div className="s04-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={assessSubmitted}
                      className={`s04-option-btn ${
                        chosen === optIdx
                          ? assessSubmitted
                            ? optIdx === q.correctIndex
                              ? 'is-correct'
                              : 'is-wrong'
                            : 'is-selected'
                          : ''
                      }`}
                      onClick={() =>
                        setAssessAnswers((prev) => ({ ...prev, [idx]: optIdx }))
                      }
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {assessSubmitted && <p className="s04-feedback">{q.explanation}</p>}
              </div>
            );
          })}
        </div>

        {!assessSubmitted ? (
          <button
            type="button"
            className="s04-submit-btn"
            onClick={() => setAssessSubmitted(true)}
          >
            Check My Answers
          </button>
        ) : (
          <div className="s04-results-box">
            <h3 className="s04-heading">
              Your Score: {assessScore} / {S04_DATA.assessmentQuestions.length}
            </h3>
            <p className="s04-subtext">
              {assessScore >= 8
                ? 'Amazing work! You earned the Hobby World Star Badge!'
                : 'Good effort! Read the explanations above and try again.'}
            </p>
            <button
              type="button"
              className="s04-back-btn"
              onClick={() => {
                setAssessAnswers({});
                setAssessSubmitted(false);
              }}
            >
              Try Again
            </button>
          </div>
        )}

        <div className="s04-subcard">
          <h3 className="s04-question-text">
            Unscored Speaking Task: Tell us about your favourite hobby. Say what you enjoy doing.
          </h3>
        </div>
      </section>
    </main>
  );
}
