import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getAutoplayState,
  markAudioUnlocked,
  pauseCurrentAudio,
  playAudioEntry,
  resumeCurrentAudio,
  stopAllAudio,
  subscribeAudioReset,
  subscribeAutoplayState,
} from '../utils/audioCache.js';

export function useAudio({
  muted = false,
  resetKey = '',
  autoPlay = false,
  autoPlayAudioId = '',
  autoPlayText = '',
  autoPlayVoiceRole = 'narrator',
  autoPlayStyle = 'narration',
  onAutoPlayEnd,
} = {}) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'playing' | 'paused' | 'error'
  const [progress, setProgress] = useState(0);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [activeTurn, setActiveTurn] = useState({ index: 0, total: 1, speaker: '' });
  const [voiceMode, setVoiceMode] = useState('elevenlabs-asset');
  const [errorMessage, setErrorMessage] = useState('');
  const [autoplayBlocked, setAutoplayBlocked] = useState(() => getAutoplayState().autoplayBlocked);
  const isMineRef = useRef(false);

  const resetUi = useCallback(() => {
    isMineRef.current = false;
    setStatus('idle');
    setProgress(0);
  }, []);

  useEffect(() => {
    return subscribeAudioReset(() => {
      if (isMineRef.current) resetUi();
    });
  }, [resetUi]);

  useEffect(() => {
    return subscribeAutoplayState((state) => {
      setAutoplayBlocked(state.autoplayBlocked);
    });
  }, []);

  const stop = useCallback(() => {
    if (isMineRef.current) stopAllAudio();
    resetUi();
  }, [resetUi]);

  const pause = useCallback(() => {
    if (isMineRef.current && status === 'playing') {
      pauseCurrentAudio();
      setStatus('paused');
    }
  }, [status]);

  const resume = useCallback(() => {
    if (isMineRef.current && status === 'paused') {
      markAudioUnlocked();
      resumeCurrentAudio();
      setStatus('playing');
    }
  }, [status]);

  const play = useCallback(
    (textOrEmpty = '', options = {}) => {
      if (muted) {
        setErrorMessage('Sound is muted. Turn Sound On in the top bar to listen.');
        return;
      }

      setErrorMessage('');
      setProgress(0);
      stopAllAudio();
      isMineRef.current = true;
      setStatus('loading');
      setHasPlayed(true);

      playAudioEntry({
        audioId: options.audioId || '',
        text: textOrEmpty,
        muted,
        isUserGesture: Boolean(options.isUserGesture),
        style: options.style || 'narration',
        voiceRole: options.voiceRole || 'narrator',
        pauseMs: options.pauseMs ?? 340,
        onLoading: (loading) => {
          if (!isMineRef.current) return;
          setStatus(loading ? 'loading' : 'playing');
        },
        onModeChange: (mode) => {
          if (isMineRef.current) setVoiceMode(mode);
        },
        onTurnChange: (index, total, speaker) => {
          if (isMineRef.current) setActiveTurn({ index, total, speaker });
        },
        onProgress: (pct) => {
          if (isMineRef.current) setProgress(pct);
        },
        onAutoplayBlocked: () => {
          if (!isMineRef.current) return;
          isMineRef.current = false;
          setStatus('idle');
          setHasPlayed(false);
          setProgress(0);
          setAutoplayBlocked(true);
        },
        onError: (msg) => {
          if (!isMineRef.current) return;
          isMineRef.current = false;
          setStatus('error');
          setErrorMessage(msg);
        },
        onEnd: () => {
          if (!isMineRef.current) return;
          isMineRef.current = false;
          setStatus((prev) => (prev === 'error' ? 'error' : 'idle'));
          setProgress(100);
          if (options.onEnd) options.onEnd();
        },
      });
    },
    [muted]
  );

  // Stop active audio cleanly when resetKey changes or component unmounts
  useEffect(() => {
    setHasPlayed(false);
    setErrorMessage('');
    setActiveTurn({ index: 0, total: 1, speaker: '' });
    if (isMineRef.current) {
      stopAllAudio();
    }
    return () => {
      if (isMineRef.current) {
        stopAllAudio();
      }
    };
  }, [resetKey]);

  // StrictMode-safe automatic playback when active view/question changes
  useEffect(() => {
    if (!autoPlay || muted) return undefined;
    if (!autoPlayAudioId && !autoPlayText) return undefined;

    const timer = setTimeout(() => {
      play(autoPlayText, {
        audioId: autoPlayAudioId,
        voiceRole: autoPlayVoiceRole,
        style: autoPlayStyle,
        isUserGesture: false,
        onEnd: onAutoPlayEnd,
      });
    }, 80);

    return () => {
      clearTimeout(timer);
    };
  }, [autoPlay, muted, resetKey, autoPlayAudioId, autoPlayText]);

  return {
    status,
    isLoading: status === 'loading',
    isPlaying: status === 'playing',
    isPaused: status === 'paused',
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
  };
}
