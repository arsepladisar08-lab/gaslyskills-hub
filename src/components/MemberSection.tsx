import React from 'react';
import { Bookmark, Calendar, CheckCircle2, ExternalLink, LogIn, ShieldCheck, User } from 'lucide-react';
import { AppShowcaseDetail, GuideDetail, MemberProfile, WebinarListItem } from '../types/hub';

interface MemberSectionProps {
  user: MemberProfile | null;
  apps: AppShowcaseDetail[];
  guides: GuideDetail[];
  webinars: WebinarListItem[];
  favoriteAppIds: string[];
  favoriteGuideIds: string[];
  registeredWebinarIds: string[];
  onOpenLogin: () => void;
  onToggleAppFav: (id: string) => void;
  onToggleGuideFav: (id: string) => void;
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
  if (!user) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        <div
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          className="rounded-2xl border p-8 text-center space-y-4 shadow-sm"
        >
          <div
            style={{ backgroundColor: 'var(--accent-warm-soft)', color: 'var(--accent-solid)' }}
            className="w-14 h-14 rounded-full mx-auto flex items-center justify-center"
          >
            <User className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-bold">Area Member Gaslyskills</h2>
          <p className="text-sm max-w-md mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Masuk dengan akun Google Anda untuk menyimpan WebApp dan panduan favorit, mendaftar webinar 1-klik, serta membuka materi eksklusif member.
          </p>
          <button
            type="button"
            onClick={onOpenLogin}
            style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-text-on-solid)' }}
            className="min-h-[44px] px-6 rounded-full text-sm font-semibold inline-flex items-center gap-2"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            Masuk dengan Google
          </button>
        </div>
      </section>
    );
  }

  const favApps = apps.filter((a) => favoriteAppIds.includes(a.id));
  const favGuides = guides.filter((g) => favoriteGuideIds.includes(g.id));
  const myWebinars = webinars.filter((w) => registeredWebinarIds.includes(w.id));
  const isActiveMember = user.membership_status === 'ACTIVE';

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Profile Header */}
      <div
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        className="rounded-2xl border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <div
            style={{ backgroundColor: 'var(--accent-warm-soft)', color: 'var(--accent-solid)' }}
            className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shrink-0"
          >
            {user.full_name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-extrabold" style={{ color: 'var(--text-primary)' }}>
              {user.full_name}
            </h2>
            <p className="text-xs font-mono-code" style={{ color: 'var(--text-helper)' }}>
              {user.email}
            </p>
          </div>
        </div>

        <span
          style={{
            backgroundColor: isActiveMember ? 'var(--success-soft-bg)' : 'var(--warning-soft-bg)',
            color: isActiveMember ? 'var(--success-soft-text)' : 'var(--warning-soft-text)'
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold self-start sm:self-auto"
        >
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          {isActiveMember ? 'Member Aktif (Akses Penuh)' : 'Akun Publik (Pending Allowlist)'}
        </span>
      </div>

      {/* Favorit Saya */}
      <div className="space-y-4">
        <h3 className="text-lg font-extrabold flex items-center gap-2">
          <Bookmark className="w-5 h-5" style={{ color: 'var(--accent-solid)' }} aria-hidden="true" />
          Favorit Saya ({favApps.length + favGuides.length})
        </h3>

        {favApps.length === 0 && favGuides.length === 0 ? (
          <div
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            className="rounded-2xl border p-8 text-center text-sm"
          >
            <p style={{ color: 'var(--text-helper)' }}>
              Belum ada WebApp atau Panduan yang ditandai favorit. Klik ikon bookmark pada kartu untuk menyimpannya di sini.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {favApps.map((app) => (
              <div
                key={app.id}
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                className="rounded-xl border p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="text-[11px] font-bold" style={{ color: 'var(--accent-solid)' }}>
                    WebApp • {app.category}
                  </span>
                  <p className="text-sm font-bold truncate">{app.title}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={app.app_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buka ${app.title}`}
                    style={{ backgroundColor: 'var(--bg-interactive)', color: 'var(--text-primary)' }}
                    className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    aria-label={`Hapus ${app.title} dari favorit`}
                    onClick={() => onToggleAppFav(app.id)}
                    style={{ color: 'var(--accent-solid)' }}
                    className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center hover:bg-black/5"
                  >
                    <Bookmark className="w-4 h-4 fill-current" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}

            {favGuides.map((g) => (
              <div
                key={g.id}
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                className="rounded-xl border p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="text-[11px] font-bold" style={{ color: 'var(--accent-sage-text)' }}>
                    {g.guide_type === 'tip' ? 'Tips & Trik' : 'Panduan'} • {g.category}
                  </span>
                  <p className="text-sm font-bold truncate">{g.title}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Hapus ${g.title} dari favorit`}
                  onClick={() => onToggleGuideFav(g.id)}
                  style={{ color: 'var(--accent-solid)' }}
                  className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center hover:bg-black/5 shrink-0"
                >
                  <Bookmark className="w-4 h-4 fill-current" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Webinar Saya */}
      <div className="space-y-4">
        <h3 className="text-lg font-extrabold flex items-center gap-2">
          <Calendar className="w-5 h-5" style={{ color: 'var(--accent-solid)' }} aria-hidden="true" />
          Webinar Saya ({myWebinars.length})
        </h3>

        {myWebinars.length === 0 ? (
          <div
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            className="rounded-2xl border p-8 text-center text-sm"
          >
            <p style={{ color: 'var(--text-helper)' }}>
              Anda belum mendaftar webinar apa pun.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {myWebinars.map((w) => (
              <div
                key={w.id}
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                className="rounded-xl border p-4 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-bold">{w.title}</p>
                  <p className="text-xs" style={{ color: 'var(--text-helper)' }}>
                    Pemateri: {w.speaker_name}
                  </p>
                </div>
                <span
                  style={{ backgroundColor: 'var(--success-soft-bg)', color: 'var(--success-soft-text)' }}
                  className="px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 shrink-0"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Terdaftar
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
