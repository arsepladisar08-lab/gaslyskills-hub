import React from 'react';
import { Database, KeyRound, MailCheck, ShieldCheck, Trash2 } from 'lucide-react';

export const PrivacySection: React.FC = () => {
  const pillars = [
    {
      icon: KeyRound,
      title: 'Autentikasi Google Sign-In',
      body: 'Gaslyskills.hub menggunakan Google OAuth melalui Supabase Auth semata-mata untuk mengidentifikasi profil member, menyimpan WebApp & panduan favorit, serta mencatat pendaftaran webinar komunitas.'
    },
    {
      icon: Database,
      title: 'Penyimpanan Minimal & RLS PostgreSQL',
      body: 'Data yang disimpan terbatas pada nama tampilan, alamat email Google, status keanggotaan (ACTIVE / PENDING), daftar favorit, dan riwayat webinar. Seluruh akses baris data dilindungi Row Level Security (RLS).'
    },
    {
      icon: MailCheck,
      title: 'Sinkronisasi Internal Google Sheets',
      body: 'Rekap pendaftaran webinar dan profil member disinkronkan secara asinkron ke Google Sheets operasional internal pengelola melalui webhook terautentikasi dan tidak dibagikan ke pihak ketiga komersial.'
    },
    {
      icon: Trash2,
      title: 'Hak Penghapusan Akun & Data',
      body: 'Untuk permintaan penghapusan akun, pencabutan sesi, atau penghapusan data pribadi secara permanen, silakan hubungi pengelola komunitas Gaslyskills melalui kanal resmi.'
    }
  ];

  return (
    <section className="max-w-4xl mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-12">
      <div className="bg-surface border border-border-subtle rounded-2xl overflow-hidden saas-card">
        <div className="h-2 bg-gradient-to-r from-accent-sage via-accent-cream to-accent-tangerine" />
        <div className="p-6 lg:p-8 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-sage text-on-accent-sage text-xs font-bold">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Kebijakan Privasi &amp; Keamanan OAuth
            </div>
            <h1 className="font-display font-extrabold text-2xl lg:text-3xl text-text-primary">
              Kebijakan Privasi Gaslyskills.hub
            </h1>
            <p className="text-sm text-text-secondary max-w-2xl">
              Transparansi pengelolaan data akun member, isolasi baris data di database, dan jalur
              sinkronisasi ekosistem Gaslyskills.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-xl border border-border-subtle bg-bg-soft/60 p-5 space-y-2"
                >
                  <div className="w-9 h-9 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-accent-stroke shadow-sm">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h2 className="font-display font-bold text-base text-text-primary">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {item.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
