import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion';
import { Code2, FileJson, Palette, Rocket, Sparkles } from 'lucide-react';

interface TimelinePhase {
  step: string;
  skill: string;
  title: string;
  durationLabel: string;
  inlineNote: string;
  spotlightDesc: string;
  notePosition: 'right' | 'left';
  startPct: number;
  widthPct: number;
  barClass: string;
  stepTextClass: string;
  dotClass: string;
  deliverables: string[];
}

const TIMELINE_PHASES: TimelinePhase[] = [
  {
    step: '01',
    skill: '@gasly-start',
    title: 'Pemetaan Ide',
    durationLabel: 'Tahap 1',
    inlineNote: 'Rute skill & profil akses P1–P4',
    spotlightDesc:
      'Setiap ide mentah diaudit terlebih dahulu agar jalur arsitektur, profil keamanan P1–P4, dan urutan skill terkunci sebelum satu baris kode pun ditulis.',
    notePosition: 'right',
    startPct: 0,
    widthPct: 24,
    barClass: 'bg-accent-tangerine text-on-accent-tangerine',
    stepTextClass: 'text-accent-stroke',
    dotClass: 'bg-accent-tangerine',
    deliverables: ['Audit ide & kebutuhan', 'Penentuan jalur skill', 'Profil akses P1–P4']
  },
  {
    step: '02',
    skill: '@gasly-prd',
    title: 'Kunci Kontrak',
    durationLabel: 'Tahap 2',
    inlineNote: 'Skema sheet, API & kontrak JSON',
    spotlightDesc:
      'Menyusun PRD final sekaligus GASLY_CONTRACT.json sebagai satu-satunya sumber kebenaran antara struktur kolom Sheets, endpoint API, dan state UI.',
    notePosition: 'right',
    startPct: 16,
    widthPct: 27,
    barClass: 'bg-accent-cream text-on-accent-cream border border-accent-tangerine/35',
    stepTextClass: 'text-accent-stroke',
    dotClass: 'bg-accent-cream',
    deliverables: ['PRD-Final.md', 'GASLY_CONTRACT.json', 'Struktur tabel & sheet']
  },
  {
    step: '03',
    skill: '@gasly-prd-to-uiux',
    title: 'Desain UI/UX',
    durationLabel: 'Tahap 3',
    inlineNote: 'Preset visual, wireframe & handoff',
    spotlightDesc:
      'Menerjemahkan kontrak ke sistem warna, tipografi, dan handoff visual siap pakai agar antarmuka terasa editorial, responsif, dan kontras WCAG AA.',
    notePosition: 'right',
    startPct: 35,
    widthPct: 26,
    barClass: 'bg-accent-sage text-on-accent-sage',
    stepTextClass: 'text-status-success-text',
    dotClass: 'bg-accent-sage',
    deliverables: ['DESIGN.md & preset', 'Prompt Stitch / Figma', 'UIUX_HANDOFF.md']
  },
  {
    step: '04',
    skill: '@gasly-data + @gasly-ui',
    title: 'Bangun Full-Stack',
    durationLabel: 'Tahap 4',
    inlineNote: 'Backend /exec & UI React 100% sinkron',
    spotlightDesc:
      'Backend Google Apps Script / Supabase dan frontend React + Tailwind dibangun paralel dengan wire parity 100% sinkron dan proteksi LockService.',
    notePosition: 'left',
    startPct: 54,
    widthPct: 30,
    barClass: 'bg-accent-sky text-on-accent-sky',
    stepTextClass: 'text-accent-sky-stroke',
    dotClass: 'bg-accent-sky',
    deliverables: ['Backend .gs / Supabase', 'Frontend React + Tailwind', 'Verifikasi wire parity']
  },
  {
    step: '05',
    skill: '@gasly-deploy-guide',
    title: 'Deploy & Rilis',
    durationLabel: 'Tahap 5',
    inlineNote: 'Panduan instalasi mandiri & rilis live',
    spotlightDesc:
      'Verifikasi build produksi, panduan pemasangan mandiri satu file HTML, hingga rilis live ke Cloudflare Workers / Vercel dengan zero friction.',
    notePosition: 'left',
    startPct: 76,
    widthPct: 24,
    barClass: 'bg-accent-lavender text-on-accent-lavender',
    stepTextClass: 'text-accent-lavender-stroke',
    dotClass: 'bg-accent-lavender',
    deliverables: ['Panduan pasang HTML', 'Build & cek keamanan', 'Live Cloudflare / Vercel']
  }
];

const TOOL_BADGES = [
  { label: 'AI Skills', icon: Sparkles },
  { label: 'Kontrak', icon: FileJson },
  { label: 'UI/UX', icon: Palette },
  { label: 'Full-Stack', icon: Code2 },
  { label: 'Deploy', icon: Rocket }
];

export const WorkflowTimelineSection: React.FC = () => {
  const runwayRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // Scroll-linked progress untuk Pinned / Sticky Scrollytelling (Desktop + Mobile + Tablet)
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  const progressScaleX = useTransform(smoothProgress, [0, 1], [0.06, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const count = TIMELINE_PHASES.length;
    const nextIdx = Math.min(count - 1, Math.max(0, Math.floor(latest * count)));
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const scrollToPhase = (idx: number) => {
    setActiveIndex(idx);
    const el = runwayRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const topAbs = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetProgress = (idx + 0.35) / TIMELINE_PHASES.length;
    window.scrollTo({
      top: topAbs + scrollable * targetProgress,
      behavior: 'smooth'
    });
  };

  const activePhase = TIMELINE_PHASES[activeIndex] ?? TIMELINE_PHASES[0];

  return (
    <section
      ref={runwayRef}
      id="alur-kerja-section"
      aria-labelledby="timeline-heading"
      className="relative w-full h-[270vh] lg:h-[310vh] section-tint-warm"
    >
      {/* Desktop Pinned / Sticky Scrollytelling Stage */}
      <div className="hidden lg:flex lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] w-full flex-col justify-between px-8 lg:px-12 xl:px-16 py-8 overflow-hidden">
        {/* Top Editorial Header + Progress Bar */}
        <div className="space-y-4">
          <div className="flex items-end justify-between gap-4 pb-5 border-b border-border-subtle/80">
            <div className="space-y-1">
              <span className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
                Bagaimana Gaslyskills bekerja · Gulir untuk menelusuri tahap
              </span>
              <h2
                id="timeline-heading"
                className="font-display font-extrabold text-[34px] leading-[40px] tracking-[-0.02em] text-text-primary"
              >
                Timeline Alur Kerja
              </h2>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-text-helper">Tools</span>
                <div className="flex items-center gap-3 text-text-primary/80">
                  {TOOL_BADGES.map(({ label, icon: Icon }) => (
                    <span
                      key={label}
                      title={label}
                      className="inline-flex items-center justify-center hover:text-accent-stroke transition-colors"
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                  ))}
                </div>
              </div>
              <span className="font-mono text-lg font-extrabold text-accent-stroke tabular-nums">
                {activePhase.step} / 0{TIMELINE_PHASES.length}
              </span>
            </div>
          </div>

          <div className="relative h-1 w-full rounded-full bg-bg-soft/80 overflow-hidden">
            <motion.div
              style={{ scaleX: progressScaleX, transformOrigin: 'left center' }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-tangerine via-accent-sage to-accent-lavender"
            />
          </div>
        </div>

        {/* Middle: Staggered Capsule Gantt */}
        <div className="relative py-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-[52px] right-0 grid grid-cols-5"
          >
            {TIMELINE_PHASES.map((phase) => (
              <div
                key={`grid-${phase.step}`}
                className="border-r border-dashed border-border-subtle/75 first:border-l"
              />
            ))}
          </div>

          <div className="relative z-10 space-y-3">
            {TIMELINE_PHASES.map((phase, idx) => {
              const isRevealed = idx <= activeIndex;
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={phase.step}
                  type="button"
                  onClick={() => scrollToPhase(idx)}
                  className="w-full grid grid-cols-[44px_1fr] items-center gap-2 group text-left focus:outline-none"
                >
                  <span
                    className={`font-mono text-lg font-extrabold tabular-nums transition-all duration-300 ${
                      phase.stepTextClass
                    } ${
                      isCurrent
                        ? 'opacity-100 scale-105'
                        : isRevealed
                          ? 'opacity-80'
                          : 'opacity-25 group-hover:opacity-60'
                    }`}
                  >
                    {phase.step}
                  </span>

                  <div
                    className={`relative h-11 rounded-full bg-bg-base/70 border px-1.5 flex items-center transition-all duration-300 ${
                      isCurrent
                        ? 'border-accent-tangerine/70 shadow-sm'
                        : isRevealed
                          ? 'border-border-subtle/80'
                          : 'border-border-subtle/40 opacity-45'
                    }`}
                  >
                    {phase.notePosition === 'left' && (
                      <motion.span
                        animate={{
                          opacity: isRevealed ? 1 : 0,
                          x: isRevealed ? 0 : -12
                        }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-5 text-xs font-medium text-text-secondary truncate pointer-events-none"
                        style={{ maxWidth: `calc(${phase.startPct}% - 28px)` }}
                      >
                        {phase.inlineNote}
                      </motion.span>
                    )}

                    <motion.div
                      animate={{
                        scaleX: isRevealed ? 1 : 0.12,
                        opacity: isRevealed ? 1 : 0.08
                      }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        marginLeft: `${phase.startPct}%`,
                        width: `${phase.widthPct}%`,
                        transformOrigin: 'left center'
                      }}
                      className={`h-8 rounded-full pl-4 pr-1.5 flex items-center justify-between gap-2 shadow-sm ${
                        phase.barClass
                      } ${isCurrent ? 'ring-2 ring-accent-tangerine/35' : ''}`}
                    >
                      <span className="text-xs font-bold truncate">{phase.title}</span>
                      <span
                        className="w-5 h-5 rounded-full bg-surface shadow-sm ring-1 ring-black/10 shrink-0"
                        aria-hidden="true"
                      />
                    </motion.div>

                    {phase.notePosition === 'right' && (
                      <motion.span
                        animate={{
                          opacity: isRevealed ? 1 : 0,
                          x: isRevealed ? 0 : 12
                        }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="ml-3.5 text-xs font-medium text-text-secondary truncate pointer-events-none"
                      >
                        {phase.inlineNote}
                      </motion.span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom: Editorial Spotlight Detail */}
        <div className="pt-4 border-t border-border-subtle/80">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePhase.step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-12 gap-6 items-start"
            >
              <div className="col-span-7 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${activePhase.barClass}`}
                  >
                    {activePhase.durationLabel} · {activePhase.title}
                  </span>
                  <span className="font-mono text-xs font-semibold text-accent-stroke">
                    {activePhase.skill}
                  </span>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed max-w-2xl">
                  {activePhase.spotlightDesc}
                </p>
              </div>

              <div className="col-span-5 flex flex-wrap gap-2 justify-end pt-1">
                {activePhase.deliverables.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-bg-base/80 text-xs font-semibold text-text-primary"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${activePhase.dotClass}`}
                      aria-hidden="true"
                    />
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile & Tablet: Pinned / Sticky Scrollytelling Stage (Sama Interaktifnya!) */}
      <div className="lg:hidden sticky top-16 h-[calc(100vh-4rem)] w-full flex flex-col justify-between px-4 sm:px-8 py-5 overflow-hidden">
        {/* Header + Progress */}
        <div className="space-y-3">
          <div className="flex items-end justify-between gap-3 pb-3 border-b border-border-subtle/80">
            <div className="space-y-0.5">
              <span className="font-eyebrow italic text-xs sm:text-sm font-medium text-accent-stroke">
                Gulir untuk menelusuri alur
              </span>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl tracking-[-0.02em] text-text-primary">
                Timeline Alur Kerja
              </h2>
            </div>
            <span className="font-mono text-sm sm:text-base font-extrabold text-accent-stroke tabular-nums shrink-0">
              {activePhase.step} / 0{TIMELINE_PHASES.length}
            </span>
          </div>

          <div className="relative h-1 w-full rounded-full bg-bg-soft/80 overflow-hidden">
            <motion.div
              style={{ scaleX: progressScaleX, transformOrigin: 'left center' }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-tangerine via-accent-sage to-accent-lavender"
            />
          </div>
        </div>

        {/* 5 Baris Kapsul Kompak (Muncul Bergiliran Saat Scroll Bawah, Melipat Saat Scroll Atas) */}
        <div className="space-y-2 py-2">
          {TIMELINE_PHASES.map((phase, idx) => {
            const isRevealed = idx <= activeIndex;
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={`mob-pin-${phase.step}`}
                type="button"
                onClick={() => scrollToPhase(idx)}
                className="w-full grid grid-cols-[28px_1fr] items-center gap-2 text-left focus:outline-none"
              >
                <span
                  className={`font-mono text-xs font-extrabold tabular-nums transition-opacity ${
                    phase.stepTextClass
                  } ${isCurrent ? 'opacity-100' : isRevealed ? 'opacity-75' : 'opacity-30'}`}
                >
                  {phase.step}
                </span>
                <div
                  className={`relative h-9 rounded-full bg-bg-base/70 border px-1 flex items-center transition-all duration-300 ${
                    isCurrent
                      ? 'border-accent-tangerine/70'
                      : isRevealed
                        ? 'border-border-subtle/80'
                        : 'border-border-subtle/40 opacity-45'
                  }`}
                >
                  <motion.div
                    animate={{
                      scaleX: isRevealed ? 1 : 0.14,
                      opacity: isRevealed ? 1 : 0.1
                    }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      marginLeft: `${Math.min(phase.startPct * 0.62, 42)}%`,
                      width: `${Math.max(phase.widthPct + 26, 52)}%`,
                      transformOrigin: 'left center'
                    }}
                    className={`h-7 rounded-full pl-3 pr-1 flex items-center justify-between gap-1.5 shadow-sm ${phase.barClass}`}
                  >
                    <span className="text-[11px] font-bold truncate">{phase.title}</span>
                    <span
                      className="w-4 h-4 rounded-full bg-surface shadow-sm ring-1 ring-black/10 shrink-0"
                      aria-hidden="true"
                    />
                  </motion.div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Spotlight Detail Tahap Aktif di Mobile/Tablet */}
        <div className="pt-3 border-t border-border-subtle/80 min-h-[148px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`mob-spot-${activePhase.step}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2.5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${activePhase.barClass}`}
                >
                  {activePhase.durationLabel} · {activePhase.title}
                </span>
                <span className="font-mono text-[11px] font-semibold text-accent-stroke">
                  {activePhase.skill}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                {activePhase.spotlightDesc}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {activePhase.deliverables.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bg-base/80 text-[11px] font-semibold text-text-primary"
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${activePhase.dotClass}`}
                      aria-hidden="true"
                    />
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
