import React from 'react';
import { ArrowRight, BookOpen, Calendar, Layers, Play, Sparkles } from 'lucide-react';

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
    <section className="relative overflow-hidden bg-white border-b" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Top Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 relative">
            <span
              style={{ color: 'var(--text-helper)' }}
              className="hidden xl:block absolute -left-10 top-28 -rotate-90 text-[11px] font-semibold tracking-widest uppercase"
            >
              Gaslyskills
            </span>

            <p className="font-display italic text-base sm:text-lg mb-3" style={{ color: 'var(--accent-solid)' }}>
              Satu rumah untuk karya, panduan &amp; komunitas Gaslyskills
            </p>

            <h1
              className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] mb-5"
              style={{ color: 'var(--text-primary)' }}
            >
              <span className="relative inline-block mr-2">
                <span
                  aria-hidden="true"
                  className="absolute -left-2 -top-1 w-14 h-14 sm:w-16 sm:h-16 rounded-full -z-0 opacity-90"
                  style={{ backgroundColor: 'var(--accent-warm)' }}
                />
                <span className="relative z-10">Karya</span>
              </span>
              nyata WebApps
              <span className="inline-flex items-center ml-2 align-middle" aria-hidden="true">
                <svg viewBox="0 0 64 26" className="w-12 sm:w-14 h-6" fill="none">
                  <path
                    d="M2 18C12 8 22 20 33 13C42 7 49 11 58 8M58 8L51 4M58 8L53 15"
                    stroke="#F59E0B"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <br />
              &amp; panduan praktis
            </h1>

            <p className="text-sm sm:text-base max-w-lg leading-relaxed mb-7" style={{ color: 'var(--text-secondary)' }}>
              Jelajahi galeri WebApps siap pakai, pelajari panduan dan tips implementasi cepat, serta ikuti jadwal webinar rutin bersama komunitas Gaslyskills.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreGallery}
                style={{
                  backgroundColor: 'var(--accent-solid)',
                  color: 'var(--accent-text-on-solid)'
                }}
                className="min-h-[46px] px-6 rounded-full text-sm font-semibold inline-flex items-center gap-2 shadow-sm hover:opacity-95 transition-opacity"
              >
                <span>Jelajahi Galeri</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenGuides}
                className="min-h-[46px] px-3 rounded-full inline-flex items-center gap-2.5 text-sm font-semibold hover:bg-black/5 transition-colors"
                style={{ color: 'var(--text-primary)' }}
              >
                <span
                  style={{ borderColor: 'var(--text-primary)' }}
                  className="w-9 h-9 rounded-full border flex items-center justify-center"
                >
                  <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
                </span>
                <span>Baca Panduan</span>
              </button>
            </div>
          </div>

          {/* Right Column: Circular Focal Backdrop + Floating Cards */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-4">
            {/* Radial Starburst Top-Left */}
            <svg
              viewBox="0 0 64 64"
              className="w-12 h-12 absolute top-2 left-4 sm:left-10"
              fill="none"
              aria-hidden="true"
            >
              <g stroke="#1C1917" strokeWidth="1.5" strokeLinecap="round">
                <line x1="32" y1="6" x2="32" y2="58" />
                <line x1="6" y1="32" x2="58" y2="32" />
                <line x1="13" y1="13" x2="51" y2="51" />
                <line x1="51" y1="13" x2="13" y2="51" />
                <line x1="22" y1="8" x2="42" y2="56" />
                <line x1="42" y1="8" x2="22" y2="56" />
                <line x1="8" y1="22" x2="56" y2="42" />
                <line x1="8" y1="42" x2="56" y2="22" />
              </g>
            </svg>

            {/* Main Circular Visual */}
            <div
              style={{ backgroundColor: 'var(--bg-interactive)' }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full flex items-center justify-center overflow-hidden border"
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80"
                alt="Kolaborasi pembuat WebApps di ekosistem Gaslyskills"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Dark Floating Badge Top-Right */}
            <div
              style={{ backgroundColor: '#18181B', color: '#FFFFFF' }}
              className="absolute top-4 right-4 sm:right-8 w-20 h-20 rounded-full flex flex-col items-center justify-center shadow-lg text-center p-2"
            >
              <Sparkles className="w-4 h-4 mb-1 text-amber-400" aria-hidden="true" />
              <span className="text-[11px] font-bold leading-tight">WebApps &amp; Tips</span>
            </div>

            {/* Cream Floating Pill Bottom-Left */}
            <div
              style={{
                backgroundColor: 'var(--accent-warm-soft)',
                color: 'var(--text-primary)',
                borderColor: '#FDE68A'
              }}
              className="hidden sm:flex absolute bottom-3 left-2 lg:left-0 rounded-2xl border px-4 py-3 shadow-md items-center gap-3 max-w-[230px]"
            >
              <span className="w-9 h-9 rounded-xl bg-white/80 flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4" style={{ color: 'var(--accent-solid)' }} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold leading-snug truncate">Kasir UMKM &amp; Stok</p>
                <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  Siap pakai • Hybrid
                </p>
              </div>
            </div>

            {/* Sage Green Floating Pill Bottom-Right */}
            <button
              type="button"
              onClick={onOpenWebinars}
              style={{
                backgroundColor: 'var(--accent-sage-soft)',
                color: 'var(--accent-sage-text)',
                borderColor: '#BBF7D0'
              }}
              className="absolute bottom-2 right-2 sm:right-6 rounded-2xl border px-4 py-2.5 shadow-md flex items-center gap-3 text-left hover:scale-[1.02] transition-transform"
            >
              <span className="w-8 h-8 rounded-xl bg-white/80 flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold leading-tight">Webinar Rutin</p>
                <p className="text-[11px] font-medium">Daftar 1-Klik</p>
              </div>
            </button>
          </div>
        </div>

        {/* Middle 3-Part Bento Strip (Matching Reference) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* Left Collage Card */}
          <div
            style={{ backgroundColor: 'var(--accent-sage-soft)' }}
            className="md:col-span-4 rounded-2xl p-2.5 grid grid-cols-2 gap-2"
          >
            <div className="rounded-xl overflow-hidden h-36 sm:h-40 bg-white/60">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=75"
                alt="Pratinjau dashboard analitik Gaslyskills"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-rows-2 gap-2 h-36 sm:h-40">
              <div className="rounded-xl overflow-hidden bg-white/60">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=75"
                  alt="Pratinjau katalog UMKM"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden bg-white/60">
                <img
                  src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=400&q=75"
                  alt="Pratinjau pencatatan keuangan"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Center Process Card */}
          <div
            style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}
            className="md:col-span-4 rounded-2xl border p-5 flex flex-col justify-between min-h-[164px]"
          >
            <div className="flex items-center justify-between">
              <span
                style={{ backgroundColor: '#1C1917', color: '#FFFFFF' }}
                className="w-9 h-9 rounded-xl flex items-center justify-center"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
              </span>
              <span
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)'
                }}
                className="px-3 py-1 rounded-full border text-xs font-semibold"
              >
                Cepat &amp; Ringkas
              </span>
            </div>

            <div className="flex items-end justify-between gap-3 mt-6">
              <p className="text-base font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
                Alur pakai &amp; belajar yang praktis
              </p>
              <button
                type="button"
                aria-label="Buka Panduan Lengkap"
                onClick={onOpenGuides}
                style={{
                  backgroundColor: 'var(--accent-warm)',
                  color: '#1C1917'
                }}
                className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center hover:opacity-90 transition-opacity"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Live-Computed Stats (Zero Fabricated Numbers) */}
          <div className="md:col-span-4 rounded-2xl p-5 flex flex-col justify-center">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                  {appsCount}
                  <span style={{ color: 'var(--accent-solid)' }}>+</span>
                </p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-helper)' }}>
                  WebApps di galeri
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                  {guidesCount}
                  <span style={{ color: 'var(--accent-solid)' }}>+</span>
                </p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-helper)' }}>
                  Panduan &amp; tips
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                  {upcomingWebinarsCount}
                </p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-helper)' }}>
                  Webinar aktif
                </p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t flex items-center justify-between gap-3" style={{ borderColor: 'var(--border-subtle)' }}>
              <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                Arsitektur Hybrid Supabase + Google Sheets
              </span>
              <span
                style={{ backgroundColor: 'var(--success-soft-bg)', color: 'var(--success-soft-text)' }}
                className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0"
              >
                &lt; 2s Load
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
