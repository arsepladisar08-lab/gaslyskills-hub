import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Code2,
  ExternalLink,
  History,
  Layers,
  Lock,
  MessageSquare,
  Minus,
  Rocket,
  Sparkles,
  Terminal,
  Zap
} from 'lucide-react';
import { ActiveTab, MemberProfile } from '../types/hub';
import { MEMBER_JOIN_URL } from '../lib/defaultSiteConfig';
import { MaskedSlideUpText, RiseSquiggleText, ScrollRevealBlock } from './MotionEffects';

interface EcosystemInfoSectionProps {
  user: MemberProfile | null;
  hasActiveMembership: boolean;
  appsCount: number;
  guidesCount: number;
  webinarsCount: number;
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenLogin: () => void;
}

const AI_TOOL_GROUPS = [
  {
    id: 'planning',
    title: 'Chat & Perencanaan AI',
    subtitle: 'Menjalankan @gasly-start, @gasly-prd, dan @gasly-prd-to-uiux',
    icon: MessageSquare,
    pillClass: 'bg-accent-cream text-on-accent-cream',
    tools: [
      { name: 'Google Gemini', support: 'Custom Gem / Skill', tier: 'Gratis & Pro' },
      { name: 'ChatGPT', support: 'Custom GPT / Project', tier: 'Gratis & Plus' },
      { name: 'Claude', support: 'Claude Projects / Skills', tier: 'Gratis & Pro' }
    ]
  },
  {
    id: 'building',
    title: 'Desain UI & Coding Studio',
    subtitle: 'Menjalankan @gasly-ui, @gasly-data, dan @gasly-pro-api',
    icon: Code2,
    pillClass: 'bg-accent-sky text-on-accent-sky',
    tools: [
      { name: 'Google Stitch', support: 'Prompt Desain 1:1', tier: 'Gratis' },
      { name: 'Google AI Studio', support: 'Preview & Build App', tier: 'Gratis' },
      { name: 'Antigravity / Cursor / VS Code', support: 'Native Agent Skills', tier: 'IDE Lokal' }
    ]
  },
  {
    id: 'infra',
    title: 'Database & Hosting Rp 0',
    subtitle: 'Menjalankan @gasly-deploy-guide dan @gasly-migrate',
    icon: Cloud,
    pillClass: 'bg-accent-mint text-on-accent-mint',
    tools: [
      { name: 'Google Sheets + Drive', support: 'Database & Media UMKM', tier: 'Gratis' },
      { name: 'Google Apps Script (/exec)', support: 'API Backend Headless', tier: 'Gratis' },
      { name: 'Supabase + Cloudflare / Vercel', support: 'Auth, RLS & Edge CDN', tier: 'Free Tier' }
    ]
  }
];

const NINE_SKILLS = [
  {
    handle: '@gasly-start',
    stage: '01 · Router',
    role: 'Audit ide mentah, pilih profil akses P1–P4, dan tentukan urutan skill.'
  },
  {
    handle: '@gasly-prd',
    stage: '02 · Spesifikasi',
    role: 'Susun PRD-Final.md, struktur sheet, dan kontrak GASLY_CONTRACT.json.'
  },
  {
    handle: '@gasly-prd-to-uiux',
    stage: '03 · Desain UI/UX',
    role: 'Terjemahkan PRD atau screenshot ke DESIGN.md dan prompt Google Stitch.'
  },
  {
    handle: '@gasly-data',
    stage: '04A · Backend',
    role: 'Tulis API Apps Script (/exec), LockService anti-bentrok, dan upload Drive.'
  },
  {
    handle: '@gasly-ui',
    stage: '04B · Frontend',
    role: 'Bangun UI React/Tailwind terpisah dengan kontras WCAG AA dan mobile-first.'
  },
  {
    handle: '@gasly-pro-api',
    stage: '04C · Full-Stack',
    role: 'Koordinasi backend dan frontend end-to-end dengan wire parity 100%.'
  },
  {
    handle: '@gasly-deploy-guide',
    stage: '05 · Instalasi',
    role: 'Hasilkan panduan deploy HTML interaktif satu file siap salin untuk klien.'
  },
  {
    handle: '@gasly-migrate',
    stage: '06 · Evolusi v2',
    role: 'Tambah kolom/sheet baru dan migrasi skema tanpa merusak data produksi.'
  },
  {
    handle: '@gasly-pro',
    stage: 'Legacy · Monolit',
    role: 'Khusus pemeliharaan WebApp HtmlService lama di dalam Apps Script.'
  }
];

const COMPARISON_ROWS = [
  {
    feature: 'Eksplorasi Galeri WebApps publik & demo terbuka',
    publicAccess: true,
    memberAccess: true
  },
  {
    feature: 'Panduan dasar alur kerja & tips performa pilihan',
    publicAccess: true,
    memberAccess: true
  },
  {
    feature: 'Akses penuh seluruh katalog WebApps eksklusif Member',
    publicAccess: false,
    memberAccess: true
  },
  {
    feature: 'Seluruh komponen UI Kit siap salin + Live Sandbox',
    publicAccess: false,
    memberAccess: true
  },
  {
    feature: 'Paket lengkap 9 Skill Gaslyskills + pembaruan rutin',
    publicAccess: false,
    memberAccess: true
  },
  {
    feature: 'Arsip rekaman Webinar HD 24/7 & daftar sesi 1-klik',
    publicAccess: false,
    memberAccess: true
  },
  {
    feature: 'Sinkron favorit lintas perangkat & dukungan grup komunitas',
    publicAccess: false,
    memberAccess: true
  }
];

const FAQ_ITEMS = [
  {
    q: 'Apakah saya harus bisa coding untuk memakai ekosistem Gaslyskills?',
    a: 'Tidak wajib. Alur kerja Gaslyskills dirancang agar Anda fokus menjelaskan kebutuhan bisnis dalam bahasa sehari-hari. Skill akan mengarahkan AI menyusun PRD, kontrak data, desain UI, kode backend/frontend, sampai panduan instalasi langkah demi langkah.'
  },
  {
    q: 'Apakah wajib berlangganan AI berbayar, atau bisa memakai akun gratis?',
    a: 'Bisa dimulai dari akun gratis Gemini, Google AI Studio, Google Stitch, ChatGPT, atau Claude. Akun berbayar hanya mempercepat iterasi proyek besar karena batas konteks dan kuota pesan hariannya lebih longgar.'
  },
  {
    q: 'Di mana data bisnis atau aplikasi saya disimpan? Apakah aman?',
    a: 'Seluruh data operasional tersimpan di akun Google Sheets, Google Drive, atau proyek Supabase milik Anda sendiri. Gaslyskills tidak menyimpan data transaksi bisnis Anda di server pihak ketiga.'
  },
  {
    q: 'Seberapa kuat Google Sheets sebagai database, dan kapan perlu Supabase?',
    a: 'Untuk operasional UMKM, kasir harian, inventaris, dan portal internal skala kecil-menengah (ribuan hingga puluhan ribu baris), Google Sheets + Apps Script dengan LockService sudah sangat stabil dengan biaya server Rp 0. Saat butuh login multi-user ketat atau trafik tinggi, arsitektur hybrid Supabase siap dipakai.'
  },
  {
    q: 'Bagaimana cara mengaktifkan status Member Aktif setelah login Google?',
    a: 'Daftarkan keanggotaan Anda di lynk.id/levelupmedia lalu masuk menggunakan akun Google yang sama di halaman Masuk. Setelah diverifikasi, seluruh katalog WebApps, UI Kit, dan arsip rekaman langsung terbuka otomatis.'
  }
];

const CHANGELOG_ITEMS = [
  {
    version: 'v3.2',
    date: 'Des 2026',
    note: 'Hardening keamanan Outbox Sync Supabase ke GAS /exec, aksesibilitas modal WCAG AA, dan dukungan antarmuka AI multi-platform.'
  },
  {
    version: 'v3.1',
    date: 'Nov 2026',
    note: 'Integrasi alur @gasly-prd-to-uiux dengan Google Stitch serta tambahan 15 komponen UI Kit interaktif siap salin.'
  },
  {
    version: 'v3.0',
    date: 'Okt 2026',
    note: 'Rilis penuh 9 modular skill GASLY, pemisahan arsitektur headless /exec, dan migrasi skema aman via @gasly-migrate.'
  }
];

export const EcosystemInfoSection: React.FC<EcosystemInfoSectionProps> = ({
  user,
  hasActiveMembership,
  appsCount,
  guidesCount,
  webinarsCount,
  onNavigateTab,
  onOpenLogin
}) => {
  const [activeInfoTab, setActiveInfoTab] = useState<'tools' | 'skills'>('tools');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="w-full space-y-20 lg:space-y-24 pb-8 lg:pb-12">
      {/* 1. Kompatibilitas Tools AI & Peta 9 Skill (Tabbed agar ringkas & tidak memanjangkan halaman) */}
      <section
        id="ekosistem-ai-section"
        aria-labelledby="ekosistem-ai-heading"
        className="max-w-6xl mx-auto px-4 lg:px-6 space-y-7"
      >
        <ScrollRevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <RiseSquiggleText className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
              Fleksibel di AI &amp; stack favorit Anda
            </RiseSquiggleText>
            <h2
              id="ekosistem-ai-heading"
              className="font-display font-extrabold text-2xl lg:text-[32px] tracking-[-0.02em] text-text-primary"
            >
              <MaskedSlideUpText>Kompatibilitas AI &amp; Peta 9 Skill</MaskedSlideUpText>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Pilih tampilan ekosistem Gaslyskills"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-bg-soft border border-border-subtle/80 self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeInfoTab === 'tools'}
              onClick={() => setActiveInfoTab('tools')}
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                activeInfoTab === 'tools'
                  ? 'bg-accent-tangerine text-on-accent-tangerine shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Tools AI Didukung</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeInfoTab === 'skills'}
              onClick={() => setActiveInfoTab('skills')}
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                activeInfoTab === 'skills'
                  ? 'bg-accent-tangerine text-on-accent-tangerine shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Peta 9 Skill</span>
            </button>
          </div>
        </ScrollRevealBlock>

        <AnimatePresence mode="wait">
          {activeInfoTab === 'tools' ? (
            <motion.div
              key="tools"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6"
            >
              {AI_TOOL_GROUPS.map((group) => {
                const GroupIcon = group.icon;
                return (
                  <div
                    key={group.id}
                    className="rounded-3xl bg-surface border border-border-subtle p-5 sm:p-6 flex flex-col justify-between gap-5 saas-card"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${group.pillClass}`}
                        >
                          <GroupIcon className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{group.title}</span>
                        </span>
                      </div>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {group.subtitle}
                      </p>
                    </div>

                    <ul className="space-y-2.5">
                      {group.tools.map((tool) => (
                        <li
                          key={tool.name}
                          className="rounded-2xl bg-bg-soft/75 border border-border-subtle/70 px-3.5 py-2.5 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-bold text-text-primary truncate">
                              {tool.name}
                            </p>
                            <p className="text-[11px] text-text-helper truncate">{tool.support}</p>
                          </div>
                          <span className="shrink-0 font-mono text-[10px] font-bold px-2 py-0.5 rounded-md bg-surface border border-border-subtle text-text-secondary">
                            {tool.tier}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="skills"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {NINE_SKILLS.map((skill) => (
                <div
                  key={skill.handle}
                  className="rounded-2xl bg-surface border border-border-subtle p-4 sm:p-5 space-y-2 saas-card"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs sm:text-sm font-extrabold text-accent-stroke">
                      {skill.handle}
                    </span>
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-bg-soft text-text-secondary border border-border-subtle/80">
                      {skill.stage}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {skill.role}
                  </p>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 2. Studi Kasus Nyata: Before vs After (Prompt ke WebApp Produksi) */}
      <section
        aria-labelledby="case-study-heading"
        className="w-full section-tint-warm py-14 lg:py-20 border-y border-border-subtle/60"
      >
        <div className="max-w-6xl mx-auto px-4 lg:px-6 space-y-7">
          <ScrollRevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <RiseSquiggleText className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
                Bukti proses, bukan janji kosong
              </RiseSquiggleText>
              <h2
                id="case-study-heading"
                className="font-display font-extrabold text-2xl lg:text-[32px] tracking-[-0.02em] text-text-primary"
              >
                <MaskedSlideUpText>Dari 3 Kalimat Ide ke WebApp Hidup</MaskedSlideUpText>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('galeri')}
              className="inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-bold text-accent-stroke hover:underline self-start sm:self-auto"
            >
              <span>Lihat Hasil Nyata di Galeri</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </ScrollRevealBlock>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {/* Before: Input Prompt Mentah */}
            <div className="lg:col-span-5 rounded-3xl bg-surface border border-border-subtle p-6 flex flex-col justify-between gap-5 saas-card">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-soft border border-border-subtle text-xs font-bold text-text-secondary">
                  <Terminal className="w-3.5 h-3.5 text-accent-stroke" aria-hidden="true" />
                  <span>Before · Input 3 Kalimat Ide</span>
                </span>
                <div className="rounded-2xl bg-bg-soft/80 border border-border-subtle/80 p-4 font-mono text-xs leading-relaxed text-text-primary">
                  <p className="text-accent-stroke font-bold mb-1.5">@gasly-start</p>
                  <p>
                    &ldquo;Saya punya kedai kopi kecil. Butuh WebApp kasir HP, stok bahan otomatis
                    berkurang di Google Sheets, dan laporan omzet harian yang bisa dibuka pemilik
                    pakai PIN.&rdquo;
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-text-helper pt-3 border-t border-border-subtle/70">
                <span>Tanpa tulis spesifikasi teknis manual</span>
                <span className="font-mono font-bold text-text-primary">~2 menit input</span>
              </div>
            </div>

            {/* After: Output Produksi Terkunci */}
            <div className="lg:col-span-7 rounded-3xl bg-badge-dark text-on-badge-dark border border-border-subtle/40 p-6 flex flex-col justify-between gap-5 saas-card">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-accent-tangerine">
                    <Rocket className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>After · WebApp Siap Operasional</span>
                  </span>
                  <span className="font-mono text-[11px] font-bold text-emerald-300">
                    Biaya Server: Rp 0 / bulan
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      title: 'Kontrak & Skema Sheets',
                      desc: 'Tab Produk, Transaksi, dan Stok otomatis sinkron dengan LockService anti-bentrok.'
                    },
                    {
                      title: 'UI Mobile-First + PIN Admin',
                      desc: 'Kasir cepat dari HP, mode terang/gelap, dan kunci laporan harian dengan PIN.'
                    },
                    {
                      title: 'API Headless /exec Aman',
                      desc: 'Frontend terpisah di Cloudflare Pages memanggil endpoint Google Apps Script.'
                    },
                    {
                      title: 'Panduan Deploy 1 File HTML',
                      desc: 'Checklist salin-tempel agar pemilik atau tim bisa pasang sendiri tanpa bingung.'
                    }
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5 space-y-1"
                    >
                      <p className="text-xs font-bold text-white flex items-center gap-1.5">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-emerald-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item.title}</span>
                      </p>
                      <p className="text-[11px] text-slate-300 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                <span className="text-xs text-slate-300">
                  Ingin akses penuh skill &amp; template siap pakai?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById('gabung-member-section')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs font-bold transition-colors"
                >
                  <span>Bandingkan Akses Member</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Perbandingan Publik vs Member Aktif + Alur Aktivasi Transparan */}
      <section
        id="gabung-member-section"
        aria-labelledby="akses-compare-heading"
        className="max-w-6xl mx-auto px-4 lg:px-6 space-y-8"
      >
        <ScrollRevealBlock className="max-w-2xl space-y-1.5">
          <RiseSquiggleText className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
            Transparan sejak awal
          </RiseSquiggleText>
          <h2
            id="akses-compare-heading"
            className="font-display font-extrabold text-2xl lg:text-[32px] tracking-[-0.02em] text-text-primary"
          >
            <MaskedSlideUpText>Akses Publik vs Member Aktif</MaskedSlideUpText>
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            Coba langsung kualitas katalog publik secara gratis. Gabung Member Aktif saat Anda siap
            membuka seluruh {appsCount}+ WebApps, {guidesCount}+ panduan &amp; UI Kit, serta{' '}
            {webinarsCount}+ sesi webinar dan arsip rekaman.
          </p>
        </ScrollRevealBlock>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Kolom Kiri: Akses Publik */}
          <div className="lg:col-span-5 rounded-3xl bg-surface border border-border-subtle p-6 sm:p-7 flex flex-col justify-between gap-6 saas-card">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-display font-extrabold text-lg text-text-primary">
                    Akses Publik
                  </p>
                  <p className="text-xs text-text-helper">Untuk eksplorasi &amp; uji kualitas</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-bg-soft border border-border-subtle font-mono text-xs font-bold text-text-secondary">
                  Gratis
                </span>
              </div>

              <ul className="space-y-2.5 pt-2">
                {COMPARISON_ROWS.map((row) => (
                  <li key={row.feature} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    {row.publicAccess ? (
                      <Check
                        className="w-4 h-4 text-status-success-text shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Minus
                        className="w-4 h-4 text-text-helper/60 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={
                        row.publicAccess
                          ? 'text-text-primary font-medium'
                          : 'text-text-helper line-through decoration-border-subtle'
                      }
                    >
                      {row.feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onNavigateTab('galeri')}
              className="w-full min-h-[46px] px-5 rounded-full border border-border-subtle bg-bg-soft hover:bg-surface text-text-primary text-xs sm:text-sm font-bold transition-colors"
            >
              Coba Katalog Publik Dulu
            </button>
          </div>

          {/* Kolom Kanan: Member Aktif (Highlighted) */}
          <div className="lg:col-span-7 rounded-3xl bg-surface border-2 border-accent-tangerine/70 p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-md relative overflow-hidden">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-display font-extrabold text-lg sm:text-xl text-text-primary">
                    Member Aktif Gaslyskills
                  </p>
                  <p className="text-xs text-text-secondary">
                    Akses penuh seluruh katalog, UI Kit, skill, dan arsip rekaman
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent-tangerine text-on-accent-tangerine text-xs font-extrabold">
                  <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Paling Lengkap</span>
                </span>
              </div>

              <ul className="space-y-2.5 pt-2">
                {COMPARISON_ROWS.map((row) => (
                  <li key={row.feature} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <CheckCircle2
                      className="w-4 h-4 text-status-success-text shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-text-primary font-medium">{row.feature}</span>
                  </li>
                ))}
              </ul>

              {/* Mini Alur 3 Langkah Cara Jadi Member */}
              <div className="rounded-2xl bg-bg-soft/80 border border-border-subtle/80 p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11.5px]">
                <div>
                  <span className="font-mono font-extrabold text-accent-stroke">01.</span>{' '}
                  <span className="font-semibold text-text-primary">Login Google</span>
                  <p className="text-text-helper mt-0.5">Masuk 1-klik di halaman Masuk.</p>
                </div>
                <div>
                  <span className="font-mono font-extrabold text-accent-stroke">02.</span>{' '}
                  <span className="font-semibold text-text-primary">Aktivasi Member</span>
                  <p className="text-text-helper mt-0.5">Daftar paket di lynk.id/levelupmedia.</p>
                </div>
                <div>
                  <span className="font-mono font-extrabold text-accent-stroke">03.</span>{' '}
                  <span className="font-semibold text-text-primary">Akses Terbuka</span>
                  <p className="text-text-helper mt-0.5">Semua katalog &amp; UI Kit langsung aktif.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={user ? () => onNavigateTab('member') : onOpenLogin}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-xs sm:text-sm font-bold shadow-sm transition-colors"
              >
                {!user && <Lock className="w-4 h-4" aria-hidden="true" />}
                <span>
                  {hasActiveMembership
                    ? 'Buka Ruang Member Aktif'
                    : user
                      ? 'Cek Status di Ruang Member'
                      : 'Masuk dengan Google'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={MEMBER_JOIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-5 rounded-full border border-border-subtle bg-bg-soft hover:bg-surface text-text-primary text-xs sm:text-sm font-bold transition-colors"
              >
                <span>Daftar Member Sekarang</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ Singkat + Strip Changelog Ekosistem */}
      <section
        aria-labelledby="faq-changelog-heading"
        className="max-w-6xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
      >
        {/* FAQ Accordion (7 kolom) */}
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1">
            <RiseSquiggleText className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
              Pertanyaan yang paling sering muncul
            </RiseSquiggleText>
            <h2
              id="faq-changelog-heading"
              className="font-display font-extrabold text-2xl lg:text-[30px] tracking-[-0.02em] text-text-primary"
            >
              <MaskedSlideUpText>FAQ Singkat Gaslyskills</MaskedSlideUpText>
            </h2>
          </div>

          <div className="space-y-2.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-surface border border-border-subtle overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full min-h-[52px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-bg-soft/50 transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-bold text-text-primary leading-snug">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-text-helper shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-accent-stroke' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-text-secondary leading-relaxed border-t border-border-subtle/60 pt-3">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Changelog Ekosistem (5 kolom) */}
        <div className="lg:col-span-5 rounded-3xl bg-surface border border-border-subtle p-6 space-y-5 saas-card">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-accent-lavender/35 text-accent-lavender-stroke inline-flex items-center justify-center shrink-0">
                <History className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display font-extrabold text-base text-text-primary">
                  Pembaruan Ekosistem
                </h3>
                <p className="text-[11px] text-text-helper">Dirawat aktif mengikuti update AI</p>
              </div>
            </div>
            <span className="font-mono text-[10px] font-bold px-2.5 py-1 rounded-full bg-accent-mint text-on-accent-mint">
              Aktif
            </span>
          </div>

          <ol className="space-y-4 relative before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-border-subtle">
            {CHANGELOG_ITEMS.map((log) => (
              <li key={log.version} className="relative pl-7 space-y-1">
                <span
                  aria-hidden="true"
                  className="absolute left-1.5 top-1.5 w-2.5 h-2.5 rounded-full bg-accent-tangerine ring-4 ring-surface"
                />
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-extrabold text-text-primary">
                    {log.version}
                  </span>
                  <span className="font-mono text-[10.5px] text-text-helper">{log.date}</span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">{log.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
};
