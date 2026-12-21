import assert from 'node:assert/strict';
import fs from 'node:fs';
import handler from '../api/elevenlabs.js';
import { LESSONS } from '../src/data/lessons.js';
import { LESSON_STORIES } from '../src/data/stories.js';
import { PRACTICE_ACTIVITIES, getActivitiesByLesson } from '../src/data/activities.js';
import { AUDIO_MANIFEST, formatTranscript } from '../src/data/audioManifest.js';
import { LESSON_BADGES, FINAL_BADGE } from '../src/data/badges.js';
import {
  checkOptionAnswer,
  checkOrderSequence,
  checkTypedAnswer,
  shuffleItems,
} from '../src/utils/scoring.js';
import {
  LESSON_PHASES,
  clearProgress,
  createDefaultProgress,
  getLessonProgress,
  getStatusLabel,
  loadProgress,
  saveProgress,
} from '../src/utils/storage.js';

function createMockRes() {
  return {
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(k, v) {
      this.headers[k] = v;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(obj) {
      this.body = obj;
      return this;
    },
    send(buf) {
      this.body = buf;
      return this;
    },
    end() {
      return this;
    },
  };
}

// 1. Eight Lessons & Three-Phase Structure
assert.equal(LESSONS.length, 8, 'Must contain 8 lessons');
assert.equal(LESSON_PHASES.length, 3, 'Each lesson must define 3 phases');
assert.deepEqual(
  LESSON_PHASES.map((p) => p.id),
  ['introduction', 'story', 'practice']
);
assert.equal(PRACTICE_ACTIVITIES.length, 40, 'Must contain 40 varied practice activities (5 per lesson)');
assert.ok(FINAL_BADGE.title, 'Final completion badge must exist');

for (const lesson of LESSONS) {
  assert.ok(lesson.objectives.length >= 3, `${lesson.code} must have learning objectives`);
  assert.ok(LESSON_BADGES[lesson.id], `${lesson.code} must have a badge`);
  assert.ok(LESSON_STORIES[lesson.id], `${lesson.code} must have a story`);
  assert.equal(LESSON_STORIES[lesson.id].scenes.length, 4, `${lesson.code} story must have 4 scenes`);
  assert.ok(getActivitiesByLesson(lesson.id).length >= 3, `${lesson.code} must have at least 3 practice questions`);
}

// 1b. Verify footer message is removed from App.jsx
const appSource = fs.readFileSync('src/App.jsx', 'utf8');
assert.equal(appSource.includes('Progress stays safely in your browser only'), false);
assert.equal(appSource.includes('8-Lesson Interactive Module'), false);
assert.ok(AUDIO_MANIFEST['common-objectives']);
assert.ok(AUDIO_MANIFEST['common-dashboard']);

// 2. Variety of Interactive Activity Types
const types = new Set(PRACTICE_ACTIVITIES.map((a) => a.activityType));
for (const expectedType of [
  'listen-select',
  'listen-picture',
  'listen-match-speakers',
  'listen-drag-drop',
  'listen-order',
  'listen-complete-notes',
]) {
  assert.ok(types.has(expectedType), `Missing activityType ${expectedType}`);
}

// 3. Answer Validation & Shuffle Invariance
const sampleOpts = [
  { id: 'a', text: 'School Hall' },
  { id: 'b', text: 'Library' },
  { id: 'c', text: 'Eco Garden' },
];
assert.equal(shuffleItems(sampleOpts).length, 3);
assert.equal(checkOptionAnswer('a', 'a'), true);
assert.equal(checkOptionAnswer('A', 'a'), true);
assert.equal(checkOptionAnswer('b', 'a'), false);
assert.equal(checkTypedAnswer('  Gate  B! ', ['gate b', 'b']), true);
assert.equal(checkTypedAnswer('8.30', ['8:30', '8.30']), true);
assert.equal(checkOrderSequence(['s1', 's2', 's3'], ['s1', 's2', 's3']), true);
assert.equal(checkOrderSequence(['s2', 's1', 's3'], ['s1', 's2', 's3']), false);

// 4. Storage Helpers & Safe Fallback
const def = createDefaultProgress();
assert.equal(def.view, 'welcome');
assert.equal(getLessonProgress(def, 'lesson-01').status, 'not_started');
assert.equal(getStatusLabel('completed'), 'Completed');
saveProgress(def);
assert.equal(loadProgress().view, 'welcome');
assert.equal(clearProgress().view, 'welcome');

// 5. Audio Manifest & Transcript Helper
assert.ok(AUDIO_MANIFEST['common-welcome']);
assert.ok(formatTranscript('l01-intro-discover').includes('Leo:'));

// 6. ElevenLabs API Endpoint Validation (with placeholder env test)
const oldKey = process.env.ELEVENLABS_API_KEY;
process.env.ELEVENLABS_API_KEY = 'your_api_key_here';

const resGet = createMockRes();
await handler({ method: 'GET' }, resGet);
assert.equal(resGet.statusCode, 200);
assert.equal(resGet.body.configured, false);

const resBad = createMockRes();
await handler({ method: 'POST', body: { text: '' } }, resBad);
assert.equal(resBad.statusCode, 400);

const resMissing = createMockRes();
await handler({ method: 'POST', body: { text: 'Hello listener!' } }, resMissing);
assert.equal(resMissing.statusCode, 503);
assert.equal(resMissing.body.fallback, true);

if (oldKey === undefined) delete process.env.ELEVENLABS_API_KEY;
else process.env.ELEVENLABS_API_KEY = oldKey;

console.log('ALL P2 LISTENING SKILLS 3-PHASE UNIT & API TESTS PASSED!');
