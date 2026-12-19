import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSwipeToClose } from '../lib/useSwipeToClose';
import { useModalA11y } from '../lib/useModalA11y';
import {
  AlertCircle,
  AppWindow,
  Check,
  CheckCircle2,
  CloudUpload,
  Copy,
  ExternalLink,
  FolderSync,
  Globe,
  HardDrive,
  Image as ImageIcon,
  Lock,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Sheet,
  Trash2,
  Upload,
  X
} from 'lucide-react';
import {
  deleteGDriveMedia,
  fetchMediaAssets,
  isLiveSupabase,
  replaceGDriveMedia,
  syncGDriveMediaFolder,
  triggerSheetsCmsPush,
  uploadGDriveMedia,
  upsertAppShowcase
} from '../lib/supabaseClient';
import {
  normalizeGDriveImageUrl,
  readImageFileAsBase64,
  slugifyMediaSlot
} from '../lib/driveMedia';
import { DEFAULT_CATALOG_COVER } from '../lib/defaultSiteConfig';
import { safeHttpUrl } from '../lib/safeUrl';
import { AppShowcaseDetail, AppShowcaseListItem, GuideListItem, MediaAsset, WebinarListItem } from '../types/hub';

interface AdminSectionProps {
  apps: AppShowcaseListItem[];
  guides: GuideListItem[];
  webinars: WebinarListItem[];
  onAppSaved: (saved: AppShowcaseDetail) => void;
  onNotify: (msg: string, variant?: 'success' | 'error' | 'info') => void;
}

interface FieldErrors {
  title?: string;
  appUrl?: string;
}

const CATALOG_CATEGORIES = [
  'Keuangan & UMKM',
  'Workspace & Produktivitas',
  'Edukasi & Komunitas',
  'Landing Page',
  'AI & Marketing'
];

export const AdminSection: React.FC<AdminSectionProps> = ({
  apps,
  guides,
  webinars,
  onAppSaved,
  onNotify
}) => {
  const [adminTab, setAdminTab] = useState<'apps' | 'media'>('apps');
  const [search, setSearch] = useState('');
  const [accessFilter, setAccessFilter] = useState<'ALL' | 'PUBLIC' | 'MEMBER'>('ALL');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerModalRef = useRef<HTMLDivElement | null>(null);
  const drawerSwipe = useSwipeToClose({ onClose: () => setDrawerOpen(false) });
  useModalA11y(drawerOpen, drawerModalRef, () => setDrawerOpen(false));
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATALOG_CATEGORIES[0]);
  const [badgeType, setBadgeType] = useState<'PUBLIC' | 'MEMBER'>('PUBLIC');
  const [appUrl, setAppUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState(DEFAULT_CATALOG_COVER);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  // GDrive Media Manager state
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([]);
  const [loadingMedia, setLoadingMedia] = useState(false);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [syncingFolder, setSyncingFolder] = useState(false);
  const [pushingCms, setPushingCms] = useState(false);
  const [copiedUrlId, setCopiedUrlId] = useState<string | null>(null);
  const [newMediaLabel, setNewMediaLabel] = useState('');
  const [newMediaSlot, setNewMediaSlot] = useState('');
  const [replacingAsset, setReplacingAsset] = useState<MediaAsset | null>(null);

  const titleInputRef = useRef<HTMLInputElement>(null);
  const uploadInputRef = useRef<HTMLInputElement>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);
  const drawerUploadRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    setLoadingMedia(true);
    void fetchMediaAssets()
      .then((list) => {
        if (active) setMediaAssets(list);
      })
      .finally(() => {
        if (active) setLoadingMedia(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    setTimeout(() => titleInputRef.current?.focus(), 60);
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
    setCategory(CATALOG_CATEGORIES[0]);
    setBadgeType('PUBLIC');
    setAppUrl('');
    setSummary('');
    setThumbnailUrl(DEFAULT_CATALOG_COVER);
    setFieldErrors({});
    setDrawerOpen(true);
  }

  function openEditDrawer(app: AppShowcaseListItem) {
    setEditingSlug(app.slug);
    setTitle(app.title);
    setCategory(CATALOG_CATEGORIES.includes(app.category) ? app.category : CATALOG_CATEGORIES[0]);
    setBadgeType(app.badge_type);
    setAppUrl(app.app_url);
    setSummary(app.summary);
    setThumbnailUrl(app.thumbnail_url || DEFAULT_CATALOG_COVER);
    setFieldErrors({});
    setDrawerOpen(true);
  }

  function validateFields(): boolean {
    const next: FieldErrors = {};
    if (!title.trim() || title.trim().length < 3) {
      next.title = 'Nama WebApp minimal 3 karakter.';
    }
    const cleanUrl = appUrl.trim();
    if (!cleanUrl) {
      next.appUrl = 'URL aplikasi wajib diisi.';
    } else {
      try {
        const parsed = new URL(cleanUrl);
        if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
          next.appUrl = 'Gunakan URL yang diawali https:// atau http://.';
        }
      } catch {
        next.appUrl = 'Format URL tidak valid (contoh: https://app.gaslyskills.id).';
      }
    }
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateFields()) return;
    setSaving(true);
    try {
      const slug =
        editingSlug ||
        title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') ||
        `app-${Date.now()}`;
      const normalizedThumb = normalizeGDriveImageUrl(thumbnailUrl) || DEFAULT_CATALOG_COVER;
      const saved = await upsertAppShowcase({
        slug,
        title: title.trim(),
        summary: summary.trim() || 'Aplikasi WebApps komunitas Gaslyskills.',
        description_md: summary.trim() || 'Aplikasi WebApps komunitas Gaslyskills.',
        category,
        badge_type: badgeType,
        app_url: appUrl.trim(),
        thumbnail_url: normalizedThumb,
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

  async function handleUploadNewMedia(file: File, customSlot?: string, customLabel?: string) {
    setUploadingMedia(true);
    try {
      const encoded = await readImageFileAsBase64(file);
      const slotKey = slugifyMediaSlot(customSlot || newMediaSlot || file.name);
      const label = (customLabel || newMediaLabel || file.name).trim();
      const uploaded = await uploadGDriveMedia({
        ...encoded,
        slotKey,
        label
      });
      setMediaAssets((prev) => [uploaded, ...prev.filter((m) => m.slot_key !== uploaded.slot_key)]);
      setNewMediaLabel('');
      setNewMediaSlot('');
      onNotify(`Gambar "${uploaded.label}" berhasil diunggah ke Google Drive & disinkronkan.`, 'success');
      return uploaded;
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Gagal mengunggah gambar ke Google Drive.', 'error');
      return null;
    } finally {
      setUploadingMedia(false);
    }
  }

  async function handleReplaceMediaFile(file: File) {
    if (!replacingAsset) return;
    setUploadingMedia(true);
    try {
      const encoded = await readImageFileAsBase64(file);
      const replaced = await replaceGDriveMedia({
        oldDriveFileId: replacingAsset.drive_file_id,
        ...encoded,
        slotKey: replacingAsset.slot_key,
        label: replacingAsset.label
      });
      setMediaAssets((prev) =>
        prev.map((m) => (m.slot_key === replaced.slot_key ? replaced : m))
      );
      onNotify(`Gambar pada slot "${replaced.slot_key}" berhasil diganti di Google Drive.`, 'success');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Gagal mengganti gambar di Google Drive.', 'error');
    } finally {
      setUploadingMedia(false);
      setReplacingAsset(null);
    }
  }

  async function handleDeleteMedia(asset: MediaAsset) {
    try {
      await deleteGDriveMedia(asset);
      setMediaAssets((prev) => prev.filter((m) => m.slot_key !== asset.slot_key));
      onNotify(`Aset "${asset.label}" dihapus dari galeri & dipindah ke Trash Google Drive.`, 'info');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Gagal menghapus aset media.', 'error');
    }
  }

  async function handleSyncDriveFolder() {
    setSyncingFolder(true);
    try {
      const res = await syncGDriveMediaFolder();
      const refreshed = await fetchMediaAssets();
      setMediaAssets(refreshed);
      onNotify(`Sinkronisasi folder "${res.folder}" selesai (${res.count} aset terdeteksi).`, 'success');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Gagal memindai folder Google Drive.', 'error');
    } finally {
      setSyncingFolder(false);
    }
  }

  async function handleTriggerSheetsPush() {
    setPushingCms(true);
    try {
      await triggerSheetsCmsPush();
      onNotify('Seluruh sheet CMS Google Sheets berhasil didorong ke Supabase.', 'success');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Gagal memicu push CMS dari Google Sheets.', 'error');
    } finally {
      setPushingCms(false);
    }
  }

  async function handleCopyMediaUrl(asset: MediaAsset) {
    try {
      await navigator.clipboard.writeText(asset.public_url);
      setCopiedUrlId(asset.id);
      setTimeout(() => setCopiedUrlId(null), 1600);
    } catch {
      onNotify('Gagal menyalin URL gambar.', 'error');
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-12 flex flex-col gap-6">
      {/* Admin Header + Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
            Manajemen ekosistem katalog, CMS Sheets &amp; Media Google Drive
          </span>
          <h1 className="font-display font-extrabold text-3xl lg:text-[32px] lg:leading-[38px] tracking-[-0.02em] text-text-primary">
            Panel Admin &amp; Media Hub
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-bg-soft border border-border-subtle/80 text-xs font-bold">
            <button
              type="button"
              onClick={() => setAdminTab('apps')}
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl transition-colors ${
                adminTab === 'apps'
                  ? 'bg-surface text-text-primary shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <AppWindow className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Katalog ({apps.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setAdminTab('media')}
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl transition-colors ${
                adminTab === 'media'
                  ? 'bg-surface text-text-primary shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <HardDrive className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Media GDrive ({mediaAssets.length})</span>
            </button>
          </div>

          {adminTab === 'apps' && (
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={openCreateDrawer}
              data-guide-target="admin-add-btn"
              data-guide-perch="left"
              data-guide-mood="pointing"
              data-guide-tip="Klik untuk menambah WebApp baru ke katalog komunitas."
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Tambah WebApp</span>
            </motion.button>
          )}
        </div>
      </div>

      {/* Google Sheets Full 2-Way CMS & GDrive Bridge Status Strip */}
      <div className="rounded-2xl border border-border-subtle bg-surface p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 saas-card">
        <div className="flex items-start sm:items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-accent-sage text-on-accent-sage inline-flex items-center justify-center shrink-0">
            <Sheet className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="text-sm">
            <p className="font-bold text-text-primary">
              Sheets Full CMS + GDrive Media Hub ({isLiveSupabase ? 'Mode Live Hybrid' : 'Mode Pratinjau Lokal'})
            </p>
            <p className="text-xs text-text-secondary">
              {apps.length} WebApps • {guides.length} panduan &amp; UI Kit • {webinars.length} webinar •{' '}
              {mediaAssets.length} aset GDrive tersinkron via{' '}
              <code className="font-mono">CMS_SHOWCASE</code>, <code className="font-mono">CMS_GUIDES</code>,{' '}
              <code className="font-mono">CMS_WEBINAR</code>, <code className="font-mono">CMS_SITE_CONFIG</code>, &amp;{' '}
              <code className="font-mono">CMS_MEDIA</code>.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
          <button
            type="button"
            disabled={pushingCms}
            onClick={() => void handleTriggerSheetsPush()}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full border border-border-subtle bg-bg-soft hover:bg-accent-cream text-xs font-bold text-text-primary transition-colors disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${pushingCms ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>{pushingCms ? 'Mendorong CMS...' : 'Push CMS Sheets'}</span>
          </button>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-status-success-bg text-status-success-text text-xs font-bold whitespace-nowrap">
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            Supabase Aktif
          </span>
        </div>
      </div>

      {adminTab === 'media' ? (
        /* TAB 2: GALERI MEDIA GOOGLE DRIVE (UPLOAD, REPLACE, SYNC, DELETE) */
        <div className="flex flex-col gap-5">
          {/* Upload & Sync Card */}
          <div className="rounded-2xl border border-border-subtle bg-surface p-5 saas-card flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display font-bold text-lg text-text-primary">
                  Unggah &amp; Kelola Gambar Google Drive
                </h2>
                <p className="text-xs text-text-secondary">
                  Gambar yang diunggah otomatis disimpan ke folder <code className="font-mono">Gaslyskills-Media</code>,
                  disetel publik read-only, dan dikonversi ke URL CDN stabil{' '}
                  <code className="font-mono">lh3.googleusercontent.com/d/&lt;ID&gt;=w1600</code>.
                </p>
              </div>
              <button
                type="button"
                disabled={syncingFolder}
                onClick={() => void handleSyncDriveFolder()}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full border border-border-subtle bg-bg-soft hover:bg-accent-cream text-xs font-bold text-text-primary transition-colors self-start sm:self-auto disabled:opacity-60"
              >
                <FolderSync className={`w-4 h-4 ${syncingFolder ? 'animate-spin' : ''}`} aria-hidden="true" />
                <span>{syncingFolder ? 'Memindai GDrive...' : 'Scan Folder GDrive'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
              <label className="flex flex-col gap-1 text-xs font-bold text-text-secondary">
                Label Gambar (Opsional)
                <input
                  type="text"
                  value={newMediaLabel}
                  onChange={(e) => setNewMediaLabel(e.target.value)}
                  placeholder="Contoh: Cover Sakuruma v3"
                  className="min-h-[44px] px-3.5 rounded-xl border border-border-subtle bg-surface text-sm font-medium text-text-primary focus:outline-none focus:border-accent-tangerine"
                />
              </label>
              <label className="flex flex-col gap-1 text-xs font-bold text-text-secondary">
                Slot Key (Opsional, unik)
                <input
                  type="text"
                  value={newMediaSlot}
                  onChange={(e) => setNewMediaSlot(e.target.value)}
                  placeholder="Contoh: app_sakuruma_cover"
                  className="min-h-[44px] px-3.5 rounded-xl border border-border-subtle bg-surface font-mono text-xs font-medium text-text-primary focus:outline-none focus:border-accent-tangerine"
                />
              </label>
              <div>
                <input
                  ref={uploadInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void handleUploadNewMedia(f);
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  disabled={uploadingMedia}
                  onClick={() => uploadInputRef.current?.click()}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-colors disabled:opacity-60"
                >
                  <CloudUpload className="w-4 h-4" aria-hidden="true" />
                  <span>{uploadingMedia ? 'Mengunggah...' : 'Pilih & Upload ke GDrive'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Hidden input for Replace action */}
          <input
            ref={replaceInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void handleReplaceMediaFile(f);
              e.target.value = '';
            }}
          />

          {/* Media Assets Grid */}
          {loadingMedia ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="h-64 rounded-2xl border border-border-subtle bg-surface p-4 saas-shimmer" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {mediaAssets.map((asset) => {
                const isCopied = copiedUrlId === asset.id;
                return (
                  <article
                    key={asset.slot_key}
                    className="rounded-2xl border border-border-subtle bg-surface overflow-hidden flex flex-col saas-card"
                  >
                    <div className="relative aspect-video bg-bg-soft overflow-hidden border-b border-border-subtle">
                      <img
                        src={asset.public_url}
                        alt={asset.label}
                        width={640}
                        height={360}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-badge-dark text-on-badge-dark font-mono text-[10px] font-bold">
                        slot:{asset.slot_key}
                      </span>
                    </div>
                    <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
                      <div>
                        <h3 className="font-display font-bold text-sm text-text-primary line-clamp-1">
                          {asset.label}
                        </h3>
                        <p className="text-[11px] font-mono text-text-helper truncate mt-0.5">
                          {asset.drive_file_id ? `GDrive ID: ${asset.drive_file_id}` : asset.folder_name}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-border-subtle">
                        <button
                          type="button"
                          onClick={() => void handleCopyMediaUrl(asset)}
                          className="inline-flex items-center gap-1 min-h-[44px] px-3.5 rounded-xl bg-bg-soft hover:bg-accent-cream text-xs font-bold text-text-primary transition-colors"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-status-success-text" aria-hidden="true" />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Salin URL</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          disabled={uploadingMedia}
                          onClick={() => {
                            setReplacingAsset(asset);
                            replaceInputRef.current?.click();
                          }}
                          className="inline-flex items-center gap-1 min-h-[34px] px-3 rounded-full border border-border-subtle hover:bg-bg-soft text-xs font-bold text-text-primary transition-colors"
                        >
                          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Ganti</span>
                        </button>
                        <button
                          type="button"
                          aria-label={`Hapus aset ${asset.label}`}
                          onClick={() => void handleDeleteMedia(asset)}
                          className="ml-auto inline-flex items-center justify-center w-8 h-8 rounded-full border border-border-subtle text-text-helper hover:text-status-danger-text hover:border-status-danger-text transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* TAB 1: KATALOG WEBAPPS */
        <>
          {/* 3 Elevated SaaS KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-surface border border-border-subtle rounded-2xl p-5 flex flex-col gap-2 saas-card">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-text-secondary">Total WebApps</span>
                <span className="w-8 h-8 rounded-lg bg-accent-cream text-on-accent-cream inline-flex items-center justify-center">
                  <AppWindow className="w-4 h-4" aria-hidden="true" />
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
                  <Globe className="w-4 h-4" aria-hidden="true" />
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
                  <Lock className="w-4 h-4" aria-hidden="true" />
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
                className="w-full min-h-[44px] pl-10 pr-11 py-2 rounded-xl bg-surface border border-border-subtle text-sm font-medium text-text-primary placeholder:text-text-helper shadow-sm focus:outline-none focus:border-accent-tangerine focus-visible:ring-2 focus-visible:ring-accent-tangerine/40"
              />
              {search && (
                <button
                  type="button"
                  aria-label="Hapus pencarian"
                  onClick={() => setSearch('')}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-bg-soft text-text-secondary inline-flex items-center justify-center"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-bg-soft border border-border-subtle/70 text-xs font-bold self-start sm:self-auto">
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
                  className={`min-h-[38px] px-3.5 rounded-full transition-colors whitespace-nowrap ${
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
                      <span className="px-2.5 py-1 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold whitespace-nowrap">
                        {app.category}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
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
                          className="inline-flex items-center gap-1 min-h-[44px] px-3.5 rounded-xl border border-border-subtle text-xs font-bold text-text-primary hover:bg-bg-soft transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                          Ubah
                        </button>
                        <a
                          href={safeHttpUrl(app.app_url)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 min-h-[38px] px-3.5 rounded-full bg-bg-soft text-xs font-bold text-text-primary hover:bg-accent-tangerine hover:text-on-accent-tangerine transition-colors"
                        >
                          <span>Buka</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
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
                  <span className="px-2.5 py-0.5 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold whitespace-nowrap">
                    {app.category}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${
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
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-border-subtle text-xs font-bold text-text-primary"
                  >
                    <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                    Ubah
                  </button>
                  <a
                    href={safeHttpUrl(app.app_url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-xs font-bold text-accent-stroke"
                  >
                    <span>Buka URL</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {/* Animated Slide-Over Drawer with GDrive Image Upload & Picker */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            ref={drawerModalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-drawer-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.14 } }}
            className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end bg-black/60"
            onClick={(e) => {
              if (e.target === e.currentTarget) setDrawerOpen(false);
            }}
          >
            <motion.div
              initial={{ x: '100%', opacity: 0.7 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0.7, transition: { duration: 0.16 } }}
              transition={{ type: 'spring', stiffness: 400, damping: 34 }}
              {...drawerSwipe.swipeHandlers}
              style={drawerSwipe.swipeStyle}
              className="w-full sm:max-w-md bg-surface border-t sm:border-t-0 sm:border-l border-border-subtle rounded-t-3xl sm:rounded-none p-6 overflow-y-auto flex flex-col gap-5 max-h-[92vh] sm:max-h-full saas-modal"
            >
              <div className="sm:hidden w-10 h-1 rounded-full bg-border-subtle mx-auto -mt-2 mb-1 shrink-0" />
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
                  className="min-w-[44px] min-h-[44px] rounded-full border border-border-subtle inline-flex items-center justify-center hover:bg-bg-soft"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Live Card Preview */}
              <div className="rounded-xl border border-border-subtle bg-bg-soft/60 p-3 flex items-center gap-3">
                <div className="w-20 aspect-video rounded-lg overflow-hidden bg-bg-soft border border-border-subtle shrink-0">
                  <img
                    src={normalizeGDriveImageUrl(thumbnailUrl) || DEFAULT_CATALOG_COVER}
                    alt="Pratinjau kartu WebApp"
                    width={160}
                    height={90}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-accent-cream text-on-accent-cream text-[10px] font-bold whitespace-nowrap">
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

              <form noValidate onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="admin-app-title" className="text-xs font-bold text-text-secondary">
                    Nama WebApp <span className="text-status-danger-text">*</span>
                  </label>
                  <input
                    ref={titleInputRef}
                    id="admin-app-title"
                    type="text"
                    value={title}
                    aria-invalid={Boolean(fieldErrors.title)}
                    aria-describedby={fieldErrors.title ? 'admin-title-error' : 'admin-title-help'}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (fieldErrors.title) setFieldErrors((p) => ({ ...p, title: undefined }));
                    }}
                    placeholder="Contoh: Sakuruma: Keuangan Keluarga"
                    className={`min-h-[44px] px-3.5 rounded-xl border bg-surface text-sm font-medium text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine/50 ${
                      fieldErrors.title
                        ? 'border-status-danger-text'
                        : 'border-border-subtle focus:border-accent-tangerine'
                    }`}
                  />
                  {fieldErrors.title ? (
                    <p
                      id="admin-title-error"
                      role="alert"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-status-danger-text"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {fieldErrors.title}
                    </p>
                  ) : (
                    <p id="admin-title-help" className="text-[11px] text-text-helper">
                      Gunakan nama singkat yang langsung menjelaskan fungsi WebApp.
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5 text-xs font-bold text-text-secondary">
                    Kategori
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="min-h-[44px] px-3 rounded-xl border border-border-subtle bg-surface text-sm font-medium text-text-primary focus:outline-none focus:border-accent-tangerine"
                    >
                      {CATALOG_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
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

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="admin-app-url" className="text-xs font-bold text-text-secondary">
                    URL Aplikasi <span className="text-status-danger-text">*</span>
                  </label>
                  <input
                    id="admin-app-url"
                    type="url"
                    value={appUrl}
                    aria-invalid={Boolean(fieldErrors.appUrl)}
                    aria-describedby={fieldErrors.appUrl ? 'admin-url-error' : undefined}
                    onChange={(e) => {
                      setAppUrl(e.target.value);
                      if (fieldErrors.appUrl) setFieldErrors((p) => ({ ...p, appUrl: undefined }));
                    }}
                    placeholder="https://app.levelupmedia.workers.dev"
                    className={`min-h-[44px] px-3.5 rounded-xl border bg-surface text-sm font-medium text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine/50 ${
                      fieldErrors.appUrl
                        ? 'border-status-danger-text'
                        : 'border-border-subtle focus:border-accent-tangerine'
                    }`}
                  />
                  {fieldErrors.appUrl && (
                    <p
                      id="admin-url-error"
                      role="alert"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-status-danger-text"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {fieldErrors.appUrl}
                    </p>
                  )}
                </div>

                {/* Thumbnail URL + GDrive Direct Upload & Picker */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="admin-thumb-url" className="text-xs font-bold text-text-secondary">
                      Gambar Cover (Link GDrive / URL)
                    </label>
                    <input
                      ref={drawerUploadRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const uploaded = await handleUploadNewMedia(
                          f,
                          `cover_${editingSlug || slugifyMediaSlot(title || f.name)}`,
                          `Cover ${title || f.name}`
                        );
                        if (uploaded) setThumbnailUrl(uploaded.public_url);
                        e.target.value = '';
                      }}
                    />
                    <button
                      type="button"
                      disabled={uploadingMedia}
                      onClick={() => drawerUploadRef.current?.click()}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-accent-stroke hover:underline disabled:opacity-60"
                    >
                      <CloudUpload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{uploadingMedia ? 'Mengunggah...' : 'Upload ke GDrive'}</span>
                    </button>
                  </div>
                  <input
                    id="admin-thumb-url"
                    type="url"
                    value={thumbnailUrl}
                    onChange={(e) => setThumbnailUrl(e.target.value)}
                    onBlur={(e) => setThumbnailUrl(normalizeGDriveImageUrl(e.target.value) || DEFAULT_CATALOG_COVER)}
                    placeholder="Tempel link Google Drive atau URL gambar..."
                    className="min-h-[44px] px-3.5 rounded-xl border border-border-subtle bg-surface text-sm font-medium text-text-primary focus:outline-none focus:border-accent-tangerine"
                  />
                  {mediaAssets.length > 0 && (
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-text-helper shrink-0">
                        <ImageIcon className="w-3 h-3" aria-hidden="true" />
                        Pilih GDrive:
                      </span>
                      {mediaAssets.slice(0, 6).map((m) => (
                        <button
                          key={m.slot_key}
                          type="button"
                          onClick={() => setThumbnailUrl(m.public_url)}
                          title={m.label}
                          className={`w-12 h-8 rounded-md overflow-hidden border shrink-0 transition-all ${
                            thumbnailUrl === m.public_url
                              ? 'border-accent-tangerine ring-2 ring-accent-tangerine/40'
                              : 'border-border-subtle opacity-80 hover:opacity-100'
                          }`}
                        >
                          <img src={m.public_url} alt={m.label} width={160} height={90} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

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
