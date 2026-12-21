import React, { useState } from 'react';
import {
  AlertCircle,
  FileText,
  Headphones,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import { useAudio } from '../../hooks/useAudio.js';
import { AUDIO_MANIFEST } from '../../data/audioManifest.js';
import ProgressBar from '../ProgressBar.jsx';

/**
 * Reusable Listening AudioPlayer with Play, Pause/Resume, Replay, Stop,
 * optional automatic playback on mount/question change, Progress Bar,
 * Speaker Turn Indicator, Loading & Error Recovery.
 * Transcript stays hidden until revealTranscript={true}.
 */
export default function AudioPlayer({
  audioId,
  title = 'Listening Audio',
  subtitle = 'Tap Play to listen carefully.',
  muted = false,
  autoPlay = false,
  resetKey = '',
  accentColor = '#6a3cf0',
  revealTranscript = false,
  onPlayed,
  onPlayingChange,
}) {
  const [showTranscript, setShowTranscript] = useState(false);

  const {
    isLoading,
    isPlaying,
    isPaused,
    hasPlayed,
    progress,
    activeTurn,
    voiceMode,
    errorMessage,
    autoplayBlocked,
    play,
    pause,
    resume,
    stop,
  } = useAudio({
    muted,
    resetKey: `${audioId}-${resetKey}`,
    autoPlay,
    autoPlayAudioId: audioId,
    onAutoPlayEnd: () => {
      if (onPlayingChange) onPlayingChange(false);
      if (onPlayed) onPlayed();
    },
  });

  const entry = AUDIO_MANIFEST[audioId];
  const turns = entry?.turns || [];

  const handlePlayOrReplay = () => {
    if (onPlayingChange) onPlayingChange(true);
    play('', {
      audioId,
      isUserGesture: true,
      onEnd: () => {
        if (onPlayingChange) onPlayingChange(false);
        if (onPlayed) onPlayed();
      },
    });
  };

  const handleStop = () => {
    stop();
    if (onPlayingChange) onPlayingChange(false);
  };

  const handlePause = () => {
    pause();
    if (onPlayingChange) onPlayingChange(false);
  };

  const handleResume = () => {
    resume();
    if (onPlayingChange) onPlayingChange(true);
  };

  return (
    <div className="audio-card" style={{ borderColor: `${accentColor}40` }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              background: `${accentColor}18`,
              color: accentColor,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
            aria-hidden="true"
          >
            <Headphones size={22} />
          </span>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16.5, color: 'var(--color-ink)' }}>{title}</div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--color-muted)' }}>{subtitle}</div>
          </div>
        </div>

        <span
          style={{
            fontSize: 12,
            fontWeight: 800,
            padding: '4px 10px',
            borderRadius: 999,
            background: voiceMode === 'fallback' ? '#fffbeb' : '#f3efff',
            color: voiceMode === 'fallback' ? '#92400e' : '#5228d6',
            border: `1px solid ${voiceMode === 'fallback' ? '#fde68a' : '#ddd6fe'}`,
          }}
        >
          {voiceMode === 'elevenlabs-asset'
            ? 'Studio Voice Ready'
            : voiceMode === 'elevenlabs-live'
            ? 'ElevenLabs Voice'
            : 'Voice Fallback'}
        </span>
      </div>

      {/* Autoplay Prompt if Browser Blocked First Sound */}
      {autoplayBlocked && !muted && !isPlaying && !isLoading && (
        <div
          style={{
            marginBottom: 10,
            padding: '10px 14px',
            borderRadius: 14,
            background: '#fffbeb',
            border: '1.5px solid #fcd34d',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            flexWrap: 'wrap',
          }}
        >
          <span style={{ fontSize: 14.5, fontWeight: 700, color: '#78350f' }}>
            Tap Enable Sound to hear audio automatically!
          </span>
          <button
            type="button"
            className="btn-accent"
            onClick={handlePlayOrReplay}
            style={{ minHeight: 42, padding: '6px 14px', fontSize: 14 }}
          >
            <Volume2 size={16} /> Enable Sound
          </button>
        </div>
      )}

      {/* Audio Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
        {!isPlaying && !isPaused && !isLoading && (
          <button
            type="button"
            className="btn-main"
            onClick={handlePlayOrReplay}
            disabled={muted}
            style={{
              background: muted ? '#94a3b8' : accentColor,
              minHeight: 48,
              padding: '10px 20px',
              boxShadow: 'none',
            }}
          >
            {hasPlayed ? <RotateCcw size={17} /> : <Play size={17} fill="currentColor" />}
            <span>{muted ? 'Sound Off' : hasPlayed ? 'Replay Audio' : 'Play Audio'}</span>
          </button>
        )}

        {isLoading && (
          <button
            type="button"
            className="btn-outline"
            onClick={handleStop}
            style={{ minHeight: 48, borderColor: accentColor, color: accentColor }}
          >
            <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
            <span>Loading audio...</span>
          </button>
        )}

        {isPlaying && (
          <>
            <button
              type="button"
              className="btn-outline"
              onClick={handlePause}
              style={{ minHeight: 48, borderColor: accentColor, color: accentColor }}
            >
              <Pause size={16} />
              <span>Pause</span>
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={handleStop}
              style={{ minHeight: 48, borderColor: '#b45309', color: '#b45309' }}
            >
              <Square size={14} fill="currentColor" />
              <span>Stop</span>
            </button>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, height: 26, paddingLeft: 4 }} aria-hidden="true">
              <span className="audio-wave-bar" style={{ animationDelay: '0ms', background: accentColor }} />
              <span className="audio-wave-bar" style={{ animationDelay: '150ms', background: accentColor }} />
              <span className="audio-wave-bar" style={{ animationDelay: '300ms', background: accentColor }} />
              <span className="audio-wave-bar" style={{ animationDelay: '450ms', background: accentColor }} />
            </div>
          </>
        )}

        {isPaused && (
          <>
            <button
              type="button"
              className="btn-main"
              onClick={handleResume}
              style={{ minHeight: 48, background: accentColor, boxShadow: 'none' }}
            >
              <Play size={17} fill="currentColor" />
              <span>Resume</span>
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={handlePlayOrReplay}
              style={{ minHeight: 48 }}
            >
              <RotateCcw size={16} />
              <span>Replay</span>
            </button>
          </>
        )}

        {hasPlayed && !isLoading && !isPlaying && !isPaused && (
          <span style={{ fontSize: 13.5, fontWeight: 700, color: '#1b7f3b' }}>
            ✓ Listened — replay anytime
          </span>
        )}
      </div>

      {/* Progress Indicator */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <ProgressBar
          value={isPlaying || isPaused ? progress : hasPlayed ? 100 : 0}
          color={accentColor}
          label="Audio playback progress"
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700, color: 'var(--color-muted)' }}>
          <span>
            {isPlaying && activeTurn.speaker
              ? `Speaking: ${activeTurn.speaker} (${activeTurn.index + 1}/${activeTurn.total})`
              : isPlaying
              ? 'Listening in progress...'
              : isPaused
              ? 'Paused'
              : isLoading
              ? 'Preparing voice...'
              : hasPlayed
              ? 'Finished listening'
              : 'Press Play Audio to listen'}
          </span>
          <span>{isPlaying || isPaused ? `${progress}%` : hasPlayed ? '100%' : '0%'}</span>
        </div>
      </div>

      {errorMessage && (
        <div className="feedback-panel is-retry" style={{ marginTop: 12 }}>
          <AlertCircle size={20} color="#b45309" style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800 }}>Audio could not play</div>
            <div style={{ fontSize: 14.5, marginBottom: 8 }}>{errorMessage}</div>
            {!muted && (
              <button type="button" className="btn-outline" onClick={handlePlayOrReplay} style={{ minHeight: 48, fontSize: 14.5 }}>
                <RotateCcw size={15} /> Retry Audio
              </button>
            )}
          </div>
        </div>
      )}

      {/* Transcript shown ONLY after answering */}
      {revealTranscript && turns.length > 0 && (
        <div style={{ marginTop: 12, borderTop: '1px solid var(--color-line)', paddingTop: 10 }}>
          <button
            type="button"
            className="btn-outline"
            onClick={() => setShowTranscript((v) => !v)}
            style={{ minHeight: 44, padding: '6px 14px', fontSize: 14 }}
          >
            <FileText size={15} /> {showTranscript ? 'Hide Transcript' : 'Show What Was Said'}
          </button>
          {showTranscript && (
            <div
              style={{
                marginTop: 8,
                padding: 12,
                borderRadius: 12,
                background: 'var(--color-cream)',
                border: '1.5px solid var(--color-warm-border)',
                fontSize: 15.5,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              {turns.map((t, idx) => (
                <div key={idx}>
                  {t.speaker && t.speaker !== 'Narrator' && (
                    <strong style={{ color: accentColor }}>{t.speaker}: </strong>
                  )}
                  <span>{t.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
