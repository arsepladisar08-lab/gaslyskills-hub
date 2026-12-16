import type { SupabaseClient } from '@supabase/supabase-js';
import {
  AppShowcaseDetail,
  AppShowcaseListItem,
  GuideDetail,
  GuideListItem,
  MemberProfile,
  WebinarListItem
} from '../types/hub';
import { SEED_APPS, SEED_GUIDES, SEED_WEBINARS } from '../data/seedData';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || '';

export const isLiveSupabase = Boolean(supabaseUrl && supabaseAnonKey);

let supabasePromise: Promise<SupabaseClient | null> | null = null;

/**
 * Lazy dynamic import + explicit global.fetch wrapper.
 * Menghindari crash "Cannot set property fetch of #<Window> which has only a getter"
 * pada lingkungan preview seperti Google AI Studio.
 */
export async function getSupabaseClient(): Promise<SupabaseClient | null> {
  if (!isLiveSupabase) return null;
  if (!supabasePromise) {
    supabasePromise = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        },
        global: {
          fetch: (...args) => globalThis.fetch(...args)
        }
      })
    );
  }
  return supabasePromise;
}

const PAGE_SIZE = 12;

export async function fetchAppsPage(params: {
  page: number;
  category: string;
  search: string;
}): Promise<{ items: AppShowcaseListItem[]; total: number }> {
  const client = await getSupabaseClient();
  if (client) {
    let query = client
      .from('apps_showcase')
      .select(
        'id, slug, title, summary, category, badge_type, app_url, thumbnail_url, is_featured',
        { count: 'exact' }
      )
      .eq('is_published', true)
      .order('is_featured', { ascending: false })
      .order('created_at', { ascending: false });

    if (params.category && params.category !== 'Semua') {
      query = query.eq('category', params.category);
    }
    if (params.search.trim()) {
      const term = `%${params.search.trim()}%`;
      query = query.or(`title.ilike.${term},summary.ilike.${term}`);
    }

    const from = params.page * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;
    const { data, count, error } = await query.range(from, to);
    if (error) throw new Error(error.message);
    return { items: (data as AppShowcaseListItem[]) || [], total: count || 0 };
  }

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
  const client = await getSupabaseClient();
  if (client) {
    const { data, error } = await client
      .from('apps_showcase')
      .select('*')
      .eq('slug', slug)
      .single();
    if (error) throw new Error(error.message);
    return data as AppShowcaseDetail;
  }
  return SEED_APPS.find((item) => item.slug === slug) || null;
}

export async function fetchGuidesList(params: {
  guideType: 'all' | 'guide' | 'tip';
  search: string;
}): Promise<GuideListItem[]> {
  const client = await getSupabaseClient();
  if (client) {
    let query = client
      .from('guides')
      .select('id, slug, title, excerpt, guide_type, category, access_level, reading_time_min')
      .eq('is_published', true)
      .order('created_at', { ascending: false });

    if (params.guideType !== 'all') {
      query = query.eq('guide_type', params.guideType);
    }
    if (params.search.trim()) {
      const term = `%${params.search.trim()}%`;
      query = query.or(`title.ilike.${term},excerpt.ilike.${term}`);
    }

    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return (data as GuideListItem[]) || [];
  }

  const q = params.search.trim().toLowerCase();
  return SEED_GUIDES.filter((g) => {
    const matchType = params.guideType === 'all' || g.guide_type === params.guideType;
    const matchQuery =
      !q || g.title.toLowerCase().includes(q) || g.excerpt.toLowerCase().includes(q);
    return matchType && matchQuery;
  }).map(({ content_md: _omit, updated_at: _omit2, ...rest }) => rest);
}

export async function fetchGuideDetail(
  slug: string,
  hasActiveMembership: boolean
): Promise<GuideDetail | null> {
  const client = await getSupabaseClient();
  if (client) {
    const { data, error } = await client
      .from('guides')
      .select('*')
      .eq('slug', slug)
      .single();
    if (error) throw new Error(error.message);
    return data as GuideDetail;
  }

  const found = SEED_GUIDES.find((g) => g.slug === slug);
  if (!found) return null;
  if (found.access_level === 'member' && !hasActiveMembership) {
    return { ...found, content_md: null };
  }
  return found;
}

export async function fetchWebinarsList(): Promise<WebinarListItem[]> {
  const client = await getSupabaseClient();
  if (client) {
    const { data, error } = await client
      .from('webinars')
      .select('id, slug, title, summary, speaker_name, scheduled_at, duration_min, status, recording_url')
      .order('scheduled_at', { ascending: true });
    if (error) throw new Error(error.message);
    return (data as WebinarListItem[]) || [];
  }
  return SEED_WEBINARS;
}

export async function signInWithGoogle(): Promise<void> {
  const client = await getSupabaseClient();
  if (!client) return;
  const { error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin
    }
  });
  if (error) throw new Error(error.message);
}

export async function signOutUser(): Promise<void> {
  const client = await getSupabaseClient();
  if (!client) return;
  const { error } = await client.auth.signOut();
  if (error) throw new Error(error.message);
}

export async function fetchCurrentMemberProfile(userId: string): Promise<MemberProfile | null> {
  const client = await getSupabaseClient();
  if (!client) return null;
  const { data, error } = await client
    .from('member_profiles')
    .select('id, email, full_name, role, membership_status, source_channel')
    .eq('id', userId)
    .single();
  if (error) return null;
  return data as MemberProfile;
}

export async function fetchMemberFavorites(
  userId: string
): Promise<{ appIds: string[]; guideIds: string[] }> {
  const client = await getSupabaseClient();
  if (!client) return { appIds: [], guideIds: [] };
  const { data, error } = await client
    .from('member_favorites')
    .select('target_type, target_id')
    .eq('user_id', userId);
  if (error || !data) return { appIds: [], guideIds: [] };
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
  const client = await getSupabaseClient();
  if (!client) return;
  if (params.currentlyFavorited) {
    const { error } = await client
      .from('member_favorites')
      .delete()
      .eq('user_id', params.userId)
      .eq('target_type', params.targetType)
      .eq('target_id', params.targetId);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await client.from('member_favorites').upsert(
      {
        user_id: params.userId,
        target_type: params.targetType,
        target_id: params.targetId
      },
      { onConflict: 'user_id,target_type,target_id' }
    );
    if (error) throw new Error(error.message);
  }
}

export async function fetchMyWebinarRegistrations(userId: string): Promise<string[]> {
  const client = await getSupabaseClient();
  if (!client) return [];
  const { data, error } = await client
    .from('webinar_registrations')
    .select('webinar_id')
    .eq('user_id', userId)
    .eq('status', 'REGISTERED');
  if (error || !data) return [];
  return data.map((r) => String(r.webinar_id));
}

export async function registerWebinarOneClick(params: {
  webinarId: string;
  user: MemberProfile;
}): Promise<void> {
  const client = await getSupabaseClient();
  if (!client) return;
  const { data, error } = await client
    .from('webinar_registrations')
    .upsert(
      {
        webinar_id: params.webinarId,
        user_id: params.user.id,
        attendee_email: params.user.email,
        attendee_name: params.user.full_name,
        status: 'REGISTERED'
      },
      { onConflict: 'webinar_id,user_id' }
    )
    .select('id')
    .single();
  if (error) throw new Error(error.message);

  // Fire-and-forget outbox relay ke Google Sheets Bridge via Supabase Edge Function
  void client.functions.invoke('sync-sheets-outbox', {
    body: {
      action: 'sync.webinarRegistration',
      record_id: data?.id,
      payload: {
        webinar_id: params.webinarId,
        attendee_email: params.user.email,
        attendee_name: params.user.full_name,
        status: 'REGISTERED'
      }
    }
  });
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
  const client = await getSupabaseClient();
  if (client) {
    const payload = {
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
    };
    const { data, error } = await client
      .from('apps_showcase')
      .upsert(payload, { onConflict: 'slug' })
      .select('*')
      .single();
    if (error) throw new Error(error.message);
    return data as AppShowcaseDetail;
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
