import { AUDIO_MANIFEST } from '../data/audioManifest.js';

/**
 * Centralized Audio Playback Engine:
 * 1. Loads pre-generated MP3 assets from public/audio/... via AUDIO_MANIFEST first.
 * 2. Falls back to /api/elevenlabs dynamic synthesis (with memory caching & request deduplication).
 * 3. Emergency browser SpeechSynthesis fallback only if both pre-generated MP3 and API are unavailable.
 * 4. Supports Play, Pause, Resume, Replay, Stop, multi-speaker turns, timeout guards,
 *    browser autoplay detection, and stale request cancellation.
 */

const clipCache = new Map();
const staticAvailabilityCache = new Map();
const inflightRequests = new Map();

let activeToken = null;
let activeAudioEl = null;
let activeTimeout = null;
let isPausedState = false;
let pauseResolver = null;
let apiDisabled = false;
let audioUnlocked = false;
let autoplayBlockedState = false;

const stopListeners = new Set();
const autoplayListeners = new Set();

export function subscribeAudioReset(listener) {
  stopListeners.add(listener);
  return () => stopListeners.delete(listener);
}

export function subscribeAutoplayState(listener) {
  autoplayListeners.add(listener);
  return () => autoplayListeners.delete(listener);
}

function notifyStopListeners() {
  for (const listener of stopListeners) {
    try {
      listener();
    } catch {
      // Ignore listener errors
    }
  }
}

function notifyAutoplayListeners() {
  const snapshot = { audioUnlocked, autoplayBlocked: autoplayBlockedState };
  for (const listener of autoplayListeners) {
    try {
      listener(snapshot);
    } catch {
      // Ignore listener errors
    }
  }
}

export function getAutoplayState() {
  return { audioUnlocked, autoplayBlocked: autoplayBlockedState };
}

export function markAudioUnlocked() {
  if (!audioUnlocked || autoplayBlockedState) {
    audioUnlocked = true;
    autoplayBlockedState = false;
    notifyAutoplayListeners();
  }
}

function markAutoplayBlocked() {
  autoplayBlockedState = true;
  notifyAutoplayListeners();
}

function resolveAssetUrl(path) {
  const base = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  return `${cleanBase}${String(path).replace(/^\//, '')}`;
}

export function stopAllAudio() {
  activeToken = null;
  isPausedState = false;
  if (pauseResolver) {
    const fn = pauseResolver;
    pauseResolver = null;
    fn();
  }
  if (activeTimeout) {
    clearTimeout(activeTimeout);
    activeTimeout = null;
  }
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
      activeAudioEl.ontimeupdate = null;
    } catch {
      // Ignore
    }
    activeAudioEl = null;
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
  notifyStopListeners();
}

export function pauseCurrentAudio() {
  isPausedState = true;
  if (activeAudioEl && !activeAudioEl.paused) {
    try {
      activeAudioEl.pause();
    } catch {
      // Ignore
    }
  }
  if (typeof window !== 'undefined' && window.speechSynthesis && window.speechSynthesis.speaking) {
    try {
      window.speechSynthesis.pause();
    } catch {
      // Ignore
    }
  }
}

export function resumeCurrentAudio() {
  isPausedState = false;
  if (pauseResolver) {
    const fn = pauseResolver;
    pauseResolver = null;
    fn();
  }
  if (activeAudioEl && activeAudioEl.paused) {
    activeAudioEl
      .play()
      .then(() => markAudioUnlocked())
      .catch(() => {});
  }
  if (typeof window !== 'undefined' && window.speechSynthesis && window.speechSynthesis.paused) {
    try {
      window.speechSynthesis.resume();
    } catch {
      // Ignore
    }
  }
}

async function checkStaticAudioExists(relFile) {
  if (!relFile) return null;
  if (staticAvailabilityCache.has(relFile)) {
    return staticAvailabilityCache.get(relFile);
  }
  const url = resolveAssetUrl(relFile);
  try {
    const res = await fetch(url, {
      method: 'HEAD',
      signal: typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined,
    });
    const ct = res.headers.get('content-type') || '';
    const isAudio = res.ok && (ct.includes('audio') || ct.includes('octet-stream') || !ct.includes('text/html'));
    const validUrl = isAudio ? url : null;
    staticAvailabilityCache.set(relFile, validUrl);
    return validUrl;
  } catch {
    return null;
  }
}

async function fetchDynamicElevenLabsClip({ text, style = 'narration', voiceRole = 'narrator' }) {
  const cleanText = String(text || '').trim();
  if (!cleanText || apiDisabled) return null;

  const key = `${voiceRole}|${style}|${cleanText}`;
  if (clipCache.has(key)) return clipCache.get(key);
  if (inflightRequests.has(key)) return inflightRequests.get(key);

  const reqPromise = (async () => {
    try {
      const res = await fetch(resolveAssetUrl('api/elevenlabs'), {
        method: 'POST',
        signal: typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleanText, style, voiceRole }),
      });
      if (res.ok) {
        const blob = await res.blob();
        const objUrl = URL.createObjectURL(blob);
        clipCache.set(key, objUrl);
        return objUrl;
      }
      if ([401, 403, 404, 503].includes(res.status)) {
        apiDisabled = true;
      }
      return null;
    } catch {
      return null;
    } finally {
      inflightRequests.delete(key);
    }
  })();

  inflightRequests.set(key, reqPromise);
  return reqPromise;
}

async function waitIfPaused(token) {
  while (isPausedState && activeToken === token) {
    await new Promise((resolve) => {
      pauseResolver = resolve;
    });
  }
  return activeToken === token;
}

function waitPause(ms, token) {
  return new Promise((resolve) => {
    activeTimeout = setTimeout(() => {
      activeTimeout = null;
      resolve(activeToken === token);
    }, ms);
  });
}

function playAudioUrl(url, token, { onProgress } = {}) {
  return new Promise((resolve, reject) => {
    if (activeToken !== token) {
      resolve(false);
      return;
    }
    const audio = new Audio(url);
    activeAudioEl = audio;
    let settled = false;

    const loadTimer = setTimeout(() => {
      if (!settled && activeAudioEl === audio && audio.readyState < 2) {
        settled = true;
        if (activeAudioEl === audio) activeAudioEl = null;
        reject(new Error('Audio took too long to load. Tap Retry to play again.'));
      }
    }, 10000);

    const cleanup = () => {
      clearTimeout(loadTimer);
    };

    audio.ontimeupdate = () => {
      if (activeToken === token && audio.duration > 0 && onProgress) {
        onProgress(Math.min(1, audio.currentTime / audio.duration));
      }
    };
    audio.onended = () => {
      cleanup();
      if (settled) return;
      settled = true;
      if (activeAudioEl === audio) activeAudioEl = null;
      resolve(activeToken === token);
    };
    audio.onerror = () => {
      cleanup();
      if (settled) return;
      settled = true;
      if (activeAudioEl === audio) activeAudioEl = null;
      reject(new Error('Audio clip could not be played.'));
    };

    audio
      .play()
      .then(() => {
        markAudioUnlocked();
      })
      .catch((err) => {
        cleanup();
        if (settled) return;
        settled = true;
        if (activeAudioEl === audio) activeAudioEl = null;
        if (err && err.name === 'NotAllowedError') {
          const blockedErr = new Error('AUTOPLAY_BLOCKED');
          blockedErr.code = 'AUTOPLAY_BLOCKED';
          reject(blockedErr);
          return;
        }
        reject(err);
      });
  });
}

function speakEmergencyFallback(text, voiceRole, token, { onProgress } = {}) {
  return new Promise((resolve, reject) => {
    if (activeToken !== token) {
      resolve(false);
      return;
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      reject(new Error('Audio file not available right now.'));
      return;
    }

    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const english = voices.filter((v) => /^en/i.test(v.lang));
    if (voiceRole === 'speakerB' || voiceRole === 'announcer') {
      const v = english.find((x) => /david|daniel|ryan|george|liam|male/i.test(x.name)) || english[1];
      if (v) utter.voice = v;
      utter.pitch = 0.94;
    } else {
      const v = english.find((x) => /alice|libby|aria|jenny|samantha|zira|female/i.test(x.name)) || english[0];
      if (v) utter.voice = v;
      utter.pitch = 1.04;
    }
    utter.lang = 'en-GB';
    utter.rate = 0.92;

    const estMs = Math.max(1200, text.split(/\s+/).length * 420);
    const startTime = Date.now();
    const timer = setInterval(() => {
      if (activeToken !== token) {
        clearInterval(timer);
        return;
      }
      if (!isPausedState && onProgress) {
        onProgress(Math.min(0.95, (Date.now() - startTime) / estMs));
      }
    }, 150);

    utter.onend = () => {
      clearInterval(timer);
      if (onProgress) onProgress(1);
      resolve(activeToken === token);
    };
    utter.onerror = (ev) => {
      clearInterval(timer);
      if (ev?.error === 'not-allowed') {
        const blockedErr = new Error('AUTOPLAY_BLOCKED');
        blockedErr.code = 'AUTOPLAY_BLOCKED';
        reject(blockedErr);
        return;
      }
      reject(new Error('Audio playback failed. Please tap Retry.'));
    };

    try {
      window.speechSynthesis.speak(utter);
    } catch (err) {
      clearInterval(timer);
      reject(err);
    }
  });
}

export async function playAudioEntry({
  audioId = '',
  text = '',
  muted = false,
  isUserGesture = false,
  style = 'narration',
  voiceRole = 'narrator',
  pauseMs = 340,
  onLoading,
  onModeChange,
  onTurnChange,
  onProgress,
  onAutoplayBlocked,
  onError,
  onEnd,
} = {}) {
  if (isUserGesture) {
    markAudioUnlocked();
  }

  stopAllAudio();

  if (muted) {
    if (onEnd) onEnd();
    return;
  }

  const manifestEntry = audioId ? AUDIO_MANIFEST[audioId] : null;
  const turns = manifestEntry
    ? manifestEntry.turns
    : Array.isArray(text)
    ? text
    : [{ speaker: '', voiceRole, style, text: String(text || '').trim() }].filter((t) => t.text);

  if (!turns || turns.length === 0) {
    if (onEnd) onEnd();
    return;
  }

  const token = Symbol('audioEntry');
  activeToken = token;
  isPausedState = false;

  try {
    if (onLoading) onLoading(true);
    const resolvedTurns = [];
    let mode = 'elevenlabs-asset';

    for (const turn of turns) {
      let url = await checkStaticAudioExists(turn.file);
      if (activeToken !== token) return;
      if (!url) {
        url = await fetchDynamicElevenLabsClip({
          text: turn.text,
          style: turn.style || style,
          voiceRole: turn.voiceRole || voiceRole,
        });
        if (activeToken !== token) return;
        mode = url ? 'elevenlabs-live' : 'fallback';
      }
      resolvedTurns.push({ ...turn, url });
    }

    if (onLoading) onLoading(false);
    if (onModeChange) onModeChange(mode);

    for (let i = 0; i < resolvedTurns.length; i += 1) {
      const stillActive = await waitIfPaused(token);
      if (!stillActive) return;

      const turn = resolvedTurns[i];
      if (onTurnChange) onTurnChange(i, resolvedTurns.length, turn.speaker || '');

      const turnProgress = (fraction) => {
        if (onProgress) {
          onProgress(Math.round(((i + fraction) / resolvedTurns.length) * 100));
        }
      };

      if (turn.url) {
        await playAudioUrl(turn.url, token, { onProgress: turnProgress });
      } else {
        await speakEmergencyFallback(turn.text, turn.voiceRole || voiceRole, token, {
          onProgress: turnProgress,
        });
      }

      if (activeToken !== token) return;
      if (i < resolvedTurns.length - 1) {
        const ok = await waitPause(pauseMs, token);
        if (!ok) return;
      }
    }

    if (activeToken === token) {
      if (onProgress) onProgress(100);
      activeToken = null;
      if (onEnd) onEnd();
    }
  } catch (err) {
    if (onLoading) onLoading(false);
    if (activeToken === token) {
      activeToken = null;
      if (err?.code === 'AUTOPLAY_BLOCKED' || err?.message === 'AUTOPLAY_BLOCKED') {
        markAutoplayBlocked();
        if (onAutoplayBlocked) onAutoplayBlocked();
        return;
      }
      if (onError) onError(err?.message || 'Unable to play audio right now.');
      if (onEnd) onEnd();
    }
  }
}
