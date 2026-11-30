export type BrevoEmailDeliveryStatus =
  'accepted' | 'sent' | 'delivered' | 'deferred' | 'bounced' | 'blocked' | 'spam' | 'error';

export type BrevoEmailEvent = {
  event?: unknown;
  'X-Mailin-custom'?: unknown;
  'x-mailin-custom'?: unknown;
  'message-id'?: unknown;
  messageId?: unknown;
};

export type ParsedBrevoEmailEvent = {
  outboxId: string;
  deliveryStatus: Exclude<BrevoEmailDeliveryStatus, 'accepted'>;
  providerMessageId: string | null;
};

const eventStatuses: Record<string, ParsedBrevoEmailEvent['deliveryStatus'] | undefined> = {
  sent: 'sent',
  delivered: 'delivered',
  deferred: 'deferred',
  soft_bounce: 'bounced',
  hard_bounce: 'bounced',
  invalid_email: 'bounced',
  blocked: 'blocked',
  spam: 'spam',
  error: 'error',
};

const outboxHeader =
  /^one-more-outbox:([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;

export function parseBrevoEmailEvent(event: BrevoEmailEvent): ParsedBrevoEmailEvent | null {
  if (typeof event.event !== 'string') return null;
  const deliveryStatus = eventStatuses[event.event.toLowerCase()];
  const customHeader = event['X-Mailin-custom'] ?? event['x-mailin-custom'];
  if (typeof customHeader !== 'string') return null;
  const match = outboxHeader.exec(customHeader);
  if (!match || !deliveryStatus) return null;
  const messageId = event['message-id'] ?? event.messageId;
  return {
    outboxId: match[1].toLowerCase(),
    deliveryStatus,
    providerMessageId: typeof messageId === 'string' ? messageId : null,
  };
}
