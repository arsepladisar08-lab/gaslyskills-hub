import React, { useEffect, useState } from 'react';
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
  onOpenCommandPalette: () => void;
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
  onOpenCommandPalette,
  user,
  onOpenLogin,
  onLogout,
  theme,
  onToggleTheme,
  canInstallPwa,
  onInstallPwa,
  onOpenShortcuts
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 backdrop-blur-xl border-b transition-all duration-200 ${
        scrolled
          ? 'bg-surface/94 border-border-subtle shadow-[0_4px_20px_-8px_rgba(24,24,27,0.12)]'
          : 'bg-surface/84 border-border-subtle/80'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-2 lg:gap-4">
        {/* Brand Identity */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => onSelectTab('beranda')}
          className="inline-flex items-center gap-2.5 min-h-[44px] shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine"
        >
          <BrandLogo size={36} className="shadow-sm rounded-[10px]" />
          <div className="flex items-center gap-1.5">
            <span className="font-display font-extrabold text-base sm:text-[17px] text-text-primary tracking-tight">
              Gaslyskills<span className="text-accent-stroke">.hub</span>
            </span>
            <span className="hidden xl:inline-flex items-center px-1.5 py-0.5 rounded-md bg-bg-soft border border-border-subtle font-mono text-[10px] font-bold text-text-helper whitespace-nowrap">
              PRO
            </span>
          </div>
        </motion.button>

        {/* Primary Desktop Nav */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelectTab(item.id)}
                className={`relative inline-flex flex-col items-center justify-center min-h-[44px] px-1 text-sm transition-colors duration-150 ${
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

        {/* Action Cluster (all targets >= 44x44px, gap >= 8px) */}
        <div className="flex items-center gap-2 shrink-0">
          {canInstallPwa && (
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={onInstallPwa}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-full bg-accent-sage text-on-accent-sage text-xs font-bold shadow-sm hover:brightness-95 transition whitespace-nowrap"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Install App</span>
            </motion.button>
          )}

          {/* Command Palette Trigger */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onOpenCommandPalette}
            aria-label="Buka Command Palette (Ctrl+K)"
            title="Cari cepat & perintah (Ctrl+K)"
            className="inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] px-3 md:px-3.5 rounded-full bg-bg-soft/90 border border-border-subtle text-text-secondary hover:text-text-primary hover:border-accent-tangerine/70 transition-colors"
          >
            <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden md:inline text-xs font-medium text-text-helper whitespace-nowrap">
              Cari cepat...
            </span>
            <kbd className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded-md bg-surface border border-border-subtle font-mono text-[10px] font-bold text-text-helper">
              ⌘K
            </kbd>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onOpenShortcuts}
            aria-label="Pintasan keyboard (?)"
            title="Pintasan keyboard (?)"
            className="hidden xl:inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full text-text-secondary hover:text-text-primary hover:bg-bg-soft transition-colors"
          >
            <Keyboard className="w-4 h-4" aria-hidden="true" />
          </motion.button>

          {/* Radial Theme Toggle Button */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              onToggleTheme({
                x: Math.round(rect.left + rect.width / 2),
                y: Math.round(rect.top + rect.height / 2)
              });
            }}
            aria-label={
              theme === 'dark'
                ? 'Aktifkan mode terang (Pintasan D)'
                : 'Aktifkan mode gelap pastel (Pintasan D)'
            }
            title={theme === 'dark' ? 'Mode Terang (D)' : 'Mode Gelap Pastel (D)'}
            className="relative inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-border-subtle bg-bg-soft text-text-primary hover:border-accent-tangerine transition-colors overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.4, opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                >
                  <Sun className="w-4 h-4 text-accent-tangerine" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, scale: 0.4, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: -90, scale: 0.4, opacity: 0, transition: { duration: 0.12 } }}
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
              whileTap={{ scale: 0.96 }}
              onClick={() => onSelectTab('admin')}
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-full text-xs font-bold border transition-colors whitespace-nowrap ${
                activeTab === 'admin'
                  ? 'bg-badge-dark text-on-badge-dark border-badge-dark shadow-sm'
                  : 'bg-bg-soft text-text-primary border-border-subtle hover:bg-accent-cream hover:text-on-accent-cream'
              }`}
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Admin</span>
            </motion.button>
          )}

          {user ? (
            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectTab('member')}
                className="hidden sm:inline-flex items-center gap-2 min-h-[44px] pl-1.5 pr-3.5 rounded-full bg-bg-soft border border-border-subtle text-sm font-semibold text-text-primary hover:border-accent-tangerine transition-colors"
              >
                <span className="relative w-7 h-7 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold inline-flex items-center justify-center">
                  {user.full_name.slice(0, 2).toUpperCase()}
                  {user.membership_status === 'ACTIVE' && (
                    <span
                      className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-status-success-text ring-2 ring-surface"
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span className="max-w-[96px] truncate">{user.full_name.split(' ')[0]}</span>
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={onLogout}
                aria-label="Keluar dari akun"
                title="Keluar sesi"
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-border-subtle text-text-secondary hover:text-status-danger-text hover:border-status-danger-text/40 hover:bg-status-danger-bg/40 transition-colors"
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
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-badge-dark text-on-badge-dark text-xs sm:text-sm font-bold shadow-sm hover:bg-accent-tangerine hover:text-on-accent-tangerine transition-colors whitespace-nowrap"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Masuk</span>
            </motion.button>
          )}
        </div>
      </div>
    </header>
  );
};
