import React, { useRef, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  ExternalLink,
  Eye,
  Globe,
  Lock,
  Search,
  Share2,
  Type,
  X
} from 'lucide-react';
import { fetchGuideDetail, fetchGuidesList } from '../lib/supabaseClient';
import { MEMBER_JOIN_URL } from '../lib/defaultSiteConfig';
import { GuideListItem } from '../types/hub';
import { useSwipeToClose } from '../lib/useSwipeToClose';
import { useModalA11y } from '../lib/useModalA11y';

interface GuidesSectionProps {
  isLoggedIn?: boolean;
  hasActiveMembership: boolean;
  favoriteGuideIds: string[];
  onToggleFavorite: (guideId: string) => void;
  onOpenLogin: () => void;
  initialSlug?: string | null;
  onClearInitialSlug?: () => void;
}

interface ParsedBlock {
  type: 'heading' | 'code' | 'paragraph';
  id?: string;
  lang?: string;
  content: string;
}

function parseMarkdownBlocks(md: string): ParsedBlock[] {
  const lines = md.split('\n');
  const blocks: ParsedBlock[] = [];
  let inCode = false;
  let codeLang = '';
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
        blocks.push({ type: 'code', lang: codeLang, content: codeBuf.join('\n') });
        codeBuf = [];
        codeLang = '';
        inCode = false;
      } else {
        codeLang = line.trim().replace(/^```/, '').trim();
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
    blocks.push({ type: 'code', lang: codeLang, content: codeBuf.join('\n') });
  }
  return blocks;
}

function buildUiKitSandboxDoc(snippet: string): string {
  // Ganti img placeholder lokal agar tetap tampil cantik saat live preview di modal
  const enhancedSnippet = snippet.replace(
    /<img\s+src="assets\/logo\/([^"]+)"\s+alt="([^"]*)"\s*\/?>/g,
    '<span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#FF9E2C,#C9660C);color:#fff;font-size:11px;font-weight:800;flex-shrink:0;">★</span>'
  );
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 20px 14px;
    background: #F8FAFC;
    font-family: system-ui, -apple-system, sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 180px;
    overflow-x: hidden;
  }
  body > * { width: 100%; }
</style>
</head>
<body>
${enhancedSnippet}
</body>
</html>`;
}

export const GuidesSection: React.FC<GuidesSectionProps> = ({
  isLoggedIn = false,
  hasActiveMembership,
  favoriteGuideIds,
  onToggleFavorite,
  onOpenLogin,
  initialSlug,
  onClearInitialSlug
}) => {
  // SELURUH HOOK WAJIB DI TOP LEVEL (mencegah React Error #310 / layar blank!)
  const [guideType, setGuideType] = useState<'all' | 'guide' | 'tip' | 'uikit'>('all');
  const [accessFilter, setAccessFilter] = useState<'all' | 'public' | 'member'>('all');
  const [search, setSearch] = useState('');
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [previewSlug, setPreviewSlug] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<'live' | 'code'>('live');
  const previewModalRef = useRef<HTMLDivElement | null>(null);
  const previewSwipe = useSwipeToClose({ onClose: () => setPreviewSlug(null) });
  useModalA11y(Boolean(previewSlug), previewModalRef, () => setPreviewSlug(null));
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedArticle, setCopiedArticle] = useState(false);
  const [fontSize, setFontSize] = useState<'base' | 'lg'>('base');
  const [readProgress, setReadProgress] = useState(0);

  // Buka panduan spesifik jika dipanggil dari MemberSection / CommandPalette
  useEffect(() => {
    if (initialSlug) {
      setPreviewSlug(null);
      setActiveSlug(initialSlug);
      onClearInitialSlug?.();
    }
  }, [initialSlug, onClearInitialSlug]);

  // Tutup modal preview dengan tombol Escape
  useEffect(() => {
    if (!previewSlug) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewSlug(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewSlug]);

  // Progress baca untuk Editorial Reader View
  useEffect(() => {
    if (!activeSlug) {
      setReadProgress(0);
      return;
    }
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
      setReadProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeSlug]);

  const listQuery = useQuery({
    queryKey: ['guides-list', guideType === 'uikit' ? 'all' : guideType, search],
    queryFn: () => fetchGuidesList({ guideType: guideType === 'uikit' ? 'all' : guideType, search })
  });

  const detailSlug = activeSlug || previewSlug;
  const detailQuery = useQuery({
    queryKey: ['guide-detail', detailSlug, hasActiveMembership],
    queryFn: () =>
      detailSlug ? fetchGuideDetail(detailSlug, hasActiveMembership) : Promise.resolve(null),
    enabled: Boolean(detailSlug)
  });

  const blocks = useMemo(
    () => (detailQuery.data?.content_md ? parseMarkdownBlocks(detailQuery.data.content_md) : []),
    [detailQuery.data?.content_md]
  );

  const headings = useMemo(() => blocks.filter((b) => b.type === 'heading'), [blocks]);

  const firstHtmlCodeBlock = useMemo(
    () => blocks.find((b) => b.type === 'code' && (b.lang === 'html' || b.content.includes('<style>'))),
    [blocks]
  );

  const rawGuides = listQuery.data || [];
  const guides = useMemo(() => {
    return rawGuides.filter((g) => {
      const matchAccess = accessFilter === 'all' || g.access_level === accessFilter;
      const matchUiKit = guideType !== 'uikit' || g.category === 'UI Kit';
      return matchAccess && matchUiKit;
    });
  }, [accessFilter, guideType, rawGuides]);

  async function handleCopyCode(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  }

  async function handleCopyArticleUrl() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedArticle(true);
      setTimeout(() => setCopiedArticle(false), 1800);
    } catch {
      setCopiedArticle(false);
    }
  }

  // Editorial Reader View (Mode Baca Penuh)
  if (activeSlug) {
    const detail = detailQuery.data;
    const isLocked = Boolean(detail && detail.access_level === 'member' && !detail.content_md);
    const isFav = detail ? favoriteGuideIds.includes(detail.id) : false;

    return (
      <>
        <div
          className="fixed top-16 left-0 right-0 h-[3px] z-30 bg-border-subtle/50 pointer-events-none"
          aria-hidden="true"
        >
          <div
            className="h-full bg-accent-tangerine transition-[width] duration-150 ease-out"
            style={{ width: `${readProgress}%` }}
          />
        </div>

        <section className="max-w-6xl mx-auto px-4 lg:px-6 pt-6 pb-12">
          <div className="mb-4 flex items-center justify-between gap-2">
            <motion.button
              type="button"
              whileHover={{ x: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveSlug(null)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-full bg-surface border border-border-subtle text-xs sm:text-sm font-bold text-text-secondary hover:text-text-primary shadow-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Panduan</span>
            </motion.button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFontSize((prev) => (prev === 'base' ? 'lg' : 'base'))}
                title="Ubah ukuran huruf baca"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-full bg-surface border border-border-subtle text-xs font-bold text-text-secondary hover:text-text-primary transition-colors"
              >
                <Type className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{fontSize === 'base' ? 'Huruf Normal' : 'Huruf Nyaman'}</span>
              </button>
              <button
                type="button"
                onClick={() => void handleCopyArticleUrl()}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-full bg-surface border border-border-subtle text-xs font-bold text-text-secondary hover:text-text-primary transition-colors"
              >
                {copiedArticle ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-status-success-text" />
                    <span className="text-status-success-text">Tersalin</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Bagikan</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {detailQuery.isLoading ? (
            <div className="rounded-2xl border border-border-subtle bg-surface p-8 space-y-4 saas-card">
              <div className="h-8 w-2/3 rounded-lg saas-shimmer" />
              <div className="h-4 w-1/3 rounded-lg saas-shimmer" />
              <div className="h-48 rounded-xl saas-shimmer" />
            </div>
          ) : detail ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <article className="lg:col-span-8 bg-surface border border-border-subtle rounded-2xl p-6 lg:p-8 flex flex-col gap-6 saas-card">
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

                  <h1 className="font-eyebrow font-bold text-2xl lg:text-[34px] lg:leading-[40px] text-text-primary text-balance">
                    {detail.title}
                  </h1>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-text-secondary">
                      Kategori: <strong className="text-text-primary">{detail.category}</strong>
                    </span>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.88 }}
                      aria-label={isFav ? 'Hapus artikel dari favorit' : 'Simpan artikel'}
                      aria-pressed={isFav}
                      onClick={() => onToggleFavorite(detail.id)}
                      className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-full border text-xs font-bold transition-colors ${
                        isFav
                          ? 'bg-accent-tangerine text-on-accent-tangerine border-accent-tangerine'
                          : 'bg-surface text-text-primary border-border-subtle hover:bg-bg-soft'
                      }`}
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{isFav ? 'Tersimpan' : 'Simpan'}</span>
                    </motion.button>
                  </div>
                </header>

                {isLocked ? (
                  <div className="rounded-2xl bg-accent-cream/55 border border-border-subtle p-6 lg:p-7 space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-badge-dark text-on-badge-dark text-xs font-bold">
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      Konten Terkunci oleh RLS Server
                    </div>
                    <h2 className="font-display font-extrabold text-xl text-text-primary">
                      Panduan ini khusus untuk Member Aktif Gaslyskills
                    </h2>
                    <p className="text-sm text-text-secondary leading-relaxed">{detail.excerpt}</p>
                    <ul className="space-y-2 text-xs sm:text-sm text-text-primary pt-1">
                      {[
                        'Akses penuh ke seluruh panduan teknis & UI Kit siap salin',
                        'Simpan WebApp dan artikel favorit lintas perangkat',
                        'Rekaman webinar komunitas & pendaftaran 1-klik'
                      ].map((benefit) => (
                        <li key={benefit} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-status-success-text shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {isLoggedIn ? (
                        <a
                          href={MEMBER_JOIN_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-colors"
                        >
                          <span>Aktifkan Member</span>
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <motion.button
                          type="button"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={onOpenLogin}
                          className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-colors"
                        >
                          <span>Masuk dengan Google</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </motion.button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {/* Live Preview interaktif khusus artikel UI Kit */}
                    {detail.category === 'UI Kit' && firstHtmlCodeBlock && (
                      <div className="rounded-2xl border border-border-subtle overflow-hidden bg-bg-soft/60">
                        <div className="px-4 py-2.5 border-b border-border-subtle bg-surface flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-text-primary">
                            <Eye className="w-3.5 h-3.5 text-accent-stroke" aria-hidden="true" />
                            Pratinjau Langsung Komponen UI Kit
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-text-helper">
                            100% Vanilla HTML/CSS
                          </span>
                        </div>
                        <iframe
                          title={`Live preview ${detail.title}`}
                          sandbox="allow-scripts"
                          srcDoc={buildUiKitSandboxDoc(firstHtmlCodeBlock.content)}
                          className="w-full h-56 border-0 bg-[#F8FAFC]"
                        />
                      </div>
                    )}

                    {blocks.map((block, idx) => {
                      if (block.type === 'heading') {
                        return (
                          <h2
                            key={block.id || idx}
                            id={block.id}
                            className="font-display font-bold text-xl text-text-primary pt-3 scroll-mt-24"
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
                            className="rounded-xl border border-border-subtle bg-badge-dark text-on-badge-dark overflow-hidden shadow-md"
                          >
                            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10">
                              <div className="flex items-center gap-2">
                                <span className="flex items-center gap-1.5" aria-hidden="true">
                                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                                  <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                                </span>
                                <span className="font-mono text-[11px] text-white/75 ml-1">
                                  {block.lang ? block.lang.toUpperCase() : 'Snippet / Prompt'}
                                </span>
                              </div>
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.94 }}
                                onClick={() => void handleCopyCode(block.content, cKey)}
                                className="inline-flex items-center gap-1.5 min-h-[30px] px-3 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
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
                              </motion.button>
                            </div>
                            <pre className="p-4 overflow-x-auto font-mono text-[13px] leading-6 max-h-[460px]">
                              <code>{block.content}</code>
                            </pre>
                          </div>
                        );
                      }
                      return (
                        <p
                          key={idx}
                          className={`text-text-secondary ${
                            fontSize === 'lg' ? 'text-[17px] leading-8' : 'text-[15px] leading-7'
                          }`}
                        >
                          {block.content}
                        </p>
                      );
                    })}
                  </div>
                )}
              </article>

              {/* Sticky Daftar Isi Sidebar (Desktop) */}
              <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-surface rounded-2xl p-5 border border-border-subtle saas-card space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-sm text-text-primary">Daftar Isi</h2>
                  <span className="font-mono text-[11px] font-bold text-accent-stroke tabular-nums">
                    {readProgress}%
                  </span>
                </div>
                {headings.length > 0 ? (
                  <nav aria-label="Daftar isi artikel" className="flex flex-col gap-1.5">
                    {headings.map((h) => (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          if (!h.id) return;
                          const target = document.getElementById(h.id);
                          if (target) {
                            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }
                        }}
                        className="text-sm text-text-secondary hover:text-text-primary hover:bg-bg-soft px-2.5 py-1.5 rounded-lg transition-colors"
                      >
                        {h.content}
                      </a>
                    ))}
                  </nav>
                ) : (
                  <p className="text-xs text-text-helper">
                    {isLocked
                      ? 'Masuk sebagai Member Aktif untuk membuka isi panduan.'
                      : 'Ringkasan cepat tanpa sub-bagian.'}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl bg-bg-soft hover:bg-accent-cream text-xs font-bold text-text-primary transition-colors"
                >
                  <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                  Kembali ke Atas
                </button>
              </aside>
            </div>
          ) : (
            <p className="text-sm text-text-secondary">Panduan tidak ditemukan.</p>
          )}
        </section>
      </>
    );
  }

  // Directory View + Modal Preview Panduan
  const previewDetail = previewSlug ? detailQuery.data : null;
  const previewLocked = Boolean(
    previewDetail && previewDetail.access_level === 'member' && !previewDetail.content_md
  );
  const previewIsFav = previewDetail ? favoriteGuideIds.includes(previewDetail.id) : false;

  return (
    <section className="max-w-6xl mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
        <div className="flex flex-col gap-1">
          <span className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
            Dokumentasi, catatan praktik &amp; UI Kit siap salin
          </span>
          <div className="flex items-center gap-3">
            <h1 className="font-display font-extrabold text-3xl lg:text-[32px] lg:leading-[38px] tracking-[-0.02em] text-text-primary">
              Panduan &amp; Tips
            </h1>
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
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari panduan, tips, atau UI Kit..."
            data-guide-target="guide-search"
            data-guide-perch="bottom"
            data-guide-mood="thinking"
            data-guide-tip="Cari panduan teknis atau tips cepat di sini."
            aria-label="Cari panduan atau tips"
            className="w-full min-h-[44px] pl-10 pr-11 py-2 rounded-xl bg-surface border border-border-subtle text-sm font-medium text-text-primary placeholder:text-text-helper shadow-sm focus:outline-none focus:border-accent-tangerine focus-visible:ring-2 focus-visible:ring-accent-tangerine/40 transition-colors"
          />
          {search && (
            <button
              type="button"
              aria-label="Hapus pencarian panduan"
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-bg-soft text-text-secondary hover:text-text-primary inline-flex items-center justify-center"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div
          role="tablist"
          aria-label="Filter jenis panduan"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-bg-soft border border-border-subtle/70 overflow-x-auto max-w-full"
        >
          {[
            { id: 'all', label: 'Semua' },
            { id: 'guide', label: 'Panduan Lengkap' },
            { id: 'tip', label: 'Tips & Trik' },
            { id: 'uikit', label: 'UI Kit' }
          ].map((tab) => {
            const active = guideType === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setGuideType(tab.id as 'all' | 'guide' | 'tip' | 'uikit')}
                className={`relative inline-flex items-center justify-center min-h-[44px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ${
                  active ? 'text-on-accent-tangerine' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="guides-type-pill"
                    transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-accent-tangerine shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2.5">
          <div className="inline-flex items-center gap-0.5 p-1 rounded-full bg-bg-soft border border-border-subtle/70 text-xs font-bold">
            {(
              [
                { id: 'all', label: 'Semua' },
                { id: 'public', label: 'Publik' },
                { id: 'member', label: 'Member' }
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
            {guides.length} Artikel
          </span>
        </div>
      </div>

      {listQuery.isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-48 rounded-2xl border border-border-subtle bg-surface p-6 space-y-3 saas-card"
            >
              <div className="h-5 w-32 rounded-full saas-shimmer" />
              <div className="h-6 w-4/5 rounded-lg saas-shimmer" />
              <div className="h-4 w-full rounded-lg saas-shimmer" />
            </div>
          ))}
        </div>
      ) : guides.length === 0 ? (
        <div className="rounded-2xl border border-border-subtle bg-surface p-10 text-center space-y-3 saas-card">
          <p className="font-display font-bold text-base text-text-primary">
            Tidak ada artikel yang cocok dengan filter ini.
          </p>
          <button
            type="button"
            onClick={() => {
              setGuideType('all');
              setAccessFilter('all');
              setSearch('');
            }}
            className="min-h-[40px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine text-sm font-bold"
          >
            Reset Filter
          </button>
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
                whileHover={{ y: -2 }}
                className="group rounded-2xl border border-border-subtle bg-surface p-6 flex flex-col justify-between gap-4 hover:border-accent-tangerine/70 saas-card"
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
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          g.category === 'UI Kit'
                            ? 'bg-accent-rose text-on-accent-rose'
                            : g.category.toLowerCase().includes('backend') || g.category.toLowerCase().includes('supabase')
                              ? 'bg-accent-sky text-on-accent-sky'
                              : g.category.toLowerCase().includes('deploy')
                                ? 'bg-accent-lavender text-on-accent-lavender'
                                : 'bg-accent-mint text-on-accent-mint'
                        }`}
                      >
                        {g.category}
                      </span>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.85 }}
                      aria-label={isFav ? 'Hapus dari favorit' : 'Simpan panduan'}
                      aria-pressed={isFav}
                      onClick={() => onToggleFavorite(g.id)}
                      className={`min-w-[44px] min-h-[44px] shrink-0 rounded-full inline-flex items-center justify-center border transition-colors ${
                        isFav
                          ? 'bg-accent-tangerine text-on-accent-tangerine border-accent-tangerine'
                          : 'bg-surface text-text-primary border-border-subtle hover:bg-bg-soft'
                      }`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                    </motion.button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (g.access_level === 'member' && !hasActiveMembership) {
                        onOpenLogin();
                        return;
                      }
                      setPreviewMode('live');
                      setPreviewSlug(g.slug);
                    }}
                    className="text-left font-display font-bold text-[17px] leading-[23px] text-text-primary group-hover:text-accent-stroke transition-colors"
                  >
                    {g.title}
                  </button>
                  <p className="text-sm text-text-secondary line-clamp-2">{g.excerpt}</p>
                </div>

                <div className="pt-3 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-text-helper tabular-nums">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {g.reading_time_min} mnt baca
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewMode('live');
                        setPreviewSlug(g.slug);
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-full border border-border-subtle bg-surface hover:bg-bg-soft text-text-primary text-xs sm:text-sm font-bold transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pratinjau</span>
                    </button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        setPreviewSlug(null);
                        setActiveSlug(g.slug);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-bg-soft group-hover:bg-accent-tangerine group-hover:text-on-accent-tangerine text-text-primary text-xs sm:text-sm font-bold transition-colors"
                    >
                      <span>Baca Penuh</span>
                      <ArrowRight
                        className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Modal Preview Cepat untuk Seluruh Panduan & Live Sandbox UI Kit */}
      <AnimatePresence>
        {previewSlug && (
          <motion.div
            ref={previewModalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="guide-preview-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.14 } }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 p-0 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setPreviewSlug(null);
            }}
          >
            <motion.div
              initial={{ y: 28, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              {...previewSwipe.swipeHandlers}
              style={previewSwipe.swipeStyle}
              className="w-full sm:max-w-3xl max-h-[90vh] rounded-t-3xl sm:rounded-2xl bg-surface border border-border-subtle saas-modal overflow-hidden flex flex-col"
            >
              <div className="sm:hidden pt-2.5 pb-1 flex justify-center bg-surface">
                <div className="w-10 h-1 rounded-full bg-border-subtle" />
              </div>
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-border-subtle flex items-start justify-between gap-3 bg-surface">
                <div className="space-y-1.5 min-w-0">
                  {previewDetail && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-accent-cream text-on-accent-cream text-[11px] font-bold">
                        {previewDetail.guide_type === 'guide' ? 'Panduan Lengkap' : 'Tips & Trik'}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          previewDetail.access_level === 'member'
                            ? 'bg-badge-dark text-on-badge-dark'
                            : 'bg-bg-soft text-text-secondary'
                        }`}
                      >
                        {previewDetail.access_level === 'member' ? (
                          <Lock className="w-3 h-3" aria-hidden="true" />
                        ) : (
                          <Globe className="w-3 h-3" aria-hidden="true" />
                        )}
                        {previewDetail.access_level === 'member' ? 'Member' : 'Publik'}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full border border-border-subtle text-[11px] font-semibold text-text-helper">
                        {previewDetail.category}
                      </span>
                    </div>
                  )}
                  <h2
                    id="guide-preview-title"
                    className="font-display font-extrabold text-lg sm:text-xl text-text-primary leading-snug"
                  >
                    {previewDetail?.title || 'Memuat pratinjau panduan...'}
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Tutup modal pratinjau panduan"
                  onClick={() => setPreviewSlug(null)}
                  className="min-w-[44px] min-h-[44px] shrink-0 rounded-full border border-border-subtle inline-flex items-center justify-center hover:bg-bg-soft"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Modal Scrollable Body */}
              <div className="p-6 overflow-y-auto space-y-5 flex-1">
                {detailQuery.isLoading ? (
                  <div className="space-y-3">
                    <div className="h-5 w-3/4 rounded-lg saas-shimmer" />
                    <div className="h-40 rounded-xl saas-shimmer" />
                  </div>
                ) : !previewDetail ? (
                  <p className="text-sm text-text-secondary">Konten panduan tidak ditemukan.</p>
                ) : previewLocked ? (
                  <div className="space-y-4">
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {previewDetail.excerpt}
                    </p>

                    {previewDetail.category === 'UI Kit' ? (
                      <div className="rounded-2xl border border-border-subtle overflow-hidden">
                        <div className="px-4 py-2.5 bg-bg-soft border-b border-border-subtle flex flex-wrap items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-1 p-0.5 rounded-full bg-surface border border-border-subtle text-xs font-bold">
                            <button
                              type="button"
                              onClick={() => setPreviewMode('live')}
                              className={`inline-flex items-center gap-1 min-h-[36px] px-3 py-1 rounded-full transition-colors ${
                                previewMode === 'live'
                                  ? 'bg-accent-tangerine text-on-accent-tangerine'
                                  : 'text-text-secondary hover:text-text-primary'
                              }`}
                            >
                              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                              Live Preview
                            </button>
                            <button
                              type="button"
                              onClick={() => setPreviewMode('code')}
                              className={`inline-flex items-center gap-1 min-h-[36px] px-3 py-1 rounded-full transition-colors ${
                                previewMode === 'code'
                                  ? 'bg-badge-dark text-on-badge-dark'
                                  : 'text-text-secondary hover:text-text-primary'
                              }`}
                            >
                              <Lock className="w-3 h-3" aria-hidden="true" />
                              Kode HTML/CSS
                            </button>
                          </div>

                          {isLoggedIn ? (
                            <a
                              href={MEMBER_JOIN_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-full bg-badge-dark text-on-badge-dark text-xs font-bold hover:opacity-90"
                            >
                              <Lock className="w-3.5 h-3.5 text-accent-tangerine" aria-hidden="true" />
                              <span>Aktifkan Member</span>
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setPreviewSlug(null);
                                onOpenLogin();
                              }}
                              className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 rounded-full bg-badge-dark text-on-badge-dark text-xs font-bold hover:opacity-90"
                            >
                              <Lock className="w-3.5 h-3.5 text-accent-tangerine" aria-hidden="true" />
                              <span>Masuk dengan Google</span>
                            </button>
                          )}
                        </div>

                        {previewMode === 'live' ? (
                          <div className="p-6 bg-bg-soft/60 space-y-4">
                            <div className="rounded-2xl bg-surface border border-border-subtle p-5 shadow-sm space-y-4">
                              <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-mint text-on-accent-mint font-mono text-[11px] font-bold">
                                  <Eye className="w-3 h-3" aria-hidden="true" />
                                  Pratinjau Visual UI Kit
                                </span>
                                <span className="font-mono text-[11px] text-text-helper">
                                  Kode sumber eksklusif Member
                                </span>
                              </div>
                              <div className="rounded-xl bg-[#0F172A] border border-slate-700/80 p-5 text-white space-y-3">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1.5">
                                    <span className="w-2.5 h-2.5 rounded-full bg-[#EA4335]" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-[#FBBC05]" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-[#34A853]" />
                                  </div>
                                  <span className="font-mono text-[10px] text-sky-300">
                                    {previewDetail.slug}.html
                                  </span>
                                </div>
                                <p className="font-display font-extrabold text-base sm:text-lg">
                                  {previewDetail.title}
                                </p>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                  Komponen responsif siap salin lengkap dengan token warna light/dark,
                                  animasi halus, dan struktur aksesibel WCAG AA.
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-accent-cream/55 border border-border-subtle p-4">
                              <p className="text-xs font-semibold text-text-primary">
                                Ingin menyalin kode HTML/CSS lengkap &amp; membuka sandbox interaktif?
                              </p>
                              <div className="flex flex-wrap items-center gap-2">
                                {isLoggedIn ? (
                                  <a
                                    href={MEMBER_JOIN_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs font-bold shadow-sm"
                                  >
                                    <span>Aktifkan Member</span>
                                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                  </a>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setPreviewSlug(null);
                                      onOpenLogin();
                                    }}
                                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs font-bold shadow-sm"
                                  >
                                    <span>Masuk dengan Google</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="p-6 bg-accent-cream/45 space-y-4">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-badge-dark text-on-badge-dark text-xs font-bold">
                              <Lock className="w-3.5 h-3.5 text-accent-tangerine" aria-hidden="true" />
                              Kode HTML/CSS Terkunci Khusus Member Aktif
                            </div>
                            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                              Kode sumber komponen ini dilindungi di sisi server dan hanya dibuka
                              untuk akun Member Aktif Gaslyskills.
                            </p>
                            <div className="flex flex-wrap items-center gap-2.5">
                              {isLoggedIn ? (
                                <a
                                  href={MEMBER_JOIN_URL}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs sm:text-sm font-bold shadow-sm"
                                >
                                  <span>Aktifkan Member</span>
                                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPreviewSlug(null);
                                    onOpenLogin();
                                  }}
                                  className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs sm:text-sm font-bold shadow-sm"
                                >
                                  <span>Masuk dengan Google</span>
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="rounded-2xl bg-accent-cream/55 border border-border-subtle p-6 space-y-4">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-badge-dark text-on-badge-dark text-xs font-bold">
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          Pratinjau Terbatas: Khusus Member Aktif
                        </div>
                        <p className="text-xs text-text-secondary">
                          Daftar sebagai Member Aktif atau masuk dengan akun Google terdaftar untuk
                          membuka panduan teknis ini secara penuh.
                        </p>
                        <div className="flex flex-wrap items-center gap-2.5">
                          {isLoggedIn ? (
                            <a
                              href={MEMBER_JOIN_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm"
                            >
                              <span>Aktifkan Member</span>
                              <ExternalLink className="w-4 h-4" aria-hidden="true" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setPreviewSlug(null);
                                onOpenLogin();
                              }}
                              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm"
                            >
                              <span>Masuk dengan Google</span>
                              <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {previewDetail.excerpt}
                    </p>

                    {/* Live Preview / Code Switcher untuk UI Kit */}
                    {previewDetail.category === 'UI Kit' && firstHtmlCodeBlock && (
                      <div className="rounded-2xl border border-border-subtle overflow-hidden">
                        <div className="px-4 py-2.5 bg-bg-soft border-b border-border-subtle flex flex-wrap items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-1 p-0.5 rounded-full bg-surface border border-border-subtle text-xs font-bold">
                            <button
                              type="button"
                              onClick={() => setPreviewMode('live')}
                              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full transition-colors ${
                                previewMode === 'live'
                                  ? 'bg-accent-tangerine text-on-accent-tangerine'
                                  : 'text-text-secondary hover:text-text-primary'
                              }`}
                            >
                              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                              Live Preview
                            </button>
                            <button
                              type="button"
                              onClick={() => setPreviewMode('code')}
                              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full transition-colors ${
                                previewMode === 'code'
                                  ? 'bg-accent-tangerine text-on-accent-tangerine'
                                  : 'text-text-secondary hover:text-text-primary'
                              }`}
                            >
                              <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                              Kode HTML/CSS
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              void handleCopyCode(firstHtmlCodeBlock.content, 'modal-uikit-code')
                            }
                            className="inline-flex items-center gap-1.5 min-h-[34px] px-3.5 rounded-full bg-badge-dark text-on-badge-dark text-xs font-bold hover:opacity-90"
                          >
                            {copiedKey === 'modal-uikit-code' ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-accent-sage" aria-hidden="true" />
                                Kode Tersalin
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                Salin Kode Lengkap
                              </>
                            )}
                          </button>
                        </div>

                        {previewMode === 'live' ? (
                          <iframe
                            title={`Pratinjau langsung ${previewDetail.title}`}
                            sandbox="allow-scripts"
                            srcDoc={buildUiKitSandboxDoc(firstHtmlCodeBlock.content)}
                            className="w-full h-56 border-0 bg-[#F8FAFC]"
                          />
                        ) : (
                          <pre className="p-4 bg-badge-dark text-on-badge-dark overflow-x-auto font-mono text-xs leading-6 max-h-72">
                            <code>{firstHtmlCodeBlock.content}</code>
                          </pre>
                        )}
                      </div>
                    )}

                    {/* Ringkasan Isi Panduan */}
                    <div className="space-y-3">
                      {blocks
                        .filter((b) => !(previewDetail.category === 'UI Kit' && b === firstHtmlCodeBlock))
                        .slice(0, 6)
                        .map((block, idx) => {
                          if (block.type === 'heading') {
                            return (
                              <h3
                                key={idx}
                                className="font-display font-bold text-base text-text-primary pt-1"
                              >
                                {block.content}
                              </h3>
                            );
                          }
                          if (block.type === 'code') {
                            const cKey = `preview-code-${idx}`;
                            return (
                              <div
                                key={cKey}
                                className="rounded-xl bg-badge-dark text-on-badge-dark overflow-hidden"
                              >
                                <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10">
                                  <span className="font-mono text-[11px] text-white/75">
                                    {block.lang ? block.lang.toUpperCase() : 'Snippet'}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => void handleCopyCode(block.content, cKey)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white"
                                  >
                                    {copiedKey === cKey ? (
                                      <>
                                        <Check className="w-3 h-3 text-accent-sage" />
                                        Tersalin
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-3 h-3" />
                                        Salin
                                      </>
                                    )}
                                  </button>
                                </div>
                                <pre className="p-3.5 overflow-x-auto font-mono text-xs leading-5 max-h-52">
                                  <code>{block.content}</code>
                                </pre>
                              </div>
                            );
                          }
                          return (
                            <p key={idx} className="text-sm text-text-secondary leading-relaxed">
                              {block.content}
                            </p>
                          );
                        })}
                    </div>
                  </>
                )}
              </div>

              {/* Modal Footer Actions */}
              {previewDetail && (
                <div className="px-6 py-4 border-t border-border-subtle bg-bg-soft/40 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(previewDetail.id)}
                    className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full border text-xs font-bold transition-colors ${
                      previewIsFav
                        ? 'bg-accent-tangerine text-on-accent-tangerine border-accent-tangerine'
                        : 'bg-surface text-text-primary border-border-subtle hover:bg-bg-soft'
                    }`}
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${previewIsFav ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{previewIsFav ? 'Tersimpan di Favorit' : 'Simpan Favorit'}</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewSlug(null)}
                      className="min-h-[40px] px-4 rounded-full border border-border-subtle bg-surface text-xs font-bold hover:bg-bg-soft"
                    >
                      Tutup
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const slugToOpen = previewDetail.slug;
                        setPreviewSlug(null);
                        setActiveSlug(slugToOpen);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs sm:text-sm font-bold shadow-sm"
                    >
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                      <span>Buka Mode Baca Penuh</span>
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
