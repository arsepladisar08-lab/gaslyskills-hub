import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Keyboard,
  Info,
  Lock,
  X
} from 'lucide-react';
import { ActiveTab, AppShowcaseListItem, MemberProfile } from './types/hub';
import {
  DEFAULT_HERO_CONFIG,
  DEFAULT_TRUST_MARQUEE_CONFIG
} from './lib/defaultSiteConfig';
import {
  fetchAppsPage,
  fetchCurrentMemberProfile,
  fetchGuidesList,
  fetchMemberFavorites,
  fetchMyWebinarRegistrations,
  fetchSiteSettings,
  fetchWebinarsList,
  getAuthSessionUser,
  isLiveSupabase,
  isMisconfiguredProd,
  registerWebinarOneClick,
  ResolvedSiteSettings,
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
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { MobileSidebarDrawer } from './components/MobileSidebarDrawer';
import { HomeHighlightsSection } from './components/HomeHighlightsSection';
import { HeroSection } from './components/HeroSection';
import { TrustMarqueeSection } from './components/TrustMarqueeSection';
import { WorkflowTimelineSection } from './components/WorkflowTimelineSection';
import { GallerySection } from './components/GallerySection';
import { GuidesSection } from './components/GuidesSection';
import { WebinarSection } from './components/WebinarSection';
import { MemberSection } from './components/MemberSection';
import { AdminSection } from './components/AdminSection';
import { PrivacySection } from './components/PrivacySection';
import { LoginPage } from './components/LoginPage';
import { useSwipeToClose } from './lib/useSwipeToClose';
import { useModalA11y } from './lib/useModalA11y';
import { FoxMascot } from './components/FoxMascot';
import { EcosystemInfoSection } from './components/EcosystemInfoSection';
import { PaketPerdanaSection } from './components/PaketPerdanaSection';
import { MemberCtaSection } from './components/MemberCtaSection';
import { FooterSection } from './components/FooterSection';
import { CommandPalette } from './components/CommandPalette';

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
  'privacy',
  'masuk'
];

const TAB_LABELS: Record<ActiveTab, string> = {
  beranda: 'Beranda',
  galeri: 'Galeri WebApps',
  panduan: 'Panduan & Tips',
  webinar: 'Webinar Komunitas',
  member: 'Area Member',
  admin: 'Panel Admin',
  privacy: 'Kebijakan Privasi',
  masuk: 'Masuk'
};

const LOCAL_FAV_APPS_KEY = 'gasly_local_fav_apps';
const LOCAL_FAV_GUIDES_KEY = 'gasly_local_fav_guides';
const LOCAL_REG_WEBINARS_KEY = 'gasly_local_reg_webinars';

function readLocalIds(key: string): string[] {
  if (isLiveSupabase || typeof window === 'undefined') return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(key) || '[]');
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

function writeLocalIds(key: string, ids: string[]) {
  if (isLiveSupabase || typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // Abaikan jika storage penuh
  }
}

const SINGLE_KEY_SHORTCUTS_STORAGE_KEY = 'gaslyskills_single_key_shortcuts';

function readSingleKeyShortcutsEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(SINGLE_KEY_SHORTCUTS_STORAGE_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

function parseTabFromHash(): ActiveTab | null {
  if (typeof window === 'undefined') return 'beranda';
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (raw === '') return 'beranda';
  return VALID_TABS.includes(raw as ActiveTab) ? (raw as ActiveTab) : null;
}

function readTabFromHash(): ActiveTab {
  return parseTabFromHash() ?? 'beranda';
}

function HubContent() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(readTabFromHash);
  const activeTabRef = useRef<ActiveTab>(activeTab);
  activeTabRef.current = activeTab;
  const didMountTabRef = useRef(false);
  const mainContentRef = useRef<HTMLElement | null>(null);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [user, setUser] = useState<MemberProfile | null>(null);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [singleKeyShortcutsEnabled, setSingleKeyShortcutsEnabled] = useState<boolean>(
    readSingleKeyShortcutsEnabled
  );
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const shortcutsModalRef = useRef<HTMLDivElement | null>(null);
  const shortcutsSwipe = useSwipeToClose({ onClose: () => setShortcutsOpen(false) });
  useModalA11y(shortcutsOpen, shortcutsModalRef, () => setShortcutsOpen(false));
  const [deferredInstall, setDeferredInstall] = useState<BeforeInstallPromptEvent | null>(null);
  const [localAddedApps, setLocalAddedApps] = useState<AppShowcaseListItem[]>([]);
  const [targetGuideSlug, setTargetGuideSlug] = useState<string | null>(null);
  const [targetWebinarSlug, setTargetWebinarSlug] = useState<string | null>(null);
  const [siteSettings, setSiteSettings] = useState<ResolvedSiteSettings>({
    hero: DEFAULT_HERO_CONFIG,
    trustMarquee: DEFAULT_TRUST_MARQUEE_CONFIG
  });

  const [favoriteAppIds, setFavoriteAppIds] = useState<string[]>(() =>
    readLocalIds(LOCAL_FAV_APPS_KEY)
  );
  const [favoriteGuideIds, setFavoriteGuideIds] = useState<string[]>(() =>
    readLocalIds(LOCAL_FAV_GUIDES_KEY)
  );
  const [registeredWebinarIds, setRegisteredWebinarIds] = useState<string[]>(() =>
    readLocalIds(LOCAL_REG_WEBINARS_KEY)
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const gallerySearchRef = useRef<HTMLInputElement>(null);

  // Sinkronisasi data LIVE dari Supabase (UUID konsisten antara Galeri, Panduan, Webinar, Member, Admin, CommandPalette)
  const liveAppsQuery = useQuery({
    queryKey: ['apps-showcase', 0, 'Semua', ''],
    queryFn: () => fetchAppsPage({ page: 0, category: 'Semua', search: '' })
  });

  const liveGuidesQuery = useQuery({
    queryKey: ['guides-list', 'all', ''],
    queryFn: () => fetchGuidesList({ guideType: 'all', search: '' })
  });

  const liveWebinarsQuery = useQuery({
    queryKey: ['webinars-list'],
    queryFn: fetchWebinarsList
  });

  const allApps = useMemo<AppShowcaseListItem[]>(() => {
    const base = liveAppsQuery.data?.items ?? [];
    if (localAddedApps.length === 0) return base;
    const merged = [...localAddedApps];
    base.forEach((item) => {
      if (!merged.some((m) => m.slug === item.slug)) merged.push(item);
    });
    return merged;
  }, [liveAppsQuery.data?.items, localAddedApps]);

  const allGuides = useMemo(
    () => liveGuidesQuery.data ?? [],
    [liveGuidesQuery.data]
  );

  const allWebinars = useMemo(
    () => liveWebinarsQuery.data ?? [],
    [liveWebinarsQuery.data]
  );

  useEffect(() => {
    let active = true;
    void fetchSiteSettings().then((cfg) => {
      if (active) setSiteSettings(cfg);
    });
    return () => {
      active = false;
    };
  }, []);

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

  // Navigasi terintegrasi History API (mendukung tombol Back & Forward browser / PWA; bebas duplikasi StrictMode)
  const navigateToTab = useCallback((nextTab: ActiveTab) => {
    if (activeTabRef.current === nextTab) return;
    activeTabRef.current = nextTab;
    setActiveTab(nextTab);
    try {
      const nextHash = nextTab === 'beranda' ? '#' : `#${nextTab}`;
      window.history.pushState({ tab: nextTab }, '', nextHash);
    } catch {
      // Abaikan pada sandbox terbatas
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Sinkronisasi document.title & fokus landmark utama saat tab berubah (WCAG SPA routing)
  useEffect(() => {
    document.title = `${TAB_LABELS[activeTab]} | Gaslyskills.hub`;
    if (!didMountTabRef.current) {
      didMountTabRef.current = true;
      return;
    }
    mainContentRef.current?.focus({ preventScroll: true });
  }, [activeTab]);

  // Persistensi preferensi pintasan 1-huruf (WCAG 2.1.4)
  useEffect(() => {
    try {
      window.localStorage.setItem(
        SINGLE_KEY_SHORTCUTS_STORAGE_KEY,
        String(singleKeyShortcutsEnabled)
      );
    } catch {
      // Abaikan jika storage penuh
    }
  }, [singleKeyShortcutsEnabled]);

  const handleOpenSpecificGuide = useCallback(
    (slug: string) => {
      setTargetGuideSlug(slug);
      navigateToTab('panduan');
    },
    [navigateToTab]
  );

  const handleOpenSpecificWebinar = useCallback(
    (slug: string) => {
      setTargetWebinarSlug(slug);
      navigateToTab('webinar');
    },
    [navigateToTab]
  );

  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      const stateTab = (e.state as { tab?: ActiveTab } | null)?.tab;
      if (stateTab && VALID_TABS.includes(stateTab)) {
        setActiveTab(stateTab);
        return;
      }
      const parsedTab = parseTabFromHash();
      if (parsedTab) {
        setActiveTab(parsedTab);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Gesture swipe-kanan (zona aman 20px–96px dari tepi kiri) untuk membuka sidebar mobile & tablet
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let tracking = false;

    const onTouchStart = (e: TouchEvent) => {
      if (window.innerWidth >= 1024 || mobileSidebarOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target?.closest(
          '.gc-stage, .trust-marquee-row, input, textarea, select, pre, [role="dialog"]'
        )
      ) {
        return;
      }
      const t = e.touches[0];
      if (!t) return;
      const maxEdgeX = Math.max(220, window.innerWidth * 0.55);
      if (t.clientX >= 18 && t.clientX <= maxEdgeX) {
        startX = t.clientX;
        startY = t.clientY;
        tracking = true;
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!tracking) return;
      tracking = false;
      const t = e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - startX;
      const dy = Math.abs(t.clientY - startY);
      if (dx > 44 && dy < 56 && dx > dy * 1.2) {
        setMobileSidebarOpen(true);
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [mobileSidebarOpen]);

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

  // Pintasan Keyboard & Command Palette Global (tidak membajak Ctrl/Cmd/Alt browser!)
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
        return;
      }

      const hasOpenDialog = Boolean(document.querySelector('[role="dialog"], dialog[open]'));
      if (isTyping || commandOpen || hasOpenDialog) return;

      if (e.altKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        window.history.back();
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (!singleKeyShortcutsEnabled) return;

      if (e.key === '/') {
        e.preventDefault();
        navigateToTab('galeri');
        requestAnimationFrame(() => {
          setTimeout(() => gallerySearchRef.current?.focus(), 80);
        });
      } else if (e.key === '?') {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'd') {
        e.preventDefault();
        handleToggleTheme();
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
  }, [commandOpen, handleToggleTheme, navigateToTab, shortcutsOpen, singleKeyShortcutsEnabled]);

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
      navigateToTab('masuk');
      pushToast('Silakan masuk terlebih dahulu untuk menyimpan favorit.', 'info');
      return;
    }
    const exists = favoriteAppIds.includes(appId);
    const nextIds = exists
      ? favoriteAppIds.filter((id) => id !== appId)
      : [...favoriteAppIds, appId];
    setFavoriteAppIds(nextIds);
    writeLocalIds(LOCAL_FAV_APPS_KEY, nextIds);
    pushToast(exists ? 'Dihapus dari favorit.' : 'Disimpan ke favorit.', 'success');
    try {
      await syncToggleFavorite({
        userId: user.id,
        targetType: 'app',
        targetId: appId,
        currentlyFavorited: exists
      });
    } catch {
      setFavoriteAppIds(favoriteAppIds);
      writeLocalIds(LOCAL_FAV_APPS_KEY, favoriteAppIds);
      pushToast('Gagal menyinkronkan favorit ke server.', 'error');
    }
  }

  async function handleToggleGuideFavorite(guideId: string) {
    if (!user) {
      navigateToTab('masuk');
      pushToast('Silakan masuk terlebih dahulu untuk menyimpan favorit.', 'info');
      return;
    }
    const exists = favoriteGuideIds.includes(guideId);
    const nextIds = exists
      ? favoriteGuideIds.filter((id) => id !== guideId)
      : [...favoriteGuideIds, guideId];
    setFavoriteGuideIds(nextIds);
    writeLocalIds(LOCAL_FAV_GUIDES_KEY, nextIds);
    pushToast(exists ? 'Dihapus dari favorit.' : 'Disimpan ke favorit.', 'success');
    try {
      await syncToggleFavorite({
        userId: user.id,
        targetType: 'guide',
        targetId: guideId,
        currentlyFavorited: exists
      });
    } catch {
      setFavoriteGuideIds(favoriteGuideIds);
      writeLocalIds(LOCAL_FAV_GUIDES_KEY, favoriteGuideIds);
      pushToast('Gagal menyinkronkan favorit ke server.', 'error');
    }
  }

  async function handleRegisterWebinar(webinarId: string) {
    if (!user) {
      navigateToTab('masuk');
      pushToast('Masuk dengan Google untuk mendaftar webinar 1-klik.', 'info');
      return;
    }
    if (registeredWebinarIds.includes(webinarId)) return;
    const nextIds = [...registeredWebinarIds, webinarId];
    setRegisteredWebinarIds(nextIds);
    writeLocalIds(LOCAL_REG_WEBINARS_KEY, nextIds);
    pushToast('Pendaftaran webinar berhasil dicatat.', 'success');
    try {
      await registerWebinarOneClick({ webinarId, user });
    } catch {
      setRegisteredWebinarIds(registeredWebinarIds);
      writeLocalIds(LOCAL_REG_WEBINARS_KEY, registeredWebinarIds);
      pushToast('Pendaftaran webinar gagal tersimpan di server.', 'error');
    }
  }

  async function handleGoogleLogin() {
    if (isLiveSupabase) {
      await signInWithGoogle();
      return;
    }
    if (!import.meta.env.DEV) {
      pushToast('Autentikasi belum dikonfigurasi pada build produksi ini.', 'error');
      return;
    }
    setUser({
      id: 'preview-member-01',
      email: 'member@gaslyskills.id',
      full_name: 'Member Pratinjau',
      role: 'ADMIN',
      membership_status: 'ACTIVE'
    });
    navigateToTab('member');
    pushToast('Masuk sebagai Member Pratinjau lokal (mode DEV).', 'success');
  }

  async function handleLogout() {
    if (isLiveSupabase) {
      await signOutUser();
      setFavoriteAppIds([]);
      setFavoriteGuideIds([]);
      setRegisteredWebinarIds([]);
    }
    setUser(null);
    if (activeTab === 'admin') {
      navigateToTab('beranda');
    }
    pushToast('Anda telah keluar dari sesi.', 'info');
  }

  const hasActiveMembership = Boolean(user && user.membership_status === 'ACTIVE');

  if (isMisconfiguredProd) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-bg-base text-text-primary p-6">
        <div className="max-w-md w-full rounded-2xl border border-border-subtle bg-surface p-8 text-center space-y-4">
          <h1 className="font-display font-extrabold text-xl">Konfigurasi Produksi Belum Lengkap</h1>
          <p className="text-sm text-text-secondary leading-relaxed">
            Variabel lingkungan Supabase (<code>VITE_SUPABASE_URL</code> dan{' '}
            <code>VITE_SUPABASE_ANON_KEY</code>) belum diatur saat build produksi ini dibuat.
          </p>
          <p className="text-xs text-text-helper">
            Hubungi administrator untuk melengkapi environment variables di Cloudflare Pages lalu deploy ulang.
          </p>
        </div>
      </main>
    );
  }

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
              className="pointer-events-auto relative overflow-hidden rounded-xl bg-surface border border-border-subtle saas-modal p-3.5 text-xs font-medium"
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
                  <Info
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
        onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        onOpenCommandPalette={() => setCommandOpen(true)}
        user={user}
        onOpenLogin={() => navigateToTab('masuk')}
        onLogout={() => void handleLogout()}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        canInstallPwa={Boolean(deferredInstall)}
        onInstallPwa={() => void handleInstallPwa()}
      />

      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        Halaman aktif: {TAB_LABELS[activeTab]}
      </div>

      <main ref={mainContentRef} id="main-content" tabIndex={-1} className={activeTab === 'masuk' ? 'relative flex-1 focus:outline-none' : 'relative flex-1 pb-12 lg:pb-14 focus:outline-none'}>
        {/* Contextual Back + Breadcrumb Bar on Sub-Pages */}
        {activeTab !== 'beranda' && activeTab !== 'masuk' && (
          <div className="border-b border-border-subtle/70 bg-surface/95">
            <div className="max-w-6xl mx-auto px-4 lg:px-6 py-2.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-text-helper">
                <button
                  type="button"
                  onClick={() => navigateToTab('beranda')}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-bg-soft border border-border-subtle/80 text-text-secondary hover:text-text-primary font-bold transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Beranda</span>
                </button>
                <span>/</span>
                <span className="font-semibold text-text-primary">{TAB_LABELS[activeTab]}</span>
              </div>
            </div>
          </div>
        )}

        {/* Transisi antar halaman langsung (tanpa mode="wait" deadlock & tanpa lazy blank flash) */}
        <motion.div
          key={activeTab}
          className="relative"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {activeTab === 'beranda' &&
            (user && hasActiveMembership ? (
              /* MEMBER HOME: Langsung Dashboard Khusus Member Aktif + Alur Kerja (tanpa Hero/iklan) */
              <>
                <MemberSection
                  user={user}
                  apps={allApps}
                  guides={allGuides}
                  webinars={allWebinars}
                  favoriteAppIds={favoriteAppIds}
                  favoriteGuideIds={favoriteGuideIds}
                  registeredWebinarIds={registeredWebinarIds}
                  onOpenLogin={() => navigateToTab('masuk')}
                  onToggleAppFav={(id) => void handleToggleAppFavorite(id)}
                  onToggleGuideFav={(id) => void handleToggleGuideFavorite(id)}
                  onNavigateTab={navigateToTab}
                  onOpenGuide={handleOpenSpecificGuide}
                  onOpenWebinar={handleOpenSpecificWebinar}
                />
                <WorkflowTimelineSection />
              </>
            ) : user ? (
              /* LOGIN HOME (PENDING): Akun Gratis + Aktivasi Member + 3 Tingkat Akses + Opsi Jasa */
              <>
                <MemberSection
                  user={user}
                  apps={allApps}
                  guides={allGuides}
                  webinars={allWebinars}
                  favoriteAppIds={favoriteAppIds}
                  favoriteGuideIds={favoriteGuideIds}
                  registeredWebinarIds={registeredWebinarIds}
                  onOpenLogin={() => navigateToTab('masuk')}
                  onToggleAppFav={(id) => void handleToggleAppFavorite(id)}
                  onToggleGuideFav={(id) => void handleToggleGuideFavorite(id)}
                  onNavigateTab={navigateToTab}
                  onOpenGuide={handleOpenSpecificGuide}
                  onOpenWebinar={handleOpenSpecificWebinar}
                />
                <EcosystemInfoSection
                  user={user}
                  hasActiveMembership={hasActiveMembership}
                  appsCount={allApps.length}
                  guidesCount={allGuides.length}
                  webinarsCount={allWebinars.length}
                  onNavigateTab={navigateToTab}
                  onOpenLogin={() => navigateToTab('masuk')}
                  variant="login"
                />
                <PaketPerdanaSection compact />
              </>
            ) : (
              /* PUBLIC HOME: Ringkas, Fokus Karya + Jasa Paket Perdana + Visual AI Hub + Single CTA Masuk */
              <>
                <div className="quadrille-hero-band">
                  <HeroSection
                    appsCount={allApps.length}
                    guidesCount={allGuides.length}
                    upcomingWebinarsCount={allWebinars.filter((w) => w.status === 'upcoming').length}
                    onExploreGallery={() => {
                      document
                        .getElementById('galeri-section')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    onOpenJasa={() => {
                      document
                        .getElementById('paket-perdana-section')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    onOpenGuides={() => navigateToTab('panduan')}
                    onOpenWebinars={() => navigateToTab('webinar')}
                    onOpenSearch={() => setCommandOpen(true)}
                    config={siteSettings.hero}
                  />
                  <TrustMarqueeSection config={siteSettings.trustMarquee} />
                </div>
                <GallerySection
                  favoriteAppIds={favoriteAppIds}
                  onToggleFavorite={(id) => void handleToggleAppFavorite(id)}
                  searchInputRef={gallerySearchRef}
                  isLoggedIn={Boolean(user)}
                  hasActiveMembership={hasActiveMembership}
                  onOpenLogin={() => navigateToTab('masuk')}
                />
                <PaketPerdanaSection />
                <EcosystemInfoSection
                  user={user}
                  hasActiveMembership={hasActiveMembership}
                  appsCount={allApps.length}
                  guidesCount={allGuides.length}
                  webinarsCount={allWebinars.length}
                  onNavigateTab={navigateToTab}
                  onOpenLogin={() => navigateToTab('masuk')}
                  variant="public"
                />
                <HomeHighlightsSection
                  appsCount={allApps.length}
                  guides={allGuides}
                  webinars={allWebinars}
                  hasActiveMembership={hasActiveMembership}
                  onNavigateTab={navigateToTab}
                  onOpenGuide={handleOpenSpecificGuide}
                  onOpenWebinar={handleOpenSpecificWebinar}
                  onOpenLogin={() => navigateToTab('masuk')}
                />
                <MemberCtaSection
                  activeTab={activeTab}
                  user={user}
                  hasActiveMembership={hasActiveMembership}
                  appsCount={allApps.length}
                  guidesCount={allGuides.length}
                  webinarsCount={allWebinars.length}
                  favoriteCount={favoriteAppIds.length + favoriteGuideIds.length}
                  registeredCount={registeredWebinarIds.length}
                  onNavigateTab={navigateToTab}
                  onOpenLogin={() => navigateToTab('masuk')}
                />
              </>
            ))}

          {activeTab === 'galeri' && (
            <GallerySection
              favoriteAppIds={favoriteAppIds}
              onToggleFavorite={(id) => void handleToggleAppFavorite(id)}
              searchInputRef={gallerySearchRef}
              isLoggedIn={Boolean(user)}
              hasActiveMembership={hasActiveMembership}
              onOpenLogin={() => navigateToTab('masuk')}
              headingAs="h1"
            />
          )}

          {activeTab === 'panduan' && (
            <GuidesSection
              isLoggedIn={Boolean(user)}
              hasActiveMembership={hasActiveMembership}
              favoriteGuideIds={favoriteGuideIds}
              onToggleFavorite={(id) => void handleToggleGuideFavorite(id)}
              onOpenLogin={() => navigateToTab('masuk')}
              initialSlug={targetGuideSlug}
              onClearInitialSlug={() => setTargetGuideSlug(null)}
            />
          )}

          {activeTab === 'webinar' && (
            <WebinarSection
              registeredWebinarIds={registeredWebinarIds}
              isLoggedIn={Boolean(user)}
              hasActiveMembership={hasActiveMembership}
              onRegisterWebinar={(id) => void handleRegisterWebinar(id)}
              onOpenLogin={() => navigateToTab('masuk')}
              initialWebinarSlug={targetWebinarSlug}
              onClearInitialWebinarSlug={() => setTargetWebinarSlug(null)}
            />
          )}

          {activeTab === 'member' && (
            <MemberSection
              user={user}
              apps={allApps}
              guides={allGuides}
              webinars={allWebinars}
              favoriteAppIds={favoriteAppIds}
              favoriteGuideIds={favoriteGuideIds}
              registeredWebinarIds={registeredWebinarIds}
              onOpenLogin={() => navigateToTab('masuk')}
              onToggleAppFav={(id) => void handleToggleAppFavorite(id)}
              onToggleGuideFav={(id) => void handleToggleGuideFavorite(id)}
              onNavigateTab={navigateToTab}
              onOpenGuide={handleOpenSpecificGuide}
              onOpenWebinar={handleOpenSpecificWebinar}
            />
          )}

          {activeTab === 'admin' &&
            (user?.role === 'ADMIN' ? (
              <AdminSection
                apps={allApps}
                guides={allGuides}
                webinars={allWebinars}
                onAppSaved={(saved) => {
                  setLocalAddedApps((prev) => [
                    saved,
                    ...prev.filter((a) => a.slug !== saved.slug)
                  ]);
                  void queryClient.invalidateQueries({ queryKey: ['apps-showcase'] });
                }}
                onNotify={pushToast}
              />
            ) : (
              <section className="max-w-xl mx-auto px-4 lg:px-6 pt-10 pb-12">
                <div className="rounded-2xl border border-border-subtle bg-surface p-8 text-center space-y-4 saas-card">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-badge-dark text-on-badge-dark flex items-center justify-center">
                    <Lock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h1 className="font-display font-extrabold text-xl text-text-primary">
                    Akses Khusus Admin
                  </h1>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Halaman Panel Admin hanya dapat dibuka oleh akun dengan peran{' '}
                    <code className="font-mono font-bold">ADMIN</code>.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    {!user && (
                      <button
                        type="button"
                        onClick={() => navigateToTab('masuk')}
                        className="min-h-[44px] px-5 rounded-xl bg-accent-tangerine text-on-accent-tangerine text-sm font-bold shadow-sm"
                      >
                        Masuk Akun Admin
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => navigateToTab('beranda')}
                      className="min-h-[44px] px-5 rounded-xl border border-border-subtle bg-bg-soft text-sm font-bold text-text-primary"
                    >
                      Kembali ke Beranda
                    </button>
                  </div>
                </div>
              </section>
            ))}

          {activeTab === 'privacy' && <PrivacySection />}

          {activeTab === 'masuk' && (
            <LoginPage
              user={user}
              isLiveSupabase={isLiveSupabase}
              onGoogleLogin={handleGoogleLogin}
              onNavigateTab={navigateToTab}
            />
          )}
        </motion.div>
      </main>

      {/* Structured Footer */}
      {activeTab !== 'masuk' && (
        <FooterSection
          activeTab={activeTab}
          user={user}
          onNavigateTab={navigateToTab}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onOpenShortcuts={() => setShortcutsOpen(true)}
        />
      )}

      <MobileSidebarDrawer
        open={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        activeTab={activeTab}
        onSelectTab={navigateToTab}
        user={user}
        onOpenLogin={() => navigateToTab('masuk')}
        onLogout={() => void handleLogout()}
        onOpenCommandPalette={() => setCommandOpen(true)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        canInstallPwa={Boolean(deferredInstall)}
        onInstallPwa={() => void handleInstallPwa()}
      />
      {activeTab !== 'masuk' && !(user && hasActiveMembership && activeTab === 'beranda') && <FoxMascot activeTab={activeTab} />}

      {/* Global Command Palette (Ctrl/Cmd + K) */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        apps={allApps}
        guides={allGuides}
        webinars={allWebinars}
        theme={theme}
        isAdmin={user?.role === 'ADMIN'}
        hasActiveMembership={hasActiveMembership}
        canInstallPwa={Boolean(deferredInstall)}
        onOpenLogin={() => navigateToTab('masuk')}
        onSelectTab={navigateToTab}
        onOpenAppUrl={(url) => window.open(url, '_blank', 'noopener,noreferrer')}
        onOpenGuide={handleOpenSpecificGuide}
        onOpenWebinar={handleOpenSpecificWebinar}
        onToggleTheme={() => handleToggleTheme()}
        onInstallPwa={() => void handleInstallPwa()}
        onOpenShortcuts={() => setShortcutsOpen(true)}
      />

      {/* Upgraded Keyboard Shortcuts Cheat-Sheet Modal */}
      <AnimatePresence>
        {shortcutsOpen && (
          <motion.div
            ref={shortcutsModalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="shortcuts-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-0 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShortcutsOpen(false);
            }}
          >
            <motion.div
              initial={{ y: 24, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              {...shortcutsSwipe.swipeHandlers}
              style={shortcutsSwipe.swipeStyle}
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

              <div className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-bg-soft/70 px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-text-primary">
                    Aktifkan pintasan 1-huruf (1–5, D, /, ?)
                  </p>
                  <p className="text-[11px] text-text-helper">
                    Matikan bila mengganggu pembaca layar atau dikte suara.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={singleKeyShortcutsEnabled}
                  aria-label="Aktifkan pintasan 1-huruf"
                  onClick={() => setSingleKeyShortcutsEnabled((prev) => !prev)}
                  className={`relative shrink-0 inline-flex items-center min-w-[48px] min-h-[44px] px-1 rounded-full transition-colors ${
                    singleKeyShortcutsEnabled ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <span
                    className={`w-11 h-6 rounded-full p-0.5 flex items-center transition-colors ${
                      singleKeyShortcutsEnabled
                        ? 'bg-accent-tangerine justify-end'
                        : 'bg-border-subtle justify-start'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-surface shadow-sm" />
                  </span>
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
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <QueryClientProvider client={queryClient}>
          <HubContent />
        </QueryClientProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
