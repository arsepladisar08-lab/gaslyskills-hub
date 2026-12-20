import { safeHttpUrl } from '../lib/safeUrl';
import React, { useRef, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import {
  Bookmark,
  Check,
  ExternalLink,
  Globe,
  Layers,
  Lock,
  Search,
  Share2,
  X
} from 'lucide-react';
import { fetchAppDetail, fetchAppsPage } from '../lib/supabaseClient';
import { MEMBER_JOIN_URL } from '../lib/defaultSiteConfig';
import { ShowcaseCoverflow } from './ShowcaseCoverflow';
import { useSwipeToClose } from '../lib/useSwipeToClose';
import { useModalA11y } from '../lib/useModalA11y';
import { MaskedSlideUpText, RiseSquiggleText, ScrollRevealBlock } from './MotionEffects';

interface GallerySectionProps {
  favoriteAppIds: string[];
  onToggleFavorite: (appId: string) => void;
  searchInputRef?: React.RefObject<HTMLInputElement>;
  isLoggedIn?: boolean;
  hasActiveMembership: boolean;
  onOpenLogin: () => void;
  headingAs?: 'h1' | 'h2';
}

const CATEGORIES = [
  'Semua',
  'AI & Marketing',
  'Edukasi & Komunitas',
  'Landing Page',
  'Workspace & Produktivitas',
  'Keuangan & UMKM'
];

export const GallerySection: React.FC<GallerySectionProps> = ({
  favoriteAppIds,
  onToggleFavorite,
  searchInputRef,
  isLoggedIn = false,
  hasActiveMembership,
  onOpenLogin,
  headingAs = 'h2'
}) => {
  const HeadingTag = headingAs;
  const [category, setCategory] = useState('Semua');
  const [accessFilter, setAccessFilter] = useState<'ALL' | 'PUBLIC' | 'MEMBER'>('ALL');
  const [rawSearch, setRawSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const detailModalRef = useRef<HTMLDivElement | null>(null);
  const modalSwipe = useSwipeToClose({ onClose: () => setSelectedSlug(null) });
  useModalA11y(Boolean(selectedSlug), detailModalRef, () => setSelectedSlug(null));

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(rawSearch);
    }, 220);
    return () => clearTimeout(timer);
  }, [rawSearch]);

  useEffect(() => {
    if (!selectedSlug) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSlug(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedSlug]);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['apps-showcase', 0, category, debouncedSearch],
    queryFn: () => fetchAppsPage({ page: 0, category, search: debouncedSearch })
  });

  const detailQuery = useQuery({
    queryKey: ['app-detail', selectedSlug],
    queryFn: () => (selectedSlug ? fetchAppDetail(selectedSlug) : Promise.resolve(null)),
    enabled: Boolean(selectedSlug)
  });

  const rawItems = data?.items || [];
  const items = useMemo(() => {
    if (accessFilter === 'ALL') return rawItems;
    return rawItems.filter((item) => item.badge_type === accessFilter);
  }, [accessFilter, rawItems]);

  const total = accessFilter === 'ALL' ? data?.total || 0 : items.length;

  function getCategoryPillClass(cat: string): string {
    const key = cat.toLowerCase();
    if (key.includes('ai') || key.includes('marketing')) {
      return 'bg-accent-lavender text-on-accent-lavender';
    }
    if (key.includes('edukasi') || key.includes('komunitas')) {
      return 'bg-accent-sky text-on-accent-sky';
    }
    if (key.includes('workspace') || key.includes('produktivitas')) {
      return 'bg-accent-sage text-on-accent-sage';
    }
    if (key.includes('keuangan') || key.includes('umkm')) {
      return 'bg-accent-mint text-on-accent-mint';
    }
    if (key.includes('ui kit')) {
      return 'bg-accent-rose text-on-accent-rose';
    }
    return 'bg-accent-cream text-on-accent-cream';
  }

  async function handleCopyAppLink(url: string, slug: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 1800);
    } catch {
      setCopiedSlug(null);
    }
  }

  return (
    <section id="galeri-section" data-mascot-anchor="gallery" data-mascot-side="right" data-guide-mood="perched" className="pt-12 pb-20 lg:pt-16 lg:pb-24">
      {/* Header + Filterisasi (terkunci rapi di max-w-6xl) */}
      <div className="max-w-6xl mx-auto px-4 lg:px-6">
        <ScrollRevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div className="flex flex-col gap-1">
            <RiseSquiggleText className="font-eyebrow italic text-[15px] font-medium text-accent-stroke w-fit">
              Pilihan kurasi komunitas
            </RiseSquiggleText>
            <div className="flex items-center gap-3">
              <HeadingTag className="font-display font-extrabold text-2xl lg:text-[32px] lg:leading-[38px] tracking-[-0.02em] text-text-primary">
                <MaskedSlideUpText immediate={headingAs === 'h1'}>Galeri WebApps</MaskedSlideUpText>
              </HeadingTag>
              <svg
                width="48"
                height="24"
                viewBox="0 0 64 26"
                className="w-12 h-6 shrink-0 hidden sm:block"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 18C18 22 36 16 56 6M56 6L46 4M56 6L52 16"
                  stroke="var(--accent-stroke)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <div className="relative w-full sm:w-80">
            <Search
              className="w-4 h-4 text-text-helper absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              id="gallery-search"
              data-guide-target="gallery-search"
              data-guide-perch="bottom"
              data-guide-mood="thinking"
              data-guide-tip="Cari WebApp berdasarkan nama atau kegunaannya."
              type="text"
              value={rawSearch}
              onChange={(e) => setRawSearch(e.target.value)}
              placeholder="Cari WebApp atau kegunaan..."
              aria-label="Cari WebApp di galeri"
              className="w-full min-h-[44px] pl-10 pr-11 py-2 rounded-xl bg-surface border border-border-subtle text-sm font-medium text-text-primary placeholder:text-text-helper shadow-sm focus:outline-none focus:border-accent-tangerine focus-visible:ring-2 focus-visible:ring-accent-tangerine/40 transition-colors"
            />
            {rawSearch && (
              <button
                type="button"
                aria-label="Hapus kata kunci"
                onClick={() => setRawSearch('')}
                className="absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl text-text-secondary hover:text-text-primary hover:bg-bg-soft inline-flex items-center justify-center"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </ScrollRevealBlock>

        {/* Control Bar Filter Kategori + Level Akses */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-6">
          <div
            role="tablist"
            aria-label="Filter kategori WebApps"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-bg-soft border border-border-subtle/70 overflow-x-auto max-w-full"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`relative inline-flex items-center justify-center min-h-[44px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-colors duration-150 ${
                    active ? 'text-on-accent-tangerine' : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-cat-pill"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-accent-tangerine shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2.5">
            <div className="inline-flex items-center gap-0.5 p-1 rounded-full bg-bg-soft border border-border-subtle/70 text-xs font-bold">
              {(
                [
                  { id: 'ALL', label: 'Semua' },
                  { id: 'PUBLIC', label: 'Publik' },
                  { id: 'MEMBER', label: 'Member' }
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAccessFilter(opt.id)}
                  className={`inline-flex items-center justify-center min-h-[44px] px-3.5 py-1.5 rounded-full transition-colors ${
                    accessFilter === opt.id
                      ? 'bg-surface text-text-primary shadow-sm'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <span
              aria-live="polite"
              className="font-mono text-xs font-semibold text-text-helper tabular-nums whitespace-nowrap"
            >
              {items.length} / {total} WebApps
            </span>
          </div>
        </div>

        {/* Error State */}
        {isError && (
          <div className="mt-6 rounded-2xl border border-status-danger-text/30 bg-status-danger-bg/50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm font-semibold text-status-danger-text">
              Gagal memuat galeri WebApps. Periksa koneksi Anda lalu coba lagi.
            </p>
            <button
              type="button"
              onClick={() => void refetch()}
              className="min-h-[44px] px-5 rounded-full bg-badge-dark text-on-badge-dark text-sm font-bold"
            >
              Muat Ulang
            </button>
          </div>
        )}

        {/* Loading Shimmer State */}
        {isLoading && (
          <div className="mt-8 flex flex-col items-center gap-5">
            <div className="w-full max-w-[520px] aspect-[16/10] rounded-2xl saas-shimmer border border-border-subtle" />
            <div className="h-6 w-56 rounded-full saas-shimmer" />
            <div className="h-12 w-32 rounded-full saas-shimmer" />
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && items.length === 0 && (
          <div className="mt-6 rounded-2xl border border-border-subtle bg-surface p-10 text-center space-y-3 saas-card">
            <p className="font-display font-bold text-base text-text-primary">
              Tidak ada WebApp yang cocok dengan filter Anda.
            </p>
            <p className="text-xs text-text-secondary">
              Coba ubah kategori, level akses, atau bersihkan kata kunci pencarian.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('Semua');
                setAccessFilter('ALL');
                setRawSearch('');
              }}
              className="min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine text-sm font-bold shadow-sm"
            >
              Reset Semua Filter
            </button>
          </div>
        )}
      </div>

      {/* Full-Screen 3D Glassy Coverflow Showcase (tanpa bingkai + gradasi blur tepi) */}
      {!isLoading && !isError && items.length > 0 && (
        <ShowcaseCoverflow
          items={items}
          isLoggedIn={isLoggedIn}
          hasActiveMembership={hasActiveMembership}
          onOpenLogin={onOpenLogin}
          onSelectItem={(item) => setSelectedSlug(item.slug)}
        />
      )}

      {/* Animated App Detail Modal / Bottom Sheet */}
      <AnimatePresence>
        {selectedSlug && (
          <motion.div
            ref={detailModalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="app-detail-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-0 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedSlug(null);
            }}
          >
            <motion.div
              initial={{ y: 32, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 24, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              {...modalSwipe.swipeHandlers}
              style={modalSwipe.swipeStyle}
              className="w-full sm:max-w-xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-surface border border-border-subtle saas-modal p-6 space-y-5"
            >
              <div className="sm:hidden w-10 h-1 rounded-full bg-border-subtle mx-auto -mt-2 mb-1" />

              {detailQuery.isLoading ? (
                <div className="space-y-3">
                  <div className="h-6 w-2/3 rounded-lg saas-shimmer" />
                  <div className="aspect-[16/10] rounded-xl saas-shimmer" />
                  <div className="h-20 rounded-xl saas-shimmer" />
                </div>
              ) : detailQuery.data ? (
                detailQuery.data.badge_type === 'MEMBER' && !hasActiveMembership ? (
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex px-3 py-0.5 rounded-full text-xs font-bold ${getCategoryPillClass(
                              detailQuery.data.category
                            )}`}
                          >
                            {detailQuery.data.category}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-badge-dark text-on-badge-dark">
                            <Lock className="w-3 h-3" aria-hidden="true" />
                            <span>Khusus Member</span>
                          </span>
                        </div>
                        <h3
                          id="app-detail-title"
                          className="font-display font-extrabold text-xl text-text-primary"
                        >
                          {detailQuery.data.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        aria-label="Tutup detail WebApp"
                        onClick={() => setSelectedSlug(null)}
                        className="min-w-[44px] min-h-[44px] shrink-0 rounded-full border border-border-subtle inline-flex items-center justify-center hover:bg-bg-soft transition-colors"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="aspect-[16/10] rounded-xl overflow-hidden bg-bg-soft border border-border-subtle">
                      <img
                        src={detailQuery.data.thumbnail_url}
                        alt={detailQuery.data.title}
                        width={800}
                        height={500}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <p className="text-sm text-text-secondary leading-relaxed">
                      {detailQuery.data.summary}
                    </p>

                    <div className="rounded-xl bg-bg-soft/80 border border-border-subtle px-4 py-3 flex items-center gap-3 text-xs text-text-secondary">
                      <Lock className="w-4 h-4 text-accent-stroke shrink-0" aria-hidden="true" />
                      <span>
                        Pratinjau terbatas pada cover &amp; ringkasan. Tautan aplikasi, detail teknis lengkap, dan akses langsung hanya tersedia untuk Member Aktif.
                      </span>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedSlug(null)}
                        className="min-h-[44px] px-4 rounded-full border border-border-subtle text-xs font-bold text-text-secondary hover:text-text-primary"
                      >
                        Tutup
                      </button>
                      {isLoggedIn ? (
                        <a
                          href={MEMBER_JOIN_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs sm:text-sm font-bold shadow-sm transition-colors"
                        >
                          <span>Aktifkan Member</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSlug(null);
                            onOpenLogin();
                          }}
                          className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs sm:text-sm font-bold shadow-sm transition-colors"
                        >
                          <Lock className="w-4 h-4" aria-hidden="true" />
                          <span>Masuk dengan Google</span>
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex px-3 py-0.5 rounded-full text-xs font-bold ${getCategoryPillClass(
                            detailQuery.data.category
                          )}`}
                        >
                          {detailQuery.data.category}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            detailQuery.data.badge_type === 'MEMBER'
                              ? 'bg-badge-dark text-on-badge-dark'
                              : 'bg-bg-soft text-text-secondary'
                          }`}
                        >
                          {detailQuery.data.badge_type === 'MEMBER' ? (
                            <Lock className="w-3 h-3" />
                          ) : (
                            <Globe className="w-3 h-3" />
                          )}
                          {detailQuery.data.badge_type === 'MEMBER'
                            ? 'Eksklusif Member'
                            : 'Akses Publik'}
                        </span>
                      </div>
                      <h3
                        id="app-detail-title"
                        className="font-display font-extrabold text-xl text-text-primary"
                      >
                        {detailQuery.data.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      aria-label="Tutup detail WebApp"
                      onClick={() => setSelectedSlug(null)}
                      className="min-w-[44px] min-h-[44px] shrink-0 rounded-full border border-border-subtle inline-flex items-center justify-center hover:bg-bg-soft transition-colors"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="aspect-[16/10] rounded-xl overflow-hidden bg-bg-soft border border-border-subtle shadow-inner">
                    <img
                      src={detailQuery.data.thumbnail_url}
                      alt={detailQuery.data.title}
                      width={800}
                      height={500}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-bg-soft/80 border border-border-subtle/70 text-xs">
                    <div>
                      <span className="text-text-helper block">Kategori</span>
                      <span className="font-bold text-text-primary">
                        {detailQuery.data.category}
                      </span>
                    </div>
                    <div>
                      <span className="text-text-helper block">Akses</span>
                      <span className="font-bold text-text-primary">
                        {detailQuery.data.badge_type === 'MEMBER' ? 'Member Aktif' : 'Publik'}
                      </span>
                    </div>
                    <div>
                      <span className="text-text-helper block">Stack</span>
                      <span className="font-bold text-text-primary inline-flex items-center gap-1">
                        <Layers className="w-3 h-3 text-accent-stroke" />
                        Gasly WebApp
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-text-secondary leading-relaxed whitespace-pre-line">
                    {detailQuery.data.description_md || detailQuery.data.summary}
                  </div>

                  <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.92 }}
                        onClick={() => onToggleFavorite(detailQuery.data!.id)}
                        className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border text-xs font-bold transition-colors ${
                          favoriteAppIds.includes(detailQuery.data.id)
                            ? 'bg-accent-tangerine text-on-accent-tangerine border-accent-tangerine'
                            : 'bg-surface text-text-primary border-border-subtle hover:bg-bg-soft'
                        }`}
                      >
                        <Bookmark
                          className={`w-3.5 h-3.5 ${
                            favoriteAppIds.includes(detailQuery.data.id) ? 'fill-current' : ''
                          }`}
                        />
                        {favoriteAppIds.includes(detailQuery.data.id) ? 'Tersimpan' : 'Simpan'}
                      </motion.button>
                      <button
                        type="button"
                        onClick={() =>
                          void handleCopyAppLink(
                            detailQuery.data!.app_url,
                            detailQuery.data!.slug
                          )
                        }
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-border-subtle bg-surface text-text-primary text-xs font-bold hover:bg-bg-soft transition-colors"
                      >
                        {copiedSlug === detailQuery.data.slug ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-status-success-text" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5" />
                            <span>Salin Link</span>
                          </>
                        )}
                      </button>
                    </div>

                    <motion.a
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      href={safeHttpUrl(detailQuery.data.app_url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-colors"
                    >
                      <span>Buka Aplikasi</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </motion.a>
                  </div>
                </>
                )
              ) : (
                <p className="text-sm text-text-secondary">Detail aplikasi tidak ditemukan.</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
