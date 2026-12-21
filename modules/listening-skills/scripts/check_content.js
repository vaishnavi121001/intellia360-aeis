import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { LESSONS } from '../src/data/lessons.js';
import { LESSON_STORIES } from '../src/data/stories.js';
import { PRACTICE_ACTIVITIES } from '../src/data/activities.js';
import { AUDIO_MANIFEST } from '../src/data/audioManifest.js';

const seenIds = new Set();
const seenAudioRefs = new Set();

function verifyAudioId(audioId, label) {
  assert.ok(AUDIO_MANIFEST[audioId], `Missing audioId "${audioId}" for ${label}`);
  assert.ok(AUDIO_MANIFEST[audioId].turns.length >= 1, `Empty turns for "${audioId}"`);
  for (const turn of AUDIO_MANIFEST[audioId].turns) {
    const audioPath = path.resolve(process.cwd(), 'public', turn.file);
    assert.ok(fs.existsSync(audioPath), `Missing generated audio file: ${turn.file}`);
    assert.ok(fs.statSync(audioPath).size > 200, `Empty audio file: ${turn.file}`);
  }
  seenAudioRefs.add(audioId);
}

for (const lesson of LESSONS) {
  const imgPath = path.resolve(process.cwd(), 'public', lesson.image.replace(/^\.\//, ''));
  assert.ok(fs.existsSync(imgPath), `Missing image asset for ${lesson.code}: ${lesson.image}`);
  verifyAudioId(lesson.introduction.welcomeAudioId, `${lesson.code} intro welcome`);
  verifyAudioId(lesson.introduction.discovery.audioId, `${lesson.code} intro discovery`);

  const story = LESSON_STORIES[lesson.id];
  assert.ok(story, `Missing story for ${lesson.id}`);
  for (const scene of story.scenes) {
    verifyAudioId(scene.audioId, `${lesson.code} story ${scene.id}`);
  }
}

for (const act of PRACTICE_ACTIVITIES) {
  assert.ok(!seenIds.has(act.id), `Duplicate activity ID: ${act.id}`);
  seenIds.add(act.id);
  assert.ok(act.lessonId && act.objective && act.activityType && act.difficulty && act.audioId && act.explanation);
  verifyAudioId(act.audioId, act.id);
}

console.log(
  `CONTENT CHECK PASSED: ${LESSONS.length} lessons, ${Object.keys(LESSON_STORIES).length} stories, ${PRACTICE_ACTIVITIES.length} varied practice activities, ${Object.keys(AUDIO_MANIFEST).length} audio manifest entries.`
);
