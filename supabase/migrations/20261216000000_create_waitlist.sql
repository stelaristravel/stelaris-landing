create table public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  phone text unique,
  first_name text,
  travel_style text,
  source text not null,
  consented_at timestamptz not null,
  token_hash bytea unique,
  created_at timestamptz not null default now(),
  constraint waitlist_contact_present check (email is not null or phone is not null),
  constraint waitlist_email_format check (
    email is null
    or (email = lower(btrim(email)) and char_length(email) <= 254 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$')
  ),
  constraint waitlist_phone_e164 check (phone is null or phone ~ '^\+[1-9][0-9]{6,14}$'),
  constraint waitlist_first_name_length check (first_name is null or char_length(first_name) <= 100),
  constraint waitlist_travel_style_length check (travel_style is null or char_length(travel_style) <= 50),
  constraint waitlist_source_allowed check (source in ('hero', 'final', 'nav', 'plans', 'popup'))
);

alter table public.waitlist enable row level security;

revoke all on table public.waitlist from public, anon, authenticated;

create function public.join_waitlist(p_contact text, p_source text, p_consented boolean, p_token text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_contact text := btrim(coalesce(p_contact, ''));
begin
  if p_consented is not true or p_token is null or p_token !~ '^[0-9a-f]{64}$' then
    raise exception 'invalid waitlist entry' using errcode = '22023';
  end if;

  insert into public.waitlist (email, phone, source, consented_at, token_hash)
  values (
    case when position('@' in v_contact) > 0 then lower(v_contact) end,
    case when position('@' in v_contact) = 0 then v_contact end,
    p_source,
    now(),
    sha256(decode(p_token, 'hex'))
  )
  on conflict do nothing;
exception
  when check_violation or not_null_violation then
    raise exception 'invalid waitlist entry' using errcode = '22023';
end;
$$;

create function public.complete_waitlist(p_token text, p_first_name text, p_travel_style text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_token is null or p_token !~ '^[0-9a-f]{64}$' then
    return;
  end if;

  update public.waitlist
  set first_name = left(nullif(btrim(p_first_name), ''), 100),
      travel_style = left(nullif(btrim(p_travel_style), ''), 50),
      token_hash = null
  where token_hash = sha256(decode(p_token, 'hex'))
    and created_at > now() - interval '1 hour';
end;
$$;

revoke all on function public.join_waitlist(text, text, boolean, text) from public, anon, authenticated;
revoke all on function public.complete_waitlist(text, text, text) from public, anon, authenticated;
grant execute on function public.join_waitlist(text, text, boolean, text) to anon;
grant execute on function public.complete_waitlist(text, text, text) to anon;
