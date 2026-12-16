import { motion } from 'framer-motion';
import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Lock,
  Search,
  X
} from 'lucide-react';
import { fetchAppDetail, fetchAppsPage } from '../lib/supabaseClient';
import { AppShowcaseListItem } from '../types/hub';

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
  const [rawSearch, setRawSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(0);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(rawSearch);
      setPage(0);
    }, 250);
    return () => clearTimeout(timer);
  }, [rawSearch]);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['apps-showcase', page, category, debouncedSearch],
    queryFn: () => fetchAppsPage({ page, category, search: debouncedSearch })
  });

  const detailQuery = useQuery({
    queryKey: ['app-detail', selectedSlug],
    queryFn: () => (selectedSlug ? fetchAppDetail(selectedSlug) : Promise.resolve(null)),
    enabled: Boolean(selectedSlug)
  });

  const items = data?.items || [];
  const total = data?.total || 0;
  const totalPages = Math.max(1, Math.ceil(total / 12));

  function getCategoryPillClass(cat: string): string {
    if (cat === 'Inventaris' || cat === 'Produktivitas') {
      return 'bg-accent-sage text-on-accent-sage';
    }
    return 'bg-accent-cream text-on-accent-cream';
  }

  return (
    <section id="galeri-section" className="max-w-6xl mx-auto px-4 lg:px-6 pt-4 pb-10">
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
            <svg width="48" height="24" viewBox="0 0 64 26" className="w-12 h-6 shrink-0 hidden sm:block" fill="none" aria-hidden="true">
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
            type="search"
            value={rawSearch}
            onChange={(e) => setRawSearch(e.target.value)}
            placeholder="Cari WebApp atau kegunaan..."
            aria-label="Cari WebApp di galeri"
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-full bg-surface border border-border-subtle text-sm font-medium text-text-primary placeholder:text-text-helper focus:outline-none focus:border-text-primary"
          />
        </div>
      </div>

      {/* Filter Pill Track + Live Count */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div
          role="tablist"
          aria-label="Filter kategori WebApps"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-bg-soft overflow-x-auto max-w-full"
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
                className={`inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors duration-150 ${
                  active
                    ? 'bg-accent-tangerine text-on-accent-tangerine'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs font-semibold text-text-helper tabular-nums">
          Menampilkan {items.length} dari {total} WebApps
        </span>
      </div>

      {/* Error State */}
      {isError && (
        <div className="rounded-2xl border border-border-subtle bg-status-danger-bg/50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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

      {/* Skeleton Loader */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-border-subtle bg-surface overflow-hidden animate-pulse"
            >
              <div className="aspect-video bg-bg-soft" />
              <div className="p-5 space-y-3">
                <div className="h-5 w-3/4 rounded bg-bg-soft" />
                <div className="h-4 w-full rounded bg-bg-soft" />
                <div className="h-10 w-full rounded-full bg-bg-soft mt-4" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !isError && items.length === 0 && (
        <div className="rounded-2xl border border-border-subtle bg-bg-soft p-10 text-center space-y-3">
          <p className="font-display font-bold text-base text-text-primary">
            Tidak ada WebApp yang cocok dengan pencarian Anda.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('Semua');
              setRawSearch('');
            }}
            className="min-h-[40px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine text-sm font-bold"
          >
            Reset Filter
          </button>
        </div>
      )}

      {/* Card Grid 1:1 Stitch */}
      {!isLoading && !isError && items.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item: AppShowcaseListItem, idx: number) => {
            const isFav = favoriteAppIds.includes(item.id);
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: Math.min(idx * 0.04, 0.24) }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-border-subtle bg-surface overflow-hidden flex flex-col hover:border-accent-tangerine/70 hover:shadow-lg transition-all duration-200"
              >
                <div className="relative aspect-video bg-bg-soft overflow-hidden">
                  <img
                    src={item.thumbnail_url}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                  <span
                    className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${getCategoryPillClass(
                      item.category
                    )}`}
                  >
                    {item.category}
                  </span>
                  <button
                    type="button"
                    aria-label={isFav ? 'Hapus dari favorit' : 'Simpan ke favorit'}
                    aria-pressed={isFav}
                    onClick={() => onToggleFavorite(item.id)}
                    className={`absolute top-3 right-3 w-10 h-10 rounded-full inline-flex items-center justify-center border shadow-sm transition-colors duration-150 ${
                      isFav
                        ? 'bg-accent-tangerine text-on-accent-tangerine border-accent-tangerine'
                        : 'bg-surface/95 text-text-primary border-border-subtle hover:bg-accent-cream'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} aria-hidden="true" />
                  </button>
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
                    </div>

                    <h3 className="font-display font-bold text-[17px] leading-[23px] text-text-primary">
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
                    <a
                      href={item.app_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold transition-colors"
                    >
                      <span>Buka App</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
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
            className="inline-flex items-center gap-1 min-h-[40px] px-4 rounded-full border border-border-subtle text-sm font-bold disabled:opacity-40"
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
            className="inline-flex items-center gap-1 min-h-[40px] px-4 rounded-full border border-border-subtle text-sm font-bold disabled:opacity-40"
          >
            Berikutnya
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Detail Modal / Bottom Sheet (Lazy Loads description_md) */}
      {selectedSlug && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="app-detail-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 p-0 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedSlug(null);
          }}
        >
          <div className="w-full sm:max-w-xl max-h-[88vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-surface border border-border-subtle p-6 space-y-5">
            {detailQuery.isLoading ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-6 w-2/3 rounded bg-bg-soft" />
                <div className="aspect-video rounded-xl bg-bg-soft" />
                <div className="h-20 rounded bg-bg-soft" />
              </div>
            ) : detailQuery.data ? (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span
                      className={`inline-flex px-3 py-0.5 rounded-full text-xs font-bold ${getCategoryPillClass(
                        detailQuery.data.category
                      )}`}
                    >
                      {detailQuery.data.category}
                    </span>
                    <h3 id="app-detail-title" className="font-display font-extrabold text-xl text-text-primary">
                      {detailQuery.data.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    aria-label="Tutup detail WebApp"
                    onClick={() => setSelectedSlug(null)}
                    className="w-10 h-10 shrink-0 rounded-full border border-border-subtle inline-flex items-center justify-center hover:bg-bg-soft"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="aspect-video rounded-xl overflow-hidden bg-bg-soft border border-border-subtle">
                  <img
                    src={detailQuery.data.thumbnail_url}
                    alt={detailQuery.data.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-2 text-sm text-text-secondary leading-relaxed whitespace-pre-line">
                  {detailQuery.data.description_md || detailQuery.data.summary}
                </div>

                <div className="pt-3 border-t border-border-subtle flex flex-wrap items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(null)}
                    className="min-h-[44px] px-5 rounded-full border border-border-subtle text-sm font-bold hover:bg-bg-soft"
                  >
                    Tutup
                  </button>
                  <a
                    href={detailQuery.data.app_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold"
                  >
                    <span>Buka Aplikasi</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </>
            ) : (
              <p className="text-sm text-text-secondary">Detail aplikasi tidak ditemukan.</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
