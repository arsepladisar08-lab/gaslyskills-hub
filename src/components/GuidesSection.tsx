import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Check,
  Clock,
  Copy,
  Lightbulb,
  Lock,
  LogIn,
  Search
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { GuideListItem } from '../types/hub';
import { fetchGuideDetail, fetchGuidesList } from '../lib/supabaseClient';

interface GuidesSectionProps {
  hasActiveMembership: boolean;
  favoriteGuideIds: string[];
  onToggleFavorite: (guideId: string) => void;
  onOpenLogin: () => void;
}

export const GuidesSection: React.FC<GuidesSectionProps> = ({
  hasActiveMembership,
  favoriteGuideIds,
  onToggleFavorite,
  onOpenLogin
}) => {
  const [guideType, setGuideType] = useState<'all' | 'guide' | 'tip'>('all');
  const [search, setSearch] = useState('');
  const [debounced, setDebounced] = useState('');
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), 250);
    return () => clearTimeout(t);
  }, [search]);

  const listQuery = useQuery({
    queryKey: ['guides_list', guideType, debounced],
    queryFn: () => fetchGuidesList({ guideType, search: debounced }),
    staleTime: 120_000
  });

  const detailQuery = useQuery({
    queryKey: ['guide_detail', activeSlug, hasActiveMembership],
    queryFn: () =>
      activeSlug ? fetchGuideDetail(activeSlug, hasActiveMembership) : Promise.resolve(null),
    enabled: Boolean(activeSlug),
    staleTime: 120_000
  });

  const headings = useMemo(() => {
    const md = detailQuery.data?.content_md || '';
    return md
      .split('\n')
      .filter((line) => line.startsWith('## '))
      .map((line) => line.replace(/^##\s+/, '').trim());
  }, [detailQuery.data]);

  function handleCopyCode(code: string, idx: number) {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  }

  function renderMarkdownBlocks(md: string) {
    const parts = md.split(/```([\s\S]*?)```/g);
    return parts.map((part, idx) => {
      if (idx % 2 === 1) {
        const lines = part.split('\n');
        const lang = lines[0]?.trim() || 'text';
        const code = lines.slice(1).join('\n').trim();
        return (
          <div
            key={idx}
            style={{ backgroundColor: '#1C1917', color: '#F5F5F4' }}
            className="rounded-xl overflow-hidden my-4 border border-stone-800"
          >
            <div className="px-4 py-2 bg-stone-900 flex items-center justify-between text-xs">
              <span className="font-mono-code text-stone-400 uppercase">{lang}</span>
              <button
                type="button"
                onClick={() => handleCopyCode(code, idx)}
                className="min-h-[32px] px-2.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-100 inline-flex items-center gap-1.5 font-medium"
              >
                {copiedIdx === idx ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 overflow-x-auto text-xs sm:text-sm font-mono-code leading-relaxed">
              <code>{code}</code>
            </pre>
          </div>
        );
      }

      return (
        <div key={idx} className="space-y-3">
          {part
            .split('\n')
            .filter((l) => l.trim().length > 0)
            .map((line, lineIdx) => {
              if (line.startsWith('## ')) {
                return (
                  <h3
                    key={lineIdx}
                    className="font-display text-xl font-bold pt-4"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {line.replace(/^##\s+/, '')}
                  </h3>
                );
              }
              return (
                <p key={lineIdx} className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {line}
                </p>
              );
            })}
        </div>
      );
    });
  }

  if (activeSlug) {
    const detail = detailQuery.data;
    const isLocked = detail?.access_level === 'member' && !detail?.content_md;

    return (
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <button
          type="button"
          onClick={() => setActiveSlug(null)}
          style={{ color: 'var(--text-secondary)' }}
          className="min-h-[40px] px-3 rounded-full inline-flex items-center gap-2 text-sm font-semibold hover:bg-black/5 mb-6"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Kembali ke Daftar Panduan
        </button>

        {detailQuery.isLoading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-8 w-2/3 rounded" style={{ backgroundColor: 'var(--bg-interactive)' }} />
            <div className="h-4 w-1/3 rounded" style={{ backgroundColor: 'var(--bg-interactive)' }} />
            <div className="h-48 w-full rounded-2xl" style={{ backgroundColor: 'var(--bg-interactive)' }} />
          </div>
        ) : detail ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <article
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              className="lg:col-span-8 rounded-2xl border p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs mb-3">
                <span
                  style={{ backgroundColor: 'var(--accent-warm-soft)', color: 'var(--warning-soft-text)' }}
                  className="px-2.5 py-0.5 rounded-full font-bold"
                >
                  {detail.category}
                </span>
                <span className="inline-flex items-center gap-1" style={{ color: 'var(--text-helper)' }}>
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {detail.reading_time_min} menit baca
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight mb-4" style={{ color: 'var(--text-primary)' }}>
                {detail.title}
              </h1>
              <p className="text-sm sm:text-base pb-5 mb-5 border-b" style={{ color: 'var(--text-secondary)', borderColor: 'var(--border-subtle)' }}>
                {detail.excerpt}
              </p>

              {isLocked ? (
                <div
                  style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}
                  className="rounded-2xl border p-6 text-center space-y-3"
                >
                  <div
                    style={{ backgroundColor: 'var(--accent-warm-soft)', color: 'var(--accent-solid)' }}
                    className="w-12 h-12 rounded-full mx-auto flex items-center justify-center"
                  >
                    <Lock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-base font-bold">Konten Eksklusif Member Gaslyskills</h2>
                  <p className="text-xs sm:text-sm max-w-md mx-auto" style={{ color: 'var(--text-secondary)' }}>
                    Masuk dengan akun Google Member aktif untuk membaca panduan lengkap, kode skrip, dan template prompt di halaman ini.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenLogin}
                    style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-text-on-solid)' }}
                    className="min-h-[42px] px-5 rounded-full text-xs font-semibold inline-flex items-center gap-2"
                  >
                    <LogIn className="w-4 h-4" aria-hidden="true" />
                    Masuk dengan Google
                  </button>
                </div>
              ) : (
                <div>{renderMarkdownBlocks(detail.content_md || '')}</div>
              )}
            </article>

            {/* Sticky TOC Desktop */}
            <aside
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              className="lg:col-span-4 rounded-2xl border p-5 lg:sticky lg:top-24"
            >
              <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-helper)' }}>
                Daftar Isi
              </p>
              {headings.length === 0 ? (
                <p className="text-xs" style={{ color: 'var(--text-helper)' }}>
                  Ringkasan artikel
                </p>
              ) : (
                <ul className="space-y-2 text-xs sm:text-sm">
                  {headings.map((h, i) => (
                    <li key={i} style={{ color: 'var(--text-secondary)' }} className="font-medium">
                      • {h}
                    </li>
                  ))}
                </ul>
              )}
            </aside>
          </div>
        ) : null}
      </section>
    );
  }

  const guides = listQuery.data || [];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="font-display italic text-sm sm:text-base mb-1" style={{ color: 'var(--accent-solid)' }}>
            Dokumentasi &amp; praktik terbaik
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Panduan Lengkap &amp; Tips Trik
          </h2>
        </div>

        <div className="relative w-full md:w-72">
          <label htmlFor="guide-search" className="sr-only">
            Cari panduan atau tips
          </label>
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-helper)' }} aria-hidden="true" />
          <input
            id="guide-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari panduan atau tips..."
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
            className="w-full min-h-[42px] pl-10 pr-4 rounded-full border text-base sm:text-sm"
          />
        </div>
      </div>

      {/* Type Tabs */}
      <div className="flex items-center gap-2 mb-7 overflow-x-auto pb-1">
        {[
          { id: 'all', label: 'Semua' },
          { id: 'guide', label: 'Panduan Lengkap' },
          { id: 'tip', label: 'Tips & Trik' }
        ].map((tab) => {
          const active = guideType === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setGuideType(tab.id as 'all' | 'guide' | 'tip')}
              style={
                active
                  ? { backgroundColor: 'var(--accent-solid)', color: 'var(--accent-text-on-solid)' }
                  : { backgroundColor: 'var(--bg-interactive)', color: 'var(--text-secondary)' }
              }
              className="min-h-[40px] px-4 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap"
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {listQuery.isLoading ? (
        <div className="space-y-3 animate-pulse">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-28 rounded-2xl" style={{ backgroundColor: 'var(--bg-surface)' }} />
          ))}
        </div>
      ) : guides.length === 0 ? (
        <div
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          className="rounded-2xl border p-12 text-center space-y-2"
        >
          <p className="font-bold text-sm">Panduan tidak ditemukan</p>
          <p className="text-xs" style={{ color: 'var(--text-helper)' }}>
            Coba kata kunci lain atau tampilkan semua jenis konten.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {guides.map((g: GuideListItem) => {
            const isFav = favoriteGuideIds.includes(g.id);
            const isMemberOnly = g.access_level === 'member';
            return (
              <article
                key={g.id}
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                className="rounded-2xl border p-5 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2">
                      <span
                        style={{
                          backgroundColor: g.guide_type === 'tip' ? 'var(--accent-sage-soft)' : 'var(--accent-warm-soft)',
                          color: g.guide_type === 'tip' ? 'var(--accent-sage-text)' : 'var(--warning-soft-text)'
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                      >
                        {g.guide_type === 'tip' ? (
                          <Lightbulb className="w-3 h-3" aria-hidden="true" />
                        ) : (
                          <BookOpen className="w-3 h-3" aria-hidden="true" />
                        )}
                        {g.guide_type === 'tip' ? 'Tips & Trik' : 'Panduan'}
                      </span>
                      <span
                        style={{
                          backgroundColor: isMemberOnly ? 'var(--bg-interactive)' : 'transparent',
                          color: 'var(--text-helper)'
                        }}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold"
                      >
                        {isMemberOnly && <Lock className="w-3 h-3" aria-hidden="true" />}
                        {isMemberOnly ? 'Eksklusif Member' : 'Gratis'}
                      </span>
                    </div>

                    <button
                      type="button"
                      aria-label={isFav ? `Hapus ${g.title} dari favorit` : `Simpan ${g.title} ke favorit`}
                      onClick={() => onToggleFavorite(g.id)}
                      style={{ color: isFav ? 'var(--accent-solid)' : 'var(--text-helper)' }}
                      className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center hover:bg-black/5"
                    >
                      <Bookmark className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} aria-hidden="true" />
                    </button>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold leading-snug mb-1.5" style={{ color: 'var(--text-primary)' }}>
                    {g.title}
                  </h3>
                  <p className="text-xs sm:text-sm line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                    {g.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                  <span className="text-xs inline-flex items-center gap-1" style={{ color: 'var(--text-helper)' }}>
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {g.reading_time_min} menit baca
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSlug(g.slug)}
                    style={{ color: 'var(--accent-solid)' }}
                    className="min-h-[40px] px-3 rounded-full text-xs font-bold hover:bg-black/5"
                  >
                    Baca Selengkapnya →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
