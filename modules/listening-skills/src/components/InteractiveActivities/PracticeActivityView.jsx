import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, CheckCircle2, Lightbulb, RotateCcw } from 'lucide-react';
import AudioPlayer from '../AudioPlayer/AudioPlayer.jsx';
import FeedbackPanel from '../FeedbackPanel.jsx';
import PictureCardSvg from '../PictureCardSvg.jsx';
import { OwlCompanionBar } from '../OwlMascot/OwlMascot.jsx';
import ProgressBar from '../ProgressBar.jsx';
import { playAudioEntry, stopAllAudio } from '../../utils/audioCache.js';
import {
  checkOptionAnswer,
  checkOrderSequence,
  checkTypedAnswer,
  shuffleItems,
} from '../../utils/scoring.js';

/**
 * Phase 3: Richly Varied Practice Activities Renderer.
 * Supports: listen-select, listen-picture, listen-match-speakers,
 * listen-drag-drop, listen-order, listen-complete-notes.
 */
export default function PracticeActivityView({
  lesson,
  activities,
  solvedMap = {},
  muted,
  onMarkSolved,
  onFinishLesson,
}) {
  const [actIdx, setActIdx] = useState(0);
  const [picked, setPicked] = useState('');
  const [dragSelected, setDragSelected] = useState('');
  const [matchLeft, setMatchLeft] = useState('');
  const [matchPairs, setMatchPairs] = useState({});
  const [orderList, setOrderList] = useState([]);
  const [noteInputs, setNoteInputs] = useState({});
  const [noteFieldStatus, setNoteFieldStatus] = useState({});
  const [status, setStatus] = useState(null); // null | 'correct' | 'retry'
  const [showHint, setShowHint] = useState(false);

  const current = activities[actIdx] || activities[0];

  useEffect(() => {
    setActIdx(0);
    resetLocal(activities[0]);
  }, [lesson.id]);

  function resetLocal(item) {
    stopAllAudio();
    setPicked('');
    setDragSelected('');
    setMatchLeft('');
    setMatchPairs({});
    setNoteInputs({});
    setNoteFieldStatus({});
    setStatus(null);
    setShowHint(false);
    if (item?.activityType === 'listen-order') {
      setOrderList(shuffleItems(item.items || []));
    } else {
      setOrderList([]);
    }
  }

  const goActivity = (nextI) => {
    const nextItem = activities[nextI];
    setActIdx(nextI);
    resetLocal(nextItem);
  };

  const shuffledOptions = useMemo(
    () => (current?.options ? shuffleItems(current.options) : []),
    [current?.id]
  );

  const solvedCount = activities.filter((a) => Boolean(solvedMap[a.id])).length;
  const allSolved = solvedCount === activities.length;

  const markCorrect = () => {
    setStatus('correct');
    setShowHint(false);
    onMarkSolved && onMarkSolved(current.id);
    playAudioEntry({ audioId: 'common-correct', muted });
  };

  const markRetry = () => {
    setStatus('retry');
    playAudioEntry({ audioId: 'common-retry', muted });
  };

  /* ---- Handlers by activity type ---- */
  const handleSelectOption = (optId) => {
    if (status === 'correct') return;
    setPicked(optId);
    if (checkOptionAnswer(optId, current.correctAnswer)) {
      markCorrect();
    } else {
      markRetry();
    }
  };

  const handlePlaceSpot = (spotId) => {
    if (status === 'correct' || !dragSelected) return;
    if (dragSelected === current.targetItem && spotId === current.targetSpot) {
      markCorrect();
    } else {
      markRetry();
    }
  };

  const handleMatchRight = (rightId) => {
    if (status === 'correct' || !matchLeft) return;
    const nextPairs = { ...matchPairs, [matchLeft]: rightId };
    setMatchPairs(nextPairs);
    setMatchLeft('');
  };

  const handleCheckMatches = () => {
    const expected = current.correctAnswer || {};
    const keys = Object.keys(expected);
    const allMatched = keys.every((k) => matchPairs[k] === expected[k]);
    if (allMatched) markCorrect();
    else markRetry();
  };

  const moveOrderItem = (index, delta) => {
    if (status === 'correct') return;
    const target = index + delta;
    if (target < 0 || target >= orderList.length) return;
    const copy = [...orderList];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    setOrderList(copy);
  };

  const handleCheckOrder = () => {
    const currentIds = orderList.map((x) => x.id);
    if (checkOrderSequence(currentIds, current.correctAnswer)) {
      markCorrect();
    } else {
      markRetry();
    }
  };

  const handleCheckNotes = (e) => {
    e.preventDefault();
    const fieldRes = {};
    let allOk = true;
    for (const f of current.fields || []) {
      const ok = checkTypedAnswer(noteInputs[f.id] || '', f.acceptedAnswers);
      fieldRes[f.id] = ok;
      if (!ok) allOk = false;
    }
    setNoteFieldStatus(fieldRes);
    if (allOk) markCorrect();
    else markRetry();
  };

  const owlMood =
    status === 'correct' ? 'celebrating' : status === 'retry' ? 'encouraging' : 'listening';

  const owlMessage =
    status === 'correct'
      ? `Hoo-hoo! ${current.explanation}`
      : status === 'retry'
      ? 'Nice try! Replay the audio and tap Hint if you want a clue.'
      : current.instruction;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Floating Pip Reaction Bar */}
      <OwlCompanionBar
        mood={owlMood}
        message={owlMessage}
        muted={muted}
        resetKey={`prac-owl-${current.id}-${status}`}
        accentColor={lesson.color}
        showAudioButton={false}
      />

      {/* Practice Stepper & Progress */}
      <div className="learn-card" style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <span style={{ fontWeight: 800, color: lesson.color }}>
            Practice Activity {actIdx + 1} of {activities.length}
          </span>
          <span className="status-chip is-completed">
            ⭐ {solvedCount} / {activities.length} Stars Earned
          </span>
        </div>

        <ProgressBar
          value={((actIdx + 1) / activities.length) * 100}
          color={lesson.color}
          label="Lesson practice progress"
        />

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {activities.map((a, i) => {
            const isCur = i === actIdx;
            const solved = Boolean(solvedMap[a.id]);
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => goActivity(i)}
                style={{
                  minWidth: 48,
                  minHeight: 42,
                  padding: '0 12px',
                  borderRadius: 10,
                  border: isCur ? `2px solid ${lesson.color}` : '1.5px solid var(--color-line)',
                  background: isCur ? lesson.color : solved ? '#ecfdf5' : '#ffffff',
                  color: isCur ? '#ffffff' : solved ? '#1b7f3b' : 'var(--color-ink)',
                  fontWeight: 800,
                  fontSize: 13.5,
                  cursor: 'pointer',
                }}
              >
                {solved && !isCur ? `✓ ${i + 1}` : `Task ${i + 1}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Audio + Interactive Task Workspace */}
      <div className="listening-workspace">
        <div className="listening-sticky">
          <AudioPlayer
            audioId={current.audioId}
            title={`Listening Task ${actIdx + 1}`}
            subtitle="Listen carefully — transcript unlocks after solving."
            muted={muted}
            autoPlay={true}
            resetKey={`prac-${lesson.id}-${current.id}`}
            accentColor={lesson.color}
            revealTranscript={status === 'correct'}
          />
        </div>

        <div className="learn-card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                background: `${lesson.color}18`,
                color: lesson.color,
                fontSize: 12.5,
                fontWeight: 800,
                textTransform: 'uppercase',
              }}
            >
              {current.difficulty} · {current.activityType.replace('listen-', '').replace('-', ' ')}
            </span>
            <button
              type="button"
              className="btn-outline"
              onClick={() => resetLocal(current)}
              style={{ minHeight: 40, padding: '4px 12px', fontSize: 13.5 }}
            >
              <RotateCcw size={14} /> Try Again
            </button>
          </div>

          <h3 style={{ fontSize: 19.5, fontWeight: 800, marginBottom: 14 }}>{current.instruction}</h3>

          {/* 1. LISTEN & SELECT */}
          {current.activityType === 'listen-select' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {shuffledOptions.map((opt) => {
                const sel = picked === opt.id;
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
          )}

          {/* 2. LISTEN & PICTURE MATCH (Zero Text Spoiler) */}
          {current.activityType === 'listen-picture' && (
            <div className="grid-2" style={{ gap: 12 }}>
              {shuffledOptions.map((opt, oIdx) => {
                const sel = picked === opt.id;
                const cls = sel && status === 'correct' ? 'is-correct' : sel && status === 'retry' ? 'is-retry' : '';
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`visual-choice-card ${cls}`}
                    aria-label={`Picture option ${oIdx + 1}`}
                    onClick={() => handleSelectOption(opt.id)}
                  >
                    <PictureCardSvg sceneType={opt.sceneType} />
                    <span style={{ fontWeight: 800, fontSize: 14, color: 'var(--color-muted)' }}>
                      Picture {oIdx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* 3. LISTEN & DRAG-AND-DROP / TAP-TO-PLACE */}
          {current.activityType === 'listen-drag-drop' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ fontWeight: 800, fontSize: 15.5, color: 'var(--color-muted)' }}>
                Step 1: Drag (or tap) the item you heard:
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {current.items.map((it) => {
                  const isSel = dragSelected === it.id;
                  return (
                    <button
                      key={it.id}
                      type="button"
                      draggable
                      onDragStart={() => setDragSelected(it.id)}
                      onClick={() => setDragSelected(it.id)}
                      className="btn-outline"
                      style={{
                        minHeight: 48,
                        borderColor: isSel ? lesson.color : undefined,
                        background: isSel ? `${lesson.color}18` : '#ffffff',
                        color: isSel ? lesson.color : 'var(--color-ink)',
                      }}
                    >
                      <span aria-hidden="true">{it.emoji}</span>
                      <span>{it.label}</span>
                    </button>
                  );
                })}
              </div>

              <div style={{ fontWeight: 800, fontSize: 15.5, color: 'var(--color-muted)' }}>
                Step 2: Drop or tap the matching target spot:
              </div>
              <div className="grid-3" style={{ gap: 10 }}>
                {current.spots.map((spot) => {
                  const placed = status === 'correct' && spot.id === current.targetSpot;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        handlePlaceSpot(spot.id);
                      }}
                      onClick={() => handlePlaceSpot(spot.id)}
                      disabled={!dragSelected || status === 'correct'}
                      className="visual-choice-card"
                      style={{
                        minHeight: 84,
                        justifyContent: 'center',
                        borderStyle: 'dashed',
                        borderColor: placed ? '#1b7f3b' : lesson.color,
                        background: placed ? '#ecfdf5' : '#ffffff',
                      }}
                    >
                      <span style={{ fontWeight: 800, fontSize: 15.5 }}>{spot.label}</span>
                      {placed && <span style={{ color: '#1b7f3b', fontWeight: 800 }}>✓ Placed!</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. LISTEN & ARRANGE IN ORDER */}
          {current.activityType === 'listen-order' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {orderList.map((item, idx) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '10px 14px',
                    borderRadius: 14,
                    border: `2px solid ${status === 'correct' ? '#1b7f3b' : 'var(--color-line)'}`,
                    background: status === 'correct' ? '#ecfdf5' : '#ffffff',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 999,
                        background: lesson.color,
                        color: '#ffffff',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: 14,
                        flexShrink: 0,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <span style={{ fontWeight: 700, fontSize: 16 }}>{item.text}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      className="btn-outline"
                      disabled={idx === 0 || status === 'correct'}
                      onClick={() => moveOrderItem(idx, -1)}
                      aria-label={`Move step ${idx + 1} up`}
                      style={{ minHeight: 44, padding: '4px 10px' }}
                    >
                      <ArrowUp size={16} />
                    </button>
                    <button
                      type="button"
                      className="btn-outline"
                      disabled={idx === orderList.length - 1 || status === 'correct'}
                      onClick={() => moveOrderItem(idx, 1)}
                      aria-label={`Move step ${idx + 1} down`}
                      style={{ minHeight: 44, padding: '4px 10px' }}
                    >
                      <ArrowDown size={16} />
                    </button>
                  </div>
                </div>
              ))}
              <button
                type="button"
                className="btn-main"
                disabled={status === 'correct'}
                onClick={handleCheckOrder}
                style={{ alignSelf: 'flex-start', background: lesson.color, marginTop: 4 }}
              >
                Check Order
              </button>
            </div>
          )}

          {/* 5. LISTEN & MATCH SPEAKERS */}
          {current.activityType === 'listen-match-speakers' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--color-muted)' }}>
                Tap a person on the left, then tap what they said or brought on the right:
              </div>
              <div className="grid-2" style={{ gap: 12 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {current.pairs.map((p) => {
                    const isSel = matchLeft === p.id;
                    const pairedChoice = current.rightChoices.find((c) => c.id === matchPairs[p.id]);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => status !== 'correct' && setMatchLeft(p.id)}
                        className="btn-outline"
                        style={{
                          justifyContent: 'space-between',
                          minHeight: 52,
                          borderColor: isSel ? lesson.color : pairedChoice ? '#0f766e' : undefined,
                          background: isSel ? `${lesson.color}18` : pairedChoice ? '#e6f6f4' : '#ffffff',
                        }}
                      >
                        <strong>{p.leftLabel}</strong>
                        <span style={{ fontSize: 13.5, color: 'var(--color-muted)' }}>
                          {pairedChoice ? `→ ${pairedChoice.label}` : 'Tap to match'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {current.rightChoices.map((rc) => (
                    <button
                      key={rc.id}
                      type="button"
                      disabled={!matchLeft || status === 'correct'}
                      onClick={() => handleMatchRight(rc.id)}
                      className="btn-outline"
                      style={{ minHeight: 52, justifyContent: 'flex-start' }}
                    >
                      <span>{rc.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="btn-main"
                disabled={
                  status === 'correct' ||
                  Object.keys(matchPairs).length < current.pairs.length
                }
                onClick={handleCheckMatches}
                style={{ alignSelf: 'flex-start', background: lesson.color }}
              >
                Check Matches
              </button>
            </div>
          )}

          {/* 6. LISTEN & COMPLETE NOTES */}
          {current.activityType === 'listen-complete-notes' && (
            <form onSubmit={handleCheckNotes} className="listening-paper-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {current.fields.map((f) => {
                const ok = noteFieldStatus[f.id];
                return (
                  <div key={f.id} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <label htmlFor={`note-${current.id}-${f.id}`} style={{ fontWeight: 800, fontSize: 15 }}>
                      {f.label}
                    </label>
                    <input
                      id={`note-${current.id}-${f.id}`}
                      type="text"
                      value={noteInputs[f.id] || ''}
                      placeholder={f.placeholder}
                      disabled={status === 'correct'}
                      onChange={(e) =>
                        setNoteInputs((prev) => ({ ...prev, [f.id]: e.target.value }))
                      }
                      style={{
                        minHeight: 48,
                        padding: '8px 14px',
                        borderRadius: 12,
                        border: `2px solid ${
                          ok === true ? '#1b7f3b' : ok === false ? '#b45309' : '#cbd5e1'
                        }`,
                        background: ok === true ? '#ecfdf5' : '#ffffff',
                        fontSize: 16.5,
                        fontWeight: 700,
                      }}
                    />
                  </div>
                );
              })}
              <button
                type="submit"
                className="btn-main"
                disabled={status === 'correct'}
                style={{ alignSelf: 'flex-start', background: lesson.color }}
              >
                Check Notes
              </button>
            </form>
          )}

          {/* Hint Button */}
          {status !== 'correct' && current.hint && (
            <div style={{ marginTop: 12 }}>
              <button
                type="button"
                className="btn-outline"
                onClick={() => setShowHint((h) => !h)}
                style={{ minHeight: 44, padding: '6px 14px', fontSize: 14.5 }}
              >
                <Lightbulb size={15} color="#b45309" /> {showHint ? 'Hide Hint' : 'Hint'}
              </button>
              {showHint && (
                <div
                  style={{
                    marginTop: 8,
                    padding: 12,
                    borderRadius: 12,
                    background: '#fffbeb',
                    border: '1.5px solid #fcd34d',
                    fontSize: 15.5,
                    color: '#78350f',
                  }}
                >
                  <strong>Pip’s Hint:</strong> {current.hint}
                </div>
              )}
            </div>
          )}

          <FeedbackPanel
            status={status}
            message={
              status === 'correct'
                ? current.explanation
                : status === 'retry'
                ? 'Good try! Replay the audio and check your clues.'
                : ''
            }
          />

          {/* Bottom Prev / Next / Finish Lesson */}
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
            <button
              type="button"
              className="btn-outline"
              disabled={actIdx === 0}
              onClick={() => goActivity(Math.max(0, actIdx - 1))}
            >
              <ArrowLeft size={16} /> Previous Task
            </button>

            {actIdx + 1 < activities.length ? (
              <button
                type="button"
                className="btn-main"
                onClick={() => goActivity(actIdx + 1)}
                style={{ background: lesson.color }}
              >
                <span>Next Task</span>
                <ArrowRight size={17} />
              </button>
            ) : (
              <button
                type="button"
                className="btn-main"
                onClick={onFinishLesson}
                style={{ background: allSolved ? '#1b7f3b' : lesson.color }}
              >
                <CheckCircle2 size={18} />
                <span>Finish Lesson &amp; View Rewards</span>
                <ArrowRight size={17} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
