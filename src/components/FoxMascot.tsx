import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, X } from 'lucide-react';
import { ActiveTab } from '../types/hub';

interface FoxMascotProps {
  activeTab: ActiveTab;
}

type MascotState =
  | 'idle'
  | 'hover'
  | 'scrolling'
  | 'flying'
  | 'perched'
  | 'pointing'
  | 'thinking'
  | 'poked'
  | 'celebrate'
  | 'dizzy'
  | 'sleeping';

const STATE_VALID: Record<MascotState, true> = {
  idle: true,
  hover: true,
  scrolling: true,
  flying: true,
  perched: true,
  pointing: true,
  thinking: true,
  poked: true,
  celebrate: true,
  dizzy: true,
  sleeping: true
};

const TAB_DEFAULT_TIPS: Record<ActiveTab, string> = {
  beranda: 'Gasly siap ngebut! Gulir halaman atau klik aku untuk panduan cepat ekosistem Gaslyskills.',
  galeri: 'Gunakan filter kategori atau kotak pencarian untuk menemukan WebApp siap pakai.',
  panduan: 'Baca panduan lengkap dan salin blok prompt atau UI Kit hanya dengan 1 klik.',
  webinar: 'Daftar webinar 1-klik lalu simpan jadwalnya langsung ke Google Calendar!',
  member: 'Semua WebApp favorit dan webinar terdaftarmu terkumpul rapi di sini.',
  admin: 'Kelola katalog WebApps dan pantau sinkronisasi Google Sheets dari panel ini.',
  privacy: 'Informasi transparansi login Google OAuth dan perlindungan data RLS.',
  masuk: 'Masuk dengan akun Google untuk menyinkronkan favorit dan akses Member.'
};

const DIALOGS_POKE = [
  'WebApp /exec aktif tanpa ribet server! Coba klik 2x buat salto turbo~',
  'doGet() & doPost() selalu siaga! Klik 5x cepat bikin mode Debug nyala lho!',
  'Gasly siap ngebut mendampingi eksplorasi WebApp-mu!',
  'Cek dulu kurung kurawal { } biar kode makin rapi dan ngegas!',
  'Mantap jiwa! GAS terus eksplorasi di Gaslyskills Hub!'
];

const DIALOGS_DIZZY = [
  'Mode Debug aktif! Gasly sedang memindai log error...',
  'Waduh terlalu kencang nyoleknya, sensor /exec lagi kalibrasi dulu~',
  'Scanning kurung kurawal { }... tunggu sebentar ya!'
];

export const FoxMascot: React.FC<FoxMascotProps> = ({ activeTab }) => {
  const actorRef = useRef<HTMLDivElement>(null);
  const svgWrapRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const faceGroupRef = useRef<SVGGElement>(null);

  const posRef = useRef<{ x: number; y: number }>({ x: 24, y: 24 });
  const animFrameRef = useRef<number | null>(null);
  const currentTargetRef = useRef<HTMLElement | null>(null);
  const stateRef = useRef<MascotState>('idle');

  const [paused, setPaused] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [mood, setMood] = useState<MascotState>('idle');
  const [message, setMessage] = useState<string>(TAB_DEFAULT_TIPS.beranda);
  const [isSalto, setIsSalto] = useState(false);
  const [isLanding, setIsLanding] = useState(false);

  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const comboTimerRef = useRef<number | null>(null);
  const sleepTimerRef = useRef<number | null>(null);
  const scrollStateTimerRef = useRef<number | null>(null);
  const clickCountRef = useRef(0);

  // Finite State Machine transition (otomatis, tanpa pengaturan editor)
  const transitionState = useCallback((next: MascotState) => {
    stateRef.current = next;
    setMood(next);
  }, []);

  const spawnBurstParticles = useCallback(
    (x: number, y: number, count = 8, symbols: string[] = ['⚡', '✦', '★', '{}']) => {
      if (!particlesRef.current) return;
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      const colors = ['#38BDF8', '#4285F4', '#FBBC05', '#34A853', '#EA4335'];
      for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        el.className = 'fox-particle';
        el.textContent = symbols[i % symbols.length];
        el.style.color = colors[i % colors.length];
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        particlesRef.current.appendChild(el);

        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const dist = 38 + Math.random() * 50;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist - 22;

        el.animate(
          [
            { transform: 'translate(-50%, -50%) scale(0.45)', opacity: 1 },
            {
              transform: `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(
                1
              )}px)) scale(1.2)`,
              opacity: 0
            }
          ],
          { duration: 600 + Math.random() * 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        ).onfinish = () => el.remove();
      }
    },
    []
  );

  const resetSleepTimer = useCallback(() => {
    if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
    if (stateRef.current === 'sleeping') {
      transitionState(currentTargetRef.current ? 'perched' : 'idle');
    }
    sleepTimerRef.current = window.setTimeout(() => {
      if (!pausedRef.current && stateRef.current !== 'flying') {
        transitionState('sleeping');
      }
    }, 16000);
  }, [transitionState]);

  const setActorTransform = useCallback((x: number, y: number, rotDeg = 0, sx = 1, sy = 1) => {
    const actor = actorRef.current;
    if (!actor) return;
    actor.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(
      y
    )}px, 0) rotate(${rotDeg}deg) scale(${sx}, ${sy})`;
  }, []);

  const getDockPos = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobile = vw < 640;
    const mw = isMobile ? 114 : vw < 1024 ? 132 : 144;
    const mh = isMobile ? 84 : vw < 1024 ? 98 : 110;
    return {
      x: Math.max(12, vw - mw - (isMobile ? 10 : 18)),
      y: Math.max(76, vh - mh - (isMobile ? 14 : 20))
    };
  }, []);

  const computePerchPos = useCallback((el: HTMLElement, preferredSide: string) => {
    const rect = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobile = vw < 640;
    const mw = actorRef.current?.offsetWidth || (isMobile ? 114 : 140);
    const mh = actorRef.current?.offsetHeight || (isMobile ? 84 : 108);
    const pad = 12;
    const safeBottom = vh - 16;

    const candidates: Record<string, { x: number; y: number }> = {
      top: { x: rect.right - mw - 6, y: rect.top - mh + 10 },
      bottom: { x: rect.right - mw - 6, y: rect.bottom - 10 },
      left: { x: rect.left - mw - 4, y: rect.top + (rect.height - mh) / 2 },
      right: { x: rect.right + 4, y: rect.top + (rect.height - mh) / 2 }
    };

    const fits = (p: { x: number; y: number }) =>
      p.x >= pad && p.x + mw <= vw - pad && p.y >= 76 && p.y + mh <= safeBottom;

    const order =
      preferredSide && preferredSide !== 'auto'
        ? [preferredSide, 'top', 'bottom', 'left', 'right']
        : ['top', 'bottom', 'right', 'left'];

    for (const side of order) {
      if (candidates[side] && fits(candidates[side])) return candidates[side];
    }
    return {
      x: Math.min(vw - mw - pad, Math.max(pad, candidates.top.x)),
      y: Math.min(safeBottom - mh, Math.max(76, candidates.top.y))
    };
  }, []);

  // MotionPath (Quadratic Bezier Flip) + Jet Exhaust Trail + Squash-and-Stretch Landing
  const swoopTo = useCallback(
    (targetPos: { x: number; y: number }, onArrive?: () => void) => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion) {
        posRef.current = targetPos;
        setActorTransform(targetPos.x, targetPos.y, 0, 1, 1);
        transitionState('perched');
        if (onArrive) onArrive();
        return;
      }

      const start = { ...posRef.current };
      const dx = targetPos.x - start.x;
      const dy = targetPos.y - start.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 14) {
        posRef.current = targetPos;
        setActorTransform(targetPos.x, targetPos.y, 0, 1, 1);
        if (onArrive) onArrive();
        return;
      }

      const ctrl = {
        x: (start.x + targetPos.x) / 2 + (dy > 0 ? -54 : 54),
        y: Math.min(start.y, targetPos.y) - Math.min(96, Math.max(46, dist * 0.24))
      };
      const duration = Math.min(580, Math.max(380, dist * 0.6));
      const startTime = performance.now();
      let lastSparkle = 0;

      transitionState('flying');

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
          sx = 0.9;
          sy = 1.12;
          rot = dx >= 0 ? 11 : -11;
        } else if (t > 0.84) {
          const p = (t - 0.84) / 0.16;
          sx = 1 + Math.sin(p * Math.PI) * 0.12;
          sy = 1 - Math.sin(p * Math.PI) * 0.1;
        } else {
          rot = dx >= 0 ? 13 : -13;
        }

        posRef.current = { x, y };
        setActorTransform(x, y, rot, sx, sy);

        if (now - lastSparkle > 80 && t > 0.12 && t < 0.88 && particlesRef.current) {
          const dot = document.createElement('span');
          const sparkColor = Math.random() > 0.45 ? '#38BDF8' : '#FBBC05';
          dot.style.cssText = `position:fixed;left:${x + 56}px;top:${
            y + 62
          }px;width:7px;height:7px;border-radius:9999px;background:${sparkColor};opacity:0.9;pointer-events:none;transition:transform 360ms ease-out,opacity 360ms ease-out;`;
          particlesRef.current.appendChild(dot);
          requestAnimationFrame(() => {
            dot.style.transform = `translate3d(${(Math.random() - 0.5) * 28}px, ${
              12 + Math.random() * 20
            }px, 0) scale(0.2)`;
            dot.style.opacity = '0';
          });
          setTimeout(() => dot.remove(), 380);
          lastSparkle = now;
        }

        if (t < 1) {
          animFrameRef.current = requestAnimationFrame(step);
        } else {
          setActorTransform(targetPos.x, targetPos.y, 0, 1, 1);
          setIsLanding(true);
          window.setTimeout(() => setIsLanding(false), 480);
          if (onArrive) {
            onArrive();
          } else {
            transitionState('perched');
          }
        }
      };

      animFrameRef.current = requestAnimationFrame(step);
    },
    [setActorTransform, transitionState]
  );

  const perchOnElement = useCallback(
    (el: HTMLElement) => {
      if (pausedRef.current) return;
      currentTargetRef.current = el;
      const side = el.getAttribute('data-guide-perch') || 'auto';
      const tip = el.getAttribute('data-guide-tip');
      const nextMood = (el.getAttribute('data-guide-mood') as MascotState) || 'perched';
      const dest = computePerchPos(el, side);
      swoopTo(dest, () => {
        transitionState(STATE_VALID[nextMood] ? nextMood : 'perched');
        if (tip) setMessage(tip);
      });
    },
    [computePerchPos, swoopTo, transitionState]
  );

  useEffect(() => {
    setMessage(TAB_DEFAULT_TIPS[activeTab]);
  }, [activeTab]);

  // Lifecycle: Interactive Scroll-Perching, LED Face Tracking, 3D Hover Tilt & Guide Targets
  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const finePointer =
      typeof window !== 'undefined' && window.matchMedia?.('(pointer: fine)').matches;

    const dock = getDockPos();
    posRef.current = dock;
    setActorTransform(dock.x, dock.y, 0, 1, 1);
    resetSleepTimer();

    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer || reducedMotion || !actorRef.current) return;
      const rect = actorRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      const mag = Math.min(7.5, dist / 34);
      const ox = Math.cos(angle) * mag;
      const oy = Math.sin(angle) * mag * 0.72;

      if (faceGroupRef.current) {
        faceGroupRef.current.setAttribute(
          'transform',
          `translate(${ox.toFixed(1)}, ${oy.toFixed(1)})`
        );
      }

      if (svgWrapRef.current && dist < 260 && stateRef.current !== 'dizzy') {
        const nx = (e.clientX - cx) / 260;
        const ny = (e.clientY - cy) / 260;
        svgWrapRef.current.style.transform = `perspective(560px) rotateY(${(nx * 16).toFixed(
          1
        )}deg) rotateX(${(-ny * 12).toFixed(1)}deg)`;
      } else if (svgWrapRef.current) {
        svgWrapRef.current.style.transform = '';
      }
    };

    const onInteract = (e: Event) => {
      const target = (e.target as HTMLElement | null)?.closest?.(
        '[data-guide-target]'
      ) as HTMLElement | null;
      if (target && target !== currentTargetRef.current) {
        perchOnElement(target);
        resetSleepTimer();
      }
    };

    // Interactive Web Mascot Scroll: meluncur otomatis saat scroll melewati section / waypoint
    let lastObservedTarget: HTMLElement | null = null;
    const scrollObserver = new IntersectionObserver(
      (entries) => {
        if (pausedRef.current) return;
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length === 0) return;

        const targetEl = visible[0].target as HTMLElement;
        if (targetEl && targetEl !== lastObservedTarget) {
          lastObservedTarget = targetEl;
          perchOnElement(targetEl);
        }
      },
      { threshold: 0.35 }
    );

    const obsDelay = window.setTimeout(() => {
      const nodes = document.querySelectorAll<HTMLElement>(
        '[data-guide-target], main section'
      );
      nodes.forEach((n) => {
        if (n.offsetHeight >= 80) scrollObserver.observe(n);
      });
    }, 320);

    const onResizeOrScroll = () => {
      resetSleepTimer();

      if (!pausedRef.current && stateRef.current !== 'flying' && stateRef.current !== 'dizzy') {
        if (stateRef.current !== 'scrolling') transitionState('scrolling');
        if (scrollStateTimerRef.current) window.clearTimeout(scrollStateTimerRef.current);
        scrollStateTimerRef.current = window.setTimeout(() => {
          if (stateRef.current === 'scrolling') {
            transitionState(currentTargetRef.current ? 'perched' : 'idle');
          }
        }, 260);
      }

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
      window.clearTimeout(obsDelay);
      scrollObserver.disconnect();
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
      if (scrollStateTimerRef.current) window.clearTimeout(scrollStateTimerRef.current);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerenter', onInteract, true);
      document.removeEventListener('focusin', onInteract, true);
      window.removeEventListener('resize', onResizeOrScroll);
      window.removeEventListener('scroll', onResizeOrScroll);
    };
  }, [
    activeTab,
    computePerchPos,
    getDockPos,
    perchOnElement,
    resetSleepTimer,
    setActorTransform,
    transitionState
  ]);

  // Micro-interaction: Single tap sapa, Double-click salto turbo 360°, 5x spam mode Debug
  const handleMascotClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    resetSleepTimer();
    clickCountRef.current = Math.min(5, clickCountRef.current + 1);
    const nextCombo = clickCountRef.current;

    if (comboTimerRef.current) window.clearTimeout(comboTimerRef.current);
    comboTimerRef.current = window.setTimeout(() => {
      clickCountRef.current = 0;
      if (stateRef.current === 'dizzy') {
        transitionState(currentTargetRef.current ? 'perched' : 'idle');
      }
    }, 2200);

    setBubbleOpen((prev) => (nextCombo === 1 ? !prev : true));

    if (nextCombo >= 5) {
      transitionState('dizzy');
      spawnBurstParticles(e.clientX, e.clientY, 12, ['🛠️', '✦', '⚡']);
      setMessage(DIALOGS_DIZZY[Math.floor(Math.random() * DIALOGS_DIZZY.length)]);
    } else {
      transitionState('poked');
      spawnBurstParticles(e.clientX, e.clientY, 8);
      if (nextCombo > 1) {
        setMessage(DIALOGS_POKE[Math.floor(Math.random() * DIALOGS_POKE.length)]);
      }
      window.setTimeout(() => {
        if (stateRef.current === 'poked' && clickCountRef.current < 5) {
          transitionState(currentTargetRef.current ? 'perched' : 'idle');
        }
      }, 600);
    }
  };

  const handleMascotDoubleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    resetSleepTimer();
    setIsSalto(true);
    transitionState('celebrate');
    spawnBurstParticles(e.clientX, e.clientY, 16, ['🚀', '⚡', '★', '{}']);
    setMessage('NGEEEENG! Salto 360° Full Throttle dari Gasly!');
    setBubbleOpen(true);
    window.setTimeout(() => {
      setIsSalto(false);
      if (stateRef.current === 'celebrate') {
        transitionState(currentTargetRef.current ? 'perched' : 'idle');
      }
    }, 760);
  };

  // Pemetaan ekspresi & efek roket Gasly berdasarkan state FSM
  const isTurbo = mood === 'flying' || mood === 'scrolling';
  const isCoding = mood === 'thinking' || mood === 'pointing';
  const isDebug = mood === 'dizzy';
  const isStar = mood === 'poked' || mood === 'celebrate';
  const isSleeping = mood === 'sleeping';
  const isNormal = !isTurbo && !isCoding && !isDebug && !isStar && !isSleeping;

  const flameScaleY = isTurbo ? 1.48 : isStar ? 1.25 : isSleeping ? 0.35 : 0.92;
  const flameScaleX = isTurbo ? 1.15 : isSleeping ? 0.7 : 0.95;
  const finAngle = isTurbo ? 15 : isCoding ? -5 : 0;

  return (
    <div
      id="genie-overlay"
      className="fixed inset-0 pointer-events-none z-40"
      aria-live="polite"
    >
      {/* Particle Burst & MotionPath Trail Layer */}
      <div
        id="genie-particles"
        ref={particlesRef}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      />

      {/* Floating / Scroll-Perching Gasly Rocket Bot Actor */}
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
        className={`flex flex-col items-end gap-1.5 select-none fox-state-${mood} ${
          isSalto ? 'fox-anim-salto' : ''
        } ${isLanding ? 'fox-anim-land' : ''}`}
      >
        {/* Clean Speech Bubble (tanpa pengaturan editor) */}
        {bubbleOpen && (
          <div
            id="genie-bubble"
            className="pointer-events-auto max-w-[230px] sm:max-w-[265px] bg-surface border border-border-subtle rounded-2xl p-3.5 shadow-lg flex flex-col gap-1"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-text-secondary">
                Gasly • Asisten GAS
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

        {/* Gasly Aero-Script Rocket Bot + Compact Pause Control */}
        <div className="flex items-end gap-1">
          <button
            type="button"
            aria-label={paused ? 'Aktifkan maskot Gasly' : 'Jeda maskot Gasly'}
            title={paused ? 'Lanjutkan Gasly' : 'Jeda Gasly'}
            onClick={() => {
              setPaused((prev) => {
                const next = !prev;
                if (next) {
                  setBubbleOpen(false);
                  transitionState('idle');
                } else {
                  resetSleepTimer();
                }
                return next;
              });
            }}
            className="pointer-events-auto inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-surface border border-border-subtle text-text-secondary hover:text-text-primary hover:bg-bg-soft shadow-sm transition-colors mb-1"
          >
            {paused ? (
              <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
            ) : (
              <Pause className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            aria-label="Buka panduan dari Gasly"
            onPointerEnter={() => {
              if (!isDebug && !isSleeping && stateRef.current !== 'flying') {
                transitionState('hover');
              }
            }}
            onPointerLeave={() => {
              if (stateRef.current === 'hover') {
                transitionState(currentTargetRef.current ? 'perched' : 'idle');
              }
            }}
            onClick={handleMascotClick}
            onDoubleClick={handleMascotDoubleClick}
            className={`pointer-events-auto relative w-[74px] h-[74px] sm:w-[88px] sm:h-[88px] lg:w-[100px] lg:h-[100px] rounded-full bg-transparent flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine transition-opacity ${
              paused ? 'opacity-65' : 'opacity-100'
            }`}
          >
            <div
              ref={svgWrapRef}
              className="fox-svg-wrap w-[74px] h-[74px] sm:w-[88px] sm:h-[88px] lg:w-[100px] lg:h-[100px] flex items-center justify-center"
            >
              <svg
                id="genie-fox-svg"
                viewBox="0 0 360 360"
                className="w-full h-full overflow-visible"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  {/* Metallic Aero Shell Gradient */}
                  <linearGradient id="gaslyShellGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="55%" stopColor="#E2E8F0" />
                    <stop offset="100%" stopColor="#94A3B8" />
                  </linearGradient>
                  <linearGradient id="gaslyShellShade" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0" />
                    <stop offset="100%" stopColor="#334155" stopOpacity="0.38" />
                  </linearGradient>
                  {/* Visor Dark Glass */}
                  <linearGradient id="gaslyVisorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#0F172A" />
                    <stop offset="55%" stopColor="#1E293B" />
                    <stop offset="100%" stopColor="#020617" />
                  </linearGradient>
                  {/* Exhaust Flame Gradients (Normal vs Turbo) */}
                  <linearGradient id="gaslyFlameOuter" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={isTurbo ? '#38BDF8' : '#FB923C'} />
                    <stop offset="65%" stopColor={isTurbo ? '#0284C7' : '#EA4335'} />
                    <stop offset="100%" stopColor={isTurbo ? '#0284C7' : '#EA4335'} stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="gaslyFlameMid" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={isTurbo ? '#E0F2FE' : '#FEF08A'} />
                    <stop offset="70%" stopColor={isTurbo ? '#38BDF8' : '#FBBC05'} />
                    <stop offset="100%" stopColor={isTurbo ? '#0EA5E9' : '#F97316'} stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="gaslyFlameCore" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="65%" stopColor="#E0F2FE" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                  </linearGradient>
                  {/* Metallic Nozzle */}
                  <linearGradient id="gaslyNozzleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#334155" />
                    <stop offset="50%" stopColor="#64748B" />
                    <stop offset="100%" stopColor="#1E293B" />
                  </linearGradient>
                  {/* Accent Fin Gradients */}
                  <linearGradient id="gaslyFinLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4285F4" />
                    <stop offset="100%" stopColor="#1D4ED8" />
                  </linearGradient>
                  <linearGradient id="gaslyFinRight" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#34A853" />
                    <stop offset="100%" stopColor="#15803D" />
                  </linearGradient>
                  {/* Visor Clip Path */}
                  <clipPath id="gaslyVisorClip">
                    <rect x="118" y="114" width="124" height="82" rx="22" />
                  </clipPath>
                  <filter id="gaslyLedGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="2.4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Debug Stars (5x Spam Click) */}
                {isDebug && (
                  <g className="fox-dizzy-stars" fill="#FBBC05">
                    <circle cx="115" cy="36" r="7" />
                    <circle cx="180" cy="14" r="8" />
                    <circle cx="245" cy="36" r="7" />
                  </g>
                )}

                {/* Zzz Indicator (Sleeping) */}
                {isSleeping && (
                  <text
                    className="fox-zzz"
                    x="234"
                    y="62"
                    fill="#38BDF8"
                    fontSize="30"
                    fontWeight="900"
                    fontFamily="'JetBrains Mono', monospace"
                  >
                    Zzz
                  </text>
                )}

                {/* UNIFIED GASLY ROCKET BOT RIG */}
                <g className="fox-body-rig">
                  {/* 1. TWIN EXHAUST FLAMES */}
                  <g id="gasly-flames">
                    <g transform="translate(148, 266)">
                      <g transform={`scale(${flameScaleX}, ${flameScaleY})`}>
                        <g className="gasly-flame-flicker">
                          <path d="M-14 0 Q-16 28 0 55 Q16 28 14 0 Z" fill="url(#gaslyFlameOuter)" />
                          <path d="M-9 0 Q-10 20 0 38 Q10 20 9 0 Z" fill="url(#gaslyFlameMid)" />
                          <path d="M-4.5 0 Q-5 11 0 20 Q5 11 4.5 0 Z" fill="url(#gaslyFlameCore)" />
                        </g>
                      </g>
                    </g>
                    <g transform="translate(212, 266)">
                      <g transform={`scale(${flameScaleX}, ${flameScaleY})`}>
                        <g className="gasly-flame-flicker" style={{ animationDelay: '0.1s' }}>
                          <path d="M-14 0 Q-16 28 0 55 Q16 28 14 0 Z" fill="url(#gaslyFlameOuter)" />
                          <path d="M-9 0 Q-10 20 0 38 Q10 20 9 0 Z" fill="url(#gaslyFlameMid)" />
                          <path d="M-4.5 0 Q-5 11 0 20 Q5 11 4.5 0 Z" fill="url(#gaslyFlameCore)" />
                        </g>
                      </g>
                    </g>
                  </g>

                  {/* 2. TWIN METALLIC EXHAUST NOZZLES */}
                  <g>
                    <path
                      d="M133 240 L163 240 L167 268 L129 268 Z"
                      fill="url(#gaslyNozzleGrad)"
                      stroke="#0F172A"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <rect
                      x="131"
                      y="262"
                      width="34"
                      height="6"
                      rx="2.5"
                      fill="#1E293B"
                      stroke="#475569"
                      strokeWidth="1"
                    />
                    <rect x="134" y="264" width="28" height="2.5" rx="1.2" fill="#38BDF8" opacity="0.9" />

                    <path
                      d="M197 240 L227 240 L231 268 L193 268 Z"
                      fill="url(#gaslyNozzleGrad)"
                      stroke="#0F172A"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <rect
                      x="195"
                      y="262"
                      width="34"
                      height="6"
                      rx="2.5"
                      fill="#1E293B"
                      stroke="#475569"
                      strokeWidth="1"
                    />
                    <rect x="198" y="264" width="28" height="2.5" rx="1.2" fill="#38BDF8" opacity="0.9" />
                  </g>

                  {/* 3. APPS SCRIPT CURLY-BRACE { } SIDE FINS */}
                  <g
                    transform={`rotate(${-finAngle} 112 165)`}
                    style={{ transition: 'transform 220ms ease' }}
                  >
                    <path
                      d="M108 122 C78 122 78 150 62 162 C78 174 78 202 108 202"
                      fill="none"
                      stroke="url(#gaslyFinLeft)"
                      strokeWidth="18"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M108 122 C78 122 78 150 62 162 C78 174 78 202 108 202"
                      fill="none"
                      stroke="#93C5FD"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      opacity="0.8"
                    />
                  </g>
                  <g
                    transform={`rotate(${finAngle} 248 165)`}
                    style={{ transition: 'transform 220ms ease' }}
                  >
                    <path
                      d="M252 122 C282 122 282 150 298 162 C282 174 282 202 252 202"
                      fill="none"
                      stroke="url(#gaslyFinRight)"
                      strokeWidth="18"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M252 122 C282 122 282 150 298 162 C282 174 282 202 252 202"
                      fill="none"
                      stroke="#86EFAC"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      opacity="0.8"
                    />
                  </g>

                  {/* 4. TOP ANTENNA </> */}
                  <g>
                    <rect x="176" y="48" width="8" height="24" rx="4" fill="url(#gaslyNozzleGrad)" />
                    <circle
                      className="antenna-glow"
                      cx="180"
                      cy="36"
                      r="16"
                      fill="#0F172A"
                      stroke="#38BDF8"
                      strokeWidth="3"
                    />
                    <text
                      x="180"
                      y="41"
                      textAnchor="middle"
                      fontFamily="'JetBrains Mono', monospace"
                      fontWeight="800"
                      fontSize="11"
                      fill="#38BDF8"
                    >
                      {'</>'}
                    </text>
                  </g>

                  {/* 5. MAIN AERO-SCRIPT CAPSULE BODY */}
                  <g>
                    <path
                      d="M180 62 C236 62 258 112 258 172 C258 224 232 252 180 252 C128 252 102 224 102 172 C102 112 124 62 180 62 Z"
                      fill="url(#gaslyShellGrad)"
                      stroke="#CBD5E1"
                      strokeWidth="2"
                    />
                    <path
                      d="M180 62 C236 62 258 112 258 172 C258 224 232 252 180 252 C128 252 102 224 102 172 C102 112 124 62 180 62 Z"
                      fill="url(#gaslyShellShade)"
                    />

                    {/* Specular Highlight */}
                    <path
                      d="M148 80 C162 71 198 71 212 80"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="7"
                      strokeLinecap="round"
                      opacity="0.85"
                    />
                    <ellipse
                      cx="136"
                      cy="98"
                      rx="8"
                      ry="14"
                      transform="rotate(28 136 98)"
                      fill="#FFFFFF"
                      opacity="0.45"
                    />

                    {/* 4-Color Google Racing Stripe Belt */}
                    <g transform="translate(0, 212)">
                      <rect x="116" y="0" width="32" height="7" rx="3.5" fill="#4285F4" />
                      <rect x="150" y="0" width="28" height="7" rx="3.5" fill="#EA4335" />
                      <rect x="180" y="0" width="28" height="7" rx="3.5" fill="#FBBC05" />
                      <rect x="210" y="0" width="32" height="7" rx="3.5" fill="#34A853" />
                    </g>

                    {/* Pulsing Chest Energy Core */}
                    <circle cx="180" cy="234" r="9" fill="#0F172A" stroke="#38BDF8" strokeWidth="3" />
                    <circle cx="180" cy="234" r="4" fill={isTurbo ? '#FBBC05' : '#38BDF8'} />
                  </g>

                  {/* 6. WEBAPP FACE VISOR (Mini Browser /exec) */}
                  <g>
                    <rect x="114" y="110" width="132" height="90" rx="25" fill="#334155" opacity="0.55" />
                    <rect
                      x="118"
                      y="114"
                      width="124"
                      height="82"
                      rx="22"
                      fill="url(#gaslyVisorGrad)"
                      stroke="#475569"
                      strokeWidth="2"
                    />

                    {/* Mini Browser Dots & /exec URL Pill */}
                    <g transform="translate(132, 125)">
                      <circle cx="0" cy="0" r="2.8" fill="#EA4335" />
                      <circle cx="8.5" cy="0" r="2.8" fill="#FBBC05" />
                      <circle cx="17" cy="0" r="2.8" fill="#34A853" />
                      <rect
                        x="28"
                        y="-5"
                        width="66"
                        height="10"
                        rx="5"
                        fill="#0F172A"
                        stroke="#334155"
                        strokeWidth="1"
                      />
                      <text
                        x="61"
                        y="2.5"
                        textAnchor="middle"
                        fontFamily="'JetBrains Mono', monospace"
                        fontSize="6.8"
                        fontWeight="700"
                        fill="#38BDF8"
                      >
                        /exec
                      </text>
                    </g>

                    {/* Coding Mode Scrolling Lines Overlay */}
                    {isCoding && (
                      <g clipPath="url(#gaslyVisorClip)">
                        <g className="coding-lines" opacity="0.45">
                          <rect x="132" y="138" width="48" height="3" rx="1.5" fill="#38BDF8" />
                          <rect x="186" y="138" width="24" height="3" rx="1.5" fill="#34A853" />
                          <rect x="138" y="146" width="66" height="3" rx="1.5" fill="#FBBC05" />
                          <rect x="132" y="154" width="38" height="3" rx="1.5" fill="#EA4335" />
                          <rect x="176" y="154" width="42" height="3" rx="1.5" fill="#38BDF8" />
                          <rect x="138" y="162" width="54" height="3" rx="1.5" fill="#34A853" />
                          <rect x="132" y="170" width="72" height="3" rx="1.5" fill="#38BDF8" />
                          <rect x="132" y="178" width="48" height="3" rx="1.5" fill="#FBBC05" />
                        </g>
                      </g>
                    )}

                    {/* Debug Mode Amber Scanline Sweep */}
                    {isDebug && (
                      <g clipPath="url(#gaslyVisorClip)">
                        <rect
                          className="debug-scanline"
                          x="118"
                          y="135"
                          width="124"
                          height="4"
                          fill="#FBBC05"
                          opacity="0.75"
                        />
                      </g>
                    )}

                    {/* Expressive Tracking LED Face Group */}
                    <g ref={faceGroupRef} filter="url(#gaslyLedGlow)">
                      {/* Normal / Idle / Perched / Hover */}
                      {isNormal && (
                        <g className="gasly-eye-blink">
                          <ellipse cx="156" cy="158" rx="10" ry="12.5" fill="#38BDF8" />
                          <ellipse cx="204" cy="158" rx="10" ry="12.5" fill="#38BDF8" />
                          <path
                            d="M171 175 Q180 182 189 175"
                            fill="none"
                            stroke="#38BDF8"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        </g>
                      )}

                      {/* Turbo / Flying / Scrolling */}
                      {isTurbo && (
                        <g>
                          <path d="M144 150 L168 159 L146 167 Z" fill="#FBBC05" />
                          <path d="M216 150 L192 159 L214 167 Z" fill="#FBBC05" />
                          <path
                            d="M166 177 Q180 172 194 177"
                            fill="none"
                            stroke="#FB923C"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                          />
                        </g>
                      )}

                      {/* Coding / Thinking / Pointing */}
                      {isCoding && (
                        <g>
                          <text
                            x="156"
                            y="165"
                            textAnchor="middle"
                            fontFamily="'JetBrains Mono', monospace"
                            fontWeight="800"
                            fontSize="22"
                            fill="#38BDF8"
                          >
                            {'{'}
                          </text>
                          <text
                            x="204"
                            y="165"
                            textAnchor="middle"
                            fontFamily="'JetBrains Mono', monospace"
                            fontWeight="800"
                            fontSize="22"
                            fill="#38BDF8"
                          >
                            {'}'}
                          </text>
                          <line
                            x1="172"
                            y1="176"
                            x2="188"
                            y2="176"
                            stroke="#34A853"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        </g>
                      )}

                      {/* Debug / Dizzy (5x Spam Click) */}
                      {isDebug && (
                        <g>
                          <rect x="145" y="154" width="22" height="6" rx="3" fill="#FBBC05" />
                          <circle
                            cx="204"
                            cy="157"
                            r="10"
                            fill="none"
                            stroke="#FBBC05"
                            strokeWidth="3.5"
                          />
                          <circle cx="204" cy="157" r="3" fill="#FBBC05" />
                          <path
                            d="M170 178 Q180 174 190 178"
                            fill="none"
                            stroke="#FBBC05"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                          />
                        </g>
                      )}

                      {/* Star / Happy (Poked / Celebrate Salto) */}
                      {isStar && (
                        <g>
                          <path
                            d="M145 162 Q156 146 167 162"
                            fill="none"
                            stroke="#34A853"
                            strokeWidth="4.5"
                            strokeLinecap="round"
                          />
                          <path
                            d="M193 162 Q204 146 215 162"
                            fill="none"
                            stroke="#34A853"
                            strokeWidth="4.5"
                            strokeLinecap="round"
                          />
                          <path
                            d="M166 174 Q180 186 194 174"
                            fill="none"
                            stroke="#FBBC05"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                          />
                        </g>
                      )}

                      {/* Sleeping (Idle 16s) */}
                      {isSleeping && (
                        <g stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" fill="none">
                          <path d="M146 160 Q156 169 166 160" />
                          <path d="M194 160 Q204 169 214 160" />
                          <line x1="173" y1="176" x2="187" y2="176" strokeWidth="2.6" opacity="0.7" />
                        </g>
                      )}
                    </g>

                    {/* Subtle Diagonal Glass Reflection */}
                    <path
                      d="M128 118 L152 118 L126 178 L118 178 L118 134 Z"
                      fill="#FFFFFF"
                      opacity="0.08"
                      clipPath="url(#gaslyVisorClip)"
                    />
                  </g>
                </g>
              </svg>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
