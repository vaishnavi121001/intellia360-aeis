import {
  DEFAULT_MODEL_ID,
  DEFAULT_VOICE_ID,
  ROLE_VOICE_IDS,
  VOICE_SETTINGS,
} from '../src/utils/voiceConfig.js';

const PLACEHOLDER_KEYS = new Set([
  '',
  'your_api_key_here',
  'your_elevenlabs_api_key_here',
  'your_voice_id_here',
]);

function isConfiguredValue(val) {
  const clean = String(val || '').trim();
  return Boolean(clean) && !PLACEHOLDER_KEYS.has(clean);
}

function resolveVoiceId(voiceRole, envVoiceId) {
  const primary = isConfiguredValue(envVoiceId) ? envVoiceId.trim() : DEFAULT_VOICE_ID;
  if (!voiceRole || voiceRole === 'narrator' || voiceRole === 'byte' || voiceRole === 'speakerA') {
    return primary;
  }
  return ROLE_VOICE_IDS[voiceRole] || primary;
}

async function callElevenLabs({ apiKey, voiceId, modelId, text, settings }) {
  return fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
    method: 'POST',
    signal: AbortSignal.timeout(20000),
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text,
      model_id: modelId,
      voice_settings: settings,
    }),
  });
}

export default async function handler(req, res) {
  const apiKey = (process.env.ELEVENLABS_API_KEY || '').trim();
  const envVoiceId = (process.env.ELEVENLABS_VOICE_ID || '').trim();
  const modelId = isConfiguredValue(process.env.ELEVENLABS_MODEL_ID)
    ? process.env.ELEVENLABS_MODEL_ID.trim()
    : DEFAULT_MODEL_ID;

  const hasKey = isConfiguredValue(apiKey);

  if (req.method === 'GET') {
    return res.status(200).json({
      configured: hasKey,
      mode: hasKey ? 'elevenlabs' : 'fallback',
      modelId,
      message: hasKey
        ? 'ElevenLabs narration endpoint is ready.'
        : 'ELEVENLABS_API_KEY is not configured yet. Using built-in browser speech fallback.',
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { text, style = 'narration', voiceRole = 'narrator' } = req.body || {};
  const cleanText = typeof text === 'string' ? text.trim() : '';

  if (!cleanText || cleanText.length > 900) {
    return res.status(400).json({
      error: 'Text must be a non-empty string up to 900 characters.',
    });
  }

  if (!hasKey) {
    return res.status(503).json({
      error: 'ELEVENLABS_API_KEY not configured',
      fallback: true,
    });
  }

  const primaryVoiceId = isConfiguredValue(envVoiceId) ? envVoiceId : DEFAULT_VOICE_ID;
  const chosenVoiceId = resolveVoiceId(voiceRole, envVoiceId);
  const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.narration;

  try {
    let upstream = await callElevenLabs({
      apiKey,
      voiceId: chosenVoiceId,
      modelId,
      text: cleanText,
      settings,
    });

    // Fallback to primary configured voice if a secondary speaker role voice is unavailable
    if (!upstream.ok && chosenVoiceId !== primaryVoiceId && (upstream.status === 400 || upstream.status === 404)) {
      upstream = await callElevenLabs({
        apiKey,
        voiceId: primaryVoiceId,
        modelId,
        text: cleanText,
        settings,
      });
    }

    if (!upstream.ok) {
      const mappedStatus = [401, 403, 429, 500, 502].includes(upstream.status)
        ? upstream.status
        : 502;
      return res.status(mappedStatus).json({
        error: `ElevenLabs returned status ${upstream.status}`,
        fallback: true,
      });
    }

    const audioBuffer = Buffer.from(await upstream.arrayBuffer());
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.status(200).send(audioBuffer);
  } catch {
    return res.status(502).json({
      error: 'Unable to reach ElevenLabs audio service.',
      fallback: true,
    });
  }
}
