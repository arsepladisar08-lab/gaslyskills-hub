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

const STATE_BADGE: Record<MascotState, string> = {
  idle: 'bg-accent-sage',
  hover: 'bg-accent-rose',
  scrolling: 'bg-accent-sky',
  flying: 'bg-accent-tangerine',
  perched: 'bg-accent-mint',
  pointing: 'bg-accent-cream',
  thinking: 'bg-accent-lavender',
  poked: 'bg-accent-tangerine',
  celebrate: 'bg-accent-tangerine',
  dizzy: 'bg-status-danger-bg',
  sleeping: 'bg-accent-sky'
};

const TAB_DEFAULT_TIPS: Record<ActiveTab, string> = {
  beranda: 'Halo! Aku Rubah Gasly. Gulir halaman atau klik aku untuk panduan cepat ekosistem Gaslyskills.',
  galeri: 'Gunakan filter kategori atau kotak pencarian untuk menemukan WebApp siap pakai.',
  panduan: 'Baca panduan lengkap dan salin blok prompt/UI Kit hanya dengan 1 klik.',
  webinar: 'Daftar webinar 1-klik lalu simpan jadwalnya langsung ke Google Calendar!',
  member: 'Semua WebApp favorit dan webinar terdaftarmu terkumpul rapi di sini.',
  admin: 'Kelola katalog WebApps dan pantau sinkronisasi Google Sheets dari panel ini.',
  privacy: 'Informasi transparansi login Google OAuth dan perlindungan data RLS.',
  masuk: 'Masuk dengan akun Google untuk menyinkronkan favorit dan akses Member.'
};

const DIALOGS_POKE = [
  'Hei, geli tau! Coba klik 2x buat lihat salto~',
  'Wih, gesit banget! Klik 5x cepat bikin aku pusing lho!',
  'Numpang duduk bentar di sini ya~',
  'Eits, ketahuan nyolek Rubah Gasly!',
  'Semangat eksplorasi WebApp di Gaslyskills Hub!'
];

const DIALOGS_DIZZY = [
  'Aduh... bintangnya muter semua!',
  'Pusing nih, pelan-pelan dong nyoleknya!',
  'Dunia berputar-putar~ bentar ya!'
];

export const FoxMascot: React.FC<FoxMascotProps> = ({ activeTab }) => {
  const actorRef = useRef<HTMLDivElement>(null);
  const svgWrapRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const wispyTailRef = useRef<SVGPathElement>(null);
  const pupilLRef = useRef<SVGCircleElement>(null);
  const pupilRRef = useRef<SVGCircleElement>(null);

  const posRef = useRef<{ x: number; y: number }>({ x: 24, y: 24 });
  const animFrameRef = useRef<number | null>(null);
  const currentTargetRef = useRef<HTMLElement | null>(null);
  const stateRef = useRef<MascotState>('idle');

  const [paused, setPaused] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [mood, setMood] = useState<MascotState>('idle');
  const [message, setMessage] = useState<string>(TAB_DEFAULT_TIPS.beranda);
  const [facingFlip, setFacingFlip] = useState<1 | -1>(1);
  const [isSalto, setIsSalto] = useState(false);
  const [isLanding, setIsLanding] = useState(false);

  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const comboTimerRef = useRef<number | null>(null);
  const sleepTimerRef = useRef<number | null>(null);
  const scrollStateTimerRef = useRef<number | null>(null);
  const clickCountRef = useRef(0);

  // Finite State Machine transition (internal, tanpa UI editor)
  const transitionState = useCallback((next: MascotState) => {
    stateRef.current = next;
    setMood(next);
  }, []);

  const spawnBurstParticles = useCallback(
    (x: number, y: number, count = 8, symbols: string[] = ['★', '♥', '✦', '✨']) => {
      if (!particlesRef.current) return;
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      const colors = ['#FF9E2C', '#F472B6', '#38BDF8', '#34D399', '#A78BFA'];
      for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        el.className = 'fox-particle';
        el.textContent = symbols[i % symbols.length];
        el.style.color = colors[i % colors.length];
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        particlesRef.current.appendChild(el);

        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const dist = 42 + Math.random() * 54;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist - 24;

        el.animate(
          [
            { transform: 'translate(-50%, -50%) scale(0.45)', opacity: 1 },
            {
              transform: `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(
                1
              )}px)) scale(1.25)`,
              opacity: 0
            }
          ],
          { duration: 640 + Math.random() * 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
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
    const mw = isMobile ? 132 : 152;
    const mh = isMobile ? 104 : 120;
    return {
      x: Math.max(12, vw - mw - (isMobile ? 10 : 18)),
      y: Math.max(76, vh - mh - (isMobile ? 16 : 20))
    };
  }, []);

  const computePerchPos = useCallback((el: HTMLElement, preferredSide: string) => {
    const rect = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const mw = actorRef.current?.offsetWidth || (vw < 640 ? 132 : 152);
    const mh = actorRef.current?.offsetHeight || (vw < 640 ? 104 : 120);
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

  // MotionPath (Quadratic Bezier Flip) + Squash-and-Stretch Landing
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

      setFacingFlip(dx < 0 ? -1 : 1);

      const ctrl = {
        x: (start.x + targetPos.x) / 2 + (dy > 0 ? -58 : 58),
        y: Math.min(start.y, targetPos.y) - Math.min(100, Math.max(50, dist * 0.24))
      };
      const duration = Math.min(580, Math.max(400, dist * 0.62));
      const startTime = performance.now();
      let lastSparkle = 0;

      transitionState('flying');
      if (wispyTailRef.current) wispyTailRef.current.style.opacity = '0.92';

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
        } else if (t > 0.84) {
          const p = (t - 0.84) / 0.16;
          sx = 1 + Math.sin(p * Math.PI) * 0.14;
          sy = 1 - Math.sin(p * Math.PI) * 0.12;
        } else {
          rot = dx >= 0 ? 12 : -12;
        }

        posRef.current = { x, y };
        setActorTransform(x, y, rot, sx, sy);

        if (now - lastSparkle > 95 && t > 0.15 && t < 0.85 && particlesRef.current) {
          const dot = document.createElement('span');
          dot.style.cssText = `position:fixed;left:${x + 56}px;top:${
            y + 52
          }px;width:8px;height:8px;border-radius:9999px;background:#FF9E2C;opacity:0.88;pointer-events:none;transition:transform 360ms ease-out,opacity 360ms ease-out;`;
          particlesRef.current.appendChild(dot);
          requestAnimationFrame(() => {
            dot.style.transform = `translate3d(${(Math.random() - 0.5) * 30}px, ${
              (Math.random() - 0.5) * 30
            }px, 0) scale(0.2)`;
            dot.style.opacity = '0';
          });
          setTimeout(() => dot.remove(), 380);
          lastSparkle = now;
        }

        if (t < 1) {
          animFrameRef.current = requestAnimationFrame(step);
        } else {
          if (wispyTailRef.current) wispyTailRef.current.style.opacity = '0';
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
        transitionState(STATE_BADGE[nextMood] ? nextMood : 'perched');
        if (tip) setMessage(tip);
      });
    },
    [computePerchPos, swoopTo, transitionState]
  );

  useEffect(() => {
    setMessage(TAB_DEFAULT_TIPS[activeTab]);
  }, [activeTab]);

  // Lifecycle: Interactive Scroll-Perching, Eye-Tracking, 3D Hover Tilt & Guide Targets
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
      const mag = Math.min(2.1, dist / 45);
      const ox = Math.cos(angle) * mag;
      const oy = Math.sin(angle) * mag;

      if (pupilLRef.current) {
        pupilLRef.current.setAttribute('cx', String((29 + ox).toFixed(2)));
        pupilLRef.current.setAttribute('cy', String((29 + oy).toFixed(2)));
      }
      if (pupilRRef.current) {
        pupilRRef.current.setAttribute('cx', String((43 + ox).toFixed(2)));
        pupilRRef.current.setAttribute('cy', String((29 + oy).toFixed(2)));
      }

      if (svgWrapRef.current && dist < 260 && stateRef.current !== 'dizzy') {
        const nx = (e.clientX - cx) / 260;
        const ny = (e.clientY - cy) / 260;
        svgWrapRef.current.style.transform = `perspective(560px) rotateY(${(nx * 18).toFixed(
          1
        )}deg) rotateX(${(-ny * 14).toFixed(1)}deg)${facingFlip === -1 ? ' scaleX(-1)' : ''}`;
      } else if (svgWrapRef.current) {
        svgWrapRef.current.style.transform = facingFlip === -1 ? 'scaleX(-1)' : '';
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

    // Interactive Web Mascot Scroll: otomatis meluncur hinggap saat scroll melewati waypoint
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
    facingFlip,
    getDockPos,
    perchOnElement,
    resetSleepTimer,
    setActorTransform,
    transitionState
  ]);

  // Playful Micro-interaction (Single Tap Poke, Double Click Salto 360, Spam 5x Dizzy)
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
      spawnBurstParticles(e.clientX, e.clientY, 14, ['★', '💫', '✦']);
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
    spawnBurstParticles(e.clientX, e.clientY, 16, ['🎉', '★', '♥', '✨']);
    setMessage('Wihh! Salto 360 derajat dari Rubah Gasly!');
    setBubbleOpen(true);
    window.setTimeout(() => {
      setIsSalto(false);
      if (stateRef.current === 'celebrate') {
        transitionState(currentTargetRef.current ? 'perched' : 'idle');
      }
    }, 760);
  };

  const badgeClass = STATE_BADGE[mood];
  const isSleeping = mood === 'sleeping';
  const isDizzy = mood === 'dizzy';
  const isHappy = mood === 'poked' || mood === 'celebrate';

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

      {/* Floating / Scroll-Perching Mascot Actor */}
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
            className="pointer-events-auto max-w-[240px] sm:max-w-[270px] bg-surface border border-border-subtle rounded-2xl p-3.5 shadow-lg flex flex-col gap-1"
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

        {/* Enlarged Fox Character + Pause Control */}
        <div className="flex items-end gap-1.5">
          <button
            type="button"
            aria-label={paused ? 'Aktifkan tour guide Rubah Gasly' : 'Jeda tour guide Rubah Gasly'}
            title={paused ? 'Lanjutkan Rubah Pandu' : 'Jeda Rubah Pandu'}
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
            onPointerEnter={() => {
              if (!isDizzy && !isSleeping && stateRef.current !== 'flying') {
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
            className={`pointer-events-auto relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-transparent flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text-primary transition-opacity ${
              paused ? 'opacity-65' : 'opacity-100'
            }`}
          >
            <div
              ref={svgWrapRef}
              className="fox-svg-wrap w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center"
              style={{
                transform: facingFlip === -1 ? 'scaleX(-1)' : undefined
              }}
            >
              <svg
                id="genie-fox-svg"
                width="112"
                height="112"
                viewBox="0 0 72 72"
                className="w-24 h-24 sm:w-28 sm:h-28 overflow-visible"
                fill="none"
                aria-hidden="true"
              >
                {/* Bintang Pusing (DIZZY State) */}
                {isDizzy && (
                  <g className="fox-dizzy-stars" fill="#FBBF24">
                    <circle cx="23" cy="8" r="2.6" />
                    <circle cx="36" cy="4" r="3" />
                    <circle cx="49" cy="8" r="2.6" />
                  </g>
                )}

                {/* Huruf Zzz (SLEEPING State) */}
                {isSleeping && (
                  <text
                    className="fox-zzz"
                    x="51"
                    y="15"
                    fill="#38BDF8"
                    fontSize="11"
                    fontWeight="900"
                    fontFamily="system-ui, sans-serif"
                  >
                    Zzz
                  </text>
                )}

                {/* Wispy Genie Magic Tail */}
                <path
                  ref={wispyTailRef}
                  id="genie-wispy-tail"
                  d="M36 56C26 64 16 62 12 68C22 68 32 66 40 58Z"
                  fill="#FF9E2C"
                  opacity="0"
                  style={{ transition: 'opacity 150ms ease' }}
                />

                <g className="fox-body-rig">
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
                  <ellipse
                    cx="36"
                    cy="48"
                    rx="14"
                    ry="12"
                    fill="#FF9E2C"
                    stroke="#18181B"
                    strokeWidth="2.2"
                  />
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
                    <ellipse
                      cx="36"
                      cy="30"
                      rx="16"
                      ry="13"
                      fill="#FF9E2C"
                      stroke="#18181B"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M21 31C24 38 30 42 36 42C42 42 48 38 51 31C46 31 41 34 36 37C31 34 26 31 21 31Z"
                      fill="#FDE6C4"
                    />

                    {/* Cheek Blush (Hover / Poked / Celebrate) */}
                    <ellipse
                      className="fox-blush"
                      cx="24.5"
                      cy="34.5"
                      rx="3.2"
                      ry="1.9"
                      fill="#F43F5E"
                      opacity="0.22"
                      style={{ transition: 'opacity 180ms ease' }}
                    />
                    <ellipse
                      className="fox-blush"
                      cx="47.5"
                      cy="34.5"
                      rx="3.2"
                      ry="1.9"
                      fill="#F43F5E"
                      opacity="0.22"
                      style={{ transition: 'opacity 180ms ease' }}
                    />

                    {/* Multi-State Eyes (State Machine Rig) */}
                    {isSleeping ? (
                      <g stroke="#18181B" strokeWidth="2.1" strokeLinecap="round" fill="none">
                        <path d="M25.5 29.5 Q29 33 32.5 29.5" />
                        <path d="M39.5 29.5 Q43 33 46.5 29.5" />
                      </g>
                    ) : isDizzy ? (
                      <g stroke="#18181B" strokeWidth="2.1" strokeLinecap="round">
                        <path d="M26.5 26.5 L31.5 31.5 M31.5 26.5 L26.5 31.5" />
                        <path d="M40.5 26.5 L45.5 31.5 M45.5 26.5 L40.5 31.5" />
                      </g>
                    ) : isHappy ? (
                      <g stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" fill="none">
                        <path d="M25.5 30.5 Q29 25.5 32.5 30.5" />
                        <path d="M39.5 30.5 Q43 25.5 46.5 30.5" />
                      </g>
                    ) : (
                      <g className="genie-eye-group">
                        <circle
                          cx="29"
                          cy="29"
                          r="3.8"
                          fill="#FFFFFF"
                          stroke="#18181B"
                          strokeWidth="1.6"
                        />
                        <circle
                          cx="43"
                          cy="29"
                          r="3.8"
                          fill="#FFFFFF"
                          stroke="#18181B"
                          strokeWidth="1.6"
                        />
                        <circle ref={pupilLRef} cx="29" cy="29" r="1.8" fill="#18181B" />
                        <circle ref={pupilRRef} cx="43" cy="29" r="1.8" fill="#18181B" />
                      </g>
                    )}

                    {/* Nose & Multi-State Mouth */}
                    <ellipse cx="36" cy="35" rx="2.4" ry="1.8" fill="#18181B" />
                    {isDizzy ? (
                      <path
                        d="M31.5 39.2 Q33.8 36.8 36 39.2 T40.5 39.2"
                        stroke="#18181B"
                        strokeWidth="1.8"
                        fill="none"
                        strokeLinecap="round"
                      />
                    ) : isHappy ? (
                      <circle cx="36" cy="39.2" r="2.7" fill="#18181B" />
                    ) : (
                      <path
                        d={
                          mood === 'thinking'
                            ? 'M33 39H39'
                            : 'M32 38.5C34 40.6 38 40.6 40 38.5'
                        }
                        stroke="#18181B"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    )}
                  </g>

                  {/* Front Paws */}
                  <g id="genie-paws">
                    <ellipse
                      cx="27"
                      cy="57"
                      rx="4"
                      ry="2.6"
                      fill="#FDE6C4"
                      stroke="#18181B"
                      strokeWidth="2"
                    />
                    <ellipse
                      cx="45"
                      cy="57"
                      rx="4"
                      ry="2.6"
                      fill="#FDE6C4"
                      stroke="#18181B"
                      strokeWidth="2"
                    />
                  </g>
                </g>
              </svg>
            </div>
            <span
              className={`absolute top-1.5 right-1.5 w-3.5 h-3.5 rounded-full border-2 border-surface ${badgeClass}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </div>
  );
};
