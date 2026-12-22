// Secure server-side ElevenLabs narration endpoint (Vercel Serverless Function).
// Never expose or log ELEVENLABS_API_KEY.

const DEFAULT_VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const DEFAULT_MODEL_ID = 'eleven_flash_v2_5';
const MAX_TEXT_LENGTH = 600;
const REQUEST_TIMEOUT_MS = 12000;

const PLACEHOLDER_KEYS = new Set([
  'your_actual_elevenlabs_api_key',
  'your_elevenlabs_api_key_here',
  'your_api_key_here',
]);

function isValidKey(apiKey) {
  if (typeof apiKey !== 'string') return false;
  const trimmed = apiKey.trim();
  return trimmed.length > 0 && !PLACEHOLDER_KEYS.has(trimmed);
}

export async function synthesizeSpeech({
  text,
  apiKey = process.env.ELEVENLABS_API_KEY,
  voiceId = DEFAULT_VOICE_ID,
  modelId = DEFAULT_MODEL_ID,
  fetchImpl = globalThis.fetch,
}) {
  if (!isValidKey(apiKey)) {
    return {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Audio narration service is not configured.' }),
    };
  }

  if (typeof text !== 'string' || text.trim().length === 0) {
    return {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Narration text is required.' }),
    };
  }

  const cleanText = text.trim();
  if (cleanText.length > MAX_TEXT_LENGTH) {
    return {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: `Narration text must be ${MAX_TEXT_LENGTH} characters or fewer.` }),
    };
  }

  if (typeof fetchImpl !== 'function') {
    return {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Server fetch implementation is unavailable.' }),
    };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const endpoint = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_64`;
    const upstream = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey.trim(),
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text: cleanText,
        model_id: modelId,
      }),
      signal: controller.signal,
    });

    if (upstream.status === 429) {
      return {
        status: 429,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Audio generation limit reached. Please try again later.' }),
      };
    }

    if (upstream.status === 401 || upstream.status === 403) {
      return {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Audio narration authentication failed.' }),
      };
    }

    if (!upstream.ok) {
      return {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Audio narration failed to generate.' }),
      };
    }

    const audioBuffer = Buffer.from(await upstream.arrayBuffer());
    if (audioBuffer.length === 0) {
      return {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Audio narration returned empty output.' }),
      };
    }

    return {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=86400',
      },
      body: audioBuffer,
    };
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return {
        status: 504,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Audio narration request timed out.' }),
      };
    }
    return {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Unable to reach audio narration service.' }),
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);

  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 16384) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Method not allowed. Use POST.' }));
    return;
  }

  let payload;
  try {
    payload = await readJsonBody(req);
  } catch (err) {
    res.statusCode = err?.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Invalid request body.' }));
    return;
  }

  const result = await synthesizeSpeech({ text: payload?.text });
  res.statusCode = result.status;
  for (const [k, v] of Object.entries(result.headers)) {
    res.setHeader(k, v);
  }
  res.end(result.body);
}
