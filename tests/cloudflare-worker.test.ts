import { afterEach, describe, expect, it, vi } from 'vitest';
import worker from '../cloudflare-worker.js';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const env = {
  NOTION_TOKEN: 'test-token',
  NOTION_DATABASE_ID: 'test-database',
  TURNSTILE_SECRET: 'test-turnstile-secret',
};

function request(body: Record<string, string>) {
  return new Request('https://worker.example/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('newsletter Worker errors', () => {
  it('does not return upstream Notion error details to the caller', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ success: true }), { status: 200 }))
      .mockResolvedValueOnce(new Response(
        JSON.stringify({ message: 'private upstream diagnostic' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } },
      )));
    const errorLog = vi.spyOn(console, 'error').mockImplementation(() => {});

    const response = await worker.fetch(
      request({ email: 'reader@example.com', name: 'Reader', turnstileToken: 'valid-token' }),
      env,
    );

    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({ error: 'Subscription service unavailable' });
    expect(errorLog).toHaveBeenCalledOnce();
  });

  it('rejects submissions without a Turnstile token before making upstream requests', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const response = await worker.fetch(
      request({ email: 'reader@example.com', name: 'Reader' }),
      env,
    );

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ error: 'Human verification required.' });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('rejects failed Turnstile verification without writing to Notion', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(
      JSON.stringify({ success: false, 'error-codes': ['invalid-input-response'] }),
      { status: 200 },
    ));
    vi.stubGlobal('fetch', fetchMock);

    const response = await worker.fetch(
      request({ email: 'reader@example.com', name: 'Reader', turnstileToken: 'invalid-token' }),
      env,
    );

    expect(response.status).toBe(403);
    await expect(response.json()).resolves.toEqual({
      error: 'Human verification failed. Please try again.',
    });
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0][0]).toBe('https://challenges.cloudflare.com/turnstile/v0/siteverify');
  });

  it('verifies Turnstile before creating the Notion lead', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ success: true }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: 'created' }), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    const response = await worker.fetch(
      request({ email: 'reader@example.com', name: 'Reader', turnstileToken: 'valid-token' }),
      env,
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ success: true });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const verificationRequest = fetchMock.mock.calls[0][1] as RequestInit;
    const verificationBody = new URLSearchParams(verificationRequest.body as string);
    expect(verificationBody.get('secret')).toBe(env.TURNSTILE_SECRET);
    expect(verificationBody.get('response')).toBe('valid-token');
    expect(fetchMock.mock.calls[1][0]).toBe('https://api.notion.com/v1/pages');
  });
});
