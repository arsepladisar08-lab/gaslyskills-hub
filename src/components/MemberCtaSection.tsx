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

interface MemberCtaSectionProps {
  activeTab: ActiveTab;
  user: MemberProfile | null;
  hasActiveMembership: boolean;
  appsCount: number;
  guidesCount: number;
  webinarsCount: number;
  favoriteCount: number;
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenLogin: () => void;
}

export const MemberCtaSection: React.FC<MemberCtaSectionProps> = ({
  activeTab,
  user,
  hasActiveMembership,
  appsCount,
  guidesCount,
  webinarsCount,
  favoriteCount,
  onNavigateTab,
  onOpenLogin
}) => {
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

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-8 lg:pb-12">
      <section
        data-mascot-anchor="home-member"
        data-mascot-side="right"
        data-guide-mood="perched"
        aria-labelledby="member-cta-heading"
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

        {/* 4 Floating White Tilted Member-Pass Tiles */}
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
            id="member-cta-heading"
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
  );
};
