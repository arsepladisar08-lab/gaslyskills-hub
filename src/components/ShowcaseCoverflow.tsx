import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ExternalLink,
  Eye,
  Globe,
  Lock,
  Share2,
  X
} from 'lucide-react';
import '../styles/showcase-coverflow.css';
import { safeHttpUrl } from '../lib/safeUrl';
import { MEMBER_JOIN_URL } from '../lib/defaultSiteConfig';
import { useSwipeToClose } from '../lib/useSwipeToClose';
import { useModalA11y } from '../lib/useModalA11y';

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
  /** Status sudah login dengan akun Google */
  isLoggedIn?: boolean;
  /** Status akses Member Aktif untuk membuka katalog MEMBER */
  hasActiveMembership?: boolean;
  /** Callback menuju halaman Login saat pengunjung publik klik item MEMBER */
  onOpenLogin?: () => void;
}

// ============================================================================
// [DATA KATALOG] Tersambung langsung ke SEED_APPS (13 aplikasi katalog)
// ============================================================================
export const DUMMY_SHOWCASE_ITEMS: ShowcaseCoverflowItem[] = [];

const FULL_SLOTS = [-3, -2, -1, 0, 1, 2, 3] as const;

function positiveMod(n: number, len: number): number {
  return ((n % len) + len) % len;
}

function getCategoryAccent(category: string): string {
  const key = category.toLowerCase();
  if (key.includes('workspace') || key.includes('produktivitas')) return '#7BC47F';
  if (key.includes('edukasi') || key.includes('komunitas')) return '#7FA8FF';
  if (key.includes('ai') || key.includes('marketing')) return '#C084FC';
  if (key.includes('landing')) return '#F59E0B';
  return '#FF9E2C';
}

function getCategoryPillClass(cat: string): string {
  const key = cat.toLowerCase();
  if (key.includes('ai') || key.includes('marketing')) {
    return 'bg-accent-lavender text-on-accent-lavender';
  }
  if (key.includes('edukasi') || key.includes('komunitas')) {
    return 'bg-accent-sky text-on-accent-sky';
  }
  if (key.includes('workspace') || key.includes('produktivitas')) {
    return 'bg-accent-sage text-on-accent-sage';
  }
  if (key.includes('keuangan') || key.includes('umkm')) {
    return 'bg-accent-mint text-on-accent-mint';
  }
  if (key.includes('ui kit')) {
    return 'bg-accent-rose text-on-accent-rose';
  }
  return 'bg-accent-cream text-on-accent-cream';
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
  defaultAutoplay = true,
  isLoggedIn = false,
  hasActiveMembership = false,
  onOpenLogin
}) => {
  const safeItems = items.length > 0 ? items : DUMMY_SHOWCASE_ITEMS;
  const total = safeItems.length;
  const itemsSignature = useMemo(() => safeItems.map((i) => i.id).join('|'), [safeItems]);

  // Indeks virtual monotonik (reset bersih ke 0 saat hasil filter berubah)
  const [virtualIndex, setVirtualIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(480);
  const [isDragging, setIsDragging] = useState(false);
  const [dragDeltaX, setDragDeltaX] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [previewItem, setPreviewItem] = useState<ShowcaseCoverflowItem | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const previewModalRef = useRef<HTMLDivElement | null>(null);
  const previewSwipe = useSwipeToClose({ onClose: () => setPreviewItem(null) });
  useModalA11y(Boolean(previewItem), previewModalRef, () => setPreviewItem(null));

  const stageRef = useRef<HTMLDivElement>(null);
  const dragMetaRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    moved: boolean;
  }>({ active: false, pointerId: null, startX: 0, moved: false });
  const suppressClickRef = useRef(false);

  // Reset posisi saat filter mengubah daftar item
  useEffect(() => {
    setVirtualIndex(0);
  }, [itemsSignature]);

  // 1. Deteksi prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setPrefersReducedMotion(mq.matches);
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // 2. Hitung cardWidth dinamis lewat ResizeObserver (proporsi 16:10 full-screen)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const computeWidth = (containerWidth: number) => {
      if (containerWidth < 600) {
        return Math.round(Math.min(Math.max(containerWidth * 0.8, 250), 340));
      }
      if (containerWidth < 960) {
        return Math.round(Math.min(Math.max(containerWidth * 0.56, 360), 460));
      }
      return Math.round(Math.min(Math.max(containerWidth * 0.42, 440), 540));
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

  // 3. Autoplay (berhenti saat drag, hover, modal terbuka, 1 item, atau reduced-motion)
  useEffect(() => {
    if (
      total <= 1 ||
      !defaultAutoplay ||
      prefersReducedMotion ||
      isDragging ||
      isHovering ||
      previewItem
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setVirtualIndex((prev) => prev + 1);
    }, autoplayMs);
    return () => window.clearInterval(timer);
  }, [total, defaultAutoplay, prefersReducedMotion, isDragging, isHovering, previewItem, autoplayMs]);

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

  const visibleSlots: readonly number[] = useMemo(() => {
    if (total === 1) return [0];
    return FULL_SLOTS;
  }, [total]);

  const stepBy = useCallback(
    (delta: number) => {
      if (total <= 1) return;
      setVirtualIndex((prev) => prev + delta);
    },
    [total]
  );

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
    if (total <= 1) return;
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
    if (item.badge_type === 'MEMBER' && !hasActiveMembership) return;
    try {
      await navigator.clipboard.writeText(item.app_url);
      setCopiedSlug(item.slug);
      window.setTimeout(() => setCopiedSlug(null), 1800);
    } catch {
      setCopiedSlug(null);
    }
  }

  return (
    <div
      className="gc-shell"
      role="region"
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

      {/* Stage Coverflow 3D Full-Screen */}
      <div
        ref={stageRef}
        className="gc-stage"
        data-dragging={isDragging ? 'true' : 'false'}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
      >
        {/* Gradasi + Progressive Blur di tepi kiri & kanan */}
        <div className="gc-edge-fade gc-edge-fade--left" aria-hidden="true" />
        <div className="gc-edge-fade gc-edge-fade--right" aria-hidden="true" />

        <div className="gc-floor" aria-hidden="true" />

        {visibleSlots.map((slot) => {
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
          const isMemberLocked = item.badge_type === 'MEMBER' && !hasActiveMembership;
          const shade = Math.min(absOffset * 0.19, 0.38);

          return (
            <article
              key={slotVirtualIndex}
              aria-current={isActive ? 'true' : undefined}
              aria-hidden={isStaging ? true : undefined}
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
                  {isMemberLocked ? 'Terkunci · Khusus Member Aktif' : formatDisplayUrl(item.app_url, item.slug)}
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
                  width={640}
                  height={400}
                  loading="lazy"
                  draggable={false}
                />
                <div className="gc-poster-shade" aria-hidden="true" />
                {isMemberLocked && (
                  <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-badge-dark/90 text-on-badge-dark text-[10px] font-mono font-bold tracking-wide pointer-events-none shadow-sm">
                    <Lock className="w-3 h-3 text-accent-tangerine" aria-hidden="true" />
                    <span>Pratinjau · Khusus Member</span>
                  </div>
                )}

                <button
                  type="button"
                  tabIndex={isActive ? 0 : -1}
                  aria-label={
                    isMemberLocked
                      ? `Terkunci, khusus member: ${item.title}`
                      : `Lihat detail ${item.title}`
                  }
                  className="gc-cta"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isActive && !suppressClickRef.current) {
                      openDetail(item);
                    }
                  }}
                >
                  {isMemberLocked ? (
                    <>
                      <Lock className="w-4 h-4" aria-hidden="true" />
                      <span>Terkunci · Member</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>Lihat Detail</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Info Kartu Aktif */}
      <div className="relative z-20 flex flex-col items-center gap-4 px-5 pt-2 text-center">
        <div className="max-w-xl space-y-2 min-h-[76px]">
          <span
            className={`inline-flex items-center px-3 py-0.5 rounded-full text-[11px] font-bold ${getCategoryPillClass(
              activeItem.category
            )}`}
          >
            {activeItem.category}
          </span>
          <h3 className="font-display font-extrabold text-xl sm:text-2xl tracking-[-0.02em] text-text-primary">
            {activeItem.title}
          </h3>
          <p className="text-xs sm:text-sm text-text-secondary line-clamp-2">
            {activeItem.summary}
          </p>
        </div>

        {/* Pengumuman Screen Reader */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          Menampilkan {activeItemIndex + 1} dari {total}: {activeItem.title}
        </p>
      </div>

      {/* Modal Detail Bawaan (aktif otomatis bila prop onSelectItem tidak diisi) */}
      {previewItem && (
        <div
          ref={previewModalRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="coverflow-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-0 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewItem(null);
          }}
        >
          <div {...previewSwipe.swipeHandlers} style={previewSwipe.swipeStyle} className="w-full sm:max-w-xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-surface border border-border-subtle saas-modal p-6 space-y-5 text-left">
            <div className="sm:hidden w-10 h-1 rounded-full bg-border-subtle mx-auto -mt-2 mb-1" />
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5">
                <span
                  className={`inline-flex px-3 py-0.5 rounded-full text-xs font-bold ${getCategoryPillClass(
                    previewItem.category
                  )}`}
                >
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
                width={800}
                height={500}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-sm text-text-secondary leading-relaxed">
              {previewItem.summary}
            </p>

            {previewItem.badge_type === 'MEMBER' && !hasActiveMembership ? (
              <div className="pt-4 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-text-secondary">
                  Tautan &amp; detail identitas aplikasi ini terkunci khusus Member Aktif.
                </p>
                {isLoggedIn ? (
                  <a
                    href={MEMBER_JOIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs font-bold shrink-0 transition-colors"
                  >
                    <span>Aktifkan Member</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  onOpenLogin && (
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewItem(null);
                        onOpenLogin();
                      }}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs font-bold shrink-0 transition-colors"
                    >
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Masuk dengan Google</span>
                    </button>
                  )
                )}
              </div>
            ) : (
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
                href={safeHttpUrl(previewItem.app_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-colors"
              >
                <span>Buka Aplikasi</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
