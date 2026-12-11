-- CINARA - Sistema Maestro de Catalogo Audiovisual (2000-2026)
-- 16 tablas independientes con trazabilidad de procedencia y derechos de imagen

create extension if not exists "pgcrypto";

create table if not exists public.productions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  production_kind text not null check (production_kind in ('movie', 'series')),
  original_title text not null,
  international_title text not null,
  spanish_title text not null,
  release_year integer not null check (release_year >= 1888 and release_year <= 2100),
  release_date date,
  original_language text not null,
  production_status text not null default 'released',
  synopsis text not null,
  popularity_score numeric(6,2) not null default 0,
  rating_average numeric(4,2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.movies (
  production_id uuid primary key references public.productions(id) on delete cascade,
  runtime_minutes integer check (runtime_minutes is null or runtime_minutes > 0),
  box_office_status text not null default 'documented'
);

create table if not exists public.series (
  production_id uuid primary key references public.productions(id) on delete cascade,
  seasons_count integer not null default 1 check (seasons_count >= 0),
  episodes_count integer not null default 0 check (episodes_count >= 0),
  start_year integer check (start_year >= 1888 and start_year <= 2100),
  end_year integer check (end_year >= 1888 and end_year <= 2100),
  series_status text not null default 'en_emision' check (
    series_status in ('en_emision', 'finalizada', 'cancelada', 'pendiente_estreno')
  )
);

create table if not exists public.seasons (
  id uuid primary key default gen_random_uuid(),
  series_production_id uuid not null references public.series(production_id) on delete cascade,
  season_number integer not null check (season_number >= 1),
  title text not null,
  release_date date,
  episodes_count integer not null default 0 check (episodes_count >= 0),
  unique (series_production_id, season_number)
);

create table if not exists public.episodes (
  id uuid primary key default gen_random_uuid(),
  season_id uuid not null references public.seasons(id) on delete cascade,
  episode_number integer not null check (episode_number >= 1),
  title text not null,
  air_date date,
  runtime_minutes integer check (runtime_minutes is null or runtime_minutes > 0),
  unique (season_id, episode_number)
);

create table if not exists public.people (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  wikidata_qid text unique,
  birth_year integer,
  country_code text,
  created_at timestamptz not null default now()
);

create table if not exists public.production_cast (
  id uuid primary key default gen_random_uuid(),
  production_id uuid not null references public.productions(id) on delete cascade,
  person_id uuid not null references public.people(id) on delete cascade,
  character_name text not null default '',
  billing_order integer not null default 1,
  unique (production_id, person_id, character_name)
);

create table if not exists public.production_crew (
  id uuid primary key default gen_random_uuid(),
  production_id uuid not null references public.productions(id) on delete cascade,
  person_id uuid not null references public.people(id) on delete cascade,
  role_type text not null check (role_type in ('director', 'creator', 'writer', 'studio')),
  role_label text not null,
  unique (production_id, person_id, role_type)
);

create table if not exists public.genres (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null unique,
  category_group text not null default 'general'
);

create table if not exists public.production_genres (
  production_id uuid not null references public.productions(id) on delete cascade,
  genre_id uuid not null references public.genres(id) on delete cascade,
  primary key (production_id, genre_id)
);

create table if not exists public.countries (
  id uuid primary key default gen_random_uuid(),
  iso_code text not null unique,
  name text not null unique,
  region text not null default 'other' check (region in ('latam', 'na', 'eu', 'asia', 'other'))
);

create table if not exists public.production_countries (
  production_id uuid not null references public.productions(id) on delete cascade,
  country_id uuid not null references public.countries(id) on delete cascade,
  primary key (production_id, country_id)
);

create table if not exists public.images (
  id uuid primary key default gen_random_uuid(),
  production_id uuid not null references public.productions(id) on delete cascade,
  image_role text not null default 'primary' check (image_role in ('primary', 'secondary')),
  image_url text not null,
  width integer,
  height integer,
  is_broken boolean not null default false,
  last_checked_at timestamptz not null default now(),
  unique (production_id, image_url)
);

create table if not exists public.image_licenses (
  id uuid primary key default gen_random_uuid(),
  image_id uuid not null unique references public.images(id) on delete cascade,
  author_name text not null,
  source_name text not null,
  license_name text not null,
  license_url text not null,
  attribution_text text not null,
  commercial_use_allowed boolean not null default false,
  verified_at timestamptz not null default now(),
  authorization_status text not null default 'pending_review' check (
    authorization_status in ('approved', 'pending_review', 'rejected')
  )
);

create table if not exists public.external_identifiers (
  id uuid primary key default gen_random_uuid(),
  production_id uuid not null references public.productions(id) on delete cascade,
  source_system text not null check (source_system in ('wikidata', 'commons', 'tmdb_licensed')),
  external_id text not null,
  external_url text not null,
  unique (source_system, external_id)
);

create table if not exists public.data_sources (
  id uuid primary key default gen_random_uuid(),
  production_id uuid not null references public.productions(id) on delete cascade,
  field_name text not null,
  source_name text not null,
  source_url text not null,
  license_note text not null,
  fetched_at timestamptz not null default now(),
  unique (production_id, field_name, source_name)
);

create index if not exists idx_productions_year on public.productions(release_year);
create index if not exists idx_productions_kind on public.productions(production_kind);
create index if not exists idx_productions_popularity on public.productions(popularity_score desc);
create index if not exists idx_images_broken on public.images(is_broken);
