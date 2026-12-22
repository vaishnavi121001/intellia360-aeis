import { useState } from 'react';
import OwlGuide from '../../components/visual/OwlGuide';
import SpeechBubble from '../../components/visual/SpeechBubble';
import SpeakingPracticePanel from '../../components/visual/SpeakingPracticePanel';
import { S09WorldScene, S09SpinningWheel, S09ChampionCelebration } from '../../components/visual/S09Visuals';
import { S09_DATA } from '../../data/lessons/s09';
import './S09OpinionsPreferences.css';

export default function S09OpinionsPreferences({ soundEnabled, onBackToWelcome }) {
  const [owlMood, setOwlMood] = useState('waving');
  const [owlMessage, setOwlMessage] = useState(S09_DATA.owlIntro);

  const [selectedWorld, setSelectedWorld] = useState(S09_DATA.worlds[0]);
  const [worldChoice, setWorldChoice] = useState('');
  const [pfChoices, setPfChoices] = useState({});
  const [pfReasons, setPfReasons] = useState({});
  const [agreeChoices, setAgreeChoices] = useState({});
  const [wheelIndex, setWheelIndex] = useState(0);
  const [wheelRotation, setWheelRotation] = useState(-36);
  const [wheelFav, setWheelFav] = useState('');
  const [wheelReason, setWheelReason] = useState('');

  const [buildIdx, setBuildIdx] = useState(0);
  const [builtWords, setBuiltWords] = useState([]);

  const [checklist, setChecklist] = useState({});
  const [gpAnswers, setGpAnswers] = useState({});
  const [gpShowHint, setGpShowHint] = useState({});
  const [destIndex, setDestIndex] = useState(0);
  const [completedDests, setCompletedDests] = useState([]);
  const [assessAnswers, setAssessAnswers] = useState({});
  const [assessSubmitted, setAssessSubmitted] = useState(false);

  const currentBuild = S09_DATA.builderSentences[buildIdx];
  const builtSentence = builtWords.join(' ');
  const isBuildComplete = builtSentence === currentBuild.target;

  const assessScore = S09_DATA.assessmentQuestions.reduce((acc, q, idx) => {
    return acc + (assessAnswers[idx] === q.correctIndex ? 1 : 0);
  }, 0);

  const spinWheel = () => {
    const next = (wheelIndex + 1 + Math.floor(Math.random() * 4)) % S09_DATA.wheelCategories.length;
    const targetAngle = -(next * 72 + 36);
    const fullSpins = Math.ceil(wheelRotation / 360) * 360 + 720;
    setWheelIndex(next);
    setWheelRotation(fullSpins + targetAngle);
    setWheelFav('');
    setWheelReason('');
    setOwlMood('celebrating');
    setOwlMessage(`The wheel landed on: ${S09_DATA.wheelCategories[next]}! Pick your favourite!`);
  };

  return (
    <main className="s09-page">
      <div className="s09-topbar">
        <button type="button" className="s09-back-btn" onClick={onBackToWelcome}>
          ← Back to Welcome
        </button>
        <span className="s09-lesson-pill">
          {S09_DATA.id}: {S09_DATA.themeName}
        </span>
      </div>

      <OwlGuide message={owlMessage} mood={owlMood} />

      {/* Four Main Visual Worlds */}
      <section className="s09-card" aria-labelledby="s09-worlds-heading">
        <h1 id="s09-worlds-heading" className="s09-heading">
          Explore the Four Worlds
        </h1>
        <div className="s09-chip-row">
          {S09_DATA.worlds.map((w) => (
            <button
              key={w.id}
              type="button"
              className={`s09-choice-chip ${selectedWorld.id === w.id ? 'is-active' : ''}`}
              onClick={() => {
                setSelectedWorld(w);
                setWorldChoice('');
              }}
            >
              {w.name}
            </button>
          ))}
        </div>

        <div className="s09-subcard">
          <S09WorldScene worldId={selectedWorld.id} />
          <p className="s09-question-text">Pick your favourite in {selectedWorld.name}:</p>
          <div className="s09-chip-row">
            {selectedWorld.options.map((opt) => (
              <button
                key={opt}
                type="button"
                className={`s09-option-btn ${worldChoice === opt ? 'is-correct' : ''}`}
                onClick={() => setWorldChoice(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
          <SpeechBubble
            speaker="Example"
            text={
              worldChoice
                ? `I prefer ${worldChoice.toLowerCase()} because...`
                : selectedWorld.example
            }
            tail="bottom"
            accent="teal"
            soundEnabled={soundEnabled}
          />
        </div>
      </section>

      {/* Concept Introduction */}
      <section className="s09-card" aria-labelledby="s09-patterns-heading">
        <h2 id="s09-patterns-heading" className="s09-heading">
          How to Share an Opinion
        </h2>
        <div className="s09-patterns-grid">
          {S09_DATA.patterns.map((p) => (
            <article key={p.id} className="s09-pattern-card">
              <span className="s09-pattern-label">{p.label}</span>
              <p className="s09-pattern-example">&ldquo;{p.example}&rdquo;</p>
            </article>
          ))}
        </div>
      </section>

      {/* Activity 1 & 2: Pick Your Favourite & Tell Me Why */}
      <section className="s09-card" aria-labelledby="s09-pf-heading">
        <h2 id="s09-pf-heading" className="s09-heading">
          Activity 1 &amp; 2: Pick Your Favourite &amp; Tell Me Why
        </h2>
        <div className="s09-list">
          {S09_DATA.pickFavouritePairs.map((pair) => {
            const picked = pfChoices[pair.id];
            const reason = pfReasons[pair.id];
            return (
              <div key={pair.id} className="s09-subcard">
                <p className="s09-question-text">
                  {pair.a} or {pair.b}?
                </p>
                <div className="s09-chip-row">
                  <button
                    type="button"
                    className={`s09-choice-chip ${picked === pair.a ? 'is-active' : ''}`}
                    onClick={() => setPfChoices((prev) => ({ ...prev, [pair.id]: pair.a }))}
                  >
                    {pair.a}
                  </button>
                  <button
                    type="button"
                    className={`s09-choice-chip ${picked === pair.b ? 'is-active' : ''}`}
                    onClick={() => setPfChoices((prev) => ({ ...prev, [pair.id]: pair.b }))}
                  >
                    {pair.b}
                  </button>
                </div>
                {picked && (
                  <>
                    <p className="s09-subtext">Why do you like {picked.toLowerCase()}?</p>
                    <div className="s09-chip-row">
                      {pair.reasons.map((r) => (
                        <button
                          key={r}
                          type="button"
                          className={`s09-option-btn ${reason === r ? 'is-correct' : ''}`}
                          onClick={() => setPfReasons((prev) => ({ ...prev, [pair.id]: r }))}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </>
                )}
                {picked && reason && (
                  <p className="s09-feedback">
                    Say aloud: &ldquo;I prefer {picked.toLowerCase()} because it is {reason}!&rdquo;
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity 3: Do You Agree? */}
      <section className="s09-card" aria-labelledby="s09-agree-heading">
        <h2 id="s09-agree-heading" className="s09-heading">
          Activity 3: Do You Agree?
        </h2>
        <div className="s09-list">
          {S09_DATA.agreeOpinions.map((op) => {
            const choice = agreeChoices[op.id];
            return (
              <div key={op.id} className="s09-subcard">
                <SpeechBubble
                  speaker={op.speaker}
                  text={op.statement}
                  tail="bottom"
                  accent="primary"
                  soundEnabled={soundEnabled}
                />
                <div className="s09-chip-row">
                  <button
                    type="button"
                    className={`s09-choice-chip ${choice === 'agree' ? 'is-active' : ''}`}
                    onClick={() => setAgreeChoices((prev) => ({ ...prev, [op.id]: 'agree' }))}
                  >
                    Yes, I agree!
                  </button>
                  <button
                    type="button"
                    className={`s09-choice-chip ${choice === 'other' ? 'is-active' : ''}`}
                    onClick={() => setAgreeChoices((prev) => ({ ...prev, [op.id]: 'other' }))}
                  >
                    I think something else.
                  </button>
                </div>
                {choice && (
                  <p className="s09-feedback">
                    Great! Share your own opinion aloud!
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity 4: My Favourite Wheel */}
      <section className="s09-card" aria-labelledby="s09-wheel-heading">
        <div className="s09-header-row">
          <h2 id="s09-wheel-heading" className="s09-heading">
            Activity 4: My Favourite Wheel
          </h2>
          <span className="s09-stars-badge">
            SPIN → CHOOSE → EXPLAIN → SPEAK
          </span>
        </div>
        <div className="s09-subcard" style={{ alignItems: 'center', textAlign: 'center' }}>
          <S09SpinningWheel rotation={wheelRotation} />
          <p className="s09-question-text">
            Topic: <strong>{S09_DATA.wheelCategories[wheelIndex]}</strong>
          </p>
          <button type="button" className="s09-submit-btn" style={{ alignSelf: 'center' }} onClick={spinWheel}>
            Spin the Wheel!
          </button>

          {(() => {
            const wheelDetails = [
              { worldId: 'pets', items: ['Cats', 'Dogs', 'Rabbits', 'Birds'], reasons: ['they are cute', 'they are friendly', 'they are playful'] },
              { worldId: 'food', items: ['Mangoes', 'Apples', 'Strawberries', 'Ice cream'], reasons: ['they are sweet', 'they are tasty', 'they are delicious'] },
              { worldId: 'colour', items: ['Blue', 'Yellow', 'Teal', 'Pink'], reasons: ['it is bright', 'it is pretty', 'it is cheerful'] },
              { worldId: 'activities', items: ['Football', 'Painting', 'Reading', 'Cycling'], reasons: ['it is fun', 'it is exciting', 'it is interesting'] },
              { worldId: 'places', items: ['The beach', 'The park', 'The mountains', 'The garden'], reasons: ['it is beautiful', 'it is peaceful', 'it is exciting'] },
            ][wheelIndex];

            const sentence =
              wheelFav && wheelReason
                ? `I like ${wheelFav.toLowerCase()} because ${wheelReason}.`
                : wheelFav
                ? `I like ${wheelFav.toLowerCase()} because...`
                : '';

            return (
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left', marginTop: '0.5rem' }}>
                <S09WorldScene worldId={wheelDetails.worldId} />
                <p className="s09-question-text">Which one is your favourite?</p>
                <div className="s09-chip-row">
                  {wheelDetails.items.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`s09-choice-chip ${wheelFav === item ? 'is-active' : ''}`}
                      onClick={() => setWheelFav(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
                {wheelFav && (
                  <>
                    <p className="s09-question-text">Why do you like {wheelFav.toLowerCase()}?</p>
                    <div className="s09-chip-row">
                      {wheelDetails.reasons.map((r) => (
                        <button
                          key={r}
                          type="button"
                          className={`s09-option-btn ${wheelReason === r ? 'is-correct' : ''}`}
                          onClick={() => setWheelReason(r)}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </>
                )}
                {sentence && (
                  <SpeechBubble
                    speaker="Now You Say It!"
                    text={sentence}
                    tail="bottom"
                    accent="teal"
                    soundEnabled={soundEnabled}
                  />
                )}
              </div>
            );
          })()}
        </div>
      </section>

      {/* Activity 5: Build My Opinion */}
      <section className="s09-card" aria-labelledby="s09-build-heading">
        <div className="s09-header-row">
          <h2 id="s09-build-heading" className="s09-heading">
            Activity 5: Build My Opinion
          </h2>
          <div className="s09-step-pills">
            {S09_DATA.builderSentences.map((bs, idx) => (
              <button
                key={bs.id}
                type="button"
                className={`s09-step-pill ${idx === buildIdx ? 'is-active' : ''}`}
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
        <div className="s09-subcard">
          <div className="s09-chip-row">
            {[...currentBuild.words].reverse().map((word) => (
              <button
                key={word}
                type="button"
                disabled={builtWords.includes(word)}
                className="s09-choice-chip"
                onClick={() => setBuiltWords((prev) => [...prev, word])}
              >
                {word}
              </button>
            ))}
          </div>
          <div className="s09-built-box">
            <strong>Your Opinion: </strong>
            <span>{builtSentence || '(Tap words above)'}</span>
          </div>
          {isBuildComplete && (
            <p className="s09-feedback">Great job! &ldquo;{currentBuild.target}&rdquo;</p>
          )}
          <button type="button" className="s09-back-btn" onClick={() => setBuiltWords([])}>
            Reset Words
          </button>
        </div>
      </section>

      {/* Guided Speaking: My Opinion Time */}
      <SpeakingPracticePanel
        instruction="Ollie asks: Which one do you prefer? Choose your favourite and explain why!"
        exampleAnswer="I prefer cats because they are cute and friendly."
        sentenceStarters={[
          'I like...',
          'I prefer...',
          'I think...',
          'My favourite... is...',
          'I like... because...',
        ]}
        illustration={
          <img
            src="/assets/images/maya.jpg"
            alt="Maya ready to share her opinion"
            className="s09-maya-img"
          />
        }
        onComplete={() => {
          setOwlMood('celebrating');
          setOwlMessage('Hoot-hoot! Wonderful speaking! You shared your opinion so clearly!');
        }}
      />

      {/* Guided Practice */}
      <section className="s09-card" aria-labelledby="s09-gp-heading">
        <h2 id="s09-gp-heading" className="s09-heading">
          Guided Practice (10 Questions)
        </h2>
        <div className="s09-list">
          {S09_DATA.guidedPractice.map((q) => {
            const chosen = gpAnswers[q.id];
            return (
              <div key={q.id} className="s09-subcard">
                <p className="s09-question-text">{q.question}</p>
                <div className="s09-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      className={`s09-option-btn ${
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
                  className="s09-hint-btn"
                  onClick={() =>
                    setGpShowHint((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                >
                  {gpShowHint[q.id] ? 'Hide Hint' : 'Show Hint'}
                </button>
                {gpShowHint[q.id] && <p className="s09-hint-text">Hint: {q.hint}</p>}
                {chosen !== undefined && <p className="s09-feedback">{q.explanation}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Challenge Game */}
      <section className="s09-card" aria-labelledby="s09-adv-heading">
        <div className="s09-header-row">
          <h2 id="s09-adv-heading" className="s09-heading">
            Challenge: Opinion Adventure
          </h2>
          <span className="s09-stars-badge">
            Stars Earned: {completedDests.length} / 4
          </span>
        </div>
        <div className="s09-subcard">
          <p className="s09-question-text">
            {S09_DATA.challengeDestinations[destIndex].name}:{' '}
            {S09_DATA.challengeDestinations[destIndex].prompt}
          </p>
          <button
            type="button"
            className="s09-submit-btn"
            onClick={() => {
              const id = S09_DATA.challengeDestinations[destIndex].id;
              if (!completedDests.includes(id)) {
                setCompletedDests((prev) => [...prev, id]);
              }
              setOwlMood('celebrating');
              setOwlMessage('Star earned! Great opinion!');
            }}
          >
            I Shared My Opinion! ★
          </button>
          <div className="s09-nav-row">
            <button
              type="button"
              className="s09-back-btn"
              disabled={destIndex === 0}
              onClick={() => setDestIndex((i) => Math.max(0, i - 1))}
            >
              ← Previous World
            </button>
            <button
              type="button"
              className="s09-back-btn"
              disabled={destIndex === S09_DATA.challengeDestinations.length - 1}
              onClick={() =>
                setDestIndex((i) =>
                  Math.min(S09_DATA.challengeDestinations.length - 1, i + 1)
                )
              }
            >
              Next World →
            </button>
          </div>
        </div>
      </section>

      {/* Assessment & Overall Speaking Champion */}
      <section className="s09-card" aria-labelledby="s09-assess-heading">
        <h2 id="s09-assess-heading" className="s09-heading">
          Lesson S-09 Assessment
        </h2>
        <div className="s09-list">
          {S09_DATA.assessmentQuestions.map((q, idx) => {
            const chosen = assessAnswers[idx];
            return (
              <div key={q.id} className="s09-subcard">
                <p className="s09-question-text">{q.question}</p>
                <div className="s09-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={assessSubmitted}
                      className={`s09-option-btn ${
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
                {assessSubmitted && <p className="s09-feedback">{q.explanation}</p>}
              </div>
            );
          })}
        </div>

        {!assessSubmitted ? (
          <button
            type="button"
            className="s09-submit-btn"
            onClick={() => setAssessSubmitted(true)}
          >
            Check My Answers
          </button>
        ) : (
          <div className="s09-champion-box">
            <S09ChampionCelebration />
            <h3 className="s09-heading">
              Your Score: {assessScore} / {S09_DATA.assessmentQuestions.length}
            </h3>
            <p className="s09-champion-title">
              Congratulations! You are a Let&apos;s Speak English! Speaking Champion!
            </p>
            <p className="s09-subtext">
              You have completed all nine speaking missions (S-01 to S-09) with Maya and Ollie
              the Owl!
            </p>
            <div className="s09-chip-row">
              {['S-01', 'S-02', 'S-03', 'S-04', 'S-05', 'S-06', 'S-07', 'S-08', 'S-09'].map(
                (id) => (
                  <span key={id} className="s09-stars-badge">
                    {id} ★
                  </span>
                )
              )}
            </div>
            <button
              type="button"
              className="s09-back-btn"
              onClick={() => {
                setAssessAnswers({});
                setAssessSubmitted(false);
              }}
            >
              Try Again
            </button>
          </div>
        )}

        <div className="s09-subcard">
          <h3 className="s09-question-text">
            Unscored Speaking Task: Choose your favourite animal, food or activity. Tell us
            what you like and explain why.
          </h3>
          <div className="s09-checklist">
            {S09_DATA.speakingChecklist.map((item) => (
              <label key={item} className="s09-check-item">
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
