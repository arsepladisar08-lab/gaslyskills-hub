import React, { useEffect, useState } from 'react';
import {
  AppWindow,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Lock,
  Search,
  Sparkles,
  X
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { AppShowcaseListItem } from '../types/hub';
import { fetchAppDetail, fetchAppsPage } from '../lib/supabaseClient';

interface GallerySectionProps {
  favoriteAppIds: string[];
  onToggleFavorite: (appId: string) => void;
  searchInputRef?: React.RefObject<HTMLInputElement>;
}

const CATEGORIES = ['Semua', 'Kasir & UMKM', 'Inventaris', 'Reservasi', 'Dashboard'];

export const GallerySection: React.FC<GallerySectionProps> = ({
  favoriteAppIds,
  onToggleFavorite,
  searchInputRef
}) => {
  const [category, setCategory] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(0);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(0);
    }, 250);
    return () => clearTimeout(t);
  }, [searchTerm]);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['apps_showcase', page, category, debouncedSearch],
    queryFn: () => fetchAppsPage({ page, category, search: debouncedSearch }),
    staleTime: 60_000
  });

  const detailQuery = useQuery({
    queryKey: ['app_detail', selectedSlug],
    queryFn: () => (selectedSlug ? fetchAppDetail(selectedSlug) : Promise.resolve(null)),
    enabled: Boolean(selectedSlug),
    staleTime: 120_000
  });

  const items = data?.items || [];
  const total = data?.total || 0;
  const totalPages = Math.max(1, Math.ceil(total / 12));

  return (
    <section id="galeri-section" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Section Header (Matching Reference) */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="font-display italic text-sm sm:text-base mb-1" style={{ color: 'var(--accent-solid)' }}>
            Pilihan ekosistem Gaslyskills
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <span>Galeri WebApps</span>
            <svg viewBox="0 0 64 26" className="w-12 h-6 inline-block" fill="none" aria-hidden="true">
              <path
                d="M2 18C12 8 22 20 33 13C42 7 49 11 58 8M58 8L51 4M58 8L53 15"
                stroke="#F59E0B"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </h2>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <label htmlFor="gallery-search" className="sr-only">
            Cari WebApp di galeri
          </label>
          <Search
            className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--text-helper)' }}
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            id="gallery-search"
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari WebApp..."
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)'
            }}
            className="w-full min-h-[42px] pl-10 pr-4 rounded-full border text-base sm:text-sm"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-7">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setPage(0);
              }}
              style={
                active
                  ? { backgroundColor: 'var(--accent-solid)', color: 'var(--accent-text-on-solid)' }
                  : { backgroundColor: 'var(--bg-interactive)', color: 'var(--text-secondary)' }
              }
              className="min-h-[40px] px-4 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* States */}
      {isError ? (
        <div
          role="alert"
          style={{ backgroundColor: 'var(--danger-soft-bg)', color: 'var(--danger-soft-text)' }}
          className="p-5 rounded-2xl flex flex-wrap items-center justify-between gap-3"
        >
          <span className="text-sm font-medium">Gagal memuat galeri WebApps.</span>
          <button
            type="button"
            onClick={() => void refetch()}
            style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-text-on-solid)' }}
            className="min-h-[40px] px-4 rounded-full text-xs font-semibold"
          >
            Coba Lagi
          </button>
        </div>
      ) : isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <div
              key={idx}
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              className="rounded-2xl border p-4 space-y-3 animate-pulse"
            >
              <div className="aspect-[16/9] rounded-xl" style={{ backgroundColor: 'var(--bg-interactive)' }} />
              <div className="h-4 w-24 rounded" style={{ backgroundColor: 'var(--bg-interactive)' }} />
              <div className="h-5 w-3/4 rounded" style={{ backgroundColor: 'var(--bg-interactive)' }} />
              <div className="h-4 w-full rounded" style={{ backgroundColor: 'var(--bg-interactive)' }} />
              <div className="h-10 w-full rounded-full" style={{ backgroundColor: 'var(--bg-interactive)' }} />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          className="rounded-2xl border py-14 px-4 text-center space-y-3"
        >
          <div
            style={{ backgroundColor: 'var(--bg-interactive)', color: 'var(--text-helper)' }}
            className="w-12 h-12 rounded-full mx-auto flex items-center justify-center"
          >
            <AppWindow className="w-6 h-6" aria-hidden="true" />
          </div>
          <p className="text-base font-bold">Belum ada WebApp yang cocok</p>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-helper)' }}>
            Coba ubah kata kunci pencarian atau pilih kategori lain.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('Semua');
              setSearchTerm('');
            }}
            style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-text-on-solid)' }}
            className="min-h-[40px] px-5 rounded-full text-xs font-semibold"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((app: AppShowcaseListItem, idx: number) => {
              const isFav = favoriteAppIds.includes(app.id);
              const isMemberBadge = app.badge_type === 'MEMBER';
              const hasImgError = imgErrors[app.id];

              return (
                <article
                  key={app.id}
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)'
                  }}
                  className="rounded-2xl border p-3.5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
                >
                  <div>
                    {/* Thumbnail 16:9 */}
                    <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-3.5 bg-[#F2EFE9]">
                      {!hasImgError && app.thumbnail_url ? (
                        <img
                          src={app.thumbnail_url}
                          alt={`Pratinjau ${app.title}`}
                          loading={idx < 3 ? 'eager' : 'lazy'}
                          onError={() => setImgErrors((prev) => ({ ...prev, [app.id]: true }))}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-1.5" style={{ color: 'var(--text-helper)' }}>
                          <AppWindow className="w-8 h-8" aria-hidden="true" />
                          <span className="text-xs font-medium">{app.category}</span>
                        </div>
                      )}

                      {/* Top-Left Category Pill */}
                      <span
                        style={{
                          backgroundColor: isMemberBadge ? 'var(--accent-warm-soft)' : 'var(--accent-sage-soft)',
                          color: isMemberBadge ? 'var(--warning-soft-text)' : 'var(--accent-sage-text)'
                        }}
                        className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm"
                      >
                        {app.category}
                      </span>

                      {/* Top-Right Favorite Button (40x40px touch target) */}
                      <button
                        type="button"
                        aria-label={isFav ? `Hapus ${app.title} dari favorit` : `Simpan ${app.title} ke favorit`}
                        onClick={() => onToggleFavorite(app.id)}
                        style={{
                          backgroundColor: 'rgba(255,255,255,0.92)',
                          color: isFav ? 'var(--accent-solid)' : 'var(--text-primary)'
                        }}
                        className="absolute top-2 right-2 w-10 h-10 rounded-full flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
                      >
                        <Bookmark className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} aria-hidden="true" />
                      </button>
                    </div>

                    {/* Metadata Row */}
                    <div className="flex items-center gap-3 text-xs mb-2" style={{ color: 'var(--text-helper)' }}>
                      <span className="inline-flex items-center gap-1 font-medium">
                        {isMemberBadge ? (
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        {isMemberBadge ? 'Eksklusif Member' : 'Akses Publik'}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                        Gaslyskills
                      </span>
                    </div>

                    {/* Title & Summary */}
                    <h3
                      className="text-base sm:text-[17px] font-bold leading-snug line-clamp-2 mb-1.5"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {app.title}
                    </h3>
                    <p
                      className="text-xs sm:text-sm line-clamp-2 mb-4"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {app.summary}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div
                    className="pt-3 border-t flex items-center justify-between gap-2"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedSlug(app.slug)}
                      style={{ color: 'var(--text-secondary)' }}
                      className="min-h-[40px] px-3 rounded-lg text-xs font-semibold hover:bg-black/5 transition-colors"
                    >
                      Lihat Detail
                    </button>

                    <a
                      href={app.app_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        backgroundColor: 'var(--accent-solid)',
                        color: 'var(--accent-text-on-solid)'
                      }}
                      className="min-h-[40px] px-4 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-95 transition-opacity"
                    >
                      <span>Buka App</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                disabled={page === 0}
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)'
                }}
                className="min-w-[42px] min-h-[42px] px-3 rounded-full border inline-flex items-center justify-center disabled:opacity-40"
                aria-label="Halaman sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-xs font-semibold tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                Halaman {page + 1} dari {totalPages}
              </span>
              <button
                type="button"
                disabled={page + 1 >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)'
                }}
                className="min-w-[42px] min-h-[42px] px-3 rounded-full border inline-flex items-center justify-center disabled:opacity-40"
                aria-label="Halaman berikutnya"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </>
      )}

      {/* App Detail Modal / Mobile Bottom Sheet */}
      {selectedSlug && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="app-detail-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-0 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedSlug(null);
          }}
        >
          <div
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            className="w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl max-h-[90dvh] overflow-y-auto p-5 sm:p-6 border space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span
                  style={{ backgroundColor: 'var(--accent-warm-soft)', color: 'var(--warning-soft-text)' }}
                  className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold mb-1.5"
                >
                  {detailQuery.data?.category || 'WebApp'}
                </span>
                <h3 id="app-detail-title" className="text-lg font-extrabold" style={{ color: 'var(--text-primary)' }}>
                  {detailQuery.isLoading ? 'Memuat detail...' : detailQuery.data?.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Tutup detail WebApp"
                onClick={() => setSelectedSlug(null)}
                className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center hover:bg-black/5"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {detailQuery.isLoading ? (
              <div className="space-y-2.5 animate-pulse">
                <div className="h-4 rounded w-full" style={{ backgroundColor: 'var(--bg-interactive)' }} />
                <div className="h-4 rounded w-5/6" style={{ backgroundColor: 'var(--bg-interactive)' }} />
                <div className="h-24 rounded w-full" style={{ backgroundColor: 'var(--bg-interactive)' }} />
              </div>
            ) : detailQuery.data ? (
              <>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {detailQuery.data.summary}
                </p>
                <div
                  style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}
                  className="p-4 rounded-xl border text-xs sm:text-sm whitespace-pre-line leading-relaxed"
                >
                  {detailQuery.data.description_md}
                </div>
                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(null)}
                    style={{ backgroundColor: 'var(--bg-interactive)', color: 'var(--text-primary)' }}
                    className="min-h-[42px] px-4 rounded-full text-xs font-semibold"
                  >
                    Tutup
                  </button>
                  <a
                    href={detailQuery.data.app_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-text-on-solid)' }}
                    className="min-h-[42px] px-5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <span>Buka App Sekarang</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
};
