export type BadgeType = 'PUBLIC' | 'MEMBER';
export type GuideType = 'guide' | 'tip';
export type AccessLevel = 'public' | 'member';
export type WebinarStatus = 'upcoming' | 'completed';
export type UserRole = 'USER' | 'MEMBER' | 'ADMIN';
export type MembershipStatus = 'PENDING' | 'ACTIVE' | 'SUSPENDED';

export interface AppShowcaseListItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  badge_type: BadgeType;
  app_url: string;
  thumbnail_url: string;
  is_featured: boolean;
}

export interface AppShowcaseDetail extends AppShowcaseListItem {
  description_md: string;
  updated_at: string;
}

export interface GuideListItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  guide_type: GuideType;
  category: string;
  access_level: AccessLevel;
  reading_time_min: number;
}

export interface GuideDetail extends GuideListItem {
  content_md: string | null;
  updated_at: string;
}

export interface WebinarListItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  speaker_name: string;
  scheduled_at: string;
  duration_min: number;
  status: WebinarStatus;
  recording_url?: string | null;
}

export interface MemberProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  membership_status: MembershipStatus;
  source_channel?: string;
}

export interface FavoriteItem {
  id: string;
  user_id: string;
  target_type: 'app' | 'guide';
  target_id: string;
  created_at: string;
}

export interface WebinarRegistration {
  id: string;
  webinar_id: string;
  user_id: string;
  attendee_email: string;
  attendee_name: string;
  status: 'REGISTERED' | 'CANCELLED';
  synced_to_sheets_at: string | null;
  created_at: string;
}

export type ActiveTab = 'beranda' | 'galeri' | 'panduan' | 'webinar' | 'member' | 'admin' | 'privacy' | 'masuk';

export interface MediaAsset {
  id: string;
  slot_key: string;
  label: string;
  drive_file_id: string | null;
  public_url: string;
  folder_name: string;
  mime_type: string;
  updated_at: string;
}

export interface SiteSettingRow {
  key: string;
  section: string;
  value: Record<string, unknown>;
  notes: string;
  updated_at?: string;
}

export interface HeroSiteConfig {
  eyebrow: string;
  headlinePrefix: string;
  headlineMiddle: string;
  kineticPhrases: string[];
  description: string;
}

export interface TrustMarqueeConfig {
  eyebrow: string;
  headline: string;
}
