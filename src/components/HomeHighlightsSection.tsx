import React, { useMemo } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Code2,
  Database,
  FileSpreadsheet,
  Globe,
  Layers,
  Lock,
  Play,
  Rocket,
  Sparkles,
  Store,
  UserCheck,
  Zap
} from 'lucide-react';
import {
  ActiveTab,
  GuideListItem,
  MemberProfile,
  WebinarListItem
} from '../types/hub';
import {
  CountUpNumber,
  MaskedSlideUpText,
  RiseSquiggleText,
  ScrollRevealBlock
} from './MotionEffects';

interface HomeHighlightsSectionProps {
  appsCount?: number;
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

function getDateParts(iso: string): { day: string; month: string } {
  try {
    const d = new Date(iso);
    const day = new Intl.DateTimeFormat('id-ID', { day: '2-digit' }).format(d);
    const month = new Intl.DateTimeFormat('id-ID', { month: 'short' })
      .format(d)
      .toUpperCase();
    return { day, month };
  } catch {
    return { day: '18', month: 'DES' };
  }
}

/** Mini Visual Stage untuk Kartu Panduan & UI Kit */
const GuideVisualStage: React.FC<{
  guide: GuideListItem;
  isLocked: boolean;
  index: number;
}> = ({ guide, isLocked, index }) => {
  const isUiKit = guide.category.toLowerCase().includes('ui kit');

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border-subtle/70 bg-bg-soft select-none">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(var(--border-subtle) 1.2px, transparent 1.2px)',
          backgroundSize: '14px 14px'
        }}
      />

      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 w-36 h-36 rounded-full blur-2xl opacity-50"
        style={{
          background:
            index === 0
              ? 'var(--accent-rose)'
              : index === 1
                ? 'var(--accent-sky)'
                : 'var(--accent-lavender)'
        }}
      />

      {isUiKit ? (
        <div className="relative h-full w-full p-4 flex items-center justify-center">
          <div className="w-full max-w-[240px] rounded-xl bg-[#0F172A] border border-slate-700/80 shadow-lg overflow-hidden transition-transform duration-300 group-hover:-translate-y-1">
            <div className="px-2.5 py-1.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#EA4335]" />
                <span className="w-2 h-2 rounded-full bg-[#FBBC05]" />
                <span className="w-2 h-2 rounded-full bg-[#34A853]" />
              </div>
              <span className="font-mono text-[9px] font-bold text-sky-400 px-1.5 py-0.5 rounded bg-sky-500/15">
                Live Preview
              </span>
            </div>
            <div className="p-3 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-white shrink-0">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <div className="space-y-1 flex-1">
                  <div className="h-2 w-3/4 rounded-full bg-slate-200/90" />
                  <div className="h-1.5 w-1/2 rounded-full bg-sky-400/60" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                <div className="h-6 rounded-md bg-slate-800 border border-slate-700/70 flex items-center justify-center font-mono text-[8px] text-emerald-400">
                  {'{ }'}
                </div>
                <div className="h-6 rounded-md bg-slate-800 border border-slate-700/70 flex items-center justify-center font-mono text-[8px] text-amber-300">
                  CSS
                </div>
                <div className="h-6 rounded-md bg-slate-800 border border-slate-700/70 flex items-center justify-center font-mono text-[8px] text-sky-300">
                  1-Klik
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative h-full w-full p-4 flex items-center justify-center">
          <div className="flex items-center gap-2.5 sm:gap-3 transition-transform duration-300 group-hover:scale-[1.03]">
            <div className="flex flex-col items-center gap-1">
              <div className="w-11 h-11 rounded-2xl bg-surface border border-border-subtle shadow-sm flex items-center justify-center text-status-success-text">
                <FileSpreadsheet className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-mono text-[9px] font-bold text-text-helper">Sheets</span>
            </div>

            <div className="w-7 h-0.5 rounded-full bg-accent-tangerine/70 relative">
              <span className="absolute -right-0.5 -top-1 w-2 h-2 rounded-full bg-accent-tangerine" />
            </div>

            <div className="flex flex-col items-center gap-1">
              <div className="w-12 h-12 rounded-2xl bg-badge-dark text-on-badge-dark shadow-md flex items-center justify-center font-mono text-xs font-extrabold">
                /exec
              </div>
              <span className="font-mono text-[9px] font-bold text-text-primary">GAS API</span>
            </div>

            <div className="w-7 h-0.5 rounded-full bg-accent-sky-stroke/60 relative">
              <span className="absolute -right-0.5 -top-1 w-2 h-2 rounded-full bg-accent-sky-stroke" />
            </div>

            <div className="flex flex-col items-center gap-1">
              <div className="w-11 h-11 rounded-2xl bg-surface border border-border-subtle shadow-sm flex items-center justify-center text-accent-stroke">
                <Rocket className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-mono text-[9px] font-bold text-text-helper">WebApp</span>
            </div>
          </div>
        </div>
      )}

      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
        <span
          className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold shadow-sm ${getGuideCategoryPill(
            guide.category
          )}`}
        >
          {guide.category}
        </span>
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold shadow-sm ${
            guide.access_level === 'member'
              ? 'bg-badge-dark text-on-badge-dark'
              : 'bg-surface/95 text-text-primary border border-border-subtle/80'
          }`}
        >
          {guide.access_level === 'member' ? (
            <Lock className="w-3 h-3" aria-hidden="true" />
          ) : (
            <Globe className="w-3 h-3" aria-hidden="true" />
          )}
          {guide.access_level === 'member' ? 'Member' : 'Publik'}
        </span>
      </div>

      {isLocked && (
        <div className="absolute inset-0 bg-bg-base/35 backdrop-blur-[2px] flex items-center justify-center z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-badge-dark/90 text-on-badge-dark text-[11px] font-bold shadow-lg border border-white/15">
            <Lock className="w-3.5 h-3.5 text-accent-tangerine" aria-hidden="true" />
            <span>Pratinjau Member</span>
          </div>
        </div>
      )}
    </div>
  );
};

/** Poster Media untuk Kartu Webinar & Arsip Rekaman */
const WebinarPosterBanner: React.FC<{
  webinar: WebinarListItem;
  isRecording: boolean;
  isLockedRecording: boolean;
}> = ({ webinar, isRecording, isLockedRecording }) => {
  const { day, month } = getDateParts(webinar.scheduled_at);

  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden border-b border-border-subtle/70 select-none ${
        isRecording
          ? 'bg-gradient-to-br from-[#161B2E] via-[#1E2540] to-[#111524] text-white'
          : 'bg-gradient-to-br from-[#FFF7ED] via-[#ECFDF5] to-[#EFF6FF] dark:from-[#262B3E] dark:via-[#22313B] dark:to-[#2B2540]'
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '26px 26px'
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 320 180"
        className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
        fill="none"
      >
        <circle
          cx="270"
          cy="35"
          r="72"
          stroke={isRecording ? '#38BDF8' : 'var(--accent-stroke)'}
          strokeWidth="1.5"
          strokeDasharray="5 5"
        />
        <circle
          cx="270"
          cy="35"
          r="46"
          stroke={isRecording ? '#A78BFA' : 'var(--accent-mint-stroke)'}
          strokeWidth="1.5"
        />
      </svg>

      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm ${
            isRecording
              ? 'bg-white/15 text-white backdrop-blur-md border border-white/15'
              : 'bg-accent-mint text-on-accent-mint'
          }`}
        >
          {isRecording ? (
            <Play className="w-3 h-3 fill-current" aria-hidden="true" />
          ) : (
            <span className="w-2 h-2 rounded-full bg-status-success-text animate-pulse" />
          )}
          {isRecording ? 'Arsip Rekaman HD' : 'Sesi Live · WIB'}
        </span>

        <span
          className={`font-mono text-[10.5px] font-bold px-2.5 py-1 rounded-full tabular-nums ${
            isRecording
              ? 'bg-black/40 text-slate-200 border border-white/10'
              : 'bg-surface/90 text-text-primary border border-border-subtle/80'
          }`}
        >
          {webinar.duration_min} mnt
        </span>
      </div>

      {isRecording ? (
        <div className="relative h-full w-full flex flex-col items-center justify-center gap-2 z-10">
          <div className="w-14 h-14 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
            {isLockedRecording ? (
              <Lock className="w-6 h-6 text-amber-300" aria-hidden="true" />
            ) : (
              <Play className="w-6 h-6 text-white fill-white ml-0.5" aria-hidden="true" />
            )}
          </div>
          <span className="text-[11px] font-mono font-semibold text-slate-300">
            {isLockedRecording ? 'Rekaman Eksklusif Member' : 'Putar Arsip Bedah Kode'}
          </span>

          <div className="absolute bottom-3.5 left-4 right-4 flex items-center gap-2.5">
            <span className="font-mono text-[9.5px] text-slate-300 tabular-nums">12:40</span>
            <div className="flex-1 h-1.5 rounded-full bg-white/20 overflow-hidden">
              <div className="w-2/5 h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-300" />
            </div>
            <span className="font-mono text-[9.5px] text-slate-300 tabular-nums">
              {webinar.duration_min}:00
            </span>
          </div>
        </div>
      ) : (
        <div className="relative h-full w-full px-5 flex items-center justify-between gap-4 z-10">
          <div className="w-[74px] rounded-2xl bg-surface border border-border-subtle shadow-lg overflow-hidden text-center shrink-0 transition-transform duration-300 group-hover:-rotate-2">
            <div className="bg-accent-tangerine text-on-accent-tangerine py-1 font-mono text-[10px] font-extrabold tracking-widest">
              {month}
            </div>
            <div className="py-2 font-display font-extrabold text-2xl leading-none text-text-primary tabular-nums">
              {day}
            </div>
          </div>

          <div className="flex-1 flex flex-col items-end gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface/90 border border-border-subtle shadow-sm">
              <Calendar className="w-3.5 h-3.5 text-accent-stroke" aria-hidden="true" />
              <span className="font-mono text-[11px] font-bold text-text-primary">
                {formatShortDate(webinar.scheduled_at)}
              </span>
            </div>
            <div className="flex items-end gap-1 h-7" aria-hidden="true">
              {[42, 76, 54, 92, 66, 84, 48, 70, 58].map((h, i) => (
                <span
                  key={i}
                  className="w-1.5 rounded-full bg-accent-lavender-stroke/70"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const HomeHighlightsSection: React.FC<HomeHighlightsSectionProps> = ({
  appsCount = 13,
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
  const featuredGuides = useMemo(() => {
    const publicUiKit = guides.filter(
      (g) => g.access_level === 'public' && g.category === 'UI Kit'
    );
    const publicGeneral = guides.filter(
      (g) => g.access_level === 'public' && g.category !== 'UI Kit'
    );
    const memberGuides = guides.filter((g) => g.access_level === 'member');
    const picked: GuideListItem[] = [];
    for (const pool of [
      publicUiKit.slice(0, 1),
      publicGeneral.slice(0, 1),
      memberGuides.slice(0, 1)
    ]) {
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
    <div className="w-full space-y-20 lg:space-y-28 pt-10 pb-16 lg:pb-24">
      {/* 1. Sorotan Panduan & UI Kit — Staggered Scroll-Reveal Vertikal (Mobile & Desktop) */}
      <section
        data-mascot-anchor="home-guides"
        data-mascot-side="left"
        data-guide-mood="pointing"
        aria-labelledby="home-guides-heading"
        className="max-w-6xl mx-auto px-4 lg:px-6 space-y-8"
      >
        <ScrollRevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <RiseSquiggleText
              strokeColor="var(--accent-sky-stroke)"
              className="font-eyebrow italic text-[15px] font-medium text-accent-sky-stroke"
            >
              Belajar cepat &amp; siap salin
            </RiseSquiggleText>
            <h2
              id="home-guides-heading"
              className="font-display font-extrabold text-2xl lg:text-[32px] tracking-[-0.02em] text-text-primary"
            >
              <MaskedSlideUpText>Sorotan Panduan &amp; UI Kit</MaskedSlideUpText>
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
        </ScrollRevealBlock>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {featuredGuides.map((g, idx) => {
            const isLocked = g.access_level === 'member' && !hasActiveMembership;
            return (
              <ScrollRevealBlock key={g.id} delay={idx * 0.1} yOffset={24}>
                <article className="group h-full rounded-2xl bg-surface border border-border-subtle overflow-hidden flex flex-col justify-between saas-card">
                  <div>
                    <GuideVisualStage guide={g} isLocked={isLocked} index={idx} />
                    <div className="p-5 space-y-2.5">
                      <h3 className="font-display font-bold text-base text-text-primary leading-snug">
                        {g.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-text-secondary line-clamp-2 leading-relaxed">
                        {g.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-border-subtle/70 flex items-center justify-between gap-2 bg-bg-soft/35">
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
              </ScrollRevealBlock>
            );
          })}
        </div>
      </section>

      {/* 2. Sorotan Webinar & Rekaman — Atas-Bawah di Mobile, 2 Kolom di Desktop */}
      {featuredWebinars.length > 0 && (
        <section
          data-mascot-anchor="home-webinars"
          data-mascot-side="right"
          data-guide-mood="perched"
          aria-labelledby="home-webinar-heading"
          className="w-full section-tint-mist py-16 lg:py-24"
        >
          <div className="max-w-6xl mx-auto px-4 lg:px-6 space-y-8">
            <ScrollRevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1">
                <RiseSquiggleText
                  strokeColor="var(--accent-lavender-stroke)"
                  className="font-eyebrow italic text-[15px] font-medium text-accent-lavender-stroke"
                >
                  Sesi langsung &amp; arsip komunitas
                </RiseSquiggleText>
                <h2
                  id="home-webinar-heading"
                  className="font-display font-extrabold text-2xl lg:text-[32px] tracking-[-0.02em] text-text-primary"
                >
                  <MaskedSlideUpText>Webinar Pilihan</MaskedSlideUpText>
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
            </ScrollRevealBlock>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {featuredWebinars.map((w, idx) => {
                const isRecording = w.status === 'completed';
                const isLockedRecording = isRecording && !hasActiveMembership;
                return (
                  <ScrollRevealBlock key={w.id} delay={idx * 0.1} yOffset={24}>
                    <article className="group h-full rounded-2xl bg-surface border border-border-subtle overflow-hidden flex flex-col justify-between saas-card">
                      <div>
                        <WebinarPosterBanner
                          webinar={w}
                          isRecording={isRecording}
                          isLockedRecording={isLockedRecording}
                        />
                        <div className="p-5 sm:p-6 space-y-2">
                          <h3 className="font-display font-bold text-base sm:text-lg text-text-primary leading-snug">
                            {w.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-text-secondary line-clamp-2 leading-relaxed">
                            {w.summary}
                          </p>
                        </div>
                      </div>

                      <div className="px-5 sm:px-6 py-4 border-t border-border-subtle/70 flex items-center justify-between gap-2 bg-bg-soft/35">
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
                  </ScrollRevealBlock>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3. Strip Visual "Dibangun dengan Gaslyskills" — Number Counting Ease-Out + Bidirectional Reveal */}
      <section
        data-mascot-anchor="home-bento"
        data-mascot-side="left"
        data-guide-mood="celebrate"
        aria-labelledby="home-bento-heading"
        className="max-w-6xl mx-auto px-4 lg:px-6 space-y-8"
      >
        <ScrollRevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <RiseSquiggleText className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
              Ekosistem nyata, bukan sekadar teori
            </RiseSquiggleText>
            <h2
              id="home-bento-heading"
              className="font-display font-extrabold text-2xl lg:text-[32px] tracking-[-0.02em] text-text-primary"
            >
              <MaskedSlideUpText>Dibangun dengan Gaslyskills</MaskedSlideUpText>
            </h2>
          </div>
        </ScrollRevealBlock>

        <div className="grid grid-cols-2 md:grid-cols-12 gap-3.5 sm:gap-5 lg:gap-6">
          {/* Bento 1 */}
          <ScrollRevealBlock delay={0} className="col-span-2 md:col-span-5">
            <div className="h-full rounded-3xl bg-surface border border-border-subtle p-5 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5 saas-card relative overflow-hidden">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display font-extrabold text-4xl sm:text-5xl text-text-primary tracking-tight">
                    <CountUpNumber value={appsCount} suffix="+" />
                  </p>
                  <p className="text-sm font-bold text-text-primary mt-1">
                    WebApps Operasional Aktif
                  </p>
                  <p className="text-xs text-text-secondary mt-0.5">
                    Kasir UMKM, inventaris, keuangan &amp; edukasi
                  </p>
                </div>
                <span className="w-11 h-11 rounded-2xl bg-accent-tangerine/20 text-accent-stroke flex items-center justify-center shrink-0">
                  <Store className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2">
                {[
                  { label: 'Kasir POS', tone: 'bg-accent-cream text-on-accent-cream' },
                  { label: 'Stok Sheet', tone: 'bg-accent-mint text-on-accent-mint' },
                  { label: 'CRM Mini', tone: 'bg-accent-sky text-on-accent-sky' }
                ].map((tile) => (
                  <div
                    key={tile.label}
                    className="rounded-xl bg-bg-soft/80 border border-border-subtle/70 p-2.5 space-y-2"
                  >
                    <span
                      className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold ${tile.tone}`}
                    >
                      {tile.label}
                    </span>
                    <div className="space-y-1">
                      <div className="h-1.5 w-full rounded-full bg-border-subtle" />
                      <div className="h-1.5 w-2/3 rounded-full bg-border-subtle/70" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollRevealBlock>

          {/* Bento 2 */}
          <ScrollRevealBlock delay={0.08} className="col-span-1 md:col-span-4">
            <div className="h-full rounded-3xl bg-surface border border-border-subtle p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5 saas-card relative overflow-hidden">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-display font-extrabold text-3xl sm:text-5xl text-text-primary tracking-tight">
                    <CountUpNumber value={guides.length} suffix="+" />
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-text-primary mt-1">
                    UI Kit &amp; Panduan
                  </p>
                  <p className="text-[11px] sm:text-xs text-text-secondary mt-0.5">
                    Interaktif &amp; siap salin
                  </p>
                </div>
                <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl bg-accent-lavender/35 text-accent-lavender-stroke flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Scrollytelling', '3D Coverflow', 'Gasly Bot', 'Live Preview'].map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-bg-soft border border-border-subtle/80 font-mono text-[9.5px] sm:text-[10.5px] font-semibold text-text-primary"
                  >
                    <Code2 className="w-3 h-3 text-accent-sky-stroke" aria-hidden="true" />
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </ScrollRevealBlock>

          {/* Bento 3 */}
          <ScrollRevealBlock delay={0.16} className="col-span-1 md:col-span-3">
            <div className="h-full rounded-3xl bg-badge-dark text-on-badge-dark border border-border-subtle/40 p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5 saas-card relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 font-mono text-[9.5px] font-bold text-accent-tangerine">
                  <Zap className="w-3 h-3" aria-hidden="true" />
                  200 OK
                </span>
                <Database className="w-4 h-4 opacity-70" aria-hidden="true" />
              </div>

              <div>
                <p className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight">
                  Rp <CountUpNumber value={0} />
                </p>
                <p className="text-xs font-bold opacity-90 mt-1">Biaya Server Awal</p>
                <p className="text-[10.5px] sm:text-[11px] opacity-70 mt-1 leading-relaxed">
                  Sheets + Apps Script + Edge.
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-[9.5px] opacity-80">
                  <span>Deploy</span>
                  <CountUpNumber value={100} suffix="%" />
                </div>
                <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                  <div className="w-full h-full rounded-full bg-gradient-to-r from-[#4285F4] via-[#34A853] to-[#FBBC05]" />
                </div>
              </div>
            </div>
          </ScrollRevealBlock>
        </div>
      </section>

      {/* 4. Sorotan Area Member — Bento Showcase 2 Kolom */}
      <div className="max-w-6xl mx-auto px-4 lg:px-6">
        <ScrollRevealBlock>
          <section
            data-mascot-anchor="home-member"
            data-mascot-side="right"
            data-guide-mood="perched"
            aria-labelledby="home-member-heading"
            className="rounded-3xl section-tint-sage border border-border-subtle/80 p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center overflow-hidden relative"
          >
            <div className="lg:col-span-6 space-y-5 relative z-10">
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
                className="font-display font-extrabold text-2xl sm:text-3xl text-text-primary tracking-[-0.02em] leading-tight"
              >
                <MaskedSlideUpText>
                  {user
                    ? `Selamat datang kembali, ${user.full_name.split(' ')[0]}`
                    : 'Buka Seluruh Katalog WebApps, UI Kit & Arsip Rekaman'}
                </MaskedSlideUpText>
              </h2>

              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed max-w-lg">
                {user
                  ? `Anda memiliki ${favoriteCount} favorit tersimpan dan ${registeredCount} webinar terdaftar yang tersinkron rapi di ruang Member.`
                  : 'Masuk dengan satu akun Google untuk menyimpan favorit lintas perangkat, mendaftar webinar 1-klik, dan membuka seluruh konten eksklusif Member.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {user ? (
                  <button
                    type="button"
                    onClick={() => onNavigateTab('member')}
                    className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-colors"
                  >
                    <span>Buka Area Member</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenLogin}
                    className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-colors"
                  >
                    <Lock className="w-4 h-4" aria-hidden="true" />
                    <span>Masuk Akun Member</span>
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[220px] sm:min-h-[250px] flex items-center justify-center">
              <div className="relative w-full max-w-[400px] h-[220px] sm:h-[240px]">
                <div className="absolute left-0 top-1 w-[56%] rounded-2xl bg-surface border border-border-subtle p-3.5 shadow-md -rotate-3 transition-transform duration-300 hover:rotate-0 hover:z-30">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-7 h-7 rounded-lg bg-accent-tangerine/20 text-accent-stroke flex items-center justify-center">
                      <Bookmark className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-bold text-text-primary">Favorit Sinkron</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-2 w-4/5 rounded-full bg-bg-soft" />
                    <div className="h-2 w-3/5 rounded-full bg-accent-tangerine/35" />
                  </div>
                </div>

                <div className="absolute right-0 bottom-1 w-[56%] rounded-2xl bg-[#161B2E] text-white border border-slate-700/80 p-3.5 shadow-lg rotate-3 transition-transform duration-300 hover:rotate-0 hover:z-30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-sky-300">
                      <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                      Arsip Video HD
                    </span>
                    <span className="font-mono text-[9.5px] text-slate-400">24/7</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                    <div className="w-2/3 h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400" />
                  </div>
                </div>

                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] rounded-2xl bg-surface border border-border-subtle p-4 shadow-xl z-20 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-xl bg-badge-dark text-on-badge-dark flex items-center justify-center font-mono text-xs font-extrabold">
                        {'</>'}
                      </span>
                      <div>
                        <p className="text-xs font-extrabold text-text-primary leading-tight">
                          Akses Penuh Member
                        </p>
                        <p className="text-[10px] font-mono text-text-helper">
                          Gaslyskills Hub Pass
                        </p>
                      </div>
                    </div>
                    <CheckCircle2
                      className="w-4 h-4 text-status-success-text shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 pt-1 text-center">
                    <div className="rounded-xl bg-bg-soft py-2 px-1">
                      <p className="font-display font-extrabold text-sm text-text-primary">
                        <CountUpNumber value={appsCount} suffix="+" />
                      </p>
                      <p className="text-[9.5px] font-semibold text-text-helper">WebApps</p>
                    </div>
                    <div className="rounded-xl bg-bg-soft py-2 px-1">
                      <p className="font-display font-extrabold text-sm text-text-primary">
                        <CountUpNumber value={guides.length} suffix="+" />
                      </p>
                      <p className="text-[9.5px] font-semibold text-text-helper">UI Kit</p>
                    </div>
                    <div className="rounded-xl bg-bg-soft py-2 px-1">
                      <p className="font-display font-extrabold text-sm text-text-primary">
                        <CountUpNumber value={webinars.length} suffix="+" />
                      </p>
                      <p className="text-[9.5px] font-semibold text-text-helper">Webinar</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </ScrollRevealBlock>
      </div>
    </div>
  );
};
