import { motion } from 'framer-motion';
import React, { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Clock,
  Copy,
  Globe,
  Lock,
  Search
} from 'lucide-react';
import { fetchGuideDetail, fetchGuidesList } from '../lib/supabaseClient';
import { GuideListItem } from '../types/hub';

interface GuidesSectionProps {
  hasActiveMembership: boolean;
  favoriteGuideIds: string[];
  onToggleFavorite: (guideId: string) => void;
  onOpenLogin: () => void;
}

interface ParsedBlock {
  type: 'heading' | 'code' | 'paragraph';
  id?: string;
  content: string;
}

function parseMarkdownBlocks(md: string): ParsedBlock[] {
  const lines = md.split('\n');
  const blocks: ParsedBlock[] = [];
  let inCode = false;
  let codeBuf: string[] = [];
  let paraBuf: string[] = [];
  let hIdx = 0;

  function flushPara() {
    if (paraBuf.length > 0) {
      blocks.push({ type: 'paragraph', content: paraBuf.join(' ').trim() });
      paraBuf = [];
    }
  }

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      flushPara();
      if (inCode) {
        blocks.push({ type: 'code', content: codeBuf.join('\n') });
        codeBuf = [];
        inCode = false;
      } else {
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      codeBuf.push(line);
      continue;
    }
    if (line.startsWith('## ')) {
      flushPara();
      hIdx += 1;
      blocks.push({
        type: 'heading',
        id: `sec-${hIdx}`,
        content: line.replace(/^##\s+/, '').trim()
      });
    } else if (line.trim() === '') {
      flushPara();
    } else {
      paraBuf.push(line.trim());
    }
  }
  flushPara();
  if (codeBuf.length > 0) {
    blocks.push({ type: 'code', content: codeBuf.join('\n') });
  }
  return blocks;
}

export const GuidesSection: React.FC<GuidesSectionProps> = ({
  hasActiveMembership,
  favoriteGuideIds,
  onToggleFavorite,
  onOpenLogin
}) => {
  const [guideType, setGuideType] = useState<'all' | 'guide' | 'tip'>('all');
  const [search, setSearch] = useState('');
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const listQuery = useQuery({
    queryKey: ['guides-list', guideType, search],
    queryFn: () => fetchGuidesList({ guideType, search })
  });

  const detailQuery = useQuery({
    queryKey: ['guide-detail', activeSlug, hasActiveMembership],
    queryFn: () =>
      activeSlug ? fetchGuideDetail(activeSlug, hasActiveMembership) : Promise.resolve(null),
    enabled: Boolean(activeSlug)
  });

  const blocks = useMemo(
    () => (detailQuery.data?.content_md ? parseMarkdownBlocks(detailQuery.data.content_md) : []),
    [detailQuery.data?.content_md]
  );

  const headings = useMemo(() => blocks.filter((b) => b.type === 'heading'), [blocks]);

  async function handleCopyCode(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  }

  // Reader View (1:1 Stitch Pembaca Artikel Panduan)
  if (activeSlug) {
    const detail = detailQuery.data;
    const isLocked = Boolean(detail && detail.access_level === 'member' && !detail.content_md);
    const isFav = detail ? favoriteGuideIds.includes(detail.id) : false;

    return (
      <section className="max-w-6xl mx-auto px-4 lg:px-6 pt-6 pb-10">
        <div className="mb-4">
          <button
            type="button"
            onClick={() => setActiveSlug(null)}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-bold text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Panduan</span>
          </button>
        </div>

        {detailQuery.isLoading ? (
          <div className="rounded-2xl border border-border-subtle bg-surface p-8 space-y-4 animate-pulse">
            <div className="h-8 w-2/3 rounded bg-bg-soft" />
            <div className="h-4 w-1/3 rounded bg-bg-soft" />
            <div className="h-48 rounded bg-bg-soft" />
          </div>
        ) : detail ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <article className="lg:col-span-8 bg-surface border border-border-subtle rounded-2xl p-6 lg:p-8 flex flex-col gap-6">
              <header className="flex flex-col gap-3 pb-5 border-b border-border-subtle">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold">
                    {detail.guide_type === 'guide' ? 'Panduan Lengkap' : 'Tips & Trik'}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                      detail.access_level === 'member'
                        ? 'bg-badge-dark text-on-badge-dark'
                        : 'bg-bg-soft text-text-secondary'
                    }`}
                  >
                    {detail.access_level === 'member' ? (
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {detail.access_level === 'member' ? 'Eksklusif Member' : 'Akses Publik'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-text-helper tabular-nums">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {detail.reading_time_min} mnt baca
                  </span>
                </div>

                <h1 className="font-eyebrow font-bold text-2xl lg:text-[32px] lg:leading-[38px] text-text-primary text-balance">
                  {detail.title}
                </h1>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-text-secondary">
                    Kategori: <strong className="text-text-primary">{detail.category}</strong>
                  </span>
                  <button
                    type="button"
                    aria-label={isFav ? 'Hapus artikel dari favorit' : 'Simpan artikel'}
                    aria-pressed={isFav}
                    onClick={() => onToggleFavorite(detail.id)}
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${
                      isFav
                        ? 'bg-accent-tangerine text-on-accent-tangerine border-accent-tangerine'
                        : 'bg-surface text-text-primary border-border-subtle hover:bg-bg-soft'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} aria-hidden="true" />
                  </button>
                </div>
              </header>

              {isLocked ? (
                <div className="rounded-2xl bg-accent-cream/60 border border-border-subtle p-6 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-badge-dark text-on-badge-dark text-xs font-bold">
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    Konten Terkunci oleh RLS Server
                  </div>
                  <h2 className="font-display font-bold text-lg text-text-primary">
                    Panduan ini khusus untuk Member Aktif Gaslyskills
                  </h2>
                  <p className="text-sm text-text-secondary">{detail.excerpt}</p>
                  <button
                    type="button"
                    onClick={onOpenLogin}
                    className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold"
                  >
                    <span>Masuk dengan Google</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {blocks.map((block, idx) => {
                    if (block.type === 'heading') {
                      return (
                        <h2
                          key={block.id || idx}
                          id={block.id}
                          className="font-display font-bold text-xl text-text-primary pt-2 scroll-mt-24"
                        >
                          {block.content}
                        </h2>
                      );
                    }
                    if (block.type === 'code') {
                      const cKey = `code-${idx}`;
                      const isCopied = copiedKey === cKey;
                      return (
                        <div
                          key={cKey}
                          className="rounded-xl border border-border-subtle bg-badge-dark text-on-badge-dark overflow-hidden"
                        >
                          <div className="flex items-center justify-between px-4 py-2 border-b border-white/10">
                            <span className="font-mono text-xs text-white/70">Snippet / Prompt</span>
                            <button
                              type="button"
                              onClick={() => void handleCopyCode(block.content, cKey)}
                              className="inline-flex items-center gap-1.5 min-h-[32px] px-3 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-accent-sage" aria-hidden="true" />
                                  Tersalin
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                  Salin
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="p-4 overflow-x-auto font-mono text-[13px] leading-5">
                            <code>{block.content}</code>
                          </pre>
                        </div>
                      );
                    }
                    return (
                      <p key={idx} className="text-[15px] leading-7 text-text-secondary">
                        {block.content}
                      </p>
                    );
                  })}
                </div>
              )}
            </article>

            {/* Sticky Daftar Isi Sidebar (Desktop) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-bg-soft rounded-2xl p-5 border border-border-subtle space-y-3">
              <h2 className="font-display font-bold text-sm text-text-primary">Daftar Isi</h2>
              {headings.length > 0 ? (
                <nav aria-label="Daftar isi artikel" className="flex flex-col gap-2">
                  {headings.map((h) => (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      className="text-sm text-text-secondary hover:text-text-primary transition-colors py-1"
                    >
                      {h.content}
                    </a>
                  ))}
                </nav>
              ) : (
                <p className="text-xs text-text-helper">
                  {isLocked ? 'Masuk sebagai Member Aktif untuk membuka isi panduan.' : 'Ringkasan cepat tanpa sub-bagian.'}
                </p>
              )}
            </aside>
          </div>
        ) : (
          <p className="text-sm text-text-secondary">Panduan tidak ditemukan.</p>
        )}
      </section>
    );
  }

  // Directory View (1:1 Stitch Direktori Panduan & Tips)
  const guides = listQuery.data || [];

  return (
    <section className="max-w-6xl mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
        <div className="flex flex-col gap-1">
          <span className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
            Dokumentasi &amp; catatan praktik
          </span>
          <div className="flex items-center gap-3">
            <h1 className="font-display font-extrabold text-3xl lg:text-[32px] lg:leading-[38px] tracking-[-0.02em] text-text-primary">
              Panduan &amp; Tips
            </h1>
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
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari panduan atau tips..."
            data-guide-target="guide-search"
            data-guide-perch="bottom"
            data-guide-mood="thinking"
            data-guide-tip="Cari panduan teknis atau tips cepat di sini."
            aria-label="Cari panduan atau tips"
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-full bg-surface border border-border-subtle text-sm font-medium text-text-primary placeholder:text-text-helper focus:outline-none focus:border-text-primary"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div
          role="tablist"
          aria-label="Filter jenis panduan"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-bg-soft overflow-x-auto max-w-full"
        >
          {[
            { id: 'all', label: 'Semua' },
            { id: 'guide', label: 'Panduan Lengkap' },
            { id: 'tip', label: 'Tips & Trik' }
          ].map((tab) => {
            const active = guideType === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setGuideType(tab.id as 'all' | 'guide' | 'tip')}
                className={`inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors duration-150 ${
                  active
                    ? 'bg-accent-tangerine text-on-accent-tangerine'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs font-semibold text-text-helper tabular-nums">
          {guides.length} Artikel tersedia
        </span>
      </div>

      {listQuery.isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-48 rounded-2xl border border-border-subtle bg-bg-soft animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {guides.map((g: GuideListItem, idx: number) => {
            const isFav = favoriteGuideIds.includes(g.id);
            return (
              <motion.article
                key={g.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: Math.min(idx * 0.045, 0.25) }}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-border-subtle bg-surface p-6 flex flex-col justify-between gap-4 hover:border-accent-tangerine/70 hover:shadow-md transition-all duration-200"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-3 py-0.5 rounded-full text-xs font-bold ${
                          g.guide_type === 'guide'
                            ? 'bg-accent-cream text-on-accent-cream'
                            : 'bg-accent-sage text-on-accent-sage'
                        }`}
                      >
                        {g.guide_type === 'guide' ? 'Panduan Lengkap' : 'Tips & Trik'}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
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

                    <button
                      type="button"
                      aria-label={isFav ? 'Hapus dari favorit' : 'Simpan panduan'}
                      aria-pressed={isFav}
                      onClick={() => onToggleFavorite(g.id)}
                      className={`w-10 h-10 shrink-0 rounded-full inline-flex items-center justify-center border transition-colors ${
                        isFav
                          ? 'bg-accent-tangerine text-on-accent-tangerine border-accent-tangerine'
                          : 'bg-surface text-text-primary border-border-subtle hover:bg-bg-soft'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} aria-hidden="true" />
                    </button>
                  </div>

                  <h2 className="font-display font-bold text-[17px] leading-[23px] text-text-primary">
                    {g.title}
                  </h2>
                  <p className="text-sm text-text-secondary line-clamp-2">{g.excerpt}</p>
                </div>

                <div className="pt-3 border-t border-border-subtle flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-text-helper tabular-nums">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {g.reading_time_min} mnt baca
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSlug(g.slug)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full bg-bg-soft hover:bg-accent-tangerine text-text-primary text-sm font-bold transition-colors"
                  >
                    <span>Baca Artikel</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
};
