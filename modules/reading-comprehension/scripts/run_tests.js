import assert from 'node:assert/strict';
import { scoreAssessment, getResultBand, summarizeStrengths } from '../src/utils/scoring.js';
import { shuffleItems } from '../src/utils/shuffle.js';
import { checkOptionAnswer, checkTypedAnswer, checkOrderSequence } from '../src/utils/answerCheck.js';
import { SUBTOPICS } from '../src/data/subtopics.js';
import { ASSESSMENT_ITEMS } from '../src/data/assessment.js';

// 1. Perfect score (10/10 = 100%)
const allRight = {};
for (const q of ASSESSMENT_ITEMS) allRight[q.id] = q.correctOptionId;
const resPerfect = scoreAssessment(ASSESSMENT_ITEMS, allRight);
assert.equal(resPerfect.correct, 10);
assert.equal(resPerfect.total, 10);
assert.equal(resPerfect.percentage, 100);
assert.equal(getResultBand(resPerfect.percentage).label, 'Star Reader!');

// 2. Zero score (0/10 = 0%)
const allWrong = {};
for (const q of ASSESSMENT_ITEMS) allWrong[q.id] = 'wrong-id';
const resZero = scoreAssessment(ASSESSMENT_ITEMS, allWrong);
assert.equal(resZero.correct, 0);
assert.equal(resZero.percentage, 0);
assert.equal(getResultBand(0).label, 'Let Us Review Together');

// 3. Mixed score + strength summary + retry
const mixed = { ...allWrong, 'assm-01': ASSESSMENT_ITEMS[0].correctOptionId, 'assm-02': ASSESSMENT_ITEMS[1].correctOptionId };
const resMixed = scoreAssessment(ASSESSMENT_ITEMS, mixed);
assert.equal(resMixed.correct, 2);
const summary = summarizeStrengths(resMixed.results, SUBTOPICS);
assert.ok(summary.strong.includes('Reading Short Stories'));
assert.ok(summary.review.length > 0);

// 4. Shuffle & Answer invariance
const sampleOpts = [
  { id: 'opt-a', text: 'School Hall' },
  { id: 'opt-b', text: 'School Library' },
  { id: 'opt-c', text: 'Music Room' },
];
const shuffled = shuffleItems(sampleOpts);
assert.equal(shuffled.length, 3);
assert.equal(checkOptionAnswer('opt-b', 'opt-b'), true);
assert.equal(checkOptionAnswer('OPT-B', 'opt-b'), true);
assert.equal(checkOptionAnswer('opt-a', 'opt-b'), false);

// 5. Typed answer & sequence order helpers
assert.equal(checkTypedAnswer('  School   Library ', 'school library'), true);
assert.equal(checkOrderSequence(['s1', 's2', 's3'], ['s1', 's2', 's3']), true);
assert.equal(checkOrderSequence(['s2', 's1', 's3'], ['s1', 's2', 's3']), false);

console.log('ALL AEIS P2 READING COMPREHENSION UNIT TESTS PASSED!');
