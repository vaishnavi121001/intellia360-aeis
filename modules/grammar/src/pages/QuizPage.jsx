import { useEffect, useState } from 'react';
import { ASSESSMENT_ITEMS } from '../data/assessmentData';
import { CORE_TOPICS } from '../data/moduleMeta';
import { Icon } from '../components/Icons';
import { SceneImage } from '../components/SceneImage';
import { playSound, stopNarration } from '../utils/sound';

const LETTERS = ['A', 'B', 'C', 'D'];

function formatElapsed(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function renderStemWithBlank(text, picked) {
  if (!text.includes('___')) return text;
  const parts = text.split('___');
  return (
    <>
      {parts[0]}
      <span className="exam-blank">{picked || '_____'}</span>
      {parts.slice(1).join('___')}
    </>
  );
}

export function QuizPage({ soundEnabled, quizIndex, onIndexChange, answers, onSelect, shuffledOptionsMap, onSubmit }) {
  const answeredCount = Object.keys(answers).length;
  const [started, setStarted] = useState(answeredCount > 0);
  const [flagged, setFlagged] = useState([]);
  const [elapsed, setElapsed] = useState(0);

  const item = ASSESSMENT_ITEMS[quizIndex];
  const topic = CORE_TOPICS.find((t) => t.id === item.topicId);
  const selected = answers[item.id] ?? null;
  const options = shuffledOptionsMap[item.id] || item.options;
  const allAnswered = answeredCount === ASSESSMENT_ITEMS.length;
  const isFlagged = flagged.includes(item.id);
  const progressPct = Math.round(((quizIndex + 1) / ASSESSMENT_ITEMS.length) * 100);

  // Calm count-up stopwatch — starts ONLY after user clicks Start Your Exam
  useEffect(() => {
    if (!started) return undefined;
    const t = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [started]);

  // Keyboard shortcuts active only once the exam has started
  useEffect(() => {
    if (!started) return undefined;
    const onKey = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      const k = e.key.toLowerCase();
      if (['1', '2', '3'].includes(k) && options[Number(k) - 1]) {
        choose(options[Number(k) - 1]);
      } else if (['a', 'b', 'c'].includes(k)) {
        const idx = k.charCodeAt(0) - 97;
        if (options[idx]) choose(options[idx]);
      } else if (e.key === 'ArrowRight' && quizIndex < ASSESSMENT_ITEMS.length - 1) {
        onIndexChange(quizIndex + 1);
      } else if (e.key === 'ArrowLeft' && quizIndex > 0) {
        onIndexChange(quizIndex - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const handleStart = () => {
    stopNarration();
    playSound('tap', soundEnabled);
    setElapsed(0);
    setStarted(true);
  };

  // === CLEAN MINIMAL "START YOUR EXAM" GATE ===
  if (!started) {
    return (
      <section aria-label="Exam Start">
        <div className="page-toolbar" style={{ marginBottom: 14 }}>
          <div className="page-title-row">
            <h1 style={{ fontSize: 24 }}>AEIS English Grammar Exam</h1>
            <span className="count-pill">{ASSESSMENT_ITEMS.length} Questions · {CORE_TOPICS.length} Lessons</span>
          </div>
          <span className="exam-tag is-slate">
            <Icon name="clock" size={14} />
            <span>Ready</span>
          </span>
        </div>

        <div className="exam-sheet exam-start-body">
          <div className="rainbow-frame" style={{ maxWidth: 460, margin: '0 auto 22px' }}>
            <SceneImage
              src="./assets/hero-grammar.jpg"
              alt="Students preparing for the English grammar exam"
            />
          </div>

          <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 12 }}>Start Your Exam</h2>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 8,
              marginBottom: 14,
            }}
          >
            <span className="exam-tag is-slate">{ASSESSMENT_ITEMS.length} Questions</span>
            <span className="exam-tag">{CORE_TOPICS.length} Lessons</span>
            <span className="exam-tag is-teal">No Hints</span>
          </div>

          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: 15.5,
              lineHeight: 1.55,
              maxWidth: 480,
              margin: '0 auto 24px',
            }}
          >
            Work through each question at your own pace. A full score report and detailed explanations will appear immediately after submission.
          </p>

          <button type="button" className="cta-purple" onClick={handleStart}>
            <span>Start Your Exam →</span>
          </button>
        </div>
      </section>
    );
  }

  const choose = (opt) => {
    stopNarration();
    playSound('tap', soundEnabled);
    onSelect(item.id, opt);
  };

  const toggleFlag = () => {
    playSound('tap', soundEnabled);
    setFlagged((prev) => (prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]));
  };

  return (
    <section aria-label="Exam Workspace">
      <div className="page-toolbar" style={{ marginBottom: 14 }}>
        <div className="page-title-row">
          <h1 style={{ fontSize: 24 }}>AEIS English Grammar Exam</h1>
          <span className="count-pill">No Hints · Scored / {ASSESSMENT_ITEMS.length}</span>
        </div>
        <span className="exam-tag is-slate">
          <Icon name="clock" size={14} />
          <span>Elapsed {formatElapsed(elapsed)}</span>
        </span>
      </div>

      <div className="exam-shell">
        {/* Left: Official CBT Question Sheet */}
        <div className="exam-sheet">
          <div className="exam-sheet-head">
            <div className="exam-sheet-meta">
              <span className="exam-tag is-slate">Question {quizIndex + 1} of {ASSESSMENT_ITEMS.length}</span>
              <span className="exam-tag">{topic?.title}</span>
            </div>

            <button
              type="button"
              className={`btn btn-sm ${isFlagged ? 'btn-accent' : 'btn-outline'}`}
              onClick={toggleFlag}
              aria-pressed={isFlagged}
            >
              <span>{isFlagged ? '⚑ Flagged for Review' : '⚐ Mark for Review'}</span>
            </button>
          </div>

          <div className="exam-progress-bar">
            <div className="exam-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <div className="exam-sheet-body">
            <div className="exam-q-index">
              <span>Select one answer</span>
              <span className="kbd-hint">Keys <span className="kbd-key">A</span><span className="kbd-key">B</span><span className="kbd-key">C</span> · <span className="kbd-key">←</span><span className="kbd-key">→</span></span>
            </div>

            <div className="exam-stem">
              {renderStemWithBlank(item.question, selected)}
            </div>

            <div className="choice-list" role="radiogroup" aria-label={item.question}>
              {options.map((opt, idx) => {
                const picked = selected === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    role="radio"
                    aria-checked={picked}
                    className={`choice-row ${picked ? 'is-selected' : ''}`}
                    onClick={() => choose(opt)}
                  >
                    <span className="choice-key">{LETTERS[idx]}</span>
                    <span>{opt}</span>
                    {picked ? <span className="choice-status" style={{ color: '#6d28d9' }}><Icon name="check" size={16} /> Selected</span> : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="exam-sheet-foot">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={quizIndex === 0}
              onClick={() => onIndexChange(quizIndex - 1)}
            >
              <Icon name="back" size={16} />
              <span>Previous</span>
            </button>

            <div style={{ display: 'flex', gap: 10 }}>
              {quizIndex < ASSESSMENT_ITEMS.length - 1 ? (
                <button type="button" className="btn btn-primary btn-sm" onClick={() => onIndexChange(quizIndex + 1)}>
                  <span>Next Question</span>
                  <Icon name="next" size={16} />
                </button>
              ) : (
                <button type="button" className="btn btn-secondary btn-sm" disabled={!allAnswered} onClick={onSubmit}>
                  <Icon name="check" size={16} />
                  <span>Submit Exam</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: CBT Question Navigator Palette */}
        <aside className="exam-sidebar" aria-label="Exam question navigator">
          <div className="sidebar-title">
            <span>Question Palette</span>
            <span className="exam-tag is-teal">{answeredCount}/{ASSESSMENT_ITEMS.length}</span>
          </div>

          <div className="palette-grid">
            {ASSESSMENT_ITEMS.map((q, idx) => {
              const isAns = Boolean(answers[q.id]);
              const isCur = idx === quizIndex;
              const isFlg = flagged.includes(q.id);
              return (
                <button
                  key={q.id}
                  type="button"
                  className={`palette-btn ${isCur ? 'is-current' : isAns ? 'is-answered' : ''}`}
                  onClick={() => onIndexChange(idx)}
                  aria-label={`Question ${idx + 1}${isAns ? ', answered' : ''}${isFlg ? ', flagged' : ''}`}
                >
                  {idx + 1}
                  {isFlg ? <span className="palette-flag-dot" aria-hidden="true" /> : null}
                </button>
              );
            })}
          </div>

          <div className="palette-legend">
            <div className="legend-item"><span className="legend-dot" style={{ background: '#5b21b6' }} /> Current</div>
            <div className="legend-item"><span className="legend-dot" style={{ background: '#0f766e' }} /> Answered</div>
            <div className="legend-item"><span className="legend-dot" style={{ background: '#f59e0b', borderRadius: '50%' }} /> Flagged</div>
            <div className="legend-item"><span className="legend-dot" style={{ background: '#ffffff', border: '1.5px solid #cbd5e1' }} /> Blank</div>
          </div>

          <div className="sidebar-stats">
            <div className="sidebar-stat-row"><span>Answered</span><span>{answeredCount}</span></div>
            <div className="sidebar-stat-row"><span>Remaining</span><span>{ASSESSMENT_ITEMS.length - answeredCount}</span></div>
            <div className="sidebar-stat-row"><span>Flagged</span><span>{flagged.length}</span></div>
          </div>

          <button type="button" className="btn btn-primary" style={{ width: '100%' }} disabled={!allAnswered} onClick={onSubmit}>
            <Icon name="check" size={16} />
            <span>Submit Exam</span>
          </button>

          {!allAnswered ? (
            <p style={{ fontSize: 12, color: '#64748b', textAlign: 'center', margin: '8px 0 0' }}>
              Answer all {ASSESSMENT_ITEMS.length} questions to submit.
            </p>
          ) : null}
        </aside>
      </div>
    </section>
  );
}
