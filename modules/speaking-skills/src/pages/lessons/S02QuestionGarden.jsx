import { useState } from 'react';
import OwlGuide from '../../components/visual/OwlGuide';
import SpeechBubble from '../../components/visual/SpeechBubble';
import SpeakingPracticePanel from '../../components/visual/SpeakingPracticePanel';
import { S02_DATA } from '../../data/lessons/s02';
import './S02QuestionGarden.css';

function QuestionIcon({ type }) {
  if (type === 'name') {
    return (
      <svg viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">
        <rect x="8" y="14" width="48" height="36" rx="8" fill="#FFFFFF" stroke="#1F5FBF" strokeWidth="3" />
        <circle cx="24" cy="30" r="6" fill="#FFC83D" />
        <path d="M16 42c0-4 3.5-7 8-7s8 3 8 7" stroke="#1F5FBF" strokeWidth="3" strokeLinecap="round" />
        <path d="M36 27h14M36 35h10" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'age') {
    return (
      <svg viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">
        <rect x="14" y="28" width="36" height="24" rx="6" fill="#FFC83D" stroke="#D97706" strokeWidth="3" />
        <path d="M32 14v14" stroke="#1F5FBF" strokeWidth="4" strokeLinecap="round" />
        <path d="M32 8c3 3 3 6 0 8-3-2-3-5 0-8z" fill="#EF4444" />
      </svg>
    );
  }
  if (type === 'colour') {
    return (
      <svg viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="20" fill="#1F5FBF" stroke="#FFFFFF" strokeWidth="4" />
        <circle cx="25" cy="26" r="4" fill="#FFC83D" />
        <circle cx="39" cy="26" r="4" fill="#FFFFFF" />
      </svg>
    );
  }
  if (type === 'food') {
    return (
      <svg viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">
        <path d="M14 48L32 12l18 36H14z" fill="#FFC83D" stroke="#D97706" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="32" cy="32" r="4" fill="#EF4444" />
        <circle cx="26" cy="40" r="3" fill="#EF4444" />
        <circle cx="38" cy="40" r="3" fill="#EF4444" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">
      <ellipse cx="24" cy="20" rx="5" ry="12" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
      <ellipse cx="40" cy="20" rx="5" ry="12" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
      <circle cx="32" cy="38" r="14" fill="#FFF9EE" stroke="#D97706" strokeWidth="2.5" />
      <circle cx="27" cy="36" r="2.5" fill="#1F2937" />
      <circle cx="37" cy="36" r="2.5" fill="#1F2937" />
      <ellipse cx="32" cy="41" rx="3" ry="2" fill="#F472B6" />
    </svg>
  );
}

export default function S02QuestionGarden({ soundEnabled, onBackToWelcome }) {
  const [owlMood, setOwlMood] = useState('waving');
  const [owlMessage, setOwlMessage] = useState(S02_DATA.owlIntro);

  // Activity 1: Match
  const [selectedQId, setSelectedQId] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [matchFeedback, setMatchFeedback] = useState('');

  // Activity 2: Choose
  const [chooseAnswers, setChooseAnswers] = useState({});

  // Activity 3: Starters
  const [starterChoice, setStarterChoice] = useState({});

  // Guided Speaking Practice ("My Answer Time")
  const [answerTimeIndex, setAnswerTimeIndex] = useState(0);

  // Guided Practice (10 questions)
  const [gpAnswers, setGpAnswers] = useState({});
  const [gpShowHint, setGpShowHint] = useState({});

  // Challenge: Question Garden Adventure
  const [advStep, setAdvStep] = useState(0);
  const [advStars, setAdvStars] = useState(0);
  const [advFeedback, setAdvFeedback] = useState('');

  // Assessment (10 scored + 1 unscored speaking)
  const [assessAnswers, setAssessAnswers] = useState({});
  const [assessSubmitted, setAssessSubmitted] = useState(false);

  const handleMatchAnswer = (answerId) => {
    if (!selectedQId) {
      setMatchFeedback('Tap a question first, then tap its matching answer!');
      return;
    }
    if (selectedQId === answerId) {
      if (!matchedIds.includes(answerId)) {
        setMatchedIds((prev) => [...prev, answerId]);
      }
      setSelectedQId(null);
      setMatchFeedback('Great match! That question and answer belong together!');
      setOwlMood('celebrating');
      setOwlMessage('Hoot-hoot! Well done matching the question and answer!');
    } else {
      setMatchFeedback('Not quite! Read the question again and try another answer.');
    }
  };

  const currentAnswerTime = S02_DATA.myAnswerTime[answerTimeIndex];
  const currentAdv = S02_DATA.adventureCharacters[advStep];

  const handleAdvOption = (optIndex) => {
    if (optIndex === currentAdv.correctIndex) {
      setAdvStars((s) => Math.max(s, advStep + 1));
      setAdvFeedback('Yay! You earned a star! Maya answered politely.');
      setOwlMood('celebrating');
    } else {
      setAdvFeedback('Oops! Look closely at what the character asked and try again.');
    }
  };

  const assessScore = S02_DATA.assessmentQuestions.reduce((acc, q, idx) => {
    return acc + (assessAnswers[idx] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <main className="s02-page">
      <div className="s02-topbar">
        <button type="button" className="s02-back-btn" onClick={onBackToWelcome}>
          ← Back to Welcome
        </button>
        <span className="s02-lesson-pill">
          {S02_DATA.id}: {S02_DATA.themeName}
        </span>
      </div>

      <OwlGuide message={owlMessage} mood={owlMood} />

      {/* Section 1: Concept Introduction */}
      <section className="s02-card" aria-labelledby="s02-intro-heading">
        <h1 id="s02-intro-heading" className="s02-heading">
          Welcome to the Question Garden
        </h1>
        <div className="s02-garden-banner">
          <img
            src="/assets/images/maya.jpg"
            alt="Maya smiling in the Question Garden"
            className="s02-maya-img"
          />
          <div className="s02-intro-bubbles">
            <SpeechBubble
              speaker="Ollie the Owl"
              text="Hello, Maya! Can I ask you some questions?"
              tail="left"
              accent="primary"
              soundEnabled={soundEnabled}
            />
            <SpeechBubble
              speaker="Maya"
              text={S02_DATA.mayaReply}
              tail="left"
              accent="teal"
              soundEnabled={soundEnabled}
            />
          </div>
        </div>

        <div className="s02-examples-grid">
          {S02_DATA.conceptExamples.map((item) => (
            <article key={item.id} className="s02-qa-card">
              <div className="s02-qa-card__icon">
                <QuestionIcon type={item.iconType} />
              </div>
              <p className="s02-qa-card__q">{item.question}</p>
              <p className="s02-qa-card__a">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 2: Interactive Learning Zone */}
      <section className="s02-card" aria-labelledby="s02-act1-heading">
        <h2 id="s02-act1-heading" className="s02-heading">
          Activity 1: Question and Answer Match
        </h2>
        <p className="s02-subtext">
          Tap a question, then tap the matching answer! ({matchedIds.length}/5 matched)
        </p>

        <div className="s02-match-grid">
          <div className="s02-match-col">
            {S02_DATA.activity1Match.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedQId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched}
                  className={`s02-match-btn ${isSelected ? 'is-selected' : ''} ${
                    isMatched ? 'is-matched' : ''
                  }`}
                  onClick={() => setSelectedQId(item.id)}
                >
                  {item.question}
                </button>
              );
            })}
          </div>

          <div className="s02-match-col">
            {[...S02_DATA.activity1Match].reverse().map((item) => {
              const isMatched = matchedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched}
                  className={`s02-match-btn ${isMatched ? 'is-matched' : ''}`}
                  onClick={() => handleMatchAnswer(item.id)}
                >
                  {item.answer}
                </button>
              );
            })}
          </div>
        </div>
        {matchFeedback && (
          <p className="s02-feedback" role="status">
            {matchFeedback}
          </p>
        )}
      </section>

      {/* Activity 2: Choose the Answer */}
      <section className="s02-card" aria-labelledby="s02-act2-heading">
        <h2 id="s02-act2-heading" className="s02-heading">
          Activity 2: Choose the Answer
        </h2>
        <div className="s02-list">
          {S02_DATA.activity2Choose.map((q) => {
            const chosen = chooseAnswers[q.id];
            return (
              <div key={q.id} className="s02-subcard">
                <p className="s02-question-text">Ollie asks: &ldquo;{q.question}&rdquo;</p>
                <div className="s02-chip-row">
                  {q.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`s02-option-btn ${
                        chosen === opt.id
                          ? opt.isCorrect
                            ? 'is-correct'
                            : 'is-wrong'
                          : ''
                      }`}
                      onClick={() => setChooseAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
                {chosen && (
                  <p className="s02-explanation" role="status">
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity 3: What Would You Say? */}
      <section className="s02-card" aria-labelledby="s02-act3-heading">
        <h2 id="s02-act3-heading" className="s02-heading">
          Activity 3: What Would You Say?
        </h2>
        <p className="s02-subtext">
          Choose the best sentence starter, then say your full answer aloud!
        </p>
        <div className="s02-list">
          {S02_DATA.activity3Starters.map((item) => {
            const picked = starterChoice[item.id];
            return (
              <div key={item.id} className="s02-subcard">
                <p className="s02-question-text">
                  {item.character} asks: &ldquo;{item.question}&rdquo;
                </p>
                <div className="s02-chip-row">
                  {item.starters.map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`s02-option-btn ${
                        picked === st
                          ? st === item.bestStarter
                            ? 'is-correct'
                            : 'is-wrong'
                          : ''
                      }`}
                      onClick={() => setStarterChoice((prev) => ({ ...prev, [item.id]: st }))}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                {picked === item.bestStarter && (
                  <p className="s02-explanation">
                    Great choice! Now say your full answer aloud using &ldquo;{item.bestStarter}&rdquo;
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Guided Speaking Practice ("My Answer Time") */}
      <section className="s02-card" aria-labelledby="s02-answer-time-heading">
        <div className="s02-header-row">
          <h2 id="s02-answer-time-heading" className="s02-heading">
            My Answer Time
          </h2>
          <div className="s02-step-pills">
            {S02_DATA.myAnswerTime.map((q, idx) => (
              <button
                key={q.id}
                type="button"
                className={`s02-step-pill ${idx === answerTimeIndex ? 'is-active' : ''}`}
                onClick={() => setAnswerTimeIndex(idx)}
              >
                Q{idx + 1}
              </button>
            ))}
          </div>
        </div>

        <SpeakingPracticePanel
          instruction={`Ollie asks: "${currentAnswerTime.question}"`}
          exampleAnswer={currentAnswerTime.example}
          sentenceStarters={[currentAnswerTime.starter]}
          illustration={
            <img
              src="/assets/images/maya.jpg"
              alt="Maya ready to answer"
              className="s02-maya-small"
            />
          }
          onComplete={() => {
            setOwlMood('celebrating');
            setOwlMessage('Hoot-hoot! Great answer! Try the next question too!');
          }}
        />
      </section>

      {/* Section 4: Guided Practice (10 questions) */}
      <section className="s02-card" aria-labelledby="s02-gp-heading">
        <h2 id="s02-gp-heading" className="s02-heading">
          Guided Practice (10 Questions)
        </h2>
        <div className="s02-list">
          {S02_DATA.guidedPractice.map((q, idx) => {
            const chosen = gpAnswers[q.id];
            return (
              <div key={q.id} className="s02-subcard">
                <p className="s02-question-text">
                  {idx + 1}. {q.question}
                </p>
                <div className="s02-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      className={`s02-option-btn ${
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
                <div className="s02-hint-row">
                  <button
                    type="button"
                    className="s02-hint-btn"
                    onClick={() =>
                      setGpShowHint((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                  >
                    {gpShowHint[q.id] ? 'Hide Hint' : 'Show Hint'}
                  </button>
                </div>
                {gpShowHint[q.id] && <p className="s02-hint-text">Hint: {q.hint}</p>}
                {chosen !== undefined && <p className="s02-explanation">{q.explanation}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 5: Challenge – Question Garden Adventure */}
      <section className="s02-card" aria-labelledby="s02-adv-heading">
        <div className="s02-header-row">
          <h2 id="s02-adv-heading" className="s02-heading">
            Challenge: Question Garden Adventure
          </h2>
          <span className="s02-stars-badge">Stars Earned: {advStars} / 5</span>
        </div>

        {currentAdv && (
          <div className="s02-subcard">
            <p className="s02-question-text">
              {currentAdv.name} asks: &ldquo;{currentAdv.question}&rdquo;
            </p>
            <div className="s02-chip-row">
              {currentAdv.options.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  className="s02-option-btn"
                  onClick={() => handleAdvOption(idx)}
                >
                  {opt}
                </button>
              ))}
            </div>
            {advFeedback && <p className="s02-feedback">{advFeedback}</p>}
            <div className="s02-nav-row">
              <button
                type="button"
                className="s02-back-btn"
                disabled={advStep === 0}
                onClick={() => {
                  setAdvStep((s) => Math.max(0, s - 1));
                  setAdvFeedback('');
                }}
              >
                ← Previous Friend
              </button>
              <button
                type="button"
                className="s02-back-btn"
                disabled={advStep === S02_DATA.adventureCharacters.length - 1}
                onClick={() => {
                  setAdvStep((s) =>
                    Math.min(S02_DATA.adventureCharacters.length - 1, s + 1)
                  );
                  setAdvFeedback('');
                }}
              >
                Next Friend →
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Section 6: Assessment */}
      <section className="s02-card" aria-labelledby="s02-assess-heading">
        <h2 id="s02-assess-heading" className="s02-heading">
          Lesson S-02 Assessment
        </h2>
        <div className="s02-list">
          {S02_DATA.assessmentQuestions.map((q, idx) => {
            const chosen = assessAnswers[idx];
            return (
              <div key={q.id} className="s02-subcard">
                <p className="s02-question-text">{q.question}</p>
                <div className="s02-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={assessSubmitted}
                      className={`s02-option-btn ${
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
                {assessSubmitted && <p className="s02-explanation">{q.explanation}</p>}
              </div>
            );
          })}
        </div>

        {!assessSubmitted ? (
          <button
            type="button"
            className="s02-submit-btn"
            onClick={() => setAssessSubmitted(true)}
          >
            Check My Answers
          </button>
        ) : (
          <div className="s02-results-box">
            <h3 className="s02-heading">
              Your Score: {assessScore} / {S02_DATA.assessmentQuestions.length}
            </h3>
            <p className="s02-subtext">
              {assessScore >= 8
                ? 'Amazing work! You earned the Question Garden Star Badge!'
                : 'Good effort! Read the explanations above and try again.'}
            </p>
            <button
              type="button"
              className="s02-back-btn"
              onClick={() => {
                setAssessAnswers({});
                setAssessSubmitted(false);
              }}
            >
              Try Again
            </button>
          </div>
        )}

        <div className="s02-subcard">
          <h3 className="s02-question-text">
            Unscored Speaking Task: Imagine you are meeting a new friend. Answer these three
            questions aloud:
          </h3>
          <ul className="s02-speaking-list">
            <li>What is your name?</li>
            <li>How old are you?</li>
            <li>What is your favourite food?</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
