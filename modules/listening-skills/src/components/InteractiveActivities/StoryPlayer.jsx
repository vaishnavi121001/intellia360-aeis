import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  Loader2,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
} from 'lucide-react';
import OwlMascot from '../OwlMascot/OwlMascot.jsx';
import FeedbackPanel from '../FeedbackPanel.jsx';
import ProgressBar from '../ProgressBar.jsx';
import { AUDIO_MANIFEST } from '../../data/audioManifest.js';
import { useAudio } from '../../hooks/useAudio.js';
import { playAudioEntry, stopAllAudio } from '../../utils/audioCache.js';
import { checkOptionAnswer, shuffleItems } from '../../utils/scoring.js';

/**
 * Phase 2: Automatic Animated Narrated Story Player.
 * - Automatically starts Scene 1 when entering Story phase (respecting browser autoplay policy).
 * - Smoothly transitions from Scene 1 -> 2 -> 3 -> 4 automatically after each narration ends.
 * - Keeps Pause, Resume, Replay Story, Replay Scene, and Scene Skip controls.
 * - Recovers cleanly if audio fails to load so the story never gets stuck.
 */
export default function StoryPlayer({
  lesson,
  story,
  muted,
  onMarkStoryDone,
  onGoPractice,
}) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [listenedScenes, setListenedScenes] = useState({});
  const [storyCompleted, setStoryCompleted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [midPick, setMidPick] = useState('');
  const [midStatus, setMidStatus] = useState(null);
  const [checkPick, setCheckPick] = useState('');
  const [checkStatus, setCheckStatus] = useState(null);
  const [imgErr, setImgErr] = useState(false);

  const autoAdvanceRef = useRef(true);
  const transitionTimerRef = useRef(null);
  const mountedRef = useRef(true);

  const scenes = story?.scenes || [];
  const activeScene = scenes[sceneIdx] || scenes[0];

  const {
    isLoading,
    isPlaying,
    isPaused,
    progress,
    activeTurn,
    errorMessage,
    autoplayBlocked,
    play,
    pause,
    resume,
    stop,
  } = useAudio({
    muted,
    resetKey: `story-player-${lesson.id}`,
  });

  const clearTransitionTimer = () => {
    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  };

  const markSceneListened = (id) => {
    setListenedScenes((prev) => ({ ...prev, [id]: true }));
  };

  const playSceneAt = (idx, { autoAdvance = true, isUserGesture = false } = {}) => {
    clearTransitionTimer();
    const sc = scenes[idx];
    if (!sc || !mountedRef.current) return;

    autoAdvanceRef.current = autoAdvance;
    setSceneIdx(idx);
    setShowTranscript(false);

    if (muted) return;

    play('', {
      audioId: sc.audioId,
      isUserGesture,
      onEnd: () => {
        if (!mountedRef.current) return;
        markSceneListened(sc.id);

        if (!autoAdvanceRef.current) return;

        if (idx + 1 < scenes.length) {
          transitionTimerRef.current = setTimeout(() => {
            transitionTimerRef.current = null;
            if (mountedRef.current && autoAdvanceRef.current) {
              playSceneAt(idx + 1, { autoAdvance: true, isUserGesture: false });
            }
          }, 650);
        } else {
          autoAdvanceRef.current = false;
          setStoryCompleted(true);
          onMarkStoryDone && onMarkStoryDone();
        }
      },
    });
  };

  // Start automatic story narration cleanly on entering Story phase (StrictMode-safe)
  useEffect(() => {
    mountedRef.current = true;
    clearTransitionTimer();
    setSceneIdx(0);
    setListenedScenes({});
    setStoryCompleted(false);
    setShowTranscript(false);
    setMidPick('');
    setMidStatus(null);
    setCheckPick('');
    setCheckStatus(null);
    setImgErr(false);
    autoAdvanceRef.current = true;

    let startTimer = null;
    if (!muted && scenes.length > 0) {
      startTimer = setTimeout(() => {
        if (mountedRef.current) {
          playSceneAt(0, { autoAdvance: true, isUserGesture: false });
        }
      }, 90);
    }

    return () => {
      mountedRef.current = false;
      autoAdvanceRef.current = false;
      if (startTimer) clearTimeout(startTimer);
      clearTransitionTimer();
      stopAllAudio();
    };
  }, [lesson.id, story?.id]);

  // If user mutes mid-story, stop progression cleanly
  useEffect(() => {
    if (muted) {
      autoAdvanceRef.current = false;
      clearTransitionTimer();
      stop();
    }
  }, [muted, stop]);

  const handlePauseStory = () => {
    autoAdvanceRef.current = false;
    clearTransitionTimer();
    pause();
  };

  const handleResumeStory = () => {
    autoAdvanceRef.current = true;
    resume();
  };

  const handleReplayFullStory = () => {
    setStoryCompleted(false);
    playSceneAt(0, { autoAdvance: true, isUserGesture: true });
  };

  const handleReplayCurrentScene = () => {
    playSceneAt(sceneIdx, { autoAdvance: false, isUserGesture: true });
  };

  const handleStepScene = (delta) => {
    const nextIdx = Math.max(0, Math.min(scenes.length - 1, sceneIdx + delta));
    playSceneAt(nextIdx, { autoAdvance: true, isUserGesture: true });
  };

  const midOptions = useMemo(
    () => (activeScene?.interaction ? shuffleItems(activeScene.interaction.options) : []),
    [activeScene?.id]
  );

  const checkOptions = useMemo(
    () => (story?.storyCheck ? shuffleItems(story.storyCheck.options) : []),
    [story?.id]
  );

  const handleMidOption = (optId) => {
    if (midStatus === 'correct' || !activeScene?.interaction) return;
    autoAdvanceRef.current = false;
    clearTransitionTimer();
    setMidPick(optId);
    if (checkOptionAnswer(optId, activeScene.interaction.correctAnswer)) {
      setMidStatus('correct');
      playAudioEntry({ audioId: 'common-correct', muted, isUserGesture: true });
    } else {
      setMidStatus('retry');
      playAudioEntry({ audioId: 'common-retry', muted, isUserGesture: true });
    }
  };

  const handleCheckOption = (optId) => {
    if (checkStatus === 'correct' || !story?.storyCheck) return;
    autoAdvanceRef.current = false;
    clearTransitionTimer();
    setCheckPick(optId);
    if (checkOptionAnswer(optId, story.storyCheck.correctAnswer)) {
      setCheckStatus('correct');
      onMarkStoryDone && onMarkStoryDone();
      playAudioEntry({ audioId: 'common-correct', muted, isUserGesture: true });
    } else {
      setCheckStatus('retry');
      playAudioEntry({ audioId: 'common-retry', muted, isUserGesture: true });
    }
  };

  const activeListened = Boolean(listenedScenes[activeScene?.id]);
  const sceneTurns = AUDIO_MANIFEST[activeScene?.audioId]?.turns || [];
  const owlMood =
    checkStatus === 'correct' || midStatus === 'correct' || storyCompleted
      ? 'celebrating'
      : checkStatus === 'retry' || midStatus === 'retry'
      ? 'encouraging'
      : isPlaying
      ? 'listening'
      : activeScene?.characterMood || 'happy';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Story Top Header Card */}
      <div
        className="learn-card"
        style={{
          padding: '14px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          background: 'linear-gradient(135deg, #ffffff 0%, #f6f3ff 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 800, fontSize: 19, color: lesson.color }}>
            {story.title}
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '4px 12px',
              borderRadius: 999,
              background: '#eef5ff',
              color: '#1f5fbf',
              fontSize: 13.5,
              fontWeight: 800,
            }}
          >
            <MapPin size={14} /> {story.setting}
          </span>
        </div>

        {/* Story Playback Controls: Pause / Resume / Replay Full Story */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {isPlaying && (
            <button
              type="button"
              className="btn-outline"
              onClick={handlePauseStory}
              style={{ minHeight: 48, borderColor: lesson.color, color: lesson.color }}
            >
              <Pause size={17} /> Pause Story
            </button>
          )}

          {isPaused && (
            <button
              type="button"
              className="btn-main"
              onClick={handleResumeStory}
              style={{ minHeight: 48, background: lesson.color, boxShadow: 'none' }}
            >
              <Play size={17} fill="currentColor" /> Resume Story
            </button>
          )}

          {!isPlaying && !isPaused && !isLoading && (
            <button
              type="button"
              className="btn-main"
              disabled={muted}
              onClick={handleReplayFullStory}
              style={{
                minHeight: 48,
                padding: '8px 18px',
                background: muted ? '#94a3b8' : lesson.color,
                boxShadow: 'none',
              }}
            >
              {autoplayBlocked ? (
                <>
                  <Volume2 size={17} /> Play Animated Story
                </>
              ) : storyCompleted || Object.keys(listenedScenes).length > 0 ? (
                <>
                  <RotateCcw size={17} /> Replay Full Story
                </>
              ) : (
                <>
                  <Play size={17} fill="currentColor" /> Play Story (Scenes 1–4)
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Main 2-Column Animated Story Theater + Interactive Listening Checks */}
      <div className="listening-workspace">
        {/* LEFT: ANIMATED STORY STAGE */}
        <section className="listening-paper-card listening-sticky" aria-label={`Story: ${story.title}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                background: lesson.color,
                color: '#ffffff',
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              Scene {sceneIdx + 1} of {scenes.length}
            </span>

            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                className="btn-outline"
                onClick={() => handleStepScene(-1)}
                disabled={sceneIdx === 0}
                aria-label="Previous scene"
                style={{ minHeight: 44, padding: '4px 12px' }}
              >
                <SkipBack size={16} />
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => handleStepScene(1)}
                disabled={sceneIdx === scenes.length - 1}
                aria-label="Next scene"
                style={{ minHeight: 44, padding: '4px 12px' }}
              >
                <SkipForward size={16} />
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={handleReplayFullStory}
                aria-label="Restart story"
                style={{ minHeight: 44, padding: '4px 12px' }}
              >
                <RotateCcw size={16} />
              </button>
            </div>
          </div>

          {/* 3D Story Scene Illustration */}
          <div
            key={`img-${activeScene?.id}`}
            className="scene-pop"
            style={{
              borderRadius: 18,
              overflow: 'hidden',
              border: '2px solid #e7e3f3',
              background: '#ede9fe',
              marginBottom: 12,
              boxShadow: '0 10px 24px -10px rgba(42, 15, 99, 0.22)',
            }}
          >
            {!imgErr ? (
              <img
                src={story.image}
                alt={`${story.title} 3D story illustration`}
                loading="eager"
                decoding="async"
                onError={() => setImgErr(true)}
                style={{
                  display: 'block',
                  width: '100%',
                  height: 195,
                  objectFit: 'cover',
                  objectPosition: 'center 35%',
                }}
              />
            ) : (
              <div style={{ height: 195, background: `linear-gradient(135deg, ${lesson.color}, #0f766e)` }} />
            )}
          </div>

          {/* Active Animated Scene Card */}
          {activeScene && (
            <div
              key={activeScene.id}
              className="scene-pop"
              style={{
                padding: 16,
                borderRadius: 16,
                background: '#ffffff',
                border: `2.5px solid ${lesson.color}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: lesson.color, textTransform: 'uppercase' }}>
                    {activeScene.stageTag}
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--color-ink)' }}>
                    {activeScene.visualLabel} · <span style={{ color: 'var(--color-muted)' }}>{activeScene.speakerBadge}</span>
                  </div>
                </div>
                {activeListened && (
                  <span className="status-chip is-completed">✓ Listened</span>
                )}
              </div>

              {/* Synchronized Scene Audio Status & Controls */}
              <div className="audio-card" style={{ padding: '12px 14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
                  {isLoading && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 800, color: lesson.color }}>
                      <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
                      Loading Scene {sceneIdx + 1}...
                    </span>
                  )}

                  {isPlaying && (
                    <>
                      <button
                        type="button"
                        className="btn-outline"
                        onClick={handlePauseStory}
                        style={{ minHeight: 44, borderColor: lesson.color, color: lesson.color }}
                      >
                        <Pause size={16} /> Pause
                      </button>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, height: 24 }} aria-hidden="true">
                        <span className="audio-wave-bar" style={{ animationDelay: '0ms', background: lesson.color }} />
                        <span className="audio-wave-bar" style={{ animationDelay: '150ms', background: lesson.color }} />
                        <span className="audio-wave-bar" style={{ animationDelay: '300ms', background: lesson.color }} />
                      </div>
                    </>
                  )}

                  {isPaused && (
                    <button
                      type="button"
                      className="btn-main"
                      onClick={handleResumeStory}
                      style={{ minHeight: 44, background: lesson.color, boxShadow: 'none' }}
                    >
                      <Play size={16} fill="currentColor" /> Resume
                    </button>
                  )}

                  <button
                    type="button"
                    className="btn-outline"
                    disabled={muted}
                    onClick={handleReplayCurrentScene}
                    style={{ minHeight: 44, padding: '6px 14px', fontSize: 14 }}
                  >
                    <RotateCcw size={15} /> Replay Scene {sceneIdx + 1}
                  </button>
                </div>

                <ProgressBar
                  value={isPlaying || isPaused ? progress : activeListened ? 100 : 0}
                  color={lesson.color}
                  label="Story scene narration progress"
                />

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700, color: 'var(--color-muted)', marginTop: 6 }}>
                  <span>
                    {isPlaying && activeTurn.speaker
                      ? `Speaking: ${activeTurn.speaker}`
                      : isPlaying
                      ? `Playing Scene ${sceneIdx + 1}...`
                      : isPaused
                      ? 'Story paused'
                      : autoplayBlocked
                      ? 'Tap Play Animated Story above to listen'
                      : activeListened
                      ? 'Scene finished'
                      : 'Ready to play'}
                  </span>
                  <span>{isPlaying || isPaused ? `${progress}%` : activeListened ? '100%' : '0%'}</span>
                </div>

                {errorMessage && (
                  <div className="feedback-panel is-retry" style={{ marginTop: 10 }}>
                    <AlertCircle size={20} color="#b45309" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 800 }}>Scene audio failed to load</div>
                      <div style={{ fontSize: 14, marginBottom: 8 }}>{errorMessage}</div>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="btn-outline"
                          onClick={() => playSceneAt(sceneIdx, { autoAdvance: true, isUserGesture: true })}
                          style={{ minHeight: 44, fontSize: 14 }}
                        >
                          <RotateCcw size={15} /> Retry Scene Audio
                        </button>
                        {sceneIdx + 1 < scenes.length && (
                          <button
                            type="button"
                            className="btn-outline"
                            onClick={() => playSceneAt(sceneIdx + 1, { autoAdvance: true, isUserGesture: true })}
                            style={{ minHeight: 44, fontSize: 14 }}
                          >
                            Next Scene <ArrowRight size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Transcript & Clue Words unlocked AFTER listening */}
              {(activeListened || checkStatus === 'correct') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                    <span style={{ fontSize: 13.5, fontWeight: 800, color: '#b45309' }}>Listening Clues:</span>
                    {activeScene.clueWords.map((w) => (
                      <span key={w} className="clue-highlight" style={{ fontSize: 14, fontWeight: 800 }}>
                        {w}
                      </span>
                    ))}
                  </div>

                  {sceneTurns.length > 0 && (
                    <div>
                      <button
                        type="button"
                        className="btn-outline"
                        onClick={() => setShowTranscript((v) => !v)}
                        style={{ minHeight: 42, padding: '5px 12px', fontSize: 13.5 }}
                      >
                        <FileText size={14} /> {showTranscript ? 'Hide Transcript' : 'Show What Was Said'}
                      </button>
                      {showTranscript && (
                        <div
                          style={{
                            marginTop: 8,
                            padding: 12,
                            borderRadius: 12,
                            background: 'var(--color-cream)',
                            border: '1.5px solid var(--color-warm-border)',
                            fontSize: 15,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 5,
                          }}
                        >
                          {sceneTurns.map((t, idx) => (
                            <div key={idx}>
                              {t.speaker && t.speaker !== 'Narrator' && (
                                <strong style={{ color: lesson.color }}>{t.speaker}: </strong>
                              )}
                              <span>{t.text}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* 4 Storyboard Scene Selector Tiles */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 12 }}>
            {scenes.map((s, idx) => {
              const isCur = idx === sceneIdx;
              const heard = Boolean(listenedScenes[s.id]);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => playSceneAt(idx, { autoAdvance: true, isUserGesture: true })}
                  style={{
                    minHeight: 48,
                    padding: '8px 6px',
                    borderRadius: 12,
                    border: isCur ? `2px solid ${lesson.color}` : '1.5px solid #e2d8be',
                    background: isCur ? `${lesson.color}18` : heard ? '#ecfdf5' : '#ffffff',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 800, color: isCur ? lesson.color : heard ? '#1b7f3b' : 'var(--color-ink)' }}>
                    {heard ? `✓ Scene ${idx + 1}` : `Scene ${idx + 1}`}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* RIGHT: PIP THE OWL REACTION + INTERACTIVE LISTENING CHECKS */}
        <div className="learn-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: 14,
              borderRadius: 18,
              background: '#f5f2ff',
              border: '1.5px solid #e1d8ff',
            }}
          >
            <OwlMascot mood={owlMood} size={76} floating={true} speaking={isPlaying} />
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 800, color: '#6a3cf0', textTransform: 'uppercase' }}>
                Pip the Owl · Story Guide
              </div>
              <div style={{ fontSize: 16.5, fontWeight: 700, color: 'var(--color-ink)' }}>
                {isPlaying
                  ? `Listening to Scene ${sceneIdx + 1} of ${scenes.length}...`
                  : isPaused
                  ? 'Story paused! Tap Resume whenever you are ready.'
                  : checkStatus === 'correct'
                  ? 'Hoo-hoo! You understood the whole story! Ready for Practice!'
                  : storyCompleted
                  ? 'Awesome listening! Answer the Story Challenge below, then go to Practice!'
                  : 'Listen to the narrated story scenes, then answer the story questions below!'}
              </div>
            </div>
          </div>

          {/* Mid-Story Listening Interaction (Scene 2) */}
          {activeScene?.interaction && (
            <div style={{ padding: 16, borderRadius: 16, background: '#fffcf5', border: '1.5px solid #f3e6c8' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 800, color: '#b45309', textTransform: 'uppercase', marginBottom: 6 }}>
                <Sparkles size={15} /> Scene {sceneIdx + 1} Listening Check
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 10 }}>
                {activeScene.interaction.question}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {midOptions.map((opt) => {
                  const sel = midPick === opt.id;
                  const cls = sel && midStatus === 'correct' ? 'is-correct' : sel && midStatus === 'retry' ? 'is-retry' : '';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`btn-option ${cls}`}
                      onClick={() => handleMidOption(opt.id)}
                    >
                      <span>{opt.text}</span>
                      {sel && midStatus === 'correct' && <span>✓</span>}
                    </button>
                  );
                })}
              </div>
              <FeedbackPanel
                status={midStatus}
                message={
                  midStatus === 'correct'
                    ? activeScene.interaction.feedback
                    : midStatus === 'retry'
                    ? 'Replay Scene 2 and listen for the clue!'
                    : ''
                }
              />
            </div>
          )}

          {/* Main Story Detective Check */}
          {story?.storyCheck && (
            <div style={{ padding: 16, borderRadius: 16, background: '#f8fafc', border: '1.5px solid var(--color-line)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 800, color: lesson.color, textTransform: 'uppercase', marginBottom: 6 }}>
                <CheckCircle2 size={15} /> Story Listening Challenge
              </div>
              <h3 style={{ fontSize: 18.5, fontWeight: 800, marginBottom: 12 }}>
                {story.storyCheck.question}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {checkOptions.map((opt) => {
                  const sel = checkPick === opt.id;
                  const cls = sel && checkStatus === 'correct' ? 'is-correct' : sel && checkStatus === 'retry' ? 'is-retry' : '';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`btn-option ${cls}`}
                      onClick={() => handleCheckOption(opt.id)}
                    >
                      <span>{opt.text}</span>
                      {sel && checkStatus === 'correct' && <span>✓</span>}
                    </button>
                  );
                })}
              </div>
              <FeedbackPanel
                status={checkStatus}
                message={
                  checkStatus === 'correct'
                    ? story.storyCheck.explanation
                    : checkStatus === 'retry'
                    ? 'Listen to the story scenes again and check the clue!'
                    : ''
                }
              />
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--color-line)', paddingTop: 14 }}>
            <button
              type="button"
              className="btn-main"
              onClick={() => {
                autoAdvanceRef.current = false;
                clearTransitionTimer();
                stop();
                onMarkStoryDone && onMarkStoryDone();
                onGoPractice();
              }}
              style={{ background: lesson.color }}
            >
              <span>Next Phase: Practice Activities</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
