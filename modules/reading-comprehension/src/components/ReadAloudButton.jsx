import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Square, RotateCcw } from 'lucide-react';
import { playOnTap, stopAudio } from '../utils/audio.js';

/**
 * ReadAloud button that never cancels voice triggered by parent navigation clicks on mount.
 */
export default function ReadAloudButton({
  text,
  muted = false,
  label = 'Read aloud',
  style = 'statement',
  color = '#6a3cf0',
}) {
  const [playing, setPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [errorNote, setErrorNote] = useState('');
  const playingRef = useRef(false);

  useEffect(() => {
    setPlaying(false);
    setHasPlayed(false);
    setErrorNote('');
    return () => {
      if (playingRef.current) {
        stopAudio();
        playingRef.current = false;
      }
    };
  }, [text]);

  const handleToggle = () => {
    setErrorNote('');
    if (playing) {
      stopAudio();
      playingRef.current = false;
      setPlaying(false);
      return;
    }
    playingRef.current = true;
    setPlaying(true);
    setHasPlayed(true);
    playOnTap(text, {
      muted,
      style,
      onEnd: () => {
        playingRef.current = false;
        setPlaying(false);
      },
      onError: (msg) => {
        playingRef.current = false;
        setPlaying(false);
        setErrorNote(msg);
      },
    });
  };

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
      <button
        type="button"
        onClick={handleToggle}
        disabled={muted}
        aria-label={playing ? 'Stop reading' : label}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          minHeight: 40,
          padding: '6px 14px',
          borderRadius: 999,
          border: `1.5px solid ${muted ? '#cbd5e1' : color}`,
          background: playing ? color : '#ffffff',
          color: muted ? '#64748b' : playing ? '#ffffff' : color,
          fontSize: 14,
          fontWeight: 700,
          cursor: muted ? 'not-allowed' : 'pointer',
        }}
      >
        {playing ? (
          <>
            <Square size={13} fill="currentColor" /> Stop
          </>
        ) : hasPlayed ? (
          <>
            <RotateCcw size={14} /> Play again
          </>
        ) : (
          <>
            <Volume2 size={15} /> {muted ? 'Muted' : label}
          </>
        )}
      </button>
      {errorNote && (
        <span style={{ fontSize: 13, color: '#b45309', fontWeight: 700 }}>{errorNote}</span>
      )}
    </div>
  );
}
