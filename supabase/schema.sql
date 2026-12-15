-- GASLYSKILLS HUB — SUPABASE POSTGRESQL SCHEMA, INDEXES & RLS
-- Region yang disarankan: ap-southeast-1 (Singapura)

create extension if not exists "pgcrypto";

-- 1. Tabel Profil Member & Allowlist
create table if not exists public.member_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null default 'Member',
  role text not null default 'USER' check (role in ('USER', 'MEMBER', 'ADMIN')),
  membership_status text not null default 'PENDING' check (membership_status in ('PENDING', 'ACTIVE', 'SUSPENDED')),
  source_channel text default 'google_oauth',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Tabel Galeri WebApps
create table if not exists public.apps_showcase (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  description_md text not null default '',
  category text not null,
  badge_type text not null default 'PUBLIC' check (badge_type in ('PUBLIC', 'MEMBER')),
  app_url text not null,
  thumbnail_url text not null,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Tabel Panduan & Tips-Trik
create table if not exists public.guides (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null,
  content_md text not null default '',
  guide_type text not null default 'guide' check (guide_type in ('guide', 'tip')),
  category text not null,
  access_level text not null default 'public' check (access_level in ('public', 'member')),
  reading_time_min integer not null default 3,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Tabel Jadwal Webinar
create table if not exists public.webinars (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  speaker_name text not null,
  scheduled_at timestamptz not null,
  duration_min integer not null default 60,
  registration_url text,
  recording_url text,
  status text not null default 'upcoming' check (status in ('upcoming', 'completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Tabel Favorit Member
create table if not exists public.member_favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  target_type text not null check (target_type in ('app', 'guide')),
  target_id uuid not null,
  created_at timestamptz not null default now(),
  unique (user_id, target_type, target_id)
);

-- 6. Tabel Pendaftaran Webinar
create table if not exists public.webinar_registrations (
  id uuid primary key default gen_random_uuid(),
  webinar_id uuid not null references public.webinars(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  attendee_email text not null,
  attendee_name text not null,
  status text not null default 'REGISTERED' check (status in ('REGISTERED', 'CANCELLED')),
  synced_to_sheets_at timestamptz,
  created_at timestamptz not null default now(),
  unique (webinar_id, user_id)
);

-- Indeks Performa Wajib (< 100 ms)
create index if not exists idx_apps_showcase_list on public.apps_showcase (is_published, category, created_at desc);
create index if not exists idx_guides_list on public.guides (is_published, guide_type, category);
create index if not exists idx_webinars_schedule on public.webinars (status, scheduled_at asc);
create index if not exists idx_favorites_user on public.member_favorites (user_id);

-- Aktifkan RLS pada semua tabel
alter table public.member_profiles enable row level security;
alter table public.apps_showcase enable row level security;
alter table public.guides enable row level security;
alter table public.webinars enable row level security;
alter table public.member_favorites enable row level security;
alter table public.webinar_registrations enable row level security;

-- Fungsi helper cek status member aktif & admin
create or replace function public.is_active_member()
returns boolean language sql stable security definer as $$
  select exists (
    select 1 from public.member_profiles
    where id = auth.uid() and membership_status = 'ACTIVE'
  );
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer as $$
  select exists (
    select 1 from public.member_profiles
    where id = auth.uid() and role = 'ADMIN'
  );
$$;

-- Kebijakan RLS
create policy "Publik baca apps terbit" on public.apps_showcase
  for select using (is_published = true or public.is_admin());

create policy "Admin kelola apps" on public.apps_showcase
  for all using (public.is_admin());

create policy "Baca panduan sesuai akses" on public.guides
  for select using (
    (is_published = true and (access_level = 'public' or public.is_active_member()))
    or public.is_admin()
  );

create policy "Admin kelola guides" on public.guides
  for all using (public.is_admin());

create policy "Publik baca webinar" on public.webinars
  for select using (true);

create policy "Admin kelola webinar" on public.webinars
  for all using (public.is_admin());

create policy "User baca profil sendiri" on public.member_profiles
  for select using (id = auth.uid() or public.is_admin());

create policy "User kelola favorit sendiri" on public.member_favorites
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "User lihat & daftar webinar sendiri" on public.webinar_registrations
  for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid());
