import React, { Suspense, useEffect, useRef, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'framer-motion';
import { AlertCircle, CheckCircle2, LogIn, X } from 'lucide-react';
import { ActiveTab, AppShowcaseDetail, MemberProfile } from './types/hub';
import { SEED_APPS, SEED_GUIDES, SEED_WEBINARS } from './data/seedData';
import {
  fetchCurrentMemberProfile,
  fetchMemberFavorites,
  fetchMyWebinarRegistrations,
  getSupabaseClient,
  isLiveSupabase,
  registerWebinarOneClick,
  signInWithGoogle,
  signOutUser,
  syncToggleFavorite
} from './lib/supabaseClient';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { HeroSection } from './components/HeroSection';
import { GallerySection } from './components/GallerySection';
import { GuidesSection } from './components/GuidesSection';
import { WebinarSection } from './components/WebinarSection';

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

function HubContent() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('beranda');
  const [user, setUser] = useState<MemberProfile | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [catalogApps, setCatalogApps] = useState<AppShowcaseDetail[]>(SEED_APPS);
  const [favoriteAppIds, setFavoriteAppIds] = useState<string[]>([]);
  const [favoriteGuideIds, setFavoriteGuideIds] = useState<string[]>([]);
  const [registeredWebinarIds, setRegisteredWebinarIds] = useState<string[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const gallerySearchRef = useRef<HTMLInputElement>(null);

  function pushToast(message: string, variant: ToastItem['variant'] = 'info') {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }

  useEffect(() => {
    if (!isLiveSupabase) return;
    let unsubscribe: (() => void) | null = null;

    void getSupabaseClient().then((client) => {
      if (!client) return;
      void client.auth.getSession().then(async ({ data }) => {
        const authUser = data.session?.user;
        if (authUser) {
          const [profile, favs, regIds] = await Promise.all([
            fetchCurrentMemberProfile(authUser.id),
            fetchMemberFavorites(authUser.id),
            fetchMyWebinarRegistrations(authUser.id)
          ]);
          setUser(
            profile || {
              id: authUser.id,
              email: authUser.email || '',
              full_name: authUser.user_metadata?.full_name || 'Member',
              role: 'USER',
              membership_status: 'PENDING'
            }
          );
          setFavoriteAppIds(favs.appIds);
          setFavoriteGuideIds(favs.guideIds);
          setRegisteredWebinarIds(regIds);
        }
      });

      const { data: sub } = client.auth.onAuthStateChange((_event, session) => {
        if (!session?.user) {
          setUser(null);
          setFavoriteAppIds([]);
          setFavoriteGuideIds([]);
          setRegisteredWebinarIds([]);
        }
      });
      unsubscribe = () => sub.subscription.unsubscribe();
    });

    return () => {
      if (unsubscribe) unsubscribe();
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
    <div className="min-h-screen flex flex-col bg-bg-base text-text-primary">
      <div
        aria-live="polite"
        className="fixed top-20 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={`pointer-events-auto flex items-start gap-2.5 p-3.5 rounded-xl bg-surface border border-border-subtle border-l-4 shadow-md text-xs font-medium ${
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
          </div>
        ))}
      </div>

      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onFocusSearch={() => {
          setActiveTab('galeri');
          setTimeout(() => gallerySearchRef.current?.focus(), 80);
        }}
        user={user}
        onOpenLogin={() => setLoginModalOpen(true)}
        onLogout={() => void handleLogout()}
      />

      <main className="flex-1 pb-24 lg:pb-12">
        {activeTab === 'beranda' && (
          <>
            <HeroSection
              appsCount={catalogApps.length}
              guidesCount={SEED_GUIDES.length}
              upcomingWebinarsCount={SEED_WEBINARS.filter((w) => w.status === 'upcoming').length}
              onExploreGallery={() => {
                document.getElementById('galeri-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenGuides={() => setActiveTab('panduan')}
              onOpenWebinars={() => setActiveTab('webinar')}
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
                setCatalogApps((prev) => [saved, ...prev.filter((a) => a.slug !== saved.slug)]);
                void queryClient.invalidateQueries({ queryKey: ['apps-showcase'] });
              }}
              onNotify={pushToast}
            />
          )}

          {activeTab === 'privacy' && <PrivacySection />}
        </Suspense>
      </main>

      <footer className="bg-surface border-t border-border-subtle py-6 pb-24 lg:pb-6">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 flex flex-wrap items-center justify-between gap-3 text-xs text-text-helper">
          <p>© {new Date().getFullYear()} Gaslyskills.hub — Ekosistem WebApps &amp; Komunitas.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('privacy')}
              className="hover:text-text-primary hover:underline font-medium"
            >
              Kebijakan Privasi
            </button>
          </div>
        </div>
      </footer>

      <MobileBottomNav activeTab={activeTab} onSelectTab={setActiveTab} />

      {loginModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 p-0 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLoginModalOpen(false);
          }}
        >
          <div className="w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl bg-surface border border-border-subtle p-6 space-y-4">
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
            <button
              type="button"
              onClick={() => void handleGoogleLogin()}
              className="w-full min-h-[44px] rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              {isLiveSupabase ? 'Lanjutkan dengan Google' : 'Masuk Mode Pratinjau'}
            </button>
          </div>
        </div>
      )}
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
