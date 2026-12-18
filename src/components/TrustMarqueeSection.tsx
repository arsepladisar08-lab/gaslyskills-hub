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
  tone: 'tangerine' | 'sage' | 'sky' | 'lavender' | 'rose' | 'mint';
}

const TOP_ROW_ITEMS: MarqueeBadgeItem[] = [
  { name: 'Google Sheets', tag: 'Database Ringan', icon: FileSpreadsheet, tone: 'mint' },
  { name: 'Apps Script', tag: 'API Headless', icon: Code2, tone: 'tangerine' },
  { name: 'Cloudflare Workers', tag: 'Edge Hosting', icon: Cloud, tone: 'sky' },
  { name: 'Supabase', tag: 'Hybrid Postgres', icon: Database, tone: 'sage' },
  { name: 'Gemini AI', tag: 'AI Copilot', icon: Sparkles, tone: 'tangerine' },
  { name: 'Vercel Edge', tag: 'Instant Deploy', icon: Rocket, tone: 'lavender' },
  { name: 'React + Vite', tag: 'Frontend Cepat', icon: Cpu, tone: 'sky' },
  { name: 'Tailwind CSS', tag: 'Design System', icon: Palette, tone: 'rose' }
];

const BOTTOM_ROW_ITEMS: MarqueeBadgeItem[] = [
  { name: 'Sakuruma', tag: 'Keuangan Keluarga', icon: Wallet, tone: 'tangerine' },
  { name: 'Hikmahku Hub', tag: 'Creative Workspace', icon: Workflow, tone: 'lavender' },
  { name: 'MUTU PAUD 360+', tag: 'Mutu Pendidikan', icon: ShieldCheck, tone: 'sage' },
  { name: 'EduMaster Digital', tag: 'WebBook Live', icon: Layers, tone: 'sky' },
  { name: 'Lynkpage Builder', tag: 'AI Page Builder', icon: LayoutTemplate, tone: 'rose' },
  { name: 'AutoThreads', tag: 'Meta Threads AI', icon: Bot, tone: 'lavender' },
  { name: 'WALIG Pro', tag: 'WhatsApp AI', icon: MessageSquare, tone: 'mint' },
  { name: 'LevelUpMedia', tag: 'Branding UMKM', icon: Globe, tone: 'sky' }
];

function getToneIconClass(tone: MarqueeBadgeItem['tone']): string {
  switch (tone) {
    case 'tangerine':
      return 'text-accent-stroke';
    case 'sage':
      return 'text-status-success-text';
    case 'sky':
      return 'text-accent-sky-stroke';
    case 'lavender':
      return 'text-accent-lavender-stroke';
    case 'rose':
      return 'text-accent-rose-stroke';
    case 'mint':
      return 'text-accent-mint-stroke';
    default:
      return 'text-text-primary';
  }
}

const MarqueeItem: React.FC<{ item: MarqueeBadgeItem }> = ({ item }) => {
  const Icon = item.icon;
  return (
    <div className="inline-flex items-center gap-2.5 px-3 py-1 shrink-0 opacity-85 hover:opacity-100 transition-opacity">
      <Icon
        className={`w-5 h-5 shrink-0 ${getToneIconClass(item.tone)}`}
        aria-hidden={true}
      />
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
};

const MarqueeRow: React.FC<{
  items: MarqueeBadgeItem[];
  direction: 'left' | 'right';
}> = ({ items, direction }) => {
  return (
    <div className="trust-marquee-row group relative flex overflow-hidden py-2">
      <div
        className={`trust-marquee-track flex shrink-0 items-center gap-8 pr-8 ${
          direction === 'left' ? 'trust-marquee-left' : 'trust-marquee-right'
        }`}
      >
        {items.map((item) => (
          <MarqueeItem key={`${direction}-a-${item.name}`} item={item} />
        ))}
      </div>

      {/* Duplikat identik untuk loop mulus tanpa patah */}
      <div
        aria-hidden="true"
        className={`trust-marquee-track flex shrink-0 items-center gap-8 pr-8 ${
          direction === 'left' ? 'trust-marquee-left' : 'trust-marquee-right'
        }`}
      >
        {items.map((item) => (
          <MarqueeItem key={`${direction}-b-${item.name}`} item={item} />
        ))}
      </div>
    </div>
  );
};

export const TrustMarqueeSection: React.FC<{ config?: TrustMarqueeConfig }> = ({ config }) => {
  return (
    <section
      aria-label="Ekosistem teknologi dan karya Gaslyskills"
      className="py-10 lg:py-14 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 lg:px-6 mb-6 text-center">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-text-helper">
          {config?.headline || 'Didukung Stack Modern & Telah Melahirkan 13+ WebApps Aktif'}
        </p>
      </div>

      <div className="trust-marquee-mask relative w-full space-y-3">
        <MarqueeRow items={TOP_ROW_ITEMS} direction="left" />
        <MarqueeRow items={BOTTOM_ROW_ITEMS} direction="right" />
      </div>
    </section>
  );
};
