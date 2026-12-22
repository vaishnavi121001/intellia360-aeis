import { describe, it, expect, vi } from 'vitest';
import { synthesizeSpeech } from '../../api/tts.js';

describe('ElevenLabs server-side TTS endpoint', () => {
  it('returns 503 when ELEVENLABS_API_KEY is missing or left as a placeholder', async () => {
    const missing = await synthesizeSpeech({ text: 'Hello Explorer!', apiKey: '' });
    expect(missing.status).toBe(503);

    const placeholder = await synthesizeSpeech({
      text: 'Hello Explorer!',
      apiKey: 'your_actual_elevenlabs_api_key',
    });
    expect(placeholder.status).toBe(503);
  });

  it('validates empty and overly long narration text', async () => {
    const empty = await synthesizeSpeech({ text: '   ', apiKey: 'test-key-value' });
    expect(empty.status).toBe(400);

    const tooLong = await synthesizeSpeech({ text: 'a'.repeat(601), apiKey: 'test-key-value' });
    expect(tooLong.status).toBe(400);
  });

  it('handles upstream 429 rate limits and 401 auth errors without leaking the key', async () => {
    const secret = 'secret-fake-test-value-999';
    const rateLimited = await synthesizeSpeech({
      text: 'Read this sentence.',
      apiKey: secret,
      fetchImpl: vi.fn().mockResolvedValue({ status: 429, ok: false }),
    });
    expect(rateLimited.status).toBe(429);
    expect(rateLimited.body).not.toContain(secret);

    const authFailed = await synthesizeSpeech({
      text: 'Read this sentence.',
      apiKey: secret,
      fetchImpl: vi.fn().mockResolvedValue({ status: 401, ok: false }),
    });
    expect(authFailed.status).toBe(502);
    expect(authFailed.body).not.toContain(secret);
  });

  it('returns audio/mpeg and sends xi-api-key header server-side on success', async () => {
    const fakeMp3 = new Uint8Array([73, 68, 51, 3, 0, 0, 0, 0]).buffer;
    const mockFetch = vi.fn().mockResolvedValue({
      status: 200,
      ok: true,
      arrayBuffer: async () => fakeMp3,
    });

    const result = await synthesizeSpeech({
      text: 'Well done!',
      apiKey: 'fake-server-key',
      fetchImpl: mockFetch,
    });

    expect(result.status).toBe(200);
    expect(result.headers['Content-Type']).toBe('audio/mpeg');
    expect(Buffer.isBuffer(result.body)).toBe(true);
    expect(mockFetch).toHaveBeenCalledTimes(1);
    const [url, options] = mockFetch.mock.calls[0];
    expect(url).toContain('https://api.elevenlabs.io/v1/text-to-speech/');
    expect(options.headers['xi-api-key']).toBe('fake-server-key');
  });
});
