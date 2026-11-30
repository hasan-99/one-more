import { describe, expect, it, vi } from 'vitest';

import { sendBrevoEmail } from '../../../supabase/functions/_shared/brevo-email';
import { parseBrevoEmailEvent } from '../../../supabase/functions/_shared/brevo-email-events';

const message = {
  apiKey: 'test-only-key',
  fromEmail: 'notifications@example.test',
  toEmail: 'player@example.test',
  subject: 'Your match is tomorrow',
  htmlContent: '<p>ONE MORE</p>',
  textContent: 'ONE MORE',
  idempotencyKey: '00000000-0000-4000-8000-000000000001',
};

describe('Brevo transactional email adapter', () => {
  it('sends with an explicit ONE MORE sender and a stable idempotency key', async () => {
    const fetcher = vi.fn<typeof fetch>(
      async () => new Response(JSON.stringify({ messageId: 'brevo-message-id' }), { status: 201 }),
    );

    const result = await sendBrevoEmail(message, fetcher);

    expect(result).toEqual({ kind: 'accepted', messageId: 'brevo-message-id' });
    const [, init] = fetcher.mock.calls[0];
    expect(fetcher.mock.calls[0][0]).toBe('https://api.brevo.com/v3/smtp/email');
    expect(init?.headers).toMatchObject({ 'api-key': 'test-only-key' });
    expect(JSON.parse(String(init?.body))).toMatchObject({
      sender: { name: 'ONE MORE', email: message.fromEmail },
      to: [{ email: message.toEmail }],
      headers: {
        idempotencyKey: message.idempotencyKey,
        'X-Mailin-custom': `one-more-outbox:${message.idempotencyKey}`,
      },
      subject: message.subject,
      htmlContent: message.htmlContent,
      textContent: message.textContent,
    });
  });

  it('treats a repeated Brevo idempotency key as already accepted', async () => {
    const fetcher: typeof fetch = async () =>
      new Response(JSON.stringify({ code: 'duplicate_parameter' }), { status: 400 });

    await expect(sendBrevoEmail(message, fetcher)).resolves.toEqual({
      kind: 'accepted',
      messageId: null,
    });
  });

  it('backs off on provider rate limits and daily quota exhaustion', async () => {
    const rateLimited: typeof fetch = async () =>
      new Response('{}', { status: 429, headers: { 'x-sib-ratelimit-reset': '75' } });
    const quotaExceeded: typeof fetch = async () => new Response('{}', { status: 402 });

    await expect(sendBrevoEmail(message, rateLimited)).resolves.toEqual({
      kind: 'retry',
      errorCode: 'provider_rate_limited',
      retryAfterSeconds: 75,
    });
    await expect(sendBrevoEmail(message, quotaExceeded)).resolves.toEqual({
      kind: 'retry',
      errorCode: 'provider_quota_exceeded',
      retryAfterSeconds: null,
    });
  });

  it('blocks permanent credential, permission and request rejections', async () => {
    for (const [status, errorCode] of [
      [401, 'provider_authentication_failed'],
      [403, 'provider_permission_denied'],
      [400, 'provider_request_rejected'],
    ] as const) {
      const fetcher: typeof fetch = async () => new Response('{}', { status });
      await expect(sendBrevoEmail(message, fetcher)).resolves.toEqual({
        kind: 'blocked',
        errorCode,
      });
    }
  });

  it('retries network and temporary provider failures without exposing response bodies', async () => {
    const networkFailure: typeof fetch = async () => {
      throw new Error('network detail');
    };
    const serverFailure: typeof fetch = async () =>
      new Response('private provider response', { status: 503 });

    await expect(sendBrevoEmail(message, networkFailure)).resolves.toMatchObject({
      kind: 'retry',
      errorCode: 'provider_network_error',
    });
    await expect(sendBrevoEmail(message, serverFailure)).resolves.toMatchObject({
      kind: 'retry',
      errorCode: 'provider_temporary_failure',
    });
  });

  it('maps delivery webhooks to only the ONE MORE outbox row named in the custom header', () => {
    expect(
      parseBrevoEmailEvent({
        event: 'delivered',
        'X-Mailin-custom': `one-more-outbox:${message.idempotencyKey}`,
        'message-id': '<brevo-message-id>',
      }),
    ).toEqual({
      outboxId: message.idempotencyKey,
      deliveryStatus: 'delivered',
      providerMessageId: '<brevo-message-id>',
    });
    expect(
      parseBrevoEmailEvent({ event: 'delivered', 'X-Mailin-custom': 'one-more-outbox:not-a-uuid' }),
    ).toBeNull();
    expect(
      parseBrevoEmailEvent({
        event: 'unrelated',
        'X-Mailin-custom': `one-more-outbox:${message.idempotencyKey}`,
      }),
    ).toBeNull();
  });
});
