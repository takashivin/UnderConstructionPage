create table if not exists public.saran (
  id bigint generated always as identity primary key,
  nama text not null default 'Anonim' check (char_length(nama) <= 80),
  pesan text not null check (char_length(trim(pesan)) > 0 and char_length(pesan) <= 1000),
  created_at timestamptz not null default now()
);

alter table public.saran enable row level security;

revoke all on table public.saran from anon, authenticated;
grant insert on table public.saran to anon, authenticated;

drop policy if exists "allow_public_insert_feedback" on public.saran;

create policy "allow_public_insert_feedback"
on public.saran
for insert
to anon, authenticated
with check (
  char_length(nama) <= 80
  and char_length(trim(pesan)) > 0
  and char_length(pesan) <= 1000
);
