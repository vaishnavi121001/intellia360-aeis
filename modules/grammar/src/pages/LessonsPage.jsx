import { useEffect, useMemo, useState } from 'react';
import { LESSONS } from '../data/lessonsData';
import { CARD_THEMES, CORE_TOPICS } from '../data/moduleMeta';
import { PRACTICE_WORLDS } from '../data/practiceData';
import { lessonAudioPath } from '../data/audioManifest';
import { GrammarLab } from '../labs/GrammarLabs';
import { SubtopicVisual } from '../components/SubtopicVisuals';
import { SceneImage } from '../components/SceneImage';
import { FeedbackPanel } from '../components/FeedbackPanel';
import { MasteryBadge } from '../components/MasteryBadge';
import { Icon } from '../components/Icons';
import { checkAnswer, shuffleArray } from '../utils/quizLogic';
import { playNarration, playSound, stopNarration, subscribeAudioState } from '../utils/sound';

// Natural, topic-sized page plans instead of forcing every lesson into 6 rigid pages
const SHORT_LESSONS = new Set(['articles', 'conjunction', 'subject-predicate', 'punctuation']);
const RICH_LESSONS = new Set(['noun']);

function buildLessonPages(lesson) {
  if (!lesson) return [];
  if (SHORT_LESSONS.has(lesson.id)) return ['intro-rules', 'lab-examples-mistakes', 'check-summary'];
  if (RICH_LESSONS.has(lesson.id)) return ['intro-only', 'sec1-lab', 'sec2', 'examples-mistakes', 'check-summary'];
  return ['intro-sec1', 'sec2-lab', 'examples-mistakes', 'check-summary'];
}

export function LessonsPage({
  soundEnabled,
  selectedLessonIdx,
  onSelectLessonIdx,
  completedLessons,
  solvedPracticeIds,
  onLessonComplete,
  onOpenPractice,
  onOpenQuiz,
}) {
  const [lessonPage, setLessonPage] = useState(0);
  const [checkPicks, setCheckPicks] = useState({});
  const [checkHints, setCheckHints] = useState({});
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [audio, setAudio] = useState({ playing: false, url: null });

  useEffect(() => subscribeAudioState(setAudio), []);

  const lesson = selectedLessonIdx !== null ? LESSONS[selectedLessonIdx] : null;
  const pageFlow = useMemo(() => buildLessonPages(lesson), [lesson?.id]);
  const totalPages = pageFlow.length;
  const currentView = pageFlow[lessonPage] || pageFlow[0];

  const shuffledChecks = useMemo(() => {
    if (!lesson) return {};
    const m = {};
    for (const q of lesson.quickChecks) {
      m[q.id] = shuffleArray(q.options);
    }
    return m;
  }, [lesson?.id]);

  useEffect(() => {
    stopNarration();
    setLessonPage(0);
    setCheckPicks({});
    setCheckHints({});
    setShowCompleteModal(false);
  }, [selectedLessonIdx]);

  // === 12 LESSONS CARD GRID VIEW (exact outer Intellia360 UI preserved!) ===
  if (!lesson) {
    return (
      <section aria-label="Grammar Lessons">
        <div className="page-toolbar">
          <div className="page-title-row">
            <h1>Grammar Lessons</h1>
            <span className="count-pill">{completedLessons.length} / {LESSONS.length} Completed</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={onOpenPractice}>
              <Icon name="compass" size={16} />
              <span>Practice Sets</span>
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={onOpenQuiz}>
              <Icon name="check" size={16} />
              <span>Exam</span>
            </button>
          </div>
        </div>

        <div className="lessons-grid">
          {LESSONS.map((l, idx) => {
            const topicMeta = CORE_TOPICS[idx];
            const theme = CARD_THEMES[idx % CARD_THEMES.length];
            const world = PRACTICE_WORLDS.find((w) => w.topicId === l.id);
            const solvedInWorld = world ? world.questions.filter((q) => solvedPracticeIds.includes(q.id)).length : 0;
            const totalInWorld = world ? world.questions.length : 5;
            const done = completedLessons.includes(l.id);
            const pct = Math.round(((done ? 1 : 0) * 0.4 + (solvedInWorld / totalInWorld) * 0.6) * 100);

            return (
              <button
                key={l.id}
                type="button"
                className="explorer-card"
                style={{ '--card-accent': theme.accent }}
                onClick={() => onSelectLessonIdx(idx)}
              >
                <div className="explorer-media">
                  <SceneImage src={topicMeta?.image || l.image} alt={`${l.title} lesson scene`} />
                  <span className="card-lesson-badge">{done ? '✓ ' : ''}Lesson {l.number}</span>
                  <span className="card-skill-pill">{topicMeta?.skillPill}</span>
                </div>

                <div className="explorer-body">
                  <div className="explorer-title">
                    <Icon name={topicMeta?.icon || 'book'} size={18} />
                    <span>{l.title}</span>
                  </div>
                  <p className="explorer-sub">{l.subtitle}</p>
                  <div className="explorer-foot">
                    <span style={{ color: 'var(--text-muted)' }}>Practise: {solvedInWorld}/{totalInWorld}</span>
                    <span className="explorer-open">Open Lesson →</span>
                  </div>
                </div>

                <div className="explorer-progress">
                  <div className="explorer-progress-fill" style={{ width: `${pct}%` }} />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  const audioUrl = lessonAudioPath(lesson.id);
  const isPlayingThis = audio.playing && audio.url === audioUrl;
  const nextLesson = selectedLessonIdx < LESSONS.length - 1 ? LESSONS[selectedLessonIdx + 1] : null;
  const sec1 = lesson.sections[0];
  const sec2 = lesson.sections[1];

  const toggleLessonAudio = () => {
    if (!soundEnabled) return;
    if (isPlayingThis) stopNarration();
    else playNarration(audioUrl, soundEnabled);
  };

  const handleCheckPick = (q, opt) => {
    stopNarration();
    const ok = checkAnswer(q, opt);
    setCheckPicks((prev) => ({ ...prev, [q.id]: { opt, ok } }));
    playSound(ok ? 'correct' : 'retry', soundEnabled);
  };

  const handleFinishLessonClick = () => {
    stopNarration();
    onLessonComplete(lesson.id);
    playSound('celebrate', soundEnabled);
    setShowCompleteModal(true);
  };

  const goPage = (p) => {
    stopNarration();
    setLessonPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* Reusable compact building blocks for natural, visual-first pages */
  const renderIntroHero = (showIntroParagraph = true) => (
    <div className="lesson-hero-row">
      <div className="lesson-hero-media">
        <SceneImage src={lesson.image} alt={`${lesson.title} illustration`} />
      </div>
      <div>
        {showIntroParagraph ? (
          <p style={{ fontSize: 16, margin: '0 0 10px', color: 'var(--text-body)' }}>{lesson.intro}</p>
        ) : null}
        <div className="loop-step is-rule" style={{ margin: 0, padding: '12px 15px' }}>
          <div className="loop-header" style={{ marginBottom: 4 }}>
            <span className="step-chip"><Icon name="book" size={14} /> Short Definition</span>
          </div>
          <p style={{ fontSize: 16.5, fontWeight: 800, color: 'var(--text)', margin: 0 }}>{lesson.definition}</p>
        </div>
        <div className="lesson-goals-card">
          <span className="step-chip"><Icon name="check" size={14} /> What You Will Learn</span>
          <ul className="lesson-goals-list">
            {lesson.objectives.map((obj) => (
              <li key={obj}>{obj}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  const renderSection = (sec, compact = false, showHeading = true) => {
    if (!sec) return null;
    return (
      <div style={{ marginTop: compact ? 8 : 0 }}>
        {showHeading ? (
          <h2 className="section-heading" style={{ fontSize: compact ? 19 : 21, marginBottom: 10 }}>
            {sec.code} · {sec.title}
          </h2>
        ) : null}
        <div className="visual-lesson-box" style={{ padding: compact ? 14 : 18, marginBottom: 12 }}>
          <SubtopicVisual id={sec.visualId} />
        </div>
        <div className="mobile-swipe-hint" aria-hidden="true">← Swipe diagram to view all →</div>
        <div className="subtopics-stack" style={{ marginBottom: 12 }}>
          {sec.points.map((pt) => (
            <div key={pt.name} className="subtopic-card" style={{ padding: compact ? '10px 12px' : '12px 14px' }}>
              <span className="subtopic-code">✓</span>
              <div>
                <div className="subtopic-title">{pt.name}</div>
                <p className="subtopic-rule" style={{ margin: 0 }}>{pt.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderMistakes = (showLabel = true) => (
    <div className="lesson-compact-mistakes">
      {showLabel ? <span className="small-label">Common Mistakes to Avoid</span> : null}
      {lesson.mistakes.map((m, idx) => (
        <div key={idx} className="loop-step" style={{ margin: 0, padding: '12px 14px', background: '#faf9fd' }}>
          <div className="wr-grid" style={{ marginBottom: 6 }}>
            <div className="wr-card is-wrong" style={{ padding: '10px 12px' }}>
              <div className="wr-label">✗ Avoid</div>
              <div className="wr-text" style={{ fontSize: 16 }}>{m.wrong}</div>
            </div>
            <div className="wr-card is-right" style={{ padding: '10px 12px' }}>
              <div className="wr-label">✓ Better</div>
              <div className="wr-text" style={{ fontSize: 16 }}>{m.right}</div>
            </div>
          </div>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--text-muted)', fontWeight: 700 }}>Why: {m.why}</p>
        </div>
      ))}
    </div>
  );

  const renderLab = (title = 'Try It · Interactive Mini-Lab') => (
    <div className="loop-step is-lab" style={{ marginTop: 12 }}>
      <div className="loop-header" style={{ marginBottom: 8 }}>
        <span className="step-chip"><Icon name="spark" size={14} /> {title}</span>
      </div>
      <GrammarLab type={lesson.labType} />
    </div>
  );

  return (
    <section className="panel-card" aria-label={`Lesson ${lesson.number}: ${lesson.title}`}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 14 }}>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => onSelectLessonIdx(null)}>
          <Icon name="back" size={16} />
          <span>All Lesson Cards</span>
        </button>

        <button type="button" className={`btn btn-sm ${isPlayingThis ? 'btn-accent' : 'btn-outline'}`} disabled={!soundEnabled} onClick={toggleLessonAudio}>
          <Icon name={isPlayingThis ? 'stop' : soundEnabled ? 'sound-on' : 'sound-off'} size={16} />
          <span>{isPlayingThis ? 'Stop Lesson Audio' : 'Listen to Lesson'}</span>
        </button>
      </div>

      <span className="eyebrow is-purple">Lesson {lesson.number} · {lesson.title}</span>

      {/* SHORT 3-PAGE FLOW: Page 1 = Intro + Both Visual Rules */}
      {currentView === 'intro-rules' ? (
        <div style={{ marginTop: 6 }}>
          <h1 className="screen-title" style={{ marginBottom: 4 }}>{lesson.title}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 14.5, fontWeight: 700, marginBottom: 14 }}>{lesson.subtitle}</p>
          {renderIntroHero(true)}
          <div className="visual-pair-grid">
            {renderSection(sec1, true)}
            {renderSection(sec2, true)}
          </div>
        </div>
      ) : null}

      {/* SHORT 3-PAGE FLOW: Page 2 = Lab + Common Mistakes */}
      {currentView === 'lab-examples-mistakes' ? (
        <div style={{ marginTop: 6 }}>
          <h1 className="screen-title" style={{ marginBottom: 6 }}>Practice & Common Mistakes</h1>
          {renderLab('Try It Live')}
          <div style={{ marginTop: 14 }}>{renderMistakes()}</div>
        </div>
      ) : null}

      {/* RICH 5-PAGE FLOW (Noun): Page 1 = Intro & Goals */}
      {currentView === 'intro-only' ? (
        <div style={{ marginTop: 6 }}>
          <h1 className="screen-title" style={{ marginBottom: 4 }}>{lesson.title}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 14.5, fontWeight: 700, marginBottom: 14 }}>{lesson.subtitle}</p>
          {renderIntroHero(true)}
        </div>
      ) : null}

      {/* RICH 5-PAGE FLOW (Noun): Page 2 = Section 1 + Lab */}
      {currentView === 'sec1-lab' ? (
        <div style={{ marginTop: 6 }}>
          <h1 className="screen-title" style={{ marginBottom: 10 }}>{sec1?.title}</h1>
          {renderSection(sec1, true, false)}
          {renderLab('Tap & Classify')}
        </div>
      ) : null}

      {/* RICH 5-PAGE FLOW (Noun): Page 3 = Section 2 */}
      {currentView === 'sec2' ? (
        <div style={{ marginTop: 6 }}>
          <h1 className="screen-title" style={{ marginBottom: 10 }}>{sec2?.title}</h1>
          {renderSection(sec2, false, false)}
        </div>
      ) : null}

      {/* STANDARD 4-PAGE FLOW: Page 1 = Intro + First Core Visual Rule */}
      {currentView === 'intro-sec1' ? (
        <div style={{ marginTop: 6 }}>
          <h1 className="screen-title" style={{ marginBottom: 4 }}>{lesson.title}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 14.5, fontWeight: 700, marginBottom: 14 }}>{lesson.subtitle}</p>
          {renderIntroHero(true)}
          {renderSection(sec1, true)}
        </div>
      ) : null}

      {/* STANDARD 4-PAGE FLOW: Page 2 = Second Visual Rule + Interactive Lab */}
      {currentView === 'sec2-lab' ? (
        <div style={{ marginTop: 6 }}>
          <h1 className="screen-title" style={{ marginBottom: 10 }}>{sec2?.title} & Try It</h1>
          {renderSection(sec2, true, false)}
          {renderLab('Try It · Interactive Mini-Lab')}
        </div>
      ) : null}

      {/* SHARED: Common Mistakes Page */}
      {currentView === 'examples-mistakes' ? (
        <div style={{ marginTop: 6 }}>
          <h1 className="screen-title" style={{ marginBottom: 10 }}>Common Mistakes</h1>
          {renderMistakes(false)}
        </div>
      ) : null}

      {/* SHARED FINAL PAGE: Quick Check + Lesson Summary */}
      {currentView === 'check-summary' ? (
        <div style={{ marginTop: 6 }}>
          <h1 className="screen-title" style={{ marginBottom: 12 }}>Quick Check & Summary</h1>

          {lesson.quickChecks.map((q, qIdx) => {
            const pick = checkPicks[q.id];
            const opts = shuffledChecks[q.id] || q.options;
            const hintOpen = Boolean(checkHints[q.id]);
            return (
              <div key={q.id} className="loop-step is-trap">
                <div className="loop-header">
                  <span className="step-chip"><Icon name="check" size={14} /> Check {qIdx + 1} of {lesson.quickChecks.length}</span>
                </div>
                <p style={{ fontWeight: 700, fontSize: 17.5, marginBottom: 10 }}>{q.question}</p>
                <div className="options-grid cols-3">
                  {opts.map((opt) => {
                    const isThis = pick?.opt === opt;
                    const cls = isThis ? (pick.ok ? 'is-correct' : 'is-retry') : '';
                    return (
                      <button key={opt} type="button" className={`option-btn ${cls}`} onClick={() => handleCheckPick(q, opt)}>
                        {isThis ? <Icon name={pick.ok ? 'check' : 'retry'} size={16} /> : null}
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
                  {!pick?.ok ? (
                    <div>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => setCheckHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                      >
                        <Icon name="hint" size={15} />
                        <span>{hintOpen ? 'Hide Hint' : 'Show Hint'}</span>
                      </button>
                    </div>
                  ) : null}
                  {hintOpen && !pick?.ok ? <FeedbackPanel state="hint" title="Hint" message={q.hint} /> : null}
                  {pick ? (
                    <FeedbackPanel
                      state={pick.ok ? 'correct' : 'retry'}
                      title={pick.ok ? 'Well done!' : 'Try again'}
                      message={pick.ok ? q.explanation : 'Look at the hint and choose another answer.'}
                    />
                  ) : null}
                </div>
              </div>
            );
          })}

          <div className="loop-step is-rule">
            <div className="loop-header">
              <span className="step-chip"><Icon name="spark" size={14} /> Lesson Summary</span>
            </div>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6, fontWeight: 700 }}>
              {lesson.summary.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      {/* CLEAN SINGLE PAGER BAR */}
      <div className="lesson-pager">
        <button type="button" className="btn btn-outline" disabled={lessonPage === 0} onClick={() => goPage(lessonPage - 1)}>
          <Icon name="back" size={16} />
          <span>Previous</span>
        </button>

        <span className="small-label">Page {lessonPage + 1} of {totalPages}</span>

        {lessonPage < totalPages - 1 ? (
          <button type="button" className="btn btn-primary" onClick={() => goPage(lessonPage + 1)}>
            <span>Next</span>
            <Icon name="next" size={16} />
          </button>
        ) : (
          <button type="button" className="btn btn-secondary" onClick={handleFinishLessonClick}>
            <Icon name="check" size={16} />
            <span>{nextLesson ? 'Complete Lesson' : 'Finish All Lessons'}</span>
          </button>
        )}
      </div>

      {/* CONGRATULATIONS POPUP BEFORE STARTING NEXT LESSON */}
      {showCompleteModal ? (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="lesson-done-title">
          <div className="modal-card" style={{ textAlign: 'center', maxWidth: 460 }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
              <MasteryBadge size={92} />
            </div>
            <span className="eyebrow is-purple" style={{ marginBottom: 8 }}>Lesson {lesson.number} Complete</span>
            <h2 id="lesson-done-title" style={{ fontSize: 25, fontWeight: 800, marginBottom: 8 }}>
              Congratulations!
            </h2>
            <p style={{ color: 'var(--text-body)', fontSize: 16, marginBottom: 10 }}>
              You completed <strong>Lesson {lesson.number}: {lesson.title}</strong>!
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: 15, marginBottom: 20 }}>
              {nextLesson
                ? `Would you like to start the next lesson: Lesson ${nextLesson.number} — ${nextLesson.title}?`
                : 'You finished all 12 lessons! Would you like to continue to Exam Practise?'}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setShowCompleteModal(false);
                  onSelectLessonIdx(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                All Lessons
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setShowCompleteModal(false);
                  if (nextLesson) onSelectLessonIdx(selectedLessonIdx + 1);
                  else onOpenPractice();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <span>{nextLesson ? `Start Lesson ${nextLesson.number} →` : 'Go to Exam Practise →'}</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
