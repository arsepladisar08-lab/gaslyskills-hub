import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion';
import {
  Bot,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  FileJson,
  FileText,
  Layers,
  Palette,
  Rocket,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { MaskedSlideUpText, RiseSquiggleText } from './MotionEffects';

interface TimelinePhase {
  step: string;
  skill: string;
  title: string;
  durationLabel: string;
  inlineNote: string;
  spotlightDesc: string;
  startPct: number;
  widthPct: number;
  barClass: string;
  stepTextClass: string;
  dotClass: string;
  deliverables: string[];
  visualMetric: string;
}

const TIMELINE_PHASES: TimelinePhase[] = [
  {
    step: '01',
    skill: '@gasly-start',
    title: 'Pemetaan Ide',
    durationLabel: 'Tahap 1',
    inlineNote: 'AI LLM + input ide & profil P1–P4',
    spotlightDesc:
      'Audit ide mentah bersama AI LLM untuk mengunci jalur arsitektur, profil keamanan P1–P4, dan urutan skill sebelum satu baris kode pun ditulis.',
    startPct: 0,
    widthPct: 38,
    barClass: 'bg-accent-tangerine text-on-accent-tangerine',
    stepTextClass: 'text-accent-stroke',
    dotClass: 'bg-accent-tangerine',
    deliverables: ['Prompt audit ide AI LLM', 'Rute skill otomatis', 'Profil akses P1–P4'],
    visualMetric: '4 Profil Akses'
  },
  {
    step: '02',
    skill: '@gasly-prd',
    title: 'Kunci Kontrak',
    durationLabel: 'Tahap 2',
    inlineNote: 'Dokumen PRD, skema & kontrak JSON',
    spotlightDesc:
      'Menyusun PRD final, dokumen skema Sheets, dan GASLY_CONTRACT.json sebagai sumber kebenaran tunggal antara database, API, dan state UI.',
    startPct: 14,
    widthPct: 42,
    barClass: 'bg-accent-cream text-on-accent-cream border border-accent-tangerine/35',
    stepTextClass: 'text-accent-stroke',
    dotClass: 'bg-accent-cream',
    deliverables: ['PRD-Final.md', 'GASLY_CONTRACT.json', 'Skema kolom & relasi'],
    visualMetric: '100% Terkunci'
  },
  {
    step: '03',
    skill: '@gasly-prd-to-uiux',
    title: 'Desain UI/UX',
    durationLabel: 'Tahap 3',
    inlineNote: 'Dokumen desain + Google Stitch',
    spotlightDesc:
      'Menerjemahkan kontrak ke DESIGN.md, UIUX_HANDOFF.md, dan prompt wireframe Google Stitch agar antarmuka terasa editorial dan kontras WCAG AA.',
    startPct: 28,
    widthPct: 42,
    barClass: 'bg-accent-sage text-on-accent-sage',
    stepTextClass: 'text-status-success-text',
    dotClass: 'bg-accent-sage',
    deliverables: ['DESIGN.md & token', 'Kanvas Google Stitch', 'UIUX_HANDOFF.md'],
    visualMetric: 'WCAG AA Ready'
  },
  {
    step: '04',
    skill: '@gasly-data + @gasly-ui',
    title: 'Bangun Full-Stack',
    durationLabel: 'Tahap 4',
    inlineNote: 'Apps Script, Supabase, kode & preview',
    spotlightDesc:
      'Backend Apps Script /exec & Supabase dibangun paralel dengan layar coding React + Tailwind serta preview mockup live 100% sinkron.',
    startPct: 42,
    widthPct: 44,
    barClass: 'bg-accent-sky text-on-accent-sky',
    stepTextClass: 'text-accent-sky-stroke',
    dotClass: 'bg-accent-sky',
    deliverables: ['Backend .gs + Supabase', 'Layar Coding React/TS', 'Preview Mockup Live'],
    visualMetric: 'Wire Parity 100%'
  },
  {
    step: '05',
    skill: '@gasly-deploy-guide',
    title: 'Deploy & Scale Up',
    durationLabel: 'Tahap 5',
    inlineNote: 'Panduan deploy, Vercel & Cloudflare',
    spotlightDesc:
      'Panduan instalasi mandiri satu file HTML, deployment live ke Vercel & Cloudflare Edge, siap dipakai operasional dan scale up tanpa batas.',
    startPct: 58,
    widthPct: 42,
    barClass: 'bg-accent-lavender text-on-accent-lavender',
    stepTextClass: 'text-accent-lavender-stroke',
    dotClass: 'bg-accent-lavender',
    deliverables: ['Panduan Deploy HTML', 'Live Vercel & Cloudflare', 'Siap Scale Up'],
    visualMetric: '200 OK · Scale Up'
  }
];

const TOOL_BADGES = [
  { label: 'AI Skills', icon: Sparkles },
  { label: 'Kontrak', icon: FileJson },
  { label: 'UI/UX', icon: Palette },
  { label: 'Full-Stack', icon: Code2 },
  { label: 'Deploy', icon: Rocket }
];

/** Visual Grafis Khusus Setiap Tahap Timeline Alur Kerja */
const PhaseVisualPreview: React.FC<{ step: string; barClass: string }> = ({ step, barClass }) => {
  // Tahap 1: Visual AI LLM + Input Ide
  if (step === '01') {
    return (
      <div className="rounded-xl bg-bg-soft/90 border border-border-subtle/80 p-3 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-accent-tangerine/20 text-accent-stroke font-mono text-[9.5px] font-bold">
            <Bot className="w-3 h-3" aria-hidden="true" />
            <span>AI LLM Router</span>
          </div>
          <div className="flex items-center gap-1">
            {['P1', 'P2', 'P3', 'P4'].map((p, i) => (
              <span
                key={p}
                className={`px-1.5 py-0.5 rounded font-mono text-[9px] font-bold ${
                  i === 0 ? barClass : 'bg-surface text-text-helper border border-border-subtle'
                }`}
              >
                {p}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-surface border border-border-subtle px-2.5 py-2 flex items-center justify-between gap-2">
          <span className="text-[10.5px] font-medium text-text-primary truncate">
            "Buat WebApp kasir &amp; stok UMKM..."
          </span>
          <span className="shrink-0 px-2 py-0.5 rounded-md bg-badge-dark text-on-badge-dark font-mono text-[9px] font-bold">
            Kirim ↵
          </span>
        </div>
      </div>
    );
  }

  // Tahap 2: Visual Dokumen PRD & Dokumen Lain
  if (step === '02') {
    return (
      <div className="relative rounded-xl bg-bg-soft/90 border border-border-subtle/80 p-3 pt-4">
        {/* Stacked Back Docs */}
        <div className="flex items-center gap-1.5 mb-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-surface border border-border-subtle font-mono text-[9.5px] font-bold text-text-primary shadow-sm">
            <FileText className="w-3 h-3 text-accent-stroke" aria-hidden="true" />
            PRD-Final.md
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-surface border border-border-subtle font-mono text-[9.5px] font-bold text-text-secondary">
            <FileText className="w-3 h-3 text-status-success-text" aria-hidden="true" />
            Schema.md
          </span>
        </div>
        {/* Front Contract JSON Card */}
        <div className="rounded-lg bg-[#0F172A] border border-slate-700/80 p-2.5 font-mono text-[9.5px] text-slate-300 space-y-1 shadow-md">
          <div className="flex items-center justify-between text-[9px] text-sky-400 pb-1 border-b border-slate-800">
            <span className="inline-flex items-center gap-1">
              <FileJson className="w-3 h-3" aria-hidden="true" />
              GASLY_CONTRACT.json
            </span>
            <span className="text-emerald-400 font-bold">LOCKED</span>
          </div>
          <p className="truncate">
            <span className="text-amber-300">"sheets"</span>: [<span className="text-emerald-300">"Apps"</span>,{' '}
            <span className="text-emerald-300">"Users"</span>] · <span className="text-sky-300">"/exec"</span>
          </p>
        </div>
      </div>
    );
  }

  // Tahap 3: Visual Beberapa Dokumen + Google Stitch
  if (step === '03') {
    return (
      <div className="rounded-xl bg-bg-soft/90 border border-border-subtle/80 p-3 grid grid-cols-12 gap-2.5 items-center">
        {/* Dokumen Handoff Kiri */}
        <div className="col-span-5 space-y-1.5">
          <div className="px-2 py-1 rounded-lg bg-surface border border-border-subtle font-mono text-[9px] font-bold text-text-primary flex items-center gap-1">
            <FileText className="w-3 h-3 text-accent-lavender-stroke shrink-0" aria-hidden="true" />
            <span className="truncate">DESIGN.md</span>
          </div>
          <div className="px-2 py-1 rounded-lg bg-surface border border-border-subtle font-mono text-[9px] font-bold text-text-primary flex items-center gap-1">
            <Layers className="w-3 h-3 text-status-success-text shrink-0" aria-hidden="true" />
            <span className="truncate">HANDOFF.md</span>
          </div>
          <div className="flex items-center gap-1 pt-0.5">
            {['#FF9E2C', '#C7E8B5', '#D6ECFF', '#E9DDFC'].map((hex) => (
              <span
                key={hex}
                className="w-3.5 h-3.5 rounded-full border border-black/10"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </div>
        {/* Kanvas Mini Google Stitch Kanan */}
        <div className="col-span-7 rounded-lg bg-surface border border-border-subtle p-2 space-y-1.5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-accent-sky/40 text-on-accent-sky font-mono text-[8.5px] font-extrabold">
              <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
              Google Stitch
            </span>
            <span className="font-mono text-[8px] text-text-helper">UI Canvas</span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            <div className="col-span-2 h-7 rounded bg-accent-sage/45 border border-border-subtle/70" />
            <div className="col-span-1 h-7 rounded bg-accent-cream/80 border border-border-subtle/70" />
          </div>
          <div className="h-2.5 w-4/5 rounded-full bg-bg-soft" />
        </div>
      </div>
    );
  }

  // Tahap 4: Visual Apps Script, Supabase, Layar Coding & Layar Preview Mockup
  if (step === '04') {
    return (
      <div className="rounded-xl bg-bg-soft/90 border border-border-subtle/80 p-2.5 space-y-2">
        {/* Baris Atas: Apps Script + Supabase */}
        <div className="flex items-center justify-between gap-1.5 font-mono text-[9px] font-bold">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-surface border border-border-subtle text-text-primary">
            <Code2 className="w-3 h-3 text-accent-sky-stroke" aria-hidden="true" />
            Apps Script /exec
          </span>
          <span className="text-text-helper">+</span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-accent-mint/50 text-on-accent-mint">
            <Database className="w-3 h-3" aria-hidden="true" />
            Supabase
          </span>
        </div>
        {/* Baris Bawah: Layar Coding | Layar Preview Mockup */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-[#0F172A] border border-slate-700/80 p-2 space-y-1 font-mono text-[8px]">
            <div className="flex gap-1 mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EA4335]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#FBBC05]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#34A853]" />
            </div>
            <div className="h-1.5 w-4/5 rounded bg-sky-400/75" />
            <div className="h-1.5 w-3/5 rounded bg-amber-300/75" />
            <div className="h-1.5 w-full rounded bg-emerald-400/60" />
          </div>
          <div className="rounded-lg bg-surface border border-border-subtle p-2 space-y-1.5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="h-1.5 w-10 rounded-full bg-text-primary/70" />
              <span className="px-1 rounded bg-accent-tangerine/30 text-[7.5px] font-mono font-bold text-accent-stroke">
                LIVE
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="h-5 rounded bg-accent-sky/35" />
              <div className="h-5 rounded bg-accent-cream/80" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Tahap 5: Visual Panduan Deploy, Layar Mockup Vercel & Cloudflare + Icon Scale Up
  return (
    <div className="rounded-xl bg-badge-dark text-on-badge-dark p-3 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10 font-mono text-[9px] font-bold">
          <FileText className="w-3 h-3 text-amber-300" aria-hidden="true" />
          Deploy-Guide.html
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-bold">
          <TrendingUp className="w-3 h-3" aria-hidden="true" />
          Scale Up
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 font-mono text-[9.5px]">
        <div className="rounded-lg bg-white/10 border border-white/10 p-2 flex items-center justify-between">
          <span className="font-bold">▲ Vercel</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
        <div className="rounded-lg bg-white/10 border border-white/10 p-2 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 font-bold">
            <Cloud className="w-3 h-3 text-amber-300" aria-hidden="true" />
            Cloudflare
          </span>
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export const WorkflowTimelineSection: React.FC = () => {
  const runwayRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 185,
    damping: 30,
    restDelta: 0.001
  });

  const progressScaleX = useTransform(smoothProgress, [0, 1], [0.08, 1]);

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
      data-mascot-anchor="workflow"
      data-mascot-side="left"
      data-guide-mood="thinking"
      aria-labelledby="timeline-heading"
      style={{ position: 'relative' }}
      className="relative w-full h-[240vh] lg:h-[275vh] section-tint-warm"
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-7 flex flex-col gap-3 sm:gap-4 overflow-hidden">
        {/* Top Compact Editorial Header + Progress Track */}
        <div className="shrink-0 space-y-2.5 sm:space-y-3">
          <div className="flex items-end justify-between gap-3">
            <div className="space-y-0.5">
              <RiseSquiggleText className="font-eyebrow italic text-xs sm:text-sm lg:text-[15px] font-medium text-accent-stroke">
                Bagaimana Gaslyskills bekerja · Gulir untuk menelusuri tahap
              </RiseSquiggleText>
              <h2
                id="timeline-heading"
                className="font-display font-extrabold text-xl sm:text-2xl lg:text-[32px] lg:leading-[38px] tracking-[-0.02em] text-text-primary"
              >
                <MaskedSlideUpText>Timeline Alur Kerja</MaskedSlideUpText>
              </h2>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="hidden md:flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-surface/85 border border-border-subtle">
                {TOOL_BADGES.map(({ label, icon: Icon }) => (
                  <span
                    key={label}
                    title={label}
                    className="inline-flex items-center justify-center text-text-secondary hover:text-accent-stroke transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                ))}
              </div>
              <span className="font-mono text-sm sm:text-base lg:text-lg font-extrabold text-accent-stroke tabular-nums">
                {activePhase.step} / 0{TIMELINE_PHASES.length}
              </span>
            </div>
          </div>

          <div className="relative h-1.5 w-full rounded-full bg-bg-base/80 border border-border-subtle/60 overflow-hidden">
            <motion.div
              style={{ scaleX: progressScaleX, transformOrigin: 'left center' }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-tangerine via-accent-sage to-accent-lavender"
            />
          </div>
        </div>

        {/* Main Full-Fill Dense Cockpit Grid */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-5 items-stretch">
          {/* Left / Top: 5 Baris Gantt Kapsul Padat */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-2 sm:gap-2.5 min-h-0">
            {TIMELINE_PHASES.map((phase, idx) => {
              const isRevealed = idx <= activeIndex;
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={phase.step}
                  type="button"
                  onClick={() => scrollToPhase(idx)}
                  className={`flex-1 min-h-[46px] rounded-2xl px-3 sm:px-4 py-2 border text-left transition-all duration-300 flex flex-col justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine ${
                    isCurrent
                      ? 'bg-surface border-accent-tangerine/80 shadow-md'
                      : isRevealed
                        ? 'bg-surface/75 border-border-subtle/90 hover:border-accent-tangerine/50'
                        : 'bg-surface/35 border-border-subtle/50 opacity-55 hover:opacity-80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`font-mono text-xs sm:text-sm font-extrabold tabular-nums ${phase.stepTextClass}`}
                      >
                        {phase.step}
                      </span>
                      <span className="font-display font-bold text-xs sm:text-sm text-text-primary truncate">
                        {phase.title}
                      </span>
                      <span className="hidden sm:inline font-mono text-[10.5px] font-semibold text-text-helper truncate">
                        {phase.skill}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        isCurrent
                          ? phase.barClass
                          : isRevealed
                            ? 'bg-bg-soft text-text-secondary'
                            : 'bg-bg-soft/60 text-text-helper'
                      }`}
                    >
                      {isCurrent ? 'Aktif' : isRevealed ? 'Siap' : `Tahap ${idx + 1}`}
                    </span>
                  </div>

                  <div className="relative h-5 sm:h-6 w-full rounded-full bg-bg-soft/80 border border-border-subtle/60 px-0.5 flex items-center overflow-hidden">
                    <motion.div
                      animate={{
                        scaleX: isRevealed ? 1 : 0.08,
                        opacity: isRevealed ? 1 : 0.14
                      }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        marginLeft: `${phase.startPct * 0.72}%`,
                        width: `${Math.min(100 - phase.startPct * 0.72, phase.widthPct + 16)}%`,
                        transformOrigin: 'left center'
                      }}
                      className={`h-4 sm:h-5 rounded-full pl-2.5 pr-1 flex items-center justify-between gap-1.5 shadow-sm ${phase.barClass}`}
                    >
                      <span className="text-[10px] sm:text-[11px] font-bold truncate">
                        {phase.inlineNote}
                      </span>
                      <span
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-surface shadow-sm shrink-0"
                        aria-hidden="true"
                      />
                    </motion.div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right / Bottom: Kartu Visual Spotlight Penuh */}
          <div className="lg:col-span-5 flex flex-col min-h-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1 rounded-2xl sm:rounded-3xl bg-surface border border-border-subtle p-4 sm:p-5 lg:p-6 shadow-md flex flex-col justify-between gap-3 sm:gap-4"
              >
                <div className="space-y-2.5 sm:space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${activePhase.barClass}`}
                    >
                      {activePhase.durationLabel} · {activePhase.title}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-accent-stroke">
                      {activePhase.skill}
                    </span>
                  </div>

                  {/* Visual Grafis Khusus Setiap Tahap */}
                  <PhaseVisualPreview step={activePhase.step} barClass={activePhase.barClass} />

                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {activePhase.spotlightDesc}
                  </p>
                </div>

                {/* Output Deliverables Grid */}
                <div className="space-y-2 pt-2 border-t border-border-subtle/70">
                  <div className="flex items-center justify-between text-[10.5px] font-mono font-bold text-text-helper uppercase tracking-wider">
                    <span>Output Utama</span>
                    <span className="text-text-primary">{activePhase.visualMetric}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-1.5">
                    {activePhase.deliverables.map((item) => (
                      <div
                        key={item}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-bg-soft/80 border border-border-subtle/60 text-[11px] sm:text-xs font-semibold text-text-primary"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-status-success-text shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
