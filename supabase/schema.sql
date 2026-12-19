-- GASLYSKILLS HUB: SUPABASE POSTGRESQL SCHEMA, INDEXES, TRIGGERS, VIEWS & RLS
-- Architecture Tier: TIER_3_HYBRID_SAAS (GASLY v3.6.0)
-- Region disarankan: ap-southeast-1 (Singapura)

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

-- 6. Tabel Pendaftaran Webinar (dengan jejak sinkronisasi Google Sheets Outbox)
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
create index if not exists idx_webinar_reg_sync on public.webinar_registrations (synced_to_sheets_at) where synced_to_sheets_at is null;

-- Trigger otomatis updated_at (hardened search_path)
create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_apps_updated on public.apps_showcase;
create trigger trg_apps_updated before update on public.apps_showcase
  for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_guides_updated on public.guides;
create trigger trg_guides_updated before update on public.guides
  for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_webinars_updated on public.webinars;
create trigger trg_webinars_updated before update on public.webinars
  for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_member_profiles_updated on public.member_profiles;
create trigger trg_member_profiles_updated before update on public.member_profiles
  for each row execute procedure public.touch_updated_at();

-- Trigger otomatis buat member_profiles saat Google OAuth pertama kali login
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.member_profiles (id, email, full_name, role, membership_status, source_channel)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', 'Member'),
    'USER',
    'PENDING',
    'google_oauth'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Trigger server-side untuk mengisi email/nama peserta dari member_profiles (mencegah spoofing klien)
create or replace function public.populate_webinar_registration_attendee()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_email text;
  v_name text;
begin
  select email, full_name into v_email, v_name
  from public.member_profiles
  where id = new.user_id;

  if v_email is not null and v_email <> '' then
    new.attendee_email := v_email;
  end if;
  if v_name is not null and v_name <> '' then
    new.attendee_name := v_name;
  end if;

  if tg_op = 'INSERT' then
    new.status := 'REGISTERED';
    new.synced_to_sheets_at := null;
  end if;

  return new;
end;
$$;

drop trigger if exists trg_webinar_reg_attendee on public.webinar_registrations;
create trigger trg_webinar_reg_attendee
  before insert or update on public.webinar_registrations
  for each row execute procedure public.populate_webinar_registration_attendee();

-- Aktifkan RLS pada semua tabel
alter table public.member_profiles enable row level security;
alter table public.apps_showcase enable row level security;
alter table public.guides enable row level security;
alter table public.webinars enable row level security;
alter table public.member_favorites enable row level security;
alter table public.webinar_registrations enable row level security;

-- Fungsi helper cek status member aktif & admin (hardened set search_path = public, S-04)
create or replace function public.is_active_member()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.member_profiles
    where id = auth.uid() and membership_status = 'ACTIVE'
  );
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.member_profiles
    where id = auth.uid() and role = 'ADMIN'
  );
$$;

-- View teaser panduan tanpa content_md agar non-member tetap dapat melihat judul & excerpt (S-04)
create or replace view public.guides_teaser
with (security_invoker = false) as
  select
    id,
    slug,
    title,
    excerpt,
    guide_type,
    category,
    access_level,
    reading_time_min,
    created_at
  from public.guides
  where is_published = true;

grant select on public.guides_teaser to anon, authenticated;

-- Kebijakan RLS (idempotent drop + create)
drop policy if exists "Publik baca apps terbit" on public.apps_showcase;
create policy "Publik baca apps terbit" on public.apps_showcase
  for select using (is_published = true or public.is_admin());

drop policy if exists "Admin kelola apps" on public.apps_showcase;
create policy "Admin kelola apps" on public.apps_showcase
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Baca panduan sesuai akses" on public.guides;
create policy "Baca panduan sesuai akses" on public.guides
  for select using (
    (is_published = true and (access_level = 'public' or public.is_active_member()))
    or public.is_admin()
  );

drop policy if exists "Admin kelola guides" on public.guides;
create policy "Admin kelola guides" on public.guides
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Publik baca webinar" on public.webinars;
create policy "Publik baca webinar" on public.webinars
  for select using (true);

drop policy if exists "Admin kelola webinar" on public.webinars;
create policy "Admin kelola webinar" on public.webinars
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "User baca profil sendiri" on public.member_profiles;
create policy "User baca profil sendiri" on public.member_profiles
  for select using (id = auth.uid() or public.is_admin());

drop policy if exists "Admin kelola profil member" on public.member_profiles;
create policy "Admin kelola profil member" on public.member_profiles
  for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "User kelola favorit sendiri" on public.member_favorites;
create policy "User kelola favorit sendiri" on public.member_favorites
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "User lihat & daftar webinar sendiri" on public.webinar_registrations;
create policy "User lihat & daftar webinar sendiri" on public.webinar_registrations
  for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid());

-- 7. Tabel Pengaturan & Konten Dinamis Halaman (dari CMS_SITE_CONFIG Google Sheets)
create table if not exists public.site_settings (
  key text primary key,
  section text not null default 'general',
  value jsonb not null default '{}'::jsonb,
  notes text not null default '',
  updated_at timestamptz not null default now()
);

-- 8. Tabel Galeri Media Google Drive (dari CMS_MEDIA / Admin GDrive Uploader)
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  slot_key text not null unique,
  label text not null,
  drive_file_id text,
  public_url text not null,
  folder_name text not null default 'Gaslyskills-Media',
  mime_type text not null default 'image/jpeg',
  updated_at timestamptz not null default now()
);

create index if not exists idx_site_settings_section on public.site_settings (section);
create index if not exists idx_media_assets_updated on public.media_assets (updated_at desc);

drop trigger if exists trg_site_settings_updated on public.site_settings;
create trigger trg_site_settings_updated before update on public.site_settings
  for each row execute procedure public.touch_updated_at();

drop trigger if exists trg_media_assets_updated on public.media_assets;
create trigger trg_media_assets_updated before update on public.media_assets
  for each row execute procedure public.touch_updated_at();

alter table public.site_settings enable row level security;
alter table public.media_assets enable row level security;

drop policy if exists "Publik baca site_settings" on public.site_settings;
create policy "Publik baca site_settings" on public.site_settings
  for select using (true);

drop policy if exists "Admin kelola site_settings" on public.site_settings;
create policy "Admin kelola site_settings" on public.site_settings
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Publik baca media_assets" on public.media_assets;
create policy "Publik baca media_assets" on public.media_assets
  for select using (true);

drop policy if exists "Admin kelola media_assets" on public.media_assets;
create policy "Admin kelola media_assets" on public.media_assets
  for all using (public.is_admin()) with check (public.is_admin());
