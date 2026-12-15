import React from 'react';
import { BookOpen, LogIn, LogOut, Search, ShieldCheck, User } from 'lucide-react';
import { ActiveTab, MemberProfile } from '../types/hub';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onFocusSearch: () => void;
  user: MemberProfile | null;
  onOpenLogin: () => void;
  onLogout: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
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
    <header
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.92)',
        borderColor: 'var(--border-subtle)'
      }}
      className="sticky top-0 z-30 h-16 border-b backdrop-blur-md"
    >
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => onSelectTab('beranda')}
          className="flex items-center gap-2.5 text-left min-h-[40px]"
        >
          <span
            style={{ backgroundColor: 'var(--accent-warm-soft)', color: 'var(--accent-solid)' }}
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          >
            <BookOpen className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="text-base sm:text-lg font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Gaslyskills<span style={{ color: 'var(--accent-solid)' }}>.hub</span>
          </span>
        </button>

        {/* Center Nav Links (>=1024px) */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className="relative py-2 text-sm font-semibold transition-colors min-h-[40px]"
                style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}
              >
                {item.label}
                {isActive && (
                  <svg
                    viewBox="0 0 60 8"
                    className="w-12 h-2 mx-auto mt-0.5 block"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 5.5C12 1.5 22 7.5 32 3.5C42 -0.5 50 6.5 58 3"
                      stroke="#F59E0B"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onFocusSearch}
            aria-label="Cari di Gaslyskills Hub"
            style={{ color: 'var(--text-secondary)' }}
            className="min-w-[40px] min-h-[40px] px-2.5 rounded-full inline-flex items-center gap-1.5 text-sm font-medium hover:bg-black/5 transition-colors"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Cari</span>
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              {user.role === 'ADMIN' && (
                <button
                  type="button"
                  onClick={() => onSelectTab('admin')}
                  style={{
                    backgroundColor: activeTab === 'admin' ? 'var(--accent-solid)' : 'var(--bg-interactive)',
                    color: activeTab === 'admin' ? 'var(--accent-text-on-solid)' : 'var(--text-primary)'
                  }}
                  className="min-h-[40px] px-3 rounded-full inline-flex items-center gap-1.5 text-xs font-semibold"
                >
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Admin</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onSelectTab('member')}
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)'
                }}
                className="min-h-[40px] px-3.5 rounded-full border inline-flex items-center gap-2 text-xs font-semibold"
              >
                <User className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="max-w-[96px] truncate">{user.full_name}</span>
              </button>
              <button
                type="button"
                onClick={onLogout}
                aria-label="Keluar akun"
                style={{ color: 'var(--text-helper)' }}
                className="min-w-[40px] min-h-[40px] rounded-full inline-flex items-center justify-center hover:bg-black/5"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              style={{
                borderColor: 'var(--text-primary)',
                color: 'var(--text-primary)'
              }}
              className="min-h-[40px] px-4 rounded-full border text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 hover:bg-black/5 transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Masuk Member</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
