import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Command,
  Keyboard,
  ShieldCheck,
  Sparkles,
  X
} from 'lucide-react';
import { ActiveTab, AppShowcaseDetail, MemberProfile } from './types/hub';
import { DEFAULT_HERO_CONFIG, DEFAULT_TRUST_MARQUEE_CONFIG, SEED_APPS, SEED_GUIDES, SEED_WEBINARS } from './data/seedData';
import {
  fetchCurrentMemberProfile,
  fetchSiteSettings,
  ResolvedSiteSettings,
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
import { TrustMarqueeSection } from './components/TrustMarqueeSection';
import { WorkflowTimelineSection } from './components/WorkflowTimelineSection';
import { GallerySection } from './components/GallerySection';
import { GuidesSection } from './components/GuidesSection';
import { WebinarSection } from './components/WebinarSection';
import { FoxMascot } from './components/FoxMascot';
import { BrandLogo } from './components/BrandLogo';
import { CommandPalette } from './components/CommandPalette';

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

const TAB_LABELS: Record<ActiveTab, string> = {
  beranda: 'Beranda',
  galeri: 'Galeri WebApps',
  panduan: 'Panduan & Tips',
  webinar: 'Webinar Komunitas',
  member: 'Area Member',
  admin: 'Panel Admin',
  privacy: 'Kebijakan Privasi'
};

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
  const [commandOpen, setCommandOpen] = useState(false);
  const [deferredInstall, setDeferredInstall] = useState<BeforeInstallPromptEvent | null>(null);
  const [catalogApps, setCatalogApps] = useState<AppShowcaseDetail[]>(SEED_APPS);
  const [siteSettings, setSiteSettings] = useState<ResolvedSiteSettings>({
    hero: DEFAULT_HERO_CONFIG,
    trustMarquee: DEFAULT_TRUST_MARQUEE_CONFIG
  });

  useEffect(() => {
    let active = true;
    void fetchSiteSettings().then((cfg) => {
      if (active) setSiteSettings(cfg);
    });
    return () => {
      active = false;
    };
  }, []);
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
    }, 3600);
  }, []);

  // Sinkronisasi tema awal (default: light)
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

  // Pintasan Keyboard & Command Palette Global
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
        return;
      }

      if (e.key === 'Escape') {
        if (commandOpen) setCommandOpen(false);
        if (shortcutsOpen) setShortcutsOpen(false);
        if (loginModalOpen) setLoginModalOpen(false);
        return;
      }

      if (isTyping || commandOpen) return;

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
  }, [commandOpen, handleToggleTheme, loginModalOpen, navigateToTab, shortcutsOpen]);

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
      <a href="#main-content" className="skip-link">
        Lompat ke konten utama
      </a>
      {/* Animated SaaS Toast Stack with Countdown Bar */}
      <div
        aria-live="polite"
        className="fixed top-20 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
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
              className="pointer-events-auto relative overflow-hidden rounded-xl bg-surface/95 backdrop-blur-md border border-border-subtle saas-modal p-3.5 text-xs font-medium"
            >
              <div className="flex items-start gap-2.5">
                {t.variant === 'error' ? (
                  <AlertCircle
                    className="w-4 h-4 shrink-0 text-status-danger-text mt-0.5"
                    aria-hidden="true"
                  />
                ) : t.variant === 'success' ? (
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 text-status-success-text mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <Sparkles
                    className="w-4 h-4 shrink-0 text-accent-stroke mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <span className="flex-1 text-text-primary leading-relaxed">{t.message}</span>
                <button
                  type="button"
                  aria-label="Tutup notifikasi"
                  onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))}
                  className="text-text-helper hover:text-text-primary"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <motion.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 3.5, ease: 'linear' }}
                style={{ transformOrigin: 'left' }}
                className={`absolute bottom-0 left-0 right-0 h-[2.5px] ${
                  t.variant === 'error'
                    ? 'bg-status-danger-text'
                    : t.variant === 'success'
                      ? 'bg-status-success-text'
                      : 'bg-accent-tangerine'
                }`}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Navbar
        activeTab={activeTab}
        onSelectTab={navigateToTab}
        onOpenCommandPalette={() => setCommandOpen(true)}
        user={user}
        onOpenLogin={() => setLoginModalOpen(true)}
        onLogout={() => void handleLogout()}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        canInstallPwa={Boolean(deferredInstall)}
        onInstallPwa={() => void handleInstallPwa()}
        onOpenShortcuts={() => setShortcutsOpen(true)}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 pb-28 lg:pb-14 focus:outline-none">
        {/* Contextual Back + Breadcrumb Bar on Sub-Pages */}
        {activeTab !== 'beranda' && (
          <div className="max-w-6xl mx-auto px-4 lg:px-6 pt-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <motion.button
                type="button"
                whileHover={{ x: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => window.history.back()}
                className="inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-full bg-surface border border-border-subtle text-xs font-bold text-text-secondary hover:text-text-primary shadow-sm transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kembali</span>
              </motion.button>
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-text-helper">
                <button
                  type="button"
                  onClick={() => navigateToTab('beranda')}
                  className="hover:text-text-primary transition-colors"
                >
                  Beranda
                </button>
                <span>/</span>
                <span className="font-semibold text-text-primary">{TAB_LABELS[activeTab]}</span>
              </div>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.14 } }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeTab === 'beranda' && (
              <>
                <div className="quadrille-hero-band">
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
                    config={siteSettings.hero}
                  />
                  <TrustMarqueeSection config={siteSettings.trustMarquee} />
                </div>
                <WorkflowTimelineSection />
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
                  <div className="h-48 rounded-2xl saas-shimmer" />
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

      {/* Refined SaaS Footer */}
      <footer className="bg-surface/90 border-t border-border-subtle py-7 pb-28 lg:pb-7 transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-text-helper">
          <div className="flex items-center gap-3">
            <BrandLogo size={26} />
            <div>
              <p className="font-bold text-text-primary">
                Gaslyskills.hub{' '}
                <span className="font-normal text-text-helper">
                  © {new Date().getFullYear()}
                </span>
              </p>
              <p className="text-[11px] text-text-helper">
                Ekosistem WebApps, Panduan Praktis &amp; Komunitas Pembelajar.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bg-soft border border-border-subtle text-[11px] font-semibold text-text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-status-success-text" aria-hidden="true" />
              Semua sistem normal
            </span>
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="inline-flex items-center gap-1 hover:text-text-primary font-medium"
            >
              <Command className="w-3 h-3" aria-hidden="true" />
              Command (⌘K)
            </button>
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

      {/* Global Command Palette (Ctrl/Cmd + K) */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        apps={catalogApps}
        guides={SEED_GUIDES}
        webinars={SEED_WEBINARS}
        theme={theme}
        isAdmin={user?.role === 'ADMIN'}
        canInstallPwa={Boolean(deferredInstall)}
        onSelectTab={navigateToTab}
        onOpenAppUrl={(url) => window.open(url, '_blank', 'noopener,noreferrer')}
        onToggleTheme={() => handleToggleTheme()}
        onInstallPwa={() => void handleInstallPwa()}
        onOpenShortcuts={() => setShortcutsOpen(true)}
      />

      {/* Premium SaaS Login Modal */}
      <AnimatePresence>
        {loginModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-sm p-0 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLoginModalOpen(false);
            }}
          >
            <motion.div
              initial={{ y: 28, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-surface border border-border-subtle saas-modal overflow-hidden"
            >
              <div className="h-1.5 bg-gradient-to-r from-accent-tangerine via-accent-cream to-accent-sage" />
              <div className="p-6 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <BrandLogo size={40} className="shadow-sm rounded-xl" />
                    <div>
                      <h2
                        id="login-modal-title"
                        className="font-display font-extrabold text-lg text-text-primary"
                      >
                        Masuk ke Gaslyskills.hub
                      </h2>
                      <p className="text-xs text-text-helper">Satu akun untuk seluruh ekosistem</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Tutup modal login"
                    onClick={() => setLoginModalOpen(false)}
                    className="min-w-[44px] min-h-[44px] rounded-full border border-border-subtle flex items-center justify-center hover:bg-bg-soft"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="rounded-xl bg-bg-soft/75 border border-border-subtle/70 p-4 space-y-2.5 text-xs text-text-secondary">
                  {[
                    'Simpan WebApp & panduan favorit lintas perangkat',
                    'Daftar webinar komunitas 1-klik + sinkron kalender',
                    'Buka panduan teknis eksklusif Member Aktif'
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-status-success-text shrink-0" />
                      <span className="text-text-primary font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => void handleGoogleLogin()}
                  className="w-full min-h-[46px] rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold inline-flex items-center justify-center gap-2.5 shadow-sm transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M21.35 11.1h-9.18v2.92h5.27c-.23 1.24-.92 2.29-1.97 2.99v2.48h3.18c1.86-1.71 2.94-4.23 2.94-7.21 0-.4-.04-.79-.1-1.18h-.14z"
                    />
                    <path
                      fill="currentColor"
                      d="M12.17 22c2.66 0 4.89-.88 6.52-2.39l-3.18-2.48c-.88.59-2.01.94-3.34.94-2.57 0-4.75-1.74-5.53-4.08H3.36v2.56C4.98 19.78 8.31 22 12.17 22z"
                    />
                    <path
                      fill="currentColor"
                      d="M6.64 13.99a5.88 5.88 0 0 1 0-3.98V7.45H3.36a9.99 9.99 0 0 0 0 9.1l3.28-2.56z"
                    />
                    <path
                      fill="currentColor"
                      d="M12.17 5.93c1.45 0 2.75.5 3.77 1.48l2.83-2.83C17.05 2.99 14.82 2 12.17 2 8.31 2 4.98 4.22 3.36 7.45l3.28 2.56c.78-2.34 2.96-4.08 5.53-4.08z"
                    />
                  </svg>
                  {isLiveSupabase ? 'Lanjutkan dengan Google' : 'Masuk Mode Pratinjau'}
                </motion.button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-text-helper">
                  <ShieldCheck className="w-3.5 h-3.5 text-status-success-text" />
                  <span>Diamankan oleh Supabase Auth &amp; PostgreSQL RLS</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upgraded 2-Column Keyboard Shortcuts Cheat-Sheet Modal */}
      <AnimatePresence>
        {shortcutsOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="shortcuts-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-sm p-0 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShortcutsOpen(false);
            }}
          >
            <motion.div
              initial={{ y: 24, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-surface border border-border-subtle saas-modal p-6 space-y-5"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-accent-cream text-on-accent-cream inline-flex items-center justify-center">
                    <Keyboard className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2
                      id="shortcuts-modal-title"
                      className="font-display font-extrabold text-lg text-text-primary"
                    >
                      Pintasan Keyboard
                    </h2>
                    <p className="text-xs text-text-helper">Navigasi super cepat tanpa mouse</p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Tutup daftar pintasan"
                  onClick={() => setShortcutsOpen(false)}
                  className="min-w-[44px] min-h-[44px] rounded-full border border-border-subtle flex items-center justify-center hover:bg-bg-soft"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="divide-y divide-border-subtle text-sm">
                {[
                  { keys: 'Ctrl / ⌘ + K', desc: 'Buka Command Palette pencarian global' },
                  { keys: '/', desc: 'Fokus langsung kolom cari Galeri WebApps' },
                  { keys: '1 – 5', desc: 'Pindah cepat Beranda, Galeri, Panduan, Webinar, Member' },
                  { keys: 'Alt + ←', desc: 'Kembali ke halaman sebelumnya (History Back)' },
                  { keys: 'D', desc: 'Ganti Mode Terang / Gelap Pastel (efek radial)' },
                  { keys: '?', desc: 'Buka / tutup panduan pintasan ini' },
                  { keys: 'Esc', desc: 'Tutup modal, drawer, atau Command Palette' }
                ].map((row) => (
                  <div key={row.keys} className="py-2.5 flex items-center justify-between gap-3">
                    <span className="text-xs sm:text-sm text-text-secondary">{row.desc}</span>
                    <kbd className="shrink-0 px-2.5 py-1 rounded-lg bg-bg-soft border border-border-subtle shadow-[0_1px_0_var(--border-subtle)] font-mono text-[11px] font-bold text-text-primary">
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
