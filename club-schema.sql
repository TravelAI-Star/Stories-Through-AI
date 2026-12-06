create table if not exists public.explorer_profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 alias text not null check (char_length(trim(alias)) between 1 and 30),
 stamps integer not null default 0 check (stamps between 0 and 10000)
);
alter table public.explorer_profiles enable row level security;
revoke all on public.explorer_profiles from anon, authenticated;
grant select (alias,stamps) on public.explorer_profiles to anon;
grant select, insert, update, delete on public.explorer_profiles to authenticated;
create policy "Public rankings" on public.explorer_profiles for select to anon, authenticated using (true);
create policy "Create own profile" on public.explorer_profiles for insert to authenticated with check (auth.uid() = id);
create policy "Update own profile" on public.explorer_profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
create policy "Delete own profile" on public.explorer_profiles for delete to authenticated using (auth.uid() = id);
