import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  Layers,
  Play,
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
}

const KINETIC_PHRASES = [
  'WebApps & panduan praktis',
  'kasir UMKM & stok harian',
  'dasbor tim siap pakai'
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  appsCount,
  guidesCount,
  upcomingWebinarsCount,
  onExploreGallery,
  onOpenGuides,
  onOpenWebinars
}) => {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % KINETIC_PHRASES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Split Hero 1:1 Stitch + Premium Startup-Ad Repeating Kinetic Motion */}
      <section data-enter="hero" className="max-w-6xl mx-auto px-4 lg:px-6 pt-6 pb-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Hero Copy + Vertical Rotated Micro-Label */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex items-start gap-3"
          >
            <div className="hidden sm:flex flex-col items-center pt-8 shrink-0" aria-hidden="true">
              <span className="font-mono text-xs font-semibold text-text-helper tracking-widest -rotate-90 origin-center whitespace-nowrap translate-y-10">
                GASLYSKILLS
              </span>
            </div>

            <div className="flex flex-col items-start gap-4">
              {/* Clean Live Ecosystem Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border-subtle shadow-sm">
                <span
                  className="inline-flex rounded-full h-2 w-2 bg-status-success-text"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs font-semibold text-text-secondary whitespace-nowrap">
                  Ekosistem Aktif • {appsCount} WebApps &amp; {guidesCount} Panduan
                </span>
              </div>

              <span className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
                Satu rumah untuk karya, panduan &amp; komunitas Gaslyskills
              </span>

              <div className="flex items-end gap-2">
                <h1 className="font-display font-extrabold text-[34px] leading-[40px] lg:text-[48px] lg:leading-[56px] tracking-[-0.03em] text-text-primary">
                  <span className="relative inline-block z-0">
                    <motion.span
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute -left-2 -top-1 w-14 h-12 lg:w-20 lg:h-14 rounded-full bg-accent-tangerine -z-10"
                      aria-hidden="true"
                    />
                    Karya
                  </span>{' '}
                  nyata
                  <span className="block relative overflow-hidden min-h-[42px] lg:min-h-[58px] mt-0.5">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={KINETIC_PHRASES[phraseIndex]}
                        initial={{ y: 20, opacity: 0, filter: 'blur(4px)' }}
                        animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                        exit={{ y: -20, opacity: 0, filter: 'blur(4px)' }}
                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-block text-text-primary"
                      >
                        {KINETIC_PHRASES[phraseIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </h1>
                <motion.svg
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  width="48"
                  height="24"
                  viewBox="0 0 64 26"
                  className="w-12 h-6 shrink-0 mb-2 hidden sm:block"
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
                </motion.svg>
              </div>

              <p className="text-[15px] leading-6 text-text-secondary max-w-prose">
                Jelajahi aplikasi kasir UMKM, inventaris, dan dasbor operasional siap pakai yang
                dibangun langsung bersama komunitas pembelajar Gaslyskills.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={onExploreGallery}
                  data-guide-target="hero-cta"
                  data-guide-perch="top"
                  data-guide-mood="pointing"
                  data-guide-tip="Mulai jelajahi WebApps karya komunitas di sini!"
                  className="relative overflow-hidden inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover font-bold text-sm shadow-[0_8px_20px_-6px_rgba(255,158,44,0.55)] transition-colors"
                >
                  {/* Subtle Startup-Ad Repeating Sheen Sweep */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ x: '-140%' }}
                    animate={{ x: '240%' }}
                    transition={{
                      duration: 1.3,
                      repeat: Infinity,
                      repeatDelay: 3.4,
                      ease: 'easeInOut'
                    }}
                    className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent skew-x-[-20deg]"
                  />
                  <span className="relative z-10">Jelajahi Galeri</span>
                  <ArrowRight className="relative z-10 w-4 h-4" aria-hidden="true" />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onOpenGuides}
                  className="inline-flex items-center gap-2.5 min-h-[46px] pr-3 rounded-full text-text-primary hover:text-accent-stroke font-bold text-sm transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-border-subtle bg-surface text-text-primary shadow-sm">
                    <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                  <span>Baca Panduan</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Restored Circular Hero Visual Composition with Subtle Ambient Startup-Ad Motion */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.42, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex justify-center"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[400px] aspect-square flex items-center justify-center">
              {/* Subtle Ambient Outer Orbit Ring */}
              <motion.div
                aria-hidden="true"
                animate={{ scale: [1, 1.02, 1], opacity: [0.45, 0.75, 0.45] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-3 rounded-full border border-dashed border-border-subtle pointer-events-none"
              />

              <div className="w-[84%] h-[84%] rounded-full bg-bg-soft overflow-hidden border-2 border-border-subtle shadow-[0_24px_48px_-20px_rgba(24,24,27,0.2)]">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                  alt="Kreator Gaslyskills sedang membangun aplikasi web komunitas"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 8-Ray Starburst Ornament (Top-Left, calm continuous rotation) */}
              <motion.svg
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                width="32"
                height="32"
                viewBox="0 0 36 36"
                className="absolute top-5 left-4 w-8 h-8"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M18 2V34M2 18H34M6.7 6.7L29.3 29.3M29.3 6.7L6.7 29.3"
                  stroke="var(--text-primary)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </motion.svg>

              {/* Floating Dark Badge (Top-Right, gentle vertical float) */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-4 right-2 sm:right-4 px-3.5 py-2 rounded-2xl bg-badge-dark text-on-badge-dark shadow-lg border border-white/10 flex items-center gap-1.5 cursor-default whitespace-nowrap"
              >
                <AppWindow className="w-4 h-4 text-accent-tangerine" aria-hidden="true" />
                <span className="text-xs font-semibold">WebApps &amp; Tips</span>
              </motion.div>

              {/* Floating Warm Cream Card (Bottom-Left, offset gentle float) */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 4.8, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute bottom-7 left-0 px-4 py-3 rounded-2xl bg-accent-cream text-on-accent-cream shadow-lg items-center gap-2 border border-border-subtle cursor-default whitespace-nowrap"
              >
                <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="text-xs font-bold">Kasir UMKM &amp; Stok</span>
              </motion.div>

              {/* Soft Sage Floating Pill (Bottom-Right, interactive CTA) */}
              <motion.button
                type="button"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4.5, delay: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenWebinars}
                className="absolute bottom-3 right-2 sm:right-4 min-h-[44px] px-4 py-2 rounded-full bg-accent-sage text-on-accent-sage shadow-lg flex items-center gap-1.5 border border-border-subtle hover:brightness-95 transition whitespace-nowrap"
              >
                <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="text-xs font-bold">Webinar Rutin • Daftar 1-Klik</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3-Part Bento Strip 1:1 Stitch */}
      <section className="max-w-6xl mx-auto px-4 lg:px-6 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left: Soft Sage 3-Photo Collage Frame */}
          <motion.div
            whileHover={{ y: -2 }}
            onClick={onOpenWebinars}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenWebinars();
              }
            }}
            className="lg:col-span-4 rounded-2xl bg-accent-sage text-on-accent-sage p-3.5 flex flex-col justify-between gap-3 border border-border-subtle/60 saas-card cursor-pointer group"
          >
            <div className="grid grid-cols-3 gap-2">
              {[
                {
                  src: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=320&q=75',
                  alt: 'Diskusi pengembangan aplikasi komunitas'
                },
                {
                  src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=320&q=75',
                  alt: 'Pratinjau antarmuka web di laptop'
                },
                {
                  src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=320&q=75',
                  alt: 'Sesi berbagi panduan kreator'
                }
              ].map((img) => (
                <div
                  key={img.alt}
                  className="aspect-square rounded-xl overflow-hidden bg-surface ring-1 ring-black/5"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                  />
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="text-sm font-bold text-on-accent-sage inline-flex items-center gap-1">
                Komunitas Pembelajar
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface/85 font-mono text-[11px] font-bold text-on-accent-sage tabular-nums whitespace-nowrap">
                {upcomingWebinarsCount} Sesi Aktif
              </span>
            </div>
          </motion.div>

          {/* Center: Soft Neutral Gray Bento Process Card */}
          <motion.article
            whileHover={{ y: -2 }}
            data-guide-target="bento-alur"
            data-guide-perch="top"
            data-guide-mood="idle"
            data-guide-tip="Setiap aplikasi sudah dikurasi agar siap pakai."
            className="lg:col-span-4 rounded-2xl bg-bg-soft text-on-bg-soft p-6 flex flex-col justify-between gap-4 border border-border-subtle saas-card"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-badge-dark text-on-badge-dark shadow-sm">
                <Layers className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface text-text-primary border border-border-subtle text-xs font-semibold whitespace-nowrap">
                <Sparkles className="w-3 h-3 text-accent-stroke" aria-hidden="true" />
                Cepat &amp; Ringkas
              </span>
            </div>
            <div className="flex items-end justify-between gap-3">
              <div className="space-y-1">
                <h2 className="font-display font-bold text-[17px] leading-[23px] text-text-primary">
                  Alur pakai &amp; belajar yang praktis
                </h2>
                <p className="text-xs text-text-secondary">
                  Pilih WebApp, baca dokumentasi, lalu terapkan langsung.
                </p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={onExploreGallery}
                aria-label="Lihat alur galeri"
                className="inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover shadow-sm transition-colors"
              >
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </motion.button>
            </div>
          </motion.article>

          {/* Right: 3 Clean Tabular-Nums Metrics */}
          <motion.div
            whileHover={{ y: -2 }}
            className="lg:col-span-4 rounded-2xl bg-surface border border-border-subtle p-6 flex flex-col justify-between gap-4 saas-card"
          >
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={onExploreGallery}
                className="flex flex-col text-left p-2 -m-2 rounded-xl hover:bg-bg-soft transition-colors min-h-[44px]"
              >
                <span className="font-display font-extrabold text-2xl text-text-primary tabular-nums">
                  {appsCount}
                </span>
                <span className="text-xs font-semibold text-text-secondary">WebApps</span>
              </button>
              <button
                type="button"
                onClick={onOpenGuides}
                className="flex flex-col text-left p-2 -m-2 rounded-xl hover:bg-bg-soft transition-colors min-h-[44px]"
              >
                <span className="font-display font-extrabold text-2xl text-text-primary tabular-nums">
                  {guidesCount}
                </span>
                <span className="text-xs font-semibold text-text-secondary">Panduan</span>
              </button>
              <button
                type="button"
                onClick={onOpenWebinars}
                className="flex flex-col text-left p-2 -m-2 rounded-xl hover:bg-bg-soft transition-colors min-h-[44px]"
              >
                <span className="font-display font-extrabold text-2xl text-text-primary tabular-nums">
                  {upcomingWebinarsCount}
                </span>
                <span className="text-xs font-semibold text-text-secondary">Webinar</span>
              </button>
            </div>
            <div className="pt-3 border-t border-border-subtle flex items-center justify-between text-xs text-text-secondary">
              <span>Diperbarui langsung dari katalog aktif</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-status-success-text whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-status-success-text" aria-hidden="true" />
                Live
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
