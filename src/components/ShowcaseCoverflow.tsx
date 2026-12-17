import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Globe,
  Lock,
  Pause,
  Play,
  Share2,
  X
} from 'lucide-react';
import '../styles/showcase-coverflow.css';

export interface ShowcaseCoverflowItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  badge_type: 'PUBLIC' | 'MEMBER';
  app_url: string;
  thumbnail_url: string;
  /** Opsional: warna aksen ambient glow per kartu (fallback otomatis dari kategori) */
  accent_color?: string;
  /** Opsional: teks detail tambahan untuk modal */
  description_md?: string;
}

interface ShowcaseCoverflowProps {
  /** Ganti dengan data state/API Anda. Jika kosong, otomatis memakai DUMMY_SHOWCASE_ITEMS */
  items?: ShowcaseCoverflowItem[];
  /** Opsional: sambungkan ke modal detail milik GallerySection */
  onSelectItem?: (item: ShowcaseCoverflowItem) => void;
  /** Interval autoplay dalam ms (default: 5500) */
  autoplayMs?: number;
  /** Mulai autoplay otomatis saat mount (tetap dimatikan jika prefers-reduced-motion aktif) */
  defaultAutoplay?: boolean;
}

// ============================================================================
// [DATA DUMMY] Ganti atau kirim lewat prop `items` saat menghubungkan ke API
// ============================================================================
export const DUMMY_SHOWCASE_ITEMS: ShowcaseCoverflowItem[] = [
  {
    id: 'app-01',
    slug: 'kasir-umkm-gasly',
    title: 'Kasir UMKM & Stok Harian',
    summary:
      'Aplikasi kasir mobile-first dengan pencatatan transaksi cepat, potong stok otomatis, dan struk WhatsApp.',
    category: 'Kasir & UMKM',
    badge_type: 'PUBLIC',
    app_url: 'https://gaslyskills.example.com/demo/kasir-umkm',
    thumbnail_url:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80',
    accent_color: '#FF9E2C'
  },
  {
    id: 'app-02',
    slug: 'inventaris-gudang-qr',
    title: 'Inventaris Gudang & Mutasi Barang',
    summary:
      'Pantau barang masuk/keluar, ambang batas stok menipis, dan audit log per staf dalam satu tampilan padat.',
    category: 'Inventaris',
    badge_type: 'PUBLIC',
    app_url: 'https://gaslyskills.example.com/demo/inventaris-gudang',
    thumbnail_url:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
    accent_color: '#7BC47F'
  },
  {
    id: 'app-03',
    slug: 'reservasi-klinik-jadwal',
    title: 'Reservasi Klinik & Antrean Pasien',
    summary:
      'Halaman booking publik untuk pasien dengan nomor antrean unik dan panel petugas terproteksi PIN.',
    category: 'Reservasi',
    badge_type: 'MEMBER',
    app_url: 'https://gaslyskills.example.com/demo/reservasi-klinik',
    thumbnail_url:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80',
    accent_color: '#7FA8FF'
  },
  {
    id: 'app-04',
    slug: 'dashboard-reimburse-tim',
    title: 'Dashboard Reimburse & Klaim Tim',
    summary:
      'Pengajuan klaim pengeluaran tim lengkap dengan unggah foto struk privat dan alur persetujuan manajer.',
    category: 'Dashboard',
    badge_type: 'MEMBER',
    app_url: 'https://gaslyskills.example.com/demo/reimburse-tim',
    thumbnail_url:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=80',
    accent_color: '#C084FC'
  },
  {
    id: 'app-05',
    slug: 'katalog-preorder-umkm',
    title: 'Katalog Pre-Order & Cek Status',
    summary:
      'Etalase produk pre-order dengan keranjang sederhana, unggah bukti transfer, dan lacak pesanan publik.',
    category: 'Kasir & UMKM',
    badge_type: 'PUBLIC',
    app_url: 'https://gaslyskills.example.com/demo/katalog-po',
    thumbnail_url:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
    accent_color: '#F59E0B'
  },
  {
    id: 'app-06',
    slug: 'crm-prospek-kecil',
    title: 'CRM Prospek & Follow-Up Penjualan',
    summary:
      'Pelacakan prospek harian tim sales dengan filter status penawaran dan catatan tindak lanjut.',
    category: 'CRM & Layanan',
    badge_type: 'PUBLIC',
    app_url: 'https://gaslyskills.example.com/demo/crm-prospek',
    thumbnail_url:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    accent_color: '#38BDF8'
  }
];

const VIRTUAL_SLOTS = [-3, -2, -1, 0, 1, 2, 3] as const;

function positiveMod(n: number, len: number): number {
  return ((n % len) + len) % len;
}

function getCategoryAccent(category: string): string {
  const key = category.toLowerCase();
  if (key.includes('inventaris') || key.includes('produktivitas')) return '#7BC47F';
  if (key.includes('reservasi') || key.includes('crm')) return '#7FA8FF';
  if (key.includes('dashboard')) return '#C084FC';
  return '#FF9E2C';
}

function formatDisplayUrl(rawUrl: string, slug: string): string {
  try {
    const u = new URL(rawUrl);
    return `${u.hostname}${u.pathname === '/' ? '' : u.pathname}`;
  } catch {
    return `gaslyskills.hub/demo/${slug}`;
  }
}

export const ShowcaseCoverflow: React.FC<ShowcaseCoverflowProps> = ({
  items = DUMMY_SHOWCASE_ITEMS,
  onSelectItem,
  autoplayMs = 5500,
  defaultAutoplay = true
}) => {
  const safeItems = items.length > 0 ? items : DUMMY_SHOWCASE_ITEMS;
  const total = safeItems.length;

  // Indeks virtual monotonik (tidak pernah reset saat infinite loop)
  const [virtualIndex, setVirtualIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(460);
  const [isDragging, setIsDragging] = useState(false);
  const [dragDeltaX, setDragDeltaX] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isPlaying, setIsPlaying] = useState(defaultAutoplay);
  const [isHovering, setIsHovering] = useState(false);
  const [previewItem, setPreviewItem] = useState<ShowcaseCoverflowItem | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const dragMetaRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    moved: boolean;
  }>({ active: false, pointerId: null, startX: 0, moved: false });
  const suppressClickRef = useRef(false);

  // 1. Deteksi prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setPrefersReducedMotion(mq.matches);
      if (mq.matches) setIsPlaying(false);
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // 2. Hitung cardWidth dinamis lewat ResizeObserver (proporsi 16:10)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const computeWidth = (containerWidth: number) => {
      if (containerWidth < 600) {
        return Math.round(Math.min(Math.max(containerWidth * 0.82, 248), 340));
      }
      if (containerWidth < 960) {
        return Math.round(Math.min(Math.max(containerWidth * 0.62, 340), 440));
      }
      return Math.round(Math.min(Math.max(containerWidth * 0.48, 420), 520));
    };

    setCardWidth(computeWidth(el.clientWidth));

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      setCardWidth(computeWidth(entry.contentRect.width));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 3. Autoplay (berhenti saat drag, hover, modal terbuka, atau reduced-motion)
  useEffect(() => {
    if (!isPlaying || prefersReducedMotion || isDragging || isHovering || previewItem) {
      return;
    }
    const timer = window.setInterval(() => {
      setVirtualIndex((prev) => prev + 1);
    }, autoplayMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, prefersReducedMotion, isDragging, isHovering, previewItem, autoplayMs]);

  // Tutup modal lokal dengan Escape
  useEffect(() => {
    if (!previewItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewItem]);

  const activeItemIndex = positiveMod(virtualIndex, total);
  const activeItem = safeItems[activeItemIndex];
  const activeAccent = activeItem.accent_color || getCategoryAccent(activeItem.category);

  const stepBy = useCallback((delta: number) => {
    setVirtualIndex((prev) => prev + delta);
  }, []);

  const openDetail = useCallback(
    (item: ShowcaseCoverflowItem) => {
      if (onSelectItem) {
        onSelectItem(item);
      } else {
        setPreviewItem(item);
      }
    },
    [onSelectItem]
  );

  // 4. Pointer Events untuk Drag/Swipe 1:1
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragMetaRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      moved: false
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const meta = dragMetaRef.current;
    if (!meta.active) return;

    const dx = e.clientX - meta.startX;
    if (!meta.moved && Math.abs(dx) > 6) {
      meta.moved = true;
      setIsDragging(true);
      try {
        stageRef.current?.setPointerCapture(e.pointerId);
      } catch {
        // Abaikan jika browser menolak pointer capture
      }
    }

    if (meta.moved) {
      setDragDeltaX(dx);
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const meta = dragMetaRef.current;
    if (!meta.active) return;

    const wasMoved = meta.moved;
    const finalDx = e.clientX - meta.startX;

    dragMetaRef.current = { active: false, pointerId: null, startX: 0, moved: false };
    setIsDragging(false);
    setDragDeltaX(0);

    try {
      if (stageRef.current?.hasPointerCapture(e.pointerId)) {
        stageRef.current.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Abaikan
    }

    if (wasMoved) {
      suppressClickRef.current = true;
      window.requestAnimationFrame(() => {
        suppressClickRef.current = false;
      });

      const stepWidth = cardWidth * 0.78;
      const threshold = Math.max(40, cardWidth * 0.14);

      if (Math.abs(finalDx) >= threshold) {
        const rawShift = Math.round(finalDx / stepWidth);
        const shift = rawShift === 0 ? (finalDx < 0 ? 1 : -1) : -rawShift;
        setVirtualIndex((prev) => prev + shift);
      }
    }
  };

  // 5. Navigasi Keyboard (ArrowLeft / ArrowRight)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1);
    }
  };

  // Konversi dragDeltaX ke offset kontinu agar semua kartu ikut bergerak 1:1
  const dragOffset = useMemo(() => {
    if (!isDragging || cardWidth <= 0) return 0;
    return dragDeltaX / (cardWidth * 0.78);
  }, [isDragging, dragDeltaX, cardWidth]);

  async function handleCopyUrl(item: ShowcaseCoverflowItem) {
    try {
      await navigator.clipboard.writeText(item.app_url);
      setCopiedSlug(item.slug);
      window.setTimeout(() => setCopiedSlug(null), 1800);
    } catch {
      setCopiedSlug(null);
    }
  }

  return (
    <section
      className="gc-shell"
      aria-roledescription="carousel"
      aria-label="Showcase 3D WebApps Gaslyskills Hub"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      style={
        {
          '--gc-card-width': `${cardWidth}px`,
          '--gc-accent': activeAccent
        } as React.CSSProperties
      }
    >
      {/* Ambient Radial Glow */}
      <div className="gc-atmosphere" aria-hidden="true" />

      {/* Header Ringkas Section */}
      <div className="px-5 sm:px-8 mb-2 flex items-center justify-between gap-3">
        <div>
          <span className="font-eyebrow italic text-sm font-medium text-accent-stroke">
            Sorotan Interaktif 3D
          </span>
          <h2 className="font-display font-extrabold text-xl sm:text-2xl tracking-[-0.02em] text-text-primary">
            Showcase WebApps Unggulan
          </h2>
        </div>
        <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-accent-cream text-on-accent-cream">
          {activeItem.category}
        </span>
      </div>

      {/* Stage Coverflow 3D */}
      <div
        ref={stageRef}
        className="gc-stage"
        data-dragging={isDragging ? 'true' : 'false'}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
      >
        <div className="gc-floor" aria-hidden="true" />

        {VIRTUAL_SLOTS.map((slot) => {
          const slotVirtualIndex = virtualIndex + slot;
          const item = safeItems[positiveMod(slotVirtualIndex, total)];
          const effectiveOffset = slot + dragOffset;
          const absOffset = Math.abs(effectiveOffset);

          // Geometri 3D Wajib (Sesuai Referensi)
          const tx = effectiveOffset * (cardWidth * 0.78);
          const tz = -absOffset * 130;
          const ry =
            effectiveOffset === 0
              ? 0
              : -Math.sign(effectiveOffset) * Math.min(absOffset * 30, 42);
          const scale = Math.max(0.68, 1 - absOffset * 0.08);
          const zIndex = 10 - Math.round(absOffset);

          // Slot -3 dan +3 = staging area tak terlihat
          const isStaging = slot === -3 || slot === 3;
          const isActive = slot === 0;
          const shade = Math.min(absOffset * 0.19, 0.38);

          return (
            <div
              key={slotVirtualIndex}
              role="button"
              tabIndex={isActive ? 0 : -1}
              aria-current={isActive ? 'true' : undefined}
              aria-hidden={isStaging ? true : undefined}
              aria-label={
                isActive
                  ? `${item.title}. Tekan Enter untuk melihat detail.`
                  : `Pindah ke ${item.title}`
              }
              data-active={isActive ? 'true' : 'false'}
              className="gc-card"
              onClick={() => {
                if (suppressClickRef.current || isStaging) return;
                if (isActive) {
                  openDetail(item);
                } else {
                  stepBy(slot);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isActive) openDetail(item);
                  else stepBy(slot);
                }
              }}
              style={
                {
                  transform: `translate3d(${tx.toFixed(2)}px, 0px, ${tz.toFixed(
                    2
                  )}px) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(4)})`,
                  opacity: isStaging ? 0 : 1,
                  zIndex,
                  pointerEvents: isStaging ? 'none' : 'auto',
                  '--gc-shade': shade.toFixed(3)
                } as React.CSSProperties
              }
            >
              {/* Browser Bar 16:10 Showcase */}
              <div className="gc-browser-bar">
                <span className="gc-browser-dots" aria-hidden="true">
                  <i className="bg-rose-400/80" />
                  <i className="bg-amber-400/80" />
                  <i className="bg-emerald-400/80" />
                </span>
                <span className="gc-browser-url">
                  {formatDisplayUrl(item.app_url, item.slug)}
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                    item.badge_type === 'MEMBER'
                      ? 'bg-badge-dark text-on-badge-dark'
                      : 'bg-bg-soft text-text-secondary'
                  }`}
                >
                  {item.badge_type === 'MEMBER' ? (
                    <Lock className="w-2.5 h-2.5" aria-hidden="true" />
                  ) : (
                    <Globe className="w-2.5 h-2.5" aria-hidden="true" />
                  )}
                  {item.badge_type === 'MEMBER' ? 'Member' : 'Publik'}
                </span>
              </div>

              {/* Viewport 16:10 + Depth Shade + CTA Khusus Kartu Aktif */}
              <div className="gc-poster">
                <img
                  src={item.thumbnail_url}
                  alt={item.title}
                  loading="lazy"
                  draggable={false}
                />
                <div className="gc-poster-shade" aria-hidden="true" />

                <button
                  type="button"
                  tabIndex={isActive ? 0 : -1}
                  className="gc-cta"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isActive && !suppressClickRef.current) {
                      openDetail(item);
                    }
                  }}
                >
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  <span>Lihat Detail</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Kartu Aktif + Dock Kontrol Melayang */}
      <div className="relative z-20 flex flex-col items-center gap-4 px-5 pt-2 text-center">
        <div className="max-w-xl space-y-1.5 min-h-[64px]">
          <h3 className="font-display font-extrabold text-xl sm:text-2xl tracking-[-0.02em] text-text-primary">
            {activeItem.title}
          </h3>
          <p className="text-xs sm:text-sm text-text-secondary line-clamp-2">
            {activeItem.summary}
          </p>
        </div>

        <div className="gc-dock" role="group" aria-label="Kontrol carousel showcase">
          <div className="flex items-center gap-1.5 pr-3.5 border-r border-border-subtle font-mono text-xs font-bold tabular-nums text-text-helper">
            <span className="text-text-primary">
              {String(activeItemIndex + 1).padStart(2, '0')}
            </span>
            <span>/</span>
            <span>{String(total).padStart(2, '0')}</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Showcase sebelumnya"
              className="gc-dock-btn"
              onClick={() => stepBy(-1)}
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label={isPlaying ? 'Jeda putar otomatis' : 'Mulai putar otomatis'}
              aria-pressed={isPlaying}
              data-playing={isPlaying ? 'true' : 'false'}
              className="gc-dock-btn"
              onClick={() => setIsPlaying((prev) => !prev)}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              aria-label="Showcase berikutnya"
              className="gc-dock-btn"
              onClick={() => stepBy(1)}
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="text-[11px] font-medium text-text-helper">
          Geser kartu atau gunakan tombol <kbd className="font-mono">←</kbd>{' '}
          <kbd className="font-mono">→</kbd> untuk menjelajah
        </p>

        {/* Pengumuman Screen Reader */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          Menampilkan {activeItemIndex + 1} dari {total}: {activeItem.title}
        </p>
      </div>

      {/* Modal Detail Bawaan (aktif otomatis bila prop onSelectItem tidak diisi) */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="coverflow-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-sm p-0 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewItem(null);
          }}
        >
          <div className="w-full sm:max-w-xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-surface border border-border-subtle saas-modal p-6 space-y-5 text-left">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5">
                <span className="inline-flex px-3 py-0.5 rounded-full text-xs font-bold bg-accent-cream text-on-accent-cream">
                  {previewItem.category}
                </span>
                <h3
                  id="coverflow-modal-title"
                  className="font-display font-extrabold text-xl text-text-primary"
                >
                  {previewItem.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Tutup detail"
                onClick={() => setPreviewItem(null)}
                className="min-w-[44px] min-h-[44px] rounded-full border border-border-subtle inline-flex items-center justify-center hover:bg-bg-soft transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[16/10] rounded-xl overflow-hidden bg-bg-soft border border-border-subtle">
              <img
                src={previewItem.thumbnail_url}
                alt={previewItem.title}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-sm text-text-secondary leading-relaxed">
              {previewItem.summary}
            </p>

            <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => void handleCopyUrl(previewItem)}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-border-subtle bg-surface text-text-primary text-xs font-bold hover:bg-bg-soft transition-colors"
              >
                {copiedSlug === previewItem.slug ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-status-success-text" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Salin Link</span>
                  </>
                )}
              </button>

              <a
                href={previewItem.app_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-colors"
              >
                <span>Buka Aplikasi</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
