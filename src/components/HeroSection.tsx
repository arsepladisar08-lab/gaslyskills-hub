import React, { useState } from 'react';
import { HeroSiteConfig } from '../types/hub';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Code2,
  Copy,
  FileSpreadsheet,
  Layers,
  Play,
  Search,
  Store,
  TrendingUp
} from 'lucide-react';
import {
  LetterWaveText,
  MarkerHighlightText,
  MaskedSlideUpText,
  ScrollRevealBlock,
  TypewriterText
} from './MotionEffects';

interface HeroSectionProps {
  appsCount: number;
  guidesCount: number;
  upcomingWebinarsCount: number;
  onExploreGallery: () => void;
  onOpenGuides: () => void;
  onOpenWebinars: () => void;
  onOpenSearch?: () => void;
  onOpenJasa?: () => void;
  config?: HeroSiteConfig;
}

const SEARCH_PROMPTS = [
  'Cari WebApp kasir UMKM, stok gudang, atau CRM...',
  'Temukan UI Kit scroll-driven siap copy-paste...',
  'Cek jadwal webinar live & arsip rekaman...'
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  appsCount,
  guidesCount,
  upcomingWebinarsCount,
  onExploreGallery,
  onOpenGuides,
  onOpenWebinars,
  onOpenSearch,
  onOpenJasa,
  config
}) => {
  const [query, setQuery] = useState('');
  const [inputFocused, setInputFocused] = useState(false);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) {
      if (onOpenSearch) {
        onOpenSearch();
      } else {
        onExploreGallery();
      }
      return;
    }
    if (
      q.includes('ui') ||
      q.includes('kit') ||
      q.includes('panduan') ||
      q.includes('tips') ||
      q.includes('kode')
    ) {
      onOpenGuides();
      return;
    }
    if (
      q.includes('webinar') ||
      q.includes('rekaman') ||
      q.includes('jadwal') ||
      q.includes('sesi')
    ) {
      onOpenWebinars();
      return;
    }
    if (onOpenSearch) {
      onOpenSearch();
    } else {
      onExploreGallery();
    }
  };

  return (
    <section
      data-enter="hero"
      data-mascot-anchor="hero"
      data-mascot-side="right"
      data-guide-mood="perched"
      className="relative max-w-6xl mx-auto px-4 lg:px-6 pt-14 pb-16 lg:pt-24 lg:pb-24 overflow-x-clip"
    >
      {/* Floating Tactile 3D Squircle Icons — Mobile, Tablet & Desktop */}
      <div className="pointer-events-none" aria-hidden="true">
        <motion.div
          animate={{ y: [0, -7, 0], rotate: [-8, -5, -8] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-3 sm:left-6 xl:left-10 top-4 sm:top-10 lg:top-16 w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl bg-surface border border-border-subtle shadow-[0_14px_28px_-10px_rgba(15,23,42,0.18)] flex items-center justify-center"
        >
          <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-lg lg:rounded-xl bg-accent-tangerine/20 text-accent-stroke flex items-center justify-center">
            <Store className="w-4 h-4 lg:w-5 lg:h-5" />
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 7, 0], rotate: [8, 5, 8] }}
          transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          className="absolute right-3 sm:right-6 xl:right-12 top-5 sm:top-12 lg:top-18 w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl bg-surface border border-border-subtle shadow-[0_14px_28px_-10px_rgba(15,23,42,0.18)] flex items-center justify-center"
        >
          <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-lg lg:rounded-xl bg-accent-mint/25 text-status-success-text flex items-center justify-center">
            <FileSpreadsheet className="w-4 h-4 lg:w-5 lg:h-5" />
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 7, 0], rotate: [-10, -8, -10] }}
          transition={{ duration: 6.1, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="hidden sm:flex absolute left-4 md:left-10 xl:left-24 top-48 lg:top-56 w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-surface border border-border-subtle shadow-[0_18px_36px_-12px_rgba(15,23,42,0.18)] flex-col items-center justify-center"
        >
          <span className="font-display font-extrabold text-base lg:text-xl leading-none text-text-primary tabular-nums">
            28
          </span>
          <span className="text-[8px] lg:text-[9px] font-bold uppercase tracking-wider text-text-helper mt-0.5">
            Live
          </span>
        </motion.div>

        <motion.div
          animate={{ y: [0, -7, 0], rotate: [10, 12, 10] }}
          transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="hidden sm:flex absolute right-4 md:right-10 xl:right-24 top-52 lg:top-60 w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-surface border border-border-subtle shadow-[0_18px_36px_-12px_rgba(15,23,42,0.18)] items-center justify-center"
        >
          <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-xl bg-accent-lavender/30 text-text-primary flex items-center justify-center">
            <Layers className="w-4 h-4 lg:w-5 lg:h-5" />
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -6, 0], rotate: [6, 9, 6] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          className="hidden lg:flex absolute left-4 xl:left-12 top-[355px] p-3 rounded-2xl bg-surface border border-border-subtle shadow-[0_16px_32px_-12px_rgba(15,23,42,0.16)] items-center justify-center"
        >
          <Code2 className="w-5 h-5 text-accent-sky" />
        </motion.div>

        <motion.div
          animate={{ y: [0, 6, 0], rotate: [-6, -9, -6] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="hidden lg:flex absolute right-5 xl:right-12 top-[360px] p-3 rounded-2xl bg-surface border border-border-subtle shadow-[0_16px_32px_-12px_rgba(15,23,42,0.16)] items-center justify-center"
        >
          <Layers className="w-5 h-5 text-accent-rose" />
        </motion.div>
      </div>

      {/* Centered Hero Core (Qatalog × Assemble) */}
      <ScrollRevealBlock className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center pt-4 sm:pt-0">
        <h1 className="font-display font-extrabold text-[34px] leading-[1.08] sm:text-[52px] lg:text-[64px] tracking-[-0.035em] text-text-primary">
          <MaskedSlideUpText immediate innerClassName="pt-0 pb-2 mt-0 mb-0">
            Bangun WebApp nyata,
          </MaskedSlideUpText>
          <span className="block mt-1.5">
            <MarkerHighlightText>lebih cepat.</MarkerHighlightText>
          </span>
        </h1>

        {/* Interactive Floating Search Bar dengan Typewriter + Blinking Cursor */}
        <form
          onSubmit={handleQuickSearch}
          className="w-full max-w-2xl mt-7 sm:mt-10 p-1.5 sm:p-2 pl-3.5 sm:pl-5 rounded-2xl bg-surface border border-border-subtle shadow-[0_20px_48px_-16px_rgba(15,23,42,0.16)] dark:shadow-[0_20px_48px_-16px_rgba(0,0,0,0.45)] flex items-center gap-2 focus-within:border-accent-tangerine focus-within:ring-2 focus-within:ring-accent-tangerine/40 transition-colors"
        >
          <Search className="w-4 h-4 text-text-helper shrink-0" aria-hidden="true" />
          <div className="relative flex-1 min-w-0">
            <input
              type="text"
              value={query}
              onFocus={() => setInputFocused(true)}
              onBlur={() => setInputFocused(false)}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Cari WebApp, panduan UI Kit, atau webinar Gaslyskills Hub"
              className="w-full min-h-[44px] bg-transparent text-xs sm:text-[15px] font-medium text-text-primary focus:outline-none py-2 relative z-10"
            />
            {!query && !inputFocused && (
              <div className="pointer-events-none absolute inset-0 flex items-center text-left text-xs sm:text-[15px] font-medium text-text-helper truncate">
                <TypewriterText phrases={SEARCH_PROMPTS} className="truncate" />
              </div>
            )}
          </div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 sm:px-5 rounded-xl bg-badge-dark text-on-badge-dark text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity"
          >
            <span>Cari WebApp</span>
          </motion.button>
        </form>

        {/* Micro-Tagline Jargon dengan Per-Letter Stagger Wave */}
        <p className="mt-4 inline-flex items-center gap-1.5 sm:gap-2 font-mono text-[10px] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase text-text-helper">
          <span aria-hidden="true" className="text-accent-stroke">
            ★
          </span>
          <LetterWaveText text="Think. Design. Develop. Launch. Scale." />
          <span aria-hidden="true" className="text-accent-stroke">
            ★
          </span>
        </p>
      </ScrollRevealBlock>

      {/* 3 Preview Cards: Vertikal Rapi di Mobile, Kartu Menumpuk Premium di Desktop */}
      <ScrollRevealBlock delay={0.08} className="relative max-w-5xl mx-auto mt-10 sm:mt-14 pt-2 pb-6 sm:pb-10">
        <div className="relative flex flex-col gap-4 md:gap-0 items-stretch md:flex-row md:items-center md:justify-center">
          {/* Card 1 (Top on Mobile / Left Tilted Back Layer on Desktop) — Katalog WebApp UMKM */}
          <div className="relative z-10 w-full md:w-[34%] lg:w-[35%] md:-mr-10 lg:-mr-14 md:translate-y-4 md:-rotate-[6deg] transition-all duration-300 ease-out hover:z-40 md:hover:-translate-y-2 md:hover:-rotate-[2deg]">
            <button
              type="button"
              onClick={onExploreGallery}
              className="group w-full text-left rounded-[22px] bg-surface border border-border-subtle p-4 lg:p-5 shadow-[0_18px_42px_-16px_rgba(15,23,42,0.16)] dark:shadow-[0_22px_48px_-16px_rgba(0,0,0,0.52)] hover:border-accent-tangerine/65 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2 min-w-0">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-accent-tangerine/20 text-accent-stroke shrink-0">
                    <Store className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display font-bold text-xs sm:text-sm text-text-primary leading-tight truncate">
                      Katalog WebApp UMKM
                    </span>
                    <span className="block text-[10.5px] text-text-helper truncate">
                      Kasir POS &amp; stok harian
                    </span>
                  </span>
                </span>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-bg-soft text-text-secondary tabular-nums shrink-0">
                  {appsCount} Apps
                </span>
              </div>

              {/* Mini Live POS Analytics Window */}
              <div className="rounded-xl bg-bg-soft/85 dark:bg-[#191D2A] border border-border-subtle/80 overflow-hidden">
                <div className="px-2.5 py-1.5 border-b border-border-subtle/70 bg-surface/75 dark:bg-[#202536] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5F56]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFBD2E]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="font-mono text-[9px] text-text-helper truncate">
                    kasir-umkm.app
                  </span>
                  <span className="inline-flex items-center gap-0.5 font-mono text-[8.5px] font-bold text-status-success-text">
                    <CheckCircle2 className="w-2.5 h-2.5" aria-hidden="true" />
                    Sync
                  </span>
                </div>

                <div className="p-2.5 sm:p-3 space-y-2.5">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[9.5px] font-semibold text-text-helper">Omzet Hari Ini</p>
                      <p className="font-display font-extrabold text-sm sm:text-base text-text-primary tracking-tight tabular-nums leading-tight">
                        Rp 4.820.000
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-status-success-bg text-status-success-text font-mono text-[9px] font-bold tabular-nums">
                      <TrendingUp className="w-2.5 h-2.5" aria-hidden="true" />
                      +18.4%
                    </span>
                  </div>

                  {/* Mini Bar Spark Chart */}
                  <div className="flex items-end gap-1.5 h-12 pt-1" aria-hidden="true">
                    {[38, 54, 46, 72, 60, 86, 100].map((height, idx) => (
                      <div
                        key={idx}
                        className="flex-1 h-full flex items-end rounded-sm bg-border-subtle/35 overflow-hidden"
                      >
                        <div
                          className={`w-full rounded-t-sm transition-all duration-300 ${
                            idx === 6
                              ? 'bg-gradient-to-t from-[#F58B14] to-[#FFB866]'
                              : idx >= 4
                                ? 'bg-accent-tangerine/55'
                                : 'bg-text-helper/25'
                          }`}
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Mini Operational Row */}
                  <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-border-subtle/60 text-[10px]">
                    <span className="font-semibold text-text-primary truncate">
                      Kopi Susu Aren ×3
                    </span>
                    <span className="font-mono font-bold text-accent-stroke tabular-nums shrink-0">
                      +Rp 54.000
                    </span>
                  </div>
                </div>
              </div>
            </button>
          </div>

          {/* Card 2 (Middle on Mobile / Center Frontmost Layer z-30 on Desktop) — UI Kit & Panduan Interaktif */}
          <div className="relative z-30 w-full md:w-[41%] lg:w-[42%] md:-translate-y-3 transition-all duration-300 ease-out md:hover:-translate-y-5 md:hover:scale-[1.015]">
            <button
              type="button"
              onClick={onOpenGuides}
              className="group w-full text-left rounded-[24px] bg-surface border border-accent-tangerine/50 dark:border-accent-tangerine/40 ring-1 ring-black/[0.04] dark:ring-white/[0.08] p-4 sm:p-5 shadow-[0_30px_70px_-18px_rgba(15,23,42,0.28)] dark:shadow-[0_32px_76px_-16px_rgba(0,0,0,0.72)] hover:border-accent-tangerine transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-accent-mint/30 text-status-success-text shrink-0">
                    <Layers className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display font-extrabold text-sm sm:text-[15px] text-text-primary leading-tight truncate">
                      UI Kit Siap Copy-Paste
                    </span>
                    <span className="block text-[11px] text-text-secondary truncate">
                      Komponen interaktif, token &amp; motion
                    </span>
                  </span>
                </span>
                <span className="font-mono text-[10px] font-bold px-2.5 py-1 rounded-full bg-accent-cream text-on-accent-cream tabular-nums shrink-0">
                  {guidesCount} Panduan
                </span>
              </div>

              {/* Premium Dark Component Inspector & Design Token Canvas */}
              <div className="rounded-2xl bg-[#0F1322] text-white border border-slate-700/80 shadow-inner overflow-hidden">
                {/* Studio Top Chrome */}
                <div className="px-3 py-2 bg-[#161B2E] border-b border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                    <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="font-mono text-[9.5px] font-semibold text-slate-300 truncate">
                    HeroDeck.tsx · Studio
                  </span>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-white/10 font-mono text-[8.5px] font-semibold text-sky-300">
                    <Copy className="w-2.5 h-2.5" aria-hidden="true" />
                    TSX
                  </span>
                </div>

                {/* Interactive Canvas Stage with Dotted Grid & Figma Selection Frame */}
                <div
                  className="relative p-3 sm:p-3.5 space-y-2.5"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(148, 163, 184, 0.22) 1px, transparent 1px)',
                    backgroundSize: '12px 12px'
                  }}
                >
                  {/* Selected Component Preview Box with Blue Handles */}
                  <div className="relative rounded-xl border border-sky-400/80 bg-gradient-to-br from-[#1C2644]/95 via-[#182039]/95 to-[#12172A]/95 p-2.5 sm:p-3 shadow-[0_12px_28px_-10px_rgba(56,189,248,0.35)]">
                    {/* 4 Corner Selection Handles */}
                    <span
                      aria-hidden="true"
                      className="absolute -top-1 -left-1 w-2 h-2 rounded-[2px] bg-white border border-sky-500"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -top-1 -right-1 w-2 h-2 rounded-[2px] bg-white border border-sky-500"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 -left-1 w-2 h-2 rounded-[2px] bg-white border border-sky-500"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 -right-1 w-2 h-2 rounded-[2px] bg-white border border-sky-500"
                    />

                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-white">
                        <span className="w-4 h-4 rounded-md bg-gradient-to-br from-[#FF9E2C] to-[#F58B14] inline-flex items-center justify-center text-[8px] font-black text-[#18181B]">
                          G
                        </span>
                        Motion Kit v3
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-sky-500/20 border border-sky-400/40 font-mono text-[8.5px] font-bold text-sky-300 tabular-nums">
                        360 × 180
                      </span>
                    </div>

                    {/* Design Token Swatches + Live Mini Curve */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-4 h-4 rounded-full bg-[#FF9E2C] ring-2 ring-white/25" />
                        <span className="w-4 h-4 rounded-full bg-[#38BDF8] ring-2 ring-white/20" />
                        <span className="w-4 h-4 rounded-full bg-[#A78BFA] ring-2 ring-white/20" />
                        <span className="w-4 h-4 rounded-full bg-[#34D399] ring-2 ring-white/20" />
                      </div>
                      <span className="font-mono text-[9px] text-emerald-300 font-semibold">
                        60fps · GPU
                      </span>
                    </div>
                  </div>

                  {/* Clean Syntax-Highlighted Code Snippet */}
                  <div className="rounded-lg bg-[#0A0D18]/90 border border-white/10 px-2.5 py-2 font-mono text-[9.5px] leading-relaxed text-slate-300">
                    <div className="truncate">
                      <span className="text-sky-400">&lt;StackedDeck</span>{' '}
                      <span className="text-amber-300">layer</span>=
                      <span className="text-emerald-300">&quot;front&quot;</span>
                    </div>
                    <div className="truncate pl-2.5">
                      <span className="text-amber-300">theme</span>=
                      <span className="text-violet-300">&quot;adaptive&quot;</span>{' '}
                      <span className="text-sky-400">/&gt;</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-text-secondary">
                <span>Tailwind + Framer Motion</span>
                <span className="inline-flex items-center gap-1 text-accent-stroke font-bold group-hover:translate-x-0.5 transition-transform">
                  <span>Buka Kit</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>

          {/* Card 3 (Bottom on Mobile / Right Tilted Back Layer on Desktop) — Webinar & Bedah Kode */}
          <div className="relative z-10 w-full md:w-[34%] lg:w-[35%] md:-ml-10 lg:-ml-14 md:translate-y-4 md:rotate-[6deg] transition-all duration-300 ease-out hover:z-40 md:hover:-translate-y-2 md:hover:rotate-[2deg]">
            <button
              type="button"
              onClick={onOpenWebinars}
              className="group w-full text-left rounded-[22px] bg-surface border border-border-subtle p-4 lg:p-5 shadow-[0_18px_42px_-16px_rgba(15,23,42,0.16)] dark:shadow-[0_22px_48px_-16px_rgba(0,0,0,0.52)] hover:border-accent-sky-stroke/65 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2 min-w-0">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-accent-sky/30 text-accent-sky-stroke shrink-0">
                    <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display font-bold text-xs sm:text-sm text-text-primary leading-tight truncate">
                      Webinar &amp; Bedah Kode
                    </span>
                    <span className="block text-[10.5px] text-text-helper truncate">
                      Sesi live + arsip HD
                    </span>
                  </span>
                </span>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-bg-soft text-text-secondary tabular-nums shrink-0">
                  {upcomingWebinarsCount} Live
                </span>
              </div>

              {/* Mini Live Studio & Video Player Preview */}
              <div className="rounded-xl bg-gradient-to-br from-[#13192B] via-[#1B223C] to-[#0F1322] text-white border border-slate-700/80 p-2.5 sm:p-3 space-y-2.5 overflow-hidden">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-rose-500/20 border border-rose-400/35 font-mono text-[8.5px] font-bold text-rose-200 tracking-wide">
                    LIVE · WIB
                  </span>
                  <div className="flex items-center gap-1.5">
                    <div className="flex -space-x-1.5" aria-hidden="true">
                      <span className="w-4 h-4 rounded-full bg-[#FF9E2C] border border-[#13192B] text-[7.5px] font-extrabold text-[#18181B] inline-flex items-center justify-center">
                        A
                      </span>
                      <span className="w-4 h-4 rounded-full bg-[#38BDF8] border border-[#13192B] text-[7.5px] font-extrabold text-[#0F172A] inline-flex items-center justify-center">
                        R
                      </span>
                      <span className="w-4 h-4 rounded-full bg-[#A78BFA] border border-[#13192B] text-[7.5px] font-extrabold text-[#1E1B4B] inline-flex items-center justify-center">
                        D
                      </span>
                    </div>
                    <span className="font-mono text-[8.5px] text-slate-300 tabular-nums">
                      HD 1080p
                    </span>
                  </div>
                </div>

                {/* Split Screen Stage: Code Demo + Speaker Tile */}
                <div className="relative grid grid-cols-12 gap-1.5 h-16">
                  <div className="col-span-7 rounded-lg bg-[#0A0E1A] border border-white/10 p-2 flex flex-col justify-between">
                    <div className="space-y-1" aria-hidden="true">
                      <div className="h-1.5 w-3/4 rounded-full bg-sky-400/65" />
                      <div className="h-1.5 w-full rounded-full bg-white/20" />
                      <div className="h-1.5 w-2/3 rounded-full bg-amber-300/60" />
                    </div>
                    <span className="font-mono text-[8px] text-emerald-300">Code.gs ✓</span>
                  </div>

                  <div className="col-span-5 rounded-lg bg-gradient-to-br from-[#2563EB]/45 to-[#7C3AED]/45 border border-white/15 p-1.5 flex flex-col items-center justify-center gap-1">
                    <span className="w-6 h-6 rounded-full bg-white/20 border border-white/35 flex items-center justify-center shadow-sm">
                      <Play className="w-2.5 h-2.5 fill-white text-white ml-0.5" aria-hidden="true" />
                    </span>
                    {/* Mini Audio Equalizer Bars */}
                    <div className="flex items-end gap-0.5 h-2.5" aria-hidden="true">
                      {[45, 95, 65, 100, 55].map((h, i) => (
                        <span
                          key={i}
                          className="w-0.5 rounded-full bg-sky-300"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Timeline Scrubber */}
                <div className="space-y-1">
                  <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                    <div className="w-3/5 h-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#818CF8] to-[#FBBF24]" />
                  </div>
                  <div className="flex items-center justify-between font-mono text-[8.5px] text-slate-300 tabular-nums">
                    <span>Bedah Arsitektur</span>
                    <span>24:18 / 60:00</span>
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>
      </ScrollRevealBlock>

      {/* Compact Bottom Copy + Assemble-style Primary Pill CTA */}
      <ScrollRevealBlock delay={0.1} className="relative z-20 max-w-xl mx-auto text-center mt-5 sm:mt-8 flex flex-col items-center gap-5 sm:gap-6">
        <p className="text-xs sm:text-[15px] leading-relaxed font-medium text-text-secondary px-2">
          {config?.description ||
            'Jelajahi katalog WebApp operasional, panduan UI Kit siap copy-paste, dan sesi webinar yang dibangun langsung bersama komunitas pembelajar Gaslyskills.'}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={onExploreGallery}
            className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-5 sm:px-6 py-2.5 rounded-full bg-badge-dark text-on-badge-dark text-xs sm:text-sm font-bold shadow-md hover:opacity-90 transition-opacity"
          >
            <span className="w-2 h-2 rounded-full bg-accent-tangerine" aria-hidden="true" />
            <span>Mulai Jelajahi Katalog</span>
          </motion.button>

          <button
            type="button"
            onClick={onOpenJasa ?? onOpenGuides}
            className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-5 py-2.5 rounded-full bg-surface border border-border-subtle text-xs sm:text-sm font-bold text-text-primary hover:border-accent-tangerine transition-colors"
          >
            <span>{onOpenJasa ? 'Pesan Jasa UMKM' : 'Buka Panduan & UI Kit'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </ScrollRevealBlock>
    </section>
  );
};
