// Batched ElevenLabs MP3 generator (CLI / server-side only).
// Reads ELEVENLABS_API_KEY from root .env — never logs or exposes the key.
// Reuses existing valid MP3 files whose source text hash has not changed.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildInventory, writeManifestFiles } from './build-audio-inventory.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const AUDIO_ROOT = path.join(ROOT, 'public', 'audio');
const LOCK_PATH = path.join(AUDIO_ROOT, 'manifest-lock.json');

// Consistent calm British English voice used across Intellia360 P2 English modules
const DEFAULT_VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const DEFAULT_MODEL_ID = 'eleven_flash_v2_5';
const OUTPUT_FORMAT = 'mp3_44100_64';
const MAX_RETRIES = 3;

function loadEnvKey() {
  const envPath = path.join(ROOT, '.env');
  if (fs.existsSync(envPath)) {
    const raw = fs.readFileSync(envPath, 'utf8');
    const match = raw.match(/^ELEVENLABS_API_KEY=(.*)$/m);
    if (match) return match[1].trim().replace(/^['"]|['"]$/g, '');
  }
  return (process.env.ELEVENLABS_API_KEY || '').trim();
}

function isPlaceholder(key) {
  return (
    !key ||
    key === 'your_actual_elevenlabs_api_key' ||
    key === 'your_elevenlabs_api_key_here' ||
    key === 'your_api_key_here'
  );
}

function parseArgs(argv) {
  const opts = { dryRun: false, force: false, batchSize: 4, only: null };
  for (const arg of argv) {
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--force') opts.force = true;
    else if (arg.startsWith('--batch-size=')) opts.batchSize = Math.max(1, Number(arg.split('=')[1]) || 4);
    else if (arg.startsWith('--only=')) opts.only = arg.split('=')[1];
  }
  return opts;
}

function loadLock() {
  try {
    if (fs.existsSync(LOCK_PATH)) {
      return JSON.parse(fs.readFileSync(LOCK_PATH, 'utf8'));
    }
  } catch {
    // ignore corrupt lock
  }
  return {};
}

function saveLock(lock) {
  fs.mkdirSync(AUDIO_ROOT, { recursive: true });
  fs.writeFileSync(LOCK_PATH, `${JSON.stringify(lock, null, 2)}\n`, 'utf8');
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function generateOne(item, apiKey) {
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(DEFAULT_VOICE_ID)}?output_format=${OUTPUT_FORMAT}`;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
        },
        body: JSON.stringify({
          text: item.text,
          model_id: DEFAULT_MODEL_ID,
          voice_settings: {
            stability: 0.6,
            similarity_boost: 0.78,
            style: 0.15,
            use_speaker_boost: true,
          },
        }),
      });

      if (res.status === 401 || res.status === 403) {
        const err = new Error('ElevenLabs authentication failed (HTTP 401/403). Check ELEVENLABS_API_KEY in .env.');
        err.fatal = true;
        throw err;
      }

      if (res.status === 429 || res.status >= 500) {
        if (attempt < MAX_RETRIES) {
          await sleep(1200 * attempt);
          continue;
        }
        throw new Error(`ElevenLabs returned HTTP ${res.status} after ${MAX_RETRIES} attempts.`);
      }

      if (!res.ok) {
        throw new Error(`ElevenLabs returned HTTP ${res.status}.`);
      }

      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 512) {
        throw new Error('Generated MP3 output was unexpectedly empty.');
      }
      return buf;
    } catch (err) {
      if (err.fatal || attempt >= MAX_RETRIES) throw err;
      await sleep(1000 * attempt);
    }
  }
  throw new Error('Audio generation failed unexpectedly.');
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const summary = writeManifestFiles();
  const inventory = buildInventory().filter((it) => (!opts.only ? true : it.id.startsWith(opts.only) || it.category === opts.only));
  const lock = loadLock();

  const pending = inventory.filter((item) => {
    const outPath = path.join(ROOT, 'public', item.file.replace('./', ''));
    const existsValid = fs.existsSync(outPath) && fs.statSync(outPath).size >= 512;
    const sameHash = lock[item.id]?.hash === item.hash;
    return opts.force || !existsValid || !sameHash;
  });

  console.log(`Inventory total: ${summary.count} items (${summary.totalChars} chars)`);
  console.log(`Selected: ${inventory.length} | Already valid (reused): ${inventory.length - pending.length} | To generate: ${pending.length}`);

  if (opts.dryRun || pending.length === 0) {
    console.log(opts.dryRun ? 'Dry run complete — no API requests made.' : 'All selected audio files are already up to date.');
    return;
  }

  const apiKey = loadEnvKey();
  if (isPlaceholder(apiKey)) {
    console.error('Error: ELEVENLABS_API_KEY is missing or still a placeholder in .env.');
    process.exit(1);
  }

  let generated = 0;
  let failed = 0;

  for (let i = 0; i < pending.length; i += opts.batchSize) {
    const batch = pending.slice(i, i + opts.batchSize);
    const results = await Promise.allSettled(
      batch.map(async (item) => {
        const buf = await generateOne(item, apiKey);
        const outPath = path.join(ROOT, 'public', item.file.replace('./', ''));
        fs.mkdirSync(path.dirname(outPath), { recursive: true });
        fs.writeFileSync(outPath, buf);
        lock[item.id] = { file: item.file, hash: item.hash, bytes: buf.length };
        return item.id;
      })
    );

    let fatalError = null;
    for (const r of results) {
      if (r.status === 'fulfilled') {
        generated += 1;
      } else {
        failed += 1;
        console.error(`Failed item: ${r.reason?.message || 'Unknown error'}`);
        if (r.reason?.fatal) fatalError = r.reason;
      }
    }

    saveLock(lock);
    console.log(`Progress: ${generated} generated, ${failed} failed / ${pending.length} queued`);
    if (fatalError) {
      console.error('Stopping early due to fatal authentication error.');
      process.exit(1);
    }
  }

  console.log(`Done! Generated: ${generated}, Reused: ${inventory.length - pending.length}, Failed: ${failed}`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err?.message || 'Unexpected error.');
  process.exit(1);
});
