import React from 'react';
import { ActiveTab, MemberProfile } from '../types/hub';
import { BrandLogo } from './BrandLogo';
import { TELEGRAM_PUBLIC_URL } from '../lib/defaultSiteConfig';

interface FooterSectionProps {
  activeTab: ActiveTab;
  user: MemberProfile | null;
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenCommandPalette: () => void;
  onOpenShortcuts: () => void;
}

const TelegramIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M21.944 4.667a1.5 1.5 0 0 0-1.6-.255L3.13 11.46a1.45 1.45 0 0 0 .088 2.712l4.26 1.464 1.612 5.06a1.1 1.1 0 0 0 1.84.42l2.45-2.502 4.355 3.195a1.5 1.5 0 0 0 2.345-.906l2.31-14.69a1.5 1.5 0 0 0-.446-1.546ZM18.42 7.89l-7.95 7.21a.6.6 0 0 0-.183.33l-.45 2.41-.995-3.123a.6.6 0 0 1 .258-.696l9.02-5.73c.35-.222.642.26.3.599Z" />
  </svg>
);

const XSocialIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M6.94 8.5a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44ZM5.4 9.96h3.08V19.5H5.4V9.96Zm5.01 0h2.95v1.31h.04c.41-.78 1.42-1.6 2.92-1.6 3.12 0 3.7 2.05 3.7 4.72v5.11h-3.08v-4.53c0-1.08-.02-2.47-1.5-2.47-1.51 0-1.74 1.18-1.74 2.39v4.61h-3.08V9.96Z" />
  </svg>
);

export const FooterSection: React.FC<FooterSectionProps> = ({
  activeTab,
  user,
  onNavigateTab,
  onOpenCommandPalette,
  onOpenShortcuts
}) => {
  const handleScrollToWorkflow = () => {
    if (activeTab !== 'beranda') {
      onNavigateTab('beranda');
      window.setTimeout(() => {
        document.getElementById('alur-kerja-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 140);
      return;
    }
    document.getElementById('alur-kerja-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      data-mascot-anchor="footer"
      data-mascot-side="left"
      className="relative bg-surface dark:bg-bg-base border-t border-border-subtle/75 overflow-x-clip transition-colors duration-200"
    >
      {/* Main Structured Footer Body */}
      <div className="max-w-6xl mx-auto px-4 lg:px-6">
        {/* Row 1: Brand Wordmark + Social Media Icons */}
        <div className="pt-10 sm:pt-12 pb-6 sm:pb-7 border-b border-border-subtle/75 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigateTab('beranda')}
            className="inline-flex items-center gap-2.5 w-fit text-left group"
          >
            <BrandLogo
              size={28}
              className="rounded-lg shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <span className="font-display font-extrabold text-xl sm:text-[23px] tracking-[-0.045em] text-text-primary leading-none">
              gaslyskills
              <span className="text-[11px] font-bold text-text-helper align-super ml-0.5">
                .hub
              </span>
            </span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-text-secondary whitespace-nowrap">
              Social Media
            </span>
            <div className="flex items-center gap-2">
              <a
                href="https://x.com/gaslyskills"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gaslyskills di X"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-[10px] border border-border-subtle bg-surface hover:bg-bg-soft hover:border-text-helper/45 text-text-secondary hover:text-text-primary transition-colors inline-flex items-center justify-center"
              >
                <XSocialIcon />
              </a>
              <a
                href="https://instagram.com/gaslyskills"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gaslyskills di Instagram"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-[10px] border border-border-subtle bg-surface hover:bg-bg-soft hover:border-text-helper/45 text-text-secondary hover:text-text-primary transition-colors inline-flex items-center justify-center"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://linkedin.com/company/gaslyskills"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gaslyskills di LinkedIn"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-[10px] border border-border-subtle bg-surface hover:bg-bg-soft hover:border-text-helper/45 text-text-secondary hover:text-text-primary transition-colors inline-flex items-center justify-center"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Row 2: Reach Out Card (Left) + 3 Navigation Columns (Right) */}
        <div className="pt-8 sm:pt-10 pb-8 sm:pb-12 flex flex-col md:flex-row md:items-start justify-between gap-10 lg:gap-16">
          {/* Left: Reach Out / Telegram Contact Card */}
          <div className="w-full md:w-[300px] lg:w-[320px] shrink-0 space-y-3">
            <p className="text-xs font-bold text-text-primary tracking-[-0.01em]">
              Hubungi kami
            </p>
            <a
              href={TELEGRAM_PUBLIC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-[#EEF7FF] dark:bg-[#24A1DE]/12 border border-[#D4E9FC] dark:border-[#38BDF8]/25 hover:border-[#7CC4FA] dark:hover:border-[#38BDF8]/50 hover:shadow-[0_10px_24px_-12px_rgba(36,161,222,0.35)] transition-all duration-200"
            >
              <span className="w-10 h-10 rounded-full bg-[#24A1DE] text-white inline-flex items-center justify-center shrink-0 shadow-[0_6px_14px_-4px_rgba(36,161,222,0.55)] transition-transform duration-200 group-hover:scale-105">
                <TelegramIcon className="w-5 h-5 -ml-0.5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-bold text-[#14263C] dark:text-text-primary leading-snug">
                  Grup Telegram Gasly Public
                </span>
                <span className="block text-[11px] sm:text-xs text-[#4B6B8A] dark:text-text-secondary mt-0.5 leading-snug">
                  Diskusi terbuka, inspirasi WebApp &amp; info webinar
                </span>
              </span>
            </a>
          </div>

          {/* Right: 3 Structured Link Columns */}
          <nav
            aria-label="Navigasi footer"
            className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-8 lg:gap-x-14 flex-1 md:max-w-[540px]"
          >
            {/* Column 1: Ekosistem */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-text-primary tracking-[-0.01em]">Ekosistem</p>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('galeri')}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Galeri WebApps
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('panduan')}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Panduan &amp; UI Kit
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('webinar')}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Webinar Komunitas
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Eksplorasi */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-text-primary tracking-[-0.01em]">Eksplorasi</p>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={handleScrollToWorkflow}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Alur Kerja
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('member')}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Area Member
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCommandPalette}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Pencarian Cepat
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Bantuan */}
            <div className="col-span-2 sm:col-span-1 space-y-3">
              <p className="text-xs font-bold text-text-primary tracking-[-0.01em]">Bantuan</p>
              <ul className="flex flex-wrap sm:block gap-x-6 gap-y-2 sm:space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={onOpenShortcuts}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Pintasan Keyboard
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('privacy')}
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    Kebijakan Privasi
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigateTab(
                        user ? (user.role === 'ADMIN' ? 'admin' : 'member') : 'masuk'
                      )
                    }
                    className="text-[13px] text-text-secondary hover:text-text-primary transition-colors py-1 text-left whitespace-nowrap"
                  >
                    {user ? (user.role === 'ADMIN' ? 'Panel Admin' : 'Profil Member') : 'Masuk Akun'}
                  </button>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Row 3: Oversized Soft-Faded Brand Wordmark */}
        <div
          aria-hidden="true"
          className="pt-3 pb-2 sm:pt-5 sm:pb-3 select-none pointer-events-none overflow-hidden text-center"
        >
          <p className="font-display font-extrabold tracking-[-0.05em] leading-[0.92] text-[clamp(3.1rem,15.2vw,11rem)] bg-gradient-to-b from-[#18181B]/[0.20] via-[#18181B]/[0.10] to-[#18181B]/[0.015] dark:from-white/[0.16] dark:via-white/[0.07] dark:to-white/[0.01] bg-clip-text text-transparent whitespace-nowrap">
            gaslyskills
          </p>
        </div>

        {/* Row 4: Bottom Legal & Colophon Bar */}
        <div className="border-t border-border-subtle/70 pt-5 pb-8 lg:pb-10 flex items-center justify-center sm:justify-start text-[11px] sm:text-xs text-text-helper">
          <span>© {currentYear} Gaslyskills Hub. Seluruh hak cipta dilindungi.</span>
        </div>
      </div>
    </footer>
  );
};
