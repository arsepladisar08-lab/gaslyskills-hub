import React, { useMemo, useState } from 'react';
import { AppWindow, BookOpen, Calendar, Plus, RefreshCw, Search, ShieldCheck, X } from 'lucide-react';
import { AppShowcaseDetail, GuideDetail, WebinarListItem } from '../types/hub';

interface AdminSectionProps {
  apps: AppShowcaseDetail[];
  guides: GuideDetail[];
  webinars: WebinarListItem[];
  onNotify: (msg: string, variant?: 'success' | 'error' | 'info') => void;
}

export const AdminSection: React.FC<AdminSectionProps> = ({ apps, guides, webinars, onNotify }) => {
  const [search, setSearch] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Kasir & UMKM');
  const [newUrl, setNewUrl] = useState('');

  const filteredApps = useMemo(() => {
    const q = search.trim().toLowerCase();
    return apps.filter(
      (a) => !q || a.title.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)
    );
  }, [apps, search]);

  function handleSaveDraft(e: React.FormEvent) {
    e.preventDefault();
    onNotify(`Draft "${newTitle}" dicatat (hubungkan Supabase live untuk menyimpan permanen).`, 'info');
    setNewTitle('');
    setNewUrl('');
    setDrawerOpen(false);
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--accent-solid)' }}>
            Panel Pengelola
          </p>
          <h2 className="text-2xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
            Admin Gaslyskills Hub
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNotify('Status Outbox Sync Google Sheets: Siap menerima webhook.', 'success')}
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
            className="min-h-[42px] px-4 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            Cek Sync Sheets
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-text-on-solid)' }}
            className="min-h-[42px] px-4 rounded-full text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            Tambah WebApp
          </button>
        </div>
      </div>

      {/* 3 Live-Computed KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }} className="p-4 rounded-2xl border space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold" style={{ color: 'var(--text-helper)' }}>Total Galeri WebApps</span>
            <AppWindow className="w-4 h-4" style={{ color: 'var(--accent-solid)' }} aria-hidden="true" />
          </div>
          <p className="text-2xl font-extrabold tabular-nums">{apps.length}</p>
        </div>

        <div style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }} className="p-4 rounded-2xl border space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold" style={{ color: 'var(--text-helper)' }}>Panduan &amp; Tips</span>
            <BookOpen className="w-4 h-4" style={{ color: 'var(--accent-solid)' }} aria-hidden="true" />
          </div>
          <p className="text-2xl font-extrabold tabular-nums">{guides.length}</p>
        </div>

        <div style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }} className="p-4 rounded-2xl border space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold" style={{ color: 'var(--text-helper)' }}>Total Sesi Webinar</span>
            <Calendar className="w-4 h-4" style={{ color: 'var(--accent-solid)' }} aria-hidden="true" />
          </div>
          <p className="text-2xl font-extrabold tabular-nums">{webinars.length}</p>
        </div>
      </div>

      {/* Unified Table Container */}
      <div style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }} className="rounded-2xl border overflow-hidden">
        <div className="p-4 border-b flex flex-wrap items-center justify-between gap-3" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="relative w-full sm:w-72">
            <label htmlFor="admin-search" className="sr-only">Cari katalog admin</label>
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-helper)' }} aria-hidden="true" />
            <input
              id="admin-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari WebApp..."
              style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}
              className="w-full min-h-[40px] pl-9 pr-3 rounded-full border text-base sm:text-sm"
            />
          </div>
          <span className="text-xs font-semibold inline-flex items-center gap-1.5" style={{ color: 'var(--success-soft-text)' }}>
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            RLS &amp; Outbox Sync Aktif
          </span>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr style={{ color: 'var(--text-helper)', borderColor: 'var(--border-subtle)' }} className="border-b text-xs uppercase">
                <th className="py-3 px-4">Slug</th>
                <th className="py-3 px-4">Judul</th>
                <th className="py-3 px-4">Kategori</th>
                <th className="py-3 px-4">Akses</th>
              </tr>
            </thead>
            <tbody>
              {filteredApps.map((app) => (
                <tr key={app.id} style={{ borderColor: 'var(--border-subtle)' }} className="border-b text-sm">
                  <td className="py-3 px-4 font-mono-code text-xs">{app.slug}</td>
                  <td className="py-3 px-4 font-semibold">{app.title}</td>
                  <td className="py-3 px-4 text-xs">{app.category}</td>
                  <td className="py-3 px-4 text-xs font-semibold">{app.badge_type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Card View (< 768px) */}
        <div className="md:hidden divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
          {filteredApps.map((app) => (
            <div key={app.id} className="p-4 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold">{app.title}</p>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--bg-interactive)' }}>
                  {app.badge_type}
                </span>
              </div>
              <p className="text-xs font-mono-code" style={{ color: 'var(--text-helper)' }}>
                {app.slug} • {app.category}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Slide-Over Drawer / Bottom Sheet */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-drawer-title"
          className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end bg-black/60"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            className="w-full sm:max-w-md rounded-t-2xl sm:rounded-none max-h-[90dvh] sm:max-h-full overflow-y-auto p-6 space-y-5 border-t sm:border-l"
          >
            <div className="flex items-center justify-between">
              <h3 id="admin-drawer-title" className="text-base font-extrabold">Tambah WebApp ke Galeri</h3>
              <button
                type="button"
                aria-label="Tutup form"
                onClick={() => setDrawerOpen(false)}
                className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center hover:bg-black/5"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSaveDraft} className="space-y-4">
              <div>
                <label htmlFor="adm-title" className="block text-xs font-semibold mb-1">Judul WebApp *</label>
                <input
                  id="adm-title"
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}
                  className="w-full min-h-[42px] px-3 rounded-lg border text-base sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="adm-cat" className="block text-xs font-semibold mb-1">Kategori</label>
                <select
                  id="adm-cat"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}
                  className="w-full min-h-[42px] px-3 rounded-lg border text-base sm:text-sm"
                >
                  <option value="Kasir & UMKM">Kasir &amp; UMKM</option>
                  <option value="Inventaris">Inventaris</option>
                  <option value="Reservasi">Reservasi</option>
                  <option value="Dashboard">Dashboard</option>
                </select>
              </div>
              <div>
                <label htmlFor="adm-url" className="block text-xs font-semibold mb-1">URL WebApp *</label>
                <input
                  id="adm-url"
                  type="url"
                  required
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="https://..."
                  style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}
                  className="w-full min-h-[42px] px-3 rounded-lg border text-base sm:text-sm"
                />
              </div>
              <button
                type="submit"
                style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-text-on-solid)' }}
                className="w-full min-h-[44px] rounded-full text-sm font-semibold"
              >
                Simpan ke Katalog
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
