import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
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

type PerchSide = 'left' | 'right';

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

const TAB_SHORT_TIPS: Record<ActiveTab, string> = {
  beranda: 'Gasly siap ngebut! ⚡',
  galeri: 'Pilih WebApp siap pakai 🚀',
  panduan: 'Salin UI Kit 1-klik ✨',
  webinar: 'Daftar sesi live 1-klik 📅',
  member: 'Ruang Member tersinkron ⭐',
  admin: 'Panel kelola katalog 🛠️',
  privacy: 'Data aman & terenkripsi 🔒',
  masuk: 'Masuk Google 1-klik 👋'
};

const DIALOGS_POKE = [
  'Siap ngegas! ⚡',
  'Klik 2x buat salto! 🚀',
  'WebApp /exec aktif! ✨',
  'GAS terus bosku! 🔥'
];

const DIALOGS_DIZZY = [
  'Mode Debug aktif 🛠️',
  'Kalibrasi sensor /exec... ⚡',
  'Scanning { } dulu ya!'
];

export const FoxMascot: React.FC<FoxMascotProps> = ({ activeTab }) => {
  const actorRef = useRef<HTMLDivElement>(null);
  const svgWrapRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const faceGroupRef = useRef<SVGGElement>(null);

  const posRef = useRef<{ x: number; y: number }>({ x: 24, y: 24 });
  const animFrameRef = useRef<number | null>(null);
  const activeAnchorKeyRef = useRef<string>('init');
  const activeSideRef = useRef<PerchSide>('right');
  const activeZoneRef = useRef<number>(0);
  const stateRef = useRef<MascotState>('idle');

  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [perchSide, setPerchSide] = useState<PerchSide>('right');
  const [mood, setMood] = useState<MascotState>('idle');
  const [message, setMessage] = useState<string>(TAB_SHORT_TIPS.beranda);
  const [isSalto, setIsSalto] = useState(false);
  const [isLanding, setIsLanding] = useState(false);

  const comboTimerRef = useRef<number | null>(null);
  const sleepTimerRef = useRef<number | null>(null);
  const scrollStateTimerRef = useRef<number | null>(null);
  const bubbleTimerRef = useRef<number | null>(null);
  const clickCountRef = useRef(0);

  const transitionState = useCallback((next: MascotState) => {
    stateRef.current = next;
    setMood(next);
  }, []);

  const showBriefBubble = useCallback((text: string, autoHideMs = 2800) => {
    setMessage(text);
    setBubbleOpen(true);
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => {
      setBubbleOpen(false);
    }, autoHideMs);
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
        const dist = 34 + Math.random() * 44;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist - 20;

        el.animate(
          [
            { transform: 'translate(-50%, -50%) scale(0.45)', opacity: 1 },
            {
              transform: `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(
                1
              )}px)) scale(1.15)`,
              opacity: 0
            }
          ],
          { duration: 560 + Math.random() * 220, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        ).onfinish = () => el.remove();
      }
    },
    []
  );

  const resetSleepTimer = useCallback(() => {
    if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
    if (stateRef.current === 'sleeping') {
      transitionState('perched');
    }
    sleepTimerRef.current = window.setTimeout(() => {
      if (stateRef.current !== 'flying') {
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

  /**
   * Perhitungan posisi hinggap dinamis Kiri ↔ Kanan & Atas ↔ Bawah:
   * Tidak lagi terkunci di pojok kanan! Berpindah mulus di sisi kiri atau kanan
   * sesuai anchor section yang sedang berada di tengah layar (Desktop, Tablet & Mobile).
   */
  const computeDynamicPerch = useCallback(
    (side: PerchSide, anchorIdx: number, anchorEl?: HTMLElement | null) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 640;
      const isTablet = vw >= 640 && vw < 1024;

      const mw = isMobile ? 74 : isTablet ? 86 : 96;
      const mh = isMobile ? 74 : isTablet ? 86 : 96;

      const safeTop = isMobile ? 82 : 94;
      const safeBottom = vh - mh - (isMobile ? 16 : 24);
      const padX = isMobile ? 10 : isTablet ? 16 : 26;

      // X dinamis: kiri atau kanan (dan di desktop agak mendekati tepi luar konten)
      let x: number;
      if (side === 'left') {
        if (!isMobile && !isTablet && anchorEl) {
          const rect = anchorEl.getBoundingClientRect();
          const outerLeft = rect.left - mw * 0.45;
          x = Math.max(padX, Math.min(vw * 0.22, outerLeft));
        } else {
          x = padX;
        }
      } else {
        if (!isMobile && !isTablet && anchorEl) {
          const rect = anchorEl.getBoundingClientRect();
          const outerRight = rect.right - mw * 0.55;
          x = Math.min(vw - mw - padX, Math.max(vw * 0.72, outerRight));
        } else {
          x = Math.max(padX, vw - mw - padX);
        }
      }

      // Y dinamis mengikuti ritme ketinggian section (tetap dalam batas aman viewport)
      const verticalRatios = isMobile
        ? [0.84, 0.78, 0.72, 0.82, 0.74, 0.84]
        : [0.78, 0.34, 0.62, 0.44, 0.72, 0.38, 0.76];
      const ratio = verticalRatios[anchorIdx % verticalRatios.length];
      const y = Math.min(safeBottom, Math.max(safeTop, vh * ratio - mh / 2));

      return { x, y };
    },
    []
  );

  // MotionPath (Quadratic Bezier Flip) + Jet Exhaust Trail + Squash-and-Stretch Landing
  const swoopTo = useCallback(
    (targetPos: { x: number; y: number }, targetSide: PerchSide, onArrive?: () => void) => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      activeSideRef.current = targetSide;
      setPerchSide(targetSide);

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
      if (dist < 10) {
        posRef.current = targetPos;
        setActorTransform(targetPos.x, targetPos.y, 0, 1, 1);
        if (onArrive) onArrive();
        return;
      }

      const arcLift = Math.min(110, Math.max(36, dist * 0.22));
      const ctrl = {
        x: (start.x + targetPos.x) / 2,
        y: Math.min(start.y, targetPos.y) - arcLift
      };
      const duration = Math.min(680, Math.max(380, dist * 0.65));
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
        const flightTilt = dx >= 0 ? 14 : -14;
        if (t < 0.2) {
          sx = 0.92;
          sy = 1.1;
          rot = flightTilt * 0.7;
        } else if (t > 0.84) {
          const p = (t - 0.84) / 0.16;
          sx = 1 + Math.sin(p * Math.PI) * 0.11;
          sy = 1 - Math.sin(p * Math.PI) * 0.09;
        } else {
          rot = flightTilt;
        }

        posRef.current = { x, y };
        setActorTransform(x, y, rot, sx, sy);

        if (now - lastSparkle > 75 && t > 0.1 && t < 0.9 && particlesRef.current) {
          const dot = document.createElement('span');
          const sparkColor = Math.random() > 0.45 ? '#38BDF8' : '#FBBC05';
          dot.style.cssText = `position:fixed;left:${x + 38}px;top:${
            y + 56
          }px;width:6px;height:6px;border-radius:9999px;background:${sparkColor};opacity:0.9;pointer-events:none;transition:transform 360ms ease-out,opacity 360ms ease-out;`;
          particlesRef.current.appendChild(dot);
          requestAnimationFrame(() => {
            dot.style.transform = `translate3d(${(Math.random() - 0.5) * 24}px, ${
              12 + Math.random() * 18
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
          window.setTimeout(() => setIsLanding(false), 460);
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

  useEffect(() => {
    setMessage(TAB_SHORT_TIPS[activeTab]);
    setBubbleOpen(false);
    activeAnchorKeyRef.current = 'init';
  }, [activeTab]);

  // Lifecycle: Scroll Anchor Waypoint Tracker (anti-macet di section tinggi & pindah kiri-kanan)
  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const finePointer =
      typeof window !== 'undefined' && window.matchMedia?.('(pointer: fine)').matches;

    const initialPos = computeDynamicPerch('right', 0, null);
    posRef.current = initialPos;
    activeSideRef.current = 'right';
    activeZoneRef.current = 0;
    setPerchSide('right');
    setActorTransform(initialPos.x, initialPos.y, 0, 1, 1);
    resetSleepTimer();

    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer || reducedMotion || !actorRef.current) return;
      const rect = actorRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      const mag = Math.min(7, dist / 36);
      const ox = Math.cos(angle) * mag;
      const oy = Math.sin(angle) * mag * 0.7;

      if (faceGroupRef.current) {
        faceGroupRef.current.setAttribute(
          'transform',
          `translate(${ox.toFixed(1)}, ${oy.toFixed(1)})`
        );
      }

      if (svgWrapRef.current && dist < 240 && stateRef.current !== 'dizzy') {
        const nx = (e.clientX - cx) / 240;
        const ny = (e.clientY - cy) / 240;
        svgWrapRef.current.style.transform = `perspective(560px) rotateY(${(nx * 15).toFixed(
          1
        )}deg) rotateX(${(-ny * 11).toFixed(1)}deg)`;
      } else if (svgWrapRef.current) {
        svgWrapRef.current.style.transform = '';
      }
    };

    // Scroll Anchor Waypoint Evaluator (bekerja presisi di semua tinggi section & mobile/desktop)
    let rafPending = false;
    const evaluateScrollAnchor = () => {
      rafPending = false;
      const anchors = Array.from(
        document.querySelectorAll<HTMLElement>('[data-mascot-anchor], main section, footer')
      ).filter((el) => el.offsetHeight >= 60);

      if (anchors.length === 0) return;

      const focusY = window.innerHeight * 0.42;
      let bestEl: HTMLElement | null = null;
      let bestIdx = 0;
      let bestDist = Infinity;

      anchors.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        // Jika focusY berada tepat di dalam section ini, jarak = 0 (prioritas tertinggi)
        let dist: number;
        if (rect.top <= focusY && rect.bottom >= focusY) {
          dist = Math.abs(rect.top - focusY) * 0.001;
        } else {
          dist = Math.min(Math.abs(rect.top - focusY), Math.abs(rect.bottom - focusY));
        }
        if (dist < bestDist) {
          bestDist = dist;
          bestEl = el;
          bestIdx = idx;
        }
      });

      if (!bestEl) return;
      const elRef = bestEl as HTMLElement;
      const key = elRef.getAttribute('data-mascot-anchor') || elRef.id || `sec-${bestIdx}`;

      if (key !== activeAnchorKeyRef.current) {
        activeAnchorKeyRef.current = key;
        activeZoneRef.current = bestIdx;

        const attrSide = elRef.getAttribute('data-mascot-side');
        const nextSide: PerchSide =
          attrSide === 'left' || attrSide === 'right'
            ? attrSide
            : bestIdx % 2 === 1
              ? 'left'
              : 'right';

        const nextMood = (elRef.getAttribute('data-guide-mood') as MascotState) || 'perched';
        const dest = computeDynamicPerch(nextSide, bestIdx, elRef);
        swoopTo(dest, nextSide, () => {
          transitionState(STATE_VALID[nextMood] ? nextMood : 'perched');
        });
      }
    };

    const onScroll = () => {
      resetSleepTimer();
      if (stateRef.current !== 'flying' && stateRef.current !== 'dizzy') {
        if (stateRef.current !== 'scrolling') transitionState('scrolling');
        if (scrollStateTimerRef.current) window.clearTimeout(scrollStateTimerRef.current);
        scrollStateTimerRef.current = window.setTimeout(() => {
          if (stateRef.current === 'scrolling') {
            transitionState('perched');
          }
        }, 240);
      }

      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(evaluateScrollAnchor);
      }
    };

    const onResize = () => {
      const dest = computeDynamicPerch(activeSideRef.current, activeZoneRef.current, null);
      posRef.current = dest;
      setActorTransform(dest.x, dest.y, 0, 1, 1);
    };

    // Evaluasi awal setelah DOM siap
    const initTimer = window.setTimeout(evaluateScrollAnchor, 260);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.clearTimeout(initTimer);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
      if (scrollStateTimerRef.current) window.clearTimeout(scrollStateTimerRef.current);
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [
    activeTab,
    computeDynamicPerch,
    resetSleepTimer,
    setActorTransform,
    swoopTo,
    transitionState
  ]);

  // Interaksi sentuh/klik: tetap di posisi saat ini (tidak berpindah), reaksi ekspresi + bubble super singkat
  const handleMascotClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    resetSleepTimer();
    clickCountRef.current = Math.min(5, clickCountRef.current + 1);
    const nextCombo = clickCountRef.current;

    if (comboTimerRef.current) window.clearTimeout(comboTimerRef.current);
    comboTimerRef.current = window.setTimeout(() => {
      clickCountRef.current = 0;
      if (stateRef.current === 'dizzy') {
        transitionState('perched');
      }
    }, 2000);

    if (nextCombo >= 5) {
      transitionState('dizzy');
      spawnBurstParticles(e.clientX, e.clientY, 10, ['🛠️', '✦', '⚡']);
      showBriefBubble(DIALOGS_DIZZY[Math.floor(Math.random() * DIALOGS_DIZZY.length)], 2600);
    } else {
      transitionState('poked');
      spawnBurstParticles(e.clientX, e.clientY, 7);
      if (nextCombo === 1 && bubbleOpen) {
        setBubbleOpen(false);
      } else {
        const line =
          nextCombo === 1
            ? TAB_SHORT_TIPS[activeTab]
            : DIALOGS_POKE[Math.floor(Math.random() * DIALOGS_POKE.length)];
        showBriefBubble(line, 2600);
      }
      window.setTimeout(() => {
        if (stateRef.current === 'poked' && clickCountRef.current < 5) {
          transitionState('perched');
        }
      }, 560);
    }
  };

  const handleMascotDoubleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    resetSleepTimer();
    setIsSalto(true);
    transitionState('celebrate');
    spawnBurstParticles(e.clientX, e.clientY, 14, ['🚀', '⚡', '★', '{}']);
    showBriefBubble('Salto turbo 360°! 🚀', 2600);
    window.setTimeout(() => {
      setIsSalto(false);
      if (stateRef.current === 'celebrate') {
        transitionState('perched');
      }
    }, 760);
  };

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
      <div
        id="genie-particles"
        ref={particlesRef}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      />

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
        className={`flex flex-col ${
          perchSide === 'left' ? 'items-start' : 'items-end'
        } gap-1.5 select-none fox-state-${mood} ${
          isSalto ? 'fox-anim-salto' : ''
        } ${isLanding ? 'fox-anim-land' : ''}`}
      >
        {/* Micro Speech Bubble (otomatis rata kiri/kanan agar tidak terpotong layar) */}
        {bubbleOpen && (
          <div
            id="genie-bubble"
            className="pointer-events-auto max-w-[196px] bg-surface border border-border-subtle rounded-full pl-3 pr-2 py-1.5 shadow-lg flex items-center gap-1.5"
          >
            <p className="text-[11px] leading-tight font-bold text-text-primary whitespace-nowrap truncate">
              {message}
            </p>
            <button
              type="button"
              aria-label="Tutup pesan Gasly"
              onClick={(e) => {
                e.stopPropagation();
                setBubbleOpen(false);
              }}
              className="relative inline-flex items-center justify-center w-5 h-5 rounded-full text-text-helper hover:text-text-primary shrink-0 after:content-[''] after:absolute after:-inset-3"
            >
              <X className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Gasly Aero-Script Rocket Bot */}
        <button
          type="button"
          aria-label="Sapa maskot Gasly"
          onPointerEnter={() => {
            if (!isDebug && !isSleeping && stateRef.current !== 'flying') {
              transitionState('hover');
            }
          }}
          onPointerLeave={() => {
            if (stateRef.current === 'hover') {
              transitionState('perched');
            }
          }}
          onClick={handleMascotClick}
          onDoubleClick={handleMascotDoubleClick}
          className="pointer-events-auto relative w-[74px] h-[74px] sm:w-[86px] sm:h-[86px] lg:w-[96px] lg:h-[96px] rounded-full bg-transparent flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine"
        >
          <div
            ref={svgWrapRef}
            className="fox-svg-wrap w-[74px] h-[74px] sm:w-[86px] sm:h-[86px] lg:w-[96px] lg:h-[96px] flex items-center justify-center"
          >
            <svg
              id="genie-fox-svg"
              viewBox="0 0 360 360"
              className="w-full h-full overflow-visible"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="gaslyShellGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor="#E2E8F0" />
                  <stop offset="100%" stopColor="#94A3B8" />
                </linearGradient>
                <linearGradient id="gaslyShellShade" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0" />
                  <stop offset="100%" stopColor="#334155" stopOpacity="0.38" />
                </linearGradient>
                <linearGradient id="gaslyVisorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0F172A" />
                  <stop offset="55%" stopColor="#1E293B" />
                  <stop offset="100%" stopColor="#020617" />
                </linearGradient>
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
                <linearGradient id="gaslyNozzleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#334155" />
                  <stop offset="50%" stopColor="#64748B" />
                  <stop offset="100%" stopColor="#1E293B" />
                </linearGradient>
                <linearGradient id="gaslyFinLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4285F4" />
                  <stop offset="100%" stopColor="#1D4ED8" />
                </linearGradient>
                <linearGradient id="gaslyFinRight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#34A853" />
                  <stop offset="100%" stopColor="#15803D" />
                </linearGradient>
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

              {isDebug && (
                <g className="fox-dizzy-stars" fill="#FBBC05">
                  <circle cx="115" cy="36" r="7" />
                  <circle cx="180" cy="14" r="8" />
                  <circle cx="245" cy="36" r="7" />
                </g>
              )}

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
                  <g transform="translate(0, 212)">
                    <rect x="116" y="0" width="32" height="7" rx="3.5" fill="#4285F4" />
                    <rect x="150" y="0" width="28" height="7" rx="3.5" fill="#EA4335" />
                    <rect x="180" y="0" width="28" height="7" rx="3.5" fill="#FBBC05" />
                    <rect x="210" y="0" width="32" height="7" rx="3.5" fill="#34A853" />
                  </g>
                  <circle cx="180" cy="234" r="9" fill="#0F172A" stroke="#38BDF8" strokeWidth="3" />
                  <circle cx="180" cy="234" r="4" fill={isTurbo ? '#FBBC05' : '#38BDF8'} />
                </g>

                {/* 6. WEBAPP FACE VISOR (/exec) */}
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

                  <g ref={faceGroupRef} filter="url(#gaslyLedGlow)">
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

                    {isSleeping && (
                      <g stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" fill="none">
                        <path d="M146 160 Q156 169 166 160" />
                        <path d="M194 160 Q204 169 214 160" />
                        <line x1="173" y1="176" x2="187" y2="176" strokeWidth="2.6" opacity="0.7" />
                      </g>
                    )}
                  </g>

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
  );
};
