import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildShuffledOptionsMap,
  checkAnswer,
  createEmptyAnswersMap,
  scoreAssessment,
} from './quizLogic';
import { ASSESSMENT_ITEMS } from '../data/assessmentData';
import { PRACTICE_ITEMS, PRACTICE_WORLDS } from '../data/practiceData';
import { LESSONS } from '../data/lessonsData';
import { STAGE_AUDIO } from '../data/audioManifest';

describe('Grammar Explorer quizLogic', () => {
  it('scores a perfect 12/12 exam across all 12 lessons', () => {
    const answers = {};
    ASSESSMENT_ITEMS.forEach((q) => {
      answers[q.id] = q.answer;
    });
    const res = scoreAssessment(ASSESSMENT_ITEMS, answers);
    expect(res.total).toBe(12);
    expect(res.correct).toBe(12);
    expect(res.wrong).toBe(0);
    expect(res.percentage).toBe(100);
    expect(Object.keys(res.byTopic)).toHaveLength(12);
  });

  it('scores 0/12 when every answer is wrong and resets cleanly on retry', () => {
    const answers = {};
    ASSESSMENT_ITEMS.forEach((q) => {
      answers[q.id] = q.options.find((o) => o !== q.answer);
    });
    expect(scoreAssessment(ASSESSMENT_ITEMS, answers).correct).toBe(0);
    expect(scoreAssessment(ASSESSMENT_ITEMS, createEmptyAnswersMap()).correct).toBe(0);
  });

  it('validates answers by value after shuffling', () => {
    const map = buildShuffledOptionsMap(ASSESSMENT_ITEMS, () => 0.3);
    for (const q of ASSESSMENT_ITEMS) {
      expect([...map[q.id]].sort()).toEqual([...q.options].sort());
      expect(checkAnswer(q, q.answer)).toBe(true);
    }
  });
});

describe('12-lesson curriculum, media and audio integrity', () => {
  it('contains 12 complete lessons and 12 practice sets × 5 = 60 unique questions', () => {
    expect(LESSONS).toHaveLength(12);
    expect(PRACTICE_WORLDS).toHaveLength(12);
    expect(PRACTICE_ITEMS).toHaveLength(60);

    const lessonIds = new Set();
    for (const lesson of LESSONS) {
      expect(lessonIds.has(lesson.id)).toBe(false);
      lessonIds.add(lesson.id);
      expect(lesson.intro.length).toBeGreaterThan(10);
      expect(lesson.definition.length).toBeGreaterThan(10);
      expect(lesson.objectives.length).toBeGreaterThanOrEqual(3);
      expect(lesson.sections).toHaveLength(2);
      for (const sec of lesson.sections) {
        expect(sec.visualId.length).toBeGreaterThan(2);
        expect(sec.trick.length).toBeGreaterThan(5);
        expect(sec.points.length).toBeGreaterThanOrEqual(2);
      }
      expect(lesson.examples.length).toBeGreaterThanOrEqual(3);
      expect(lesson.examples.length).toBeLessThanOrEqual(5);
      expect(lesson.mistakes.length).toBeGreaterThanOrEqual(3);
      expect(lesson.quickChecks).toHaveLength(2);
      for (const qc of lesson.quickChecks) {
        expect(qc.options).toContain(qc.answer);
        expect(qc.hint.length).toBeGreaterThan(5);
        expect(qc.explanation.length).toBeGreaterThan(5);
      }
      expect(lesson.summary.length).toBeGreaterThanOrEqual(3);
    }

    const qIds = new Set();
    for (const w of PRACTICE_WORLDS) {
      expect(w.questions).toHaveLength(5);
      for (const q of w.questions) {
        expect(qIds.has(q.id)).toBe(false);
        qIds.add(q.id);
        expect(q.options).toContain(q.answer);
        expect(q.hint.length).toBeGreaterThan(5);
        expect(q.explanation.length).toBeGreaterThan(5);
      }
    }
  });

  it('verifies all 151 ElevenLabs MP3 files, 8 scene images, and brand logo exist on disk', () => {
    const pub = path.resolve(process.cwd(), 'public');
    let mp3Count = 0;

    for (const entry of Object.values(STAGE_AUDIO)) {
      const p = path.join(pub, entry.file.replace('./', ''));
      expect(fs.existsSync(p), `Missing ${p}`).toBe(true);
      expect(fs.statSync(p).size).toBeGreaterThan(1024);
      mp3Count += 1;
    }
    for (const l of LESSONS) {
      const p = path.join(pub, 'audio', 'lessons', `${l.id}.mp3`);
      expect(fs.existsSync(p), `Missing ${p}`).toBe(true);
      expect(fs.statSync(p).size).toBeGreaterThan(1024);
      mp3Count += 1;
    }
    for (const w of PRACTICE_WORLDS) {
      const wp = path.join(pub, 'audio', 'worlds', `${w.id}-intro.mp3`);
      expect(fs.existsSync(wp), `Missing ${wp}`).toBe(true);
      expect(fs.statSync(wp).size).toBeGreaterThan(1024);
      mp3Count += 1;
      for (const q of w.questions) {
        const qp = path.join(pub, 'audio', 'questions', `${q.id}.mp3`);
        const hp = path.join(pub, 'audio', 'hints', `${q.id}-hint.mp3`);
        expect(fs.existsSync(qp), `Missing ${qp}`).toBe(true);
        expect(fs.existsSync(hp), `Missing ${hp}`).toBe(true);
        expect(fs.statSync(qp).size).toBeGreaterThan(1024);
        expect(fs.statSync(hp).size).toBeGreaterThan(1024);
        mp3Count += 2;
      }
    }
    expect(mp3Count).toBe(151);

    const images = [
      'hero-grammar.jpg',
      'park-scene.jpg',
      'picnic-scene.jpg',
      'market-scene.jpg',
      'classroom-scene.jpg',
      'pronouns-scene.jpg',
      'compare-scene.jpg',
      'prepositions-scene.jpg',
      'intellia-360-logo.png',
    ];
    for (const img of images) {
      const ip = path.join(pub, 'assets', img);
      expect(fs.existsSync(ip), `Missing ${ip}`).toBe(true);
      expect(fs.statSync(ip).size).toBeGreaterThan(10000);
    }
  });
});
