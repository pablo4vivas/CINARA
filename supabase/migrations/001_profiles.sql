create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text not null,
  bio text default '',
  avatar_url text,
  favorite_genres text[] default '{}',
  is_private boolean default false,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null,
  constraint username_length check (char_length(username) >= 3 and char_length(username) <= 30)
);

alter table public.profiles enable row level security;

create policy "Perfiles visibles para todos"
  on public.profiles for select using (true);

create policy "Usuarios crean su propio perfil"
  on public.profiles for insert with check (auth.uid() = id);

create policy "Usuarios editan su propio perfil"
  on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
