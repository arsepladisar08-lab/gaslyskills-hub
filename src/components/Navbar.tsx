import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Download,
  Keyboard,
  LogIn,
  LogOut,
  Moon,
  Search,
  ShieldCheck,
  Sun
} from 'lucide-react';
import { ActiveTab, MemberProfile } from '../types/hub';
import { ThemeMode } from '../lib/theme';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onFocusSearch: () => void;
  user: MemberProfile | null;
  onOpenLogin: () => void;
  onLogout: () => void;
  theme: ThemeMode;
  onToggleTheme: (origin?: { x: number; y: number }) => void;
  canInstallPwa: boolean;
  onInstallPwa: () => void;
  onOpenShortcuts: () => void;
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
  onLogout,
  theme,
  onToggleTheme,
  canInstallPwa,
  onInstallPwa,
  onOpenShortcuts
}) => {
  return (
    <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-border-subtle transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-2 lg:gap-4">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onSelectTab('beranda')}
          className="inline-flex items-center gap-2.5 shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine"
        >
          <BrandLogo size={36} className="shadow-sm rounded-[10px]" />
          <span className="font-display font-extrabold text-base sm:text-[17px] text-text-primary tracking-tight">
            Gaslyskills<span className="text-accent-stroke">.hub</span>
          </span>
        </motion.button>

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
                  <motion.svg
                    layoutId="nav-wavy-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    width="48"
                    height="8"
                    viewBox="0 0 60 8"
                    className="w-12 h-2 mt-0.5"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 5.5C11 1.5 20 7.5 30 4C40 0.5 49 7 58 3.5"
                      stroke="var(--accent-stroke)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </motion.svg>
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {canInstallPwa && (
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={onInstallPwa}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-full bg-accent-sage text-on-accent-sage text-xs font-bold shadow-sm hover:brightness-95 transition"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Install App</span>
            </motion.button>
          )}

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onFocusSearch}
            aria-label="Cari di galeri (Pintasan /)"
            title="Cari (/ atau Ctrl+K)"
            className="inline-flex items-center justify-center gap-1.5 min-w-[40px] min-h-[40px] px-2.5 rounded-full text-text-secondary hover:text-text-primary hover:bg-bg-soft transition-colors"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <kbd className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded bg-bg-soft border border-border-subtle font-mono text-[10px] text-text-helper">
              /
            </kbd>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onOpenShortcuts}
            aria-label="Pintasan keyboard (?)"
            title="Pintasan keyboard (?)"
            className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full text-text-secondary hover:text-text-primary hover:bg-bg-soft transition-colors"
          >
            <Keyboard className="w-4 h-4" aria-hidden="true" />
          </motion.button>

          {/* Radial Theme Toggle Button */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              onToggleTheme({
                x: Math.round(rect.left + rect.width / 2),
                y: Math.round(rect.top + rect.height / 2)
              });
            }}
            aria-label={theme === 'dark' ? 'Aktifkan mode terang (Pintasan D)' : 'Aktifkan mode gelap pastel (Pintasan D)'}
            title="Ganti tema (D)"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-border-subtle bg-bg-soft text-text-primary hover:border-accent-tangerine transition-colors overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                >
                  <Sun className="w-4 h-4 text-accent-tangerine" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, scale: 0.4, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: -90, scale: 0.4, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                >
                  <Moon className="w-4 h-4 text-text-primary" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {user?.role === 'ADMIN' && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectTab('admin')}
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-full text-xs font-bold border transition-colors ${
                activeTab === 'admin'
                  ? 'bg-badge-dark text-on-badge-dark border-badge-dark'
                  : 'bg-bg-soft text-text-primary border-border-subtle hover:bg-accent-cream hover:text-on-accent-cream'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Admin</span>
            </motion.button>
          )}

          {user ? (
            <div className="flex items-center gap-1.5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectTab('member')}
                className="hidden sm:inline-flex items-center gap-2 min-h-[40px] pl-1.5 pr-3.5 rounded-full bg-bg-soft border border-border-subtle text-sm font-semibold text-text-primary hover:border-accent-tangerine transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold inline-flex items-center justify-center">
                  {user.full_name.slice(0, 2).toUpperCase()}
                </span>
                <span className="max-w-[100px] truncate">{user.full_name.split(' ')[0]}</span>
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={onLogout}
                aria-label="Keluar"
                className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-full border border-border-subtle text-text-secondary hover:text-text-primary hover:bg-bg-soft transition-colors"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </div>
          ) : (
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full border border-text-primary bg-surface text-text-primary text-sm font-bold hover:bg-accent-tangerine hover:text-on-accent-tangerine hover:border-accent-tangerine transition-colors"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Masuk Member</span>
              <span className="sm:hidden">Masuk</span>
            </motion.button>
          )}
        </div>
      </div>
    </header>
  );
};
