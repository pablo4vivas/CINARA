create table if not exists public.user_library (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title_slug text not null,
  status text not null check (status in ('pendiente', 'viendo', 'visto', 'abandonado')),
  user_rating numeric(3,1) check (user_rating is null or (user_rating >= 1.0 and user_rating <= 10.0)),
  recommended boolean default false not null,
  progress_label text default 'Sin iniciar' not null,
  updated_at timestamptz default now() not null,
  unique (user_id, title_slug)
);

alter table public.user_library enable row level security;

create policy "Lectura publica de biblioteca"
  on public.user_library for select using (true);

create policy "Usuarios insertan su biblioteca"
  on public.user_library for insert with check (auth.uid() = user_id);

create policy "Usuarios actualizan su biblioteca"
  on public.user_library for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Usuarios borran su biblioteca"
  on public.user_library for delete using (auth.uid() = user_id);
