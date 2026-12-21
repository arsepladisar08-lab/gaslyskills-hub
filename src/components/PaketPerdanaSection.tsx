import React from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Store
} from 'lucide-react';
import { buildJasaWhatsappUrl } from '../lib/defaultSiteConfig';
import { MaskedSlideUpText, RiseSquiggleText, ScrollRevealBlock } from './MotionEffects';

interface PaketPerdanaSectionProps {
  compact?: boolean;
}

const PACKAGES = [
  {
    id: 'landing-page',
    badge: 'Paling Cepat',
    badgeClass: 'bg-accent-cream text-on-accent-cream',
    title: 'Landing Page UMKM',
    price: 'Rp 200.000',
    priceNote: 'Mulai dari · Harga Perdana',
    eta: 'Estimasi 2–3 jam kerja',
    icon: Store,
    desc: 'Cocok untuk profil usaha, katalog produk, atau halaman promosi siap sebar ke WhatsApp dan bio media sosial.',
    features: [
      '1 halaman dari template siap pakai Gaslyskills',
      'Ganti logo, warna brand, teks, dan foto produk Anda',
      'Tombol pesan langsung ke WhatsApp usaha',
      'Termasuk 1x revisi minor (teks & warna)'
    ],
    ctaLabel: 'Pesan Landing Page',
    waTopic: 'Paket Perdana Landing Page UMKM (Mulai Rp 200rb)',
    highlighted: false
  },
  {
    id: 'webapp-standar',
    badge: 'Paling Populer',
    badgeClass: 'bg-accent-tangerine text-on-accent-tangerine',
    title: 'WebApp Standar Katalog',
    price: 'Rp 350.000',
    priceNote: 'Mulai dari · Harga Perdana',
    eta: 'Estimasi 3–5 jam kerja',
    icon: Layers,
    desc: 'Pilih dari 13 WebApp operasional katalog kami (kasir, absensi, stok, atau portal) dan langsung pakai untuk tim Anda.',
    features: [
      'Basis dari salah satu WebApp siap pakai di Galeri',
      'Branding nama usaha/instansi & sambung ke Google Sheets Anda',
      'Hosting HTTPS gratis siap dibuka di HP dan laptop',
      'Termasuk 1x revisi minor & panduan singkat pemakaian'
    ],
    ctaLabel: 'Pesan WebApp Standar',
    waTopic: 'Paket Perdana WebApp Standar Katalog (Mulai Rp 350rb)',
    highlighted: true
  }
];

export const PaketPerdanaSection: React.FC<PaketPerdanaSectionProps> = ({ compact = false }) => {
  return (
    <section
      id="paket-perdana-section"
      aria-labelledby="paket-perdana-heading"
      className={`max-w-6xl mx-auto px-4 lg:px-6 ${compact ? 'py-6 lg:py-8' : 'py-10 lg:py-14'}`}
    >
      <ScrollRevealBlock>
        <div className="rounded-3xl section-tint-warm border border-border-subtle p-6 sm:p-8 lg:p-10 space-y-7">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <RiseSquiggleText className="font-eyebrow italic text-sm text-accent-stroke">
                Jasa Terima Beres UMKM
              </RiseSquiggleText>
              <h2
                id="paket-perdana-heading"
                className="font-display font-extrabold text-2xl sm:text-3xl text-text-primary tracking-[-0.025em] leading-tight"
              >
                <MaskedSlideUpText>
                  Tidak Sempat Bikin Sendiri? Pakai Paket Perdana
                </MaskedSlideUpText>
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                Khusus 10 UMKM atau instansi pertama yang ingin langsung punya Landing Page atau
                WebApp siap pakai dengan biaya terjangkau. Kebutuhan fitur custom di luar standar
                didiskusikan langsung lewat chat.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start md:self-auto px-3.5 py-1.5 rounded-full bg-surface border border-border-subtle text-xs font-bold text-text-primary shrink-0 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-accent-stroke" aria-hidden="true" />
              <span>Kuota Terbatas: 10 Slot Perdana</span>
            </div>
          </div>

          {/* 2 Paket Standar */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
            {PACKAGES.map((pkg) => {
              const Icon = pkg.icon;
              return (
                <article
                  key={pkg.id}
                  className={`rounded-2xl bg-surface p-6 flex flex-col justify-between gap-5 saas-card border ${
                    pkg.highlighted
                      ? 'border-accent-tangerine/70 ring-1 ring-accent-tangerine/20 shadow-md'
                      : 'border-border-subtle'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${pkg.badgeClass}`}
                      >
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{pkg.badge}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-text-helper">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{pkg.eta}</span>
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-display font-extrabold text-xl text-text-primary">
                        {pkg.title}
                      </h3>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display font-extrabold text-2xl sm:text-3xl text-accent-stroke tabular-nums">
                          {pkg.price}
                        </span>
                        <span className="text-xs font-semibold text-text-helper">
                          {pkg.priceNote}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {pkg.desc}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {pkg.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-text-primary"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-status-success-text shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={buildJasaWhatsappUrl(pkg.waTopic)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full text-sm font-bold transition-colors shadow-sm ${
                      pkg.highlighted
                        ? 'bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover'
                        : 'bg-badge-dark text-on-badge-dark hover:opacity-90'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{pkg.ctaLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>

          {/* Strip Custom + Syarat Transparan */}
          <div className="rounded-2xl bg-surface/90 border border-border-subtle p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-text-primary">
                <ShieldCheck className="w-4 h-4 text-status-success-text shrink-0" aria-hidden="true" />
                <span>Ketentuan Paket Perdana &amp; Custom Fitur:</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-text-secondary">
                <span>• DP 50% di awal</span>
                <span>• Teks &amp; foto dari klien</span>
                <span>• Domain berbayar terpisah</span>
                <span>• Bersedia memberi testimoni &amp; izin portofolio</span>
              </div>
            </div>

            <a
              href={buildJasaWhatsappUrl('Diskusi Custom WebApp / Fitur Khusus')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full border border-border-subtle bg-bg-soft hover:border-accent-tangerine text-xs sm:text-sm font-bold text-text-primary shrink-0 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-accent-stroke" aria-hidden="true" />
              <span>Diskusi Fitur Custom via WhatsApp</span>
            </a>
          </div>
        </div>
      </ScrollRevealBlock>
    </section>
  );
};
