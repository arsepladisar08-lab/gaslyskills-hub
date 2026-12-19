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
  Download,
  ExternalLink,
  LogIn,
  PlayCircle,
  ShieldCheck
} from 'lucide-react';
import { buildGoogleCalendarUrl, downloadWebinarIcs } from '../lib/calendarLinks';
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
              Masuk ke Area Member Gaslyskills
            </h1>
            <p className="text-sm text-text-secondary max-w-md mx-auto leading-relaxed">
              Gunakan akun Google Anda untuk menyinkronkan WebApp &amp; panduan favorit, membuka
              konten eksklusif, dan memantau pendaftaran webinar komunitas.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs font-semibold text-text-secondary">
              <span className="px-3 py-1 rounded-full bg-bg-soft border border-border-subtle">
                Sinkron Lintas Perangkat
              </span>
              <span className="px-3 py-1 rounded-full bg-bg-soft border border-border-subtle">
                Daftar Webinar 1-Klik
              </span>
              <span className="px-3 py-1 rounded-full bg-bg-soft border border-border-subtle">
                Dilindungi RLS Supabase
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

  const savedApps = apps.filter((a) => favoriteAppIds.includes(a.id));
  const savedGuides = guides.filter((g) => favoriteGuideIds.includes(g.id));
  const myWebinars = webinars.filter((w) => registeredWebinarIds.includes(w.id));
  const totalFavorites = savedApps.length + savedGuides.length;
  const initials = user.full_name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <section className="max-w-4xl mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-12 flex flex-col gap-6">
      {/* SaaS Account Profile Card */}
      <div
        data-guide-target="member-profile"
        data-guide-perch="bottom"
        data-guide-mood="celebrate"
        data-guide-tip="Semua WebApp favorit dan webinar terdaftarmu ada di sini."
        className="bg-surface border border-border-subtle rounded-2xl overflow-hidden saas-card"
      >
        <div className="h-2 bg-gradient-to-r from-accent-tangerine via-accent-cream to-accent-sage" />
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div
              className="relative w-16 h-16 shrink-0 rounded-2xl bg-accent-cream text-on-accent-cream border border-border-subtle flex items-center justify-center font-display font-extrabold text-xl shadow-sm"
              aria-hidden="true"
            >
              {initials}
              {user.membership_status === 'ACTIVE' && (
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-status-success-text ring-2 ring-surface" />
              )}
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display font-extrabold text-xl text-text-primary">
                  {user.full_name}
                </h1>
                {user.membership_status === 'ACTIVE' ? (
                  <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-status-success-bg text-status-success-text text-xs font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Member Aktif
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    Menunggu Verifikasi
                  </span>
                )}
                {user.role === 'ADMIN' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-badge-dark text-on-badge-dark text-[11px] font-bold">
                    <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                    ADMIN
                  </span>
                )}
              </div>
              <p className="text-sm text-text-secondary">{user.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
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

      {/* Sliding Tabs */}
      <div className="flex flex-col gap-5">
        <div
          role="tablist"
          aria-label="Konten member"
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
                    <h2 className="font-display font-bold text-base text-text-primary">
                      {app.badge_type === 'MEMBER' && user.membership_status !== 'ACTIVE'
                        ? `WebApp Eksklusif Member (${app.category})`
                        : app.title}
                    </h2>
                    <p className="text-sm text-text-secondary line-clamp-2">
                      {app.badge_type === 'MEMBER' && user.membership_status !== 'ACTIVE'
                        ? 'Identitas dan tautan aplikasi ini terkunci hingga status Member Anda aktif.'
                        : app.summary}
                    </p>
                  </div>
                  {app.badge_type === 'MEMBER' && user.membership_status !== 'ACTIVE' ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-text-helper">
                      Terkunci · Aktivasi Member Aktif
                    </span>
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
                    <h2 className="font-display font-bold text-base text-text-primary">
                      {g.title}
                    </h2>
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
                  <h2 className="font-display font-bold text-base text-text-primary">{w.title}</h2>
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
