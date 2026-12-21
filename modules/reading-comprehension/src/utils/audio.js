import { audioMap } from './audioMap.js';
import { toSpokenText } from './spokenText.js';

let activeAudio = null;
let activePlayId = null;
let proxyDisabled = false;
const clipCache = new Map();

export const RIGHT_VOICE_PHRASE = 'Well done! That answer is right!';
export const WRONG_VOICE_PHRASE = 'Not quite right yet. Try again and check the clue!';

export function resolveAssetUrl(path) {
  const base = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  return `${cleanBase}${String(path).replace(/^\//, '')}`;
}

export function stopAudio() {
  activePlayId = null;
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {}
    activeAudio = null;
  }
}

async function fetchNarrationUrl(text, style = 'statement') {
  if (!text) return null;
  const spoken = toSpokenText(text);
  if (audioMap[text] || audioMap[spoken]) {
    return resolveAssetUrl(audioMap[text] || audioMap[spoken]);
  }
  if (proxyDisabled) return null;

  const key = `${style}|${spoken}`;
  if (clipCache.has(key)) return clipCache.get(key);

  try {
    const res = await fetch(resolveAssetUrl('api/elevenlabs'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: spoken, style }),
    });
    if (res.ok) {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      clipCache.set(key, url);
      return url;
    }
    if (res.status === 401 || res.status === 403 || res.status === 404 || res.status === 503) {
      proxyDisabled = true;
    }
  } catch {
    // Graceful fallback below
  }
  return null;
}

/**
 * Play spoken narration on user interaction (lesson change, scene step, button tap, or answer pick).
 * Uses pre-generated Alice MP3s first, then /api/elevenlabs, then browser SpeechSynthesis fallback.
 */
export async function playOnTap(text, { muted = false, style = 'statement', onEnd, onError } = {}) {
  stopAudio();
  if (muted || !text) {
    if (onEnd) onEnd();
    return;
  }

  const token = Symbol('tapPlay');
  activePlayId = token;

  try {
    const url = await fetchNarrationUrl(text, style);
    if (activePlayId !== token) return;

    if (url) {
      const audio = new Audio(url);
      activeAudio = audio;
      audio.onended = () => {
        if (activeAudio === audio) activeAudio = null;
        if (onEnd) onEnd();
      };
      audio.onerror = () => {
        if (activeAudio === audio) activeAudio = null;
        if (onError) onError('Audio clip could not be played.');
        if (onEnd) onEnd();
      };
      await audio.play();
      return;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(toSpokenText(text));
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const female = voices.find((v) => /alice|natural|aria|jenny|samantha|zira|uk english female/i.test(v.name));
      if (female) utter.voice = female;
      utter.lang = 'en-GB';
      utter.rate = 0.96;
      utter.pitch = 1.05;
      utter.onend = () => {
        if (onEnd) onEnd();
      };
      utter.onerror = () => {
        if (onEnd) onEnd();
      };
      window.speechSynthesis.speak(utter);
      return;
    }
  } catch {
    if (onError) onError('Audio could not start.');
  }
  if (onEnd) onEnd();
}

/**
 * Instant spoken feedback whenever a learner selects a right or wrong answer.
 */
export function speakRightWrong(isCorrect, muted = false, detailText = '') {
  if (muted) return;
  const line = isCorrect
    ? detailText
      ? `${RIGHT_VOICE_PHRASE} ${detailText}`
      : RIGHT_VOICE_PHRASE
    : detailText || WRONG_VOICE_PHRASE;
  playOnTap(line, {
    muted,
    style: isCorrect ? 'celebration' : 'encouragement',
  });
}
