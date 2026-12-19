import {
  AppShowcaseDetail,
  AppShowcaseListItem,
  GuideDetail,
  GuideListItem,
  HeroSiteConfig,
  MediaAsset,
  MemberProfile,
  SiteSettingRow,
  TrustMarqueeConfig,
  WebinarListItem
} from '../types/hub';
import { DEFAULT_HERO_CONFIG, DEFAULT_TRUST_MARQUEE_CONFIG } from './defaultSiteConfig';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL?.trim() || '').replace(/\/+$/, '');
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || '';

export const isLiveSupabase = Boolean(supabaseUrl && supabaseAnonKey);
export const isMisconfiguredProd = Boolean(import.meta.env.PROD && !isLiveSupabase);

const TOKEN_STORAGE_KEY = 'gaslyskills_hub_access_token';
const REFRESH_STORAGE_KEY = 'gaslyskills_hub_refresh_token';
const EXPIRES_STORAGE_KEY = 'gaslyskills_hub_expires_at';
const PAGE_SIZE = 24;

// Dynamic import seedData hanya saat pratinjau non-live agar chunk terpisah & tidak masuk bundle utama (T-02)
async function loadPreviewSeed() {
  return import('../data/seedData');
}

function storageGet(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(key: string, value: string | null): void {
  try {
    if (value) {
      window.sessionStorage.setItem(key, value);
    } else {
      window.sessionStorage.removeItem(key);
    }
  } catch {
    // Abaikan jika sessionStorage dibatasi sandbox
  }
}

function getAccessToken(): string | null {
  return storageGet(TOKEN_STORAGE_KEY);
}

function getRefreshToken(): string | null {
  return storageGet(REFRESH_STORAGE_KEY);
}

function getExpiresAt(): number {
  const raw = storageGet(EXPIRES_STORAGE_KEY);
  const parsed = raw ? Number(raw) : 0;
  return Number.isFinite(parsed) ? parsed : 0;
}

function saveSessionTokens(params: {
  accessToken: string | null;
  refreshToken?: string | null;
  expiresInSec?: number | null;
}): void {
  storageSet(TOKEN_STORAGE_KEY, params.accessToken);
  if (params.accessToken === null) {
    storageSet(REFRESH_STORAGE_KEY, null);
    storageSet(EXPIRES_STORAGE_KEY, null);
    return;
  }
  if (params.refreshToken !== undefined) {
    storageSet(REFRESH_STORAGE_KEY, params.refreshToken);
  }
  if (params.expiresInSec && params.expiresInSec > 0) {
    const expiresAt = Date.now() + params.expiresInSec * 1000;
    storageSet(EXPIRES_STORAGE_KEY, String(expiresAt));
  }
}

let refreshInFlight: Promise<boolean> | null = null;

async function refreshSessionToken(): Promise<boolean> {
  if (!isLiveSupabase) return false;
  const refreshToken = getRefreshToken();
  if (!refreshToken) return false;
  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = (async () => {
    try {
      const res = await globalThis.fetch(`${supabaseUrl}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: {
          apikey: supabaseAnonKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ refresh_token: refreshToken })
      });
      if (!res.ok) {
        saveSessionTokens({ accessToken: null });
        return false;
      }
      const data = (await res.json()) as {
        access_token?: string;
        refresh_token?: string;
        expires_in?: number;
      };
      if (!data.access_token) {
        saveSessionTokens({ accessToken: null });
        return false;
      }
      saveSessionTokens({
        accessToken: data.access_token,
        refreshToken: data.refresh_token || refreshToken,
        expiresInSec: data.expires_in || 3600
      });
      return true;
    } catch {
      return false;
    } finally {
      refreshInFlight = null;
    }
  })();

  return refreshInFlight;
}

async function ensureFreshToken(): Promise<void> {
  const token = getAccessToken();
  const expiresAt = getExpiresAt();
  if (token && expiresAt > 0 && Date.now() >= expiresAt - 60_000) {
    await refreshSessionToken();
  }
}

function buildHeaders(extra?: Record<string, string>, forceAnon = false): Record<string, string> {
  const token = forceAnon ? null : getAccessToken();
  return {
    apikey: supabaseAnonKey,
    Authorization: `Bearer ${token || supabaseAnonKey}`,
    'Content-Type': 'application/json',
    ...extra
  };
}

/**
 * Sanitasi istilah pencarian PostgREST agar karakter ,()"\\*% tidak mematahkan filter or=() (S-01).
 */
function sanitizePostgrestSearch(raw: string): string {
  return raw.replace(/[,()"\\*%]/g, ' ').replace(/\s+/g, ' ').trim();
}

/**
 * Menggunakan globalThis.fetch bawaan browser secara langsung (0% polyfill).
 * Jika sesi kedaluwarsa (HTTP 401), coba refresh token sekali; untuk request GET publik
 * yang tetap 401, bersihkan token lalu ulangi sebagai anon agar halaman publik tidak rusak (T-03).
 */
async function restFetch(
  pathWithQuery: string,
  init?: RequestInit,
  options?: { allowAnonRetry?: boolean }
): Promise<Response> {
  await ensureFreshToken();
  const hadUserToken = Boolean(getAccessToken());
  const firstRes = await globalThis.fetch(`${supabaseUrl}${pathWithQuery}`, init);

  if (firstRes.status !== 401 || !hadUserToken) {
    return firstRes;
  }

  const refreshed = await refreshSessionToken();
  if (refreshed) {
    const retryHeaders = new Headers(init?.headers);
    const fresh = getAccessToken();
    if (fresh) retryHeaders.set('Authorization', `Bearer ${fresh}`);
    return globalThis.fetch(`${supabaseUrl}${pathWithQuery}`, {
      ...init,
      headers: retryHeaders
    });
  }

  saveSessionTokens({ accessToken: null });
  if (options?.allowAnonRetry) {
    const anonHeaders = new Headers(init?.headers);
    anonHeaders.set('Authorization', `Bearer ${supabaseAnonKey}`);
    return globalThis.fetch(`${supabaseUrl}${pathWithQuery}`, {
      ...init,
      headers: anonHeaders
    });
  }

  return firstRes;
}

export interface AuthSessionUser {
  id: string;
  email: string;
  fullName: string;
}

export async function getAuthSessionUser(): Promise<AuthSessionUser | null> {
  if (!isLiveSupabase) return null;

  // Tangkap #access_token=... & refresh_token=... & expires_in=... dari callback Google OAuth Supabase
  if (typeof window !== 'undefined' && window.location.hash.includes('access_token=')) {
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const tokenFromHash = hashParams.get('access_token');
    const refreshFromHash = hashParams.get('refresh_token');
    const expiresInRaw = hashParams.get('expires_in');
    if (tokenFromHash) {
      saveSessionTokens({
        accessToken: tokenFromHash,
        refreshToken: refreshFromHash,
        expiresInSec: expiresInRaw ? Number(expiresInRaw) : 3600
      });
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  await ensureFreshToken();
  const token = getAccessToken();
  if (!token) return null;

  const res = await restFetch('/auth/v1/user', {
    method: 'GET',
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${token}`
    }
  });
  if (!res.ok) {
    saveSessionTokens({ accessToken: null });
    return null;
  }
  const userJson = (await res.json()) as {
    id?: string;
    email?: string;
    user_metadata?: { full_name?: string; name?: string };
  };
  if (!userJson.id) return null;
  return {
    id: userJson.id,
    email: userJson.email || '',
    fullName: userJson.user_metadata?.full_name || userJson.user_metadata?.name || 'Member'
  };
}

export async function signInWithGoogle(): Promise<void> {
  if (!isLiveSupabase) return;
  const redirectTo = encodeURIComponent(window.location.origin);
  window.location.assign(`${supabaseUrl}/auth/v1/authorize?provider=google&redirect_to=${redirectTo}`);
}

export async function signOutUser(): Promise<void> {
  const token = getAccessToken();
  if (isLiveSupabase && token) {
    try {
      await globalThis.fetch(`${supabaseUrl}/auth/v1/logout`, {
        method: 'POST',
        headers: {
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${token}`
        }
      });
    } catch {
      // Tetap lanjut hapus sesi lokal
    }
  }
  saveSessionTokens({ accessToken: null });
}

export async function fetchAppsPage(params: {
  page: number;
  category: string;
  search: string;
}): Promise<{ items: AppShowcaseListItem[]; total: number }> {
  if (isLiveSupabase) {
    const qs = new URLSearchParams();
    qs.set(
      'select',
      'id,slug,title,summary,category,badge_type,app_url,thumbnail_url,is_featured'
    );
    qs.set('is_published', 'eq.true');
    qs.set('order', 'is_featured.desc,created_at.desc');

    if (params.category && params.category !== 'Semua') {
      qs.set('category', `eq.${params.category}`);
    }
    const safeTerm = sanitizePostgrestSearch(params.search);
    if (safeTerm) {
      qs.set('or', `(title.ilike."*${safeTerm}*",summary.ilike."*${safeTerm}*")`);
    }

    const from = params.page * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;
    const res = await restFetch(
      `/rest/v1/apps_showcase?${qs.toString()}`,
      {
        method: 'GET',
        headers: buildHeaders({
          Range: `${from}-${to}`,
          Prefer: 'count=exact'
        })
      },
      { allowAnonRetry: true }
    );
    if (!res.ok) throw new Error(`Gagal memuat galeri (${res.status})`);
    const items = (await res.json()) as AppShowcaseListItem[];
    const contentRange = res.headers.get('content-range') || '';
    const totalMatch = contentRange.split('/')[1];
    const total = totalMatch && totalMatch !== '*' ? Number(totalMatch) : items.length;
    return { items, total };
  }

  const { SEED_APPS } = await loadPreviewSeed();
  const q = params.search.trim().toLowerCase();
  const filtered = SEED_APPS.filter((item) => {
    const matchCat = params.category === 'Semua' || item.category === params.category;
    const matchQuery =
      !q || item.title.toLowerCase().includes(q) || item.summary.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });
  const from = params.page * PAGE_SIZE;
  return {
    items: filtered.slice(from, from + PAGE_SIZE),
    total: filtered.length
  };
}

export async function fetchAppDetail(slug: string): Promise<AppShowcaseDetail | null> {
  if (isLiveSupabase) {
    const qs = new URLSearchParams({ select: '*', slug: `eq.${slug}` });
    const res = await restFetch(
      `/rest/v1/apps_showcase?${qs.toString()}`,
      {
        method: 'GET',
        headers: buildHeaders({ Accept: 'application/vnd.pgrst.object+json' })
      },
      { allowAnonRetry: true }
    );
    if (res.status === 406 || res.status === 404) return null;
    if (!res.ok) throw new Error(`Gagal memuat detail WebApp (${res.status})`);
    return (await res.json()) as AppShowcaseDetail;
  }

  const { SEED_APPS } = await loadPreviewSeed();
  return SEED_APPS.find((item) => item.slug === slug) || null;
}

export async function fetchGuidesList(params: {
  guideType: 'all' | 'guide' | 'tip';
  search: string;
}): Promise<GuideListItem[]> {
  if (isLiveSupabase) {
    const qs = new URLSearchParams({
      select: 'id,slug,title,excerpt,guide_type,category,access_level,reading_time_min',
      order: 'created_at.desc'
    });
    if (params.guideType !== 'all') {
      qs.set('guide_type', `eq.${params.guideType}`);
    }
    const safeTerm = sanitizePostgrestSearch(params.search);
    if (safeTerm) {
      qs.set('or', `(title.ilike."*${safeTerm}*",excerpt.ilike."*${safeTerm}*")`);
    }

    // Baca dari view guides_teaser (S-04) agar non-member tetap melihat judul & excerpt panduan member
    let res = await restFetch(
      `/rest/v1/guides_teaser?${qs.toString()}`,
      {
        method: 'GET',
        headers: buildHeaders()
      },
      { allowAnonRetry: true }
    );
    // Fallback aman ke tabel guides jika view guides_teaser belum dimigrasi di DB lama
    if (res.status === 404) {
      qs.set('is_published', 'eq.true');
      res = await restFetch(
        `/rest/v1/guides?${qs.toString()}`,
        {
          method: 'GET',
          headers: buildHeaders()
        },
        { allowAnonRetry: true }
      );
    }
    if (!res.ok) throw new Error(`Gagal memuat panduan (${res.status})`);
    return (await res.json()) as GuideListItem[];
  }

  const { SEED_GUIDES } = await loadPreviewSeed();
  const q = params.search.trim().toLowerCase();
  return SEED_GUIDES.filter((g) => {
    const matchType = params.guideType === 'all' || g.guide_type === params.guideType;
    const matchQuery =
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.excerpt.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q);
    return matchType && matchQuery;
  }).map(({ content_md: _omit, updated_at: _omit2, ...rest }) => rest);
}

export async function fetchGuideDetail(
  slug: string,
  hasActiveMembership: boolean
): Promise<GuideDetail | null> {
  if (isLiveSupabase) {
    const qs = new URLSearchParams({ select: '*', slug: `eq.${slug}` });
    const res = await restFetch(
      `/rest/v1/guides?${qs.toString()}`,
      {
        method: 'GET',
        headers: buildHeaders({ Accept: 'application/vnd.pgrst.object+json' })
      },
      { allowAnonRetry: true }
    );
    if (res.ok) return (await res.json()) as GuideDetail;

    // Jika diblokir RLS (406), ambil teaser dari view guides_teaser agar UI menampilkan kartu terkunci (S-04 & T-05)
    if (res.status === 406 || res.status === 404) {
      const teaserQs = new URLSearchParams({
        select: 'id,slug,title,excerpt,guide_type,category,access_level,reading_time_min',
        slug: `eq.${slug}`
      });
      const teaserRes = await restFetch(
        `/rest/v1/guides_teaser?${teaserQs.toString()}`,
        {
          method: 'GET',
          headers: buildHeaders({ Accept: 'application/vnd.pgrst.object+json' })
        },
        { allowAnonRetry: true }
      );
      if (teaserRes.ok) {
        const teaser = (await teaserRes.json()) as GuideListItem;
        return { ...teaser, content_md: null, updated_at: new Date().toISOString() };
      }
      return null;
    }

    throw new Error(`Gagal memuat detail panduan (${res.status})`);
  }

  const { SEED_GUIDES } = await loadPreviewSeed();
  const found = SEED_GUIDES.find((g) => g.slug === slug);
  if (!found) return null;
  if (found.access_level === 'member' && !hasActiveMembership) {
    return { ...found, content_md: null };
  }
  return found;
}

export async function fetchWebinarsList(): Promise<WebinarListItem[]> {
  if (isLiveSupabase) {
    const qs = new URLSearchParams({
      select: 'id,slug,title,summary,speaker_name,scheduled_at,duration_min,status,recording_url',
      order: 'scheduled_at.asc'
    });
    const res = await restFetch(
      `/rest/v1/webinars?${qs.toString()}`,
      {
        method: 'GET',
        headers: buildHeaders()
      },
      { allowAnonRetry: true }
    );
    if (!res.ok) throw new Error(`Gagal memuat webinar (${res.status})`);
    return (await res.json()) as WebinarListItem[];
  }

  const { SEED_WEBINARS } = await loadPreviewSeed();
  return SEED_WEBINARS;
}

export async function fetchCurrentMemberProfile(userId: string): Promise<MemberProfile | null> {
  if (!isLiveSupabase) return null;
  const qs = new URLSearchParams({
    select: 'id,email,full_name,role,membership_status,source_channel',
    id: `eq.${userId}`
  });
  const res = await restFetch(`/rest/v1/member_profiles?${qs.toString()}`, {
    method: 'GET',
    headers: buildHeaders({ Accept: 'application/vnd.pgrst.object+json' })
  });
  if (!res.ok) return null;
  return (await res.json()) as MemberProfile;
}

export async function fetchMemberFavorites(
  userId: string
): Promise<{ appIds: string[]; guideIds: string[] }> {
  if (!isLiveSupabase) return { appIds: [], guideIds: [] };
  const qs = new URLSearchParams({
    select: 'target_type,target_id',
    user_id: `eq.${userId}`
  });
  const res = await restFetch(`/rest/v1/member_favorites?${qs.toString()}`, {
    method: 'GET',
    headers: buildHeaders()
  });
  if (!res.ok) return { appIds: [], guideIds: [] };
  const data = (await res.json()) as Array<{ target_type: string; target_id: string }>;
  return {
    appIds: data.filter((r) => r.target_type === 'app').map((r) => String(r.target_id)),
    guideIds: data.filter((r) => r.target_type === 'guide').map((r) => String(r.target_id))
  };
}

export async function syncToggleFavorite(params: {
  userId: string;
  targetType: 'app' | 'guide';
  targetId: string;
  currentlyFavorited: boolean;
}): Promise<void> {
  if (!isLiveSupabase) return;
  if (params.currentlyFavorited) {
    const qs = new URLSearchParams({
      user_id: `eq.${params.userId}`,
      target_type: `eq.${params.targetType}`,
      target_id: `eq.${params.targetId}`
    });
    const res = await restFetch(`/rest/v1/member_favorites?${qs.toString()}`, {
      method: 'DELETE',
      headers: buildHeaders()
    });
    if (!res.ok) throw new Error(`Gagal menghapus favorit (${res.status})`);
  } else {
    const res = await restFetch(
      '/rest/v1/member_favorites?on_conflict=user_id,target_type,target_id',
      {
        method: 'POST',
        headers: buildHeaders({ Prefer: 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify({
          user_id: params.userId,
          target_type: params.targetType,
          target_id: params.targetId
        })
      }
    );
    if (!res.ok) throw new Error(`Gagal menyimpan favorit (${res.status})`);
  }
}

export async function fetchMyWebinarRegistrations(userId: string): Promise<string[]> {
  if (!isLiveSupabase) return [];
  const qs = new URLSearchParams({
    select: 'webinar_id',
    user_id: `eq.${userId}`,
    status: 'eq.REGISTERED'
  });
  const res = await restFetch(`/rest/v1/webinar_registrations?${qs.toString()}`, {
    method: 'GET',
    headers: buildHeaders()
  });
  if (!res.ok) return [];
  const data = (await res.json()) as Array<{ webinar_id: string }>;
  return data.map((r) => String(r.webinar_id));
}

export async function registerWebinarOneClick(params: {
  webinarId: string;
  user: MemberProfile;
}): Promise<void> {
  if (!isLiveSupabase) return;
  const res = await restFetch('/rest/v1/webinar_registrations?on_conflict=webinar_id,user_id', {
    method: 'POST',
    headers: buildHeaders({
      Prefer: 'resolution=merge-duplicates,return=representation',
      Accept: 'application/vnd.pgrst.object+json'
    }),
    body: JSON.stringify({
      webinar_id: params.webinarId,
      user_id: params.user.id,
      attendee_email: params.user.email,
      attendee_name: params.user.full_name,
      status: 'REGISTERED'
    })
  });
  if (!res.ok) throw new Error(`Gagal mendaftar webinar (${res.status})`);
  const saved = (await res.json()) as { id?: string };

  // Opsi B Real Outbox: picu relay dengan record_id saja (server membaca DB via RLS).
  // Jika gagal sementara, baris tetap synced_to_sheets_at = null dan akan disapu oleh outbox.flush.
  if (saved?.id) {
    void restFetch('/functions/v1/sync-sheets-outbox', {
      method: 'POST',
      headers: buildHeaders(),
      body: JSON.stringify({
        action: 'sync.webinarRegistration',
        record_id: saved.id
      })
    }).catch(() => {
      // Aman: akan dicoba ulang oleh jadwal outbox.flush
    });
  }
}

export async function upsertAppShowcase(item: {
  id?: string;
  slug: string;
  title: string;
  summary: string;
  description_md: string;
  category: string;
  badge_type: 'PUBLIC' | 'MEMBER';
  app_url: string;
  thumbnail_url: string;
  is_featured: boolean;
}): Promise<AppShowcaseDetail> {
  if (isLiveSupabase) {
    const res = await restFetch('/rest/v1/apps_showcase?on_conflict=slug', {
      method: 'POST',
      headers: buildHeaders({
        Prefer: 'resolution=merge-duplicates,return=representation',
        Accept: 'application/vnd.pgrst.object+json'
      }),
      body: JSON.stringify({
        slug: item.slug,
        title: item.title,
        summary: item.summary,
        description_md: item.description_md,
        category: item.category,
        badge_type: item.badge_type,
        app_url: item.app_url,
        thumbnail_url: item.thumbnail_url,
        is_featured: item.is_featured,
        is_published: true
      })
    });
    if (!res.ok) throw new Error(`Gagal menyimpan WebApp (${res.status})`);
    return (await res.json()) as AppShowcaseDetail;
  }

  return {
    id: item.id || `local-${Date.now()}`,
    slug: item.slug,
    title: item.title,
    summary: item.summary,
    description_md: item.description_md,
    category: item.category,
    badge_type: item.badge_type,
    app_url: item.app_url,
    thumbnail_url: item.thumbnail_url,
    is_featured: item.is_featured,
    updated_at: new Date().toISOString()
  };
}

export interface ResolvedSiteSettings {
  hero: HeroSiteConfig;
  trustMarquee: TrustMarqueeConfig;
}

export async function fetchSiteSettings(): Promise<ResolvedSiteSettings> {
  const defaults: ResolvedSiteSettings = {
    hero: DEFAULT_HERO_CONFIG,
    trustMarquee: DEFAULT_TRUST_MARQUEE_CONFIG
  };
  if (!isLiveSupabase) return defaults;
  try {
    const res = await restFetch(
      '/rest/v1/site_settings?select=key,section,value,notes',
      {
        method: 'GET',
        headers: buildHeaders()
      },
      { allowAnonRetry: true }
    );
    if (!res.ok) return defaults;
    const rows = (await res.json()) as SiteSettingRow[];
    const heroRow = rows.find((r) => r.key === 'hero_config');
    const marqueeRow = rows.find((r) => r.key === 'trust_marquee');
    return {
      hero: heroRow?.value
        ? {
            ...DEFAULT_HERO_CONFIG,
            ...(heroRow.value as Partial<HeroSiteConfig>),
            kineticPhrases:
              Array.isArray((heroRow.value as Partial<HeroSiteConfig>).kineticPhrases) &&
              ((heroRow.value as Partial<HeroSiteConfig>).kineticPhrases?.length || 0) > 0
                ? ((heroRow.value as Partial<HeroSiteConfig>).kineticPhrases as string[])
                : DEFAULT_HERO_CONFIG.kineticPhrases
          }
        : DEFAULT_HERO_CONFIG,
      trustMarquee: marqueeRow?.value
        ? {
            ...DEFAULT_TRUST_MARQUEE_CONFIG,
            ...(marqueeRow.value as Partial<TrustMarqueeConfig>)
          }
        : DEFAULT_TRUST_MARQUEE_CONFIG
    };
  } catch {
    return defaults;
  }
}

export async function fetchMediaAssets(): Promise<MediaAsset[]> {
  if (isLiveSupabase) {
    const res = await restFetch(
      '/rest/v1/media_assets?select=id,slot_key,label,drive_file_id,public_url,folder_name,mime_type,updated_at&order=updated_at.desc',
      { method: 'GET', headers: buildHeaders() },
      { allowAnonRetry: true }
    );
    if (!res.ok) throw new Error(`Gagal memuat daftar media (${res.status})`);
    return (await res.json()) as MediaAsset[];
  }
  const { SEED_MEDIA_ASSETS } = await loadPreviewSeed();
  return SEED_MEDIA_ASSETS;
}

async function callGDriveProxy<T = unknown>(
  action: string,
  payload: Record<string, unknown> = {}
): Promise<T> {
  const res = await restFetch('/functions/v1/gdrive-media-proxy', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify({ action, payload })
  });
  const json = (await res.json().catch(() => ({}))) as {
    status?: string;
    data?: T;
    message?: string;
  };
  if (!res.ok || json.status !== 'success') {
    throw new Error(json.message || `Permintaan ${action} gagal (HTTP ${res.status}).`);
  }
  return json.data as T;
}

export async function uploadGDriveMedia(params: {
  fileName: string;
  mimeType: string;
  base64Data: string;
  previewDataUrl: string;
  slotKey: string;
  label: string;
}): Promise<MediaAsset> {
  if (isLiveSupabase) {
    const data = await callGDriveProxy<Omit<MediaAsset, 'id' | 'updated_at'>>('media.upload', {
      fileName: params.fileName,
      mimeType: params.mimeType,
      base64Data: params.base64Data,
      slotKey: params.slotKey,
      label: params.label
    });
    return {
      id: data.drive_file_id || `gdrive-${Date.now()}`,
      ...data,
      updated_at: new Date().toISOString()
    };
  }
  return {
    id: `local-media-${Date.now()}`,
    slot_key: params.slotKey,
    label: params.label,
    drive_file_id: null,
    public_url: params.previewDataUrl,
    folder_name: 'Gaslyskills-Media (Lokal)',
    mime_type: params.mimeType,
    updated_at: new Date().toISOString()
  };
}

export async function replaceGDriveMedia(params: {
  oldDriveFileId: string | null;
  fileName: string;
  mimeType: string;
  base64Data: string;
  previewDataUrl: string;
  slotKey: string;
  label: string;
}): Promise<MediaAsset> {
  if (isLiveSupabase) {
    const data = await callGDriveProxy<Omit<MediaAsset, 'id' | 'updated_at'>>('media.replace', {
      oldDriveFileId: params.oldDriveFileId || '',
      fileName: params.fileName,
      mimeType: params.mimeType,
      base64Data: params.base64Data,
      slotKey: params.slotKey,
      label: params.label
    });
    return {
      id: data.drive_file_id || `gdrive-${Date.now()}`,
      ...data,
      updated_at: new Date().toISOString()
    };
  }
  return {
    id: `local-media-${Date.now()}`,
    slot_key: params.slotKey,
    label: params.label,
    drive_file_id: null,
    public_url: params.previewDataUrl,
    folder_name: 'Gaslyskills-Media (Lokal)',
    mime_type: params.mimeType,
    updated_at: new Date().toISOString()
  };
}

export async function deleteGDriveMedia(asset: MediaAsset): Promise<void> {
  if (!isLiveSupabase) return;
  await callGDriveProxy('media.delete', {
    driveFileId: asset.drive_file_id || '',
    slotKey: asset.slot_key
  });
}

export async function syncGDriveMediaFolder(): Promise<{ count: number; folder: string }> {
  if (!isLiveSupabase) {
    const { SEED_MEDIA_ASSETS } = await loadPreviewSeed();
    return { count: SEED_MEDIA_ASSETS.length, folder: 'Gaslyskills-Media (Pratinjau Lokal)' };
  }
  return callGDriveProxy<{ count: number; folder: string }>('media.syncFolder');
}

export async function triggerSheetsCmsPush(): Promise<Record<string, number>> {
  if (!isLiveSupabase) {
    const { SEED_APPS, SEED_GUIDES, SEED_WEBINARS } = await loadPreviewSeed();
    return { showcase: SEED_APPS.length, guides: SEED_GUIDES.length, webinars: SEED_WEBINARS.length };
  }
  return callGDriveProxy<Record<string, number>>('cms.pushAll');
}
