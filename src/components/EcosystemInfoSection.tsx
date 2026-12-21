import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Coffee,
  ExternalLink,
  Globe,
  HelpCircle,
  History,
  Layers,
  Lock,
  Minus,
  Paperclip,
  Send,
  ShieldCheck,
  Sparkles,
  Table2,
  UserCheck,
  Wand2
} from 'lucide-react';
import { ActiveTab, MemberProfile } from '../types/hub';
import { MEMBER_JOIN_URL } from '../lib/defaultSiteConfig';
import { BrandLogo } from './BrandLogo';
import { MaskedSlideUpText, RiseSquiggleText, ScrollRevealBlock } from './MotionEffects';

interface EcosystemInfoSectionProps {
  user: MemberProfile | null;
  hasActiveMembership: boolean;
  appsCount: number;
  guidesCount: number;
  webinarsCount: number;
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenLogin: () => void;
  variant?: 'full' | 'public' | 'login';
}

type ChatAiId = 'gemini' | 'chatgpt' | 'claude';

const CHAT_AIS: Array<{
  id: ChatAiId;
  name: string;
  model: string;
  badgeClass: string;
  accentHex: string;
}> = [
  {
    id: 'gemini',
    name: 'Gemini',
    model: 'Gemini 2.5 Pro',
    badgeClass: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
    accentHex: '#4285F4'
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    model: 'ChatGPT Plus',
    badgeClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    accentHex: '#10A37F'
  },
  {
    id: 'claude',
    name: 'Claude',
    model: 'Claude Sonnet',
    badgeClass: 'bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/30',
    accentHex: '#D97757'
  }
];

const ToolLogoSvg: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-5 h-5'
}) => {
  switch (id) {
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="ecoGeminiGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="55%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            d="M12 2C12.9 7.5 16.5 11.1 22 12C16.5 12.9 12.9 16.5 12 22C11.1 16.5 7.5 12.9 2 12C7.5 11.1 11.1 7.5 12 2Z"
            fill="url(#ecoGeminiGrad)"
          />
        </svg>
      );
    case 'chatgpt':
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
    case 'claude':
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
    case 'stitch':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="6" fill="#2563EB" />
          <rect x="6" y="6" width="5" height="5" rx="1.5" fill="#93C5FD" />
          <rect x="13" y="6" width="5" height="5" rx="1.5" fill="#FFFFFF" />
          <rect x="6" y="13" width="12" height="5" rx="1.5" fill="#DBEAFE" />
        </svg>
      );
    case 'aistudio':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="6" fill="#0F172A" />
          <path d="M8 15L12 7L16 15" stroke="#38BDF8" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="15.5" r="1.8" fill="#FF9E2C" />
        </svg>
      );
    case 'antigravity':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="6" fill="#4F46E5" />
          <path d="M6.5 17.5L12 6.5L17.5 17.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.8 14C10.8 12.6 13.2 12.6 15.2 14" stroke="#7DD3FC" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'sheets':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="2" width="18" height="20" rx="4" fill="#16A34A" />
          <rect x="6.5" y="7.5" width="11" height="9" rx="1.2" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="6.5" y1="11.5" x2="17.5" y2="11.5" stroke="#FFFFFF" strokeWidth="1.4" />
          <line x1="11.5" y1="7.5" x2="11.5" y2="16.5" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="6" fill="#064E3B" />
          <path d="M13 4.8L6.8 13.2H12.2L11 19.2L17.2 10.8H11.8L13 4.8Z" fill="#34D399" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="6" fill="#F97316" />
          <path d="M6.5 14.5A3.5 3.5 0 0 1 9.8 11a4.2 4.2 0 0 1 7.8 1.4A2.6 2.6 0 0 1 17 17.5H7.8A2.8 2.8 0 0 1 6.5 14.5Z" fill="#FFF7ED" />
        </svg>
      );
  }
};

const ACCESS_TIERS: Array<{
  feature: string;
  publicVal: string | boolean;
  loginVal: string | boolean;
  memberVal: string | boolean;
}> = [
  {
    feature: 'Katalog WebApp Publik (Demo Hidup)',
    publicVal: '4 Aplikasi',
    loginVal: '4 Aplikasi',
    memberVal: 'Semua (13+ Apps)'
  },
  {
    feature: 'Simpan Favorit Lintas Perangkat',
    publicVal: false,
    loginVal: true,
    memberVal: true
  },
  {
    feature: 'Daftar Sesi Live Webinar 1-Klik',
    publicVal: false,
    loginVal: true,
    memberVal: true
  },
  {
    feature: '9+ WebApp Operasional Eksklusif',
    publicVal: false,
    loginVal: false,
    memberVal: true
  },
  {
    feature: 'Kode Lengkap UI Kit & Sandbox Siap Salin',
    publicVal: 'Lihat Tampilan',
    loginVal: 'Lihat Tampilan',
    memberVal: 'Kode Penuh'
  },
  {
    feature: 'Arsip Rekaman Webinar HD 24/7',
    publicVal: false,
    loginVal: false,
    memberVal: true
  },
  {
    feature: 'Dashboard Khusus Member & Peta Skill',
    publicVal: false,
    loginVal: false,
    memberVal: true
  }
];

const SIMPLE_CHANGELOG = [
  {
    version: 'v2.8',
    badge: 'Terbaru',
    title: 'Dashboard Khusus Member & Tampilan HP Lebih Rapi',
    desc: 'Member Aktif kini punya ruang kerja khusus lengkap dengan Peta Skill dan akses cepat. Kartu di halaman depan juga tersusun vertikal rapi di layar HP.'
  },
  {
    version: 'v2.7',
    badge: 'Pratinjau',
    title: 'Intip Wujud Desain Sebelum Aktivasi Member',
    desc: 'Pengunjung bisa melihat contoh tampilan asli komponen desain langsung di layar, lalu membuka kode siap pakainya setelah akun Member aktif.'
  },
  {
    version: 'v2.6',
    badge: 'AI Bebas Pilih',
    title: 'Berjalan Mulus di Gemini, ChatGPT & Claude',
    desc: 'Tidak perlu ganti langganan AI. Cukup pakai AI yang biasa Anda gunakan untuk merancang aplikasi dari nol sampai siap dipakai tim.'
  },
  {
    version: 'v2.5',
    badge: 'Anti Hilang',
    title: 'Data Aman Meski Sinyal Sempat Terputus',
    desc: 'Aplikasi buatan Gaslyskills tetap nyaman dipakai saat internet tidak stabil dan otomatis menyinkronkan catatan begitu sinyal kembali lancar.'
  }
];

const FAQ_ITEMS = [
  {
    q: 'Apakah saya harus bisa coding dulu untuk memakai Gaslyskills?',
    a: 'Tidak perlu. Anda cukup menuliskan ide aplikasi dengan bahasa sehari-hari. Panduan Gaslyskills membantu AI menyusun tampilan, database, hingga langkah pemasangan secara runtut.'
  },
  {
    q: 'Apa bedanya pengunjung biasa, akun Login gratis, dan Member Aktif?',
    a: 'Pengunjung bisa mencoba aplikasi publik dan melihat jadwal webinar. Akun Login gratis bisa menyimpan favorit dan mendaftar sesi live webinar. Member Aktif membuka seluruh aplikasi operasional, kode UI Kit siap salin, rekaman HD, dan Dashboard Khusus Member.'
  },
  {
    q: 'Kenapa saya tidak melihat tombol Gabung Member sebelum Login?',
    a: 'Agar proses aktivasi lebih cepat dan langsung terhubung ke akun Google Anda. Masuk terlebih dahulu secara gratis, lalu aktifkan keanggotaan Member langsung dari akun Anda.'
  },
  {
    q: 'Apakah biaya server bulanannya benar-benar bisa Rp 0?',
    a: 'Bisa. Banyak aplikasi UMKM, sekolah, dan komunitas berjalan mulus memakai Google Sheets dan layanan hosting gratis dengan alamat situs HTTPS resmi.'
  }
];

export const EcosystemInfoSection: React.FC<EcosystemInfoSectionProps> = ({
  user,
  hasActiveMembership,
  appsCount,
  guidesCount,
  webinarsCount,
  onNavigateTab,
  onOpenLogin,
  variant = 'full'
}) => {
  const showVisualIntro = variant === 'full' || variant === 'public';
  const showAccessTable = variant === 'full' || variant === 'login';
  const [selectedChatAi, setSelectedChatAi] = useState<ChatAiId>('gemini');
  const [openFaq, setOpenFaq] = useState<number>(0);

  const activeChatAi = CHAT_AIS.find((ai) => ai.id === selectedChatAi) ?? CHAT_AIS[0];

  const renderTierCell = (val: string | boolean, highlight = false) => {
    if (typeof val === 'boolean') {
      return val ? (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-status-success-bg text-status-success-text">
          <Check className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      ) : (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-bg-soft text-text-helper">
          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      );
    }
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
          highlight
            ? 'bg-accent-tangerine/20 text-accent-stroke'
            : 'bg-bg-soft text-text-secondary'
        }`}
      >
        {val}
      </span>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-6 py-10 lg:py-14 space-y-12 lg:space-y-16">
      {/* 1. KOMPATIBILITAS AI: VISUAL HUB ARCHITECTURE FLOW (Mobile & Desktop) */}
      {showVisualIntro && (
      <>
      <ScrollRevealBlock>
        <section
          aria-labelledby="ai-compat-heading"
          className="rounded-3xl bg-surface border border-border-subtle p-6 sm:p-8 lg:p-10 space-y-7 saas-card overflow-hidden"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <RiseSquiggleText className="font-eyebrow italic text-sm text-accent-stroke">
                Kompatibilitas Ekosistem AI
              </RiseSquiggleText>
              <h2
                id="ai-compat-heading"
                className="font-display font-extrabold text-2xl sm:text-3xl text-text-primary tracking-[-0.025em] leading-tight"
              >
                <MaskedSlideUpText>Satu Alur Kerja, Bebas Pilih AI Favorit Anda</MaskedSlideUpText>
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                Tidak terikat satu platform. Hubungkan AI chat harian Anda ke editor visual lalu
                terbitkan ke database dan hosting berbiaya Rp 0 per bulan.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 self-start md:self-auto px-3.5 py-1.5 rounded-full bg-bg-soft border border-border-subtle text-xs font-semibold text-text-secondary">
              <Sparkles className="w-3.5 h-3.5 text-accent-stroke" aria-hidden="true" />
              <span>Bekerja di semua AI modern</span>
            </div>
          </div>

          {/* Visual Flow Diagram: 3 Kolom di Desktop, Vertikal Berpanah di Mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-11 gap-3 lg:gap-4 items-stretch">
            {/* Cluster 1: AI Chat */}
            <div className="lg:col-span-3 rounded-2xl bg-bg-soft/80 border border-border-subtle p-4 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-accent-stroke">
                  01 · Tulis Ide
                </span>
                <span className="text-[10px] font-semibold text-text-helper">Chat AI</span>
              </div>
              <div className="grid grid-cols-3 lg:grid-cols-1 gap-2">
                {[
                  { id: 'gemini', name: 'Gemini', note: 'Google AI' },
                  { id: 'chatgpt', name: 'ChatGPT', note: 'OpenAI' },
                  { id: 'claude', name: 'Claude', note: 'Anthropic' }
                ].map((tool) => (
                  <div
                    key={tool.id}
                    className="rounded-xl bg-surface border border-border-subtle/90 p-2.5 flex flex-col lg:flex-row items-center lg:items-center gap-2 text-center lg:text-left shadow-sm"
                  >
                    <span className="w-9 h-9 rounded-xl bg-bg-soft border border-border-subtle/70 flex items-center justify-center shrink-0">
                      <ToolLogoSvg id={tool.id} className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-xs text-text-primary leading-tight truncate">
                        {tool.name}
                      </p>
                      <p className="text-[10px] text-text-helper truncate">{tool.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Connector 1 -> 2 */}
            <div className="lg:col-span-1 flex items-center justify-center py-0.5 lg:py-0" aria-hidden="true">
              <span className="w-8 h-8 rounded-full bg-accent-cream text-on-accent-cream border border-accent-tangerine/35 flex items-center justify-center shadow-sm">
                <ArrowRight className="hidden lg:block w-4 h-4" />
                <ArrowDown className="lg:hidden w-4 h-4" />
              </span>
            </div>

            {/* Cluster 2: Central Gaslyskills Engine + Visual/Code Tools */}
            <div className="lg:col-span-3 rounded-2xl bg-gradient-to-b from-accent-cream/70 via-surface to-surface dark:from-accent-tangerine/15 dark:via-surface dark:to-surface border border-accent-tangerine/45 p-4 flex flex-col justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-2.5 pb-2.5 border-b border-border-subtle/80">
                <span className="w-10 h-10 rounded-xl bg-surface border border-border-subtle flex items-center justify-center shadow-sm shrink-0">
                  <BrandLogo size={26} className="w-6 h-6 rounded" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[9.5px] font-extrabold uppercase tracking-wider text-accent-stroke">
                    02 · Mesin Gaslyskills
                  </p>
                  <p className="font-display font-extrabold text-sm text-text-primary leading-tight truncate">
                    Desain &amp; Rakit WebApp
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 lg:grid-cols-1 gap-2">
                {[
                  { id: 'stitch', name: 'Google Stitch', note: 'Desain Layar' },
                  { id: 'aistudio', name: 'AI Studio', note: 'Pratinjau Live' },
                  { id: 'antigravity', name: 'Antigravity', note: 'Editor Agen' }
                ].map((tool) => (
                  <div
                    key={tool.id}
                    className="rounded-xl bg-surface border border-border-subtle/90 p-2.5 flex flex-col lg:flex-row items-center gap-2 text-center lg:text-left"
                  >
                    <span className="w-9 h-9 rounded-xl bg-bg-soft border border-border-subtle/70 flex items-center justify-center shrink-0">
                      <ToolLogoSvg id={tool.id} className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-xs text-text-primary leading-tight truncate">
                        {tool.name}
                      </p>
                      <p className="text-[10px] text-text-helper truncate">{tool.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Connector 2 -> 3 */}
            <div className="lg:col-span-1 flex items-center justify-center py-0.5 lg:py-0" aria-hidden="true">
              <span className="w-8 h-8 rounded-full bg-accent-mint text-on-accent-mint border border-status-success-text/25 flex items-center justify-center shadow-sm">
                <ArrowRight className="hidden lg:block w-4 h-4" />
                <ArrowDown className="lg:hidden w-4 h-4" />
              </span>
            </div>

            {/* Cluster 3: Hosting & Database Rp 0 */}
            <div className="lg:col-span-3 rounded-2xl bg-bg-soft/80 border border-border-subtle p-4 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-status-success-text">
                  03 · Siap Pakai
                </span>
                <span className="px-2 py-0.5 rounded-full bg-status-success-bg text-status-success-text font-mono text-[9.5px] font-bold">
                  Rp 0 / bln
                </span>
              </div>
              <div className="grid grid-cols-3 lg:grid-cols-1 gap-2">
                {[
                  { id: 'sheets', name: 'Google Sheets', note: 'Database & Drive' },
                  { id: 'supabase', name: 'Supabase', note: 'Login & Data Skala' },
                  { id: 'cloudflare', name: 'Cloudflare', note: 'Web Online HTTPS' }
                ].map((tool) => (
                  <div
                    key={tool.id}
                    className="rounded-xl bg-surface border border-border-subtle/90 p-2.5 flex flex-col lg:flex-row items-center gap-2 text-center lg:text-left shadow-sm"
                  >
                    <span className="w-9 h-9 rounded-xl bg-bg-soft border border-border-subtle/70 flex items-center justify-center shrink-0">
                      <ToolLogoSvg id={tool.id} className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-xs text-text-primary leading-tight truncate">
                        {tool.name}
                      </p>
                      <p className="text-[10px] text-text-helper truncate">{tool.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollRevealBlock>

      {/* 2. BEFORE -> AFTER: CHAT AI ASLI KE VISUAL WEBAPP HIDUP */}
      <ScrollRevealBlock>
        <section
          aria-labelledby="prompt-to-app-heading"
          className="rounded-3xl section-tint-warm border border-border-subtle p-6 sm:p-8 lg:p-10 space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div className="space-y-1.5 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-border-subtle text-xs font-bold text-accent-stroke">
                <Wand2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Dari 3 Kalimat Ide ke WebApp Hidup</span>
              </span>
              <h2
                id="prompt-to-app-heading"
                className="font-display font-extrabold text-xl sm:text-2xl text-text-primary tracking-tight"
              >
                Ketik Ide di Chat AI, Hasilnya Aplikasi Siap Pakai
              </h2>
            </div>
            <p className="text-xs text-text-secondary max-w-sm">
              Cukup jelaskan kebutuhan usaha Anda dengan bahasa sehari-hari. Tampilan kasir dan
              rekap datanya langsung tersusun rapi.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* BEFORE: Mockup Interface Asli Gemini / ChatGPT / Claude */}
            <div className="lg:col-span-6 rounded-2xl bg-surface border border-border-subtle shadow-sm overflow-hidden flex flex-col">
              {/* Switcher AI di atas jendela chat */}
              <div className="px-4 py-2.5 bg-bg-soft/80 border-b border-border-subtle flex items-center justify-between gap-2">
                <div className="flex items-center gap-1" role="tablist" aria-label="Pilih tampilan chat AI">
                  {CHAT_AIS.map((ai) => {
                    const active = ai.id === selectedChatAi;
                    return (
                      <button
                        key={ai.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedChatAi(ai.id)}
                        className={`inline-flex items-center gap-1.5 min-h-[34px] px-2.5 rounded-lg text-[11px] font-bold transition-colors border ${
                          active
                            ? 'bg-surface text-text-primary border-border-subtle shadow-sm'
                            : 'bg-transparent text-text-helper border-transparent hover:text-text-primary'
                        }`}
                      >
                        <ToolLogoSvg id={ai.id} className="w-3.5 h-3.5 shrink-0" />
                        <span>{ai.name}</span>
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-text-helper shrink-0">
                  SEBELUM
                </span>
              </div>

              {/* Body Jendela Chat Asli */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-text-primary">
                    <ToolLogoSvg id={activeChatAi.id} className="w-4 h-4" />
                    <span>{activeChatAi.model}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-text-helper" aria-hidden="true" />
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-bold border ${activeChatAi.badgeClass}`}
                  >
                    Mode Gaslyskills
                  </span>
                </div>

                {/* Bubble Pengguna */}
                <div className="space-y-3">
                  <div className="ml-auto max-w-[92%] rounded-2xl rounded-br-sm bg-bg-soft border border-border-subtle p-3.5 text-xs sm:text-[13px] text-text-primary leading-relaxed">
                    &ldquo;Saya punya kedai kopi kecil. Tolong buatkan aplikasi kasir HP untuk
                    mencatat pesanan, potong stok otomatis, dan kirim rekap omzet harian langsung ke
                    Google Sheets saya.&rdquo;
                  </div>

                  {/* Balasan Singkat AI */}
                  <div className="flex items-start gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-bg-soft border border-border-subtle flex items-center justify-center shrink-0 mt-0.5">
                      <ToolLogoSvg id={activeChatAi.id} className="w-4 h-4" />
                    </span>
                    <div className="rounded-2xl rounded-tl-sm bg-bg-soft/55 border border-border-subtle/80 px-3.5 py-2.5 text-xs text-text-secondary space-y-1.5 flex-1">
                      <p className="font-bold text-text-primary">
                        Siap! Rancangan Kasir Kedai Kopi selesai disusun.
                      </p>
                      <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                        <span className="px-2 py-0.5 rounded bg-surface border border-border-subtle text-status-success-text font-bold">
                          ✓ Menu &amp; QRIS
                        </span>
                        <span className="px-2 py-0.5 rounded bg-surface border border-border-subtle text-status-success-text font-bold">
                          ✓ Stok Otomatis
                        </span>
                        <span className="px-2 py-0.5 rounded bg-surface border border-border-subtle text-status-success-text font-bold">
                          ✓ Rekap Sheets
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Composer Bar Bawah Mirip Chat Asli */}
                <div className="rounded-xl bg-bg-soft/90 border border-border-subtle px-3 py-2 flex items-center justify-between gap-2 text-xs text-text-helper">
                  <span className="inline-flex items-center gap-2 truncate">
                    <Paperclip className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">Tulis ide aplikasi Anda di sini...</span>
                  </span>
                  <span className="w-7 h-7 rounded-lg bg-badge-dark text-on-badge-dark inline-flex items-center justify-center shrink-0">
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>

            {/* AFTER: Visual Grafis Kaya - Mini Mobile POS + Live Google Sheets */}
            <div className="lg:col-span-6 rounded-2xl bg-[#0F1322] text-white border border-slate-700/80 shadow-md overflow-hidden flex flex-col">
              {/* Top Browser Chrome */}
              <div className="px-4 py-2.5 bg-[#161B2E] border-b border-white/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 font-mono text-[10px] text-sky-200 truncate">
                  <Globe className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>kopisenja.pages.dev</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 font-mono text-[9.5px] font-bold text-emerald-300 shrink-0">
                  SESUDAH · LIVE
                </span>
              </div>

              {/* Dual Visual Canvas: Mini HP Kasir + Mini Google Sheets */}
              <div className="p-4 sm:p-5 flex-1 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                {/* Mini Mobile App Frame */}
                <div className="sm:col-span-6 rounded-2xl bg-gradient-to-b from-[#1C233A] to-[#13182A] border border-white/15 p-3.5 flex flex-col justify-between gap-3 shadow-lg">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white">
                      <span className="w-6 h-6 rounded-lg bg-accent-tangerine text-on-accent-tangerine inline-flex items-center justify-center">
                        <Coffee className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      Kopi Senja POS
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                  </div>

                  {/* Omzet Card */}
                  <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5">
                    <p className="text-[10px] text-slate-300">Omzet Hari Ini</p>
                    <div className="flex items-baseline justify-between gap-2 mt-0.5">
                      <p className="font-display font-extrabold text-base text-white tabular-nums">
                        Rp 2.450.000
                      </p>
                      <span className="font-mono text-[9.5px] font-bold text-emerald-300">
                        +24%
                      </span>
                    </div>
                  </div>

                  {/* Mini Menu Grid */}
                  <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                    <div className="rounded-lg bg-white/[0.08] border border-amber-400/40 p-2">
                      <p className="font-bold text-white truncate">Kopi Susu</p>
                      <p className="font-mono text-amber-300 font-bold">18K · ×2</p>
                    </div>
                    <div className="rounded-lg bg-white/[0.05] border border-white/10 p-2">
                      <p className="font-bold text-slate-200 truncate">Matcha Ice</p>
                      <p className="font-mono text-sky-300 font-bold">22K · ×1</p>
                    </div>
                  </div>

                  {/* Tombol Bayar */}
                  <div className="rounded-xl bg-accent-tangerine text-on-accent-tangerine px-3 py-2 flex items-center justify-between text-[11px] font-extrabold">
                    <span>Bayar QRIS</span>
                    <span className="font-mono tabular-nums">Rp 58.000</span>
                  </div>
                </div>

                {/* Mini Synced Google Sheets + Status Badges */}
                <div className="sm:col-span-6 flex flex-col justify-between gap-3">
                  <div className="rounded-xl bg-[#161E34] border border-emerald-400/30 p-3 space-y-2.5 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-300">
                        <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Rekap_Kas_Harian
                      </span>
                      <span className="font-mono text-[9px] text-slate-300">Auto-Sync</span>
                    </div>

                    <div className="rounded-lg bg-[#0B0F1D] border border-white/10 overflow-hidden font-mono text-[9.5px]">
                      <div className="grid grid-cols-3 bg-white/10 px-2 py-1 text-slate-300 font-bold">
                        <span>Menu</span>
                        <span className="text-center">Stok</span>
                        <span className="text-right">Masuk</span>
                      </div>
                      {[
                        { item: 'Kopi Susu', stok: '42', total: '+36K' },
                        { item: 'Matcha', stok: '19', total: '+22K' },
                        { item: 'Americano', stok: '31', total: '+15K' }
                      ].map((row) => (
                        <div
                          key={row.item}
                          className="grid grid-cols-3 px-2 py-1.5 border-t border-white/5 text-slate-200 tabular-nums"
                        >
                          <span className="truncate">{row.item}</span>
                          <span className="text-center text-sky-300">{row.stok}</span>
                          <span className="text-right text-emerald-300 font-bold">{row.total}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5 text-center">
                      <p className="font-display font-extrabold text-sm text-white">Rp 0</p>
                      <p className="text-[10px] text-slate-300">Biaya Server</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5 text-center">
                      <p className="font-display font-extrabold text-sm text-emerald-300">HP &amp; PC</p>
                      <p className="text-[10px] text-slate-300">Langsung Buka</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollRevealBlock>

      </>
      )}

      {/* 3. PERBANDINGAN 3 TINGKAT AKSES: PUBLIK -> LOGIN GRATIS -> MEMBER AKTIF */}
      {showAccessTable && (
      <ScrollRevealBlock>
        <section
          aria-labelledby="access-comparison-heading"
          className="rounded-3xl bg-surface border border-border-subtle p-6 sm:p-8 lg:p-10 space-y-6 saas-card"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <RiseSquiggleText className="font-eyebrow italic text-sm text-accent-stroke">
                Tiga Tingkat Akses
              </RiseSquiggleText>
              <h2
                id="access-comparison-heading"
                className="font-display font-extrabold text-2xl sm:text-3xl text-text-primary tracking-[-0.025em]"
              >
                <MaskedSlideUpText>Publik, Akun Login Gratis, atau Member Aktif</MaskedSlideUpText>
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                Mulai gratis sebagai tamu atau masuk dengan akun Google Anda. Saat butuh seluruh{' '}
                {appsCount}+ WebApp operasional, {guidesCount}+ UI Kit siap salin, dan {webinarsCount}{' '}
                arsip webinar, Anda tinggal mengaktifkan akses Member.
              </p>
            </div>

            {/* Single CTA sebelum Login; Aktifkan Member hanya setelah Login */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {!user ? (
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs sm:text-sm font-bold shadow-sm transition-colors"
                >
                  <Lock className="w-4 h-4" aria-hidden="true" />
                  <span>Masuk dengan Google</span>
                </button>
              ) : !hasActiveMembership ? (
                <>
                  <a
                    href={MEMBER_JOIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs sm:text-sm font-bold shadow-sm transition-colors"
                  >
                    <span>Aktifkan Member</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('member')}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-border-subtle bg-bg-soft hover:bg-accent-cream text-xs font-bold text-text-primary transition-colors"
                  >
                    <span>Halaman Akun</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigateTab('member')}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-status-success-bg text-status-success-text text-xs sm:text-sm font-bold"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Buka Dashboard Member</span>
                </button>
              )}
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border-subtle">
            <table className="w-full min-w-[560px] text-left border-collapse">
              <thead>
                <tr className="bg-bg-soft/80 border-b border-border-subtle text-xs">
                  <th className="py-3.5 px-4 font-display font-bold text-text-primary">
                    Fasilitas &amp; Akses
                  </th>
                  <th className="py-3.5 px-3 text-center font-display font-bold text-text-secondary">
                    Publik
                    <span className="block font-sans text-[10px] font-medium text-text-helper">
                      Tanpa Login
                    </span>
                  </th>
                  <th className="py-3.5 px-3 text-center font-display font-bold text-text-primary">
                    <span className="inline-flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5 text-accent-sky-stroke" aria-hidden="true" />
                      Akun Login
                    </span>
                    <span className="block font-sans text-[10px] font-medium text-text-helper">
                      Gratis
                    </span>
                  </th>
                  <th className="py-3.5 px-3 text-center font-display font-extrabold text-accent-stroke bg-accent-cream/40">
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      Member Aktif
                    </span>
                    <span className="block font-sans text-[10px] font-semibold text-text-secondary">
                      Pembelian Akses
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle/70 text-xs sm:text-sm">
                {ACCESS_TIERS.map((row) => (
                  <tr key={row.feature} className="hover:bg-bg-soft/40 transition-colors">
                    <td className="py-3 px-4 font-semibold text-text-primary">{row.feature}</td>
                    <td className="py-3 px-3 text-center">{renderTierCell(row.publicVal)}</td>
                    <td className="py-3 px-3 text-center">{renderTierCell(row.loginVal)}</td>
                    <td className="py-3 px-3 text-center bg-accent-cream/20">
                      {renderTierCell(row.memberVal, true)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </ScrollRevealBlock>

      )}

      {/* 4. PEMBARUAN EKOSISTEM (BAHASA SEDERHANA) + FAQ RINGKAS */}
      <ScrollRevealBlock>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Pembaruan Ekosistem */}
          <section
            aria-labelledby="changelog-heading"
            className="lg:col-span-6 rounded-3xl bg-surface border border-border-subtle p-6 sm:p-7 space-y-5 saas-card"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-accent-stroke">
                  <History className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pembaruan Ekosistem</span>
                </span>
                <h2
                  id="changelog-heading"
                  className="font-display font-extrabold text-xl text-text-primary"
                >
                  Yang Baru di Gaslyskills
                </h2>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-bg-soft text-[11px] font-semibold text-text-secondary">
                <Clock className="w-3 h-3" aria-hidden="true" />
                Rutin Diperbarui
              </span>
            </div>

            <div className="space-y-3">
              {SIMPLE_CHANGELOG.map((item) => (
                <div
                  key={item.version}
                  className="rounded-2xl bg-bg-soft/75 border border-border-subtle/80 p-4 space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-extrabold text-accent-stroke">
                      {item.version}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface border border-border-subtle text-[10px] font-bold text-text-secondary">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-sm text-text-primary leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ Ringkas */}
          <section
            aria-labelledby="faq-heading"
            className="lg:col-span-6 rounded-3xl bg-surface border border-border-subtle p-6 sm:p-7 space-y-5 saas-card"
          >
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-accent-stroke">
                <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pertanyaan Umum</span>
              </span>
              <h2 id="faq-heading" className="font-display font-extrabold text-xl text-text-primary">
                Hal yang Sering Ditanyakan
              </h2>
            </div>

            <div className="space-y-2.5">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-border-subtle bg-bg-soft/60 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full min-h-[48px] px-4 py-3 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-text-primary hover:bg-bg-soft transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-text-helper shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-accent-stroke' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-xs text-text-secondary leading-relaxed border-t border-border-subtle/60 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl bg-bg-soft/80 border border-border-subtle p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-accent-cream text-on-accent-cream flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                </span>
                <p className="text-xs text-text-secondary leading-snug">
                  Penasaran dengan contoh hasilnya? Lihat katalog publik tanpa perlu login.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('galeri')}
                className="inline-flex items-center gap-1 min-h-[40px] px-3.5 rounded-full bg-surface border border-border-subtle hover:border-accent-tangerine text-xs font-bold text-text-primary shrink-0 transition-colors"
              >
                <span>Galeri</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>
      </ScrollRevealBlock>
    </div>
  );
};
