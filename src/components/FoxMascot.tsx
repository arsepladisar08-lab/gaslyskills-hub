import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, X } from 'lucide-react';
import { ActiveTab } from '../types/hub';

interface FoxMascotProps {
  activeTab: ActiveTab;
}

type MascotMood = 'idle' | 'flying' | 'pointing' | 'thinking' | 'celebrate' | 'confused';

const MOODS: Record<MascotMood, { mouth: string; badge: string }> = {
  idle: { mouth: 'M32 38.5C34 40.5 38 40.5 40 38.5', badge: 'bg-accent-sage' },
  flying: { mouth: 'M33 39C35 40.5 37 40.5 39 39', badge: 'bg-accent-tangerine' },
  pointing: { mouth: 'M32 38.5C34.5 40 37.5 40 40 38.5', badge: 'bg-accent-cream' },
  thinking: { mouth: 'M33 39H39', badge: 'bg-accent-cream' },
  celebrate: { mouth: 'M31 37.5C34 42 38 42 41 37.5', badge: 'bg-accent-tangerine' },
  confused: { mouth: 'M32 40C34.5 38 37.5 38 40 40', badge: 'bg-status-danger-bg' }
};

const TAB_DEFAULT_TIPS: Record<ActiveTab, string> = {
  beranda: 'Halo! Klik atau arahkan ke komponen untuk panduan cepat dari Rubah Gasly.',
  galeri: 'Gunakan filter kategori atau kotak pencarian untuk menemukan WebApp siap pakai.',
  panduan: 'Baca panduan lengkap dan salin blok prompt/kode hanya dengan 1 klik.',
  webinar: 'Daftar webinar 1-klik lalu simpan jadwalnya langsung ke Google Calendar!',
  member: 'Semua WebApp favorit dan webinar terdaftarmu terkumpul rapi di sini.',
  admin: 'Kelola katalog WebApps dan pantau sinkronisasi Google Sheets dari panel ini.',
  privacy: 'Informasi transparansi login Google OAuth dan perlindungan data RLS.',
  masuk: 'Masuk dengan akun Google untuk menyinkronkan favorit dan akses Member.'
};

export const FoxMascot: React.FC<FoxMascotProps> = ({ activeTab }) => {
  const actorRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const wispyTailRef = useRef<SVGPathElement>(null);
  const pupilLRef = useRef<SVGCircleElement>(null);
  const pupilRRef = useRef<SVGCircleElement>(null);

  const posRef = useRef<{ x: number; y: number }>({ x: 24, y: 24 });
  const animFrameRef = useRef<number | null>(null);
  const currentTargetRef = useRef<HTMLElement | null>(null);

  const [paused, setPaused] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [mood, setMood] = useState<MascotMood>('idle');
  const [message, setMessage] = useState<string>(TAB_DEFAULT_TIPS.beranda);

  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    setMessage(TAB_DEFAULT_TIPS[activeTab]);
  }, [activeTab]);

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(pointer: fine)').matches;

    const getDockPos = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 1024;
      return {
        x: Math.max(12, vw - (isMobile ? 104 : 118)),
        y: Math.max(12, vh - (isMobile ? 142 : 88))
      };
    };

    const setActorTransform = (x: number, y: number, rotDeg = 0, sx = 1, sy = 1) => {
      const actor = actorRef.current;
      if (!actor) return;
      actor.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(
        y
      )}px, 0) rotate(${rotDeg}deg) scale(${sx}, ${sy})`;
    };

    const spawnSparkle = (x: number, y: number) => {
      if (reducedMotion || !particlesRef.current) return;
      const dot = document.createElement('span');
      dot.style.cssText = `position:fixed;left:${x + 24}px;top:${
        y + 24
      }px;width:7px;height:7px;border-radius:9999px;background:#FF9E2C;opacity:0.85;pointer-events:none;transition:transform 360ms ease-out,opacity 360ms ease-out;`;
      particlesRef.current.appendChild(dot);
      requestAnimationFrame(() => {
        dot.style.transform = `translate3d(${(Math.random() - 0.5) * 26}px, ${
          (Math.random() - 0.5) * 26
        }px, 0) scale(0.2)`;
        dot.style.opacity = '0';
      });
      setTimeout(() => dot.remove(), 380);
    };

    const computePerchPos = (el: HTMLElement, preferredSide: string) => {
      const rect = el.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mw = actorRef.current?.offsetWidth || 96;
      const mh = actorRef.current?.offsetHeight || 64;
      const pad = 10;
      const safeBottom = vw < 1024 ? vh - 78 : vh - 16;

      const candidates: Record<string, { x: number; y: number }> = {
        top: { x: rect.right - mw - 8, y: rect.top - mh - 2 },
        bottom: { x: rect.right - mw - 8, y: rect.bottom - 4 },
        left: { x: rect.left - mw - 4, y: rect.top + (rect.height - mh) / 2 },
        right: { x: rect.right + 4, y: rect.top + (rect.height - mh) / 2 }
      };

      const fits = (p: { x: number; y: number }) =>
        p.x >= pad && p.x + mw <= vw - pad && p.y >= 72 && p.y + mh <= safeBottom;

      const order =
        preferredSide && preferredSide !== 'auto'
          ? [preferredSide, 'top', 'bottom', 'left', 'right']
          : ['top', 'bottom', 'right', 'left'];

      for (const side of order) {
        if (candidates[side] && fits(candidates[side])) return candidates[side];
      }
      return {
        x: Math.min(vw - mw - pad, Math.max(pad, candidates.top.x)),
        y: Math.min(safeBottom - mh, Math.max(72, candidates.top.y))
      };
    };

    const swoopTo = (targetPos: { x: number; y: number }, onArrive?: () => void) => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (reducedMotion) {
        posRef.current = targetPos;
        setActorTransform(targetPos.x, targetPos.y, 0, 1, 1);
        if (onArrive) onArrive();
        return;
      }

      const start = { ...posRef.current };
      const dx = targetPos.x - start.x;
      const dy = targetPos.y - start.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 12) {
        posRef.current = targetPos;
        setActorTransform(targetPos.x, targetPos.y, 0, 1, 1);
        if (onArrive) onArrive();
        return;
      }

      const ctrl = {
        x: (start.x + targetPos.x) / 2 + (dy > 0 ? -45 : 45),
        y: Math.min(start.y, targetPos.y) - Math.min(70, dist * 0.22)
      };
      const duration = Math.min(520, Math.max(380, dist * 0.65));
      const startTime = performance.now();
      let lastSparkle = 0;

      setMood('flying');
      if (wispyTailRef.current) wispyTailRef.current.style.opacity = '0.9';

      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const e = 1 - Math.pow(1 - t, 3);
        const inv = 1 - e;
        const x = inv * inv * start.x + 2 * inv * e * ctrl.x + e * e * targetPos.x;
        const y = inv * inv * start.y + 2 * inv * e * ctrl.y + e * e * targetPos.y;

        let sx = 1;
        let sy = 1;
        let rot = 0;
        if (t < 0.2) {
          sx = 0.88;
          sy = 1.14;
          rot = dx >= 0 ? 10 : -10;
        } else if (t > 0.85) {
          const p = (t - 0.85) / 0.15;
          sx = 1 + Math.sin(p * Math.PI) * 0.1;
          sy = 1 - Math.sin(p * Math.PI) * 0.08;
        } else {
          rot = dx >= 0 ? 12 : -12;
        }

        posRef.current = { x, y };
        setActorTransform(x, y, rot, sx, sy);

        if (now - lastSparkle > 85 && t > 0.15 && t < 0.85) {
          spawnSparkle(x, y);
          lastSparkle = now;
        }

        if (t < 1) {
          animFrameRef.current = requestAnimationFrame(step);
        } else {
          if (wispyTailRef.current) wispyTailRef.current.style.opacity = '0';
          setActorTransform(targetPos.x, targetPos.y, 0, 1, 1);
          if (onArrive) onArrive();
        }
      };

      animFrameRef.current = requestAnimationFrame(step);
    };

    const perchOnElement = (el: HTMLElement) => {
      if (pausedRef.current) return;
      currentTargetRef.current = el;
      const side = el.getAttribute('data-guide-perch') || 'auto';
      const tip = el.getAttribute('data-guide-tip');
      const nextMood = (el.getAttribute('data-guide-mood') as MascotMood) || 'pointing';
      const dest = computePerchPos(el, side);
      swoopTo(dest, () => {
        setMood(MOODS[nextMood] ? nextMood : 'pointing');
        if (tip) setMessage(tip);
      });
    };

    // Posisikan awal di pojok dock
    const dock = getDockPos();
    posRef.current = dock;
    setActorTransform(dock.x, dock.y, 0, 1, 1);

    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer || reducedMotion || !actorRef.current) return;
      const rect = actorRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const ox = Math.cos(angle) * 1.4;
      const oy = Math.sin(angle) * 1.4;
      if (pupilLRef.current) {
        pupilLRef.current.setAttribute('cx', String(29 + ox));
        pupilLRef.current.setAttribute('cy', String(29 + oy));
      }
      if (pupilRRef.current) {
        pupilRRef.current.setAttribute('cx', String(43 + ox));
        pupilRRef.current.setAttribute('cy', String(29 + oy));
      }
    };

    const onInteract = (e: Event) => {
      const target = (e.target as HTMLElement | null)?.closest?.(
        '[data-guide-target]'
      ) as HTMLElement | null;
      if (target && target !== currentTargetRef.current) {
        perchOnElement(target);
      }
    };

    const onResizeOrScroll = () => {
      if (pausedRef.current) {
        const d = getDockPos();
        posRef.current = d;
        setActorTransform(d.x, d.y, 0, 1, 1);
        return;
      }
      if (currentTargetRef.current && document.body.contains(currentTargetRef.current)) {
        const side = currentTargetRef.current.getAttribute('data-guide-perch') || 'auto';
        const dest = computePerchPos(currentTargetRef.current, side);
        posRef.current = dest;
        setActorTransform(dest.x, dest.y, 0, 1, 1);
      } else {
        const d = getDockPos();
        posRef.current = d;
        setActorTransform(d.x, d.y, 0, 1, 1);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerenter', onInteract, true);
    document.addEventListener('focusin', onInteract, true);
    window.addEventListener('resize', onResizeOrScroll, { passive: true });
    window.addEventListener('scroll', onResizeOrScroll, { passive: true });

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerenter', onInteract, true);
      document.removeEventListener('focusin', onInteract, true);
      window.removeEventListener('resize', onResizeOrScroll);
      window.removeEventListener('scroll', onResizeOrScroll);
    };
  }, [activeTab]);

  const activeMood = MOODS[mood];

  return (
    <div
      id="genie-overlay"
      className="fixed inset-0 pointer-events-none z-40"
      aria-live="polite"
    >
      {/* Particle Trail Layer */}
      <div
        id="genie-particles"
        ref={particlesRef}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      />

      {/* Floating / Perching Mascot Actor */}
      <div
        id="genie-mascot-actor"
        ref={actorRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'auto',
          willChange: 'transform',
          transform: 'translate3d(-200px, -200px, 0)'
        }}
        className="flex flex-col items-end gap-1 select-none"
      >
        {/* Speech Bubble */}
        {bubbleOpen && (
          <div
            id="genie-bubble"
            className="pointer-events-auto max-w-[230px] sm:max-w-[260px] bg-surface border border-border-subtle rounded-2xl p-3 shadow-lg flex flex-col gap-1"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-text-secondary">
                Rubah Pandu • Gasly
              </span>
              <button
                type="button"
                aria-label="Tutup pesan panduan"
                onClick={() => setBubbleOpen(false)}
                className="inline-flex items-center justify-center w-6 h-6 rounded-full text-text-helper hover:text-text-primary hover:bg-bg-soft"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
            <p className="text-xs leading-5 font-medium text-text-primary">{message}</p>
          </div>
        )}

        {/* Fox Character + Pause Control */}
        <div className="flex items-end gap-1">
          <button
            type="button"
            aria-label={paused ? 'Aktifkan tour guide Rubah Gasly' : 'Jeda tour guide Rubah Gasly'}
            title={paused ? 'Lanjutkan Rubah Pandu' : 'Jeda Rubah Pandu'}
            onClick={() => {
              setPaused((prev) => !prev);
              if (!paused) {
                setBubbleOpen(false);
                setMood('idle');
              }
            }}
            className="pointer-events-auto inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface border border-border-subtle text-text-secondary hover:text-text-primary hover:bg-bg-soft shadow-sm transition-colors"
          >
            {paused ? (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            aria-label="Buka panduan dari Rubah Gasly"
            onClick={() => setBubbleOpen((prev) => !prev)}
            className={`pointer-events-auto relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-transparent flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-primary transition-opacity ${
              paused ? 'opacity-65' : 'opacity-100'
            }`}
          >
            <svg
              id="genie-fox-svg"
              width="56"
              height="56"
              viewBox="0 0 72 72"
              className="w-12 h-12 sm:w-14 sm:h-14 overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              {/* Wispy Genie Magic Tail */}
              <path
                ref={wispyTailRef}
                id="genie-wispy-tail"
                d="M36 56C26 64 16 62 12 68C22 68 32 66 40 58Z"
                fill="#FF9E2C"
                opacity="0"
                style={{ transition: 'opacity 150ms ease' }}
              />

              {/* Fox Tail Layer */}
              <g id="genie-tail">
                <path
                  d="M46 48C58 46 64 36 58 28C52 30 48 38 44 44Z"
                  fill="#FF9E2C"
                  stroke="#18181B"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path d="M58 28C60 32 58 36 54 37C54 33 55 30 58 28Z" fill="#FDE6C4" />
              </g>

              {/* Body */}
              <ellipse cx="36" cy="48" rx="14" ry="12" fill="#FF9E2C" stroke="#18181B" strokeWidth="2.2" />
              <ellipse cx="36" cy="50" rx="8" ry="8" fill="#FDE6C4" />

              {/* Head & Ears */}
              <g id="genie-head">
                <path
                  d="M21 26L17 10L30 20Z"
                  fill="#FF9E2C"
                  stroke="#18181B"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path d="M20 14L20 22L26 19Z" fill="#FDE6C4" />
                <path
                  d="M51 26L55 10L42 20Z"
                  fill="#FF9E2C"
                  stroke="#18181B"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path d="M52 14L52 22L46 19Z" fill="#FDE6C4" />

                {/* Face */}
                <ellipse cx="36" cy="30" rx="16" ry="13" fill="#FF9E2C" stroke="#18181B" strokeWidth="2.2" />
                <path
                  d="M21 31C24 38 30 42 36 42C42 42 48 38 51 31C46 31 41 34 36 37C31 34 26 31 21 31Z"
                  fill="#FDE6C4"
                />

                {/* Eyes & Tracking Pupils */}
                <g className="genie-eye-group">
                  <circle cx="29" cy="29" r="3.6" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.6" />
                  <circle cx="43" cy="29" r="3.6" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.6" />
                  <circle ref={pupilLRef} cx="29" cy="29" r="1.7" fill="#18181B" />
                  <circle ref={pupilRRef} cx="43" cy="29" r="1.7" fill="#18181B" />
                </g>

                {/* Nose & Mood Mouth */}
                <ellipse cx="36" cy="35" rx="2.4" ry="1.8" fill="#18181B" />
                <path
                  d={activeMood.mouth}
                  stroke="#18181B"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </g>

              {/* Front Paws */}
              <g id="genie-paws">
                <ellipse cx="27" cy="57" rx="4" ry="2.6" fill="#FDE6C4" stroke="#18181B" strokeWidth="2" />
                <ellipse cx="45" cy="57" rx="4" ry="2.6" fill="#FDE6C4" stroke="#18181B" strokeWidth="2" />
              </g>
            </svg>
            <span
              className={`absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border border-text-primary ${activeMood.badge}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </div>
  );
};
