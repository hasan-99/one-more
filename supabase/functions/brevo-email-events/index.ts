import { createClient } from 'npm:@supabase/supabase-js@2.119.0';
import { parseBrevoEmailEvent } from '../_shared/brevo-email-events.ts';

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

Deno.serve(async (request) => {
  if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405);
  const webhookToken = Deno.env.get('BREVO_WEBHOOK_TOKEN');
  if (!webhookToken || request.headers.get('x-one-more-webhook-token') !== webhookToken)
    return json({ error: 'unauthorized' }, 401);

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const secretKeysJson = Deno.env.get('SUPABASE_SECRET_KEYS');
  const legacyServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  let serviceKey = legacyServiceKey;
  if (!serviceKey && secretKeysJson) {
    try {
      const secretKeys = JSON.parse(secretKeysJson) as Record<string, string>;
      serviceKey = secretKeys.default;
    } catch {
      return json({ error: 'server_configuration_invalid' }, 500);
    }
  }
  if (!supabaseUrl || !serviceKey) return json({ error: 'server_configuration_invalid' }, 500);

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ error: 'invalid_payload' }, 400);
  }
  const events = Array.isArray(payload) ? payload : [payload];
  if (events.length > 500) return json({ error: 'batch_too_large' }, 413);

  const admin = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  let recorded = 0;
  let ignored = 0;
  for (const item of events) {
    if (typeof item !== 'object' || item === null) {
      ignored += 1;
      continue;
    }
    const parsed = parseBrevoEmailEvent(item);
    if (!parsed) {
      ignored += 1;
      continue;
    }
    const { data, error } = await admin.rpc('record_notification_email_event', {
      p_outbox_id: parsed.outboxId,
      p_delivery_status: parsed.deliveryStatus,
      p_provider_message_id: parsed.providerMessageId,
    });
    if (error) return json({ error: 'delivery_event_record_failed' }, 500);
    if (data) recorded += 1;
    else ignored += 1;
  }
  return json({ status: 'processed', recorded, ignored });
});
