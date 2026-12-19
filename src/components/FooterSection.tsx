import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Layers,
  Lock,
  Play,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { ActiveTab, MemberProfile } from '../types/hub';
import { BrandLogo } from './BrandLogo';

interface FooterSectionProps {
  activeTab: ActiveTab;
  user: MemberProfile | null;
  hasActiveMembership: boolean;
  appsCount: number;
  guidesCount: number;
  webinarsCount: number;
  favoriteCount: number;
  registeredCount: number;
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenLogin: () => void;
  onOpenCommandPalette: () => void;
  onOpenShortcuts: () => void;
}

const TelegramIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M21.944 4.667a1.5 1.5 0 0 0-1.6-.255L3.13 11.46a1.45 1.45 0 0 0 .088 2.712l4.26 1.464 1.612 5.06a1.1 1.1 0 0 0 1.84.42l2.45-2.502 4.355 3.195a1.5 1.5 0 0 0 2.345-.906l2.31-14.69a1.5 1.5 0 0 0-.446-1.546ZM18.42 7.89l-7.95 7.21a.6.6 0 0 0-.183.33l-.45 2.41-.995-3.123a.6.6 0 0 1 .258-.696l9.02-5.73c.35-.222.642.26.3.599Z" />
  </svg>
);

const XSocialIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M6.94 8.5a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44ZM5.4 9.96h3.08V19.5H5.4V9.96Zm5.01 0h2.95v1.31h.04c.41-.78 1.42-1.6 2.92-1.6 3.12 0 3.7 2.05 3.7 4.72v5.11h-3.08v-4.53c0-1.08-.02-2.47-1.5-2.47-1.51 0-1.74 1.18-1.74 2.39v4.61h-3.08V9.96Z" />
  </svg>
);

export const FooterSection: React.FC<FooterSectionProps> = ({
  activeTab,
  user,
  hasActiveMembership,
  appsCount,
  guidesCount,
  webinarsCount,
  favoriteCount,
  onNavigateTab,
  onOpenLogin,
  onOpenCommandPalette,
  onOpenShortcuts
}) => {
  const handleScrollToWorkflow = () => {
    if (activeTab !== 'beranda') {
      onNavigateTab('beranda');
      window.setTimeout(() => {
        document.getElementById('alur-kerja-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 140);
      return;
    }
    document.getElementById('alur-kerja-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePrimaryCta = () => {
    if (!user) {
      onOpenLogin();
      return;
    }
    if (activeTab === 'member') {
      onNavigateTab('galeri');
      return;
    }
    onNavigateTab('member');
  };

  const primaryCtaLabel = !user
    ? 'Masuk Akun Member'
    : activeTab === 'member'
      ? 'Jelajahi Katalog'
      : 'Buka Area Member';

  const firstName = (user?.full_name || user?.email || 'Member').trim().split(' ')[0];
  const currentYear = new Date().getFullYear();

  return (
    <footer
      data-mascot-anchor="footer"
      data-mascot-side="left"
      className="relative bg-surface dark:bg-bg-base overflow-x-clip transition-colors duration-200"
    >
      {/* Top Soft Transition Band Behind Floating CTA Banner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[136px] sm:h-[168px] lg:h-[196px] bg-bg-soft/80 dark:bg-bg-soft/35 rounded-b-[28px] sm:rounded-b-[40px] border-b border-border-subtle/60"
      />

      {/* Unified Floating Vibrant Member & Ecosystem CTA Banner */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-5 sm:pt-8">
        <section
          aria-labelledby="footer-member-cta-heading"
          className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] px-5 py-11 sm:px-10 sm:py-14 lg:px-14 lg:py-16 text-center text-white ring-1 ring-white/25 shadow-[0_26px_58px_-18px_rgba(37,104,255,0.44)] dark:shadow-[0_28px_64px_-16px_rgba(0,0,0,0.65)]"
          style={{
            background:
              'radial-gradient(118% 112% at 50% -14%, #31CEFF 0%, #1E88FF 42%, #3B5BFF 76%, #5A4EF5 100%)'
          }}
        >
          {/* Subtle Oversized Geometric Arcs Texture inside Card */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 420"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09]"
          >
            <circle cx="170" cy="230" r="195" stroke="#FFFFFF" strokeWidth="56" />
            <circle cx="835" cy="195" r="205" stroke="#FFFFFF" strokeWidth="56" />
            <path
              d="M365 230C425 130 575 130 635 230"
              stroke="#FFFFFF"
              strokeWidth="44"
              strokeLinecap="round"
            />
          </svg>

          {/* 4 Floating White Tilted Member-Pass Tiles (Compact Squircles on Mobile/Tablet, Rich Mini Pass Chips on Desktop) */}
          <div className="pointer-events-none" aria-hidden="true">
            {/* Top-Left: Favorit Sinkron */}
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [-10, -7, -10] }}
              transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-3.5 left-3.5 sm:top-7 sm:left-7 lg:top-8 lg:left-7 w-9 h-9 sm:w-12 sm:h-12 lg:w-auto lg:h-auto lg:px-3 lg:py-2.5 rounded-[11px] sm:rounded-[15px] lg:rounded-[16px] bg-white shadow-[0_14px_28px_-6px_rgba(15,23,42,0.28)] flex items-center justify-center lg:gap-2.5 text-left"
            >
              <span className="lg:w-8 lg:h-8 lg:rounded-xl lg:bg-[#EFF6FF] inline-flex items-center justify-center shrink-0 text-[#2563EB]">
                <Bookmark className="w-4 h-4 sm:w-5 sm:h-5 lg:w-4 lg:h-4 fill-current" />
              </span>
              <span className="hidden lg:block leading-tight pr-0.5">
                <span className="block text-[11px] font-extrabold text-[#18181B] whitespace-nowrap">
                  Favorit Sinkron
                </span>
                <span className="block text-[10px] font-semibold text-[#52525B] whitespace-nowrap tabular-nums">
                  {user ? `${favoriteCount} tersimpan` : 'Lintas perangkat'}
                </span>
              </span>
            </motion.div>

            {/* Top-Right: Arsip Video HD */}
            <motion.div
              animate={{ y: [0, 6, 0], rotate: [10, 7, 10] }}
              transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
              className="absolute top-3.5 right-3.5 sm:top-7 sm:right-7 lg:top-8 lg:right-7 w-9 h-9 sm:w-12 sm:h-12 lg:w-auto lg:h-auto lg:px-3 lg:py-2.5 rounded-[11px] sm:rounded-[15px] lg:rounded-[16px] bg-white shadow-[0_14px_28px_-6px_rgba(15,23,42,0.28)] flex items-center justify-center lg:gap-2.5 text-left"
            >
              <span className="lg:w-8 lg:h-8 lg:rounded-xl lg:bg-[#161B2E] inline-flex items-center justify-center shrink-0 text-[#2563EB] lg:text-[#38BDF8]">
                <Play className="w-4 h-4 sm:w-5 sm:h-5 lg:w-4 lg:h-4 fill-current" />
              </span>
              <span className="hidden lg:block leading-tight pr-0.5">
                <span className="block text-[11px] font-extrabold text-[#18181B] whitespace-nowrap">
                  Arsip Video HD
                </span>
                <span className="block text-[10px] font-semibold text-[#52525B] whitespace-nowrap tabular-nums">
                  {webinarsCount}+ sesi · 24/7
                </span>
              </span>
            </motion.div>

            {/* Bottom-Left: Katalog WebApps & UI Kit */}
            <motion.div
              animate={{ y: [0, 6, 0], rotate: [-8, -5, -8] }}
              transition={{ duration: 6.1, repeat: Infinity, ease: 'easeInOut', delay: 0.45 }}
              className="absolute bottom-3.5 left-3.5 sm:bottom-7 sm:left-7 lg:bottom-8 lg:left-8 w-9 h-9 sm:w-12 sm:h-12 lg:w-auto lg:h-auto lg:px-3 lg:py-2.5 rounded-[11px] sm:rounded-[15px] lg:rounded-[16px] bg-white shadow-[0_14px_28px_-6px_rgba(15,23,42,0.28)] flex items-center justify-center lg:gap-2.5 text-left"
            >
              <span className="lg:w-8 lg:h-8 lg:rounded-xl lg:bg-[#EFF6FF] inline-flex items-center justify-center shrink-0 text-[#1D4ED8]">
                <Layers className="w-4 h-4 sm:w-5 sm:h-5 lg:w-4 lg:h-4" />
              </span>
              <span className="hidden lg:block leading-tight pr-0.5">
                <span className="block text-[11px] font-extrabold text-[#18181B] whitespace-nowrap tabular-nums">
                  {appsCount}+ WebApps
                </span>
                <span className="block text-[10px] font-semibold text-[#52525B] whitespace-nowrap tabular-nums">
                  {guidesCount}+ UI Kit &amp; Panduan
                </span>
              </span>
            </motion.div>

            {/* Bottom-Right: Gaslyskills Hub Pass */}
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [8, 5, 8] }}
              transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute bottom-3.5 right-3.5 sm:bottom-7 sm:right-7 lg:bottom-8 lg:right-8 w-9 h-9 sm:w-12 sm:h-12 lg:w-auto lg:h-auto lg:px-3 lg:py-2.5 rounded-[11px] sm:rounded-[15px] lg:rounded-[16px] bg-white shadow-[0_14px_28px_-6px_rgba(15,23,42,0.28)] flex items-center justify-center lg:gap-2.5 text-left"
            >
              <span className="lg:w-8 lg:h-8 lg:rounded-xl lg:bg-[#ECFDF5] inline-flex items-center justify-center shrink-0 text-[#16A34A]">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 lg:w-4 lg:h-4" />
              </span>
              <span className="hidden lg:block leading-tight pr-0.5">
                <span className="block text-[11px] font-extrabold text-[#18181B] whitespace-nowrap">
                  Hub Pass
                </span>
                <span className="block text-[10px] font-semibold text-[#52525B] whitespace-nowrap">
                  {hasActiveMembership ? 'Akses Penuh' : 'Daftar 1-Klik'}
                </span>
              </span>
            </motion.div>
          </div>

          {/* Center Unified Member & Ecosystem Content */}
          <div className="relative z-10 max-w-xl mx-auto px-3 sm:px-6">
            {/* Top Glass Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-[11px] sm:text-xs font-semibold text-white/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
              <span className="w-4 h-4 rounded-full bg-[#22C55E]/25 text-[#DCFCE7] inline-flex items-center justify-center shrink-0">
                {user ? (
                  <UserCheck className="w-2.5 h-2.5" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="w-2.5 h-2.5" aria-hidden="true" />
                )}
              </span>
              <span className="whitespace-nowrap">
                {user
                  ? `Ruang Member Anda · ${hasActiveMembership ? 'Akses Aktif' : 'Menunggu Aktivasi'}`
                  : 'Keanggotaan Gaslyskills'}
              </span>
            </div>

            {/* Headline with Inline Brand Squircle Tile */}
            <h2
              id="footer-member-cta-heading"
              className="mt-4 sm:mt-5 font-display font-extrabold tracking-[-0.035em] leading-[1.12] text-[clamp(1.5rem,4.3vw,2.95rem)] text-white"
            >
              <span className="block">
                {user ? `Selamat Datang Kembali, ${firstName}` : 'Buka Seluruh Katalog'}
              </span>
              <span className="mt-1 inline-flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3 gap-y-1.5">
                <span>{user ? 'di Ruang' : 'Bersama'}</span>
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-8 h-8 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-xl sm:rounded-[14px] bg-white/20 border border-white/35 shadow-[0_10px_22px_-6px_rgba(15,23,42,0.34),inset_0_1px_0_rgba(255,255,255,0.42)] align-middle"
                >
                  <BrandLogo size={28} className="w-5 h-5 sm:w-7 sm:h-7 lg:w-8 lg:h-8 rounded-lg" />
                </span>
                <span>Gaslyskills</span>
              </span>
            </h2>

            {/* Glossy Dark Pill CTA Button */}
            <div className="mt-6 sm:mt-7 flex justify-center">
              <button
                type="button"
                onClick={handlePrimaryCta}
                className="group inline-flex items-center gap-2.5 px-6 py-2.5 min-h-[46px] rounded-full bg-[#151722] hover:bg-[#1E2131] text-white text-xs sm:text-sm font-semibold border border-white/20 shadow-[0_14px_30px_-6px_rgba(10,14,32,0.58),inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
              >
                {!user && <Lock className="w-3.5 h-3.5 text-white/80" aria-hidden="true" />}
                <span>{primaryCtaLabel}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-white/75 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Main Structured Footer Body */}
      <div className="max-w-6xl mx-auto px-4 lg:px-6">
        {/* Row 1: Brand Wordmark + Social Media Icons */}
        <div className="pt-10 sm:pt-12 pb-6 sm:pb-7 border-b border-border-subtle/75 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigateTab('beranda')}
            className="inline-flex items-center gap-2.5 w-fit text-left group"
          >
            <BrandLogo
              size={28}
              className="rounded-lg shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <span className="font-display font-extrabold text-xl sm:text-[23px] tracking-[-0.045em] text-text-primary leading-none">
              gaslyskills
              <span className="text-[11px] font-bold text-text-helper align-super ml-0.5">
                .hub
              </span>
            </span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-text-secondary whitespace-nowrap">
              Social Media
            </span>
            <div className="flex items-center gap-2">
              <a
                href="https://x.com/gaslyskills"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gaslyskills di X"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-[10px] border border-border-subtle bg-surface hover:bg-bg-soft hover:border-text-helper/45 text-text-secondary hover:text-text-primary transition-colors inline-flex items-center justify-center"
              >
                <XSocialIcon />
              </a>
              <a
                href="https://instagram.com/gaslyskills"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gaslyskills di Instagram"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-[10px] border border-border-subtle bg-surface hover:bg-bg-soft hover:border-text-helper/45 text-text-secondary hover:text-text-primary transition-colors inline-flex items-center justify-center"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://linkedin.com/company/gaslyskills"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gaslyskills di LinkedIn"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-[10px] border border-border-subtle bg-surface hover:bg-bg-soft hover:border-text-helper/45 text-text-secondary hover:text-text-primary transition-colors inline-flex items-center justify-center"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Row 2: Reach Out Card (Left) + 3 Navigation Columns (Right) */}
        <div className="pt-8 sm:pt-10 pb-8 sm:pb-12 flex flex-col md:flex-row md:items-start justify-between gap-10 lg:gap-16">
          {/* Left: Reach Out / Telegram Contact Card */}
          <div className="w-full md:w-[300px] lg:w-[320px] shrink-0 space-y-3">
            <p className="text-xs font-bold text-text-primary tracking-[-0.01em]">
              Hubungi kami
            </p>
            <a
              href="https://t.me/gaslyskills"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-[#EEF7FF] dark:bg-[#24A1DE]/12 border border-[#D4E9FC] dark:border-[#38BDF8]/25 hover:border-[#7CC4FA] dark:hover:border-[#38BDF8]/50 hover:shadow-[0_10px_24px_-12px_rgba(36,161,222,0.35)] transition-all duration-200"
            >
              <span className="w-10 h-10 rounded-full bg-[#24A1DE] text-white inline-flex items-center justify-center shrink-0 shadow-[0_6px_14px_-4px_rgba(36,161,222,0.55)] transition-transform duration-200 group-hover:scale-105">
                <TelegramIcon className="w-5 h-5 -ml-0.5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-bold text-[#14263C] dark:text-text-primary leading-snug">
                  Hubungi kami di Telegram
                </span>
                <span className="block text-[11px] sm:text-xs text-[#4B6B8A] dark:text-text-secondary mt-0.5 leading-snug">
                  Tim kami siap membalas dalam 24 jam
                </span>
              </span>
            </a>
          </div>

          {/* Right: 3 Structured Link Columns */}
          <nav
            aria-label="Navigasi footer"
            className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-8 lg:gap-x-14 flex-1 md:max-w-[540px]"
          >
            {/* Column 1: Ekosistem */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-text-primary tracking-[-0.01em]">Ekosistem</p>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('galeri')}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Galeri WebApps
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('panduan')}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Panduan &amp; UI Kit
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('webinar')}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Webinar Komunitas
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Eksplorasi */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-text-primary tracking-[-0.01em]">Eksplorasi</p>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={handleScrollToWorkflow}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Alur Kerja
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('member')}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Area Member
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCommandPalette}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Pencarian Cepat
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Bantuan */}
            <div className="col-span-2 sm:col-span-1 space-y-3">
              <p className="text-xs font-bold text-text-primary tracking-[-0.01em]">Bantuan</p>
              <ul className="flex flex-wrap sm:block gap-x-6 gap-y-2 sm:space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={onOpenShortcuts}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Pintasan Keyboard
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('privacy')}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Kebijakan Privasi
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigateTab(
                        user ? (user.role === 'ADMIN' ? 'admin' : 'member') : 'masuk'
                      )
                    }
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    {user ? (user.role === 'ADMIN' ? 'Panel Admin' : 'Profil Member') : 'Masuk Akun'}
                  </button>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Row 3: Oversized Soft-Faded Brand Wordmark */}
        <div
          aria-hidden="true"
          className="pt-2 pb-1 sm:pt-4 sm:pb-2 select-none pointer-events-none overflow-hidden text-center"
        >
          <p className="font-display font-extrabold tracking-[-0.055em] leading-[0.84] text-[clamp(3.1rem,15.5vw,11.2rem)] bg-gradient-to-b from-text-primary/[0.085] via-text-primary/[0.04] to-transparent dark:from-white/[0.09] dark:via-white/[0.035] dark:to-transparent bg-clip-text text-transparent whitespace-nowrap">
            gaslyskills
          </p>
        </div>

        {/* Row 4: Bottom Legal & Colophon Bar */}
        <div className="border-t border-border-subtle/70 pt-5 pb-8 lg:pb-10 flex items-center justify-center sm:justify-start text-[11px] sm:text-xs text-text-helper">
          <span>© {currentYear} Gaslyskills Hub. Seluruh hak cipta dilindungi.</span>
        </div>
      </div>
    </footer>
  );
};
