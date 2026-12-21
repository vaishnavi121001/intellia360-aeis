import { useEffect, useMemo, useState } from 'react';
import { CARD_THEMES } from '../data/moduleMeta';
import { PRACTICE_WORLDS } from '../data/practiceData';
import { hintAudioPath, questionAudioPath, STAGE_AUDIO, worldIntroAudioPath } from '../data/audioManifest';
import { Icon } from '../components/Icons';
import { buildShuffledOptionsMap, checkAnswer } from '../utils/quizLogic';
import { playNarration, playSound, stopNarration, subscribeAudioState } from '../utils/sound';

const LETTERS = ['A', 'B', 'C', 'D'];

function renderStemWithBlank(questionText, previewWord, status) {
  if (!questionText.includes('___')) return questionText;
  const parts = questionText.split('___');
  const cls = status === 'correct' ? 'exam-blank is-correct' : status === 'retry' ? 'exam-blank is-retry' : 'exam-blank';
  return (
    <>
      {parts[0]}
      <span className={cls}>{previewWord || '_____'}</span>
      {parts.slice(1).join('___')}
    </>
  );
}

export function PracticePage({ soundEnabled, solvedPracticeIds, onPracticeSolved, onOpenQuiz }) {
  const [activeWorldId, setActiveWorldId] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [audio, setAudio] = useState({ playing: false, url: null });

  useEffect(() => subscribeAudioState(setAudio), []);

  const world = useMemo(() => PRACTICE_WORLDS.find((w) => w.id === activeWorldId) || null, [activeWorldId]);
  const shuffledMap = useMemo(() => (world ? buildShuffledOptionsMap(world.questions) : {}), [world]);
  const item = world ? world.questions[questionIndex] : null;
  const options = useMemo(() => (item ? shuffledMap[item.id] || item.options : []), [item, shuffledMap]);

  useEffect(() => {
    setSelected(null);
    setFeedback(null);
    setShowHint(false);
    return () => stopNarration();
  }, [activeWorldId, questionIndex]);

  // Keyboard shortcuts inside active question: 1/2/3 or A/B/C to answer, Left/Right arrows to move
  useEffect(() => {
    if (!world || !item) return undefined;
    const onKey = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      const k = e.key.toLowerCase();
      if (['1', '2', '3'].includes(k) && options[Number(k) - 1]) {
        handlePick(options[Number(k) - 1]);
      } else if (['a', 'b', 'c'].includes(k)) {
        const idx = k.charCodeAt(0) - 97;
        if (options[idx]) handlePick(options[idx]);
      } else if (e.key === 'ArrowRight' && questionIndex < world.questions.length - 1) {
        moveQ(questionIndex + 1);
      } else if (e.key === 'ArrowLeft' && questionIndex > 0) {
        moveQ(questionIndex - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const openWorld = (w) => {
    stopNarration();
    playSound('tap', soundEnabled);
    setActiveWorldId(w.id);
    setQuestionIndex(0);
    if (soundEnabled) playNarration(worldIntroAudioPath(w.id), soundEnabled);
  };

  const moveQ = (idx) => {
    const nextItem = world.questions[idx];
    stopNarration();
    setQuestionIndex(idx);
    if (soundEnabled && nextItem) playNarration(questionAudioPath(nextItem.id), soundEnabled);
  };

  const toggleClip = (url) => {
    if (!soundEnabled || !url) return;
    if (audio.playing && audio.url === url) stopNarration();
    else playNarration(url, soundEnabled);
  };

  const handleToggleHint = () => {
    const next = !showHint;
    setShowHint(next);
    if (next && soundEnabled && item) playNarration(hintAudioPath(item.id), soundEnabled);
    else if (!next) stopNarration();
  };

  const handlePick = (opt) => {
    stopNarration();
    setSelected(opt);
    if (checkAnswer(item, opt)) {
      playSound('correct', soundEnabled);
      setFeedback({ state: 'correct', title: 'Correct Answer', message: item.explanation });
      onPracticeSolved(item.id);
    } else {
      playSound('retry', soundEnabled);
      setFeedback({ state: 'retry', title: 'Not Quite Right', message: 'Check the hint or try a different option.' });
    }
  };

  // === CLEAN PROFESSIONAL PRACTICE SETS INDEX ===
  if (!world) {
    const completedSets = PRACTICE_WORLDS.filter((w) =>
      w.questions.every((q) => solvedPracticeIds.includes(q.id))
    ).length;
    const totalItems = PRACTICE_WORLDS.reduce((sum, w) => sum + w.questions.length, 0);
    const totalPct = totalItems > 0 ? Math.round((solvedPracticeIds.length / totalItems) * 100) : 0;
    const guideUrl = STAGE_AUDIO.practice.file;

    return (
      <section aria-label="Exam Practise">
        <div className="page-toolbar">
          <div className="page-title-row">
            <h1>Exam Practise</h1>
            <span className="count-pill">{solvedPracticeIds.length} / {totalItems} Solved</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              className={`btn btn-sm ${audio.playing && audio.url === guideUrl ? 'btn-accent' : 'btn-outline'}`}
              disabled={!soundEnabled}
              onClick={() => toggleClip(guideUrl)}
            >
              <Icon name={audio.playing && audio.url === guideUrl ? 'stop' : 'sound-on'} size={15} />
              <span>{audio.playing && audio.url === guideUrl ? 'Stop Audio' : 'Instructions'}</span>
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={onOpenQuiz}>
              <Icon name="check" size={16} />
              <span>Start Exam</span>
            </button>
          </div>
        </div>

        <div className="summary-strip">
          <div className="summary-metric">
            <div className="summary-metric-val">{PRACTICE_WORLDS.length}</div>
            <div className="summary-metric-label">Practice Sets</div>
          </div>
          <div className="summary-metric">
            <div className="summary-metric-val">{solvedPracticeIds.length} / {totalItems}</div>
            <div className="summary-metric-label">Questions Solved</div>
          </div>
          <div className="summary-metric">
            <div className="summary-metric-val">{completedSets} / {PRACTICE_WORLDS.length}</div>
            <div className="summary-metric-label">Sets Completed</div>
          </div>
          <div className="summary-metric">
            <div className="summary-metric-val">{totalPct}%</div>
            <div className="summary-metric-label">Overall Mastery</div>
          </div>
        </div>

        <div className="practice-set-grid">
          {PRACTICE_WORLDS.map((w, idx) => {
            const theme = CARD_THEMES[idx % CARD_THEMES.length];
            const solved = w.questions.filter((q) => solvedPracticeIds.includes(q.id)).length;
            const totalW = w.questions.length;
            const complete = solved === totalW;
            return (
              <button
                key={w.id}
                type="button"
                className="practice-set-card"
                style={{ '--set-color': complete ? '#15803d' : theme.accent, '--set-grad': complete ? 'linear-gradient(160deg,#15803d,#22c55e)' : theme.badge }}
                onClick={() => openWorld(w)}
              >
                <div className="practice-set-rail">
                  <span className="practice-set-cap">Set</span>
                  <span className="practice-set-num">{String(w.number).padStart(2, '0')}</span>
                  {complete ? <span style={{ fontSize: 12 }}>✓ Done</span> : <span className="practice-set-cap">{totalW} Qs</span>}
                </div>

                <div className="practice-set-content">
                  <div className="practice-set-head">
                    <div className="practice-set-title">{w.title}</div>
                    <span className="exam-tag is-slate" style={{ fontSize: 11 }}>{w.phase}</span>
                  </div>
                  <p className="practice-set-desc">{w.subtitle}</p>
                  <div className="practice-set-foot">
                    <div className="practice-mini-track">
                      <div className="practice-mini-fill" style={{ width: `${(solved / totalW) * 100}%` }} />
                    </div>
                    <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 12.5, color: complete ? '#15803d' : theme.accent }}>
                      {solved}/{totalW} →
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  // === PROFESSIONAL CBT PRACTICE WORKSPACE ===
  const qUrl = questionAudioPath(item.id);
  const hUrl = hintAudioPath(item.id);
  const iUrl = worldIntroAudioPath(world.id);
  const worldSolved = world.questions.filter((q) => solvedPracticeIds.includes(q.id)).length;
  const levelLabel = item.level === 'warm-up' ? 'Warm-up' : item.level === 'core' ? 'Core' : 'Challenge';
  const levelCls = item.level === 'tricky' ? 'is-amber' : item.level === 'core' ? '' : 'is-teal';
  const progressPct = Math.round(((questionIndex + 1) / world.questions.length) * 100);

  return (
    <section aria-label={`Practice Set ${world.number}: ${world.title}`}>
      <div className="page-toolbar" style={{ marginBottom: 14 }}>
        <div className="page-title-row">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => {
              stopNarration();
              setActiveWorldId(null);
            }}
          >
            <Icon name="back" size={16} />
            <span>All Sets</span>
          </button>
          <span style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 19, color: 'var(--text)' }}>
            Set {String(world.number).padStart(2, '0')} · {world.title}
          </span>
        </div>

        <button
          type="button"
          className={`btn btn-sm ${audio.playing && audio.url === iUrl ? 'btn-accent' : 'btn-outline'}`}
          disabled={!soundEnabled}
          onClick={() => toggleClip(iUrl)}
        >
          <Icon name={audio.playing && audio.url === iUrl ? 'stop' : 'sound-on'} size={15} />
          <span>{audio.playing && audio.url === iUrl ? 'Stop Intro' : 'Set Intro Audio'}</span>
        </button>
      </div>

      <div className="exam-shell">
        {/* Left: Main Question Sheet */}
        <div className="exam-sheet">
          <div className="exam-sheet-head">
            <div className="exam-sheet-meta">
              <span className="exam-tag is-slate">Question {questionIndex + 1} of {world.questions.length}</span>
              <span className={`exam-tag ${levelCls}`}>{levelLabel}</span>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`btn btn-sm ${audio.playing && audio.url === qUrl ? 'btn-accent' : 'btn-outline'}`}
                disabled={!soundEnabled}
                onClick={() => toggleClip(qUrl)}
              >
                <Icon name={audio.playing && audio.url === qUrl ? 'stop' : 'sound-on'} size={15} />
                <span>{audio.playing && audio.url === qUrl ? 'Stop' : 'Read Aloud'}</span>
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={handleToggleHint}>
                <Icon name="hint" size={15} />
                <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
              </button>
            </div>
          </div>

          <div className="exam-progress-bar">
            <div className="exam-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <div className="exam-sheet-body">
            <div className="exam-q-index">
              <span>Choose the best option to complete the sentence</span>
              <span className="kbd-hint">Keys <span className="kbd-key">A</span><span className="kbd-key">B</span><span className="kbd-key">C</span> · <span className="kbd-key">←</span><span className="kbd-key">→</span></span>
            </div>

            <div className="exam-stem">
              {renderStemWithBlank(item.question, selected, feedback?.state)}
            </div>

            <div className="choice-list" role="radiogroup" aria-label={item.question}>
              {options.map((opt, idx) => {
                const picked = selected === opt;
                const ok = picked && feedback?.state === 'correct';
                const bad = picked && feedback?.state === 'retry';
                return (
                  <button
                    key={opt}
                    type="button"
                    role="radio"
                    aria-checked={picked}
                    className={`choice-row ${ok ? 'is-correct' : bad ? 'is-retry' : picked ? 'is-selected' : ''}`}
                    onClick={() => handlePick(opt)}
                  >
                    <span className="choice-key">{LETTERS[idx]}</span>
                    <span>{opt}</span>
                    {ok ? <span className="choice-status" style={{ color: '#15803d' }}><Icon name="check" size={16} /> Correct</span> : null}
                    {bad ? <span className="choice-status" style={{ color: '#b45309' }}><Icon name="retry" size={16} /> Retry</span> : null}
                  </button>
                );
              })}
            </div>

            {showHint ? (
              <div className="exam-callout is-hint" role="note">
                <Icon name="hint" size={20} />
                <div style={{ flex: 1 }}>
                  <div className="exam-callout-title">Hint</div>
                  <div>{item.hint}</div>
                </div>
                {soundEnabled ? (
                  <button
                    type="button"
                    className={`btn btn-sm ${audio.playing && audio.url === hUrl ? 'btn-accent' : 'btn-outline'}`}
                    onClick={() => toggleClip(hUrl)}
                  >
                    <Icon name={audio.playing && audio.url === hUrl ? 'stop' : 'sound-on'} size={14} />
                  </button>
                ) : null}
              </div>
            ) : null}

            {feedback ? (
              <div className={`exam-callout ${feedback.state === 'correct' ? 'is-correct' : 'is-retry'}`} aria-live="polite">
                <Icon name={feedback.state === 'correct' ? 'check' : 'retry'} size={20} />
                <div style={{ flex: 1 }}>
                  <div className="exam-callout-title">{feedback.title}</div>
                  <div>{feedback.message}</div>
                </div>
              </div>
            ) : null}
          </div>

          <div className="exam-sheet-foot">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={questionIndex === 0}
              onClick={() => moveQ(questionIndex - 1)}
            >
              <Icon name="back" size={16} />
              <span>Previous</span>
            </button>

            {questionIndex < world.questions.length - 1 ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => moveQ(questionIndex + 1)}>
                <span>Next Question</span>
                <Icon name="next" size={16} />
              </button>
            ) : world.number < PRACTICE_WORLDS.length ? (
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => openWorld(PRACTICE_WORLDS[world.number])}>
                <span>Next Set ({String(world.number + 1).padStart(2, '0')})</span>
                <Icon name="next" size={16} />
              </button>
            ) : (
              <button type="button" className="btn btn-primary btn-sm" onClick={onOpenQuiz}>
                <span>Go to Exam</span>
                <Icon name="next" size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Right: Clean Question Navigator Sidebar */}
        <aside className="exam-sidebar" aria-label="Set progress navigator">
          <div className="sidebar-title">
            <span>Question Navigator</span>
            <span className="exam-tag is-teal">{worldSolved}/{world.questions.length}</span>
          </div>

          <div className="palette-grid">
            {world.questions.map((q, idx) => {
              const isSolved = solvedPracticeIds.includes(q.id);
              const isCurrent = idx === questionIndex;
              return (
                <button
                  key={q.id}
                  type="button"
                  className={`palette-btn ${isCurrent ? 'is-current' : isSolved ? 'is-solved' : ''}`}
                  onClick={() => moveQ(idx)}
                  aria-label={`Question ${idx + 1}${isSolved ? ' solved' : ''}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="palette-legend">
            <div className="legend-item"><span className="legend-dot" style={{ background: '#5b21b6' }} /> Current</div>
            <div className="legend-item"><span className="legend-dot" style={{ background: '#15803d' }} /> Solved</div>
            <div className="legend-item"><span className="legend-dot" style={{ background: '#ffffff', border: '1.5px solid #cbd5e1' }} /> Remaining</div>
          </div>

          <div className="sidebar-stats">
            <div className="sidebar-stat-row"><span>Set Score</span><span>{worldSolved} / {world.questions.length}</span></div>
            <div className="sidebar-stat-row"><span>All Sets</span><span>{solvedPracticeIds.length} / {PRACTICE_WORLDS.reduce((s, w) => s + w.questions.length, 0)}</span></div>
          </div>

          <button type="button" className="btn btn-secondary" style={{ width: '100%' }} onClick={onOpenQuiz}>
            <span>Take Exam</span>
            <Icon name="next" size={16} />
          </button>
        </aside>
      </div>
    </section>
  );
}
