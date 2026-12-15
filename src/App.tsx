import React, { Suspense, useEffect, useRef, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'framer-motion';
import { AlertCircle, CheckCircle2, LogIn, X } from 'lucide-react';
import { ActiveTab, MemberProfile } from './types/hub';
import { SEED_APPS, SEED_GUIDES, SEED_WEBINARS } from './data/seedData';
import {
  fetchCurrentMemberProfile,
  getSupabaseClient,
  isLiveSupabase,
  signInWithGoogle,
  signOutUser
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
          const profile = await fetchCurrentMemberProfile(authUser.id);
          setUser(
            profile || {
              id: authUser.id,
              email: authUser.email || '',
              full_name: authUser.user_metadata?.full_name || 'Member',
              role: 'USER',
              membership_status: 'PENDING'
            }
          );
        }
      });

      const { data: sub } = client.auth.onAuthStateChange((_event, session) => {
        if (!session?.user) {
          setUser(null);
        }
      });
      unsubscribe = () => sub.subscription.unsubscribe();
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  function handleToggleAppFavorite(appId: string) {
    if (!user) {
      setLoginModalOpen(true);
      pushToast('Silakan masuk terlebih dahulu untuk menyimpan favorit.', 'info');
      return;
    }
    setFavoriteAppIds((prev) => {
      const exists = prev.includes(appId);
      pushToast(exists ? 'Dihapus dari favorit.' : 'Disimpan ke favorit.', 'success');
      return exists ? prev.filter((id) => id !== appId) : [...prev, appId];
    });
  }

  function handleToggleGuideFavorite(guideId: string) {
    if (!user) {
      setLoginModalOpen(true);
      pushToast('Silakan masuk terlebih dahulu untuk menyimpan favorit.', 'info');
      return;
    }
    setFavoriteGuideIds((prev) => {
      const exists = prev.includes(guideId);
      pushToast(exists ? 'Dihapus dari favorit.' : 'Disimpan ke favorit.', 'success');
      return exists ? prev.filter((id) => id !== guideId) : [...prev, guideId];
    });
  }

  function handleRegisterWebinar(webinarId: string) {
    if (!user) {
      setLoginModalOpen(true);
      pushToast('Masuk dengan Google untuk mendaftar webinar 1-klik.', 'info');
      return;
    }
    setRegisteredWebinarIds((prev) => (prev.includes(webinarId) ? prev : [...prev, webinarId]));
    pushToast('Pendaftaran webinar berhasil dicatat.', 'success');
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
    pushToast('Masuk sebagai Member Pratinjau.', 'success');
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
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg-base)', color: 'var(--text-primary)' }}>
      <div aria-live="polite" className="fixed top-20 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              borderLeftWidth: '4px',
              borderLeftColor: t.variant === 'error' ? '#991B1B' : t.variant === 'success' ? '#166534' : 'var(--accent-solid)'
            }}
            className="pointer-events-auto flex items-start gap-2.5 p-3.5 rounded-xl border shadow-md text-xs font-medium"
          >
            {t.variant === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0 text-red-700" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
            )}
            <span className="flex-1">{t.message}</span>
            <button type="button" aria-label="Tutup notifikasi" onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))}>
              <X className="w-4 h-4" aria-hidden="true" />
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
              appsCount={SEED_APPS.length}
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
              onToggleFavorite={handleToggleAppFavorite}
              searchInputRef={gallerySearchRef}
            />
          </>
        )}

        {activeTab === 'galeri' && (
          <GallerySection
            favoriteAppIds={favoriteAppIds}
            onToggleFavorite={handleToggleAppFavorite}
            searchInputRef={gallerySearchRef}
          />
        )}

        {activeTab === 'panduan' && (
          <GuidesSection
            hasActiveMembership={hasActiveMembership}
            favoriteGuideIds={favoriteGuideIds}
            onToggleFavorite={handleToggleGuideFavorite}
            onOpenLogin={() => setLoginModalOpen(true)}
          />
        )}

        {activeTab === 'webinar' && (
          <WebinarSection
            registeredWebinarIds={registeredWebinarIds}
            hasActiveMembership={hasActiveMembership}
            onRegisterWebinar={handleRegisterWebinar}
            onOpenLogin={() => setLoginModalOpen(true)}
          />
        )}

        <Suspense
          fallback={
            <div className="max-w-5xl mx-auto px-4 py-12">
              <div className="h-48 rounded-2xl animate-pulse" style={{ backgroundColor: 'var(--bg-surface)' }} />
            </div>
          }
        >
          {activeTab === 'member' && (
            <MemberSection
              user={user}
              apps={SEED_APPS}
              guides={SEED_GUIDES}
              webinars={SEED_WEBINARS}
              favoriteAppIds={favoriteAppIds}
              favoriteGuideIds={favoriteGuideIds}
              registeredWebinarIds={registeredWebinarIds}
              onOpenLogin={() => setLoginModalOpen(true)}
              onToggleAppFav={handleToggleAppFavorite}
              onToggleGuideFav={handleToggleGuideFavorite}
            />
          )}

          {activeTab === 'admin' && user?.role === 'ADMIN' && (
            <AdminSection apps={SEED_APPS} guides={SEED_GUIDES} webinars={SEED_WEBINARS} onNotify={pushToast} />
          )}

          {activeTab === 'privacy' && <PrivacySection />}
        </Suspense>
      </main>

      <footer
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        className="border-t py-6 pb-24 lg:pb-6"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3 text-xs" style={{ color: 'var(--text-helper)' }}>
          <p>© {new Date().getFullYear()} Gaslyskills Hub — Ekosistem WebApps &amp; Komunitas.</p>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => setActiveTab('privacy')} className="hover:underline">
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
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-0 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLoginModalOpen(false);
          }}
        >
          <div
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            className="w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl border p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 id="login-modal-title" className="text-lg font-extrabold">Masuk ke Gaslyskills Hub</h2>
              <button
                type="button"
                aria-label="Tutup modal login"
                onClick={() => setLoginModalOpen(false)}
                className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center hover:bg-black/5"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
              Gunakan akun Google untuk menyimpan favorit, mendaftar webinar 1-klik, dan membuka panduan eksklusif member.
            </p>
            <button
              type="button"
              onClick={() => void handleGoogleLogin()}
              style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-text-on-solid)' }}
              className="w-full min-h-[44px] rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2"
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
