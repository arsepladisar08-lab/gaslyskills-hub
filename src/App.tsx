import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, CheckCircle2, Keyboard, LogIn, X } from 'lucide-react';
import { ActiveTab, AppShowcaseDetail, MemberProfile } from './types/hub';
import { SEED_APPS, SEED_GUIDES, SEED_WEBINARS } from './data/seedData';
import {
  fetchCurrentMemberProfile,
  fetchMemberFavorites,
  fetchMyWebinarRegistrations,
  getAuthSessionUser,
  isLiveSupabase,
  registerWebinarOneClick,
  signInWithGoogle,
  signOutUser,
  syncToggleFavorite
} from './lib/supabaseClient';
import {
  applyThemeToDom,
  getInitialTheme,
  ThemeMode,
  transitionThemeRadial
} from './lib/theme';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { HeroSection } from './components/HeroSection';
import { GallerySection } from './components/GallerySection';
import { GuidesSection } from './components/GuidesSection';
import { WebinarSection } from './components/WebinarSection';
import { FoxMascot } from './components/FoxMascot';

const MemberSection = React.lazy(() =>
  import('./components/MemberSection').then((m) => ({ default: m.MemberSection }))
);
const AdminSection = React.lazy(() =>
  import('./components/AdminSection').then((m) => ({ default: m.AdminSection }))
);
const PrivacySection = React.lazy(() =>
  import('./components/PrivacySection').then((m) => ({ default: m.PrivacySection }))
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 300_000,
      refetchOnWindowFocus: false
    }
  }
});

interface ToastItem {
  id: string;
  message: string;
  variant: 'success' | 'error' | 'info';
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const VALID_TABS: ActiveTab[] = [
  'beranda',
  'galeri',
  'panduan',
  'webinar',
  'member',
  'admin',
  'privacy'
];

function readTabFromHash(): ActiveTab {
  if (typeof window === 'undefined') return 'beranda';
  const raw = window.location.hash.replace(/^#\/?/, '').trim() as ActiveTab;
  return VALID_TABS.includes(raw) ? raw : 'beranda';
}

function HubContent() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(readTabFromHash);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [user, setUser] = useState<MemberProfile | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [deferredInstall, setDeferredInstall] = useState<BeforeInstallPromptEvent | null>(null);
  const [catalogApps, setCatalogApps] = useState<AppShowcaseDetail[]>(SEED_APPS);
  const [favoriteAppIds, setFavoriteAppIds] = useState<string[]>([]);
  const [favoriteGuideIds, setFavoriteGuideIds] = useState<string[]>([]);
  const [registeredWebinarIds, setRegisteredWebinarIds] = useState<string[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const gallerySearchRef = useRef<HTMLInputElement>(null);

  const pushToast = useCallback((message: string, variant: ToastItem['variant'] = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  // Sinkronisasi tema awal
  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  const handleToggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
      transitionThemeRadial(next, setTheme, origin);
    },
    [theme]
  );

  // Navigasi terintegrasi History API (mendukung tombol Back & Forward browser / PWA)
  const navigateToTab = useCallback((nextTab: ActiveTab) => {
    setActiveTab((prev) => {
      if (prev === nextTab) return prev;
      try {
        const nextHash = nextTab === 'beranda' ? '#' : `#${nextTab}`;
        window.history.pushState({ tab: nextTab }, '', nextHash);
      } catch {
        // Abaikan pada sandbox terbatas
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return nextTab;
    });
  }, []);

  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      const stateTab = (e.state as { tab?: ActiveTab } | null)?.tab;
      if (stateTab && VALID_TABS.includes(stateTab)) {
        setActiveTab(stateTab);
      } else {
        setActiveTab(readTabFromHash());
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // PWA beforeinstallprompt listener
  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredInstall(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setDeferredInstall(null);
      pushToast('Gaslyskills.hub berhasil dipasang sebagai aplikasi!', 'success');
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, [pushToast]);

  const handleInstallPwa = useCallback(async () => {
    if (!deferredInstall) return;
    await deferredInstall.prompt();
    const choice = await deferredInstall.userChoice;
    if (choice.outcome === 'accepted') {
      setDeferredInstall(null);
    }
  }, [deferredInstall]);

  // Pintasan Keyboard & Back Shortcut Global
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (e.key === 'Escape') {
        if (shortcutsOpen) setShortcutsOpen(false);
        if (loginModalOpen) setLoginModalOpen(false);
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        navigateToTab('galeri');
        setTimeout(() => gallerySearchRef.current?.focus(), 100);
        return;
      }

      if (isTyping) return;

      if (e.key === '/') {
        e.preventDefault();
        navigateToTab('galeri');
        setTimeout(() => gallerySearchRef.current?.focus(), 100);
      } else if (e.key === '?') {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'd' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        handleToggleTheme();
      } else if (e.altKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        window.history.back();
      } else if (e.key === '1') {
        navigateToTab('beranda');
      } else if (e.key === '2') {
        navigateToTab('galeri');
      } else if (e.key === '3') {
        navigateToTab('panduan');
      } else if (e.key === '4') {
        navigateToTab('webinar');
      } else if (e.key === '5') {
        navigateToTab('member');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleToggleTheme, loginModalOpen, navigateToTab, shortcutsOpen]);

  // Sesi Supabase Auth
  useEffect(() => {
    if (!isLiveSupabase) return;
    let cancelled = false;

    void getAuthSessionUser().then(async (authUser) => {
      if (cancelled || !authUser) return;
      const [profile, favs, regIds] = await Promise.all([
        fetchCurrentMemberProfile(authUser.id),
        fetchMemberFavorites(authUser.id),
        fetchMyWebinarRegistrations(authUser.id)
      ]);
      if (cancelled) return;
      setUser(
        profile || {
          id: authUser.id,
          email: authUser.email,
          full_name: authUser.fullName,
          role: 'USER',
          membership_status: 'PENDING'
        }
      );
      setFavoriteAppIds(favs.appIds);
      setFavoriteGuideIds(favs.guideIds);
      setRegisteredWebinarIds(regIds);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleToggleAppFavorite(appId: string) {
    if (!user) {
      setLoginModalOpen(true);
      pushToast('Silakan masuk terlebih dahulu untuk menyimpan favorit.', 'info');
      return;
    }
    const exists = favoriteAppIds.includes(appId);
    setFavoriteAppIds((prev) => (exists ? prev.filter((id) => id !== appId) : [...prev, appId]));
    pushToast(exists ? 'Dihapus dari favorit.' : 'Disimpan ke favorit.', 'success');
    try {
      await syncToggleFavorite({
        userId: user.id,
        targetType: 'app',
        targetId: appId,
        currentlyFavorited: exists
      });
    } catch {
      setFavoriteAppIds((prev) => (exists ? [...prev, appId] : prev.filter((id) => id !== appId)));
      pushToast('Gagal menyinkronkan favorit ke server.', 'error');
    }
  }

  async function handleToggleGuideFavorite(guideId: string) {
    if (!user) {
      setLoginModalOpen(true);
      pushToast('Silakan masuk terlebih dahulu untuk menyimpan favorit.', 'info');
      return;
    }
    const exists = favoriteGuideIds.includes(guideId);
    setFavoriteGuideIds((prev) =>
      exists ? prev.filter((id) => id !== guideId) : [...prev, guideId]
    );
    pushToast(exists ? 'Dihapus dari favorit.' : 'Disimpan ke favorit.', 'success');
    try {
      await syncToggleFavorite({
        userId: user.id,
        targetType: 'guide',
        targetId: guideId,
        currentlyFavorited: exists
      });
    } catch {
      setFavoriteGuideIds((prev) =>
        exists ? [...prev, guideId] : prev.filter((id) => id !== guideId)
      );
      pushToast('Gagal menyinkronkan favorit ke server.', 'error');
    }
  }

  async function handleRegisterWebinar(webinarId: string) {
    if (!user) {
      setLoginModalOpen(true);
      pushToast('Masuk dengan Google untuk mendaftar webinar 1-klik.', 'info');
      return;
    }
    if (registeredWebinarIds.includes(webinarId)) return;
    setRegisteredWebinarIds((prev) => [...prev, webinarId]);
    pushToast('Pendaftaran webinar berhasil dicatat.', 'success');
    try {
      await registerWebinarOneClick({ webinarId, user });
    } catch {
      setRegisteredWebinarIds((prev) => prev.filter((id) => id !== webinarId));
      pushToast('Pendaftaran webinar gagal tersimpan di server.', 'error');
    }
  }

  async function handleGoogleLogin() {
    if (isLiveSupabase) {
      await signInWithGoogle();
      return;
    }
    setUser({
      id: 'preview-member-01',
      email: 'member@gaslyskills.id',
      full_name: 'Member Pratinjau',
      role: 'ADMIN',
      membership_status: 'ACTIVE'
    });
    setLoginModalOpen(false);
    pushToast('Masuk sebagai Member Pratinjau (Akses Admin aktif).', 'success');
  }

  async function handleLogout() {
    if (isLiveSupabase) {
      await signOutUser();
    }
    setUser(null);
    pushToast('Anda telah keluar dari sesi.', 'info');
  }

  const hasActiveMembership = Boolean(user && user.membership_status === 'ACTIVE');

  return (
    <div className="min-h-screen flex flex-col text-text-primary">
      {/* Animated Toast Stack */}
      <div
        aria-live="polite"
        className="fixed top-20 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
      >
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              role="status"
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              className={`pointer-events-auto flex items-start gap-2.5 p-3.5 rounded-xl bg-surface border border-border-subtle border-l-4 shadow-lg text-xs font-medium ${
                t.variant === 'error'
                  ? 'border-l-status-danger-text'
                  : t.variant === 'success'
                    ? 'border-l-status-success-text'
                    : 'border-l-accent-tangerine'
              }`}
            >
              {t.variant === 'error' ? (
                <AlertCircle className="w-4 h-4 shrink-0 text-status-danger-text" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-status-success-text" aria-hidden="true" />
              )}
              <span className="flex-1 text-text-primary">{t.message}</span>
              <button
                type="button"
                aria-label="Tutup notifikasi"
                onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))}
              >
                <X className="w-4 h-4 text-text-helper" aria-hidden="true" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Navbar
        activeTab={activeTab}
        onSelectTab={navigateToTab}
        onFocusSearch={() => {
          navigateToTab('galeri');
          setTimeout(() => gallerySearchRef.current?.focus(), 100);
        }}
        user={user}
        onOpenLogin={() => setLoginModalOpen(true)}
        onLogout={() => void handleLogout()}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        canInstallPwa={Boolean(deferredInstall)}
        onInstallPwa={() => void handleInstallPwa()}
        onOpenShortcuts={() => setShortcutsOpen(true)}
      />

      <main className="flex-1 pb-24 lg:pb-12">
        {/* Contextual Back Bar on Sub-Pages */}
        {activeTab !== 'beranda' && (
          <div className="max-w-6xl mx-auto px-4 lg:px-6 pt-4">
            <motion.button
              type="button"
              whileHover={{ x: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full bg-surface/80 border border-border-subtle text-xs font-bold text-text-secondary hover:text-text-primary transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kembali</span>
            </motion.button>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeTab === 'beranda' && (
              <>
                <HeroSection
                  appsCount={catalogApps.length}
                  guidesCount={SEED_GUIDES.length}
                  upcomingWebinarsCount={SEED_WEBINARS.filter((w) => w.status === 'upcoming').length}
                  onExploreGallery={() => {
                    document
                      .getElementById('galeri-section')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  onOpenGuides={() => navigateToTab('panduan')}
                  onOpenWebinars={() => navigateToTab('webinar')}
                />
                <GallerySection
                  favoriteAppIds={favoriteAppIds}
                  onToggleFavorite={(id) => void handleToggleAppFavorite(id)}
                  searchInputRef={gallerySearchRef}
                />
              </>
            )}

            {activeTab === 'galeri' && (
              <GallerySection
                favoriteAppIds={favoriteAppIds}
                onToggleFavorite={(id) => void handleToggleAppFavorite(id)}
                searchInputRef={gallerySearchRef}
              />
            )}

            {activeTab === 'panduan' && (
              <GuidesSection
                hasActiveMembership={hasActiveMembership}
                favoriteGuideIds={favoriteGuideIds}
                onToggleFavorite={(id) => void handleToggleGuideFavorite(id)}
                onOpenLogin={() => setLoginModalOpen(true)}
              />
            )}

            {activeTab === 'webinar' && (
              <WebinarSection
                registeredWebinarIds={registeredWebinarIds}
                hasActiveMembership={hasActiveMembership}
                onRegisterWebinar={(id) => void handleRegisterWebinar(id)}
                onOpenLogin={() => setLoginModalOpen(true)}
              />
            )}

            <Suspense
              fallback={
                <div className="max-w-5xl mx-auto px-4 py-12">
                  <div className="h-48 rounded-2xl bg-bg-soft animate-pulse" />
                </div>
              }
            >
              {activeTab === 'member' && (
                <MemberSection
                  user={user}
                  apps={catalogApps}
                  guides={SEED_GUIDES}
                  webinars={SEED_WEBINARS}
                  favoriteAppIds={favoriteAppIds}
                  favoriteGuideIds={favoriteGuideIds}
                  registeredWebinarIds={registeredWebinarIds}
                  onOpenLogin={() => setLoginModalOpen(true)}
                  onToggleAppFav={(id) => void handleToggleAppFavorite(id)}
                  onToggleGuideFav={(id) => void handleToggleGuideFavorite(id)}
                />
              )}

              {activeTab === 'admin' && user?.role === 'ADMIN' && (
                <AdminSection
                  apps={catalogApps}
                  guides={SEED_GUIDES}
                  webinars={SEED_WEBINARS}
                  onAppSaved={(saved) => {
                    setCatalogApps((prev) => [
                      saved,
                      ...prev.filter((a) => a.slug !== saved.slug)
                    ]);
                    void queryClient.invalidateQueries({ queryKey: ['apps-showcase'] });
                  }}
                  onNotify={pushToast}
                />
              )}

              {activeTab === 'privacy' && <PrivacySection />}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-surface/90 border-t border-border-subtle py-6 pb-24 lg:pb-6 transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 flex flex-wrap items-center justify-between gap-3 text-xs text-text-helper">
          <p>© {new Date().getFullYear()} Gaslyskills.hub — Ekosistem WebApps &amp; Komunitas.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShortcutsOpen(true)}
              className="hover:text-text-primary hover:underline font-medium"
            >
              Pintasan (?)
            </button>
            <button
              type="button"
              onClick={() => navigateToTab('privacy')}
              className="hover:text-text-primary hover:underline font-medium"
            >
              Kebijakan Privasi
            </button>
          </div>
        </div>
      </footer>

      <MobileBottomNav activeTab={activeTab} onSelectTab={navigateToTab} />
      <FoxMascot activeTab={activeTab} />

      {/* Login Modal */}
      <AnimatePresence>
        {loginModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLoginModalOpen(false);
            }}
          >
            <motion.div
              initial={{ y: 28, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl bg-surface border border-border-subtle p-6 space-y-4 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <h2 id="login-modal-title" className="font-display font-extrabold text-lg text-text-primary">
                  Masuk ke Gaslyskills.hub
                </h2>
                <button
                  type="button"
                  aria-label="Tutup modal login"
                  onClick={() => setLoginModalOpen(false)}
                  className="w-10 h-10 rounded-full border border-border-subtle flex items-center justify-center hover:bg-bg-soft"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <p className="text-sm text-text-secondary">
                Gunakan akun Google untuk menyimpan favorit, mendaftar webinar 1-klik, dan membuka
                panduan eksklusif member.
              </p>
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => void handleGoogleLogin()}
                className="w-full min-h-[44px] rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                {isLiveSupabase ? 'Lanjutkan dengan Google' : 'Masuk Mode Pratinjau'}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyboard Shortcuts Cheat-Sheet Modal */}
      <AnimatePresence>
        {shortcutsOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="shortcuts-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 p-0 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShortcutsOpen(false);
            }}
          >
            <motion.div
              initial={{ y: 24, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              className="w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl bg-surface border border-border-subtle p-6 space-y-4 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2">
                  <Keyboard className="w-5 h-5 text-accent-stroke" aria-hidden="true" />
                  <h2 id="shortcuts-modal-title" className="font-display font-extrabold text-lg text-text-primary">
                    Pintasan Keyboard
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Tutup daftar pintasan"
                  onClick={() => setShortcutsOpen(false)}
                  className="w-10 h-10 rounded-full border border-border-subtle flex items-center justify-center hover:bg-bg-soft"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <div className="divide-y divide-border-subtle text-sm">
                {[
                  { keys: '/  atau  Ctrl+K', desc: 'Fokus pencarian Galeri WebApps' },
                  { keys: '1 – 5', desc: 'Pindah cepat Beranda, Galeri, Panduan, Webinar, Member' },
                  { keys: 'Alt + ←', desc: 'Kembali ke halaman sebelumnya (History Back)' },
                  { keys: 'D', desc: 'Ganti Mode Terang / Gelap Pastel (efek radial)' },
                  { keys: '?', desc: 'Buka / tutup panduan pintasan ini' },
                  { keys: 'Esc', desc: 'Tutup modal atau drawer yang sedang terbuka' }
                ].map((row) => (
                  <div key={row.keys} className="py-2.5 flex items-center justify-between gap-3">
                    <span className="text-text-secondary">{row.desc}</span>
                    <kbd className="shrink-0 px-2 py-1 rounded-lg bg-bg-soft border border-border-subtle font-mono text-xs font-bold text-text-primary">
                      {row.keys}
                    </kbd>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <QueryClientProvider client={queryClient}>
        <HubContent />
      </QueryClientProvider>
    </MotionConfig>
  );
}
