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
  ArrowUp,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  FileJson,
  FileText,
  Globe,
  Layers,
  Lock,
  Monitor,
  MousePointer2,
  Palette,
  Paperclip,
  Plus,
  RefreshCw,
  Rocket,
  Smartphone,
  Sparkles,
  Table2,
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

type AiPlatformId = 'gemini' | 'chatgpt' | 'claude' | 'antigravity';

interface AiPlatformSpec {
  id: AiPlatformId;
  name: string;
  modelLabel: string;
  accentHex: string;
  pillClass: string;
  replyTitle: string;
}

const AI_PLATFORMS: AiPlatformSpec[] = [
  {
    id: 'gemini',
    name: 'Gemini',
    modelLabel: 'Gemini 2.5 Pro',
    accentHex: '#4285F4',
    pillClass: 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30',
    replyTitle: 'Rute @gasly-start siap dijalankan'
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    modelLabel: 'ChatGPT 5',
    accentHex: '#10A37F',
    pillClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    replyTitle: 'Jalur skill & profil P1–P4 dikunci'
  },
  {
    id: 'claude',
    name: 'Claude',
    modelLabel: 'Claude Sonnet',
    accentHex: '#D97757',
    pillClass: 'bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/30',
    replyTitle: 'Audit ide & struktur arsitektur selesai'
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    modelLabel: 'Antigravity Agent',
    accentHex: '#6366F1',
    pillClass: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
    replyTitle: 'Workspace & skill pipeline aktif'
  }
];

const AiPlatformLogo: React.FC<{ id: AiPlatformId; className?: string }> = ({
  id,
  className = 'w-4 h-4'
}) => {
  if (id === 'gemini') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="geminiStarGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="52%" stopColor="#9B72CB" />
            <stop offset="100%" stopColor="#D96570" />
          </linearGradient>
        </defs>
        <path
          d="M12 1.8C12.9 7.4 16.6 11.1 22.2 12C16.6 12.9 12.9 16.6 12 22.2C11.1 16.6 7.4 12.9 1.8 12C7.4 11.1 11.1 7.4 12 1.8Z"
          fill="url(#geminiStarGrad)"
        />
      </svg>
    );
  }
  if (id === 'chatgpt') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#10A37F" />
        <path
          d="M14.7 8.4a2.8 2.8 0 0 0-4.3-.7L8.2 9.9a2.8 2.8 0 0 0 .8 4.4m.3 1.3a2.8 2.8 0 0 0 4.3.7l2.2-2.2a2.8 2.8 0 0 0-.8-4.4M9.1 8.6a2.8 2.8 0 0 0-1.9 3.9l1.2 2.9a2.8 2.8 0 0 0 4.3 1.2m2.2-1.2a2.8 2.8 0 0 0 1.9-3.9l-1.2-2.9a2.8 2.8 0 0 0-4.3-1.2"
          stroke="#FFFFFF"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (id === 'claude') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="6" fill="#D97757" />
        <g stroke="#FFF8F3" strokeWidth="1.8" strokeLinecap="round">
          <line x1="12" y1="5.5" x2="12" y2="18.5" />
          <line x1="5.5" y1="12" x2="18.5" y2="12" />
          <line x1="7.4" y1="7.4" x2="16.6" y2="16.6" />
          <line x1="16.6" y1="7.4" x2="7.4" y2="16.6" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="agLogoGrad" x1="3" y1="20" x2="21" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>
      <path
        d="M5.2 19.2L11.2 4.8C11.5 4.1 12.5 4.1 12.8 4.8L18.8 19.2"
        stroke="url(#agLogoGrad)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.8 14.8C10.5 13 13.5 13 16.2 14.8"
        stroke="url(#agLogoGrad)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="12" cy="9.5" r="1.5" fill="#38BDF8" />
    </svg>
  );
};

/** Mockup Interface Asli Tahap 1: Chat AI (Gemini / ChatGPT / Claude / Antigravity) */
const StageOneAiChatMockup: React.FC = () => {
  const [selectedAi, setSelectedAi] = useState<AiPlatformId>('gemini');
  const currentAi = AI_PLATFORMS.find((p) => p.id === selectedAi) ?? AI_PLATFORMS[0];

  return (
    <div className="relative flex-1 min-h-[210px] sm:min-h-[255px] lg:min-h-[295px] rounded-2xl bg-bg-soft/90 border border-border-subtle/80 p-2.5 sm:p-3.5 overflow-hidden flex flex-col gap-2 select-none">
      {/* Bar Pilih Platform AI Asli (Menunjukkan Fleksibilitas Gaslyskills di AI Mana Saja) */}
      <div className="flex items-center justify-between gap-1.5 overflow-x-auto pb-0.5">
        <div className="flex items-center gap-1" role="tablist" aria-label="Pilih contoh antarmuka AI">
          {AI_PLATFORMS.map((ai) => {
            const active = ai.id === selectedAi;
            return (
              <button
                key={ai.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedAi(ai.id)}
                className={`inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-lg text-[10.5px] font-bold whitespace-nowrap transition-all border ${
                  active
                    ? 'bg-surface text-text-primary border-border-subtle shadow-sm'
                    : 'bg-transparent text-text-helper border-transparent hover:bg-surface/60 hover:text-text-primary'
                }`}
              >
                <AiPlatformLogo id={ai.id} className="w-3.5 h-3.5 shrink-0" />
                <span>{ai.name}</span>
              </button>
            );
          })}
        </div>
        <span className="hidden sm:inline font-mono text-[9px] font-semibold text-text-helper whitespace-nowrap shrink-0">
          + AI Lain
        </span>
      </div>

      {/* Jendela Mockup Interface Chat Asli */}
      <div className="flex-1 min-h-0 rounded-xl bg-surface border border-border-subtle shadow-sm flex flex-col justify-between overflow-hidden">
        {/* Top Bar Aplikasi Chat Asli */}
        <div className="px-3 py-1.5 border-b border-border-subtle/70 flex items-center justify-between gap-2 bg-bg-soft/40">
          <div className="flex items-center gap-1.5 min-w-0">
            <AiPlatformLogo id={currentAi.id} className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[10.5px] font-bold text-text-primary truncate">
              {currentAi.modelLabel}
            </span>
            <ChevronDown className="w-3 h-3 text-text-helper shrink-0" aria-hidden="true" />
          </div>
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-bg-soft font-mono text-[8.5px] font-semibold text-text-secondary shrink-0">
            <Plus className="w-2.5 h-2.5" aria-hidden="true" />
            New Chat
          </span>
        </div>

        {/* Percakapan Chat Asli */}
        <div className="flex-1 px-3 py-2.5 flex flex-col justify-center gap-2 overflow-hidden">
          {/* Bubble Pengguna (Kanan) */}
          <div className="self-end max-w-[88%] rounded-2xl rounded-br-sm bg-bg-soft border border-border-subtle/80 px-2.5 py-1.5 text-[10px] sm:text-[10.5px] text-text-primary leading-snug">
            <span className="font-mono font-bold text-accent-stroke">@gasly-start</span> Buat WebApp
            kasir &amp; stok UMKM harian
          </div>

          {/* Bubble Balasan AI (Kiri dengan Avatar Logo Asli) */}
          <motion.div
            key={currentAi.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-start gap-2 max-w-[96%]"
          >
            <div className="w-6 h-6 rounded-full bg-bg-soft border border-border-subtle flex items-center justify-center shrink-0 mt-0.5">
              <AiPlatformLogo id={currentAi.id} className="w-3.5 h-3.5" />
            </div>
            <div className="flex-1 min-w-0 rounded-xl bg-bg-soft/55 border border-border-subtle/70 p-2 space-y-1.5">
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-[10px] font-bold text-text-primary truncate">
                  {currentAi.replyTitle}
                </span>
                <span
                  className={`px-1.5 py-0.5 rounded font-mono text-[8.5px] font-bold border shrink-0 ${currentAi.pillClass}`}
                >
                  P1–P4
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[8.5px] text-text-secondary">
                <span className="inline-flex items-center gap-0.5 text-status-success-text font-bold">
                  <CheckCircle2 className="w-2.5 h-2.5" aria-hidden="true" />
                  Audit Ide
                </span>
                <span aria-hidden="true">→</span>
                <span>@gasly-prd</span>
                <span aria-hidden="true">→</span>
                <span>@gasly-ui</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Composer Input Bar Chat Asli (Bawah) */}
        <div className="px-2.5 pb-2 pt-1">
          <div className="rounded-full bg-bg-soft/80 border border-border-subtle px-2.5 py-1.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <Paperclip className="w-3 h-3 text-text-helper shrink-0" aria-hidden="true" />
              <span className="text-[9.5px] text-text-helper truncate">
                Ketik ide atau panggil @gasly-start di {currentAi.name}...
              </span>
            </div>
            <span
              className="w-5 h-5 rounded-full bg-badge-dark text-on-badge-dark inline-flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <ArrowUp className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/** Visual Grafis Interface Asli untuk Setiap Tahap 1–5 */
const PhaseVisualPreview: React.FC<{ step: string }> = ({ step }) => {
  // Tahap 1: Mockup Interface Chat AI Asli (Gemini, ChatGPT, Claude, Antigravity)
  if (step === '01') {
    return <StageOneAiChatMockup />;
  }

  // Tahap 2: Interface Asli Google Sheets + Dokumen PRD + Editor GASLY_CONTRACT.json
  if (step === '02') {
    return (
      <div className="relative flex-1 min-h-[210px] sm:min-h-[255px] lg:min-h-[295px] rounded-2xl bg-bg-soft/90 border border-border-subtle/80 p-2.5 sm:p-3.5 overflow-hidden flex flex-col justify-between gap-2.5 select-none">
        {/* Jendela Mini Google Sheets Asli */}
        <div className="rounded-xl bg-surface border border-border-subtle shadow-sm overflow-hidden">
          <div className="px-2.5 py-1.5 border-b border-border-subtle/80 flex items-center justify-between gap-2 bg-[#ECFDF5] dark:bg-emerald-950/40">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="w-4 h-4 rounded bg-[#0F9D58] text-white flex items-center justify-center shrink-0">
                <Table2 className="w-2.5 h-2.5" aria-hidden="true" />
              </span>
              <span className="font-mono text-[9.5px] font-bold text-text-primary truncate">
                DB_Kasir_UMKM.gsheet
              </span>
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-[8.5px] font-bold text-[#0F9D58] dark:text-emerald-300 shrink-0">
              <FileText className="w-2.5 h-2.5" aria-hidden="true" />
              PRD-Final.md
            </span>
          </div>
          {/* Grid Sel Spreadsheet Nyata */}
          <div className="grid grid-cols-12 font-mono text-[8.5px] divide-x divide-y divide-border-subtle/80">
            <div className="col-span-1 bg-bg-soft/80 py-1 text-center text-text-helper"> </div>
            <div className="col-span-4 bg-bg-soft/80 py-1 px-1.5 font-bold text-text-secondary">A · sku_id</div>
            <div className="col-span-4 bg-bg-soft/80 py-1 px-1.5 font-bold text-text-secondary">B · nama</div>
            <div className="col-span-3 bg-bg-soft/80 py-1 px-1.5 font-bold text-text-secondary">C · stok</div>

            <div className="col-span-1 bg-bg-soft/50 py-1 text-center text-text-helper">1</div>
            <div className="col-span-4 py-1 px-1.5 text-text-primary truncate">KSR-001</div>
            <div className="col-span-4 py-1 px-1.5 text-text-primary truncate ring-1 ring-inset ring-[#0F9D58] bg-[#0F9D58]/5">
              Kopi Susu
            </div>
            <div className="col-span-3 py-1 px-1.5 text-right tabular-nums font-bold text-status-success-text">
              48
            </div>

            <div className="col-span-1 bg-bg-soft/50 py-1 text-center text-text-helper">2</div>
            <div className="col-span-4 py-1 px-1.5 text-text-primary truncate">KSR-002</div>
            <div className="col-span-4 py-1 px-1.5 text-text-secondary truncate">Roti Bakar</div>
            <div className="col-span-3 py-1 px-1.5 text-right tabular-nums text-text-primary">24</div>
          </div>
        </div>

        {/* Jendela Editor VS Code Asli untuk GASLY_CONTRACT.json */}
        <div className="flex-1 rounded-xl bg-[#0F172A] border border-slate-700/80 shadow-md overflow-hidden flex flex-col justify-between">
          <div className="px-2.5 py-1.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-mono text-[9.5px] font-bold text-amber-300">
              <FileJson className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>GASLY_CONTRACT.json</span>
            </div>
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-mono text-[8.5px] font-bold">
              <Lock className="w-2.5 h-2.5" aria-hidden="true" />
              LOCKED
            </span>
          </div>
          <div className="p-2.5 font-mono text-[9.5px] leading-relaxed text-slate-300 space-y-0.5">
            <div className="flex gap-2">
              <span className="text-slate-600 select-none">1</span>
              <span>
                <span className="text-sky-300">"profile"</span>:{' '}
                <span className="text-emerald-300">"P3_HYBRID"</span>,
              </span>
            </div>
            <div className="flex gap-2">
              <span className="text-slate-600 select-none">2</span>
              <span>
                <span className="text-sky-300">"sheets"</span>: [
                <span className="text-amber-300">"Produk"</span>,{' '}
                <span className="text-amber-300">"Transaksi"</span>],
              </span>
            </div>
            <div className="flex gap-2">
              <span className="text-slate-600 select-none">3</span>
              <span>
                <span className="text-sky-300">"endpoint"</span>:{' '}
                <span className="text-purple-300">"/exec"</span>,{' '}
                <span className="text-sky-300">"sync"</span>:{' '}
                <span className="text-emerald-300">true</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Tahap 3: Interface Asli Google Stitch / Design Studio Canvas (Toolbar + Artboard + Inspector)
  if (step === '03') {
    return (
      <div className="relative flex-1 min-h-[210px] sm:min-h-[255px] lg:min-h-[295px] rounded-2xl bg-surface border border-border-subtle shadow-sm overflow-hidden flex flex-col select-none">
        {/* Top Toolbar Google Stitch Asli */}
        <div className="px-2.5 py-1.5 bg-bg-soft/80 border-b border-border-subtle flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-md bg-gradient-to-br from-[#4285F4] via-[#34A853] to-[#FBBC05] flex items-center justify-center text-white">
              <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
            </span>
            <span className="font-mono text-[9.5px] font-extrabold text-text-primary">
              Google Stitch
            </span>
            <span className="text-border-subtle">·</span>
            <span className="font-mono text-[8.5px] text-text-helper truncate">DESIGN.md</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[8.5px] font-bold text-text-secondary">
            <span className="px-1.5 py-0.5 rounded bg-surface border border-border-subtle">100%</span>
            <span className="px-1.5 py-0.5 rounded bg-accent-sage text-on-accent-sage">AA Pass</span>
          </div>
        </div>

        {/* Workspace 3-Kolom: Layers | Dotted Artboard | Token Inspector */}
        <div className="flex-1 min-h-0 grid grid-cols-12">
          {/* Mini Layers Sidebar (Desktop & Tablet) */}
          <div className="hidden sm:flex col-span-3 border-r border-border-subtle/80 bg-bg-soft/35 p-2 flex-col gap-1.5 font-mono text-[8.5px]">
            <span className="text-text-helper font-bold uppercase tracking-wider text-[7.5px]">
              Layers
            </span>
            {[
              { label: 'Navbar', active: false },
              { label: 'HeroSplit', active: true },
              { label: 'BentoGrid', active: false },
              { label: 'MobileNav', active: false }
            ].map((layer) => (
              <div
                key={layer.label}
                className={`px-1.5 py-1 rounded-md flex items-center gap-1 ${
                  layer.active
                    ? 'bg-sky-500/15 text-accent-sky-stroke font-bold'
                    : 'text-text-secondary'
                }`}
              >
                <Layers className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{layer.label}</span>
              </div>
            ))}
          </div>

          {/* Infinite Dotted Canvas Artboard + Desktop & Mobile Frame */}
          <div
            className="col-span-12 sm:col-span-9 relative p-2.5 sm:p-3 flex flex-col justify-between gap-2 overflow-hidden bg-bg-soft/60"
            style={{
              backgroundImage: 'radial-gradient(var(--border-subtle) 1.2px, transparent 1.2px)',
              backgroundSize: '12px 12px'
            }}
          >
            <div className="flex-1 flex items-center justify-center gap-2.5">
              {/* Selected Desktop Frame dengan Blue Bounding Box + Handles */}
              <div className="relative flex-1 max-w-[200px] rounded-lg bg-surface border border-[#2563EB] shadow-md p-2 space-y-1.5">
                {/* Selection Handles */}
                <span className="w-1.5 h-1.5 bg-white border border-[#2563EB] absolute -top-1 -left-1" aria-hidden="true" />
                <span className="w-1.5 h-1.5 bg-white border border-[#2563EB] absolute -top-1 -right-1" aria-hidden="true" />
                <span className="w-1.5 h-1.5 bg-white border border-[#2563EB] absolute -bottom-1 -left-1" aria-hidden="true" />
                <span className="w-1.5 h-1.5 bg-white border border-[#2563EB] absolute -bottom-1 -right-1" aria-hidden="true" />
                <span className="absolute -top-3.5 left-0 font-mono text-[7.5px] font-bold text-[#2563EB] inline-flex items-center gap-0.5">
                  <Monitor className="w-2.5 h-2.5" aria-hidden="true" />
                  Desktop 1440
                </span>

                <div className="flex items-center justify-between" aria-hidden="true">
                  <span className="h-1.5 w-8 rounded-full bg-text-primary/70" />
                  <span className="h-2.5 w-8 rounded-full bg-accent-tangerine" />
                </div>
                <div className="rounded bg-accent-sage/35 p-1.5 space-y-1" aria-hidden="true">
                  <div className="h-1.5 w-3/4 rounded-full bg-text-primary/70" />
                  <div className="h-1.5 w-1/2 rounded-full bg-text-primary/30" />
                </div>
                <div className="grid grid-cols-3 gap-1" aria-hidden="true">
                  <div className="h-7 rounded bg-accent-cream/90" />
                  <div className="h-7 rounded bg-accent-sky/70" />
                  <div className="h-7 rounded bg-accent-lavender/70" />
                </div>

                {/* Animated Designer Cursor */}
                <motion.div
                  animate={{ x: [0, 12, 4, 0], y: [0, -6, 3, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-2.5 right-3 text-[#2563EB] drop-shadow-sm"
                  aria-hidden="true"
                >
                  <MousePointer2 className="w-4 h-4 fill-[#2563EB]" />
                </motion.div>
              </div>

              {/* Mobile Artboard Frame */}
              <div className="relative w-[68px] rounded-xl bg-surface border border-border-subtle shadow-md p-1.5 space-y-1 shrink-0">
                <span className="absolute -top-3.5 left-0 font-mono text-[7.5px] font-bold text-text-helper inline-flex items-center gap-0.5">
                  <Smartphone className="w-2.5 h-2.5" aria-hidden="true" />
                  390px
                </span>
                <div className="h-5 rounded bg-accent-tangerine/35" aria-hidden="true" />
                <div className="grid grid-cols-2 gap-1" aria-hidden="true">
                  <div className="h-6 rounded bg-accent-sage/60" />
                  <div className="h-6 rounded bg-accent-sky/60" />
                </div>
                <div className="h-2.5 rounded-full bg-bg-soft" aria-hidden="true" />
              </div>
            </div>

            {/* Bottom Inspector Token Strip */}
            <div className="flex items-center justify-between gap-2 rounded-lg bg-surface/95 border border-border-subtle px-2 py-1.5 shadow-sm">
              <div className="flex items-center -space-x-1" aria-label="Token warna UI">
                {['#FF9E2C', '#FDE6C4', '#C7E8B5', '#D6ECFF', '#E9DDFC'].map((hex) => (
                  <span
                    key={hex}
                    className="w-4 h-4 rounded-full border border-surface shadow-sm"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <span className="font-mono text-[8.5px] font-bold text-text-secondary">
                Plus Jakarta · Handoff Ready
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Tahap 4: Interface Asli Split IDE (Apps Script + Supabase) & Live Browser Preview WebApp
  if (step === '04') {
    return (
      <div className="relative flex-1 min-h-[210px] sm:min-h-[255px] lg:min-h-[295px] rounded-2xl bg-bg-soft/90 border border-border-subtle/80 p-2.5 sm:p-3 overflow-hidden grid grid-cols-12 gap-2.5 select-none">
        {/* Kiri: Jendela IDE Kode Asli (Code.gs & App.tsx) */}
        <div className="col-span-6 rounded-xl bg-[#0F172A] border border-slate-700/80 shadow-md overflow-hidden flex flex-col">
          {/* Tab Bar IDE */}
          <div className="px-2 py-1.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-1">
            <div className="flex items-center gap-1 min-w-0">
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-800 font-mono text-[8.5px] font-bold text-sky-300 truncate">
                <Code2 className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                Code.gs
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded font-mono text-[8px] font-semibold text-emerald-300/80">
                <Database className="w-2.5 h-2.5" aria-hidden="true" />
                DB
              </span>
            </div>
            <div className="flex gap-1 shrink-0" aria-hidden="true">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EA4335]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#FBBC05]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#34A853]" />
            </div>
          </div>

          {/* Isi Kode Nyata */}
          <div className="flex-1 p-2 font-mono text-[8.5px] sm:text-[9px] leading-relaxed text-slate-300 space-y-1 overflow-hidden">
            <div className="flex gap-1.5">
              <span className="text-slate-600">1</span>
              <span className="truncate">
                <span className="text-purple-300">function</span>{' '}
                <span className="text-sky-300">doPost</span>(e) {'{'}
              </span>
            </div>
            <div className="flex gap-1.5">
              <span className="text-slate-600">2</span>
              <span className="truncate pl-1.5">
                <span className="text-amber-300">LockService</span>.getLock();
              </span>
            </div>
            <div className="flex gap-1.5">
              <span className="text-slate-600">3</span>
              <span className="truncate pl-1.5">
                <span className="text-emerald-300">supabase</span>.from(
                <span className="text-amber-200">'apps'</span>)
              </span>
            </div>
            <div className="flex gap-1.5">
              <span className="text-slate-600">4</span>
              <span className="truncate pl-3 text-sky-300">.select('id,stok')</span>
            </div>
            <div className="flex gap-1.5">
              <span className="text-slate-600">5</span>
              <span>{'}'}</span>
            </div>
          </div>

          {/* Status Bar IDE */}
          <div className="px-2 py-1 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between font-mono text-[8px] text-emerald-300">
            <span>TypeScript · GAS</span>
            <span>0 err</span>
          </div>
        </div>

        {/* Kanan: Jendela Browser Asli (Live WebApp Preview) */}
        <div className="col-span-6 rounded-xl bg-surface border border-border-subtle shadow-md overflow-hidden flex flex-col">
          {/* Address Bar Browser Asli */}
          <div className="px-2 py-1.5 bg-bg-soft/80 border-b border-border-subtle flex items-center gap-1.5">
            <Lock className="w-2.5 h-2.5 text-status-success-text shrink-0" aria-hidden="true" />
            <span className="flex-1 min-w-0 px-1.5 py-0.5 rounded bg-surface border border-border-subtle font-mono text-[8px] text-text-secondary truncate">
              kasir-umkm.app
            </span>
            <RefreshCw className="w-2.5 h-2.5 text-text-helper shrink-0" aria-hidden="true" />
          </div>

          {/* Isi WebApp Live Preview */}
          <div className="flex-1 p-2 flex flex-col justify-between gap-1.5">
            <div className="flex items-center justify-between gap-1">
              <div>
                <p className="text-[8px] font-semibold text-text-helper leading-none">Omzet Hari Ini</p>
                <p className="font-display font-extrabold text-xs sm:text-sm text-text-primary tabular-nums mt-0.5">
                  Rp 4,8 jt
                </p>
              </div>
              <span className="px-1.5 py-0.5 rounded bg-accent-sage text-on-accent-sage font-mono text-[8px] font-bold">
                +18%
              </span>
            </div>

            {/* Grafik Batang Mini Live */}
            <div className="flex items-end justify-between gap-1 h-12 pt-1" aria-hidden="true">
              {[44, 66, 52, 86, 72, 100].map((pct, i) => (
                <motion.span
                  key={i}
                  initial={{ scaleY: 0.35 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  style={{ height: `${pct}%`, transformOrigin: 'bottom' }}
                  className={`flex-1 rounded-t ${
                    i === 5
                      ? 'bg-accent-tangerine'
                      : i >= 3
                        ? 'bg-accent-sky-stroke/75'
                        : 'bg-accent-sky'
                  }`}
                />
              ))}
            </div>

            {/* Mini POS Action Row */}
            <div className="flex items-center justify-between gap-1.5 pt-1 border-t border-border-subtle/70">
              <span className="font-mono text-[8px] font-semibold text-text-secondary truncate">
                24 transaksi
              </span>
              <span className="px-2 py-0.5 rounded-md bg-accent-tangerine text-on-accent-tangerine font-mono text-[8px] font-extrabold shrink-0">
                Checkout
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Tahap 5: Interface Asli Dashboard Deploy (Vercel + Cloudflare Pages + Kurva Scale Up)
  return (
    <div className="relative flex-1 min-h-[210px] sm:min-h-[255px] lg:min-h-[295px] rounded-2xl bg-[#111524] text-white border border-slate-700/80 shadow-md overflow-hidden flex flex-col select-none">
      {/* Top Bar Dashboard Deployment Asli */}
      <div className="px-3 py-2 bg-[#181D31] border-b border-white/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-extrabold text-white">
            ▲ Vercel
          </span>
          <span className="text-slate-600">/</span>
          <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-bold text-amber-300 truncate">
            <Cloud className="w-3 h-3 shrink-0" aria-hidden="true" />
            Cloudflare
          </span>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/30 font-mono text-[8.5px] font-bold text-emerald-300 shrink-0">
          <CheckCircle2 className="w-2.5 h-2.5" aria-hidden="true" />
          Production
        </span>
      </div>

      {/* Production Domain Strip */}
      <div className="px-3 py-1.5 bg-white/[0.03] border-b border-white/10 flex items-center justify-between gap-2 font-mono text-[9px]">
        <span className="inline-flex items-center gap-1.5 text-sky-300 truncate">
          <Globe className="w-3 h-3 shrink-0" aria-hidden="true" />
          https://gasly-webapp.pages.dev
        </span>
        <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
      </div>

      {/* Main Split: Build Checklist Kiri + Kurva Scale Up Kanan */}
      <div className="flex-1 p-3 grid grid-cols-12 gap-2.5 items-stretch">
        <div className="col-span-5 flex flex-col justify-between gap-1.5 font-mono text-[8.5px]">
          <div className="space-y-1.5">
            {[
              { label: 'Vite Build', ok: 'OK' },
              { label: 'SSL HTTPS', ok: 'Aktif' },
              { label: 'Edge CDN', ok: 'Global' }
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-1 px-2 py-1 rounded-lg bg-white/[0.06] border border-white/10"
              >
                <span className="text-slate-200 truncate">{row.label}</span>
                <span className="text-emerald-300 font-bold shrink-0">{row.ok}</span>
              </div>
            ))}
          </div>

          <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-violet-500/15 border border-violet-400/30 text-violet-200 font-bold">
            <FileText className="w-3 h-3 text-amber-300 shrink-0" aria-hidden="true" />
            <span className="truncate">Deploy-Guide.html</span>
          </div>
        </div>

        {/* Panel Grafik Scale Up */}
        <div className="col-span-7 rounded-xl bg-white/[0.04] border border-white/10 p-2.5 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between gap-1">
            <span className="inline-flex items-center gap-1 font-mono text-[9px] font-bold text-emerald-300">
              <TrendingUp className="w-3 h-3" aria-hidden="true" />
              Scale Up
            </span>
            <Rocket className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 180 74"
            className="w-full h-[70px] sm:h-[82px] overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="gaslyScaleFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="gaslyScaleStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="55%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#FBBF24" />
              </linearGradient>
            </defs>
            <path
              d="M4 66 C34 62, 58 54, 86 42 C116 28, 142 20, 174 8 L174 70 L4 70 Z"
              fill="url(#gaslyScaleFill)"
            />
            <motion.path
              d="M4 66 C34 62, 58 54, 86 42 C116 28, 142 20, 174 8"
              stroke="url(#gaslyScaleStroke)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray="240"
              initial={{ strokeDashoffset: 200 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            />
            <circle cx="86" cy="42" r="3" fill="#38BDF8" stroke="#111524" strokeWidth="1.8" />
            <circle cx="134" cy="22" r="3" fill="#A78BFA" stroke="#111524" strokeWidth="1.8" />
            <circle cx="174" cy="8" r="4.5" fill="#FBBF24" stroke="#111524" strokeWidth="1.8" />
          </svg>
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
      className="relative w-full h-[230vh] lg:h-[270vh] section-tint-warm"
    >
      <div className="sticky top-16 min-h-[calc(100svh-4rem)] lg:h-[calc(100vh-4rem)] w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6 flex flex-col gap-3 sm:gap-4 lg:gap-5 lg:overflow-hidden">
        {/* Top Compact Editorial Header + Progress Track */}
        <div className="shrink-0 space-y-2.5 sm:space-y-3">
          <div className="flex items-end justify-between gap-3">
            <div className="space-y-0.5">
              <RiseSquiggleText className="font-eyebrow italic text-xs sm:text-sm lg:text-[15px] font-medium text-accent-stroke">
                Bagaimana Gaslyskills bekerja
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

        {/* Main Balanced 50/50 Cockpit Grid */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-7 items-stretch">
          {/* Left / Top: 5 Baris Gantt Proporsional dengan Highlight Baris Aktif */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-1.5 sm:gap-2 min-h-0">
            {TIMELINE_PHASES.map((phase, idx) => {
              const isRevealed = idx <= activeIndex;
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={phase.step}
                  type="button"
                  onClick={() => scrollToPhase(idx)}
                  className={`flex-1 min-h-[48px] px-3 py-2 text-left transition-all duration-300 flex flex-col justify-center gap-1.5 rounded-2xl border focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine ${
                    isCurrent
                      ? 'bg-surface/95 border-border-subtle/90 shadow-sm opacity-100'
                      : isRevealed
                        ? 'bg-transparent border-transparent hover:bg-surface/50 opacity-85 hover:opacity-100'
                        : 'bg-transparent border-transparent hover:bg-surface/35 opacity-45 hover:opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`font-mono text-xs sm:text-sm font-extrabold tabular-nums ${phase.stepTextClass}`}
                      >
                        {phase.step}
                      </span>
                      <span
                        className={`font-display text-xs sm:text-sm truncate ${
                          isCurrent ? 'font-extrabold text-text-primary' : 'font-bold text-text-primary/90'
                        }`}
                      >
                        {phase.title}
                      </span>
                      <span className="hidden sm:inline font-mono text-[10.5px] font-semibold text-text-helper truncate">
                        {phase.skill}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-mono font-bold shrink-0 ${
                        isCurrent
                          ? phase.stepTextClass
                          : isRevealed
                            ? 'text-text-secondary'
                            : 'text-text-helper'
                      }`}
                    >
                      {isCurrent ? 'Aktif' : isRevealed ? 'Siap' : `Tahap ${idx + 1}`}
                    </span>
                  </div>

                  <div className="relative h-6 sm:h-7 w-full rounded-full bg-black/[0.05] dark:bg-white/[0.06] px-0.5 flex items-center overflow-hidden">
                    <motion.div
                      animate={{
                        scaleX: isRevealed ? 1 : 0.08,
                        opacity: isRevealed ? 1 : 0.14
                      }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        marginLeft: `${phase.startPct * 0.68}%`,
                        width: `${Math.min(100 - phase.startPct * 0.68, phase.widthPct + 18)}%`,
                        transformOrigin: 'left center'
                      }}
                      className={`h-5 sm:h-6 rounded-full pl-3 pr-1.5 flex items-center justify-between gap-1.5 shadow-sm ${phase.barClass}`}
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

          {/* Right / Bottom: Kartu Visual Spotlight Dominan Grafis */}
          <div className="lg:col-span-6 flex flex-col min-h-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1 min-h-0 rounded-2xl sm:rounded-3xl bg-surface border border-border-subtle p-3.5 sm:p-5 shadow-md flex flex-col gap-3"
              >
                {/* Header Ringkas 1 Baris (Tanpa Tumpukan Pill) */}
                <div className="flex items-center justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`font-mono text-xs sm:text-sm font-extrabold tabular-nums ${activePhase.stepTextClass}`}
                    >
                      {activePhase.step}
                    </span>
                    <span aria-hidden="true" className="text-border-subtle">
                      ·
                    </span>
                    <h3 className="font-display font-extrabold text-sm sm:text-base text-text-primary truncate">
                      {activePhase.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10.5px] sm:text-[11px] font-semibold text-text-helper shrink-0">
                    {activePhase.skill}
                  </span>
                </div>

                {/* Panggung Visual Grafis Utama (Mengisi Mayoritas Kartu di Desktop & Mobile) */}
                <PhaseVisualPreview step={activePhase.step} />

                {/* Ringkasan 1–2 Baris + Strip Output Ringkas */}
                <div className="shrink-0 space-y-2">
                  <p className="text-[11.5px] sm:text-xs text-text-secondary leading-snug line-clamp-2">
                    {activePhase.spotlightDesc}
                  </p>
                  <div className="pt-2 border-t border-border-subtle/70 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[10.5px] sm:text-[11px] text-text-primary font-semibold">
                    {activePhase.deliverables.map((item) => (
                      <span key={item} className="inline-flex items-center gap-1 min-w-0">
                        <CheckCircle2
                          className="w-3 h-3 text-status-success-text shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{item}</span>
                      </span>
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
