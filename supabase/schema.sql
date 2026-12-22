-- Already run in the Supabase SQL editor. Kept here for reference.
create table public.rsvps (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 80),
  attending text not null check (attending in ('yes','maybe','no')),
  plus_ones int not null default 0 check (plus_ones between 0 and 5),
  note text check (char_length(note) <= 500),
  phone text check (char_length(phone) <= 30),
  sms_consent boolean not null default false,
  check (not sms_consent or phone is not null)
);
alter table public.rsvps enable row level security;
revoke all on public.rsvps from anon, authenticated;
grant insert (name, attending, plus_ones, note, phone, sms_consent) on public.rsvps to anon;
create policy "anyone can rsvp" on public.rsvps for insert to anon with check (true);
