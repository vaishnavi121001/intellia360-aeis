import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, Play, Sparkles, Star } from 'lucide-react';
import { SUBTOPICS } from '../data/subtopics.js';
import { PRACTICE_QUESTIONS } from '../data/practiceBank.js';
import { PASSAGES } from '../data/passages.js';
import { LESSON_IMAGE_MAP } from '../components/StoryIllustration.jsx';
import PassageReader from '../components/PassageReader.jsx';
import FeedbackBanner from '../components/FeedbackBanner.jsx';
import ReadAloudButton from '../components/ReadAloudButton.jsx';
import ReadingMascot from '../components/ReadingMascot.jsx';
import { shuffleItems } from '../utils/shuffle.js';
import { checkOptionAnswer } from '../utils/answerCheck.js';
import { speakRightWrong, stopAudio } from '../utils/audio.js';

export default function StageF_Practice({
  initialSubtopicId = null,
  practiceSolved = {},
  muted,
  onMarkSolved,
  onNextStage,
}) {
  const [viewMode, setViewMode] = useState(initialSubtopicId ? 'pack' : 'cards'); // 'cards' | 'pack'
  const [selectedSubtopicId, setSelectedSubtopicId] = useState(initialSubtopicId || SUBTOPICS[0].id);
  const [qIdx, setQIdx] = useState(0);
  const [pickedId, setPickedId] = useState('');
  const [status, setStatus] = useState(null);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if (initialSubtopicId) {
      setSelectedSubtopicId(initialSubtopicId);
      setQIdx(0);
      setPickedId('');
      setStatus(null);
      setShowHint(false);
      setViewMode('pack');
    }
  }, [initialSubtopicId]);

  const activeSubtopic = SUBTOPICS.find((s) => s.id === selectedSubtopicId) || SUBTOPICS[0];
  const items = useMemo(
    () => PRACTICE_QUESTIONS.filter((q) => q.subtopicId === activeSubtopic.id),
    [activeSubtopic.id]
  );

  const question = items[qIdx] || items[0];
  const passage = PASSAGES[question?.passageId];
  const shuffledOpts = useMemo(() => shuffleItems(question?.options || []), [question?.id]);

  const totalSolvedAll = Object.values(practiceSolved).reduce(
    (sum, map) => sum + Object.keys(map || {}).length,
    0
  );

  const openSkillPack = (subId) => {
    stopAudio();
    setSelectedSubtopicId(subId);
    setQIdx(0);
    setPickedId('');
    setStatus(null);
    setShowHint(false);
    setViewMode('pack');
  };

  const handleSelectOption = (optId) => {
    if (status === 'correct') return;
    setPickedId(optId);
    if (checkOptionAnswer(optId, question.correctOptionId)) {
      setStatus('correct');
      setShowHint(false);
      onMarkSolved && onMarkSolved(activeSubtopic.id, question.id);
      speakRightWrong(true, muted);
    } else {
      setStatus('retry');
      speakRightWrong(false, muted);
    }
  };

  const handleNextQuestion = () => {
    stopAudio();
    if (qIdx + 1 < items.length) {
      setQIdx(qIdx + 1);
      setPickedId('');
      setStatus(null);
      setShowHint(false);
    } else {
      setViewMode('cards');
    }
  };

  /* ---------------- VIEW 1: GLOSSY READING PASSPORT & 10-STAR CHALLENGE BOARD ---------------- */
  if (viewMode === 'cards') {
    const stampedCount = SUBTOPICS.filter((s) => Object.keys(practiceSolved[s.id] || {}).length >= 10).length;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* Glossy Passport Score Banner */}
        <div
          className="learn-card"
          style={{
            padding: '18px 22px',
            background: 'linear-gradient(135deg, #2a0f63 0%, #6a3cf0 60%, #0f766e 100%)',
            color: '#ffffff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <div style={{ background: 'rgba(255,255,255,0.16)', borderRadius: 18, padding: 6 }}>
              <ReadingMascot mood="happy" size={62} />
            </div>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12.5, fontWeight: 800, textTransform: 'uppercase', color: '#fde68a', letterSpacing: '0.06em' }}>
                <Sparkles size={14} /> Reading Challenge Passport
              </div>
              <h2 className="lesson-heading" style={{ color: '#ffffff', fontSize: 25, margin: '2px 0' }}>
                Pick a Challenge (10 Qs Each)
              </h2>
              <div style={{ fontSize: 14.5, fontWeight: 700, opacity: 0.92 }}>
                ⭐ {totalSolvedAll} / {PRACTICE_QUESTIONS.length} Stars Earned · 🏅 {stampedCount} / {SUBTOPICS.length} Packs Stamped
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn-main"
            onClick={onNextStage}
            style={{ background: '#ffc83d', color: '#1b1238', boxShadow: '0 8px 20px -6px rgba(0,0,0,0.35)' }}
          >
            <span>Final Mock Exam</span>
            <ArrowRight size={17} />
          </button>
        </div>

        {/* 11 Glossy Illustrated Passport Tiles (No Dull Solid Boxes or Theory Walls) */}
        <div className="grid-3" style={{ gap: 16 }}>
          {SUBTOPICS.map((s) => {
            const solvedMap = practiceSolved[s.id] || {};
            const solvedCount = Object.keys(solvedMap).length;
            const isComplete = solvedCount >= 10;
            const thumbSrc = LESSON_IMAGE_MAP[s.id] || './assets/images/lesson-1.jpg';

            return (
              <button
                key={s.id}
                type="button"
                onClick={() => openSkillPack(s.id)}
                className="learn-card learn-card--interactive"
                style={{
                  textAlign: 'left',
                  padding: 3,
                  borderRadius: 22,
                  border: 'none',
                  background: isComplete
                    ? 'linear-gradient(135deg, #1b7f3b, #34d399)'
                    : `linear-gradient(135deg, ${s.color}55, #ffc83d55)`,
                  cursor: 'pointer',
                  display: 'flex',
                }}
              >
                <div
                  style={{
                    flex: 1,
                    borderRadius: 19,
                    background: 'linear-gradient(160deg, #ffffff 0%, #faf8ff 100%)',
                    padding: '15px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 12,
                    boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.95)',
                  }}
                >
                  {/* Top Row: Glossy Circular Character Picture + Short Name */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        width: 62,
                        height: 62,
                        borderRadius: '50%',
                        padding: 3,
                        background: `linear-gradient(145deg, ${s.color}, #ffc83d)`,
                        flexShrink: 0,
                        boxShadow: `0 6px 14px -4px ${s.color}55`,
                      }}
                    >
                      <img
                        src={thumbSrc}
                        alt={s.shortTitle}
                        loading="eager"
                        decoding="async"
                        style={{
                          width: '100%',
                          height: '100%',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          display: 'block',
                        }}
                      />
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: 3 }}>
                        <span
                          style={{
                            fontSize: 11.5,
                            fontWeight: 800,
                            padding: '2px 8px',
                            borderRadius: 999,
                            background: `${s.color}18`,
                            color: s.color,
                          }}
                        >
                          Pack {s.num}
                        </span>
                        {isComplete && (
                          <span style={{ fontSize: 12, fontWeight: 800, color: '#1b7f3b', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                            <CheckCircle2 size={13} /> Done
                          </span>
                        )}
                      </div>
                      <h3 style={{ fontSize: 17.5, fontWeight: 800, color: '#1b1238', lineHeight: 1.25 }}>
                        {s.icon} {s.shortTitle}
                      </h3>
                    </div>
                  </div>

                  {/* Visual 10-Dot / Star Challenge Meter */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    {Array.from({ length: 10 }).map((_, dotIdx) => {
                      const filled = dotIdx < solvedCount;
                      return (
                        <span
                          key={dotIdx}
                          style={{
                            flex: 1,
                            height: 8,
                            borderRadius: 99,
                            background: filled ? s.color : '#e6e0f8',
                            transition: 'background 200ms ease',
                          }}
                        />
                      );
                    })}
                  </div>

                  {/* Footer Action Pill */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--color-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Star size={14} fill={solvedCount > 0 ? '#ffc83d' : 'none'} color={solvedCount > 0 ? '#d97706' : '#94a3b8'} />
                      {solvedCount} / 10
                    </span>
                    <span
                      style={{
                        padding: '5px 12px',
                        borderRadius: 999,
                        background: s.color,
                        color: '#ffffff',
                        fontSize: 13.5,
                        fontWeight: 800,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        boxShadow: `0 4px 10px -3px ${s.color}66`,
                      }}
                    >
                      <Play size={12} fill="currentColor" /> Play 10 Qs
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---------------- VIEW 2: INTERACTIVE 10-QUESTION SKILL PRACTICE WORKSPACE ---------------- */
  const solvedMap = practiceSolved[activeSubtopic.id] || {};
  const solvedInPack = Object.keys(solvedMap).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Top Interactive 10-Question Stepper */}
      <div className="learn-card" style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn-outline" onClick={() => setViewMode('cards')} style={{ minHeight: 38, padding: '5px 12px', fontSize: 14.5 }}>
              <ArrowLeft size={15} /> Passport Board
            </button>
            <span style={{ fontWeight: 800, fontSize: 17, color: activeSubtopic.color }}>
              {activeSubtopic.icon} Pack {activeSubtopic.num}: {activeSubtopic.shortTitle}
            </span>
          </div>
          <span style={{ fontSize: 14, fontWeight: 800, color: '#1b7f3b', background: '#ecfdf5', padding: '4px 12px', borderRadius: 999 }}>
            ⭐ {solvedInPack} / {items.length} Solved
          </span>
        </div>

        {/* Clickable Q1..Q10 Dot Navigation */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {items.map((item, idx) => {
            const isCur = idx === qIdx;
            const isItemSolved = Boolean(solvedMap[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  stopAudio();
                  setQIdx(idx);
                  setPickedId('');
                  setStatus(null);
                  setShowHint(false);
                }}
                style={{
                  minWidth: 40,
                  height: 36,
                  padding: '0 10px',
                  borderRadius: 10,
                  border: isCur ? `2px solid ${activeSubtopic.color}` : '1.5px solid var(--color-line)',
                  background: isCur ? activeSubtopic.color : isItemSolved ? '#ecfdf5' : '#ffffff',
                  color: isCur ? '#ffffff' : isItemSolved ? '#1b7f3b' : 'var(--color-ink)',
                  fontWeight: 800,
                  fontSize: 13.5,
                  cursor: 'pointer',
                }}
              >
                {isItemSolved && !isCur ? `✓ ${idx + 1}` : `Q${idx + 1}`}
              </button>
            );
          })}
        </div>
      </div>

      <div className="reading-workspace">
        <div className="passage-sticky">
          <PassageReader passage={passage} muted={muted} />
        </div>

        {question && (
          <div className="learn-card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: 999,
                  background: `${activeSubtopic.color}18`,
                  color: activeSubtopic.color,
                  fontSize: 12.5,
                  fontWeight: 800,
                  textTransform: 'uppercase',
                }}
              >
                {question.level} · Question {qIdx + 1} of {items.length}
              </span>
              <ReadAloudButton text={question.question} muted={muted} label="Read question" />
            </div>

            <h3 style={{ fontSize: 21, fontWeight: 800, marginBottom: 16 }}>{question.question}</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {shuffledOpts.map((opt) => {
                const sel = pickedId === opt.id;
                const cls = sel && status === 'correct' ? 'is-correct' : sel && status === 'retry' ? 'is-retry' : '';
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`btn-option ${cls}`}
                    onClick={() => handleSelectOption(opt.id)}
                  >
                    <span>{opt.text}</span>
                    {sel && status === 'correct' && <span>✓</span>}
                  </button>
                );
              })}
            </div>

            {status !== 'correct' && (
              <div style={{ marginTop: 12 }}>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setShowHint((h) => !h)}
                  style={{ minHeight: 38, padding: '5px 12px', fontSize: 14 }}
                >
                  <Lightbulb size={15} color="#b45309" /> {showHint ? 'Hide Hint' : 'Hint'}
                </button>
                {showHint && (
                  <div style={{ marginTop: 8, padding: 12, borderRadius: 12, background: '#fffbeb', border: '1.5px solid #fcd34d', fontSize: 15.5, color: '#78350f' }}>
                    <strong>Pip’s Hint:</strong> {question.hint}
                  </div>
                )}
              </div>
            )}

            <FeedbackBanner
              status={status}
              message={
                status === 'correct'
                  ? question.explanation
                  : status === 'retry'
                  ? 'Check the passage on the left and tap Hint if you need a clue!'
                  : ''
              }
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
              <button
                type="button"
                className="btn-outline"
                disabled={qIdx === 0}
                onClick={() => {
                  stopAudio();
                  setQIdx(Math.max(0, qIdx - 1));
                  setPickedId('');
                  setStatus(null);
                  setShowHint(false);
                }}
              >
                Previous Q
              </button>
              <button
                type="button"
                className="btn-main"
                onClick={handleNextQuestion}
                style={{ backgroundColor: activeSubtopic.color }}
              >
                <span>{qIdx + 1 < items.length ? 'Next Question' : 'Back to Passport Board'}</span>
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
