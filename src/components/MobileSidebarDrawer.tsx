import React, { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AppWindow,
  BookOpen,
  Calendar,
  Download,
  Home,
  LogIn,
  LogOut,
  Moon,
  Search,
  Shield,
  ShieldCheck,
  Sun,
  User,
  X
} from 'lucide-react';
import { ActiveTab, MemberProfile } from '../types/hub';
import { ThemeMode } from '../lib/theme';
import { BrandLogo } from './BrandLogo';
import { useModalA11y } from '../lib/useModalA11y';

interface MobileSidebarDrawerProps {
  open: boolean;
  onClose: () => void;
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  user: MemberProfile | null;
  onOpenLogin: () => void;
  onLogout: () => void;
  onOpenCommandPalette: () => void;
  theme: ThemeMode;
  onToggleTheme: (origin?: { x: number; y: number }) => void;
  canInstallPwa: boolean;
  onInstallPwa: () => void;
}

const DRAWER_NAV: Array<{
  id: ActiveTab;
  label: string;
  desc: string;
  icon: React.FC<{ className?: string }>;
  accent: string;
}> = [
  {
    id: 'beranda',
    label: 'Beranda',
    desc: 'Sorotan ekosistem & alur kerja',
    icon: Home,
    accent: 'text-accent-stroke'
  },
  {
    id: 'galeri',
    label: 'Galeri WebApps',
    desc: 'Katalog aplikasi siap pakai',
    icon: AppWindow,
    accent: 'text-accent-mint-stroke'
  },
  {
    id: 'panduan',
    label: 'Panduan & UI Kit',
    desc: 'Dokumentasi & komponen copy-paste',
    icon: BookOpen,
    accent: 'text-accent-sky-stroke'
  },
  {
    id: 'webinar',
    label: 'Webinar',
    desc: 'Jadwal live & ruang tonton rekaman',
    icon: Calendar,
    accent: 'text-accent-lavender-stroke'
  },
  {
    id: 'member',
    label: 'Area Member',
    desc: 'Favorit tersimpan & sesi terdaftar',
    icon: User,
    accent: 'text-accent-rose-stroke'
  }
];

export const MobileSidebarDrawer: React.FC<MobileSidebarDrawerProps> = ({
  open,
  onClose,
  activeTab,
  onSelectTab,
  user,
  onOpenLogin,
  onLogout,
  onOpenCommandPalette,
  theme,
  onToggleTheme,
  canInstallPwa,
  onInstallPwa
}) => {
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const drawerModalRef = useRef<HTMLDivElement | null>(null);
  useModalA11y(open, drawerModalRef, onClose);

  const handleSelect = (tab: ActiveTab) => {
    onSelectTab(tab);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={drawerModalRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi sidebar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 lg:hidden flex bg-black/55"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            onTouchStart={(e) => {
              const t = e.touches[0];
              if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
            }}
            onTouchEnd={(e) => {
              const start = touchStartRef.current;
              const end = e.changedTouches[0];
              touchStartRef.current = null;
              if (!start || !end) return;
              const dx = end.clientX - start.x;
              const dy = Math.abs(end.clientY - start.y);
              // Swipe ke kiri untuk menutup sidebar
              if (dx < -48 && dy < 48) {
                onClose();
              }
            }}
            className="w-[82vw] max-w-[320px] h-full bg-bg-base border-r border-border-subtle flex flex-col justify-between shadow-2xl overflow-y-auto"
          >
            {/* Header Sidebar */}
            <div className="p-5 space-y-6">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleSelect('beranda')}
                  className="inline-flex items-center gap-2.5 min-h-[44px]"
                >
                  <BrandLogo size={32} className="rounded-[9px]" />
                  <span className="font-display font-extrabold text-base text-text-primary tracking-tight">
                    Gaslyskills<span className="text-accent-stroke">.hub</span>
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Tutup sidebar"
                  onClick={onClose}
                  className="w-11 h-11 rounded-xl inline-flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-soft transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Daftar Navigasi Utama (Disaring berdasarkan role) */}
              <nav aria-label="Menu utama mobile" className="space-y-1">
                {DRAWER_NAV.filter((item) => {
                  if (item.id === 'member') {
                    return Boolean(user && user.membership_status !== 'ACTIVE');
                  }
                  return true;
                }).map((item) => {
                  const Icon = item.icon;
                  const displayLabel =
                    item.id === 'beranda' && user?.membership_status === 'ACTIVE'
                      ? 'Dashboard Member'
                      : item.id === 'member'
                        ? 'Akun & Aktivasi'
                        : item.label;
                  const isActive =
                    activeTab === item.id ||
                    (item.id === 'beranda' && activeTab === 'member' && user?.membership_status === 'ACTIVE');
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => handleSelect(item.id)}
                      className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-left transition-colors ${
                        isActive
                          ? 'bg-bg-soft text-text-primary'
                          : 'text-text-secondary hover:bg-bg-soft/60 hover:text-text-primary'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? item.accent : 'text-text-helper'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold leading-tight truncate">{displayLabel}</p>
                        <p className="text-[11px] text-text-helper truncate mt-0.5">{item.desc}</p>
                      </div>
                      {isActive && (
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-accent-tangerine shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}

                {user?.role === 'ADMIN' && (
                  <button
                    type="button"
                    aria-current={activeTab === 'admin' ? 'page' : undefined}
                    onClick={() => handleSelect('admin')}
                    className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-left transition-colors ${
                      activeTab === 'admin'
                        ? 'bg-badge-dark text-on-badge-dark'
                        : 'text-text-secondary hover:bg-bg-soft/60 hover:text-text-primary'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold leading-tight">Panel Admin</p>
                      <p className="text-[11px] opacity-75 truncate mt-0.5">
                        CMS Sheets &amp; Media GDrive
                      </p>
                    </div>
                  </button>
                )}
              </nav>

              {/* Utilitas Ringkas */}
              <div className="pt-4 border-t border-border-subtle/70 space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCommandPalette();
                  }}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-text-secondary hover:text-text-primary hover:bg-bg-soft/60 transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Search className="w-4 h-4 text-text-helper" aria-hidden="true" />
                    <span>Cari Cepat</span>
                  </span>
                  <kbd className="font-mono text-[10px] text-text-helper">⌘K</kbd>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    onToggleTheme({
                      x: Math.round(rect.left + rect.width / 2),
                      y: Math.round(rect.top + rect.height / 2)
                    });
                  }}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-text-secondary hover:text-text-primary hover:bg-bg-soft/60 transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    {theme === 'dark' ? (
                      <Sun className="w-4 h-4 text-accent-tangerine" aria-hidden="true" />
                    ) : (
                      <Moon className="w-4 h-4 text-text-helper" aria-hidden="true" />
                    )}
                    <span>{theme === 'dark' ? 'Mode Terang' : 'Mode Gelap Pastel'}</span>
                  </span>
                </button>

                {canInstallPwa && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onInstallPwa();
                    }}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-on-accent-sage bg-accent-sage/85 hover:bg-accent-sage transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Install Aplikasi</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleSelect('privacy')}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-text-secondary hover:text-text-primary hover:bg-bg-soft/60 transition-colors"
                >
                  <Shield className="w-4 h-4 text-text-helper" aria-hidden="true" />
                  <span>Kebijakan Privasi</span>
                </button>
              </div>
            </div>

            {/* Footer Akun di Bawah Sidebar */}
            <div className="p-5 border-t border-border-subtle/70">
              {user ? (
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelect('member')}
                    className="flex items-center gap-2.5 min-w-0 text-left"
                  >
                    <span className="w-9 h-9 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold inline-flex items-center justify-center shrink-0">
                      {user.full_name.slice(0, 2).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-text-primary truncate">
                        {user.full_name}
                      </p>
                      <p className="text-[11px] text-text-helper truncate">
                        {user.membership_status === 'ACTIVE' ? 'Member Aktif' : 'Akun Terdaftar'}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    aria-label="Keluar sesi"
                    onClick={() => {
                      onClose();
                      onLogout();
                    }}
                    className="w-9 h-9 rounded-full inline-flex items-center justify-center text-text-secondary hover:text-status-danger-text hover:bg-status-danger-bg/50 transition-colors shrink-0"
                  >
                    <LogOut className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenLogin();
                  }}
                  className="w-full min-h-[44px] rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <LogIn className="w-4 h-4" aria-hidden="true" />
                  <span>Masuk ke Gaslyskills.hub</span>
                </button>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
