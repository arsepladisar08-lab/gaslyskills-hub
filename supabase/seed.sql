-- GASLYSKILLS HUB — STARTER SEED DATA (supabase/seed.sql)
-- Jalankan 1 kali di Supabase SQL Editor agar tabel langsung terisi data contoh komunitas.
-- Aman dijalankan berulang kali (idempoten via ON CONFLICT DO NOTHING).

insert into public.apps_showcase (slug, title, summary, description_md, category, badge_type, app_url, thumbnail_url, is_featured, is_published)
values
  (
    'kasir-umkm-gasly',
    'Kasir UMKM & Stok Harian',
    'Aplikasi kasir mobile-first dengan pencatatan transaksi cepat, potong stok otomatis, dan struk WhatsApp.',
    E'### Ringkasan Aplikasi\nDibangun menggunakan **gasly-prd** dan **gasly-ui** dengan preset `warm-friendly`. Seluruh mutasi stok memakai `DELTA_LOCK_ONLY` agar transaksi kasir bersamaan tidak pernah bentrok.\n\n### Fitur Utama\n- Pencarian produk cepat & keranjang mobile\n- Pemotongan stok otomatis saat checkout\n- Rekap omzet harian langsung ke Google Sheets',
    'Kasir & UMKM',
    'PUBLIC',
    'https://gaslyskills.example.com/demo/kasir-umkm',
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
    true,
    true
  ),
  (
    'inventaris-gudang-qr',
    'Inventaris Gudang & Mutasi Barang',
    'Pantau barang masuk/keluar, ambang batas stok menipis, dan audit log per staf dalam satu tampilan padat.',
    E'### Ringkasan Aplikasi\nMenggunakan preset `dense-dashboard` untuk keterbacaan tabel tinggi di layar desktop maupun kartu ringkas di ponsel.\n\n### Fitur Utama\n- Pemisahan mutasi `IN` dan `OUT` dengan `LockService`\n- Unggah foto bukti surat jalan ke Google Drive\n- Ekspor laporan bulanan CSV siap cetak',
    'Inventaris',
    'PUBLIC',
    'https://gaslyskills.example.com/demo/inventaris-gudang',
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    false,
    true
  ),
  (
    'reservasi-klinik-jadwal',
    'Reservasi Klinik & Antrean Pasien',
    'Halaman booking publik untuk pasien dengan nomor antrean unik dan panel petugas terproteksi PIN.',
    E'### Ringkasan Aplikasi\nMenggunakan profil akses `P3` (`public-plus-admin`) dengan `tracking_token` anti-enumerasi agar pasien bisa memantau status antrean secara aman.\n\n### Fitur Utama\n- Booking slot jadwal mandiri dari ponsel\n- Cek status antrean dengan token unik\n- Panel admin konfirmasi & reschedule',
    'CRM & Layanan',
    'MEMBER',
    'https://gaslyskills.example.com/demo/reservasi-klinik',
    'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    false,
    true
  ),
  (
    'dashboard-reimburse-tim',
    'Dashboard Reimburse & Klaim Tim',
    'Pengajuan klaim pengeluaran tim lengkap dengan unggah foto struk privat dan alur persetujuan manajer.',
    E'### Ringkasan Aplikasi\nBukti struk diklasifikasikan sebagai `CONFIDENTIAL` dan otomatis disimpan di folder Google Drive privat (Gate U-10).\n\n### Fitur Utama\n- Kompresi foto struk otomatis di browser (~1 MB)\n- Persetujuan berjenjang dengan Step-Up PIN 6 digit\n- Ringkasan total klaim per departemen',
    'Produktivitas',
    'MEMBER',
    'https://gaslyskills.example.com/demo/reimburse-tim',
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
    false,
    true
  ),
  (
    'katalog-preorder-umkm',
    'Katalog Pre-Order & Cek Status',
    'Etalase produk pre-order dengan keranjang sederhana, unggah bukti transfer, dan lacak pesanan publik.',
    E'### Ringkasan Aplikasi\nDirancang untuk pelaku usaha kuliner atau konveksi yang membutuhkan etalase cepat di Cloudflare Workers dengan rekap otomatis ke Google Sheets.',
    'Kasir & UMKM',
    'PUBLIC',
    'https://gaslyskills.example.com/demo/katalog-po',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    false,
    true
  ),
  (
    'crm-prospek-kecil',
    'CRM Prospek & Follow-Up Penjualan',
    'Pelacakan prospek harian tim sales dengan filter status penawaran dan catatan tindak lanjut.',
    E'### Ringkasan Aplikasi\nMemudahkan tim kecil mengelola prospek dari tahap kontak awal hingga closing tanpa biaya langganan CRM mahal.',
    'CRM & Layanan',
    'PUBLIC',
    'https://gaslyskills.example.com/demo/crm-prospek',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    false,
    true
  )
on conflict (slug) do nothing;

insert into public.guides (slug, title, excerpt, content_md, guide_type, category, access_level, reading_time_min, is_published)
values
  (
    'alur-kerja-gasly-dari-ide-ke-produksi',
    'Alur Kerja Lengkap Gaslyskills: Dari Ide Mentah ke WebApp Produksi',
    'Pelajari urutan pemakaian gasly-start, gasly-prd, gasly-prd-to-uiux, hingga deploy ke Cloudflare Workers tanpa kode yang saling bertabrakan.',
    E'## 1. Mulai dengan @gasly-start\nSelalu awali proyek baru dengan `@gasly-start` agar AI memetakan kebutuhan Anda ke skill yang tepat.\n\n## 2. Kunci Spesifikasi di @gasly-prd\nTentukan profil akses (`P1`–`P4`), struktur tabel, dan preset visual.\n\n```text\n@gasly-prd Saya ingin membuat aplikasi [jenis aplikasi] untuk [target pengguna].\nFitur inti: [daftar 3 fitur utama].\n```\n\n## 3. Pisahkan Jalur Baca & Tulis\nGunakan pola `TIER_3_HYBRID_SAAS` (Supabase + Google Sheets Outbox) untuk kecepatan di bawah 1,5 detik.',
    'guide',
    'Mulai Cepat',
    'public',
    5,
    true
  ),
  (
    'tips-performa-query-supabase-dan-swr',
    'Tips & Trik: Memuat Daftar Data di Bawah 100 ms dengan Selective Columns',
    'Hindari SELECT * pada halaman daftar. Ambil hanya kolom ringkas kartu dan gabungkan dengan cache TanStack Query.',
    E'## Kenapa Daftar Terasa Lambat?\nKesalahan paling umum adalah memuat kolom artikel panjang (`content_md` atau `description_md`) saat menampilkan daftar kartu.\n\n## Pola Kueri Ringkas\n```typescript\nconst qs = new URLSearchParams({\n  select: "id,slug,title,summary,category,badge_type,app_url,thumbnail_url",\n  is_published: "eq.true"\n});\n```',
    'tip',
    'Performa',
    'public',
    3,
    true
  ),
  (
    'pola-webhook-supabase-ke-google-sheets',
    'Panduan Eksklusif: Jembatan Outbox Sync Supabase ke Google Sheets (GAS /exec)',
    'Cara aman meneruskan pendaftaran webinar dan member baru ke Google Sheets secara asinkron dengan WEBHOOK_SHARED_SECRET dan LockService.',
    E'## 1. Prinsip Outbox Asinkron\nBrowser publik tidak pernah memanggil URL `/exec` Google Apps Script secara langsung. Semua tulis cepat masuk ke PostgreSQL Supabase terlebih dahulu.\n\n## 2. Header & Validasi Secret\n```bash\nsupabase secrets set GAS_BRIDGE_URL="https://script.google.com/macros/s/.../exec" WEBHOOK_SHARED_SECRET="secret-acak-anda"\n```',
    'guide',
    'Integrasi',
    'member',
    6,
    true
  ),
  (
    'skill-ponytail-lazy-senior-dev-mode',
    'Skill Ponytail: Mode Lazy Senior Dev Anti Over-Engineering',
    'Panduan penggunaan skill Ponytail (.agents/skills/ponytail/SKILL.md) untuk menghasilkan perubahan kode paling ringkas, tuntas, dan bebas bloat.',
    E'## Apa itu Skill Ponytail?\nSkill **Ponytail** mengaktifkan mode *lazy senior developer*: menyelesaikan seluruh masalah dengan perubahan kode paling minimal yang tuntas, tanpa abstraksi atau boilerplate berlebih.\n\n## 3 Level Aktivasi\nGunakan perintah `/ponytail lite`, `/ponytail full` (default), atau `/ponytail ultra`.\n\n```text\n/ponytail full\nPerbaiki bug dengan diff paling singkat tanpa menambah dependensi baru.\n```',
    'tip',
    'AI Skills',
    'public',
    3,
    true
  )
on conflict (slug) do nothing;

insert into public.webinars (slug, title, summary, speaker_name, scheduled_at, duration_min, status, recording_url)
values
  (
    'webinar-arsitektur-hybrid-umkm',
    'Membangun Kasir UMKM Real-Time dengan Supabase & Google Sheets',
    'Sesi bedah langsung arsitektur Hybrid Tier 3: kecepatan query di bawah 100 ms di Supabase dengan rekap otomatis ke Google Sheets.',
    'Tim Inti Gaslyskills',
    '2026-12-22T19:30:00+07:00',
    75,
    'upcoming',
    null
  ),
  (
    'webinar-audit-ui-mobile-first',
    'Audit Antarmuka Mobile-First & Kontras Warna Sebelum Rilis',
    'Praktik langsung merapikan kartu mobile, target sentuh 44px, dan transisi mode gelap pastel sebelum deploy ke Cloudflare Workers.',
    'Tim Inti Gaslyskills',
    '2026-12-29T19:30:00+07:00',
    60,
    'upcoming',
    null
  ),
  (
    'arsip-webinar-gasly-workflow',
    'Rekaman Sesi: Dari Ide Mentah ke Aplikasi Siap Pakai dalam 1 Hari',
    'Rekaman penuh alur kerja end-to-end mulai dari penyusunan kontrak, ekspor desain Stitch, hingga rilis produksi.',
    'Tim Inti Gaslyskills',
    '2026-12-05T19:30:00+07:00',
    90,
    'completed',
    'https://gaslyskills.example.com/recordings/gasly-workflow'
  )
on conflict (slug) do nothing;
