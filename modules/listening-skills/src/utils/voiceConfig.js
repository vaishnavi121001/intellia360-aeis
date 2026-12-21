export const DEFAULT_VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice (clear, warm educator voice)
export const DEFAULT_MODEL_ID = 'eleven_multilingual_v2';

// Distinct public premade ElevenLabs voices for Pip the Owl and multi-speaker dialogues
export const ROLE_VOICE_IDS = {
  narrator: DEFAULT_VOICE_ID,
  owl: DEFAULT_VOICE_ID,
  speakerA: DEFAULT_VOICE_ID,
  speakerB: 'TX3LPaxmHKxFdv7VOQHJ', // Liam
  speakerC: 'EXAVITQu4vr4xnSDxMaL', // Sarah
  announcer: 'onwK4e9ZLuTAKqWW03F9', // Daniel
};

export const VOICE_SETTINGS = {
  instruction: { stability: 0.56, similarity_boost: 0.8, style: 0.18, use_speaker_boost: true },
  narration: { stability: 0.58, similarity_boost: 0.8, style: 0.15, use_speaker_boost: true },
  dialogueA: { stability: 0.52, similarity_boost: 0.78, style: 0.24, use_speaker_boost: true },
  dialogueB: { stability: 0.52, similarity_boost: 0.78, style: 0.24, use_speaker_boost: true },
  announcement: { stability: 0.62, similarity_boost: 0.82, style: 0.14, use_speaker_boost: true },
  celebration: { stability: 0.45, similarity_boost: 0.78, style: 0.34, use_speaker_boost: true },
  encouragement: { stability: 0.5, similarity_boost: 0.78, style: 0.26, use_speaker_boost: true },
  question: { stability: 0.54, similarity_boost: 0.8, style: 0.2, use_speaker_boost: true },
};
