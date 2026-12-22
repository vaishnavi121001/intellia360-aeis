import { useState } from 'react';
import OwlGuide from '../../components/visual/OwlGuide';
import SpeechBubble from '../../components/visual/SpeechBubble';
import SpeakingPracticePanel from '../../components/visual/SpeakingPracticePanel';
import {
  DetectiveHeroBanner,
  BigSmallVisual,
  TallShortVisual,
  MoreFewerVisual,
  GardenPictureA,
  GardenPictureB,
  S07CompletionBadge,
} from '../../components/visual/S07ComparisonScenes';
import { S07_DATA } from '../../data/lessons/s07';
import './S07ComparingPictures.css';

const S07_HOTSPOTS = [
  { id: 'tree', label: 'Tree', left: '4%', top: '8%', width: '24%', height: '56%' },
  { id: 'animal', label: 'Animal', left: '26%', top: '28%', width: '24%', height: '48%' },
  { id: 'flowers', label: 'Flowers', left: '4%', top: '72%', width: '30%', height: '24%' },
  { id: 'ball', label: 'Ball', left: '48%', top: '66%', width: '14%', height: '22%' },
  { id: 'pond', label: 'Pond', left: '66%', top: '66%', width: '30%', height: '28%' },
];

export default function S07ComparingPictures({ soundEnabled, onBackToWelcome }) {
  const [owlMood, setOwlMood] = useState('waving');
  const [owlMessage, setOwlMessage] = useState(S07_DATA.owlIntro);

  // Activity 1 & 2: Explore & Spot Differences
  const [selectedSpot, setSelectedSpot] = useState('animal');
  const [foundDiffs, setFoundDiffs] = useState([]);

  // Activity 3: Same or Different
  const [sdChoices, setSdChoices] = useState({});

  // Activity 5: Sentence Builder
  const [buildIdx, setBuildIdx] = useState(0);
  const [builtWords, setBuiltWords] = useState([]);

  // Checklist
  const [checklist, setChecklist] = useState({});

  // Guided Practice
  const [gpAnswers, setGpAnswers] = useState({});
  const [gpShowHint, setGpShowHint] = useState({});

  // Challenge
  const [missionIndex, setMissionIndex] = useState(0);
  const [completedMissions, setCompletedMissions] = useState([]);

  // Assessment
  const [assessAnswers, setAssessAnswers] = useState({});
  const [assessSubmitted, setAssessSubmitted] = useState(false);

  const spotInfo = S07_DATA.hotspotInfo[selectedSpot];
  const currentBuild = S07_DATA.builderSentences[buildIdx];
  const builtSentence = builtWords.join(' ');
  const isBuildComplete = builtSentence === currentBuild.target;

  const handleSelectSpot = (id) => {
    setSelectedSpot(id);
    const info = S07_DATA.hotspotInfo[id];
    if (info) {
      setOwlMood('pointing');
      setOwlMessage(`${info.name}: "${info.sentence}"`);
    }
    if (['animal', 'flowers', 'ball'].includes(id) && !foundDiffs.includes(id)) {
      setFoundDiffs((prev) => [...prev, id]);
    }
  };

  const assessScore = S07_DATA.assessmentQuestions.reduce((acc, q, idx) => {
    return acc + (assessAnswers[idx] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <main className="s07-page">
      <div className="s07-topbar">
        <button type="button" className="s07-back-btn" onClick={onBackToWelcome}>
          ← Back to Welcome
        </button>
        <span className="s07-lesson-pill">
          {S07_DATA.id}: {S07_DATA.themeName}
        </span>
      </div>

      <OwlGuide message={owlMessage} mood={owlMood} />

      {/* Section 1: Visual Welcome */}
      <section className="s07-card" aria-labelledby="s07-intro-heading">
        <h1 id="s07-intro-heading" className="s07-heading">
          Picture Detectives: Same or Different?
        </h1>
        <DetectiveHeroBanner />
        <SpeechBubble
          speaker="Ollie the Owl"
          text="Look! Find! Compare! Let's spot what is the same and what is different!"
          tail="bottom"
          accent="primary"
          soundEnabled={soundEnabled}
        />
      </section>

      {/* Activity 1 & 2: Look at Both Pictures & Spot the Differences */}
      <section className="s07-card" aria-labelledby="s07-compare-heading">
        <div className="s07-header-row">
          <h2 id="s07-compare-heading" className="s07-heading">
            Activity 1 &amp; 2: Look at Both Pictures &amp; Spot the Differences
          </h2>
          <span className="s07-stars-badge">Differences Found: {foundDiffs.length} / 3</span>
        </div>
        <p className="s07-subtext">
          Tap any object in Picture A or Picture B to compare them! Find all 3 differences
          (animal, flowers, and ball).
        </p>

        <div className="s07-compare-grid">
          <div className="s07-pic-box">
            <span className="s07-pic-label">Picture A</span>
            <div className="s07-hotspot-wrap">
              <img
                src="/assets/images/s07/picture-a.jpg"
                alt="Picture A: Sunny garden with a tree, kitten, red ball, flowers, and pond"
                className="s07-hotspot-img"
              />
              {S07_HOTSPOTS.map((spot) => (
                <button
                  key={`a-${spot.id}`}
                  type="button"
                  className={`s07-hotspot-btn ${selectedSpot === spot.id ? 'is-selected' : ''}`}
                  style={{ left: spot.left, top: spot.top, width: spot.width, height: spot.height }}
                  onClick={() => handleSelectSpot(spot.id)}
                  aria-label={`Picture A: ${spot.label}`}
                />
              ))}
            </div>
          </div>
          <div className="s07-pic-box">
            <span className="s07-pic-label">Picture B</span>
            <div className="s07-hotspot-wrap">
              <img
                src="/assets/images/s07/picture-b.jpg"
                alt="Picture B: Sunny garden comparison scene"
                className="s07-hotspot-img"
              />
              {S07_HOTSPOTS.map((spot) => (
                <button
                  key={`b-${spot.id}`}
                  type="button"
                  className={`s07-hotspot-btn ${selectedSpot === spot.id ? 'is-selected' : ''}`}
                  style={{ left: spot.left, top: spot.top, width: spot.width, height: spot.height }}
                  onClick={() => handleSelectSpot(spot.id)}
                  aria-label={`Picture B: ${spot.label}`}
                />
              ))}
            </div>
          </div>
        </div>

        {spotInfo && (
          <SpeechBubble
            speaker={spotInfo.name}
            text={spotInfo.sentence}
            tail="bottom"
            accent="teal"
            soundEnabled={soundEnabled}
          />
        )}
      </section>

      {/* Activity 3: Same or Different? */}
      <section className="s07-card" aria-labelledby="s07-sd-heading">
        <h2 id="s07-sd-heading" className="s07-heading">
          Activity 3: Same or Different?
        </h2>
        <div className="s07-compare-grid">
          <img
            src="/assets/images/s07/picture-a.jpg"
            alt="Picture A: Sunny garden with a kitten, red ball, tree, and pond"
            style={{ width: '100%', height: 'auto', borderRadius: '16px', display: 'block', border: '2px solid var(--color-border)' }}
          />
          <img
            src="/assets/images/s07/picture-b.jpg"
            alt="Picture B: Sunny garden comparison scene"
            style={{ width: '100%', height: 'auto', borderRadius: '16px', display: 'block', border: '2px solid var(--color-border)' }}
          />
        </div>
        <div className="s07-list">
          {S07_DATA.sameOrDifferentPairs.map((item) => {
            const picked = sdChoices[item.id];
            return (
              <div key={item.id} className="s07-subcard">
                <p className="s07-question-text">{item.question}</p>
                <div className="s07-chip-row">
                  <button
                    type="button"
                    className={`s07-choice-chip ${picked === 'same' ? 'is-active' : ''}`}
                    onClick={() => setSdChoices((prev) => ({ ...prev, [item.id]: 'same' }))}
                  >
                    Same
                  </button>
                  <button
                    type="button"
                    className={`s07-choice-chip ${picked === 'different' ? 'is-active' : ''}`}
                    onClick={() =>
                      setSdChoices((prev) => ({ ...prev, [item.id]: 'different' }))
                    }
                  >
                    Different
                  </button>
                </div>
                {picked && <p className="s07-feedback">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity 4: Visual Compare */}
      <section className="s07-card" aria-labelledby="s07-cw-heading">
        <h2 id="s07-cw-heading" className="s07-heading">
          Compare!
        </h2>
        <div className="s07-visual-compare-grid">
          <article className="s07-pattern-card">
            <BigSmallVisual />
            <span className="s07-pattern-label">BIG / SMALL</span>
            <p className="s07-pattern-example">&ldquo;The red ball is bigger.&rdquo;</p>
          </article>
          <article className="s07-pattern-card">
            <TallShortVisual />
            <span className="s07-pattern-label">TALL / SHORT</span>
            <p className="s07-pattern-example">&ldquo;The first tree is taller.&rdquo;</p>
          </article>
          <article className="s07-pattern-card">
            <MoreFewerVisual />
            <span className="s07-pattern-label">MORE / FEWER</span>
            <p className="s07-pattern-example">&ldquo;There are more flowers on the left.&rdquo;</p>
          </article>
        </div>
      </section>

      {/* Activity 5: Build a Comparison Sentence */}
      <section className="s07-card" aria-labelledby="s07-build-heading">
        <div className="s07-header-row">
          <h2 id="s07-build-heading" className="s07-heading">
            Activity 5: Build a Comparison Sentence
          </h2>
          <div className="s07-step-pills">
            {S07_DATA.builderSentences.map((bs, idx) => (
              <button
                key={bs.id}
                type="button"
                className={`s07-step-pill ${idx === buildIdx ? 'is-active' : ''}`}
                onClick={() => {
                  setBuildIdx(idx);
                  setBuiltWords([]);
                }}
              >
                S{idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="s07-subcard">
          <p className="s07-subtext">Tap the word cards in order:</p>
          <div className="s07-chip-row">
            {[...currentBuild.words].reverse().map((word) => (
              <button
                key={word}
                type="button"
                disabled={builtWords.includes(word)}
                className="s07-choice-chip"
                onClick={() => setBuiltWords((prev) => [...prev, word])}
              >
                {word}
              </button>
            ))}
          </div>
          <div className="s07-built-box">
            <strong>Your Sentence: </strong>
            <span>{builtSentence || '(Tap words above)'}</span>
          </div>
          {isBuildComplete && (
            <p className="s07-feedback">Great job! &ldquo;{currentBuild.target}&rdquo;</p>
          )}
          <button
            type="button"
            className="s07-back-btn"
            onClick={() => setBuiltWords([])}
          >
            Reset Words
          </button>
        </div>
      </section>

      {/* Guided Speaking: My Picture Talk */}
      <SpeakingPracticePanel
        instruction="Look at Picture A and Picture B. Tell Ollie what is the same and what is different!"
        exampleAnswer="Both pictures have trees and flowers. Picture A has a cat. Picture B has a dog. Picture A has three flowers, but picture B has five flowers. The gardens look similar, but some things are different."
        sentenceStarters={[
          'Both pictures have...',
          'In picture A...',
          'In picture B...',
          'They are different because...',
          'Picture B has more...',
        ]}
        illustration={
          <img
            src="/assets/images/s07/picture-a.jpg"
            alt="Picture A: Sunny garden with a tree, kitten, red ball, flowers, and pond"
            style={{ width: '100%', height: 'auto', borderRadius: '16px', display: 'block', border: '2px solid var(--color-border)' }}
          />
        }
        onComplete={() => {
          setOwlMood('celebrating');
          setOwlMessage('Hoot-hoot! Great comparing! You are a super Picture Detective!');
        }}
      />

      <section className="s07-card" aria-labelledby="s07-checklist-heading">
        <h2 id="s07-checklist-heading" className="s07-heading">
          My Speaking Self-Review Checklist
        </h2>
        <div className="s07-checklist">
          {S07_DATA.speakingChecklist.map((item) => (
            <label key={item} className="s07-check-item">
              <input
                type="checkbox"
                checked={!!checklist[item]}
                onChange={(e) =>
                  setChecklist((prev) => ({ ...prev, [item]: e.target.checked }))
                }
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Guided Practice */}
      <section className="s07-card" aria-labelledby="s07-gp-heading">
        <h2 id="s07-gp-heading" className="s07-heading">
          Guided Practice (10 Questions)
        </h2>
        <div className="s07-list">
          {S07_DATA.guidedPractice.map((q, idx) => {
            const chosen = gpAnswers[q.id];
            return (
              <div key={q.id} className="s07-subcard">
                <p className="s07-question-text">
                  {idx + 1}. {q.question}
                </p>
                <div className="s07-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      className={`s07-option-btn ${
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
                  className="s07-hint-btn"
                  onClick={() =>
                    setGpShowHint((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                >
                  {gpShowHint[q.id] ? 'Hide Hint' : 'Show Hint'}
                </button>
                {gpShowHint[q.id] && <p className="s07-hint-text">Hint: {q.hint}</p>}
                {chosen !== undefined && <p className="s07-feedback">{q.explanation}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Challenge Game */}
      <section className="s07-card" aria-labelledby="s07-adv-heading">
        <div className="s07-header-row">
          <h2 id="s07-adv-heading" className="s07-heading">
            Challenge: Picture Detective Adventure
          </h2>
          <span className="s07-stars-badge">
            Stars Earned: {completedMissions.length} / 5
          </span>
        </div>

        <div className="s07-subcard">
          <p className="s07-question-text">
            {S07_DATA.challengeMissions[missionIndex].prompt}
          </p>
          <button
            type="button"
            className="s07-submit-btn"
            onClick={() => {
              const id = S07_DATA.challengeMissions[missionIndex].id;
              if (!completedMissions.includes(id)) {
                setCompletedMissions((prev) => [...prev, id]);
              }
              setOwlMood('celebrating');
              setOwlMessage('Star earned! Great detective speaking!');
            }}
          >
            I Completed This Mission! ★
          </button>

          <div className="s07-nav-row">
            <button
              type="button"
              className="s07-back-btn"
              disabled={missionIndex === 0}
              onClick={() => setMissionIndex((m) => Math.max(0, m - 1))}
            >
              ← Previous Mission
            </button>
            <button
              type="button"
              className="s07-back-btn"
              disabled={missionIndex === S07_DATA.challengeMissions.length - 1}
              onClick={() =>
                setMissionIndex((m) =>
                  Math.min(S07_DATA.challengeMissions.length - 1, m + 1)
                )
              }
            >
              Next Mission →
            </button>
          </div>
        </div>
      </section>

      {/* Assessment */}
      <section className="s07-card" aria-labelledby="s07-assess-heading">
        <h2 id="s07-assess-heading" className="s07-heading">
          Lesson S-07 Assessment
        </h2>
        <div className="s07-list">
          {S07_DATA.assessmentQuestions.map((q, idx) => {
            const chosen = assessAnswers[idx];
            return (
              <div key={q.id} className="s07-subcard">
                <p className="s07-question-text">{q.question}</p>
                <div className="s07-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={assessSubmitted}
                      className={`s07-option-btn ${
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
                {assessSubmitted && <p className="s07-feedback">{q.explanation}</p>}
              </div>
            );
          })}
        </div>

        {!assessSubmitted ? (
          <button
            type="button"
            className="s07-submit-btn"
            onClick={() => setAssessSubmitted(true)}
          >
            Check My Answers
          </button>
        ) : (
          <div className="s07-results-box">
            <S07CompletionBadge />
            <h3 className="s07-heading">
              Your Score: {assessScore} / {S07_DATA.assessmentQuestions.length}
            </h3>
            <p className="s07-subtext">
              {assessScore >= 8
                ? 'Amazing work! You earned the Picture Detectives Star Badge!'
                : 'Good effort! Read the explanations above and try again.'}
            </p>
            <button
              type="button"
              className="s07-back-btn"
              onClick={() => {
                setAssessAnswers({});
                setAssessSubmitted(false);
              }}
            >
              Try Again
            </button>
          </div>
        )}

        <div className="s07-subcard">
          <h3 className="s07-question-text">
            Performance Task (Unscored): Look at the two garden pictures. Tell us three things
            that are the same and three things that are different.
          </h3>
        </div>
      </section>
    </main>
  );
}
