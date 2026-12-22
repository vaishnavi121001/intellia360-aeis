import { useState } from 'react';
import OwlGuide from '../../components/visual/OwlGuide';
import SpeechBubble from '../../components/visual/SpeechBubble';
import SpeakingPracticePanel from '../../components/visual/SpeakingPracticePanel';
import { S08SceneIllustration } from '../../components/visual/S08ConversationScenes';
import { S08_DATA } from '../../data/lessons/s08';
import './S08ConversationTown.css';

export default function S08ConversationTown({ soundEnabled, onBackToWelcome }) {
  const [owlMood, setOwlMood] = useState('waving');
  const [owlMessage, setOwlMessage] = useState(S08_DATA.owlIntro);

  const [selectedSceneId, setSelectedSceneId] = useState('scene1');
  const [activeSide, setActiveSide] = useState('left');
  const [turnIndex, setTurnIndex] = useState(0);
  const [turnChoice, setTurnChoice] = useState(null);
  const [aaAnswers, setAaAnswers] = useState({});
  const [checklist, setChecklist] = useState({});
  const [gpAnswers, setGpAnswers] = useState({});
  const [gpShowHint, setGpShowHint] = useState({});
  const [locIndex, setLocIndex] = useState(0);
  const [completedLocs, setCompletedLocs] = useState([]);
  const [assessAnswers, setAssessAnswers] = useState({});
  const [assessSubmitted, setAssessSubmitted] = useState(false);

  const assessScore = S08_DATA.assessmentQuestions.reduce((acc, q, idx) => {
    return acc + (assessAnswers[idx] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <main className="s08-page">
      <div className="s08-topbar">
        <button type="button" className="s08-back-btn" onClick={onBackToWelcome}>
          ← Back to Welcome
        </button>
        <span className="s08-lesson-pill">
          {S08_DATA.id}: {S08_DATA.themeName}
        </span>
      </div>

      <OwlGuide message={owlMessage} mood={owlMood} />

      {/* Activity 1: Say Hello! */}
      <section className="s08-card" aria-labelledby="s08-act1-heading">
        <h1 id="s08-act1-heading" className="s08-heading">
          Activity 1: Say Hello!
        </h1>
        <div className="s08-intro-row">
          <img
            src="/assets/images/maya.jpg"
            alt="Maya smiling and greeting a friend"
            className="s08-maya-img"
          />
          <div className="s08-list">
            {S08_DATA.greetings.map((g) => (
              <SpeechBubble
                key={g.id}
                speaker={g.speaker}
                text={g.text}
                tail="left"
                accent={g.speaker === 'Maya' ? 'primary' : 'teal'}
                soundEnabled={soundEnabled}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Choose a Conversation! */}
      <section className="s08-card" aria-labelledby="s08-scenes-heading">
        <h2 id="s08-scenes-heading" className="s08-heading">
          Choose a Conversation!
        </h2>
        <div className="s08-chip-row">
          {S08_DATA.conversationScenes.map((scene) => (
            <button
              key={scene.id}
              type="button"
              className={`s08-option-btn ${selectedSceneId === scene.id ? 'is-selected' : ''}`}
              onClick={() => setSelectedSceneId(scene.id)}
            >
              {scene.title} ({scene.setting})
            </button>
          ))}
        </div>
        {(() => {
          const activeScene = S08_DATA.conversationScenes.find((s) => s.id === selectedSceneId);
          return (
            <div className="s08-list">
              <S08SceneIllustration sceneId={activeScene.id} activeSide={activeSide} />
              {activeScene.lines.map((line, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveSide(line.side)}
                  style={{ cursor: 'pointer' }}
                >
                  <SpeechBubble
                    speaker={line.speaker}
                    text={line.text}
                    tail="bottom"
                    accent={line.side === 'left' ? 'primary' : 'teal'}
                    soundEnabled={soundEnabled}
                  />
                </div>
              ))}
            </div>
          );
        })()}
      </section>

      {/* Whose Turn Is It? */}
      <section className="s08-card" aria-labelledby="s08-turn-heading">
        <div className="s08-header-row">
          <h2 id="s08-turn-heading" className="s08-heading">
            Whose Turn Is It?
          </h2>
          <span className="s08-stars-badge">
            Turn {turnIndex + 1} / {S08_DATA.whoseTurnTurns.length}
          </span>
        </div>
        {(() => {
          const turn = S08_DATA.whoseTurnTurns[turnIndex];
          return (
            <div className="s08-subcard">
              <SpeechBubble
                speaker={turn.speaker}
                text={turn.prompt}
                tail="left"
                accent="primary"
                soundEnabled={soundEnabled}
              />
              <div className="s08-chip-row">
                {turn.options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    className={`s08-option-btn ${
                      turnChoice === idx
                        ? idx === turn.correctIndex
                          ? 'is-correct'
                          : 'is-wrong'
                        : ''
                    }`}
                    onClick={() => {
                      setTurnChoice(idx);
                      if (idx === turn.correctIndex) {
                        setOwlMood('celebrating');
                        setOwlMessage('Great reply! Now say it aloud!');
                      }
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <div className="s08-nav-row">
                <button
                  type="button"
                  className="s08-back-btn"
                  disabled={turnIndex === 0}
                  onClick={() => {
                    setTurnIndex((i) => Math.max(0, i - 1));
                    setTurnChoice(null);
                  }}
                >
                  ← Previous Turn
                </button>
                <button
                  type="button"
                  className="s08-back-btn"
                  disabled={turnIndex === S08_DATA.whoseTurnTurns.length - 1}
                  onClick={() => {
                    setTurnIndex((i) => Math.min(S08_DATA.whoseTurnTurns.length - 1, i + 1));
                    setTurnChoice(null);
                  }}
                >
                  Next Turn →
                </button>
              </div>
            </div>
          );
        })()}
      </section>

      {/* Activity 2: Ask and Answer */}
      <section className="s08-card" aria-labelledby="s08-act2-heading">
        <h2 id="s08-act2-heading" className="s08-heading">
          Activity 2: Ask and Answer
        </h2>
        <div className="s08-list">
          {S08_DATA.askAndAnswer.map((item) => {
            const chosen = aaAnswers[item.id];
            return (
              <div key={item.id} className="s08-subcard">
                <p className="s08-question-text">{item.question}</p>
                <div className="s08-chip-row">
                  {item.options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      className={`s08-option-btn ${
                        chosen === idx
                          ? idx === item.correctIndex
                            ? 'is-correct'
                            : 'is-wrong'
                          : ''
                      }`}
                      onClick={() => setAaAnswers((prev) => ({ ...prev, [item.id]: idx }))}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {chosen !== undefined && <p className="s08-feedback">{item.explanation}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity 3: Let's Visit the Shop! */}
      <section className="s08-card" aria-labelledby="s08-act3-heading">
        <h2 id="s08-act3-heading" className="s08-heading">
          Activity 3: Let&apos;s Visit the Shop!
        </h2>
        <p className="s08-subtext">
          Tap Listen to hear each part of the shop conversation, then practise both roles!
        </p>
        <div className="s08-list">
          {S08_DATA.shopRolePlay.map((line) => (
            <SpeechBubble
              key={line.id}
              speaker={line.role}
              text={line.line}
              tail="bottom"
              accent={line.role.includes('Maya') ? 'primary' : 'teal'}
              soundEnabled={soundEnabled}
            />
          ))}
        </div>
      </section>

      {/* Activity 4: Conversation Partners */}
      <section className="s08-card" aria-labelledby="s08-act4-heading">
        <h2 id="s08-act4-heading" className="s08-heading">
          Activity 4: Conversation Partners
        </h2>
        <div className="s08-list">
          {S08_DATA.conversationPartners.map((cp, idx) => (
            <SpeechBubble
              key={idx}
              speaker={cp.speaker}
              text={cp.line}
              tail="bottom"
              accent={cp.speaker === 'Maya' ? 'primary' : 'teal'}
              soundEnabled={soundEnabled}
            />
          ))}
        </div>
      </section>

      {/* Guided Speaking: My Turn to Talk! */}
      <SpeakingPracticePanel
        instruction="Practise a friendly conversation with Maya!"
        exampleAnswer="Hello! My name is Maya. How are you? I am fine, thank you! Would you like to play?"
        sentenceStarters={[
          'Hello! Good morning!',
          'How are you?',
          'Can I have..., please?',
          'Thank you!',
          'Would you like to play?',
        ]}
        illustration={
          <img
            src="/assets/images/maya.jpg"
            alt="Maya ready to talk"
            className="s08-maya-img"
          />
        }
        onComplete={() => {
          setOwlMood('celebrating');
          setOwlMessage('Hoot-hoot! What a polite and friendly conversation!');
        }}
      />

      {/* Guided Practice */}
      <section className="s08-card" aria-labelledby="s08-gp-heading">
        <h2 id="s08-gp-heading" className="s08-heading">
          Guided Practice (10 Questions)
        </h2>
        <div className="s08-list">
          {S08_DATA.guidedPractice.map((q) => {
            const chosen = gpAnswers[q.id];
            return (
              <div key={q.id} className="s08-subcard">
                <p className="s08-question-text">{q.question}</p>
                <div className="s08-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      className={`s08-option-btn ${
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
                  className="s08-hint-btn"
                  onClick={() =>
                    setGpShowHint((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                >
                  {gpShowHint[q.id] ? 'Hide Hint' : 'Show Hint'}
                </button>
                {gpShowHint[q.id] && <p className="s08-hint-text">Hint: {q.hint}</p>}
                {chosen !== undefined && <p className="s08-feedback">{q.explanation}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Challenge Game: Conversation Adventure */}
      <section className="s08-card" aria-labelledby="s08-adv-heading">
        <div className="s08-header-row">
          <h2 id="s08-adv-heading" className="s08-heading">
            Challenge: Conversation Adventure
          </h2>
          <span className="s08-stars-badge">
            Stars Earned: {completedLocs.length} / 4
          </span>
        </div>

        <div className="s08-subcard">
          <p className="s08-question-text">
            {S08_DATA.adventureLocations[locIndex].name}:{' '}
            {S08_DATA.adventureLocations[locIndex].prompt}
          </p>
          <button
            type="button"
            className="s08-submit-btn"
            onClick={() => {
              const id = S08_DATA.adventureLocations[locIndex].id;
              if (!completedLocs.includes(id)) {
                setCompletedLocs((prev) => [...prev, id]);
              }
              setOwlMood('celebrating');
              setOwlMessage('Star earned! Great conversation!');
            }}
          >
            I Said It Aloud! ★
          </button>

          <div className="s08-nav-row">
            <button
              type="button"
              className="s08-back-btn"
              disabled={locIndex === 0}
              onClick={() => setLocIndex((i) => Math.max(0, i - 1))}
            >
              ← Previous Place
            </button>
            <button
              type="button"
              className="s08-back-btn"
              disabled={locIndex === S08_DATA.adventureLocations.length - 1}
              onClick={() =>
                setLocIndex((i) =>
                  Math.min(S08_DATA.adventureLocations.length - 1, i + 1)
                )
              }
            >
              Next Place →
            </button>
          </div>
        </div>
      </section>

      {/* Assessment */}
      <section className="s08-card" aria-labelledby="s08-assess-heading">
        <h2 id="s08-assess-heading" className="s08-heading">
          Lesson S-08 Assessment
        </h2>
        <div className="s08-list">
          {S08_DATA.assessmentQuestions.map((q, idx) => {
            const chosen = assessAnswers[idx];
            return (
              <div key={q.id} className="s08-subcard">
                <p className="s08-question-text">{q.question}</p>
                <div className="s08-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={assessSubmitted}
                      className={`s08-option-btn ${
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
                {assessSubmitted && <p className="s08-feedback">{q.explanation}</p>}
              </div>
            );
          })}
        </div>

        {!assessSubmitted ? (
          <button
            type="button"
            className="s08-submit-btn"
            onClick={() => setAssessSubmitted(true)}
          >
            Check My Answers
          </button>
        ) : (
          <div className="s08-results-box">
            <h3 className="s08-heading">
              Your Score: {assessScore} / {S08_DATA.assessmentQuestions.length}
            </h3>
            <p className="s08-subtext">
              {assessScore >= 8
                ? 'Amazing work! You earned the Friendly Conversation Town Star Badge!'
                : 'Good effort! Read the explanations above and try again.'}
            </p>
            <button
              type="button"
              className="s08-back-btn"
              onClick={() => {
                setAssessAnswers({});
                setAssessSubmitted(false);
              }}
            >
              Try Again
            </button>
          </div>
        )}

        <div className="s08-subcard">
          <h3 className="s08-question-text">
            Unscored Speaking Task: Imagine you meet a new friend. Say hello, ask their name,
            ask how they are and invite them to play.
          </h3>
          <div className="s08-checklist">
            {S08_DATA.speakingChecklist.map((item) => (
              <label key={item} className="s08-check-item">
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
        </div>
      </section>
    </main>
  );
}
