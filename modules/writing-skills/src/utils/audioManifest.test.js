import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { AUDIO_MANIFEST, getAudioPath } from '../data/audioManifest';
import { LESSONS } from '../data/lessonsData';
import { PRACTICE_WORLDS } from '../data/practiceData';
import { CHALLENGE_ROUNDS } from '../data/challengeData';
import { ASSESSMENT_ITEMS } from '../data/assessmentData';

describe('Central AUDIO_MANIFEST integrity', () => {
  it('contains unique IDs and unique valid MP3 paths across all 7 categories', () => {
    const entries = Object.entries(AUDIO_MANIFEST);
    expect(entries.length).toBe(405);

    const seenPaths = new Set();
    const categories = new Set();
    for (const [id, entry] of entries) {
      expect(id.length).toBeGreaterThan(2);
      expect(entry.file).toMatch(/^\.\/audio\/(instructions|feedback|stories|answers|questions|hints|explanations)\/[a-z0-9_]+\.mp3$/);
      expect(seenPaths.has(entry.file), `Duplicate path ${entry.file}`).toBe(false);
      seenPaths.add(entry.file);
      categories.add(entry.category);
      expect(entry.hash).toMatch(/^[a-f0-9]{16}$/);
    }

    expect([...categories].sort()).toEqual([
      'answers',
      'explanations',
      'feedback',
      'hints',
      'instructions',
      'questions',
      'stories',
    ]);
  });

  it('maps every lesson, practice item, challenge round, exam item, and feedback cue', () => {
    expect(getAudioPath('welcome-pip')).toBeTruthy();
    expect(getAudioPath('feedback-correct')).toBeTruthy();
    expect(getAudioPath('feedback-incorrect')).toBeTruthy();
    expect(getAudioPath('feedback-try-again')).toBeTruthy();
    expect(getAudioPath('section-completed')).toBeTruthy();
    expect(getAudioPath('challenge-completed')).toBeTruthy();
    expect(getAudioPath('module-completed')).toBeTruthy();
    expect(getAudioPath('task-picnic-prompt')).toBeTruthy();
    expect(getAudioPath('task-picnic-model')).toBeTruthy();

    for (const l of LESSONS) {
      expect(getAudioPath(`lesson-${l.id}-card`), l.id).toBeTruthy();
      expect(getAudioPath(`lesson-${l.id}-narration`), l.id).toBeTruthy();
      expect(getAudioPath(`lesson-${l.id}-sec1`), l.id).toBeTruthy();
      expect(getAudioPath(`lesson-${l.id}-sec2`), l.id).toBeTruthy();
      expect(getAudioPath(`lesson-${l.id}-examples`), l.id).toBeTruthy();
      expect(getAudioPath(`lesson-${l.id}-mistakes`), l.id).toBeTruthy();
      expect(getAudioPath(`lesson-${l.id}-summary`), l.id).toBeTruthy();
      for (const qc of l.quickChecks) {
        expect(getAudioPath(`${qc.id}-q`)).toBeTruthy();
        expect(getAudioPath(`${qc.id}-h`)).toBeTruthy();
        expect(getAudioPath(`${qc.id}-e`)).toBeTruthy();
      }
    }

    for (const w of PRACTICE_WORLDS) {
      expect(getAudioPath(`world-${w.id}-intro`)).toBeTruthy();
      for (const q of w.questions) {
        expect(getAudioPath(`${q.id}-q`)).toBeTruthy();
        expect(getAudioPath(`${q.id}-h`)).toBeTruthy();
        expect(getAudioPath(`${q.id}-e`)).toBeTruthy();
      }
    }

    for (const ch of CHALLENGE_ROUNDS) {
      expect(getAudioPath(`${ch.id}-q`)).toBeTruthy();
      expect(getAudioPath(`${ch.id}-h`)).toBeTruthy();
      expect(getAudioPath(`${ch.id}-a`)).toBeTruthy();
      expect(getAudioPath(`${ch.id}-e`)).toBeTruthy();
    }

    for (const ex of ASSESSMENT_ITEMS) {
      expect(getAudioPath(`${ex.id}-q`)).toBeTruthy();
      expect(getAudioPath(`${ex.id}-e`)).toBeTruthy();
    }
  });

  it('verifies every single manifest MP3 file exists on disk with valid MPEG/ID3 header', () => {
    const pub = path.resolve(process.cwd(), 'public');
    for (const [id, entry] of Object.entries(AUDIO_MANIFEST)) {
      const full = path.join(pub, entry.file.replace('./', ''));
      expect(fs.existsSync(full), `Missing MP3 for ${id}: ${full}`).toBe(true);
      const stat = fs.statSync(full);
      expect(stat.size, `Empty MP3 for ${id}`).toBeGreaterThanOrEqual(512);
      const header = Buffer.alloc(3);
      const fd = fs.openSync(full, 'r');
      fs.readSync(fd, header, 0, 3, 0);
      fs.closeSync(fd);
      const isId3 = header[0] === 0x49 && header[1] === 0x44 && header[2] === 0x33;
      const isMpeg = header[0] === 0xff && (header[1] & 0xe0) === 0xe0;
      expect(isId3 || isMpeg, `Invalid MP3 header for ${id}`).toBe(true);
    }
  });
});
