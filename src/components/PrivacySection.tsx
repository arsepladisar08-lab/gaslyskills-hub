import React from 'react';

export const PrivacySection: React.FC = () => {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <article
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        className="rounded-2xl border p-6 sm:p-8 space-y-4"
      >
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Kebijakan Privasi — Gaslyskills Hub</h1>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Gaslyskills Hub mengumpulkan informasi dasar akun Google (nama dan alamat email) hanya saat Anda memilih masuk sebagai Member untuk menyimpan favorit, mendaftar webinar, dan mengakses konten eksklusif.
        </p>
        <h2 className="text-base font-bold pt-2">Penggunaan &amp; Penyimpanan Data</h2>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Data akun dan preferensi Anda disimpan secara aman di Supabase (region Singapura) dengan perlindungan Row Level Security (RLS), serta disinkronkan secara terbatas ke Google Sheets internal pengelola untuk keperluan rekap peserta webinar. Kami tidak menjual atau membagikan data pribadi Anda kepada pihak ketiga di luar ekosistem Gaslyskills.
        </p>
      </article>
    </section>
  );
};
