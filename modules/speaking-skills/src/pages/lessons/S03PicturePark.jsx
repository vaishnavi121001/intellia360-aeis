import { useState } from 'react';
import OwlGuide from '../../components/visual/OwlGuide';
import SpeechBubble from '../../components/visual/SpeechBubble';
import PictureParkScene from '../../components/visual/PictureParkScene';
import SpeakingPracticePanel from '../../components/visual/SpeakingPracticePanel';
import { S03_DATA } from '../../data/lessons/s03';
import './S03PicturePark.css';

export default function S03PicturePark({ soundEnabled, onBackToWelcome }) {
  const [owlMood, setOwlMood] = useState('waving');
  const [owlMessage, setOwlMessage] = useState(S03_DATA.owlIntro);

  // Activity 1: Explore the Park
  const [selectedHotspot, setSelectedHotspot] = useState('dog');

  // Activity 2: What Is Happening?
  const [selectedAction, setSelectedAction] = useState(S03_DATA.actionCards[0]);

  // Activity 3: Picture Detective
  const [clueIndex, setClueIndex] = useState(0);
  const [detectiveFeedback, setDetectiveFeedback] = useState('');
  const [showDetectiveHint, setShowDetectiveHint] = useState(false);

  // Guided Practice
  const [gpAnswers, setGpAnswers] = useState({});
  const [gpShowHint, setGpShowHint] = useState({});

  // Challenge: Picture Detective Adventure
  const [missionIndex, setMissionIndex] = useState(0);
  const [missionStars, setMissionStars] = useState(0);
  const [missionFeedback, setMissionFeedback] = useState('');

  // Assessment
  const [assessAnswers, setAssessAnswers] = useState({});
  const [assessSubmitted, setAssessSubmitted] = useState(false);

  const hotspotInfo = S03_DATA.parkHotspots[selectedHotspot];
  const currentClue = S03_DATA.detectiveClues[clueIndex];
  const currentMission = S03_DATA.challengeMissions[missionIndex];

  const handleExploreSelect = (id) => {
    setSelectedHotspot(id);
    const info = S03_DATA.parkHotspots[id];
    if (info) {
      setOwlMood('pointing');
      setOwlMessage(`${info.name}! ${info.sentence}`);
    }
  };

  const handleDetectiveTap = (id) => {
    if (id === currentClue.targetId) {
      setDetectiveFeedback(currentClue.success);
      setOwlMood('celebrating');
    } else {
      setDetectiveFeedback('Not that one! Try tapping another part of the park.');
    }
  };

  const handleMissionTap = (id) => {
    if (currentMission.validTargets.includes(id)) {
      setMissionStars((s) => Math.max(s, missionIndex + 1));
      setMissionFeedback(currentMission.success);
      setOwlMood('celebrating');
    } else {
      setMissionFeedback('Keep looking! Try another object in the park.');
    }
  };

  const assessScore = S03_DATA.assessmentQuestions.reduce((acc, q, idx) => {
    return acc + (assessAnswers[idx] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <main className="s03-page">
      <div className="s03-topbar">
        <button type="button" className="s03-back-btn" onClick={onBackToWelcome}>
          ← Back to Welcome
        </button>
        <span className="s03-lesson-pill">
          {S03_DATA.id}: {S03_DATA.themeName}
        </span>
      </div>

      <OwlGuide message={owlMessage} mood={owlMood} />

      {/* Section 1: Concept Introduction – Look, Think and Speak */}
      <section className="s03-card" aria-labelledby="s03-intro-heading">
        <h1 id="s03-intro-heading" className="s03-heading">
          Look, Think and Speak
        </h1>
        <div className="s03-intro-row">
          <img
            src="/assets/images/maya.jpg"
            alt="Maya visiting Picture Park"
            className="s03-maya-img"
          />
          <SpeechBubble
            speaker="Ollie the Owl"
            text="Look at this lovely park! What can you see? Let's learn four ways to describe pictures!"
            tail="left"
            accent="primary"
            soundEnabled={soundEnabled}
          />
        </div>

        <div className="s03-ways-grid">
          {S03_DATA.conceptWays.map((way) => (
            <article key={way.id} className="s03-way-card">
              <span className="s03-way-label">{way.label}</span>
              <p className="s03-way-example">&ldquo;{way.example}&rdquo;</p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 2: Activity 1 – Explore the Park */}
      <section className="s03-card" aria-labelledby="s03-explore-heading">
        <h2 id="s03-explore-heading" className="s03-heading">
          Activity 1: Explore the Park
        </h2>
        <p className="s03-subtext">
          Tap any person, animal, or object in Picture Park to see its name and sentence!
        </p>

        <PictureParkScene
          selectedId={selectedHotspot}
          onSelectHotspot={handleExploreSelect}
        />

        {hotspotInfo && (
          <div className="s03-sentence-panel" role="status">
            <div className="s03-sentence-panel__top">
              <span className="s03-sentence-panel__tag">Selected: {hotspotInfo.name}</span>
              <span className="s03-sentence-panel__prompt">Now you say it!</span>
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

      {/* Section 3: Activity 2 – What Is Happening? */}
      <section className="s03-card" aria-labelledby="s03-actions-heading">
        <h2 id="s03-actions-heading" className="s03-heading">
          Activity 2: What Is Happening?
        </h2>
        <p className="s03-subtext">Tap an action word to see a complete sentence.</p>

        <div className="s03-actions-grid">
          {S03_DATA.actionCards.map((card) => (
            <button
              key={card.id}
              type="button"
              className={`s03-action-btn ${
                selectedAction.id === card.id ? 'is-selected' : ''
              }`}
              onClick={() => setSelectedAction(card)}
            >
              {card.verb}
            </button>
          ))}
        </div>

        <div className="s03-hotspot-banner" role="status">
          <strong>{selectedAction.verb}:</strong> {selectedAction.sentence}
        </div>
      </section>

      {/* Section 4: Activity 3 – Picture Detective */}
      <section className="s03-card" aria-labelledby="s03-detective-heading">
        <h2 id="s03-detective-heading" className="s03-heading">
          Activity 3: Picture Detective
        </h2>
        <div className="s03-subcard">
          <p className="s03-question-text">
            Clue {clueIndex + 1}: {currentClue.clue}
          </p>
          <div className="s03-nav-row">
            <button
              type="button"
              className="s03-hint-btn"
              onClick={() => setShowDetectiveHint((h) => !h)}
            >
              {showDetectiveHint ? 'Hide Hint' : 'Show Hint'}
            </button>
            <div className="s03-step-pills">
              {S03_DATA.detectiveClues.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  className={`s03-step-pill ${idx === clueIndex ? 'is-active' : ''}`}
                  onClick={() => {
                    setClueIndex(idx);
                    setDetectiveFeedback('');
                    setShowDetectiveHint(false);
                  }}
                >
                  Clue {idx + 1}
                </button>
              ))}
            </div>
          </div>
          {showDetectiveHint && <p className="s03-hint-text">Hint: {currentClue.hint}</p>}
          {detectiveFeedback && <p className="s03-feedback">{detectiveFeedback}</p>}
        </div>

        <PictureParkScene onSelectHotspot={handleDetectiveTap} />
      </section>

      {/* Section 5: Guided Speaking – My Picture Talk */}
      <SpeakingPracticePanel
        instruction={S03_DATA.myPictureTalk.instruction}
        exampleAnswer={S03_DATA.myPictureTalk.example}
        sentenceStarters={S03_DATA.myPictureTalk.starters}
        illustration={<PictureParkScene interactive={false} />}
        onComplete={() => {
          setOwlMood('celebrating');
          setOwlMessage('Hoot-hoot! Wonderful picture talk! You described the park so well!');
        }}
      />

      {/* Section 6: Guided Practice (10 questions) */}
      <section className="s03-card" aria-labelledby="s03-gp-heading">
        <h2 id="s03-gp-heading" className="s03-heading">
          Guided Practice (10 Questions)
        </h2>
        <div className="s03-list">
          {S03_DATA.guidedPractice.map((q, idx) => {
            const chosen = gpAnswers[q.id];
            return (
              <div key={q.id} className="s03-subcard">
                <p className="s03-question-text">
                  {idx + 1}. {q.question}
                </p>
                <div className="s03-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      className={`s03-option-btn ${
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
                  className="s03-hint-btn"
                  onClick={() =>
                    setGpShowHint((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                >
                  {gpShowHint[q.id] ? 'Hide Hint' : 'Show Hint'}
                </button>
                {gpShowHint[q.id] && <p className="s03-hint-text">Hint: {q.hint}</p>}
                {chosen !== undefined && <p className="s03-feedback">{q.explanation}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 7: Challenge – Picture Detective Adventure */}
      <section className="s03-card" aria-labelledby="s03-adv-heading">
        <div className="s03-header-row">
          <h2 id="s03-adv-heading" className="s03-heading">
            Challenge: Picture Detective Adventure
          </h2>
          <span className="s03-stars-badge">Stars Earned: {missionStars} / 5</span>
        </div>

        <div className="s03-subcard">
          <p className="s03-question-text">{currentMission.prompt}</p>
          {missionFeedback && <p className="s03-feedback">{missionFeedback}</p>}
          <div className="s03-nav-row">
            <button
              type="button"
              className="s03-back-btn"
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
              className="s03-back-btn"
              disabled={missionIndex === S03_DATA.challengeMissions.length - 1}
              onClick={() => {
                setMissionIndex((m) =>
                  Math.min(S03_DATA.challengeMissions.length - 1, m + 1)
                );
                setMissionFeedback('');
              }}
            >
              Next Mission →
            </button>
          </div>
        </div>

        <PictureParkScene onSelectHotspot={handleMissionTap} />
      </section>

      {/* Section 8: Assessment */}
      <section className="s03-card" aria-labelledby="s03-assess-heading">
        <h2 id="s03-assess-heading" className="s03-heading">
          Lesson S-03 Assessment
        </h2>
        <div className="s03-list">
          {S03_DATA.assessmentQuestions.map((q, idx) => {
            const chosen = assessAnswers[idx];
            return (
              <div key={q.id} className="s03-subcard">
                <p className="s03-question-text">{q.question}</p>
                <div className="s03-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={assessSubmitted}
                      className={`s03-option-btn ${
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
                {assessSubmitted && <p className="s03-feedback">{q.explanation}</p>}
              </div>
            );
          })}
        </div>

        {!assessSubmitted ? (
          <button
            type="button"
            className="s03-submit-btn"
            onClick={() => setAssessSubmitted(true)}
          >
            Check My Answers
          </button>
        ) : (
          <div className="s03-results-box">
            <h3 className="s03-heading">
              Your Score: {assessScore} / {S03_DATA.assessmentQuestions.length}
            </h3>
            <p className="s03-subtext">
              {assessScore >= 8
                ? 'Amazing work! You earned the Picture Park Detective Badge!'
                : 'Good effort! Read the explanations above and try again.'}
            </p>
            <button
              type="button"
              className="s03-back-btn"
              onClick={() => {
                setAssessAnswers({});
                setAssessSubmitted(false);
              }}
            >
              Try Again
            </button>
          </div>
        )}

        <div className="s03-subcard">
          <h3 className="s03-question-text">
            Unscored Speaking Task: Look at the park picture. Tell us five things you can see
            and describe two things people are doing.
          </h3>
        </div>
      </section>
    </main>
  );
}
