create or replace function private.message_contains_prohibited_terms(p_body text)
returns boolean
language plpgsql
stable
set search_path = ''
as $$
declare
  normalized_body text := ' ' || btrim(regexp_replace(lower(coalesce(p_body, '')), '[^[:alnum:]]+', ' ', 'g')) || ' ';
  prohibited_term text;
begin
  foreach prohibited_term in array array[
    'fuck', 'fucked', 'fucking', 'shit', 'shitty', 'bitch', 'bitches',
    'bastard', 'cunt', 'whore', 'slut', 'retard', 'kill yourself', 'go die',
    'μαλακας', 'μαλάκας', 'μαλακα', 'μαλάκα', 'μαλακια', 'μαλακία',
    'γαμω', 'γαμώ', 'γαμησου', 'γαμήσου', 'σκατα', 'σκατά',
    'πουτανα', 'πουτάνα', 'πουστης', 'πούστης', 'ψοφα', 'ψόφα'
  ] loop
    if position(' ' || prohibited_term || ' ' in normalized_body) > 0 then
      return true;
    end if;
  end loop;

  return false;
end;
$$;

revoke all on function private.message_contains_prohibited_terms(text) from public, anon, authenticated;

create or replace function public.send_match_message(p_match_id uuid,p_body text)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare
  message_id uuid;
  cleaned_body text := btrim(coalesce(p_body,''));
begin
  if auth.uid() is null then raise exception 'authentication_required' using errcode='42501'; end if;
  if not private.can_access_match_chat(p_match_id) then raise exception 'match_chat_access_denied' using errcode='42501'; end if;
  if char_length(cleaned_body) not between 1 and 1000 then raise exception 'invalid_message_length' using errcode='22023'; end if;
  if private.message_contains_prohibited_terms(cleaned_body) then
    raise exception 'objectionable_message_content' using errcode='22023';
  end if;
  insert into public.match_messages(match_id,sender_id,body)
    values(p_match_id,auth.uid(),cleaned_body) returning id into message_id;
  return message_id;
end;
$$;
