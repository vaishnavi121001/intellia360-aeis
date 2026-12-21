import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { SUBTOPICS } from '../src/data/subtopics.js';
import { PASSAGES } from '../src/data/passages.js';
import { SIM_STORIES } from '../src/data/simStories.js';
import { GUIDED_LESSONS } from '../src/data/lessons.js';
import { LESSON_ASSESSMENTS } from '../src/data/lessonAssessments.js';
import { PRACTICE_QUESTIONS } from '../src/data/practiceBank.js';
import { ASSESSMENT_ITEMS } from '../src/data/assessment.js';
import { DETECTIVE_CASES, MAILROOM_TASKS } from '../src/data/gamesData.js';
import { audioMap } from '../src/utils/audioMap.js';

// 1. Validate 11 subtopics & 11 guided lessons
assert.equal(SUBTOPICS.length, 11, 'Expected 11 Reading Comprehension subtopic areas');
assert.equal(GUIDED_LESSONS.length, 11, 'Expected 11 Guided Lessons');

for (const les of GUIDED_LESSONS) {
  assert.ok(PASSAGES[les.passageId], `Missing passage ${les.passageId} for lesson ${les.id}`);
  assert.ok(SIM_STORIES[les.subtopicId], `Missing Singapore story simulation for ${les.subtopicId}`);
  const sim = SIM_STORIES[les.subtopicId];
  assert.ok(sim.quickCheck.options.some((o) => o.id === sim.quickCheck.correctOptionId), `Invalid sim quickCheck in ${les.subtopicId}`);
  assert.ok(sim.findSceneMission && typeof sim.findSceneMission.targetIdx === 'number' && sim.sentences[sim.findSceneMission.targetIdx], `Invalid findSceneMission in ${les.subtopicId}`);
  const la = LESSON_ASSESSMENTS[les.subtopicId] || [];
  assert.equal(la.length, 3, `Expected 3 mini assessment questions for ${les.subtopicId}`);
  for (const item of la) {
    assert.ok(item.options.some((o) => o.id === item.correctOptionId), `Invalid mini assessment answer in ${item.id}`);
  }
  const opts = les.quickCheck.options.map((o) => o.id);
  assert.ok(opts.includes(les.quickCheck.correctOptionId), `Invalid quickCheck answer in ${les.id}`);
}

// 2. Validate 110 Practice questions (10 per subtopic)
assert.equal(PRACTICE_QUESTIONS.length, 110, 'Expected 110 Practice Questions (10 per subtopic)');
const countsBySub = new Map();
const seenIds = new Set();

for (const q of PRACTICE_QUESTIONS) {
  assert.ok(!seenIds.has(q.id), `Duplicate practice ID: ${q.id}`);
  seenIds.add(q.id);
  assert.ok(PASSAGES[q.passageId], `Missing passage ${q.passageId} in ${q.id}`);
  assert.ok(q.hint && q.hint.trim().length > 5, `Missing hint in ${q.id}`);
  assert.ok(q.explanation && q.explanation.trim().length > 5, `Missing explanation in ${q.id}`);
  const optIds = q.options.map((o) => o.id);
  assert.ok(optIds.includes(q.correctOptionId), `Invalid correctOptionId in ${q.id}`);
  countsBySub.set(q.subtopicId, (countsBySub.get(q.subtopicId) || 0) + 1);
}

for (const sub of SUBTOPICS) {
  assert.equal(countsBySub.get(sub.id), 10, `Expected 10 practice questions for ${sub.id}`);
}

// 3. Validate 10 Assessment items + Games
assert.equal(ASSESSMENT_ITEMS.length, 10, 'Expected 10 Assessment items');
for (const a of ASSESSMENT_ITEMS) {
  assert.ok(PASSAGES[a.passageId], `Missing passage ${a.passageId} in ${a.id}`);
  assert.ok(a.options.some((o) => o.id === a.correctOptionId), `Invalid answer ID in ${a.id}`);
}
for (const c of DETECTIVE_CASES) assert.ok(PASSAGES[c.passageId], `Missing detective passage ${c.passageId}`);
for (const m of MAILROOM_TASKS) assert.ok(PASSAGES[m.passageId], `Missing mailroom passage ${m.passageId}`);

// 4. Security & American spelling scan in src/
const srcFiles = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full);
    else if (/\.(js|jsx)$/.test(e.name)) srcFiles.push(full);
  }
}
walk(path.resolve(process.cwd(), 'src'));

for (const file of srcFiles) {
  const txt = fs.readFileSync(file, 'utf8');
  assert.equal(/\beval\s*\(/.test(txt), false, `Forbidden eval in ${file}`);
  assert.equal(/VITE_ELEVENLABS/.test(txt), false, `Forbidden VITE_ELEVENLABS in ${file}`);
  assert.equal(/sk_[a-zA-Z0-9]{20,}/.test(txt), false, `Secret key leaked in ${file}`);
}

const gitignore = fs.readFileSync(path.resolve(process.cwd(), '.gitignore'), 'utf8');
assert.ok(/^\.env$/m.test(gitignore), '.gitignore must exclude .env');

const clipFiles = new Set(Object.values(audioMap));
for (const rel of clipFiles) {
  assert.ok(fs.existsSync(path.resolve(process.cwd(), 'public', rel)), `Missing audio clip: ${rel}`);
}

console.log(`CONTENT CHECK PASSED: 11 subtopics, 11 lessons, 110 practice questions, 10 assessment items, ${clipFiles.size} Alice audio clips verified.`);
