import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const PrivacySection: React.FC = () => {
  return (
    <section className="max-w-3xl mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-10">
      <div className="bg-surface border border-border-subtle rounded-2xl p-6 lg:p-8 space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-sage text-on-accent-sage text-xs font-bold">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          Kebijakan Privasi &amp; OAuth
        </div>

        <h1 className="font-display font-extrabold text-2xl lg:text-3xl text-text-primary">
          Kebijakan Privasi Gaslyskills.hub
        </h1>

        <div className="space-y-4 text-sm text-text-secondary leading-relaxed">
          <p>
            Gaslyskills.hub menggunakan autentikasi <strong>Google Sign-In</strong> melalui Supabase
            Auth semata-mata untuk mengidentifikasi profil member, menyimpan daftar WebApp &amp;
            panduan favorit, serta mencatat pendaftaran webinar komunitas.
          </p>
          <p>
            Data yang disimpan terbatas pada nama tampilan, alamat email akun Google, status
            keanggotaan (<code className="font-mono">ACTIVE</code> /{' '}
            <code className="font-mono">PENDING</code>), daftar favorit, dan riwayat pendaftaran
            webinar. Seluruh akses baris data dilindungi oleh{' '}
            <strong>Row Level Security (RLS)</strong> pada PostgreSQL.
          </p>
          <p>
            Rekap pendaftaran webinar dan profil member disinkronkan secara asinkron ke Google
            Sheets operasional internal milik pengelola melalui jalur webhook terautentikasi dan
            tidak pernah dibagikan kepada pihak ketiga komersial.
          </p>
          <p>
            Untuk permintaan penghapusan akun atau data pribadi, hubungi pengelola komunitas
            Gaslyskills melalui kanal resmi.
          </p>
        </div>
      </div>
    </section>
  );
};
