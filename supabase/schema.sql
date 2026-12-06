-- Run this once in Supabase: Dashboard -> SQL Editor -> New query -> paste -> Run

-- 1. Table for the contact form messages
create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 200),
  message text not null check (char_length(message) between 10 and 5000)
);

-- 2. Row Level Security: nothing is allowed unless a policy allows it
alter table public.contact_messages enable row level security;

-- 3. Visitors of the website may ONLY add new messages.
--    They can not read, change or delete messages.
--    You read them yourself in the Supabase dashboard (Table Editor).
create policy "Visitors can send messages"
  on public.contact_messages
  for insert
  to anon
  with check (true);
