alter table public.match_message_reports
  add column reviewed_by uuid references auth.users(id) on delete set null,
  add column reviewed_at timestamptz,
  add column review_action text check (review_action in ('message_removed', 'report_dismissed'));

create function private.is_chat_moderator()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'chat_moderator', 'false') = 'true'
$$;
revoke all on function private.is_chat_moderator() from public, anon, authenticated;

create or replace function public.can_review_chat_reports()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select auth.uid() is not null and private.is_chat_moderator()
$$;

create or replace function public.get_chat_moderation_queue(p_limit integer default 50)
returns table(
  report_id uuid,
  match_id uuid,
  match_title text,
  message_id uuid,
  message_author_name text,
  message_body text,
  reason text,
  details text,
  reported_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'authentication_required' using errcode = '42501'; end if;
  if not private.is_chat_moderator() then raise exception 'chat_moderator_required' using errcode = '42501'; end if;

  return query
    select report.id,
      message.match_id,
      match_row.title,
      message.id,
      coalesce(profile.display_name, 'Player'),
      case when message.status = 'removed' then '' else message.body end,
      report.reason,
      report.details,
      report.created_at
    from public.match_message_reports report
    join public.match_messages message on message.id = report.message_id
    join public.matches match_row on match_row.id = message.match_id
    left join public.profiles profile on profile.id = message.sender_id
    where report.status = 'open'
    order by report.created_at asc, report.id
    limit greatest(1, least(coalesce(p_limit, 50), 100));
end;
$$;

create or replace function public.review_chat_message_report(p_report_id uuid, p_action text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_message_id uuid;
  report_status text;
begin
  if auth.uid() is null then raise exception 'authentication_required' using errcode = '42501'; end if;
  if not private.is_chat_moderator() then raise exception 'chat_moderator_required' using errcode = '42501'; end if;
  if p_action is null or p_action not in ('remove_message', 'dismiss_report') then
    raise exception 'invalid_report_action' using errcode = '22023';
  end if;

  select report.message_id, report.status into v_message_id, report_status
    from public.match_message_reports report
    where report.id = p_report_id
    for update;
  if not found then raise exception 'report_not_found' using errcode = '22023'; end if;
  if report_status <> 'open' then raise exception 'report_not_open' using errcode = '22023'; end if;

  if p_action = 'remove_message' then
    update public.match_messages
      set status = 'removed', body = '[removed]'
      where id = v_message_id and status = 'visible';
    update public.match_message_reports
      set status = 'reviewed', reviewed_by = auth.uid(), reviewed_at = clock_timestamp(), review_action = 'message_removed'
      where message_id = v_message_id and status = 'open';
  else
    update public.match_message_reports
      set status = 'dismissed', reviewed_by = auth.uid(), reviewed_at = clock_timestamp(), review_action = 'report_dismissed'
      where id = p_report_id;
  end if;
end;
$$;

create or replace function public.get_match_chat_report_counts(p_match_id uuid)
returns table(message_id uuid, report_count integer, reasons text[])
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'authentication_required' using errcode = '42501'; end if;
  if not exists (
    select 1 from public.matches
    where id = p_match_id and organizer_id = auth.uid() and event_status = 'published'
  ) then raise exception 'match_not_owned' using errcode = '42501'; end if;

  return query
    select report.message_id, count(*)::integer, array_agg(distinct report.reason order by report.reason)
    from public.match_message_reports report
    join public.match_messages message on message.id = report.message_id
    where message.match_id = p_match_id
      and message.sender_id <> auth.uid()
      and report.status = 'open'
    group by report.message_id;
end;
$$;

create or replace function public.moderate_match_message(p_message_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  message_row public.match_messages%rowtype;
  organizer_id uuid;
begin
  if auth.uid() is null then raise exception 'authentication_required' using errcode = '42501'; end if;
  select * into message_row from public.match_messages where id = p_message_id for update;
  if not found then raise exception 'match_not_owned' using errcode = '42501'; end if;
  select match_row.organizer_id into organizer_id from public.matches match_row
    where match_row.id = message_row.match_id and match_row.event_status = 'published';
  if organizer_id is null or organizer_id <> auth.uid() then
    raise exception 'match_not_owned' using errcode = '42501';
  end if;
  if message_row.sender_id = auth.uid() then
    raise exception 'chat_moderator_required' using errcode = '42501';
  end if;

  update public.match_messages set status = 'removed', body = '[removed]'
    where id = p_message_id and status = 'visible';
  update public.match_message_reports
    set status = 'reviewed', reviewed_by = auth.uid(), reviewed_at = clock_timestamp(), review_action = 'message_removed'
    where message_id = p_message_id and status = 'open';
end;
$$;

revoke all on function public.can_review_chat_reports() from public, anon, authenticated;
revoke all on function public.get_chat_moderation_queue(integer) from public, anon, authenticated;
revoke all on function public.review_chat_message_report(uuid, text) from public, anon, authenticated;
revoke all on function public.get_match_chat_report_counts(uuid) from public, anon, authenticated;
revoke all on function public.moderate_match_message(uuid) from public, anon, authenticated;

grant execute on function public.can_review_chat_reports() to authenticated;
grant execute on function public.get_chat_moderation_queue(integer) to authenticated;
grant execute on function public.review_chat_message_report(uuid, text) to authenticated;
grant execute on function public.get_match_chat_report_counts(uuid) to authenticated;
grant execute on function public.moderate_match_message(uuid) to authenticated;
