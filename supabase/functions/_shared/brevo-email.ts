export type BrevoMessage = {
  apiKey: string;
  fromEmail: string;
  toEmail: string;
  subject: string;
  htmlContent: string;
  textContent: string;
  idempotencyKey: string;
};

export type BrevoSendResult =
  | { kind: 'accepted'; messageId: string | null }
  | { kind: 'retry'; errorCode: string; retryAfterSeconds: number | null }
  | { kind: 'blocked'; errorCode: string };

type BrevoResponseBody = { messageId?: unknown; code?: unknown; message?: unknown };

function retryDelay(response: Response): number | null {
  const retryAfter = response.headers.get('retry-after');
  if (retryAfter) {
    const seconds = Number(retryAfter);
    if (Number.isFinite(seconds) && seconds >= 0)
      return Math.min(86_400, Math.max(1, Math.ceil(seconds)));
    const timestamp = Date.parse(retryAfter);
    if (Number.isFinite(timestamp))
      return Math.min(86_400, Math.max(1, Math.ceil((timestamp - Date.now()) / 1000)));
  }

  const reset = Number(response.headers.get('x-sib-ratelimit-reset'));
  return Number.isFinite(reset) && reset > 0 ? Math.min(86_400, Math.ceil(reset)) : null;
}

export async function sendBrevoEmail(
  message: BrevoMessage,
  fetcher: typeof fetch = fetch,
): Promise<BrevoSendResult> {
  let response: Response;
  try {
    response = await fetcher('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'api-key': message.apiKey,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        sender: { name: 'ONE MORE', email: message.fromEmail },
        to: [{ email: message.toEmail }],
        subject: message.subject,
        htmlContent: message.htmlContent,
        textContent: message.textContent,
        headers: {
          idempotencyKey: message.idempotencyKey,
          'X-Mailin-custom': `one-more-outbox:${message.idempotencyKey}`,
        },
      }),
    });
  } catch {
    return { kind: 'retry', errorCode: 'provider_network_error', retryAfterSeconds: null };
  }

  const body = (await response.json().catch(() => ({}))) as BrevoResponseBody;
  if (response.ok) {
    return {
      kind: 'accepted',
      messageId: typeof body.messageId === 'string' ? body.messageId : null,
    };
  }

  // Brevo returns this for a repeated idempotency key within its 30-minute TTL.
  // The original request was already processed, so do not resend it.
  if (response.status === 400 && body.code === 'duplicate_parameter') {
    return { kind: 'accepted', messageId: null };
  }
  if (response.status === 401)
    return { kind: 'blocked', errorCode: 'provider_authentication_failed' };
  if (response.status === 403) return { kind: 'blocked', errorCode: 'provider_permission_denied' };
  if (response.status === 402) {
    return { kind: 'retry', errorCode: 'provider_quota_exceeded', retryAfterSeconds: null };
  }
  if (response.status === 429) {
    return {
      kind: 'retry',
      errorCode: 'provider_rate_limited',
      retryAfterSeconds: retryDelay(response),
    };
  }
  if (response.status === 408 || response.status >= 500) {
    return { kind: 'retry', errorCode: 'provider_temporary_failure', retryAfterSeconds: null };
  }
  return { kind: 'blocked', errorCode: 'provider_request_rejected' };
}
