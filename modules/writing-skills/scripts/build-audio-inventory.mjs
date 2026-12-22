import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MODULE_META } from '../src/data/moduleMeta.js';
import { LESSONS_PART_1 } from '../src/data/lessonsPart1.js';
import { LESSONS_PART_2 } from '../src/data/lessonsPart2.js';
import { PRACTICE_PART_1 } from '../src/data/practicePart1.js';
import { PRACTICE_PART_2 } from '../src/data/practicePart2.js';
import { CHALLENGE_ROUNDS } from '../src/data/challengeData.js';
import { ASSESSMENT_ITEMS, WRITING_PERFORMANCE_TASK } from '../src/data/assessmentData.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_OUT = path.join(ROOT, 'src', 'data', 'audioManifest.js');
const INVENTORY_OUT = path.join(ROOT, 'public', 'audio', 'inventory.json');

export function hashText(text) {
  return crypto.createHash('sha256').update(text.trim()).digest('hex').slice(0, 16);
}

export function buildInventory() {
  const lessons = [...LESSONS_PART_1, ...LESSONS_PART_2];
  const worlds = [...PRACTICE_PART_1, ...PRACTICE_PART_2];
  const items = [];

  const push = (id, category, filename, text) => {
    const clean = String(text || '').trim();
    if (!clean) return;
    items.push({
      id,
      category,
      file: `./audio/${category}/${filename}`,
      text: clean,
      hash: hashText(clean),
    });
  };

  // Welcome & shared instructions
  push('welcome-pip', 'instructions', 'welcome_pip.mp3', MODULE_META.tagline);

  // Shared feedback & completion messages
  push('feedback-correct', 'feedback', 'feedback_correct.mp3', 'Great job! That is correct.');
  push('feedback-incorrect', 'feedback', 'feedback_incorrect.mp3', 'Not quite right.');
  push('feedback-try-again', 'feedback', 'feedback_try_again.mp3', 'Check the hint and try another answer.');
  push('section-completed', 'feedback', 'section_completed.mp3', 'Congratulations! You completed this lesson.');
  push('challenge-completed', 'feedback', 'challenge_completed.mp3', 'Challenge complete! You built every sentence cleanly.');
  push('module-completed', 'feedback', 'module_completed.mp3', 'Writing Explorer complete! Well done!');

  // 12 Lessons: grid card, narration, section 1 rules, section 2 rules, examples, common mistakes, quick checks (Q/H/E), summary
  for (const lesson of lessons) {
    const slug = lesson.code.toLowerCase().replace('-', '');
    push(`lesson-${lesson.id}-card`, 'stories', `${slug}_card.mp3`, `Lesson ${lesson.number}: ${lesson.title}. ${lesson.subtitle}`);
    push(`lesson-${lesson.id}-narration`, 'stories', `${slug}_narration.mp3`, `${lesson.title}. ${lesson.intro} ${lesson.definition}`);
    const sec1 = lesson.sections[0];
    if (sec1) {
      const sec1Text = `${sec1.title}. ${sec1.points.map((pt) => `${pt.name}. ${pt.desc}`).join(' ')}`;
      push(`lesson-${lesson.id}-sec1`, 'stories', `${slug}_sec1.mp3`, sec1Text);
    }
    const sec2 = lesson.sections[1];
    if (sec2) {
      const sec2Text = `${sec2.title}. ${sec2.points.map((pt) => `${pt.name}. ${pt.desc}`).join(' ')}`;
      push(`lesson-${lesson.id}-sec2`, 'stories', `${slug}_sec2.mp3`, sec2Text);
    }
    push(`lesson-${lesson.id}-examples`, 'answers', `${slug}_examples.mp3`, lesson.examples.join(' '));
    const mistakesText = lesson.mistakes.map((m) => `Avoid: ${m.wrong} Better: ${m.right} Why: ${m.why}`).join(' ');
    push(`lesson-${lesson.id}-mistakes`, 'explanations', `${slug}_mistakes.mp3`, mistakesText);
    push(`lesson-${lesson.id}-summary`, 'stories', `${slug}_summary.mp3`, lesson.summary.join(' '));

    lesson.quickChecks.forEach((qc, idx) => {
      const n = String(idx + 1).padStart(2, '0');
      push(`${qc.id}-q`, 'questions', `${slug}_check_${n}.mp3`, qc.question);
      push(`${qc.id}-h`, 'hints', `${slug}_check_${n}_hint.mp3`, qc.hint);
      push(`${qc.id}-e`, 'explanations', `${slug}_check_${n}_explanation.mp3`, qc.explanation);
    });
  }

  // 12 Practice sets × 5 questions (set intro + Q/H/E)
  for (const world of worlds) {
    const wn = String(world.number).padStart(2, '0');
    push(`world-${world.id}-intro`, 'instructions', `practice_${wn}_intro.mp3`, `${world.title}. ${world.subtitle}`);
    world.questions.forEach((q, idx) => {
      const qn = String(idx + 1).padStart(2, '0');
      push(`${q.id}-q`, 'questions', `practice_${wn}_q${qn}.mp3`, q.question);
      push(`${q.id}-h`, 'hints', `practice_${wn}_q${qn}_hint.mp3`, q.hint);
      push(`${q.id}-e`, 'explanations', `practice_${wn}_q${qn}_explanation.mp3`, q.explanation);
    });
  }

  // 6 Challenge rounds (clue, hint, expected sentence answer, explanation)
  CHALLENGE_ROUNDS.forEach((ch, idx) => {
    const cn = String(idx + 1).padStart(2, '0');
    push(`${ch.id}-q`, 'questions', `challenge_${cn}_clue.mp3`, ch.clue);
    push(`${ch.id}-h`, 'hints', `challenge_${cn}_hint.mp3`, ch.hint);
    push(`${ch.id}-a`, 'answers', `challenge_${cn}_answer.mp3`, ch.expected.join(' '));
    push(`${ch.id}-e`, 'explanations', `challenge_${cn}_explanation.mp3`, ch.explanation);
  });

  // 12 Exam questions (question & post-submission explanation)
  ASSESSMENT_ITEMS.forEach((item, idx) => {
    const en = String(idx + 1).padStart(2, '0');
    push(`${item.id}-q`, 'questions', `exam_q${en}.mp3`, item.question);
    push(`${item.id}-e`, 'explanations', `exam_q${en}_explanation.mp3`, item.explanation);
  });

  // Bonus Writing Performance Task
  push('task-picnic-prompt', 'instructions', 'writing_task_prompt.mp3', WRITING_PERFORMANCE_TASK.prompt);
  push('task-picnic-model', 'answers', 'writing_task_model.mp3', WRITING_PERFORMANCE_TASK.modelAnswer);

  return items;
}

export function writeManifestFiles() {
  const items = buildInventory();
  const map = {};
  for (const item of items) {
    map[item.id] = {
      file: item.file,
      category: item.category,
      hash: item.hash,
    };
  }

  fs.mkdirSync(path.dirname(INVENTORY_OUT), { recursive: true });
  fs.writeFileSync(INVENTORY_OUT, `${JSON.stringify(items, null, 2)}\n`, 'utf8');

  const manifestSource = `// Auto-generated by scripts/build-audio-inventory.mjs — do not edit manually.
// Maps stable content IDs to static local MP3 paths generated via ElevenLabs.

export const AUDIO_MANIFEST = ${JSON.stringify(map, null, 2)};

export function getAudioEntry(id) {
  return AUDIO_MANIFEST[id] || null;
}

export function getAudioPath(id) {
  return AUDIO_MANIFEST[id]?.file || null;
}
`;
  fs.writeFileSync(MANIFEST_OUT, manifestSource, 'utf8');

  const byCategory = {};
  let totalChars = 0;
  for (const item of items) {
    byCategory[item.category] = (byCategory[item.category] || 0) + 1;
    totalChars += item.text.length;
  }

  return { count: items.length, byCategory, totalChars };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const summary = writeManifestFiles();
  console.log('Audio manifest & inventory generated:', JSON.stringify(summary, null, 2));
}
