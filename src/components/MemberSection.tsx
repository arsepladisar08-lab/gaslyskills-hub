import { safeHttpUrl } from '../lib/safeUrl';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CalendarCheck,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Code2,
  Crown,
  Download,
  ExternalLink,
  Layers,
  LayoutGrid,
  Lock,
  LogIn,
  PlayCircle,
  Rocket,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { buildGoogleCalendarUrl, downloadWebinarIcs } from '../lib/calendarLinks';
import { MEMBER_JOIN_URL } from '../lib/defaultSiteConfig';
import {
  ActiveTab,
  AppShowcaseListItem,
  GuideListItem,
  MemberProfile,
  WebinarListItem
} from '../types/hub';

interface MemberSectionProps {
  user: MemberProfile | null;
  apps: AppShowcaseListItem[];
  guides: GuideListItem[];
  webinars: WebinarListItem[];
  favoriteAppIds: string[];
  favoriteGuideIds: string[];
  registeredWebinarIds: string[];
  onOpenLogin: () => void;
  onToggleAppFav: (appId: string) => void;
  onToggleGuideFav: (guideId: string) => void;
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenGuide: (slug: string) => void;
  onOpenWebinar: (slug: string) => void;
}

const MEMBER_SKILL_GROUPS: Array<{
  stage: string;
  badgeClass: string;
  skills: Array<{ handle: string; role: string; desc: string }>;
}> = [
  {
    stage: '01 · Perencanaan & Kontrak',
    badgeClass: 'bg-accent-cream text-on-accent-cream',
    skills: [
      {
        handle: '@gasly-start',
        role: 'Pemetaan & Audit Ide',
        desc: 'Menentukan rute skill, profil keamanan P1–P4, dan ruang lingkup aplikasi.'
      },
      {
        handle: '@gasly-prd',
        role: 'Dokumen Spesifikasi',
        desc: 'Menghasilkan PRD final, struktur tabel data, dan GASLY_CONTRACT.json.'
      },
      {
        handle: '@gasly-prd-to-uiux',
        role: 'Arsitek Desain UI/UX',
        desc: 'Menyusun DESIGN.md, arah warna, dan prompt siap pakai untuk Google Stitch.'
      }
    ]
  },
  {
    stage: '02 · Pengembangan Full-Stack',
    badgeClass: 'bg-accent-sky/30 text-accent-sky-stroke',
    skills: [
      {
        handle: '@gasly-data',
        role: 'Backend API & Sheets',
        desc: 'Menulis layanan API Google Apps Script, autentikasi, dan proteksi data.'
      },
      {
        handle: '@gasly-ui',
        role: 'Frontend Interaktif',
        desc: 'Membangun antarmuka React/Tailwind mobile-first yang tersambung ke API.'
      },
      {
        handle: '@gasly-pro-api',
        role: 'Koordinator End-to-End',
        desc: 'Menyelaraskan backend dan frontend dalam satu alur kerja tanpa bentrok.'
      }
    ]
  },
  {
    stage: '03 · Rilis, Migrasi & Legacy',
    badgeClass: 'bg-accent-lavender/35 text-accent-lavender-stroke',
    skills: [
      {
        handle: '@gasly-deploy-guide',
        role: 'Panduan Pasang Mandiri',
        desc: 'Membuat panduan instalasi HTML interaktif siap salin untuk tim atau klien.'
      },
      {
        handle: '@gasly-migrate',
        role: 'Upgrade Skema Aman',
        desc: 'Menambah fitur atau kolom baru tanpa merusak data operasional yang berjalan.'
      },
      {
        handle: '@gasly-pro',
        role: 'Mode Monolitik GAS',
        desc: 'Pemeliharaan khusus proyek lama yang berjalan penuh di dalam Apps Script.'
      }
    ]
  }
];

export const MemberSection: React.FC<MemberSectionProps> = ({
  user,
  apps,
  guides,
  webinars,
  favoriteAppIds,
  favoriteGuideIds,
  registeredWebinarIds,
  onOpenLogin,
  onToggleAppFav,
  onToggleGuideFav,
  onNavigateTab,
  onOpenGuide,
  onOpenWebinar
}) => {
  const [tab, setTab] = useState<'favorites' | 'webinars'>('favorites');

  // STATE 1: BELUM LOGIN -> Single CTA "Masuk dengan Google" (tanpa tombol Gabung Member)
  if (!user) {
    return (
      <section className="max-w-4xl mx-auto px-4 lg:px-6 pt-8 pb-12">
        <div className="rounded-2xl border border-border-subtle bg-surface overflow-hidden saas-card">
          <div className="h-2 bg-gradient-to-r from-accent-tangerine via-accent-cream to-accent-sage" />
          <div className="p-8 lg:p-10 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-accent-cream text-on-accent-cream border border-border-subtle flex items-center justify-center shadow-sm">
              <LogIn className="w-6 h-6" aria-hidden="true" />
            </div>
            <h1 className="font-display font-extrabold text-2xl text-text-primary">
              Masuk ke Akun Gaslyskills
            </h1>
            <p className="text-sm text-text-secondary max-w-md mx-auto leading-relaxed">
              Masuk dengan akun Google Anda terlebih dahulu untuk menyimpan favorit lintas perangkat,
              mendaftar webinar 1-klik, atau membuka Dashboard Khusus Member Aktif.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs font-semibold text-text-secondary">
              <span className="px-3 py-1 rounded-full bg-bg-soft border border-border-subtle">
                Sinkron Lintas Perangkat
              </span>
              <span className="px-3 py-1 rounded-full bg-bg-soft border border-border-subtle">
                Daftar Webinar 1-Klik
              </span>
              <span className="px-3 py-1 rounded-full bg-bg-soft border border-border-subtle">
                Aktivasi Member Setelah Login
              </span>
            </div>
            <div className="pt-2">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenLogin}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-colors"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>Masuk dengan Google</span>
              </motion.button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const isActiveMember = user.membership_status === 'ACTIVE';
  const savedApps = apps.filter((a) => favoriteAppIds.includes(a.id));
  const savedGuides = guides.filter((g) => favoriteGuideIds.includes(g.id));
  const myWebinars = webinars.filter((w) => registeredWebinarIds.includes(w.id));
  const totalFavorites = savedApps.length + savedGuides.length;
  const memberAppsCount = apps.filter((a) => a.badge_type === 'MEMBER').length;
  const memberGuidesCount = guides.filter((g) => g.access_level === 'member').length;
  const completedWebinarsCount = webinars.filter((w) => w.status === 'completed').length;

  const initials = user.full_name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <section className="max-w-5xl mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-12 flex flex-col gap-6">
      {/* HEADER PROFIL: Membedakan Tegas Akun Login Gratis vs Dashboard Khusus Member Aktif */}
      <div
        data-guide-target="member-profile"
        data-guide-perch="bottom"
        data-guide-mood="celebrate"
        data-guide-tip={
          isActiveMember
            ? 'Selamat datang di Dashboard Khusus Member Aktif Gaslyskills.'
            : 'Aktifkan keanggotaan Member untuk membuka Dashboard Khusus dan seluruh aset.'
        }
        className="bg-surface border border-border-subtle rounded-3xl overflow-hidden saas-card"
      >
        <div
          className={`h-2 ${
            isActiveMember
              ? 'bg-gradient-to-r from-status-success-text via-accent-tangerine to-accent-lavender'
              : 'bg-gradient-to-r from-accent-tangerine via-accent-cream to-accent-sage'
          }`}
        />
        <div className="p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div
              className={`relative w-16 h-16 shrink-0 rounded-2xl border flex items-center justify-center font-display font-extrabold text-xl shadow-sm ${
                isActiveMember
                  ? 'bg-badge-dark text-on-badge-dark border-badge-dark'
                  : 'bg-accent-cream text-on-accent-cream border-border-subtle'
              }`}
              aria-hidden="true"
            >
              {initials}
              {isActiveMember && (
                <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-status-success-text text-white ring-2 ring-surface flex items-center justify-center">
                  <Crown className="w-3 h-3" />
                </span>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-accent-stroke">
                {isActiveMember ? 'Dashboard Khusus Member Aktif' : 'Halaman Akun Login Gratis'}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display font-extrabold text-xl sm:text-2xl text-text-primary">
                  {user.full_name}
                </h1>
                {isActiveMember ? (
                  <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-status-success-bg text-status-success-text text-xs font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Member Aktif
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    Akun Gratis
                  </span>
                )}
                {user.role === 'ADMIN' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-badge-dark text-on-badge-dark text-[11px] font-bold">
                    <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                    ADMIN
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-text-secondary">{user.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setTab('favorites')}
              className="px-3.5 py-2.5 rounded-xl bg-bg-soft border border-border-subtle/70 hover:border-accent-tangerine/60 flex flex-col items-center transition-colors"
            >
              <span className="font-display font-extrabold text-lg text-text-primary tabular-nums">
                {savedApps.length}
              </span>
              <span className="text-[11px] font-semibold text-text-secondary">WebApps</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('favorites')}
              className="px-3.5 py-2.5 rounded-xl bg-bg-soft border border-border-subtle/70 hover:border-accent-tangerine/60 flex flex-col items-center transition-colors"
            >
              <span className="font-display font-extrabold text-lg text-text-primary tabular-nums">
                {savedGuides.length}
              </span>
              <span className="text-[11px] font-semibold text-text-secondary">Panduan</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('webinars')}
              className="px-3.5 py-2.5 rounded-xl bg-bg-soft border border-border-subtle/70 hover:border-accent-tangerine/60 flex flex-col items-center transition-colors"
            >
              <span className="font-display font-extrabold text-lg text-text-primary tabular-nums">
                {myWebinars.length}
              </span>
              <span className="text-[11px] font-semibold text-text-secondary">Webinar</span>
            </button>
          </div>
        </div>
      </div>

      {/* STATE 2: LOGIN GRATIS (BELUM MEMBER AKTIF) -> KARTU AKTIVASI MEMBER + PRATINJAU TERKUNCI */}
      {!isActiveMember ? (
        <div className="rounded-3xl section-tint-sage border border-border-subtle p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-badge-dark text-on-badge-dark text-xs font-bold">
                <Lock className="w-3.5 h-3.5 text-accent-tangerine" aria-hidden="true" />
                <span>Dashboard Khusus Member Terkunci</span>
              </span>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-text-primary leading-tight">
                Aktifkan Keanggotaan Member untuk Membuka Ruang Kerja Penuh
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                Akun Anda sudah berhasil login dan dapat menyimpan favorit serta mendaftar live
                webinar. Lakukan pembelian akses Member di Lynk.id agar seluruh katalog operasional,
                kode UI Kit, rekaman HD, dan Peta 9 Skill langsung terbuka pada akun ini.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={MEMBER_JOIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-extrabold shadow-md transition-colors"
              >
                <span>Aktifkan Member</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                icon: LayoutGrid,
                title: `${memberAppsCount} WebApp Eksklusif`,
                desc: 'Akses langsung seluruh aplikasi operasional siap pakai'
              },
              {
                icon: Code2,
                title: `${memberGuidesCount} UI Kit & Panduan`,
                desc: 'Salin kode HTML/CSS penuh dan panduan teknis'
              },
              {
                icon: PlayCircle,
                title: `${completedWebinarsCount}+ Arsip Webinar HD`,
                desc: 'Tonton ulang sesi bedah kode kapan saja 24/7'
              },
              {
                icon: Layers,
                title: 'Peta 9 Skill Member',
                desc: 'Alur lengkap eksekusi skill Gaslyskills eksklusif'
              }
            ].map((perk) => (
              <div
                key={perk.title}
                className="rounded-2xl bg-surface/85 border border-border-subtle/90 p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="w-8 h-8 rounded-xl bg-bg-soft text-accent-stroke flex items-center justify-center">
                    <perk.icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <Lock className="w-3.5 h-3.5 text-text-helper" aria-hidden="true" />
                </div>
                <p className="font-display font-bold text-sm text-text-primary">{perk.title}</p>
                <p className="text-xs text-text-secondary leading-snug">{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* STATE 3: DASHBOARD KHUSUS MEMBER AKTIF (LOGIN + MEMBER AKTIF) */
        <div className="space-y-6">
          {/* 4 Kartu Akses Cepat Dashboard Member */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <button
              type="button"
              onClick={() => onNavigateTab('galeri')}
              className="group text-left rounded-2xl bg-surface border border-border-subtle hover:border-accent-tangerine p-4 space-y-2.5 saas-card transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-xl bg-accent-tangerine/20 text-accent-stroke flex items-center justify-center">
                  <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-extrabold text-accent-stroke tabular-nums">
                  {apps.length} Apps
                </span>
              </div>
              <div>
                <p className="font-display font-bold text-sm text-text-primary group-hover:text-accent-stroke transition-colors">
                  Katalog WebApps Penuh
                </p>
                <p className="text-[11px] text-text-secondary">
                  Termasuk {memberAppsCount} aplikasi eksklusif Member
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab('panduan')}
              className="group text-left rounded-2xl bg-surface border border-border-subtle hover:border-accent-tangerine p-4 space-y-2.5 saas-card transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-xl bg-accent-sage/35 text-status-success-text flex items-center justify-center">
                  <Code2 className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-extrabold text-status-success-text tabular-nums">
                  {guides.length} Modul
                </span>
              </div>
              <div>
                <p className="font-display font-bold text-sm text-text-primary group-hover:text-accent-stroke transition-colors">
                  UI Kit &amp; Kode Siap Salin
                </p>
                <p className="text-[11px] text-text-secondary">
                  Semua {memberGuidesCount} modul eksklusif terbuka
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab('webinar')}
              className="group text-left rounded-2xl bg-surface border border-border-subtle hover:border-accent-tangerine p-4 space-y-2.5 saas-card transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-xl bg-accent-sky/30 text-accent-sky-stroke flex items-center justify-center">
                  <PlayCircle className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-extrabold text-accent-sky-stroke tabular-nums">
                  {webinars.length} Sesi
                </span>
              </div>
              <div>
                <p className="font-display font-bold text-sm text-text-primary group-hover:text-accent-stroke transition-colors">
                  Arsip Webinar HD
                </p>
                <p className="text-[11px] text-text-secondary">
                  Putar ulang rekaman &amp; catatan praktik 24/7
                </p>
              </div>
            </button>

            <div className="rounded-2xl bg-badge-dark text-on-badge-dark border border-border-subtle p-4 flex flex-col justify-between gap-2.5">
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-xl bg-white/10 text-accent-tangerine flex items-center justify-center">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
                  AKTIF
                </span>
              </div>
              <div>
                <p className="font-display font-bold text-sm text-white">Status Lisensi Member</p>
                <p className="text-[11px] text-white/75">
                  Seluruh fitur &amp; pembaruan ekosistem aktif
                </p>
              </div>
            </div>
          </div>

          {/* PETA 9 SKILL EKSKLUSIF MEMBER (Dipindahkan dari Beranda Publik) */}
          <div className="rounded-3xl bg-surface border border-border-subtle p-6 sm:p-7 space-y-5 saas-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-accent-stroke">
                  <Rocket className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Eksklusif Dashboard Member</span>
                </span>
                <h2 className="font-display font-extrabold text-lg sm:text-xl text-text-primary">
                  Peta 9 Skill Ekosistem Gaslyskills
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1 rounded-full bg-status-success-bg text-status-success-text text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Terbuka Khusus Member Aktif</span>
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {MEMBER_SKILL_GROUPS.map((group) => (
                <div
                  key={group.stage}
                  className="rounded-2xl bg-bg-soft/75 border border-border-subtle/80 p-4 space-y-3"
                >
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full font-mono text-[10.5px] font-bold ${group.badgeClass}`}
                  >
                    {group.stage}
                  </span>
                  <div className="space-y-2.5">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.handle}
                        className="rounded-xl bg-surface border border-border-subtle/80 p-3 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <code className="font-mono text-xs font-extrabold text-accent-stroke">
                            {skill.handle}
                          </code>
                          <span className="text-[10.5px] font-bold text-text-primary truncate">
                            {skill.role}
                          </span>
                        </div>
                        <p className="text-[11.5px] text-text-secondary leading-snug">
                          {skill.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB FAVORIT & WEBINAR TERDAFTAR (Tersedia untuk Login Gratis & Member Aktif) */}
      <div className="flex flex-col gap-5">
        <div
          role="tablist"
          aria-label="Konten tersimpan akun"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-bg-soft border border-border-subtle/70 self-start"
        >
          {(
            [
              { id: 'favorites', label: 'Favorit Tersimpan', count: totalFavorites },
              { id: 'webinars', label: 'Webinar Terdaftar', count: myWebinars.length }
            ] as const
          ).map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={`relative inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ${
                  active ? 'text-on-accent-tangerine' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="member-tab-pill"
                    transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-accent-tangerine shadow-sm"
                  />
                )}
                <span className="relative z-10">{t.label}</span>
                <span
                  className={`relative z-10 px-1.5 rounded-full font-mono text-[11px] tabular-nums ${
                    active ? 'bg-black/10 text-on-accent-tangerine' : 'bg-surface text-text-helper'
                  }`}
                >
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        {tab === 'favorites' ? (
          totalFavorites === 0 ? (
            <div className="rounded-2xl border border-border-subtle bg-surface p-10 text-center space-y-3 saas-card">
              <Bookmark className="w-6 h-6 text-accent-stroke mx-auto" aria-hidden="true" />
              <p className="font-display font-bold text-base text-text-primary">
                Belum ada favorit tersimpan
              </p>
              <p className="text-sm text-text-secondary max-w-md mx-auto">
                Klik ikon bookmark pada Galeri WebApps atau Direktori Panduan untuk menyimpannya di
                ruang kerja pribadimu.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigateTab('galeri')}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full bg-accent-tangerine text-on-accent-tangerine text-xs font-bold shadow-sm"
                >
                  <span>Jelajahi Galeri</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('panduan')}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full border border-border-subtle bg-bg-soft text-text-primary text-xs font-bold hover:bg-accent-cream"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Buka Panduan</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {savedApps.map((app) => (
                <motion.article
                  key={app.id}
                  whileHover={{ y: -2 }}
                  className="bg-surface border border-border-subtle rounded-2xl p-5 flex flex-col justify-between gap-3 saas-card"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold">
                        WebApp • {app.category}
                      </span>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.85 }}
                        aria-label="Hapus favorit"
                        onClick={() => onToggleAppFav(app.id)}
                        className="w-9 h-9 rounded-full bg-accent-tangerine text-on-accent-tangerine inline-flex items-center justify-center shadow-sm"
                      >
                        <Bookmark className="w-4 h-4 fill-current" aria-hidden="true" />
                      </motion.button>
                    </div>
                    <h3 className="font-display font-bold text-base text-text-primary">
                      {app.badge_type === 'MEMBER' && !isActiveMember
                        ? `WebApp Eksklusif Member (${app.category})`
                        : app.title}
                    </h3>
                    <p className="text-sm text-text-secondary line-clamp-2">
                      {app.badge_type === 'MEMBER' && !isActiveMember
                        ? 'Identitas dan tautan aplikasi ini terkunci hingga status Member Anda aktif.'
                        : app.summary}
                    </p>
                  </div>
                  {app.badge_type === 'MEMBER' && !isActiveMember ? (
                    <a
                      href={MEMBER_JOIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-accent-stroke hover:underline"
                    >
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Aktifkan Member untuk Membuka</span>
                    </a>
                  ) : (
                    <a
                      href={safeHttpUrl(app.app_url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-stroke hover:underline"
                    >
                      <span>Buka Aplikasi</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </motion.article>
              ))}

              {savedGuides.map((g) => (
                <motion.article
                  key={g.id}
                  whileHover={{ y: -2 }}
                  className="bg-surface border border-border-subtle rounded-2xl p-5 flex flex-col justify-between gap-3 saas-card"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-accent-sage text-on-accent-sage text-xs font-bold">
                        {g.guide_type === 'guide' ? 'Panduan' : 'Tips'} • {g.category}
                      </span>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.85 }}
                        aria-label="Hapus favorit panduan"
                        onClick={() => onToggleGuideFav(g.id)}
                        className="w-9 h-9 rounded-full bg-accent-tangerine text-on-accent-tangerine inline-flex items-center justify-center shadow-sm"
                      >
                        <Bookmark className="w-4 h-4 fill-current" aria-hidden="true" />
                      </motion.button>
                    </div>
                    <h3 className="font-display font-bold text-base text-text-primary">{g.title}</h3>
                    <p className="text-sm text-text-secondary line-clamp-2">{g.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenGuide(g.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-stroke hover:underline self-start"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Baca Panduan</span>
                  </button>
                </motion.article>
              ))}
            </div>
          )
        ) : myWebinars.length === 0 ? (
          <div className="rounded-2xl border border-border-subtle bg-surface p-10 text-center space-y-3 saas-card">
            <CalendarCheck className="w-6 h-6 text-accent-stroke mx-auto" aria-hidden="true" />
            <p className="font-display font-bold text-base text-text-primary">
              Belum ada pendaftaran webinar
            </p>
            <p className="text-sm text-text-secondary">
              Buka tab Webinar untuk mendaftar sesi komunitas hanya dengan 1 klik.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigateTab('webinar')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine text-xs font-bold shadow-sm"
              >
                <span>Lihat Jadwal Webinar</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {myWebinars.map((w) => (
              <motion.article
                key={w.id}
                whileHover={{ y: -2 }}
                className="bg-surface border border-border-subtle rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 saas-card"
              >
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-status-success-bg text-status-success-text text-xs font-bold">
                    <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    Terdaftar
                  </span>
                  <h3 className="font-display font-bold text-base text-text-primary">{w.title}</h3>
                  <p className="text-xs text-text-secondary">Pemateri: {w.speaker_name}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenWebinar(w.slug)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-accent-tangerine text-on-accent-tangerine text-xs font-bold shadow-sm"
                  >
                    <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{w.status === 'completed' ? 'Tonton Rekaman' : 'Detail Sesi'}</span>
                  </button>
                  <a
                    href={buildGoogleCalendarUrl(w)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full border border-border-subtle text-xs font-bold hover:bg-bg-soft"
                  >
                    <CalendarPlus className="w-3.5 h-3.5" />
                    Calendar
                  </a>
                  <button
                    type="button"
                    aria-label="Unduh .ics"
                    onClick={() => downloadWebinarIcs(w)}
                    className="w-9 h-9 rounded-full border border-border-subtle inline-flex items-center justify-center hover:bg-bg-soft"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
