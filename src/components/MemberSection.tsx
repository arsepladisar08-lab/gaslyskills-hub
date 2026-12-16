import React, { useState } from 'react';
import {
  Bookmark,
  CalendarCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  LogIn
} from 'lucide-react';
import {
  AppShowcaseDetail,
  GuideDetail,
  MemberProfile,
  WebinarListItem
} from '../types/hub';

interface MemberSectionProps {
  user: MemberProfile | null;
  apps: AppShowcaseDetail[];
  guides: GuideDetail[];
  webinars: WebinarListItem[];
  favoriteAppIds: string[];
  favoriteGuideIds: string[];
  registeredWebinarIds: string[];
  onOpenLogin: () => void;
  onToggleAppFav: (appId: string) => void;
  onToggleGuideFav: (guideId: string) => void;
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
  onToggleGuideFav
}) => {
  const [tab, setTab] = useState<'favorites' | 'webinars'>('favorites');

  if (!user) {
    return (
      <section className="max-w-4xl mx-auto px-4 lg:px-6 pt-8 pb-12">
        <div className="rounded-2xl border border-border-subtle bg-surface p-8 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-accent-cream text-on-accent-cream flex items-center justify-center">
            <LogIn className="w-6 h-6" aria-hidden="true" />
          </div>
          <h1 className="font-display font-extrabold text-2xl text-text-primary">
            Masuk ke Area Member
          </h1>
          <p className="text-sm text-text-secondary max-w-md mx-auto">
            Gunakan akun Google Anda untuk melihat WebApp dan panduan favorit yang tersimpan, serta
            status pendaftaran webinar komunitas.
          </p>
          <button
            type="button"
            onClick={onOpenLogin}
            className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            <span>Masuk dengan Google</span>
          </button>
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
    <section className="max-w-4xl mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-10 flex flex-col gap-6">
      {/* Profile Card 1:1 Stitch */}
      <div
        data-guide-target="member-profile"
        data-guide-perch="bottom"
        data-guide-mood="celebrate"
        data-guide-tip="Semua WebApp favorit dan webinar terdaftarmu ada di sini."
        className="bg-surface border border-border-subtle rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 shrink-0 rounded-full bg-accent-cream text-on-accent-cream border border-border-subtle flex items-center justify-center font-display font-extrabold text-xl"
            aria-hidden="true"
          >
            {initials}
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display font-bold text-lg text-text-primary">{user.full_name}</h1>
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
            </div>
            <p className="text-sm text-text-secondary">
              {user.email} • Peran: {user.role}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-bg-soft text-on-bg-soft flex flex-col items-center min-w-[82px]">
            <span className="font-display font-bold text-base text-text-primary tabular-nums">
              {totalFavorites}
            </span>
            <span className="text-xs font-semibold text-text-secondary">Favorit</span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-bg-soft text-on-bg-soft flex flex-col items-center min-w-[82px]">
            <span className="font-display font-bold text-base text-text-primary tabular-nums">
              {myWebinars.length}
            </span>
            <span className="text-xs font-semibold text-text-secondary">Webinar</span>
          </div>
        </div>
      </div>

      {/* Tabs 1:1 Stitch */}
      <div className="flex flex-col gap-5">
        <div
          role="tablist"
          aria-label="Konten member"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-bg-soft self-start"
        >
          <button
            role="tab"
            type="button"
            aria-selected={tab === 'favorites'}
            onClick={() => setTab('favorites')}
            className={`inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
              tab === 'favorites'
                ? 'bg-accent-tangerine text-on-accent-tangerine'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Favorit Tersimpan
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={tab === 'webinars'}
            onClick={() => setTab('webinars')}
            className={`inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
              tab === 'webinars'
                ? 'bg-accent-tangerine text-on-accent-tangerine'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Webinar Terdaftar
          </button>
        </div>

        {tab === 'favorites' ? (
          totalFavorites === 0 ? (
            <div className="rounded-2xl border border-border-subtle bg-bg-soft p-8 text-center">
              <p className="text-sm text-text-secondary">
                Belum ada WebApp atau panduan yang disimpan. Klik ikon bookmark pada galeri atau
                direktori panduan untuk menyimpannya di sini.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {savedApps.map((app) => (
                <article
                  key={app.id}
                  className="bg-surface border border-border-subtle rounded-2xl p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold">
                        WebApp • {app.category}
                      </span>
                      <button
                        type="button"
                        aria-label="Hapus favorit"
                        onClick={() => onToggleAppFav(app.id)}
                        className="w-9 h-9 rounded-full bg-accent-tangerine text-on-accent-tangerine inline-flex items-center justify-center"
                      >
                        <Bookmark className="w-4 h-4 fill-current" aria-hidden="true" />
                      </button>
                    </div>
                    <h2 className="font-display font-bold text-base text-text-primary">{app.title}</h2>
                    <p className="text-sm text-text-secondary line-clamp-2">{app.summary}</p>
                  </div>
                  <a
                    href={app.app_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-text-primary hover:underline"
                  >
                    <span>Buka Aplikasi</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </article>
              ))}

              {savedGuides.map((g) => (
                <article
                  key={g.id}
                  className="bg-surface border border-border-subtle rounded-2xl p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-accent-sage text-on-accent-sage text-xs font-bold">
                        {g.guide_type === 'guide' ? 'Panduan' : 'Tips'}
                      </span>
                      <button
                        type="button"
                        aria-label="Hapus favorit panduan"
                        onClick={() => onToggleGuideFav(g.id)}
                        className="w-9 h-9 rounded-full bg-accent-tangerine text-on-accent-tangerine inline-flex items-center justify-center"
                      >
                        <Bookmark className="w-4 h-4 fill-current" aria-hidden="true" />
                      </button>
                    </div>
                    <h2 className="font-display font-bold text-base text-text-primary">{g.title}</h2>
                    <p className="text-sm text-text-secondary line-clamp-2">{g.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          )
        ) : myWebinars.length === 0 ? (
          <div className="rounded-2xl border border-border-subtle bg-bg-soft p-8 text-center">
            <p className="text-sm text-text-secondary">
              Anda belum mendaftar webinar apa pun. Buka tab Webinar untuk mendaftar 1-klik.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {myWebinars.map((w) => (
              <article
                key={w.id}
                className="bg-surface border border-border-subtle rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-status-success-bg text-status-success-text text-xs font-bold">
                    <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    Terdaftar
                  </span>
                  <h2 className="font-display font-bold text-base text-text-primary">{w.title}</h2>
                  <p className="text-xs text-text-secondary">Pemateri: {w.speaker_name}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
