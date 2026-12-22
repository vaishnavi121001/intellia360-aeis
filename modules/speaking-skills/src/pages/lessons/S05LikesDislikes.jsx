import { useState } from 'react';
import OwlGuide from '../../components/visual/OwlGuide';
import SpeechBubble from '../../components/visual/SpeechBubble';
import SpeakingPracticePanel from '../../components/visual/SpeakingPracticePanel';
import {
  S05GardenBanner,
  S05ItemIllustration,
  S05CompletionBadge,
} from '../../components/visual/S05Illustrations';
import { S05_DATA } from '../../data/lessons/s05';
import './S05LikesDislikes.css';

export default function S05LikesDislikes({ soundEnabled, onBackToWelcome }) {
  const [owlMood, setOwlMood] = useState('waving');
  const [owlMessage, setOwlMessage] = useState(S05_DATA.owlIntro);

  // Activity 1: Like & Dislike Garden
  const [gardenChoices, setGardenChoices] = useState({});
  const [gardenSpokenSentence, setGardenSpokenSentence] = useState('');

  // Activity 2: Give Me a Reason
  const [reasonAnswers, setReasonAnswers] = useState({});

  // Activity 3: What Do You Prefer?
  const [preferChoices, setPreferChoices] = useState({});

  // Activity 4: Sentence Builder
  const [builderStarter, setBuilderStarter] = useState('I like');
  const [builderItem, setBuilderItem] = useState('mangoes');
  const [builderReason, setBuilderReason] = useState('they are sweet.');

  // Speaking Checklist
  const [checklist, setChecklist] = useState({});

  // Guided Practice
  const [gpAnswers, setGpAnswers] = useState({});
  const [gpShowHint, setGpShowHint] = useState({});

  // Challenge: Favourite Things Adventure
  const [missionIndex, setMissionIndex] = useState(0);
  const [completedMissions, setCompletedMissions] = useState([]);

  // Assessment
  const [assessAnswers, setAssessAnswers] = useState({});
  const [assessSubmitted, setAssessSubmitted] = useState(false);

  const builtSentence = `${builderStarter} ${builderItem} because ${builderReason}`;

  const handleGardenSort = (item, choice) => {
    setGardenChoices((prev) => ({ ...prev, [item.id]: choice }));
    const sentence = choice === 'like' ? item.likeSentence : item.dislikeSentence;
    setGardenSpokenSentence(sentence);
    setOwlMood('smiling');
    setOwlMessage(`Great! Now say aloud: "${sentence}"`);
  };

  const assessScore = S05_DATA.assessmentQuestions.reduce((acc, q, idx) => {
    return acc + (assessAnswers[idx] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <main className="s05-page">
      <div className="s05-topbar">
        <button type="button" className="s05-back-btn" onClick={onBackToWelcome}>
          ← Back to Welcome
        </button>
        <span className="s05-lesson-pill">
          {S05_DATA.id}: {S05_DATA.themeName}
        </span>
      </div>

      <OwlGuide message={owlMessage} mood={owlMood} />

      {/* Section 1: Concept Introduction */}
      <section className="s05-card" aria-labelledby="s05-intro-heading">
        <h1 id="s05-intro-heading" className="s05-heading">
          Like It or Don&apos;t Like It?
        </h1>
        <S05GardenBanner />
        <SpeechBubble
          speaker="Ollie the Owl"
          text="Everyone likes different things, and that is okay! Let's learn five helpful ways to talk about what we like and don't like."
          tail="bottom"
          accent="primary"
          soundEnabled={soundEnabled}
        />

        <div className="s05-patterns-grid">
          {S05_DATA.patterns.map((p) => (
            <article key={p.id} className="s05-pattern-card">
              <S05ItemIllustration id={p.id} size={48} />
              <span className="s05-pattern-label">{p.label}</span>
              <p className="s05-pattern-example">&ldquo;{p.example}&rdquo;</p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 2: Activity 1 – My Like and Dislike Garden */}
      <section className="s05-card" aria-labelledby="s05-act1-heading">
        <h2 id="s05-act1-heading" className="s05-heading">
          Activity 1: My Like and Dislike Garden
        </h2>
        <p className="s05-subtext">
          Sort each item into <strong>I Like It!</strong> or <strong>I Don&apos;t Like It!</strong>{' '}
          There are no right or wrong personal choices!
        </p>

        <div className="s05-garden-grid">
          {S05_DATA.gardenItems.map((item) => {
            const choice = gardenChoices[item.id];
            return (
              <div key={item.id} className="s05-garden-item">
                <S05ItemIllustration id={item.id} size={60} />
                <span className="s05-garden-item__name">{item.label}</span>
                <div className="s05-garden-item__btns">
                  <button
                    type="button"
                    className={`s05-sort-btn ${choice === 'like' ? 'is-like' : ''}`}
                    onClick={() => handleGardenSort(item, 'like')}
                  >
                    I Like It!
                  </button>
                  <button
                    type="button"
                    className={`s05-sort-btn ${choice === 'dislike' ? 'is-dislike' : ''}`}
                    onClick={() => handleGardenSort(item, 'dislike')}
                  >
                    I Don&apos;t Like It!
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {gardenSpokenSentence && (
          <SpeechBubble
            speaker="Now You Say It!"
            text={gardenSpokenSentence}
            tail="bottom"
            accent="teal"
            soundEnabled={soundEnabled}
          />
        )}
      </section>

      {/* Section 3: Activity 2 – Give Me a Reason */}
      <section className="s05-card" aria-labelledby="s05-act2-heading">
        <h2 id="s05-act2-heading" className="s05-heading">
          Activity 2: Give Me a Reason
        </h2>
        <div className="s05-list">
          {S05_DATA.reasonActivities.map((item) => {
            const chosen = reasonAnswers[item.id];
            return (
              <div key={item.id} className="s05-subcard">
                <p className="s05-question-text">{item.prompt}</p>
                <div className="s05-chip-row">
                  {item.options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      className={`s05-option-btn ${
                        chosen === idx
                          ? idx === item.bestIndex
                            ? 'is-correct'
                            : 'is-wrong'
                          : ''
                      }`}
                      onClick={() => setReasonAnswers((prev) => ({ ...prev, [item.id]: idx }))}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {chosen !== undefined && <p className="s05-feedback">{item.explanation}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: Activity 3 – What Do You Prefer? */}
      <section className="s05-card" aria-labelledby="s05-act3-heading">
        <h2 id="s05-act3-heading" className="s05-heading">
          Activity 3: What Do You Prefer?
        </h2>
        <p className="s05-subtext">
          Choose the one you prefer and say why aloud!
        </p>
        <div className="s05-prefer-grid">
          {S05_DATA.preferPairs.map((pair) => {
            const picked = preferChoices[pair.id];
            return (
              <div key={pair.id} className="s05-subcard">
                <p className="s05-question-text">
                  {pair.a} or {pair.b}?
                </p>
                <div className="s05-chip-row">
                  <button
                    type="button"
                    className={`s05-choice-chip ${picked === pair.a ? 'is-active' : ''}`}
                    onClick={() => setPreferChoices((prev) => ({ ...prev, [pair.id]: pair.a }))}
                  >
                    {pair.a}
                  </button>
                  <button
                    type="button"
                    className={`s05-choice-chip ${picked === pair.b ? 'is-active' : ''}`}
                    onClick={() => setPreferChoices((prev) => ({ ...prev, [pair.id]: pair.b }))}
                  >
                    {pair.b}
                  </button>
                </div>
                {picked && (
                  <p className="s05-feedback">
                    Try saying: &ldquo;I prefer {picked.toLowerCase()} because...&rdquo;
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 5: Activity 4 – Sentence Builder */}
      <section className="s05-card" aria-labelledby="s05-act4-heading">
        <h2 id="s05-act4-heading" className="s05-heading">
          Activity 4: Sentence Builder
        </h2>
        <div className="s05-subcard">
          <span className="s05-builder-label">1. Starter:</span>
          <div className="s05-chip-row">
            {S05_DATA.builderParts.starters.map((st) => (
              <button
                key={st}
                type="button"
                className={`s05-choice-chip ${builderStarter === st ? 'is-active' : ''}`}
                onClick={() => setBuilderStarter(st)}
              >
                {st}
              </button>
            ))}
          </div>

          <span className="s05-builder-label">2. Item:</span>
          <div className="s05-chip-row">
            {S05_DATA.builderParts.items.map((it) => (
              <button
                key={it}
                type="button"
                className={`s05-choice-chip ${builderItem === it ? 'is-active' : ''}`}
                onClick={() => setBuilderItem(it)}
              >
                {it}
              </button>
            ))}
          </div>

          <span className="s05-builder-label">3. Because:</span>
          <div className="s05-chip-row">
            {S05_DATA.builderParts.reasons.map((rs) => (
              <button
                key={rs}
                type="button"
                className={`s05-choice-chip ${builderReason === rs ? 'is-active' : ''}`}
                onClick={() => setBuilderReason(rs)}
              >
                {rs}
              </button>
            ))}
          </div>

          <SpeechBubble
            speaker="Your Sentence"
            text={builtSentence}
            tail="bottom"
            accent="primary"
            soundEnabled={soundEnabled}
          />
        </div>
      </section>

      {/* Section 6: Guided Speaking – Tell Me What You Like! */}
      <SpeakingPracticePanel
        instruction="Tell Ollie the Owl what you like, what you don't like, and why!"
        exampleAnswer="I like mangoes because they are sweet. I love playing football because it is fun. I don't like spiders because they look scary."
        sentenceStarters={[
          'I like...',
          'I love...',
          "I don't like...",
          'I prefer...',
          'I like... because...',
          "I don't like... because...",
        ]}
        customPromptPreview={builtSentence}
        illustration={<S05GardenBanner />}
        onComplete={() => {
          setOwlMood('celebrating');
          setOwlMessage('Hoot-hoot! Great job sharing your likes and dislikes!');
        }}
      />

      <section className="s05-card" aria-labelledby="s05-checklist-heading">
        <h2 id="s05-checklist-heading" className="s05-heading">
          My Speaking Self-Review Checklist
        </h2>
        <div className="s05-checklist">
          {S05_DATA.speakingChecklist.map((item) => (
            <label key={item} className="s05-check-item">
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

      {/* Section 7: Guided Practice (10 questions) */}
      <section className="s05-card" aria-labelledby="s05-gp-heading">
        <h2 id="s05-gp-heading" className="s05-heading">
          Guided Practice (10 Questions)
        </h2>
        <div className="s05-list">
          {S05_DATA.guidedPractice.map((q, idx) => {
            const chosen = gpAnswers[q.id];
            return (
              <div key={q.id} className="s05-subcard">
                <p className="s05-question-text">
                  {idx + 1}. {q.question}
                </p>
                <div className="s05-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      className={`s05-option-btn ${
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
                  className="s05-hint-btn"
                  onClick={() =>
                    setGpShowHint((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                >
                  {gpShowHint[q.id] ? 'Hide Hint' : 'Show Hint'}
                </button>
                {gpShowHint[q.id] && <p className="s05-hint-text">Hint: {q.hint}</p>}
                {chosen !== undefined && <p className="s05-feedback">{q.explanation}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 8: Challenge Game – The Favourite Things Adventure */}
      <section className="s05-card" aria-labelledby="s05-adv-heading">
        <div className="s05-header-row">
          <h2 id="s05-adv-heading" className="s05-heading">
            Challenge: The Favourite Things Adventure
          </h2>
          <span className="s05-stars-badge">
            Stars Earned: {completedMissions.length} / 5
          </span>
        </div>

        <div className="s05-subcard">
          <p className="s05-question-text">
            {S05_DATA.challengeMissions[missionIndex].prompt}
          </p>
          <button
            type="button"
            className="s05-submit-btn"
            onClick={() => {
              const id = S05_DATA.challengeMissions[missionIndex].id;
              if (!completedMissions.includes(id)) {
                setCompletedMissions((prev) => [...prev, id]);
              }
              setOwlMood('celebrating');
              setOwlMessage('Star earned! Great speaking!');
            }}
          >
            I Said It Aloud! ★
          </button>

          <div className="s05-nav-row">
            <button
              type="button"
              className="s05-back-btn"
              disabled={missionIndex === 0}
              onClick={() => setMissionIndex((m) => Math.max(0, m - 1))}
            >
              ← Previous Mission
            </button>
            <button
              type="button"
              className="s05-back-btn"
              disabled={missionIndex === S05_DATA.challengeMissions.length - 1}
              onClick={() =>
                setMissionIndex((m) =>
                  Math.min(S05_DATA.challengeMissions.length - 1, m + 1)
                )
              }
            >
              Next Mission →
            </button>
          </div>
        </div>
      </section>

      {/* Section 9: Assessment */}
      <section className="s05-card" aria-labelledby="s05-assess-heading">
        <h2 id="s05-assess-heading" className="s05-heading">
          Lesson S-05 Assessment
        </h2>
        <div className="s05-list">
          {S05_DATA.assessmentQuestions.map((q, idx) => {
            const chosen = assessAnswers[idx];
            return (
              <div key={q.id} className="s05-subcard">
                <p className="s05-question-text">{q.question}</p>
                <div className="s05-chip-row">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={assessSubmitted}
                      className={`s05-option-btn ${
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
                {assessSubmitted && <p className="s05-feedback">{q.explanation}</p>}
              </div>
            );
          })}
        </div>

        {!assessSubmitted ? (
          <button
            type="button"
            className="s05-submit-btn"
            onClick={() => setAssessSubmitted(true)}
          >
            Check My Answers
          </button>
        ) : (
          <div className="s05-results-box">
            <S05CompletionBadge />
            <h3 className="s05-heading">
              Your Score: {assessScore} / {S05_DATA.assessmentQuestions.length}
            </h3>
            <p className="s05-subtext">
              {assessScore >= 8
                ? 'Amazing work! You earned the Favourite Things Star Badge!'
                : 'Good effort! Read the explanations above and try again.'}
            </p>
            <button
              type="button"
              className="s05-back-btn"
              onClick={() => {
                setAssessAnswers({});
                setAssessSubmitted(false);
              }}
            >
              Try Again
            </button>
          </div>
        )}

        <div className="s05-subcard">
          <h3 className="s05-question-text">
            Performance Task – My Favourite Things (Unscored): Tell us about two things you like
            and one thing you don&apos;t like. Explain why.
          </h3>
          <p className="s05-subtext">
            Reminders: I like... | I love... | I don&apos;t like... | because...
          </p>
        </div>
      </section>
    </main>
  );
}
