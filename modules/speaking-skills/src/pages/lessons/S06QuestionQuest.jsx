import { useState } from 'react';
import OwlGuide from '../../components/visual/OwlGuide';
import SpeechBubble from '../../components/visual/SpeechBubble';
import SpeakingPracticePanel from '../../components/visual/SpeakingPracticePanel';
import { S06GardenBanner, S06CompletionBadge } from '../../components/visual/S06Illustrations';
import { S06_DATA } from '../../data/lessons/s06';
import './S06QuestionQuest.css';

export default function S06QuestionQuest({ soundEnabled, onBackToWelcome }) {
  const [owlMood, setOwlMood] = useState('waving');
  const [owlMessage, setOwlMessage] = useState(S06_DATA.owlIntro);

  // Activity 1: Question Word Garden
  const [selectedWord, setSelectedWord] = useState(S06_DATA.questionWords[0]);

  // Activity 2: Find the Right Question
  const [fqAnswers, setFqAnswers] = useState({});
  const [fqHints, setFqHints] = useState({});

  // Activity 3: Match Q & A
  const [selectedQId, setSelectedQId] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [matchFeedback, setMatchFeedback] = useState('');

  // Activity 4: Build the Question
  const [buildIndex, setBuildIndex] = useState(0);
  const [builtWords, setBuiltWords] = useState([]);

  // Activity 5: My Question Time
  const [selectedFriend, setSelectedFriend] = useState(S06_DATA.animalFriends[0]);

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

  const currentBuild = S06_DATA.buildQuestions[buildIndex];
  const builtSentence = builtWords.join(' ');
  const isBuildComplete = builtSentence === currentBuild.target;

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
      setMatchFeedback('Great match! Question and answer belong together!');
      setOwlMood('celebrating');
    } else {
      setMatchFeedback('Not quite! Read the question word and try again.');
    }
  };

  const assessScore = S06_DATA.assessmentQuestions.reduce((acc, q, idx) => {
    return acc + (assessAnswers[idx] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <main className="s06-page">
      <div className="s06-topbar">
        <button type="button" className="s06-back-btn" onClick={onBackToWelcome}>
          ← Back to Welcome
        </button>
        <span className="s06-lesson-pill">
          {S06_DATA.id}: {S06_DATA.themeName}
        </span>
      </div>

      <OwlGuide message={owlMessage} mood={owlMood} />

      {/* Section 1: Concept Introduction */}
      <section className="s06-card" aria-labelledby="s06-intro-heading">
        <h1 id="s06-intro-heading" className="s06-heading">
          Meet the Five Question Words
        </h1>
        <S06GardenBanner />
        <SpeechBubble
          speaker="Ollie the Owl"
          text="Hello, explorers! Today we are going to discover five magical question words: What, Where, Who, When, and How!"
          tail="bottom"
          accent="primary"
          soundEnabled={soundEnabled}
        />

        <div className="s06-words-grid">
          {S06_DATA.questionWords.map((qw) => (
            <article key={qw.id} className="s06-word-card">
              <span className="s06-word-badge">{qw.word}</span>
              <p className="s06-word-meaning">{qw.meaning}</p>
              <p className="s06-word-q">{qw.question}</p>
              <p className="s06-word-a">{qw.answer}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Activity 1: Question Word Garden */}
      <section className="s06-card" aria-labelledby="s06-act1-heading">
        <h2 id="s06-act1-heading" className="s06-heading">
          Activity 1: Question Word Garden
        </h2>
        <p className="s06-subtext">Tap a question word to discover a question and answer!</p>

        <div className="s06-chip-row">
          {S06_DATA.questionWords.map((qw) => (
            <button
              key={qw.id}
              type="button"
              className={`s06-choice-chip ${selectedWord.id === qw.id ? 'is-active' : ''}`}
              onClick={() => {
                setSelectedWord(qw);
                setOwlMood('pointing');
                setOwlMessage(`${qw.word} ${qw.meaning.toLowerCase()} Example: "${qw.question}"`);
              }}
            >
              {qw.word}
            </button>
          ))}
        </div>

        <div className="s06-subcard">
          <SpeechBubble
            speaker={`${selectedWord.word} Question`}
            text={`${selectedWord.question} — ${selectedWord.answer}`}
            tail="bottom"
            accent="teal"
            soundEnabled={soundEnabled}
          />
        </div>
      </section>

      {/* Activity 2: Find the Right Question */}
      <section className="s06-card" aria-labelledby="s06-act2-heading">
        <h2 id="s06-act2-heading" className="s06-heading">
          Activity 2: Find the Right Question
        </h2>
        <div className="s06-list">
          {S06_DATA.findRightQuestion.map((item) => {
            const chosen = fqAnswers[item.id];
            return (
              <div key={item.id} className="s06-subcard">
                <p className="s06-question-text">{item.situation}</p>
                <div className="s06-chip-row">
                  {item.options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      className={`s06-option-btn ${
                        chosen === idx
                          ? idx === item.correctIndex
                            ? 'is-correct'
                            : 'is-wrong'
                          : ''
                      }`}
                      onClick={() => setFqAnswers((prev) => ({ ...prev, [item.id]: idx }))}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="s06-hint-btn"
                  onClick={() =>
                    setFqHints((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                >
                  {fqHints[item.id] ? 'Hide Hint' : 'Show Hint'}
                </button>
                {fqHints[item.id] && <p className="s06-hint-text">Hint: {item.hint}</p>}
                {chosen !== undefined && <p className="s06-feedback">{item.explanation}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity 3: Match the Question and Answer */}
      <section className="s06-card" aria-labelledby="s06-act3-heading">
        <h2 id="s06-act3-heading" className="s06-heading">
          Activity 3: Match the Question and Answer
        </h2>
        <p className="s06-subtext">
          Tap a question, then tap its matching answer! ({matchedIds.length}/5 matched)
        </p>
        <div className="s06-match-grid">
          <div className="s06-match-col">
            {S06_DATA.matchPairs.map((pair) => {
              const isMatched = matchedIds.includes(pair.id);
              const isSelected = selectedQId === pair.id;
              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isMatched}
                  className={`s06-option-btn ${isSelected ? 'is-selected' : ''} ${
                    isMatched ? 'is-correct' : ''
                  }`}
                  onClick={() => setSelectedQId(pair.id)}
                >
                  {pair.question}
                </button>
              );
            })}
          </div>
          <div className="s06-match-col">
            {[...S06_DATA.matchPairs].reverse().map((pair) => {
              const isMatched = matchedIds.includes(pair.id);
              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isMatched}
                  className={`s06-option-btn ${isMatched ? 'is-correct' : ''}`}
                  onClick={() => handleMatchAnswer(pair.id)}
                >
                  {pair.answer}
                </button>
              );
            })}
          </div>
        </div>
        {matchFeedback && <p className="s06-feedback">{matchFeedback}</p>}
      </section>

      {/* Activity 4: Build the Question */}
      <section className="s06-card" aria-labelledby="s06-act4-heading">
        <div className="s06-header-row">
          <h2 id="s06-act4-heading" className="s06-heading">
            Activity 4: Build the Question
          </h2>
          <div className="s06-step-pills">
            {S06_DATA.buildQuestions.map((bq, idx) => (
              <button
                key={bq.id}
                type="button"
                className={`s06-step-pill ${idx === buildIndex ? 'is-active' : ''}`}
                onClick={() => {
                  setBuildIndex(idx);
                  setBuiltWords([]);
                }}
              >
                Q{idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="s06-subcard">
          <p className="s06-subtext">Tap the words in order to build the question:</p>
          <div className="s06-chip-row">
            {[...currentBuild.words].reverse().map((word) => (
              <button
                key={word}
                type="button"
                disabled={builtWords.includes(word)}
                className="s06-choice-chip"
                onClick={() => setBuiltWords((prev) => [...prev, word])}
              >
                {word}
              </button>
            ))}
          </div>

          <div className="s06-built-box">
            <strong>Your Question: </strong>
            <span>{builtSentence || '(Tap words above)'}</span>
          </div>

          {isBuildComplete && (
            <p className="s06-feedback">Well done! You built: &ldquo;{currentBuild.target}&rdquo;</p>
          )}

          <button
            type="button"
            className="s06-back-btn"
            onClick={() => setBuiltWords([])}
          >
            Reset Words
          </button>
        </div>
      </section>

      {/* Activity 5: My Question Time */}
      <section className="s06-card" aria-labelledby="s06-act5-heading">
        <h2 id="s06-act5-heading" className="s06-heading">
          Activity 5: My Question Time
        </h2>
        <div className="s06-chip-row">
          {S06_DATA.animalFriends.map((af) => (
            <button
              key={af.id}
              type="button"
              className={`s06-choice-chip ${selectedFriend.id === af.id ? 'is-active' : ''}`}
              onClick={() => setSelectedFriend(af)}
            >
              {af.name}
            </button>
          ))}
        </div>
        <SpeechBubble
          speaker={selectedFriend.name}
          text={`${selectedFriend.question} — ${selectedFriend.answer}`}
          tail="bottom"
          accent="primary"
          soundEnabled={soundEnabled}
        />
      </section>

      {/* Guided Speaking: Let's Talk! */}
      <SpeakingPracticePanel
        instruction="Practise asking and answering questions with a friend!"
        exampleAnswer="Hello! What is your name? My name is Lily. Where do you live? I live near the park. How are you today? I am happy!"
        sentenceStarters={[
          'What is your name?',
          'Where do you live?',
          'Who is your best friend?',
          'When do you go to school?',
          'How are you today?',
        ]}
        illustration={<S06GardenBanner />}
        onComplete={() => {
          setOwlMood('celebrating');
          setOwlMessage('Hoot-hoot! Great job asking and answering questions!');
        }}
      />

      <section className="s06-card" aria-labelledby="s06-checklist-heading">
        <h2 id="s06-checklist-heading" className="s06-heading">
          My Speaking Self-Review Checklist
        </h2>
        <div className="s06-checklist">
          {S06_DATA.speakingChecklist.map((item) => (
            <label key={item} className="s06-check-item">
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
      <section className="s06-card" aria-labelledby="s06-gp-heading">
        <h2 id="s06-gp-heading" className="s06-heading">
          Guided Practice (10 Questions)
        </h2>
        <div className="s06-list">
          {S06_DATA.guidedPractice.map((q, idx) => {
            const chosen = gpAnswers[q.id];
            return (
              <div key={q.id} className="s06-subcard">
                <p className="s06-question-text">
                  {idx + 1}. {q.question}
                </p>
                <div className="s06-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      className={`s06-option-btn ${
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
                  className="s06-hint-btn"
                  onClick={() =>
                    setGpShowHint((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                >
                  {gpShowHint[q.id] ? 'Hide Hint' : 'Show Hint'}
                </button>
                {gpShowHint[q.id] && <p className="s06-hint-text">Hint: {q.hint}</p>}
                {chosen !== undefined && <p className="s06-feedback">{q.explanation}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Challenge Game */}
      <section className="s06-card" aria-labelledby="s06-adv-heading">
        <div className="s06-header-row">
          <h2 id="s06-adv-heading" className="s06-heading">
            Challenge: Question Quest Adventure
          </h2>
          <span className="s06-stars-badge">
            Stars Earned: {completedMissions.length} / 5
          </span>
        </div>

        <div className="s06-subcard">
          <p className="s06-question-text">
            {S06_DATA.challengeMissions[missionIndex].prompt}
          </p>
          <button
            type="button"
            className="s06-submit-btn"
            onClick={() => {
              const id = S06_DATA.challengeMissions[missionIndex].id;
              if (!completedMissions.includes(id)) {
                setCompletedMissions((prev) => [...prev, id]);
              }
              setOwlMood('celebrating');
              setOwlMessage('Star earned! Great asking and answering!');
            }}
          >
            I Completed This Mission! ★
          </button>

          <div className="s06-nav-row">
            <button
              type="button"
              className="s06-back-btn"
              disabled={missionIndex === 0}
              onClick={() => setMissionIndex((m) => Math.max(0, m - 1))}
            >
              ← Previous Mission
            </button>
            <button
              type="button"
              className="s06-back-btn"
              disabled={missionIndex === S06_DATA.challengeMissions.length - 1}
              onClick={() =>
                setMissionIndex((m) =>
                  Math.min(S06_DATA.challengeMissions.length - 1, m + 1)
                )
              }
            >
              Next Mission →
            </button>
          </div>
        </div>
      </section>

      {/* Assessment */}
      <section className="s06-card" aria-labelledby="s06-assess-heading">
        <h2 id="s06-assess-heading" className="s06-heading">
          Lesson S-06 Assessment
        </h2>
        <div className="s06-list">
          {S06_DATA.assessmentQuestions.map((q, idx) => {
            const chosen = assessAnswers[idx];
            return (
              <div key={q.id} className="s06-subcard">
                <p className="s06-question-text">{q.question}</p>
                <div className="s06-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={assessSubmitted}
                      className={`s06-option-btn ${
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
                {assessSubmitted && <p className="s06-feedback">{q.explanation}</p>}
              </div>
            );
          })}
        </div>

        {!assessSubmitted ? (
          <button
            type="button"
            className="s06-submit-btn"
            onClick={() => setAssessSubmitted(true)}
          >
            Check My Answers
          </button>
        ) : (
          <div className="s06-results-box">
            <S06CompletionBadge />
            <h3 className="s06-heading">
              Your Score: {assessScore} / {S06_DATA.assessmentQuestions.length}
            </h3>
            <p className="s06-subtext">
              {assessScore >= 8
                ? 'Amazing work! You earned the Question Quest Star Badge!'
                : 'Good effort! Read the explanations above and try again.'}
            </p>
            <button
              type="button"
              className="s06-back-btn"
              onClick={() => {
                setAssessAnswers({});
                setAssessSubmitted(false);
              }}
            >
              Try Again
            </button>
          </div>
        )}

        <div className="s06-subcard">
          <h3 className="s06-question-text">
            Performance Task (Unscored): Imagine you are meeting a new friend. Ask your friend
            three questions and answer three questions about yourself.
          </h3>
          <p className="s06-subtext">
            Prompts: What is your name? | Where do you live? | What do you like? | Who is your
            friend? | How are you?
          </p>
        </div>
      </section>
    </main>
  );
}
