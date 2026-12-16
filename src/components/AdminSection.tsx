import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AppWindow,
  CheckCircle2,
  ExternalLink,
  Globe,
  Lock,
  Pencil,
  Plus,
  Search,
  Sheet,
  X
} from 'lucide-react';
import { isLiveSupabase, upsertAppShowcase } from '../lib/supabaseClient';
import { AppShowcaseDetail, GuideDetail, WebinarListItem } from '../types/hub';

interface AdminSectionProps {
  apps: AppShowcaseDetail[];
  guides: GuideDetail[];
  webinars: WebinarListItem[];
  onAppSaved: (saved: AppShowcaseDetail) => void;
  onNotify: (msg: string, variant?: 'success' | 'error' | 'info') => void;
}

const DEFAULT_THUMB =
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80';

export const AdminSection: React.FC<AdminSectionProps> = ({
  apps,
  guides,
  webinars,
  onAppSaved,
  onNotify
}) => {
  const [search, setSearch] = useState('');
  const [accessFilter, setAccessFilter] = useState<'ALL' | 'PUBLIC' | 'MEMBER'>('ALL');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Kasir & UMKM');
  const [badgeType, setBadgeType] = useState<'PUBLIC' | 'MEMBER'>('PUBLIC');
  const [appUrl, setAppUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState(DEFAULT_THUMB);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return apps.filter((a) => {
      if (accessFilter !== 'ALL' && a.badge_type !== accessFilter) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q)
      );
    });
  }, [accessFilter, apps, search]);

  const publicCount = apps.filter((a) => a.badge_type === 'PUBLIC').length;
  const memberCount = apps.filter((a) => a.badge_type === 'MEMBER').length;
  const publicPct = apps.length > 0 ? Math.round((publicCount / apps.length) * 100) : 0;

  function openCreateDrawer() {
    setEditingSlug(null);
    setTitle('');
    setCategory('Kasir & UMKM');
    setBadgeType('PUBLIC');
    setAppUrl('');
    setSummary('');
    setThumbnailUrl(DEFAULT_THUMB);
    setDrawerOpen(true);
  }

  function openEditDrawer(app: AppShowcaseDetail) {
    setEditingSlug(app.slug);
    setTitle(app.title);
    setCategory(app.category);
    setBadgeType(app.badge_type);
    setAppUrl(app.app_url);
    setSummary(app.summary);
    setThumbnailUrl(app.thumbnail_url || DEFAULT_THUMB);
    setDrawerOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !appUrl.trim()) {
      onNotify('Nama WebApp dan URL aplikasi wajib diisi.', 'error');
      return;
    }
    setSaving(true);
    try {
      const slug =
        editingSlug ||
        title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') ||
        `app-${Date.now()}`;
      const saved = await upsertAppShowcase({
        slug,
        title: title.trim(),
        summary: summary.trim() || 'Aplikasi WebApps komunitas Gaslyskills.',
        description_md: summary.trim() || 'Aplikasi WebApps komunitas Gaslyskills.',
        category,
        badge_type: badgeType,
        app_url: appUrl.trim(),
        thumbnail_url: thumbnailUrl.trim() || DEFAULT_THUMB,
        is_featured: false
      });
      onAppSaved(saved);
      onNotify(
        editingSlug
          ? `Perubahan pada "${saved.title}" berhasil disimpan.`
          : `"${saved.title}" berhasil ditambahkan ke katalog.`,
        'success'
      );
      setDrawerOpen(false);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Gagal menyimpan WebApp.', 'error');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-12 flex flex-col gap-6">
      {/* Admin Header + Tambah WebApp CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
            Manajemen ekosistem katalog
          </span>
          <h1 className="font-display font-extrabold text-3xl lg:text-[32px] lg:leading-[38px] tracking-[-0.02em] text-text-primary">
            Panel Admin WebApps
          </h1>
        </div>
        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.96 }}
          onClick={openCreateDrawer}
          data-guide-target="admin-add-btn"
          data-guide-perch="left"
          data-guide-mood="pointing"
          data-guide-tip="Klik untuk menambah WebApp baru ke katalog komunitas."
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm self-start sm:self-auto transition-colors"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Tambah WebApp</span>
        </motion.button>
      </div>

      {/* 3 Elevated SaaS KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface border border-border-subtle rounded-2xl p-5 flex flex-col gap-2 saas-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-secondary">Total WebApps</span>
            <span className="w-8 h-8 rounded-lg bg-accent-cream text-on-accent-cream inline-flex items-center justify-center">
              <AppWindow className="w-4 h-4" />
            </span>
          </div>
          <span className="font-display font-extrabold text-3xl text-text-primary tabular-nums">
            {apps.length}
          </span>
          <div className="w-full h-1.5 rounded-full bg-bg-soft overflow-hidden">
            <div className="h-full bg-accent-tangerine rounded-full" style={{ width: '100%' }} />
          </div>
        </div>

        <div className="bg-surface border border-border-subtle rounded-2xl p-5 flex flex-col gap-2 saas-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-secondary">Akses Publik</span>
            <span className="w-8 h-8 rounded-lg bg-accent-sage text-on-accent-sage inline-flex items-center justify-center">
              <Globe className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display font-extrabold text-3xl text-text-primary tabular-nums">
              {publicCount}
            </span>
            <span className="font-mono text-xs font-semibold text-text-helper tabular-nums">
              {publicPct}%
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-bg-soft overflow-hidden">
            <div
              className="h-full bg-accent-sage rounded-full transition-all duration-300"
              style={{ width: `${publicPct}%` }}
            />
          </div>
        </div>

        <div className="bg-surface border border-border-subtle rounded-2xl p-5 flex flex-col gap-2 saas-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-text-secondary">Eksklusif Member</span>
            <span className="w-8 h-8 rounded-lg bg-badge-dark text-on-badge-dark inline-flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display font-extrabold text-3xl text-text-primary tabular-nums">
              {memberCount}
            </span>
            <span className="font-mono text-xs font-semibold text-text-helper tabular-nums">
              {100 - publicPct}%
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-bg-soft overflow-hidden">
            <div
              className="h-full bg-badge-dark rounded-full transition-all duration-300"
              style={{ width: `${100 - publicPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Google Sheets Outbox Bridge Status Strip */}
      <div className="rounded-2xl border border-border-subtle bg-surface p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 saas-card">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-accent-sage text-on-accent-sage inline-flex items-center justify-center shrink-0">
            <Sheet className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="text-sm">
            <p className="font-bold text-text-primary">
              Google Sheets Bridge ({isLiveSupabase ? 'Mode Live Hybrid' : 'Mode Pratinjau Lokal'})
            </p>
            <p className="text-xs text-text-secondary">
              {guides.length} panduan &amp; {webinars.length} webinar terpantau • Outbox ke{' '}
              <code className="font-mono">REKAP_WEBINAR</code> &amp;{' '}
              <code className="font-mono">REKAP_MEMBER</code> aktif via Edge Function.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-status-success-bg text-status-success-text text-xs font-bold self-start sm:self-auto">
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          Siap Sinkron
        </span>
      </div>

      {/* Search + Access Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-text-helper absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari WebApp, kategori, atau ringkasan..."
            aria-label="Cari WebApp di katalog admin"
            className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-full bg-surface border border-border-subtle text-sm font-medium text-text-primary placeholder:text-text-helper shadow-sm focus:outline-none focus:border-accent-tangerine"
          />
          {search && (
            <button
              type="button"
              aria-label="Hapus pencarian"
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-bg-soft text-text-secondary inline-flex items-center justify-center"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="inline-flex items-center gap-0.5 p-1 rounded-full bg-bg-soft border border-border-subtle/70 text-xs font-bold self-start sm:self-auto">
          {(
            [
              { id: 'ALL', label: 'Semua' },
              { id: 'PUBLIC', label: 'PUBLIC' },
              { id: 'MEMBER', label: 'MEMBER' }
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setAccessFilter(opt.id)}
              className={`px-3.5 py-2 rounded-full transition-colors ${
                accessFilter === opt.id
                  ? 'bg-surface text-text-primary shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Table (hidden on mobile < 768px) */}
      <div className="hidden md:block bg-surface border border-border-subtle rounded-2xl overflow-hidden saas-card">
        <table className="w-full text-left border-collapse">
          <thead className="bg-bg-soft border-b border-border-subtle">
            <tr>
              <th className="px-5 py-3.5 text-xs font-bold text-text-secondary">Nama WebApp</th>
              <th className="px-4 py-3.5 text-xs font-bold text-text-secondary">Kategori</th>
              <th className="px-4 py-3.5 text-xs font-bold text-text-secondary">Akses</th>
              <th className="px-5 py-3.5 text-xs font-bold text-text-secondary text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {filtered.map((app) => (
              <tr key={app.id} className="hover:bg-bg-soft/50 transition-colors">
                <td className="px-5 py-4">
                  <p className="font-bold text-sm text-text-primary">{app.title}</p>
                  <p className="text-xs text-text-secondary line-clamp-1">{app.summary}</p>
                </td>
                <td className="px-4 py-4">
                  <span className="px-2.5 py-1 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold">
                    {app.category}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                      app.badge_type === 'MEMBER'
                        ? 'bg-badge-dark text-on-badge-dark'
                        : 'bg-bg-soft text-text-secondary'
                    }`}
                  >
                    {app.badge_type === 'MEMBER' ? (
                      <Lock className="w-3 h-3" aria-hidden="true" />
                    ) : (
                      <Globe className="w-3 h-3" aria-hidden="true" />
                    )}
                    {app.badge_type}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditDrawer(app)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-border-subtle text-xs font-bold text-text-primary hover:bg-bg-soft transition-colors"
                    >
                      <Pencil className="w-3 h-3" />
                      Ubah
                    </button>
                    <a
                      href={app.app_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-bg-soft text-xs font-bold text-text-primary hover:bg-accent-tangerine hover:text-on-accent-tangerine transition-colors"
                    >
                      <span>Buka</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Cards (md:hidden) */}
      <div className="md:hidden flex flex-col gap-3">
        {filtered.map((app) => (
          <article
            key={app.id}
            className="bg-surface border border-border-subtle rounded-2xl p-4 space-y-2.5 saas-card"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold">
                {app.category}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                  app.badge_type === 'MEMBER'
                    ? 'bg-badge-dark text-on-badge-dark'
                    : 'bg-bg-soft text-text-secondary'
                }`}
              >
                {app.badge_type}
              </span>
            </div>
            <h2 className="font-display font-bold text-base text-text-primary">{app.title}</h2>
            <p className="text-xs text-text-secondary line-clamp-2">{app.summary}</p>
            <div className="pt-1 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => openEditDrawer(app)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-border-subtle text-xs font-bold text-text-primary"
              >
                <Pencil className="w-3 h-3" />
                Ubah
              </button>
              <a
                href={app.app_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-accent-stroke"
              >
                <span>Buka URL</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Animated Slide-Over Drawer (Desktop) / Bottom Sheet (<640px) */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-drawer-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end bg-black/55 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) setDrawerOpen(false);
            }}
          >
            <motion.div
              initial={{ x: '100%', opacity: 0.6 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0.6 }}
              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              className="w-full sm:max-w-md bg-surface border-t sm:border-t-0 sm:border-l border-border-subtle rounded-t-3xl sm:rounded-none p-6 overflow-y-auto flex flex-col gap-5 max-h-[92vh] sm:max-h-full saas-modal"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[11px] font-bold text-accent-stroke uppercase">
                    {editingSlug ? 'Mode Sunting' : 'Katalog Baru'}
                  </span>
                  <h2
                    id="admin-drawer-title"
                    className="font-display font-extrabold text-xl text-text-primary"
                  >
                    {editingSlug ? 'Ubah Detail WebApp' : 'Tambah WebApp Baru'}
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Tutup panel WebApp"
                  onClick={() => setDrawerOpen(false)}
                  className="w-9 h-9 rounded-full border border-border-subtle inline-flex items-center justify-center hover:bg-bg-soft"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Live Card Preview */}
              <div className="rounded-xl border border-border-subtle bg-bg-soft/60 p-3 flex items-center gap-3">
                <div className="w-20 aspect-video rounded-lg overflow-hidden bg-bg-soft border border-border-subtle shrink-0">
                  <img
                    src={thumbnailUrl || DEFAULT_THUMB}
                    alt="Pratinjau"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-accent-cream text-on-accent-cream text-[10px] font-bold">
                      {category}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-text-helper">
                      {badgeType}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-text-primary truncate mt-1">
                    {title || 'Pratinjau Nama WebApp'}
                  </p>
                  <p className="text-[11px] text-text-secondary truncate">
                    {summary || 'Ringkasan singkat aplikasi akan tampil di sini.'}
                  </p>
                </div>
              </div>

              <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5 text-xs font-bold text-text-secondary">
                  Nama WebApp
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Contoh: KasirKu POS UMKM"
                    className="min-h-[44px] px-3.5 rounded-xl border border-border-subtle bg-surface text-sm font-medium text-text-primary focus:outline-none focus:border-accent-tangerine"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5 text-xs font-bold text-text-secondary">
                    Kategori
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="min-h-[44px] px-3 rounded-xl border border-border-subtle bg-surface text-sm font-medium text-text-primary focus:outline-none focus:border-accent-tangerine"
                    >
                      <option value="Kasir & UMKM">Kasir &amp; UMKM</option>
                      <option value="Inventaris">Inventaris</option>
                      <option value="CRM & Layanan">CRM &amp; Layanan</option>
                      <option value="Produktivitas">Produktivitas</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5 text-xs font-bold text-text-secondary">
                    Level Akses
                    <select
                      value={badgeType}
                      onChange={(e) => setBadgeType(e.target.value as 'PUBLIC' | 'MEMBER')}
                      className="min-h-[44px] px-3 rounded-xl border border-border-subtle bg-surface text-sm font-medium text-text-primary focus:outline-none focus:border-accent-tangerine"
                    >
                      <option value="PUBLIC">PUBLIC</option>
                      <option value="MEMBER">MEMBER</option>
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5 text-xs font-bold text-text-secondary">
                  URL Aplikasi
                  <input
                    type="url"
                    required
                    value={appUrl}
                    onChange={(e) => setAppUrl(e.target.value)}
                    placeholder="https://app.gaslyskills.id/kasirku"
                    className="min-h-[44px] px-3.5 rounded-xl border border-border-subtle bg-surface text-sm font-medium text-text-primary focus:outline-none focus:border-accent-tangerine"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-bold text-text-secondary">
                  URL Thumbnail (16:9)
                  <input
                    type="url"
                    value={thumbnailUrl}
                    onChange={(e) => setThumbnailUrl(e.target.value)}
                    className="min-h-[44px] px-3.5 rounded-xl border border-border-subtle bg-surface text-sm font-medium text-text-primary focus:outline-none focus:border-accent-tangerine"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-bold text-text-secondary">
                  Ringkasan Singkat
                  <textarea
                    rows={3}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Jelaskan kegunaan utama WebApp dalam 1-2 kalimat..."
                    className="p-3.5 rounded-xl border border-border-subtle bg-surface text-sm font-medium text-text-primary focus:outline-none focus:border-accent-tangerine"
                  />
                </label>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="min-h-[44px] px-5 rounded-full border border-border-subtle text-sm font-bold hover:bg-bg-soft"
                  >
                    Batal
                  </button>
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.96 }}
                    disabled={saving}
                    className="min-h-[44px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm disabled:opacity-60"
                  >
                    {saving ? 'Menyimpan...' : editingSlug ? 'Simpan Perubahan' : 'Simpan WebApp'}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
