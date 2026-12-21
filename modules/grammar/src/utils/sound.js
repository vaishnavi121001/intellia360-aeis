// Zero-overlap single-channel audio controller with strict skip cancellation.
let audioCtx = null;
let currentAudio = null;
let currentUrl = null;
let playbackToken = 0;
let isPlaying = false;
const listeners = new Set();

function emit(playing, url = null) {
  isPlaying = playing;
  currentUrl = playing ? url : null;
  for (const fn of listeners) {
    try {
      fn({ playing: isPlaying, url: currentUrl });
    } catch {
      // ignore
    }
  }
}

export function subscribeAudioState(fn) {
  listeners.add(fn);
  fn({ playing: isPlaying, url: currentUrl });
  return () => listeners.delete(fn);
}

export function stopNarration() {
  playbackToken += 1;
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // ignore
  }
  if (currentAudio) {
    try {
      currentAudio.onended = null;
      currentAudio.onerror = null;
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio.src = '';
    } catch {
      // ignore
    }
    currentAudio = null;
  }
  if (isPlaying || currentUrl) emit(false, null);
}

export function playNarration(url, enabled) {
  stopNarration();
  if (!enabled || !url || typeof window === 'undefined' || typeof Audio === 'undefined') return;
  const token = playbackToken;
  const audio = new Audio();
  audio.preload = 'auto';
  audio.src = url;
  currentAudio = audio;
  emit(true, url);

  audio.onended = () => {
    if (token !== playbackToken) return;
    currentAudio = null;
    emit(false, null);
  };
  audio.onerror = () => {
    if (token !== playbackToken) return;
    currentAudio = null;
    emit(false, null);
  };

  const p = audio.play();
  if (p && typeof p.catch === 'function') {
    p.catch(() => {
      if (token !== playbackToken) return;
      currentAudio = null;
      emit(false, null);
    });
  }
}

function getCtx() {
  try {
    if (typeof window === 'undefined') return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  } catch {
    return null;
  }
}

function tone(freq, offset, dur, gainPeak = 0.045, type = 'sine') {
  const ctx = getCtx();
  if (!ctx) return;
  try {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, ctx.currentTime + offset);
    g.gain.setValueAtTime(0.0001, ctx.currentTime + offset);
    g.gain.exponentialRampToValueAtTime(gainPeak, ctx.currentTime + offset + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + offset + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(ctx.currentTime + offset);
    o.stop(ctx.currentTime + offset + dur + 0.02);
  } catch {
    // ignore
  }
}

export function playSound(kind, enabled) {
  if (!enabled) return;
  if (kind === 'tap') tone(520, 0, 0.06, 0.03, 'triangle');
  else if (kind === 'correct') {
    tone(523.25, 0, 0.12, 0.05);
    tone(659.25, 0.08, 0.13, 0.05);
    tone(783.99, 0.16, 0.18, 0.05);
  } else if (kind === 'retry') {
    tone(320, 0, 0.1, 0.04, 'triangle');
    tone(280, 0.09, 0.12, 0.04, 'triangle');
  } else if (kind === 'celebrate') {
    tone(523.25, 0, 0.12, 0.06);
    tone(659.25, 0.1, 0.12, 0.06);
    tone(783.99, 0.2, 0.12, 0.06);
    tone(1046.5, 0.3, 0.28, 0.065);
  }
}
