import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Lock,
  Play,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { ActiveTab, MemberProfile } from '../types/hub';
import { BrandLogo } from './BrandLogo';
import { MEMBER_JOIN_URL } from '../lib/defaultSiteConfig';
import { CountUpNumber, MaskedSlideUpText, ScrollRevealBlock } from './MotionEffects';

interface MemberCtaSectionProps {
  activeTab: ActiveTab;
  user: MemberProfile | null;
  hasActiveMembership: boolean;
  appsCount: number;
  guidesCount: number;
  webinarsCount: number;
  favoriteCount: number;
  registeredCount?: number;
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
  registeredCount = 0,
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
    ? 'Masuk dengan Google'
    : activeTab === 'member'
      ? 'Jelajahi Katalog'
      : hasActiveMembership
        ? 'Buka Dashboard Member'
        : 'Buka Halaman Akun';

  const firstName = (user?.full_name || user?.email || 'Member').trim().split(' ')[0];

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-6 pt-4 pb-12 lg:pb-16">
      <ScrollRevealBlock>
        <section
          data-mascot-anchor="home-member"
          data-mascot-side="right"
          data-guide-mood="perched"
          aria-labelledby="member-cta-heading"
          className="rounded-3xl section-tint-sage border border-border-subtle/80 p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center overflow-hidden relative"
        >
          {/* Tekstur Lengkung Geometris Sangat Halus (Senada Palet Editorial) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 420"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.045] dark:opacity-[0.06]"
          >
            <circle cx="140" cy="240" r="190" stroke="var(--text-primary)" strokeWidth="42" />
            <circle cx="870" cy="180" r="205" stroke="var(--text-primary)" strokeWidth="42" />
          </svg>

          {/* Kolom Kiri: Copy Editorial + Status Keanggotaan + CTA Utama */}
          <div className="lg:col-span-6 space-y-5 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold">
              {user ? (
                <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>
                {user
                  ? `Ruang Member Anda · ${hasActiveMembership ? 'Akses Aktif' : 'Menunggu Aktivasi'}`
                  : 'Keanggotaan Gaslyskills'}
              </span>
            </span>

            <h2
              id="member-cta-heading"
              className="font-display font-extrabold text-2xl sm:text-3xl text-text-primary tracking-[-0.025em] leading-tight"
            >
              <MaskedSlideUpText>
                {user ? (
                  <>Selamat datang kembali, {firstName}</>
                ) : (
                  <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>Buka Seluruh Katalog WebApps, UI Kit &amp; Arsip</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-surface border border-border-subtle shadow-sm align-middle"
                    >
                      <BrandLogo size={20} className="w-5 h-5 rounded" />
                    </span>
                    <span>Gaslyskills</span>
                  </span>
                )}
              </MaskedSlideUpText>
            </h2>

            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed max-w-lg">
              {user
                ? `Anda memiliki ${favoriteCount} favorit tersimpan dan ${registeredCount} webinar terdaftar yang tersinkron rapi di ruang Member.`
                : 'Masuk dengan satu akun Google untuk menyimpan favorit lintas perangkat, mendaftar webinar 1-klik, dan membuka seluruh konten eksklusif Member.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handlePrimaryCta}
                className="group inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                {!user && <Lock className="w-4 h-4" aria-hidden="true" />}
                <span>{primaryCtaLabel}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              {user && !hasActiveMembership && (
                <a
                  href={MEMBER_JOIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[46px] px-5 rounded-full bg-surface/90 hover:bg-surface border border-border-subtle text-text-primary text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Aktifkan Member</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Kolom Kanan: Bento Kartu Bertumpuk Hibrida (Visual v24 + Data Real Dinamis) */}
          <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[264px] flex items-center justify-center">
            <div className="relative w-full max-w-[420px] h-[240px] sm:h-[260px]">
              {/* Kartu Kiri Atas: Favorit Sinkron */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-0 top-0 w-[56%] rounded-2xl bg-surface border border-border-subtle p-3.5 shadow-md -rotate-3 transition-transform duration-300 hover:rotate-0 hover:z-30"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-7 h-7 rounded-lg bg-accent-tangerine/20 text-accent-stroke flex items-center justify-center shrink-0">
                    <Bookmark className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-text-primary leading-tight truncate">
                      Favorit Sinkron
                    </p>
                    <p className="text-[10px] font-mono font-semibold text-text-helper tabular-nums truncate">
                      {user ? `${favoriteCount} tersimpan` : 'Lintas perangkat'}
                    </p>
                  </div>
                </div>
                <div className="h-1.5 w-full rounded-full bg-bg-soft overflow-hidden">
                  <div className="w-3/4 h-full rounded-full bg-accent-tangerine/75" />
                </div>
              </motion.div>

              {/* Kartu Kanan Bawah: Arsip Video HD */}
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
                className="absolute right-0 bottom-0 w-[58%] rounded-2xl bg-[#161B2E] text-white border border-slate-700/80 p-3.5 shadow-lg rotate-3 transition-transform duration-300 hover:rotate-0 hover:z-30"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-sky-300">
                    <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                    Arsip Video HD
                  </span>
                  <span className="font-mono text-[9.5px] text-slate-300 tabular-nums">
                    {webinarsCount}+ sesi · 24/7
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                  <div className="w-2/3 h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400" />
                </div>
              </motion.div>

              {/* Kartu Tengah Utama: Gaslyskills Hub Pass */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] rounded-2xl bg-surface border border-border-subtle p-4 shadow-xl z-20 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-bg-soft border border-border-subtle flex items-center justify-center shrink-0">
                      <BrandLogo size={24} className="w-6 h-6 rounded-md" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-text-primary leading-tight truncate">
                        Akses Penuh Member
                      </p>
                      <p className="text-[10px] font-mono text-text-helper truncate">
                        Gaslyskills Hub Pass
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent-mint text-on-accent-mint text-[10px] font-bold shrink-0">
                    <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                    <span>{hasActiveMembership ? 'Aktif' : '1-Klik'}</span>
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1.5 pt-1 text-center">
                  <div className="rounded-xl bg-bg-soft py-2 px-1">
                    <p className="font-display font-extrabold text-sm text-text-primary tabular-nums">
                      <CountUpNumber value={appsCount} suffix="+" />
                    </p>
                    <p className="text-[9.5px] font-semibold text-text-helper">WebApps</p>
                  </div>
                  <div className="rounded-xl bg-bg-soft py-2 px-1">
                    <p className="font-display font-extrabold text-sm text-text-primary tabular-nums">
                      <CountUpNumber value={guidesCount} suffix="+" />
                    </p>
                    <p className="text-[9.5px] font-semibold text-text-helper">UI Kit</p>
                  </div>
                  <div className="rounded-xl bg-bg-soft py-2 px-1">
                    <p className="font-display font-extrabold text-sm text-text-primary tabular-nums">
                      <CountUpNumber value={webinarsCount} suffix="+" />
                    </p>
                    <p className="text-[9.5px] font-semibold text-text-helper">Webinar</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollRevealBlock>
    </div>
  );
};
