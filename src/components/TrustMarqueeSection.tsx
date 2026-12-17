import React from 'react';
import { TrustMarqueeConfig } from '../types/hub';
import {
  Bot,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  Globe,
  Layers,
  LayoutTemplate,
  LucideIcon,
  MessageSquare,
  Palette,
  Rocket,
  ShieldCheck,
  Sparkles,
  Wallet,
  Workflow
} from 'lucide-react';

interface MarqueeBadgeItem {
  name: string;
  tag: string;
  icon: LucideIcon;
  tone: 'tangerine' | 'sage' | 'cream' | 'dark';
}

const TOP_ROW_ITEMS: MarqueeBadgeItem[] = [
  { name: 'Google Sheets', tag: 'Database Ringan', icon: FileSpreadsheet, tone: 'sage' },
  { name: 'Apps Script', tag: 'API Headless', icon: Code2, tone: 'tangerine' },
  { name: 'Cloudflare Workers', tag: 'Edge Hosting', icon: Cloud, tone: 'cream' },
  { name: 'Supabase', tag: 'Hybrid Postgres', icon: Database, tone: 'sage' },
  { name: 'Gemini AI', tag: 'AI Copilot', icon: Sparkles, tone: 'tangerine' },
  { name: 'Vercel Edge', tag: 'Instant Deploy', icon: Rocket, tone: 'dark' },
  { name: 'React + Vite', tag: 'Frontend Cepat', icon: Cpu, tone: 'cream' },
  { name: 'Tailwind CSS', tag: 'Design System', icon: Palette, tone: 'dark' }
];

const BOTTOM_ROW_ITEMS: MarqueeBadgeItem[] = [
  { name: 'Sakuruma', tag: 'Keuangan Keluarga', icon: Wallet, tone: 'tangerine' },
  { name: 'Hikmahku Hub', tag: 'Creative Workspace', icon: Workflow, tone: 'dark' },
  { name: 'MUTU PAUD 360+', tag: 'Mutu Pendidikan', icon: ShieldCheck, tone: 'sage' },
  { name: 'EduMaster Digital', tag: 'WebBook Live', icon: Layers, tone: 'cream' },
  { name: 'Lynkpage Builder', tag: 'AI Page Builder', icon: LayoutTemplate, tone: 'tangerine' },
  { name: 'AutoThreads', tag: 'Meta Threads AI', icon: Bot, tone: 'dark' },
  { name: 'WALIG Pro', tag: 'WhatsApp AI', icon: MessageSquare, tone: 'sage' },
  { name: 'LevelUpMedia', tag: 'Branding UMKM', icon: Globe, tone: 'cream' }
];

function getToneClasses(tone: MarqueeBadgeItem['tone']): string {
  switch (tone) {
    case 'tangerine':
      return 'bg-accent-tangerine/18 text-accent-stroke border-accent-tangerine/30';
    case 'sage':
      return 'bg-accent-sage/45 text-on-accent-sage border-accent-sage/60';
    case 'cream':
      return 'bg-accent-cream/60 text-on-accent-cream border-accent-cream/80';
    default:
      return 'bg-badge-dark text-on-badge-dark border-border-subtle';
  }
}

const MarqueeRow: React.FC<{
  items: MarqueeBadgeItem[];
  direction: 'left' | 'right';
}> = ({ items, direction }) => {
  return (
    <div className="trust-marquee-row group relative flex overflow-hidden py-1.5">
      <div
        className={`trust-marquee-track flex shrink-0 items-center gap-3 pr-3 ${
          direction === 'left' ? 'trust-marquee-left' : 'trust-marquee-right'
        }`}
      >
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={`${direction}-a-${item.name}`}
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-surface/90 border border-border-subtle saas-card shrink-0 hover:border-accent-tangerine/60 transition-colors"
            >
              <span
                className={`w-9 h-9 rounded-xl border inline-flex items-center justify-center shrink-0 ${getToneClasses(
                  item.tone
                )}`}
              >
                <Icon className="w-4 h-4" aria-hidden={true} />
              </span>
              <div className="flex flex-col leading-tight">
                <span className="font-display font-bold text-sm text-text-primary whitespace-nowrap">
                  {item.name}
                </span>
                <span className="text-[11px] font-medium text-text-helper whitespace-nowrap">
                  {item.tag}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Duplikat identik untuk loop mulus tanpa patah */}
      <div
        aria-hidden="true"
        className={`trust-marquee-track flex shrink-0 items-center gap-3 pr-3 ${
          direction === 'left' ? 'trust-marquee-left' : 'trust-marquee-right'
        }`}
      >
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={`${direction}-b-${item.name}`}
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-surface/90 border border-border-subtle saas-card shrink-0 hover:border-accent-tangerine/60 transition-colors"
            >
              <span
                className={`w-9 h-9 rounded-xl border inline-flex items-center justify-center shrink-0 ${getToneClasses(
                  item.tone
                )}`}
              >
                <Icon className="w-4 h-4" aria-hidden={true} />
              </span>
              <div className="flex flex-col leading-tight">
                <span className="font-display font-bold text-sm text-text-primary whitespace-nowrap">
                  {item.name}
                </span>
                <span className="text-[11px] font-medium text-text-helper whitespace-nowrap">
                  {item.tag}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const TrustMarqueeSection: React.FC<{ config?: TrustMarqueeConfig }> = ({ config }) => {
  return (
    <section
      aria-label="Ekosistem teknologi dan karya Gaslyskills"
      className="py-6 lg:py-8 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-6 mb-4 text-center">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-text-helper">
          {config?.headline || 'Didukung Stack Modern & Telah Melahirkan 13+ WebApps Aktif'}
        </p>
      </div>

      <div className="trust-marquee-mask relative max-w-[1440px] mx-auto space-y-2.5">
        <MarqueeRow items={TOP_ROW_ITEMS} direction="left" />
        <MarqueeRow items={BOTTOM_ROW_ITEMS} direction="right" />
      </div>
    </section>
  );
};
