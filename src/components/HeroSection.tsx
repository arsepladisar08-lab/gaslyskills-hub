import React, { useEffect, useState } from 'react';
import { HeroSiteConfig } from '../types/hub';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  Code2,
  FileSpreadsheet,
  Layers,
  Search,
  Sparkles,
  Store
} from 'lucide-react';

interface HeroSectionProps {
  appsCount: number;
  guidesCount: number;
  upcomingWebinarsCount: number;
  onExploreGallery: () => void;
  onOpenGuides: () => void;
  onOpenWebinars: () => void;
  onOpenSearch?: () => void;
  config?: HeroSiteConfig;
}

const SEARCH_PROMPTS = [
  'Cari WebApp kasir UMKM, stok gudang, atau CRM...',
  'Temukan UI Kit scroll-driven & panduan siap copy-paste...',
  'Cek jadwal webinar live & arsip rekaman komunitas...'
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  appsCount,
  guidesCount,
  upcomingWebinarsCount,
  onExploreGallery,
  onOpenGuides,
  onOpenWebinars,
  onOpenSearch,
  config
}) => {
  const [promptIndex, setPromptIndex] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPromptIndex((prev) => (prev + 1) % SEARCH_PROMPTS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, []);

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
      className="relative max-w-6xl mx-auto px-4 lg:px-6 pt-14 pb-16 lg:pt-24 lg:pb-24 overflow-x-clip"
    >
      {/* Floating Tactile 3D Squircle Icons — Aktif di Mobile, Tablet & Desktop */}
      <div className="pointer-events-none" aria-hidden="true">
        {/* Kiri Atas: WebApp Store (Mobile + Desktop) */}
        <motion.div
          animate={{ y: [0, -7, 0], rotate: [-8, -5, -8] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-3 sm:left-6 xl:left-10 top-4 sm:top-10 lg:top-16 w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl bg-surface border border-border-subtle shadow-[0_14px_28px_-10px_rgba(15,23,42,0.18)] flex items-center justify-center"
        >
          <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-lg lg:rounded-xl bg-accent-tangerine/20 text-accent-stroke flex items-center justify-center">
            <Store className="w-4 h-4 lg:w-5 lg:h-5" />
          </div>
        </motion.div>

        {/* Kanan Atas: Google Sheets Grid (Mobile + Desktop) */}
        <motion.div
          animate={{ y: [0, 7, 0], rotate: [8, 5, 8] }}
          transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          className="absolute right-3 sm:right-6 xl:right-12 top-5 sm:top-12 lg:top-18 w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl bg-surface border border-border-subtle shadow-[0_14px_28px_-10px_rgba(15,23,42,0.18)] flex items-center justify-center"
        >
          <div className="w-7 h-7 lg:w-9 lg:h-9 rounded-lg lg:rounded-xl bg-accent-mint/25 text-status-success-text flex items-center justify-center">
            <FileSpreadsheet className="w-4 h-4 lg:w-5 lg:h-5" />
          </div>
        </motion.div>

        {/* Kiri Tengah: Kalender 28 (Tablet + Desktop) */}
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

        {/* Kanan Tengah: Layers / UI Kit (Tablet + Desktop) */}
        <motion.div
          animate={{ y: [0, -7, 0], rotate: [10, 12, 10] }}
          transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="hidden sm:flex absolute right-4 md:right-10 xl:right-24 top-52 lg:top-60 w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-surface border border-border-subtle shadow-[0_18px_36px_-12px_rgba(15,23,42,0.18)] items-center justify-center"
        >
          <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-xl bg-accent-lavender/30 text-text-primary flex items-center justify-center">
            <Layers className="w-4 h-4 lg:w-5 lg:h-5" />
          </div>
        </motion.div>

        {/* Kiri & Kanan Bawah (Desktop) */}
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
          <Sparkles className="w-5 h-5 text-accent-rose" />
        </motion.div>
      </div>

      {/* Centered Hero Core (Qatalog × Assemble) */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center pt-4 sm:pt-0"
      >
        <h1 className="font-display font-extrabold text-[34px] leading-[1.08] sm:text-[52px] lg:text-[64px] tracking-[-0.035em] text-text-primary">
          Bangun WebApp nyata,
          <span className="block mt-1.5">
            <span className="relative inline-block px-3 py-0.5 rounded-2xl bg-accent-cream/90 dark:bg-accent-tangerine/25 text-text-primary">
              lebih cepat.
            </span>
          </span>
        </h1>

        {/* Interactive Floating Search / Quick-Try Bar */}
        <form
          onSubmit={handleQuickSearch}
          className="w-full max-w-2xl mt-7 sm:mt-10 p-1.5 sm:p-2 pl-3.5 sm:pl-5 rounded-2xl bg-surface border border-border-subtle shadow-[0_20px_48px_-16px_rgba(15,23,42,0.16)] dark:shadow-[0_20px_48px_-16px_rgba(0,0,0,0.45)] flex items-center gap-2 focus-within:border-accent-tangerine transition-colors"
        >
          <Search className="w-4 h-4 text-text-helper shrink-0" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={SEARCH_PROMPTS[promptIndex]}
            aria-label="Cari WebApp, panduan UI Kit, atau webinar Gaslyskills Hub"
            className="w-full bg-transparent text-xs sm:text-[15px] font-medium text-text-primary placeholder:text-text-helper focus:outline-none py-2"
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[42px] px-4 sm:px-5 rounded-xl bg-badge-dark text-on-badge-dark text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity"
          >
            <span>Jelajahi</span>
          </motion.button>
        </form>

        {/* Micro-Tagline Jargon */}
        <p className="mt-4 inline-flex items-center gap-1.5 sm:gap-2 font-mono text-[10px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase text-text-helper">
          <span aria-hidden="true" className="text-accent-stroke">
            ★
          </span>
          <span>Think. Design. Develop. Launch. Scale.</span>
          <span aria-hidden="true" className="text-accent-stroke">
            ★
          </span>
        </p>
      </motion.div>

      {/* 3 Fanned Overlapping Preview Cards — Fanned Snap-Deck di Mobile & Overlapping Fan di Desktop */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-4xl mx-auto mt-10 sm:mt-14 pt-2 pb-6 sm:pb-8"
      >
        <div className="flex md:grid md:grid-cols-3 gap-3.5 md:gap-0 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 items-end no-scrollbar">
          {/* Card 1 (Left, Tilted -3deg) — WebApps Katalog */}
          <motion.button
            type="button"
            onClick={onExploreGallery}
            whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="group w-[78vw] sm:w-[300px] md:w-auto shrink-0 snap-center text-left rounded-2xl bg-surface border border-border-subtle p-5 shadow-[0_18px_40px_-16px_rgba(15,23,42,0.14)] dark:shadow-[0_18px_40px_-16px_rgba(0,0,0,0.4)] -rotate-1 md:-rotate-3 md:translate-x-4 md:translate-y-2 hover:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-accent-tangerine/20 text-accent-stroke">
                <Store className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-bg-soft text-text-secondary tabular-nums">
                {appsCount} WebApps
              </span>
            </div>
            <p className="font-display font-bold text-sm text-text-primary">
              Katalog WebApp UMKM
            </p>
            <p className="text-[11.5px] text-text-secondary mt-0.5 line-clamp-1">
              Kasir, inventaris &amp; dasbor operasional
            </p>
            <div className="mt-4 space-y-2">
              <div className="h-2.5 w-4/5 rounded-full bg-bg-soft" />
              <div className="h-2.5 w-3/5 rounded-full bg-accent-tangerine/30" />
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="h-8 rounded-lg bg-bg-soft/80 border border-border-subtle/60" />
                <div className="h-8 rounded-lg bg-bg-soft/80 border border-border-subtle/60" />
              </div>
            </div>
          </motion.button>

          {/* Card 2 (Center, Elevated) — Panduan & UI Kit */}
          <motion.button
            type="button"
            onClick={onOpenGuides}
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="group relative z-10 w-[80vw] sm:w-[310px] md:w-auto shrink-0 snap-center text-left rounded-2xl bg-surface border border-accent-tangerine/40 md:border-border-subtle p-5 shadow-[0_24px_50px_-18px_rgba(15,23,42,0.18)] dark:shadow-[0_24px_50px_-18px_rgba(0,0,0,0.5)] md:-translate-y-3 hover:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-accent-mint/25 text-status-success-text">
                <Layers className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-accent-cream text-on-accent-cream tabular-nums">
                {guidesCount} Panduan &amp; UI Kit
              </span>
            </div>
            <p className="font-display font-bold text-sm text-text-primary">
              UI Kit Siap Copy-Paste
            </p>
            <p className="text-[11.5px] text-text-secondary mt-0.5 line-clamp-1">
              Marquee, scrollytelling &amp; maskot interaktif
            </p>
            <div className="mt-4 rounded-xl bg-bg-soft/90 border border-border-subtle/70 p-3 space-y-1.5 font-mono text-[10px] text-text-secondary">
              <div className="flex items-center justify-between">
                <span className="text-accent-stroke font-bold">.sd-pinned-*</span>
                <span className="px-1.5 py-0.5 rounded bg-surface text-text-primary text-[9px]">
                  Live Preview
                </span>
              </div>
              <div className="h-2 w-full rounded bg-surface" />
              <div className="h-2 w-3/4 rounded bg-surface" />
            </div>
          </motion.button>

          {/* Card 3 (Right, Tilted +3deg) — Webinar & Komunitas */}
          <motion.button
            type="button"
            onClick={onOpenWebinars}
            whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="group w-[78vw] sm:w-[300px] md:w-auto shrink-0 snap-center text-left rounded-2xl bg-surface border border-border-subtle p-5 shadow-[0_18px_40px_-16px_rgba(15,23,42,0.14)] dark:shadow-[0_18px_40px_-16px_rgba(0,0,0,0.4)] rotate-1 md:rotate-3 md:-translate-x-4 md:translate-y-2 hover:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-accent-sky/25 text-accent-sky-stroke">
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-bg-soft text-text-secondary tabular-nums">
                {upcomingWebinarsCount} Sesi Live
              </span>
            </div>
            <p className="font-display font-bold text-sm text-text-primary">
              Webinar &amp; Bedah Kode
            </p>
            <p className="text-[11.5px] text-text-secondary mt-0.5 line-clamp-1">
              Jadwal rutin + arsip rekaman Member
            </p>
            <div className="mt-4 relative h-14 flex items-end">
              <svg
                viewBox="0 0 180 48"
                className="w-full h-12 overflow-visible"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 38 L28 24 L56 30 L86 14 L118 22 L148 8 L178 18"
                  stroke="var(--accent-stroke)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="86"
                  cy="14"
                  r="4"
                  fill="var(--accent-tangerine)"
                  stroke="var(--bg-surface)"
                  strokeWidth="2"
                />
              </svg>
              <span className="absolute right-2 top-0 px-2 py-0.5 rounded-md bg-bg-soft border border-border-subtle font-mono text-[9.5px] font-bold text-text-primary shadow-sm">
                Live · WIB
              </span>
            </div>
          </motion.button>
        </div>

        {/* Soft bottom fade-out mask ala Qatalog (Desktop & Mobile) */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 md:h-16 bg-gradient-to-t from-[var(--bg-base)] via-[var(--bg-base)]/60 to-transparent z-10"
          aria-hidden="true"
        />
      </motion.div>

      {/* Compact Bottom Copy + Assemble-style Primary Pill CTA */}
      <div className="relative z-20 max-w-xl mx-auto text-center mt-5 sm:mt-8 flex flex-col items-center gap-5 sm:gap-6">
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
            onClick={onOpenGuides}
            className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-5 py-2.5 rounded-full bg-surface border border-border-subtle text-xs sm:text-sm font-bold text-text-primary hover:border-accent-tangerine transition-colors"
          >
            <span>Buka Panduan &amp; UI Kit</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
