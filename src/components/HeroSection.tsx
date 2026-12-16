import React from 'react';
import {
  AppWindow,
  ArrowRight,
  CalendarCheck,
  Layers,
  Play,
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

export const HeroSection: React.FC<HeroSectionProps> = ({
  appsCount,
  guidesCount,
  upcomingWebinarsCount,
  onExploreGallery,
  onOpenGuides,
  onOpenWebinars
}) => {
  return (
    <div>
      {/* Split Hero 1:1 Stitch */}
      <section className="max-w-6xl mx-auto px-4 lg:px-6 pt-6 pb-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10">
          {/* Hero Copy + Vertical Rotated Micro-Label */}
          <div className="lg:col-span-6 flex items-start gap-3">
            <div className="hidden sm:flex flex-col items-center pt-6 shrink-0" aria-hidden="true">
              <span className="font-mono text-xs font-semibold text-text-helper tracking-widest -rotate-90 origin-center whitespace-nowrap translate-y-10">
                GASLYSKILLS
              </span>
            </div>

            <div className="flex flex-col items-start gap-4">
              <span className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
                Satu rumah untuk karya, panduan &amp; komunitas Gaslyskills
              </span>

              <div className="flex items-end gap-2">
                <h1 className="font-display font-extrabold text-[32px] leading-[36px] lg:text-[48px] lg:leading-[52px] tracking-[-0.03em] text-text-primary text-balance">
                  <span className="relative inline-block z-0">
                    <span
                      className="absolute -left-2 -top-1 w-14 h-12 lg:w-20 lg:h-14 rounded-full bg-accent-tangerine -z-10"
                      aria-hidden="true"
                    />
                    Karya
                  </span>{' '}
                  nyata WebApps &amp; panduan praktis
                </h1>
                <svg
                  width="48" height="24" viewBox="0 0 64 26"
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
                </svg>
              </div>

              <p className="text-[15px] leading-6 text-text-secondary max-w-prose">
                Jelajahi aplikasi kasir UMKM, inventaris, dan dasbor operasional siap pakai yang
                dibangun langsung bersama komunitas pembelajar Gaslyskills.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onExploreGallery}
                  data-guide-target="hero-cta"
                  data-guide-perch="top"
                  data-guide-mood="pointing"
                  data-guide-tip="Mulai jelajahi WebApps karya komunitas di sini!"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover font-bold text-sm transition-all duration-150 hover:-translate-y-0.5 active:scale-95"
                >
                  <span>Jelajahi Galeri</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenGuides}
                  className="inline-flex items-center gap-2.5 min-h-[44px] pr-3 rounded-full text-text-primary hover:text-text-secondary font-bold text-sm transition-colors duration-150"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-text-primary bg-surface text-on-surface">
                    <Play className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>Baca Panduan</span>
                </button>
              </div>
            </div>
          </div>

          {/* Hero Visual Composition */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[400px] aspect-square flex items-center justify-center">
              <div className="w-[84%] h-[84%] rounded-full bg-bg-soft overflow-hidden border border-border-subtle">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                  alt="Kreator Gaslyskills sedang membangun aplikasi web komunitas"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 8-Ray Starburst Ornament (Top-Left) */}
              <svg
                width="32" height="32" viewBox="0 0 36 36"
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
              </svg>

              {/* Tilted Dark Floating Badge (Top-Right) */}
              <div className="absolute top-4 right-2 sm:right-4 px-3 py-2 rounded-2xl bg-badge-dark text-on-badge-dark rotate-6 shadow-md flex items-center gap-1.5 hover:scale-105 transition-transform duration-200">
                <AppWindow className="w-4 h-4 text-accent-tangerine" aria-hidden="true" />
                <span className="text-xs font-semibold">WebApps &amp; Tips</span>
              </div>

              {/* Tilted Warm Cream Floating Card (Bottom-Left, hidden on xs mobile) */}
              <div className="hidden sm:flex absolute bottom-6 left-0 px-4 py-3 rounded-2xl bg-accent-cream text-on-accent-cream -rotate-3 shadow-lg items-center gap-2 border border-border-subtle">
                <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="text-xs font-bold">Kasir UMKM &amp; Stok</span>
              </div>

              {/* Soft Sage Floating Pill (Bottom-Right) */}
              <button
                type="button"
                onClick={onOpenWebinars}
                className="absolute bottom-3 right-2 sm:right-4 px-4 py-2 rounded-full bg-accent-sage text-on-accent-sage shadow-md flex items-center gap-1.5 border border-border-subtle hover:brightness-95 transition"
              >
                <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="text-xs font-bold">Webinar Rutin • Daftar 1-Klik</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Part Bento Strip 1:1 Stitch (Live-Computed Counts — Zero Fabricated Numbers) */}
      <section className="max-w-6xl mx-auto px-4 lg:px-6 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left: Soft Sage 3-Photo Collage Frame */}
          <div className="lg:col-span-4 rounded-2xl bg-accent-sage text-on-accent-sage p-3 flex flex-col justify-between gap-3 hover:-translate-y-1 transition-transform duration-200">
            <div className="grid grid-cols-3 gap-2">
              <div className="aspect-square rounded-xl overflow-hidden bg-surface">
                <img
                  src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=320&q=75"
                  alt="Diskusi pengembangan aplikasi komunitas"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-xl overflow-hidden bg-surface">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=320&q=75"
                  alt="Pratinjau antarmuka web di laptop"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-xl overflow-hidden bg-surface">
                <img
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=320&q=75"
                  alt="Sesi berbagi panduan kreator"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 px-1">
              <span className="text-sm font-bold text-on-accent-sage">Komunitas Pembelajar</span>
              <span className="font-mono text-xs font-semibold text-on-accent-sage tabular-nums">
                {upcomingWebinarsCount} Sesi Aktif
              </span>
            </div>
          </div>

          {/* Center: Soft Neutral Gray Bento Process Card */}
          <article
            data-guide-target="bento-alur"
            data-guide-perch="top"
            data-guide-mood="idle"
            data-guide-tip="Setiap aplikasi sudah dikurasi agar siap pakai."
            className="lg:col-span-4 rounded-2xl bg-bg-soft text-on-bg-soft p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 transition-transform duration-200"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-badge-dark text-on-badge-dark">
                <Layers className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface text-on-surface border border-border-subtle text-xs font-semibold">
                Cepat &amp; Ringkas
              </span>
            </div>
            <div className="flex items-end justify-between gap-3">
              <h2 className="font-display font-bold text-[17px] leading-[23px] text-text-primary text-balance">
                Alur pakai &amp; belajar yang praktis
              </h2>
              <button
                type="button"
                onClick={onExploreGallery}
                aria-label="Lihat alur galeri"
                className="inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover transition-colors duration-150"
              >
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Right: 3 Clean Tabular-Nums Metrics (Live-Computed) */}
          <div className="lg:col-span-4 rounded-2xl bg-surface border border-border-subtle p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 transition-transform duration-200">
            <div className="grid grid-cols-3 gap-2">
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-2xl text-text-primary tabular-nums">
                  {appsCount}
                </span>
                <span className="text-xs font-semibold text-text-secondary">WebApps di galeri</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-2xl text-text-primary tabular-nums">
                  {guidesCount}
                </span>
                <span className="text-xs font-semibold text-text-secondary">Panduan &amp; tips</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-2xl text-text-primary tabular-nums">
                  {upcomingWebinarsCount}
                </span>
                <span className="text-xs font-semibold text-text-secondary">Jadwal webinar</span>
              </div>
            </div>
            <div className="pt-3 border-t border-border-subtle flex items-center justify-between text-xs text-text-secondary">
              <span>Diperbarui langsung dari katalog aktif</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-status-success-text">
                <span className="w-2 h-2 rounded-full bg-status-success-text" aria-hidden="true" />
                Live
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
