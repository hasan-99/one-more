begin;
create extension if not exists pgtap with schema extensions;
select plan(11);

insert into auth.users(id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data)
values ('00000000-0000-4000-8000-000000000691', 'authenticated', 'authenticated', 'brevo-retry@example.invalid', '', now(), '{"provider":"email","providers":["email"]}');

insert into public.notification_outbox(id, recipient_id, event_type, email_attempts)
values ('00000000-0000-4000-8000-000000000692', '00000000-0000-4000-8000-000000000691', 'challenge_cancelled', 6);

set local role service_role;
select is((select count(*)::integer from public.claim_notification_outbox('00000000-0000-4000-8000-000000000692')), 1, 'rows continue retrying after the former six-attempt ceiling');
select is(public.finish_notification_email('00000000-0000-4000-8000-000000000692', 'failed', 'provider_quota_exceeded', null), true, 'quota failures remain queued');
reset role;

select is((select email_attempts from public.notification_outbox where id = '00000000-0000-4000-8000-000000000692'), 7, 'attempt count is preserved beyond six');
select is((select email_status from public.notification_outbox where id = '00000000-0000-4000-8000-000000000692'), 'failed', 'quota failure stays retryable');
select ok((select email_next_attempt_at between now() + interval '23 hours' and now() + interval '25 hours' from public.notification_outbox where id = '00000000-0000-4000-8000-000000000692'), 'quota retry is delayed approximately one day');

set local role service_role;
select is(public.record_notification_email_event('00000000-0000-4000-8000-000000000692', 'delivered', 'brevo-message-id'), true, 'delivery webhook records provider delivery');
reset role;
update public.notification_outbox set email_next_attempt_at = now() where id = '00000000-0000-4000-8000-000000000692';
set local role service_role;
select is((select count(*)::integer from public.claim_notification_outbox('00000000-0000-4000-8000-000000000692')), 1, 'retry can be claimed after quota reset');
select is(public.finish_notification_email('00000000-0000-4000-8000-000000000692', 'sent', null, null, 'brevo-message-id'), true, 'provider acceptance can be recorded after retry');
reset role;
select is((select email_delivery_status from public.notification_outbox where id = '00000000-0000-4000-8000-000000000692'), 'delivered', 'late acceptance does not downgrade confirmed delivery');

insert into public.notification_outbox(id, recipient_id, event_type)
values ('00000000-0000-4000-8000-000000000693', '00000000-0000-4000-8000-000000000691', 'challenge_cancelled');
set local role service_role;
select is((select count(*)::integer from public.claim_notification_outbox('00000000-0000-4000-8000-000000000693')), 1, 'permanent provider rejection can be claimed for classification');
select is(public.finish_notification_email('00000000-0000-4000-8000-000000000693', 'blocked', 'provider_sender_rejected', null), true, 'permanent provider rejection is retained as blocked');
reset role;

select * from finish();
rollback;
