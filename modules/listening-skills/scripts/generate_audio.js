import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_MODEL_ID,
  DEFAULT_VOICE_ID,
  ROLE_VOICE_IDS,
  VOICE_SETTINGS,
} from '../src/utils/voiceConfig.js';
import { AUDIO_MANIFEST } from '../src/data/audioManifest.js';

const PLACEHOLDER_VALUES = new Set([
  '',
  'your_api_key_here',
  'your_elevenlabs_api_key_here',
  'your_voice_id_here',
]);

function readEnvVar(name) {
  const envPath = path.resolve(process.cwd(), '.env');
  if (fs.existsSync(envPath)) {
    const raw = fs.readFileSync(envPath, 'utf8');
    const regex = new RegExp(`^\\s*${name}\\s*=\\s*(.+)\\s*$`, 'm');
    const match = raw.match(regex);
    if (match) return match[1].trim().replace(/^["']|["']$/g, '');
  }
  return (process.env[name] || '').trim();
}

function isConfigured(val) {
  const clean = String(val || '').trim();
  return Boolean(clean) && !PLACEHOLDER_VALUES.has(clean);
}

function resolveVoice(role, primaryVoice) {
  if (!role || role === 'narrator' || role === 'owl' || role === 'speakerA') {
    return primaryVoice;
  }
  return ROLE_VOICE_IDS[role] || primaryVoice;
}

async function synthesize({ apiKey, voiceId, primaryVoiceId, modelId, text, style }) {
  const callApi = (vId) =>
    fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(vId)}`, {
      method: 'POST',
      signal: AbortSignal.timeout(25000),
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text,
        model_id: modelId,
        voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.narration,
      }),
    });

  let res = await callApi(voiceId);
  if (!res.ok && voiceId !== primaryVoiceId && (res.status === 400 || res.status === 404)) {
    res = await callApi(primaryVoiceId);
  }
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    const err = new Error(`ElevenLabs HTTP ${res.status}: ${errText.slice(0, 140)}`);
    err.status = res.status;
    throw err;
  }
  return Buffer.from(await res.arrayBuffer());
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  const apiKey = readEnvVar('ELEVENLABS_API_KEY');
  const envVoiceId = readEnvVar('ELEVENLABS_VOICE_ID');
  const envModelId = readEnvVar('ELEVENLABS_MODEL_ID');

  const primaryVoiceId = isConfigured(envVoiceId) ? envVoiceId : DEFAULT_VOICE_ID;
  const modelId = isConfigured(envModelId) ? envModelId : DEFAULT_MODEL_ID;

  if (!isConfigured(apiKey)) {
    console.error('ELEVENLABS_API_KEY is not configured in .env. Skipping generation.');
    process.exit(1);
  }

  const allTurns = [];
  for (const [audioId, entry] of Object.entries(AUDIO_MANIFEST)) {
    for (const turn of entry.turns) {
      allTurns.push({ audioId, ...turn });
    }
  }

  console.log(`Preparing ${allTurns.length} audio assets (primary voice: ${primaryVoiceId}, model: ${modelId})...`);

  let generatedCount = 0;
  let cachedCount = 0;
  const missing = [];

  for (let i = 0; i < allTurns.length; i += 1) {
    const item = allTurns[i];
    const outPath = path.resolve(process.cwd(), 'public', item.file);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });

    if (fs.existsSync(outPath) && fs.statSync(outPath).size > 200) {
      cachedCount += 1;
      continue;
    }

    const voiceId = resolveVoice(item.voiceRole, primaryVoiceId);
    let success = false;
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      try {
        const buf = await synthesize({
          apiKey,
          voiceId,
          primaryVoiceId,
          modelId,
          text: item.text,
          style: item.style,
        });
        fs.writeFileSync(outPath, buf);
        generatedCount += 1;
        success = true;
        console.log(`  [${i + 1}/${allTurns.length}] Generated ${item.file} (${buf.length} bytes)`);
        break;
      } catch (err) {
        if (err.status === 429 && attempt === 1) {
          console.warn(`  Rate limit on ${item.file}, waiting 2500ms...`);
          await sleep(2500);
          continue;
        }
        console.warn(`  Failed ${item.file}: ${err.message}`);
        if (err.status === 401 || err.status === 403 || err.status === 402) {
          missing.push(...allTurns.slice(i).map((t) => t.file));
          console.error('Stopping early due to ElevenLabs auth/quota error.');
          writeSummary({ total: allTurns.length, generatedCount, cachedCount, missing });
          process.exit(1);
        }
      }
    }

    if (!success) {
      missing.push(item.file);
    }
    await sleep(160);
  }

  writeSummary({ total: allTurns.length, generatedCount, cachedCount, missing });
  console.log(`Done! Generated: ${generatedCount}, Already cached: ${cachedCount}, Missing: ${missing.length}`);
}

function writeSummary({ total, generatedCount, cachedCount, missing }) {
  const statusPath = path.resolve(process.cwd(), 'src/data/audioStatus.json');
  fs.writeFileSync(
    statusPath,
    JSON.stringify(
      {
        updatedAt: new Date().toISOString(),
        totalClips: total,
        generatedInLastRun: generatedCount,
        availableOnDisk: generatedCount + cachedCount,
        missingFiles: missing,
      },
      null,
      2
    ),
    'utf8'
  );
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
