alter table public.notification_outbox
  drop constraint notification_outbox_email_attempts_check,
  alter column email_attempts type integer using email_attempts::integer,
  add constraint notification_outbox_email_attempts_check check (email_attempts >= 0),
  drop constraint notification_outbox_email_status_check,
  add constraint notification_outbox_email_status_check
    check (email_status in ('pending', 'processing', 'sent', 'suppressed', 'failed', 'blocked')),
  add column email_provider_message_id text,
  add column email_delivery_status text
    check (email_delivery_status in ('accepted', 'sent', 'delivered', 'deferred', 'bounced', 'blocked', 'spam', 'error'));

update public.notification_outbox
set email_delivery_status = 'accepted'
where email_status = 'sent' and email_delivery_status is null;

create or replace function public.claim_notification_outbox(p_outbox_id uuid)
returns setof public.notification_outbox
language sql
security definer
set search_path = ''
as $$
  update public.notification_outbox as outbox set
    email_status = 'processing',
    email_attempts = email_attempts + 1,
    email_last_attempt_at = now(),
    email_error_code = null
  where outbox.id = p_outbox_id
    and outbox.email_status in ('pending', 'failed')
    and outbox.email_next_attempt_at <= now()
  returning outbox.*
$$;
revoke all on function public.claim_notification_outbox(uuid) from public, anon, authenticated;
grant execute on function public.claim_notification_outbox(uuid) to service_role;

drop function public.finish_notification_email(uuid, text, text);
drop function if exists public.finish_notification_email(uuid, text, text, integer);
create function public.finish_notification_email(
  p_outbox_id uuid,
  p_status text,
  p_error_code text default null,
  p_retry_after_seconds integer default null,
  p_provider_message_id text default null
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_status not in ('sent', 'suppressed', 'failed', 'blocked') then
    raise exception 'invalid_email_status' using errcode = '22023';
  end if;
  update public.notification_outbox set
    email_status = p_status,
    email_sent_at = case when p_status = 'sent' then now() else null end,
    email_delivery_status = case
      when p_status = 'sent' and email_delivery_status is null then 'accepted'
      else email_delivery_status end,
    email_provider_message_id = case when p_status = 'sent'
      then coalesce(p_provider_message_id, email_provider_message_id) else email_provider_message_id end,
    email_error_code = case when p_status in ('failed', 'blocked')
      then left(coalesce(p_error_code, 'delivery_failed'), 64) else null end,
    email_next_attempt_at = case
      when p_status <> 'failed' then email_next_attempt_at
      when p_error_code = 'provider_quota_exceeded' then now() + interval '1 day'
      when p_error_code = 'provider_rate_limited' and p_retry_after_seconds is not null
        then now() + make_interval(secs => least(86400, greatest(1, p_retry_after_seconds)))
      when p_error_code = 'provider_rate_limited' then now() + interval '15 minutes'
      else now() + make_interval(mins => least(1440, power(2, least(email_attempts, 10))::integer))
    end
  where id = p_outbox_id and email_status = 'processing';
  return found;
end;
$$;
revoke all on function public.finish_notification_email(uuid, text, text, integer, text) from public, anon, authenticated;
grant execute on function public.finish_notification_email(uuid, text, text, integer, text) to service_role;

create function public.record_notification_email_event(
  p_outbox_id uuid,
  p_delivery_status text,
  p_provider_message_id text default null
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_delivery_status not in ('sent', 'delivered', 'deferred', 'bounced', 'blocked', 'spam', 'error') then
    raise exception 'invalid_email_delivery_status' using errcode = '22023';
  end if;
  update public.notification_outbox set
    email_delivery_status = case
      when email_delivery_status = 'delivered' then 'delivered'
      else p_delivery_status end,
    email_provider_message_id = coalesce(p_provider_message_id, email_provider_message_id)
  where id = p_outbox_id;
  return found;
end;
$$;
revoke all on function public.record_notification_email_event(uuid, text, text) from public, anon, authenticated;
grant execute on function public.record_notification_email_event(uuid, text, text) to service_role;
