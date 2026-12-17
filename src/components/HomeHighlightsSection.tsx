import React, { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Globe,
  Lock,
  Play,
  Sparkles,
  UserCheck
} from 'lucide-react';
import {
  ActiveTab,
  GuideListItem,
  MemberProfile,
  WebinarListItem
} from '../types/hub';

interface HomeHighlightsSectionProps {
  guides: GuideListItem[];
  webinars: WebinarListItem[];
  user: MemberProfile | null;
  hasActiveMembership: boolean;
  favoriteCount: number;
  registeredCount: number;
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenGuide: (slug: string) => void;
  onOpenWebinar: (slug: string) => void;
  onOpenLogin: () => void;
}

function getGuideCategoryPill(category: string): string {
  const key = category.toLowerCase();
  if (key.includes('ui kit')) return 'bg-accent-rose text-on-accent-rose';
  if (key.includes('backend') || key.includes('supabase')) {
    return 'bg-accent-sky text-on-accent-sky';
  }
  if (key.includes('deploy')) return 'bg-accent-lavender text-on-accent-lavender';
  return 'bg-accent-mint text-on-accent-mint';
}

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export const HomeHighlightsSection: React.FC<HomeHighlightsSectionProps> = ({
  guides,
  webinars,
  user,
  hasActiveMembership,
  favoriteCount,
  registeredCount,
  onNavigateTab,
  onOpenGuide,
  onOpenWebinar,
  onOpenLogin
}) => {
  // Pilih maksimal 3 panduan kurasi: utamakan 2 publik (termasuk UI Kit publik) + 1 sorotan tambahan
  const featuredGuides = useMemo(() => {
    const publicUiKit = guides.filter(
      (g) => g.access_level === 'public' && g.category === 'UI Kit'
    );
    const publicGeneral = guides.filter(
      (g) => g.access_level === 'public' && g.category !== 'UI Kit'
    );
    const memberGuides = guides.filter((g) => g.access_level === 'member');
    const picked: GuideListItem[] = [];
    for (const pool of [publicUiKit.slice(0, 1), publicGeneral.slice(0, 1), memberGuides.slice(0, 1)]) {
      for (const item of pool) {
        if (!picked.some((p) => p.id === item.id)) picked.push(item);
      }
    }
    for (const item of guides) {
      if (picked.length >= 3) break;
      if (!picked.some((p) => p.id === item.id)) picked.push(item);
    }
    return picked.slice(0, 3);
  }, [guides]);

  // Pilih maksimal 2 webinar sorotan: 1 upcoming + 1 rekaman
  const featuredWebinars = useMemo(() => {
    const upcoming = webinars.find((w) => w.status === 'upcoming');
    const completed = webinars.find((w) => w.status === 'completed');
    const picked = [upcoming, completed].filter(Boolean) as WebinarListItem[];
    for (const w of webinars) {
      if (picked.length >= 2) break;
      if (!picked.some((p) => p.id === w.id)) picked.push(w);
    }
    return picked.slice(0, 2);
  }, [webinars]);

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-6 space-y-16 pt-4 pb-10">
      {/* 1. Sorotan Panduan & UI Kit */}
      <section aria-labelledby="home-guides-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <span className="font-eyebrow italic text-[15px] font-medium text-accent-sky-stroke">
              Belajar cepat &amp; siap salin
            </span>
            <h2
              id="home-guides-heading"
              className="font-display font-extrabold text-2xl lg:text-[30px] tracking-[-0.02em] text-text-primary"
            >
              Sorotan Panduan &amp; UI Kit
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('panduan')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-accent-stroke hover:underline self-start sm:self-auto"
          >
            <span>Lihat Semua Panduan ({guides.length})</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredGuides.map((g) => {
            const isLocked = g.access_level === 'member' && !hasActiveMembership;
            return (
              <article
                key={g.id}
                className="rounded-2xl bg-surface border border-border-subtle p-5 flex flex-col justify-between gap-4 saas-card"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${getGuideCategoryPill(
                        g.category
                      )}`}
                    >
                      {g.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        g.access_level === 'member'
                          ? 'bg-badge-dark text-on-badge-dark'
                          : 'bg-bg-soft text-text-secondary'
                      }`}
                    >
                      {g.access_level === 'member' ? (
                        <Lock className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <Globe className="w-3 h-3" aria-hidden="true" />
                      )}
                      {g.access_level === 'member' ? 'Member' : 'Publik'}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-base text-text-primary leading-snug">
                    {isLocked ? `Panduan Eksklusif Member · ${g.category}` : g.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary line-clamp-2 leading-relaxed">
                    {isLocked
                      ? 'Detail materi, kode siap salin, dan pratinjau penuh terkunci khusus Member Aktif.'
                      : g.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-border-subtle/70 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-text-helper tabular-nums">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {g.reading_time_min} mnt
                  </span>
                  <button
                    type="button"
                    onClick={() => (isLocked ? onOpenLogin() : onOpenGuide(g.slug))}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-accent-stroke hover:underline"
                  >
                    {isLocked ? (
                      <>
                        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Masuk Member</span>
                      </>
                    ) : (
                      <>
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Buka Panduan</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. Sorotan Webinar & Rekaman */}
      {featuredWebinars.length > 0 && (
        <section aria-labelledby="home-webinar-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <span className="font-eyebrow italic text-[15px] font-medium text-accent-lavender-stroke">
                Sesi langsung &amp; arsip komunitas
              </span>
              <h2
                id="home-webinar-heading"
                className="font-display font-extrabold text-2xl lg:text-[30px] tracking-[-0.02em] text-text-primary"
              >
                Webinar Pilihan
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('webinar')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-accent-lavender-stroke hover:underline self-start sm:self-auto"
            >
              <span>Lihat Semua Webinar ({webinars.length})</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredWebinars.map((w) => {
              const isRecording = w.status === 'completed';
              const isLockedRecording = isRecording && !hasActiveMembership;
              return (
                <article
                  key={w.id}
                  className="rounded-2xl bg-surface border border-border-subtle p-5 sm:p-6 flex flex-col justify-between gap-4 saas-card"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          isRecording
                            ? 'bg-accent-lavender text-on-accent-lavender'
                            : 'bg-accent-mint text-on-accent-mint'
                        }`}
                      >
                        {isRecording ? (
                          <Play className="w-3 h-3" aria-hidden="true" />
                        ) : (
                          <Calendar className="w-3 h-3" aria-hidden="true" />
                        )}
                        {isRecording ? 'Arsip Rekaman' : 'Akan Datang'}
                      </span>
                      <span className="font-mono text-[11px] text-text-helper">
                        {formatShortDate(w.scheduled_at)} · {w.duration_min} mnt
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base sm:text-lg text-text-primary leading-snug">
                      {isLockedRecording ? 'Arsip Rekaman Eksklusif Member' : w.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-secondary line-clamp-2 leading-relaxed">
                      {isLockedRecording
                        ? 'Video rekaman sesi lengkap dan materi praktik terkunci khusus Member Aktif.'
                        : w.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border-subtle/70 flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-text-helper truncate">
                      {isLockedRecording ? 'Khusus Member Aktif' : `Pemateri: ${w.speaker_name}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => (isLockedRecording ? onOpenLogin() : onOpenWebinar(w.slug))}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-full bg-bg-soft hover:bg-accent-tangerine hover:text-on-accent-tangerine text-text-primary text-xs font-bold transition-colors shrink-0"
                    >
                      {isLockedRecording ? (
                        <>
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Masuk untuk Tonton</span>
                        </>
                      ) : isRecording ? (
                        <>
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Tonton Rekaman</span>
                        </>
                      ) : (
                        <>
                          <span>Lihat Sesi</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Sorotan Area Member (Dinamis: Tamu vs Member Aktif) */}
      <section
        aria-labelledby="home-member-heading"
        className="rounded-3xl bg-surface border border-border-subtle p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 saas-card"
      >
        <div className="space-y-2 max-w-xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold">
            {user ? (
              <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{user ? 'Ruang Member Anda' : 'Keanggotaan Gaslyskills'}</span>
          </span>
          <h2
            id="home-member-heading"
            className="font-display font-extrabold text-xl sm:text-2xl text-text-primary tracking-[-0.02em]"
          >
            {user
              ? `Selamat datang kembali, ${user.full_name.split(' ')[0]}`
              : 'Buka Seluruh Katalog WebApps, UI Kit & Arsip Rekaman'}
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            {user
              ? `Anda memiliki ${favoriteCount} favorit tersimpan dan ${registeredCount} webinar terdaftar yang tersinkron di ruang Member.`
              : 'Masuk dengan satu akun Google untuk menyimpan favorit lintas perangkat, mendaftar webinar 1-klik, dan membuka seluruh konten eksklusif Member.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {user ? (
            <button
              type="button"
              onClick={() => onNavigateTab('member')}
              className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold transition-colors"
            >
              <span>Buka Area Member</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold transition-colors"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>Masuk Akun Member</span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
