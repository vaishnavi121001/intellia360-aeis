import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { VOICE_ID, MODEL_ID, VOICE_SETTINGS } from '../src/utils/voiceConfig.js';
import { toSpokenText } from '../src/utils/spokenText.js';
import { PASSAGES } from '../src/data/passages.js';
import { SIM_STORIES } from '../src/data/simStories.js';
import { OBJECTIVES_SUMMARY, SUBTOPICS } from '../src/data/subtopics.js';
import { GUIDED_LESSONS } from '../src/data/lessons.js';
import { PRACTICE_QUESTIONS } from '../src/data/practiceBank.js';
import { ASSESSMENT_ITEMS } from '../src/data/assessment.js';

function loadApiKey() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (fs.existsSync(envPath)) {
    const raw = fs.readFileSync(envPath, 'utf8');
    const match = raw.match(/^\s*ELEVENLABS_API_KEY\s*=\s*(.+)\s*$/m);
    if (match) return match[1].trim().replace(/^["']|["']$/g, '');
  }
  return (process.env.ELEVENLABS_API_KEY || '').trim();
}

function collectAudioPrompts() {
  const prompts = [
    {
      raw: 'Hello Reader! I am Pip the Owl. Join me across Singapore to explore stories, facts, notices, and messages step by step!',
      style: 'statement',
    },
    {
      raw: 'What you will learn: Reading short stories and informational passages. Identifying main ideas and supporting details. Understanding characters, events and settings. Answering WH questions. Identifying sequence of events. Understanding vocabulary in context. Making simple inferences. Understanding instructions and notices. Matching descriptions with information. Reading emails, messages and short articles.',
      style: 'statement',
    },
    {
      raw: OBJECTIVES_SUMMARY.map((o) => o.text).join(' '),
      style: 'statement',
    },
    {
      raw: 'Good readers never guess blindly! Look inside stories, notices, and messages for exact clue words.',
      style: 'instruction',
    },
    {
      raw: 'Hooray! You completed Primary 2 Reading Comprehension! You are a true Reading Clue Detective!',
      style: 'celebration',
    },
    {
      raw: 'Well done! That answer is right!',
      style: 'celebration',
    },
    {
      raw: 'Not quite right yet. Try again and check the clue!',
      style: 'encouragement',
    },
    {
      raw: 'Read the story on the left and answer all three questions.',
      style: 'instruction',
    },
  ];

  // All 12 reading passages + 11 Singapore Simulation stories + individual scenes + lesson intros
  for (const p of Object.values(PASSAGES)) {
    prompts.push({ raw: `${p.title}. ${p.sentences.join(' ')}`, style: 'statement' });
  }
  for (const sim of Object.values(SIM_STORIES)) {
    prompts.push({ raw: `${sim.title}. ${sim.sentences.map((s) => s.text).join(' ')}`, style: 'statement' });
    for (const scene of sim.sentences) {
      prompts.push({ raw: scene.text, style: 'statement' });
    }
  }
  for (const les of GUIDED_LESSONS) {
    const sub = SUBTOPICS.find((s) => s.id === les.subtopicId);
    prompts.push({ raw: les.explanation, style: 'instruction' });
    if (sub) {
      prompts.push({ raw: `${sub.title}. ${les.explanation}`, style: 'instruction' });
    }
  }
  // Assessment questions (10)
  for (const q of ASSESSMENT_ITEMS) {
    prompts.push({ raw: q.question, style: 'question' });
  }
  // Note: Practice questions (110) can play via /api/elevenlabs on tap + cache cleanly without bloating initial repo.

  const unique = new Map();
  for (const p of prompts) {
    const spoken = toSpokenText(p.raw);
    if (!spoken || unique.has(spoken)) continue;
    unique.set(spoken, { raw: p.raw, spoken, style: p.style });
  }
  return Array.from(unique.values());
}

async function synthesize(apiKey, spoken, style) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text: spoken,
      model_id: MODEL_ID,
      voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.statement,
    }),
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => '');
    throw new Error(`ElevenLabs HTTP ${res.status}: ${msg.slice(0, 140)}`);
  }
  return Buffer.from(await res.arrayBuffer());
}

async function main() {
  const apiKey = loadApiKey();
  if (!apiKey) {
    console.error('Missing ELEVENLABS_API_KEY in .env');
    process.exit(1);
  }

  const outDir = path.resolve(process.cwd(), 'public/assets/audio');
  fs.mkdirSync(outDir, { recursive: true });

  const entries = collectAudioPrompts();
  const mapEntries = {};
  console.log(`Pre-generating ${entries.length} Alice (${VOICE_ID}) MP3 clips for passages, lessons & assessment...`);

  for (let i = 0; i < entries.length; i += 1) {
    const { raw, spoken, style } = entries[i];
    const hash = crypto.createHash('sha1').update(`${VOICE_ID}:${spoken}`).digest('hex').slice(0, 14);
    const filename = `alice_${hash}.mp3`;
    const filePath = path.join(outDir, filename);
    const relPath = `assets/audio/${filename}`;

    if (!fs.existsSync(filePath) || fs.statSync(filePath).size < 200) {
      const buf = await synthesize(apiKey, spoken, style);
      fs.writeFileSync(filePath, buf);
      console.log(`  [${i + 1}/${entries.length}] Generated ${filename} (${buf.length} bytes)`);
    } else {
      console.log(`  [${i + 1}/${entries.length}] Cached ${filename}`);
    }

    mapEntries[raw] = relPath;
    mapEntries[spoken] = relPath;
  }

  const outMap = path.resolve(process.cwd(), 'src/utils/audioMap.js');
  fs.writeFileSync(
    outMap,
    `// Pre-generated by scripts/generate_audio.js using Alice (${VOICE_ID})\nexport const audioMap = ${JSON.stringify(mapEntries, null, 2)};\n`,
    'utf8'
  );
  console.log(`Saved ${entries.length} core audio clips to src/utils/audioMap.js (plus ${PRACTICE_QUESTIONS.length} dynamic practice questions supported via /api/elevenlabs).`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
