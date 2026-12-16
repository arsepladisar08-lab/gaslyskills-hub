import React from 'react';
import { Compass, LogIn, LogOut, Search, ShieldCheck } from 'lucide-react';
import { ActiveTab, MemberProfile } from '../types/hub';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onFocusSearch: () => void;
  user: MemberProfile | null;
  onOpenLogin: () => void;
  onLogout: () => void;
}

const NAV_ITEMS: Array<{ id: ActiveTab; label: string }> = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'panduan', label: 'Panduan' },
  { id: 'webinar', label: 'Webinar' },
  { id: 'member', label: 'Member' }
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onFocusSearch,
  user,
  onOpenLogin,
  onLogout
}) => {
  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-border-subtle">
      <div className="max-w-6xl mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-2 lg:gap-4">
        <button
          type="button"
          onClick={() => onSelectTab('beranda')}
          className="inline-flex items-center gap-2 shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-primary"
        >
          <span className="w-9 h-9 rounded-xl bg-accent-cream text-on-accent-cream inline-flex items-center justify-center border border-border-subtle">
            <Compass className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="font-display font-bold text-base sm:text-[17px] text-text-primary tracking-tight">
            Gaslyskills.hub
          </span>
        </button>

        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative inline-flex flex-col items-center py-1 text-sm transition-colors duration-150 ${
                  isActive
                    ? 'font-bold text-text-primary'
                    : 'font-medium text-text-secondary hover:text-text-primary'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <svg
                    width="48" height="8" viewBox="0 0 60 8"
                    className="w-12 h-2 mt-0.5"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 5.5C11 1.5 20 7.5 30 4C40 0.5 49 7 58 3.5"
                      stroke="#E67E17"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onFocusSearch}
            aria-label="Cari di galeri"
            className="inline-flex items-center justify-center gap-1.5 min-w-[40px] min-h-[40px] px-2.5 sm:px-3 rounded-full text-text-secondary hover:text-text-primary hover:bg-bg-soft transition-colors duration-150"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline text-sm font-medium">Cari</span>
          </button>

          {user?.role === 'ADMIN' && (
            <button
              type="button"
              onClick={() => onSelectTab('admin')}
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-full text-xs font-bold border transition-colors duration-150 ${
                activeTab === 'admin'
                  ? 'bg-badge-dark text-on-badge-dark border-badge-dark'
                  : 'bg-bg-soft text-text-primary border-border-subtle hover:bg-accent-cream'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Admin</span>
            </button>
          )}

          {user ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onSelectTab('member')}
                className="hidden sm:inline-flex items-center gap-2 min-h-[40px] pl-1.5 pr-3.5 rounded-full bg-bg-soft border border-border-subtle text-sm font-semibold text-text-primary hover:bg-accent-cream/60 transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold inline-flex items-center justify-center">
                  {user.full_name.slice(0, 2).toUpperCase()}
                </span>
                <span className="max-w-[110px] truncate">{user.full_name.split(' ')[0]}</span>
              </button>
              <button
                type="button"
                onClick={onLogout}
                aria-label="Keluar"
                className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-full border border-border-subtle text-text-secondary hover:text-text-primary hover:bg-bg-soft transition-colors"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full border border-text-primary bg-surface text-text-primary text-sm font-bold hover:bg-text-primary hover:text-white transition-colors duration-150"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>Masuk Member</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
