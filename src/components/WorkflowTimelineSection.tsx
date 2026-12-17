import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, FileJson, Palette, Rocket, Sparkles } from 'lucide-react';

interface TimelinePhase {
  step: string;
  skill: string;
  title: string;
  durationLabel: string;
  inlineNote: string;
  notePosition: 'right' | 'left';
  /** Posisi persentase bar Gantt di dalam track (0–100) */
  startPct: number;
  widthPct: number;
  barClass: string;
  stepTextClass: string;
  deliverables: string[];
}

const TIMELINE_PHASES: TimelinePhase[] = [
  {
    step: '01',
    skill: '@gasly-start',
    title: 'Pemetaan Ide',
    durationLabel: 'Tahap 1',
    inlineNote: 'Rute skill & profil akses P1–P4',
    notePosition: 'right',
    startPct: 0,
    widthPct: 24,
    barClass: 'bg-accent-tangerine text-on-accent-tangerine',
    stepTextClass: 'text-accent-stroke',
    deliverables: ['Audit ide & kebutuhan', 'Penentuan jalur skill', 'Profil akses P1–P4']
  },
  {
    step: '02',
    skill: '@gasly-prd',
    title: 'Kunci Kontrak',
    durationLabel: 'Tahap 2',
    inlineNote: 'Skema sheet, API & kontrak JSON',
    notePosition: 'right',
    startPct: 16,
    widthPct: 27,
    barClass: 'bg-accent-cream text-on-accent-cream border border-accent-tangerine/35',
    stepTextClass: 'text-accent-stroke',
    deliverables: ['PRD-Final.md', 'GASLY_CONTRACT.json', 'Struktur tabel & sheet']
  },
  {
    step: '03',
    skill: '@gasly-prd-to-uiux',
    title: 'Desain UI/UX',
    durationLabel: 'Tahap 3',
    inlineNote: 'Preset visual, wireframe & handoff',
    notePosition: 'right',
    startPct: 35,
    widthPct: 26,
    barClass: 'bg-accent-sage text-on-accent-sage',
    stepTextClass: 'text-status-success-text',
    deliverables: ['DESIGN.md & preset', 'Prompt Stitch / Figma', 'UIUX_HANDOFF.md']
  },
  {
    step: '04',
    skill: '@gasly-data + @gasly-ui',
    title: 'Bangun Full-Stack',
    durationLabel: 'Tahap 4',
    inlineNote: 'Backend /exec & UI React 100% sinkron',
    notePosition: 'left',
    startPct: 54,
    widthPct: 30,
    barClass: 'bg-badge-dark text-on-badge-dark',
    stepTextClass: 'text-text-primary',
    deliverables: ['Backend .gs / Supabase', 'Frontend React + Tailwind', 'Verifikasi wire parity']
  },
  {
    step: '05',
    skill: '@gasly-deploy-guide',
    title: 'Deploy & Rilis',
    durationLabel: 'Tahap 5',
    inlineNote: 'Panduan instalasi mandiri & rilis live',
    notePosition: 'left',
    startPct: 76,
    widthPct: 24,
    barClass: 'bg-text-primary text-bg-base',
    stepTextClass: 'text-text-primary',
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
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="alur-kerja-section"
      aria-labelledby="timeline-heading"
      className="max-w-6xl mx-auto px-4 lg:px-6 pt-6 pb-10"
    >
      <div className="rounded-3xl bg-surface/90 border border-border-subtle saas-card p-5 sm:p-8 lg:p-10">
        {/* Top Editorial Header (Adaptasi Referensi 1: Eyebrow + Judul + Tools + Indeks 02/) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border-subtle">
          <div className="space-y-1">
            <span className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
              Bagaimana Gaslyskills bekerja
            </span>
            <h2
              id="timeline-heading"
              className="font-display font-extrabold text-2xl lg:text-[32px] lg:leading-[38px] tracking-[-0.02em] text-text-primary"
            >
              Timeline Alur Kerja
            </h2>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-text-helper hidden md:inline">
                Tools
              </span>
              <div className="flex items-center gap-1.5">
                {TOOL_BADGES.map(({ label, icon: Icon }) => (
                  <span
                    key={label}
                    title={label}
                    className="w-8 h-8 rounded-lg bg-bg-soft border border-border-subtle inline-flex items-center justify-center text-text-primary"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                ))}
              </div>
            </div>
            <span className="font-mono text-lg font-extrabold text-text-helper/70 tabular-nums">
              02/
            </span>
          </div>
        </div>

        {/* Desktop Staggered Capsule Gantt + Vertical Dashed Grid (Gabungan Ref 1 + Ref 2) */}
        <div className="hidden lg:block relative pt-8 pb-4">
          {/* Garis vertikal putus-putus arsitektural (Ref 1) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-4 left-[52px] right-0 grid grid-cols-5"
          >
            {TIMELINE_PHASES.map((phase) => (
              <div
                key={`grid-${phase.step}`}
                className="border-r border-dashed border-border-subtle/80 first:border-l"
              />
            ))}
          </div>

          {/* 5 Baris Recessed Capsule Track (Ref 2) */}
          <div className="relative z-10 space-y-3.5">
            {TIMELINE_PHASES.map((phase, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={phase.step}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  className="grid grid-cols-[44px_1fr] items-center gap-2 group cursor-pointer focus:outline-none"
                >
                  {/* Step Number 01-05 */}
                  <span
                    className={`font-mono text-lg font-extrabold tabular-nums transition-opacity ${
                      phase.stepTextClass
                    } ${isActive ? 'opacity-100' : 'opacity-65 group-hover:opacity-100'}`}
                  >
                    {phase.step}
                  </span>

                  {/* Recessed Pill Rail Track */}
                  <div
                    className={`relative h-12 rounded-full bg-bg-soft/85 border px-1.5 flex items-center transition-all duration-200 ${
                      isActive
                        ? 'border-accent-tangerine/60 shadow-sm'
                        : 'border-border-subtle/80 group-hover:border-border-subtle'
                    }`}
                  >
                    {/* Inline note di kiri bar untuk tahap akhir (04, 05) */}
                    {phase.notePosition === 'left' && (
                      <span
                        className="absolute left-5 text-xs font-medium text-text-secondary truncate pointer-events-none"
                        style={{ maxWidth: `calc(${phase.startPct}% - 28px)` }}
                      >
                        {phase.inlineNote}
                      </span>
                    )}

                    {/* Capsule Bar dengan Milestone White Dot Cap */}
                    <motion.div
                      initial={{ scaleX: 0.92, opacity: 0 }}
                      whileInView={{ scaleX: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.07,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      style={{
                        marginLeft: `${phase.startPct}%`,
                        width: `${phase.widthPct}%`,
                        transformOrigin: 'left center'
                      }}
                      className={`h-9 rounded-full pl-4 pr-1.5 flex items-center justify-between gap-2 shadow-sm transition-transform duration-200 ${
                        phase.barClass
                      } ${isActive ? 'scale-[1.015]' : ''}`}
                    >
                      <span className="text-xs font-bold truncate">{phase.title}</span>
                      <span
                        className="w-6 h-6 rounded-full bg-surface shadow-sm ring-1 ring-black/10 shrink-0"
                        aria-hidden="true"
                      />
                    </motion.div>

                    {/* Inline note di kanan bar untuk tahap awal (01–03) */}
                    {phase.notePosition === 'right' && (
                      <span className="ml-3.5 text-xs font-medium text-text-secondary truncate pointer-events-none">
                        {phase.inlineNote}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Label Tahap + Deliverable Bullet Columns sejajar garis vertikal (Ref 1) */}
          <div className="relative z-10 mt-7 pl-[52px] grid grid-cols-5 gap-3">
            {TIMELINE_PHASES.map((phase, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={`deliv-${phase.step}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-2xl p-3 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-bg-soft/90 border border-accent-tangerine/40'
                      : 'border border-transparent hover:bg-bg-soft/50'
                  }`}
                >
                  <div className="mb-2.5 flex items-center justify-between gap-1">
                    <span className="font-mono text-[11px] font-bold text-text-helper">
                      {phase.durationLabel}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-accent-stroke truncate">
                      {phase.skill}
                    </span>
                  </div>
                  <ul className="space-y-1.5">
                    {phase.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-1.5 text-xs text-text-secondary leading-snug"
                      >
                        <span
                          className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                            isActive ? 'bg-accent-tangerine' : 'bg-text-helper/60'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Compact Tactile Stack */}
        <div className="lg:hidden pt-6 space-y-3">
          {TIMELINE_PHASES.map((phase, idx) => (
            <div
              key={`mob-${phase.step}`}
              className="rounded-2xl bg-bg-soft/75 border border-border-subtle p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`font-mono text-base font-extrabold ${phase.stepTextClass}`}>
                    {phase.step}
                  </span>
                  <span
                    className={`inline-flex items-center gap-2 h-8 rounded-full pl-3.5 pr-1.5 text-xs font-bold shadow-sm ${phase.barClass}`}
                  >
                    <span className="truncate">{phase.title}</span>
                    <span
                      className="w-5 h-5 rounded-full bg-surface shadow-sm ring-1 ring-black/10 shrink-0"
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <span className="font-mono text-[10px] font-semibold text-accent-stroke shrink-0">
                  {phase.skill}
                </span>
              </div>

              {/* Mini progress bar proporsional */}
              <div className="h-1.5 w-full rounded-full bg-surface border border-border-subtle/70 overflow-hidden">
                <div
                  className="h-full rounded-full bg-accent-tangerine"
                  style={{ width: `${Math.min(100, (idx + 1) * 20)}%` }}
                />
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 pt-0.5">
                {phase.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-1.5 text-xs text-text-secondary"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-accent-tangerine shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
