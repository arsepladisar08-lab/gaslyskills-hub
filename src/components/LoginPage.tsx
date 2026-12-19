import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Loader2,
  ShieldCheck,
  Info
} from 'lucide-react';
import { ActiveTab, MemberProfile } from '../types/hub';
import { BrandLogo } from './BrandLogo';
import { MEMBER_JOIN_URL } from '../lib/defaultSiteConfig';

interface LoginPageProps {
  user: MemberProfile | null;
  isLiveSupabase: boolean;
  onGoogleLogin: () => Promise<void> | void;
  onNavigateTab: (tab: ActiveTab) => void;
  visualImageUrl?: string;
}

const LOGIN_BENEFITS = [
  {
    title: 'Sinkron Favorit Lintas Perangkat',
    desc: 'Simpan katalog WebApps dan panduan UI Kit favorit di satu akun.'
  },
  {
    title: 'Daftar Webinar & Ruang Tonton 1-Klik',
    desc: 'Pendaftaran otomatis masuk daftar hadir serta akses arsip rekaman.'
  },
  {
    title: 'Panduan Teknis Eksklusif Member',
    desc: 'Buka komponen UI Kit lengkap, resep Apps Script, dan arsitektur Supabase.'
  }
];

export const LoginPage: React.FC<LoginPageProps> = ({
  user,
  isLiveSupabase,
  onGoogleLogin,
  onNavigateTab,
  visualImageUrl
}) => {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitLogin = async () => {
    setSubmitting(true);
    try {
      await onGoogleLogin();
    } finally {
      setSubmitting(false);
    }
  };

  const heroSrc = visualImageUrl?.trim() || '/covers/login-visual.jpg';

  return (
    <section
      aria-labelledby="login-page-title"
      className="min-h-[calc(100vh-4rem)] w-full grid grid-cols-1 lg:grid-cols-2 bg-bg-base"
    >
      {/* Sisi Kiri: Detail Login Bersih Tanpa Frame */}
      <div className="order-2 lg:order-1 flex flex-col justify-between px-6 sm:px-12 lg:px-16 xl:px-24 py-10 lg:py-14">
        <div>
          <button
            type="button"
            onClick={() => onNavigateTab('beranda')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-text-helper hover:text-text-primary transition-colors min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md mx-auto lg:mx-0 my-10 space-y-8"
        >
          {/* Identitas & Tajuk */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <BrandLogo size={38} className="rounded-xl" />
              <span className="font-eyebrow italic text-base text-accent-stroke">
                Akses Ekosistem Gaslyskills
              </span>
            </div>

            <div className="space-y-2">
              <h1
                id="login-page-title"
                className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.025em] text-text-primary leading-tight"
              >
                {user ? `Halo, ${user.full_name.split(' ')[0]}` : 'Masuk ke Gaslyskills.hub'}
              </h1>
              <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                {user
                  ? 'Sesi Anda sudah aktif. Lanjutkan langsung ke ruang Member atau jelajahi katalog WebApps.'
                  : 'Satu akun Google untuk menyinkronkan favorit, mengakses panduan Member, dan menonton rekaman webinar.'}
              </p>
            </div>
          </div>

          {/* Aksi Utama (Tanpa Frame Kartu) */}
          {user ? (
            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigateTab('member')}
                className="w-full min-h-[48px] px-6 rounded-xl bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Buka Ruang Member</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('beranda')}
                className="w-full min-h-[46px] px-6 rounded-xl text-sm font-semibold text-text-secondary hover:text-text-primary hover:bg-bg-soft/70 transition-colors"
              >
                Kembali ke Beranda
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                disabled={submitting}
                onClick={() => void handleSubmitLogin()}
                className="w-full min-h-[50px] px-6 rounded-xl bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover disabled:opacity-70 text-sm font-bold inline-flex items-center justify-center gap-2.5 transition-colors"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M21.35 11.1h-9.18v2.92h5.27c-.23 1.24-.92 2.29-1.97 2.99v2.48h3.18c1.86-1.71 2.94-4.23 2.94-7.21 0-.4-.04-.79-.1-1.18h-.14z"
                    />
                    <path
                      fill="currentColor"
                      d="M12.17 22c2.66 0 4.89-.88 6.52-2.39l-3.18-2.48c-.88.59-2.01.94-3.34.94-2.57 0-4.75-1.74-5.53-4.08H3.36v2.56C4.98 19.78 8.31 22 12.17 22z"
                    />
                    <path
                      fill="currentColor"
                      d="M6.64 13.99a5.88 5.88 0 0 1 0-3.98V7.45H3.36a9.99 9.99 0 0 0 0 9.1l3.28-2.56z"
                    />
                    <path
                      fill="currentColor"
                      d="M12.17 5.93c1.45 0 2.75.5 3.77 1.48l2.83-2.83C17.05 2.99 14.82 2 12.17 2 8.31 2 4.98 4.22 3.36 7.45l3.28 2.56c.78-2.34 2.96-4.08 5.53-4.08z"
                    />
                  </svg>
                )}
                <span>
                  {submitting
                    ? 'Menghubungkan...'
                    : isLiveSupabase
                      ? 'Lanjutkan dengan Google'
                      : 'Masuk Mode Pratinjau'}
                </span>
              </motion.button>

              {!isLiveSupabase && (
                <p className="text-xs text-text-helper flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-accent-stroke shrink-0" aria-hidden="true" />
                  <span>
                    Mode pratinjau lokal aktif: masuk instan sebagai akun demo Member Aktif.
                  </span>
                </p>
              )}

              <div className="rounded-xl bg-bg-soft/80 border border-border-subtle/80 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="text-xs text-text-secondary leading-snug">
                  <span className="font-bold text-text-primary block">Belum berstatus Member Aktif?</span>
                  <span>Daftar keanggotaan resmi di lynk.id/levelupmedia untuk membuka seluruh akses.</span>
                </div>
                <a
                  href={MEMBER_JOIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-surface border border-border-subtle hover:border-accent-tangerine text-xs font-bold text-text-primary shrink-0 transition-colors"
                >
                  <span>Gabung Member</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          {/* Pemisah Tipis + Daftar Manfaat Tanpa Frame */}
          <div className="pt-6 border-t border-border-subtle/70 space-y-4">
            {LOGIN_BENEFITS.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <CheckCircle2
                  className="w-4 h-4 text-status-success-text shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-text-primary leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-text-helper leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Catatan Keamanan Bawah */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 text-[11px] text-text-helper">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-status-success-text" aria-hidden="true" />
            <span>Diamankan Supabase Auth &amp; PostgreSQL RLS</span>
          </span>
          <button
            type="button"
            onClick={() => onNavigateTab('privacy')}
            className="hover:text-text-primary hover:underline transition-colors"
          >
            Kebijakan Privasi
          </button>
        </div>
      </div>

      {/* Sisi Kanan: Visual Editorial Full-Bleed */}
      <div className="order-1 lg:order-2 relative min-h-[240px] sm:min-h-[300px] lg:min-h-full overflow-hidden bg-bg-soft">
        <img
          src={heroSrc}
          alt="Ilustrasi ruang kerja digital Gaslyskills.hub"
          width={1200}
          height={900}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1F222E]/70 via-[#1F222E]/15 to-transparent"
        />
        <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-10 lg:p-12">
          <div className="max-w-sm space-y-1.5 text-[#F1EFEA]">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F8C99E]">
              Gaslyskills.hub
            </p>
            <p className="font-display font-bold text-lg sm:text-xl leading-snug">
              Bangun WebApps modern dengan alur kerja terstruktur, cepat, dan siap produksi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
