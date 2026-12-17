import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Globe,
  Layers,
  LayoutGrid,
  List,
  Lock,
  Search,
  Share2,
  X
} from 'lucide-react';
import { fetchAppDetail, fetchAppsPage } from '../lib/supabaseClient';
import { AppShowcaseListItem } from '../types/hub';
import { ShowcaseCoverflow } from './ShowcaseCoverflow';

interface GallerySectionProps {
  favoriteAppIds: string[];
  onToggleFavorite: (appId: string) => void;
  searchInputRef?: React.RefObject<HTMLInputElement>;
}

const CATEGORIES = ['Semua', 'Kasir & UMKM', 'Inventaris', 'CRM & Layanan', 'Produktivitas'];

export const GallerySection: React.FC<GallerySectionProps> = ({
  favoriteAppIds,
  onToggleFavorite,
  searchInputRef
}) => {
  const [category, setCategory] = useState('Semua');
  const [accessFilter, setAccessFilter] = useState<'ALL' | 'PUBLIC' | 'MEMBER'>('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [rawSearch, setRawSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(0);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(rawSearch);
      setPage(0);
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
    queryKey: ['apps-showcase', page, category, debouncedSearch],
    queryFn: () => fetchAppsPage({ page, category, search: debouncedSearch })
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
  const totalPages = Math.max(1, Math.ceil((data?.total || 0) / 12));

  function getCategoryPillClass(cat: string): string {
    if (cat === 'Inventaris' || cat === 'Produktivitas') {
      return 'bg-accent-sage text-on-accent-sage';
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
    <section id="galeri-section" className="max-w-6xl mx-auto px-4 lg:px-6 pt-4 pb-12">
      {/* 3D Glassy Coverflow Showcase (16:10 Browser Bar) */}
      <div className="mb-8">
        <ShowcaseCoverflow
          items={rawItems.length > 0 ? rawItems : undefined}
          onSelectItem={(item) => setSelectedSlug(item.slug)}
        />
      </div>

      {/* Header + Pill Search */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
        <div className="flex flex-col gap-1">
          <span className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
            Pilihan kurasi komunitas
          </span>
          <div className="flex items-center gap-3">
            <h2 className="font-display font-extrabold text-2xl lg:text-[32px] lg:leading-[38px] tracking-[-0.02em] text-text-primary">
              Galeri WebApps
            </h2>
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
            className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-full bg-surface border border-border-subtle text-sm font-medium text-text-primary placeholder:text-text-helper shadow-sm focus:outline-none focus:border-accent-tangerine transition-colors"
          />
          {rawSearch && (
            <button
              type="button"
              aria-label="Hapus kata kunci"
              onClick={() => setRawSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-bg-soft text-text-secondary hover:text-text-primary inline-flex items-center justify-center"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* SaaS Control Bar: Sliding Category Track + Access Filter + View Switcher */}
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
                onClick={() => {
                  setCategory(cat);
                  setPage(0);
                }}
                className={`relative inline-flex items-center justify-center min-h-[38px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-colors duration-150 ${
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
          {/* Access Level Segmented Filter */}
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
                className={`px-3 py-1.5 rounded-full transition-colors ${
                  accessFilter === opt.id
                    ? 'bg-surface text-text-primary shadow-sm'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Grid / List Toggle */}
          <div className="hidden sm:inline-flex items-center gap-0.5 p-1 rounded-full bg-bg-soft border border-border-subtle/70">
            <button
              type="button"
              aria-label="Tampilan Grid"
              onClick={() => setViewMode('grid')}
              className={`w-8 h-8 rounded-full inline-flex items-center justify-center transition-colors ${
                viewMode === 'grid'
                  ? 'bg-surface text-text-primary shadow-sm'
                  : 'text-text-helper hover:text-text-primary'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Tampilan Daftar"
              onClick={() => setViewMode('list')}
              className={`w-8 h-8 rounded-full inline-flex items-center justify-center transition-colors ${
                viewMode === 'list'
                  ? 'bg-surface text-text-primary shadow-sm'
                  : 'text-text-helper hover:text-text-primary'
              }`}
            >
              <List className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <span aria-live="polite" className="font-mono text-xs font-semibold text-text-helper tabular-nums whitespace-nowrap">
            {items.length} / {total} WebApps
          </span>
        </div>
      </div>

      {/* Error State */}
      {isError && (
        <div className="rounded-2xl border border-status-danger-text/30 bg-status-danger-bg/50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm font-semibold text-status-danger-text">
            Gagal memuat galeri WebApps. Periksa koneksi Anda lalu coba lagi.
          </p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="min-h-[40px] px-5 rounded-full bg-badge-dark text-on-badge-dark text-sm font-bold"
          >
            Muat Ulang
          </button>
        </div>
      )}

      {/* Shimmer Skeleton Loader */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-border-subtle bg-surface overflow-hidden saas-card"
            >
              <div className="aspect-video saas-shimmer" />
              <div className="p-5 space-y-3">
                <div className="h-4 w-24 rounded-full saas-shimmer" />
                <div className="h-5 w-3/4 rounded-lg saas-shimmer" />
                <div className="h-4 w-full rounded-lg saas-shimmer" />
                <div className="h-10 w-full rounded-full saas-shimmer mt-4" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !isError && items.length === 0 && (
        <div className="rounded-2xl border border-border-subtle bg-surface p-10 text-center space-y-3 saas-card">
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
            className="min-h-[40px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine text-sm font-bold shadow-sm"
          >
            Reset Semua Filter
          </button>
        </div>
      )}

      {/* Card Grid / List */}
      {!isLoading && !isError && items.length > 0 && (
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
              : 'flex flex-col gap-3.5'
          }
        >
          {items.map((item: AppShowcaseListItem, idx: number) => {
            const isFav = favoriteAppIds.includes(item.id);
            const isCopied = copiedSlug === item.slug;

            if (viewMode === 'list') {
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: Math.min(idx * 0.03, 0.2) }}
                  className="group rounded-2xl border border-border-subtle bg-surface p-4 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-accent-tangerine/70 saas-card"
                >
                  <div className="sm:w-44 aspect-video rounded-xl overflow-hidden bg-bg-soft shrink-0 border border-border-subtle">
                    <img
                      src={item.thumbnail_url}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${getCategoryPillClass(
                          item.category
                        )}`}
                      >
                        {item.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          item.badge_type === 'MEMBER'
                            ? 'bg-badge-dark text-on-badge-dark'
                            : 'bg-bg-soft text-text-secondary'
                        }`}
                      >
                        {item.badge_type === 'MEMBER' ? (
                          <Lock className="w-3 h-3" />
                        ) : (
                          <Globe className="w-3 h-3" />
                        )}
                        {item.badge_type === 'MEMBER' ? 'Member' : 'Publik'}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-base text-text-primary truncate">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-secondary line-clamp-1">
                      {item.summary}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.88 }}
                      aria-label={isFav ? 'Hapus dari favorit' : 'Simpan ke favorit'}
                      onClick={() => onToggleFavorite(item.id)}
                      className={`w-10 h-10 rounded-full inline-flex items-center justify-center border transition-colors ${
                        isFav
                          ? 'bg-accent-tangerine text-on-accent-tangerine border-accent-tangerine'
                          : 'bg-surface text-text-primary border-border-subtle hover:bg-bg-soft'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                    </motion.button>
                    <button
                      type="button"
                      onClick={() => setSelectedSlug(item.slug)}
                      className="min-h-[40px] px-4 rounded-full border border-border-subtle bg-surface text-text-primary text-xs font-bold hover:bg-bg-soft transition-colors"
                    >
                      Detail
                    </button>
                    <a
                      href={item.app_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs font-bold transition-colors"
                    >
                      <span>Buka</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.article>
              );
            }

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: Math.min(idx * 0.04, 0.24) }}
                whileHover={{ y: -2 }}
                className="group rounded-2xl border border-border-subtle bg-surface overflow-hidden flex flex-col hover:border-accent-tangerine/70 saas-card"
              >
                <div className="relative aspect-video bg-bg-soft overflow-hidden">
                  <img
                    src={item.thumbnail_url}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.025] transition-transform duration-300"
                  />
                  {/* Subtle hover scrim + quick preview trigger */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-start p-3">
                    <button
                      type="button"
                      onClick={() => setSelectedSlug(item.slug)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface/95 text-text-primary text-xs font-bold shadow-md backdrop-blur-sm hover:bg-accent-tangerine hover:text-on-accent-tangerine transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      Pratinjau Cepat
                    </button>
                  </div>
                  <span
                    className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${getCategoryPillClass(
                      item.category
                    )}`}
                  >
                    {item.category}
                  </span>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.85 }}
                    aria-label={isFav ? 'Hapus dari favorit' : 'Simpan ke favorit'}
                    aria-pressed={isFav}
                    onClick={() => onToggleFavorite(item.id)}
                    className={`absolute top-3 right-3 min-w-[44px] min-h-[44px] rounded-full inline-flex items-center justify-center border shadow-sm transition-colors duration-150 ${
                      isFav
                        ? 'bg-accent-tangerine text-on-accent-tangerine border-accent-tangerine'
                        : 'bg-surface/92 backdrop-blur-sm text-text-primary border-border-subtle hover:bg-accent-cream'
                    }`}
                  >
                    <Bookmark
                      className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                  </motion.button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          item.badge_type === 'MEMBER'
                            ? 'bg-badge-dark text-on-badge-dark'
                            : 'bg-bg-soft text-text-secondary'
                        }`}
                      >
                        {item.badge_type === 'MEMBER' ? (
                          <Lock className="w-3 h-3" aria-hidden="true" />
                        ) : (
                          <Globe className="w-3 h-3" aria-hidden="true" />
                        )}
                        {item.badge_type === 'MEMBER' ? 'Eksklusif Member' : 'Akses Publik'}
                      </span>

                      <button
                        type="button"
                        aria-label="Salin tautan aplikasi"
                        onClick={() => void handleCopyAppLink(item.app_url, item.slug)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-text-helper hover:text-text-primary transition-colors"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-status-success-text" />
                            <span className="text-status-success-text">Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5" />
                            <span>Bagikan</span>
                          </>
                        )}
                      </button>
                    </div>

                    <h3 className="font-display font-bold text-[17px] leading-[23px] text-text-primary group-hover:text-accent-stroke transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-secondary line-clamp-2">{item.summary}</p>
                  </div>

                  <div className="pt-3 border-t border-border-subtle flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedSlug(item.slug)}
                      className="flex-1 min-h-[42px] px-4 rounded-full border border-border-subtle bg-surface text-text-primary text-sm font-bold hover:bg-bg-soft transition-colors"
                    >
                      Lihat Detail
                    </button>
                    <motion.a
                      whileTap={{ scale: 0.96 }}
                      href={item.app_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-colors"
                    >
                      <span>Buka App</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </motion.a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            className="inline-flex items-center gap-1 min-h-[40px] px-4 rounded-full bg-surface border border-border-subtle text-sm font-bold disabled:opacity-40 hover:bg-bg-soft transition-colors"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            Sebelumnya
          </button>
          <span className="font-mono text-xs font-semibold text-text-secondary tabular-nums">
            Halaman {page + 1} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="inline-flex items-center gap-1 min-h-[40px] px-4 rounded-full bg-surface border border-border-subtle text-sm font-bold disabled:opacity-40 hover:bg-bg-soft transition-colors"
          >
            Berikutnya
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Upgraded Animated App Detail Modal / Bottom Sheet */}
      <AnimatePresence>
        {selectedSlug && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="app-detail-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-sm p-0 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedSlug(null);
            }}
          >
            <motion.div
              initial={{ y: 32, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 24, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className="w-full sm:max-w-xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-surface border border-border-subtle saas-modal p-6 space-y-5"
            >
              {/* Mobile drag indicator */}
              <div className="sm:hidden w-10 h-1 rounded-full bg-border-subtle mx-auto -mt-2 mb-1" />

              {detailQuery.isLoading ? (
                <div className="space-y-3">
                  <div className="h-6 w-2/3 rounded-lg saas-shimmer" />
                  <div className="aspect-video rounded-xl saas-shimmer" />
                  <div className="h-20 rounded-xl saas-shimmer" />
                </div>
              ) : detailQuery.data ? (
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

                  <div className="aspect-video rounded-xl overflow-hidden bg-bg-soft border border-border-subtle shadow-inner">
                    <img
                      src={detailQuery.data.thumbnail_url}
                      alt={detailQuery.data.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* SaaS Metadata Strip */}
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
                        className={`inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-full border text-xs font-bold transition-colors ${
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
                        className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-full border border-border-subtle bg-surface text-text-primary text-xs font-bold hover:bg-bg-soft transition-colors"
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
                      href={detailQuery.data.app_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-colors"
                    >
                      <span>Buka Aplikasi</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </motion.a>
                  </div>
                </>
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
