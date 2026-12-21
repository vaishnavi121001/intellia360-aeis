// Central manifest for ElevenLabs MP3 narration (12-lesson grammar module).
export const STAGE_AUDIO = {
  welcome: {
    file: './audio/guide-welcome.mp3',
    text: 'Hello Explorer! I am Pip the Owl. Join me to master all twelve English grammar lessons step by step!',
  },
  overview: {
    file: './audio/guide-overview.mp3',
    text: 'Here are your twelve English grammar lessons: Noun, Pronoun, Verb, Adjective, Adverb, Articles, Preposition, Conjunction, Tenses, Sentences, Subject and Predicate, and Punctuation. Tap any topic to start!',
  },
  lessons: {
    file: './audio/guide-lessons.mp3',
    text: 'Choose any grammar lesson card below. Inside each lesson, learn the introduction, rules, simple examples, common mistakes, interactive mini-lab, quick check, and summary!',
  },
  practice: {
    file: './audio/guide-practice.mp3',
    text: 'Welcome to Exam Practise! Pick any of the twelve practice sets. Each set has five guided questions with voice hints and clear explanations.',
  },
  quiz: {
    file: './audio/guide-quiz.mp3',
    text: 'Welcome to the English Grammar Exam! Answer twelve questions covering all twelve lessons. There are no hints during the exam.',
  },
  results: {
    file: './audio/guide-results.mp3',
    text: 'Well done for completing the exam! Review your mastery bars by topic and check every explanation below.',
  },
  finish: {
    file: './audio/guide-finish.mp3',
    text: 'Congratulations! You completed all twelve English grammar lessons and earned your Intellia360 Mastery Badge!',
  },
};

export function lessonAudioPath(lessonId) {
  return `./audio/lessons/${lessonId}.mp3`;
}

export function worldIntroAudioPath(worldId) {
  return `./audio/worlds/${worldId}-intro.mp3`;
}

export function questionAudioPath(questionId) {
  return `./audio/questions/${questionId}.mp3`;
}

export function hintAudioPath(questionId) {
  return `./audio/hints/${questionId}-hint.mp3`;
}

export function formatForSpeech(rawText) {
  return String(rawText ?? '')
    .replace(/___/g, 'blank')
    .replace(/—/g, ', ')
    .replace(/…/g, ' ')
    .replace(/\|/g, ' ')
    .replace(/→/g, ' becomes ')
    .replace(/\bNOT\b/g, 'not')
    .replace(/&/g, ' and ')
    .replace(/\s+/g, ' ')
    .trim();
}
