import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Pause, Play, RotateCcw, SkipBack, SkipForward, Sparkles, Utensils } from 'lucide-react';
import StoryIllustration from './StoryIllustration.jsx';
import ReadAloudButton from './ReadAloudButton.jsx';
import FeedbackBanner from './FeedbackBanner.jsx';
import ReadingMascot from './ReadingMascot.jsx';
import { speakRightWrong, stopAudio } from '../utils/audio.js';

/**
 * Interactive Story Movie & Scene Spotter Simulation for Primary 2 learners.
 * Left: Animated Scene Theater with 4 storyboard cards + clue highlighting.
 * Right: Focused Mission (Spot the Scene) + Pip reaction + Next Step (5 Practise Qs).
 */
export default function StorySimulationPlayer({
  lesson,
  subtopic,
  simStory,
  muted,
  onMarkSimulationDone,
  onGoPracticeTab,
}) {
  const [simStep, setSimStep] = useState(0);
  const [autoPlaying, setAutoPlaying] = useState(false);

  const [pickedSceneIdx, setPickedSceneIdx] = useState(null);
  const [sceneStatus, setSceneStatus] = useState(null);

  const timerRef = useRef(null);
  const autoPlayRef = useRef(false);
  const sentences = simStory?.sentences || [];
  const mission = simStory?.findSceneMission;

  useEffect(() => {
    autoPlayRef.current = false;
    setSimStep(0);
    setAutoPlaying(false);
    setPickedSceneIdx(null);
    setSceneStatus(null);
    return () => {
      autoPlayRef.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [lesson.id, simStory?.id]);

  const stopPlay = () => {
    autoPlayRef.current = false;
    if (timerRef.current) clearTimeout(timerRef.current);
    setAutoPlaying(false);
  };

  const playSceneChain = (idx) => {
    if (!autoPlayRef.current || idx >= sentences.length) {
      stopPlay();
      return;
    }
    setSimStep(idx);
    if (idx + 1 < sentences.length) {
      timerRef.current = setTimeout(() => playSceneChain(idx + 1), 2200);
    } else {
      timerRef.current = setTimeout(() => stopPlay(), 2200);
    }
  };

  const handleToggleAutoPlay = () => {
    if (autoPlaying) {
      stopPlay();
      return;
    }
    const startIdx = simStep >= sentences.length - 1 ? 0 : simStep;
    autoPlayRef.current = true;
    setAutoPlaying(true);
    playSceneChain(startIdx);
  };

  const handleStep = (delta) => {
    stopPlay();
    stopAudio();
    const nextIdx = Math.max(0, Math.min(sentences.length - 1, simStep + delta));
    setSimStep(nextIdx);
  };

  const handleReset = () => {
    stopPlay();
    stopAudio();
    setSimStep(0);
  };

  const handleTapSceneMission = (idx) => {
    if (sceneStatus === 'correct' || !mission) return;
    setPickedSceneIdx(idx);
    stopPlay();
    setSimStep(idx);
    if (idx === mission.targetIdx) {
      setSceneStatus('correct');
      onMarkSimulationDone && onMarkSimulationDone(lesson.id);
      speakRightWrong(true, muted);
    } else {
      setSceneStatus('retry');
      speakRightWrong(false, muted);
    }
  };

  const activeScene = sentences[simStep] || sentences[0];
  const fullPassageText = `${simStory.title}. ${sentences.map((s) => s.text).join(' ')}`;

  const renderHighlightedSentence = (text) => {
    const words = (lesson?.highlightWords || []).filter((w) => w && w.length > 2);
    if (!words.length) return text;
    const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) => {
      const hit = words.some((w) => w.toLowerCase() === part.toLowerCase());
      return hit ? (
        <mark key={i} className="clue-highlight" style={{ fontWeight: 800 }}>
          {part}
        </mark>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      );
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Clean Singapore Landmark & Treat Header */}
      <div
        className="learn-card"
        style={{
          padding: '12px 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 10,
          background: 'linear-gradient(135deg, #ffffff 0%, #f6f3ff 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 800, fontSize: 18, color: subtopic?.color || '#6a3cf0' }}>
            {simStory.placeIcon} {simStory.title}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 999, background: '#eef5ff', color: '#1f5fbf', fontSize: 13, fontWeight: 800 }}>
            <MapPin size={13} /> {simStory.placeName}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 999, background: '#fff8eb', color: '#b45309', fontSize: 13, fontWeight: 800 }}>
            <Utensils size={13} /> {simStory.foodIcon} {simStory.foodName}
          </span>
        </div>
        <ReadAloudButton text={fullPassageText} muted={muted} label="Listen to Story" color={subtopic?.color || '#6a3cf0'} />
      </div>

      {/* Main 2-Column Visual Story Movie + Scene Detective Mission */}
      <div className="reading-workspace">
        {/* LEFT: LIVE ANIMATED STORY STAGE */}
        <section className="reading-paper-card passage-sticky" aria-label={`Story Simulation: ${simStory.title}`}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                background: subtopic?.color || '#6a3cf0',
                color: '#ffffff',
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              Scene {simStep + 1} of {sentences.length}
            </span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button type="button" className="btn-outline" onClick={() => handleStep(-1)} disabled={simStep === 0} style={{ minHeight: 36, padding: '4px 10px', fontSize: 14 }} aria-label="Previous scene">
                <SkipBack size={14} />
              </button>
              <button type="button" className="btn-main" onClick={handleToggleAutoPlay} style={{ minHeight: 36, padding: '4px 14px', fontSize: 14, backgroundColor: subtopic?.color || '#6a3cf0', boxShadow: 'none' }}>
                {autoPlaying ? <><Pause size={14} /> Pause</> : <><Play size={14} fill="currentColor" /> Play Story</>}
              </button>
              <button type="button" className="btn-outline" onClick={() => handleStep(1)} disabled={simStep === sentences.length - 1} style={{ minHeight: 36, padding: '4px 10px', fontSize: 14 }} aria-label="Next scene">
                <SkipForward size={14} />
              </button>
              <button type="button" className="btn-outline" onClick={handleReset} style={{ minHeight: 36, padding: '4px 10px', fontSize: 14 }} aria-label="Restart story">
                <RotateCcw size={14} />
              </button>
            </div>
          </div>

          <StoryIllustration illustrationId={simStory.illustrationId} alt={simStory.alt} height={185} />

          {activeScene && (
            <div
              key={`${simStory.id}-active-${simStep}`}
              className="scene-pop"
              style={{
                marginTop: 12,
                padding: '14px 16px',
                borderRadius: 16,
                background: '#ffffff',
                border: `2.5px solid ${subtopic?.color || '#6a3cf0'}`,
                boxShadow: '0 10px 22px -12px rgba(42, 15, 99, 0.25)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 24 }}>{activeScene.propIcon}</span>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: subtopic?.color || '#6a3cf0', textTransform: 'uppercase' }}>
                      {activeScene.stageTag}
                    </div>
                    <div style={{ fontSize: 14.5, fontWeight: 800, color: '#1b1238' }}>
                      {activeScene.propLabel}
                    </div>
                  </div>
                </div>
                <ReadAloudButton text={activeScene.text} muted={muted} label="Read Scene" color={subtopic?.color || '#6a3cf0'} />
              </div>

              <p style={{ fontSize: 19.5, fontWeight: 700, lineHeight: 1.55, color: '#1b1238' }}>
                {renderHighlightedSentence(activeScene.text)}
              </p>
            </div>
          )}

          {/* 4 Visual Storyboard Tiles */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 12 }}>
            {sentences.map((s, idx) => {
              const isCur = idx === simStep;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    stopPlay();
                    stopAudio();
                    setSimStep(idx);
                  }}
                  style={{
                    padding: '8px 6px',
                    borderRadius: 12,
                    border: isCur ? `2px solid ${subtopic?.color || '#6a3cf0'}` : '1.5px solid #e2d8be',
                    background: isCur ? `${subtopic?.color || '#6a3cf0'}16` : '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 2,
                    cursor: 'pointer',
                    transition: 'all 180ms ease',
                  }}
                >
                  <span style={{ fontSize: 20 }}>{s.propIcon}</span>
                  <span style={{ fontSize: 11.5, fontWeight: 800, color: isCur ? (subtopic?.color || '#6a3cf0') : 'var(--color-muted)' }}>
                    Scene {idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* RIGHT: SINGLE CLEAN SCENE SPOTTER SIMULATION (NO MISSION 2 CLUTTER) */}
        <div className="learn-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, borderRadius: 14, background: '#f5f2ff', border: '1px solid #e1d8ff' }}>
            <ReadingMascot mood={sceneStatus === 'correct' ? 'celebrating' : 'happy'} size={60} />
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 800, color: '#6a3cf0', textTransform: 'uppercase' }}>
                Scene {simStep + 1} Spotlight
              </div>
              <div style={{ fontSize: 16.5, fontWeight: 700, color: '#1b1238' }}>
                {activeScene?.propIcon} {activeScene?.stageTag} — {activeScene?.propLabel}
              </div>
            </div>
          </div>

          {mission && (
            <div style={{ padding: 18, borderRadius: 16, background: '#fffcf5', border: '1.5px solid #f3e6c8' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 800, color: '#b45309', textTransform: 'uppercase', marginBottom: 6 }}>
                <Sparkles size={15} /> Spot the Clue Scene
              </div>
              <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 14 }}>{mission.prompt}</div>

              <div className="grid-2" style={{ gap: 10 }}>
                {sentences.map((s, idx) => {
                  const isPicked = pickedSceneIdx === idx;
                  const isRight = isPicked && sceneStatus === 'correct';
                  const isRetry = isPicked && sceneStatus === 'retry';
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleTapSceneMission(idx)}
                      style={{
                        padding: '12px 14px',
                        borderRadius: 14,
                        border: isRight
                          ? '2px solid #1b7f3b'
                          : isRetry
                          ? '2px solid #b45309'
                          : '1.5px solid var(--color-line)',
                        background: isRight ? '#ecfdf5' : isRetry ? '#fffbeb' : '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontSize: 22 }}>{s.propIcon}</span>
                        <div>
                          <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--color-muted)' }}>Scene {idx + 1}</div>
                          <div style={{ fontSize: 14.5, fontWeight: 800, color: '#1b1238' }}>{s.propLabel}</div>
                        </div>
                      </div>
                      {isRight && <CheckCircle2 size={18} color="#1b7f3b" />}
                    </button>
                  );
                })}
              </div>

              <FeedbackBanner
                status={sceneStatus}
                message={
                  sceneStatus === 'correct'
                    ? `Spot on! Scene ${mission.targetIdx + 1} proves it!`
                    : sceneStatus === 'retry'
                    ? mission.hint
                    : ''
                }
              />
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--color-line)', paddingTop: 14 }}>
            <button
              type="button"
              className="btn-main"
              onClick={onGoPracticeTab}
              style={{ backgroundColor: subtopic?.color || '#6a3cf0' }}
            >
              <span>Next Step: Practise (5 Questions)</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
