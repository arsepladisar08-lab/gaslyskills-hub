import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronRight,
  Download,
  ExternalLink,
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
import { MEMBER_JOIN_URL } from '../lib/defaultSiteConfig';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenMobileSidebar: () => void;
  onOpenCommandPalette: () => void;
  user: MemberProfile | null;
  onOpenLogin: () => void;
  onLogout: () => void;
  theme: ThemeMode;
  onToggleTheme: (origin?: { x: number; y: number }) => void;
  canInstallPwa: boolean;
  onInstallPwa: () => void;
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
  onOpenMobileSidebar,
  onOpenCommandPalette,
  user,
  onOpenLogin,
  onLogout,
  theme,
  onToggleTheme,
  canInstallPwa,
  onInstallPwa
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBrandClick = () => {
    // Pada mobile & tablet (< 1024px), tekan logo membuka sidebar drawer tersembunyi
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      onOpenMobileSidebar();
      return;
    }
    onSelectTab('beranda');
  };

  return (
    <header
      className={`sticky top-0 z-30 backdrop-blur-md border-b transition-colors duration-200 ${
        scrolled
          ? 'bg-bg-base/92 border-border-subtle'
          : 'bg-bg-base/75 border-border-subtle/60'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Identity (Mobile/Tablet: klik logo buka sidebar; Desktop: ke Beranda) */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={handleBrandClick}
          aria-label="Gaslyskills.hub (Buka menu sidebar di mobile/tablet)"
          className="inline-flex items-center gap-2.5 min-h-[44px] shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine group"
        >
          <BrandLogo size={32} className="rounded-[9px]" />
          <span className="font-display font-extrabold text-[16px] text-text-primary tracking-tight">
            Gaslyskills<span className="text-accent-stroke">.hub</span>
          </span>
          {/* Petunjuk halus khusus mobile/tablet bahwa sidebar bersembunyi di logo */}
          <span
            className="lg:hidden inline-flex items-center justify-center w-5 h-5 rounded-full bg-bg-soft/90 text-text-helper group-hover:text-accent-stroke transition-colors"
            aria-hidden="true"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </motion.button>

        {/* Primary Desktop Nav (Disaring rapi berdasarkan role) */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.filter((item) => {
            if (item.id === 'member') {
              return Boolean(user && user.membership_status !== 'ACTIVE');
            }
            return true;
          }).map((item) => {
            const label =
              item.id === 'beranda' && user?.membership_status === 'ACTIVE'
                ? 'Dashboard'
                : item.id === 'member'
                  ? 'Akun'
                  : item.label;
            const isActive =
              activeTab === item.id ||
              (item.id === 'beranda' && activeTab === 'member' && user?.membership_status === 'ACTIVE');
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelectTab(item.id)}
                className={`relative inline-flex items-center justify-center min-h-[44px] px-0.5 text-sm transition-colors duration-150 ${
                  isActive
                    ? 'font-bold text-text-primary'
                    : 'font-medium text-text-secondary hover:text-text-primary'
                }`}
              >
                <span>{label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-bar"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-2 inset-x-0 h-[2px] rounded-full bg-accent-stroke"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Cluster — Ultra-Clean di Mobile/Tablet, Lengkap di Desktop */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {canInstallPwa && (
            <button
              type="button"
              onClick={onInstallPwa}
              className="hidden lg:inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-full bg-accent-sage text-on-accent-sage text-xs font-bold hover:brightness-95 transition whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Install</span>
            </button>
          )}

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Cari cepat (Ctrl+K)"
            title="Cari cepat (⌘K)"
            className="inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-2.5 rounded-full text-text-secondary hover:text-text-primary hover:bg-bg-soft/80 transition-colors"
          >
            <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
            <kbd className="hidden lg:inline-flex items-center font-mono text-[11px] font-semibold text-text-helper">
              ⌘K
            </kbd>
          </button>

          {/* Radial Theme Toggle */}
          <button
            type="button"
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
            className="relative inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full text-text-secondary hover:text-text-primary hover:bg-bg-soft/80 transition-colors overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.5, opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                >
                  <Sun className="w-4 h-4 text-accent-tangerine" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, scale: 0.5, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: -90, scale: 0.5, opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                >
                  <Moon className="w-4 h-4" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {user?.role === 'ADMIN' && (
            <button
              type="button"
              onClick={() => onSelectTab('admin')}
              className={`hidden lg:inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-full text-xs font-bold transition-colors whitespace-nowrap ${
                activeTab === 'admin'
                  ? 'bg-badge-dark text-on-badge-dark'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-soft/80'
              }`}
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Admin</span>
            </button>
          )}

          {user && user.membership_status !== 'ACTIVE' && (
            <a
              href={MEMBER_JOIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs font-extrabold shadow-sm transition-colors whitespace-nowrap"
            >
              <span>Aktifkan Member</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}

          {user ? (
            <div className="hidden lg:flex items-center gap-1.5 pl-1">
              <button
                type="button"
                onClick={() => onSelectTab('member')}
                className="inline-flex items-center gap-2 min-h-[40px] pl-1.5 pr-3 rounded-full bg-bg-soft/80 text-xs font-semibold text-text-primary hover:bg-bg-soft transition-colors"
              >
                <span className="relative w-6 h-6 rounded-full bg-accent-cream text-on-accent-cream text-[11px] font-bold inline-flex items-center justify-center">
                  {user.full_name.slice(0, 2).toUpperCase()}
                  {user.membership_status === 'ACTIVE' && (
                    <span
                      className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-status-success-text ring-2 ring-bg-base"
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span className="max-w-[88px] truncate">{user.full_name.split(' ')[0]}</span>
              </button>
              <button
                type="button"
                onClick={onLogout}
                aria-label="Keluar dari akun"
                title="Keluar sesi"
                className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-full text-text-secondary hover:text-status-danger-text hover:bg-status-danger-bg/50 transition-colors"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              aria-current={activeTab === 'masuk' ? 'page' : undefined}
              className={`hidden lg:inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                activeTab === 'masuk'
                  ? 'bg-accent-tangerine text-on-accent-tangerine'
                  : 'bg-badge-dark text-on-badge-dark hover:bg-accent-tangerine hover:text-on-accent-tangerine'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Masuk</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
