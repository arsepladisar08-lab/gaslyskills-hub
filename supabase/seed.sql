-- GASLYSKILLS HUB — STARTER SEED DATA (supabase/seed.sql)
-- Jalankan 1 kali di Supabase SQL Editor agar tabel langsung terisi data contoh komunitas.
-- Aman dijalankan berulang kali (idempoten via ON CONFLICT DO NOTHING).

insert into public.apps_showcase (slug, title, summary, description_md, category, badge_type, app_url, thumbnail_url, is_featured, is_published)
values
  (
    'sakuruma',
    'Sakuruma — Ruang Keuangan Pribadi & Keluarga',
    'Tenang bareng, tercatat rapi di rumah sendiri. PWA pencatatan kas rumah, dompet pribadi, dan scan struk otomatis berbasis Gemini AI.',
    E'### Ringkasan Aplikasi
**Sakuruma (v2.7.0)** adalah aplikasi PWA pencatatan keuangan pribadi dan keluarga serumah dengan pendekatan hangat dan privat.

### Fitur Utama
- Kas Rumah & Dompet Pribadi
- Scan Struk otomatis menggunakan Gemini AI
- Perawatan aset, kalender pengingat, ruang obrolan Berdua, serta backup privat 1-klik ke Google Drive',
    'Keuangan & UMKM',
    'PUBLIC',
    'https://sakuruma.levelupmedia.workers.dev',
    '/covers/gaslyskills-catalog-default.jpg',
    true,
    true
  ),
  (
    'hikmahku-hub',
    'Hikmahku Hub — Creative & Technology Workspace',
    'Fokus berkarya, alur rapi terjaga. Workspace internal tim multimedia & teknologi untuk pelacakan pipeline produksi hingga siap rilis.',
    E'### Ringkasan Aplikasi
**Hikmahku Hub** adalah aplikasi manajemen alur kerja internal untuk tim kreatif, multimedia, dan teknologi.

### Fitur Utama
- Pelacakan Pipeline Produksi (Animasi, Footage, Gambar, Simulasi Interaktif, Audio Sync, Siap Rilis)
- Autentikasi Google, Passphrase Internal, atau Nama & PIN
- Mode Preview Tamu & instalasi PWA',
    'Workspace & Produktivitas',
    'MEMBER',
    'https://hikmahku-hub.levelupmedia.workers.dev',
    '/covers/gaslyskills-catalog-default.jpg',
    true,
    true
  ),
  (
    'mutupaud360',
    'MUTU PAUD 360+ — Pendampingan Mutu Pendidikan',
    'Pantau mutu Satuan Pendidikan berbasis bukti nyata. Sistem evaluasi pembelajaran, layanan kesehatan, gizi, dan pengasuhan PAUD.',
    E'### Ringkasan Aplikasi
**MUTU PAUD 360+** adalah sistem pendampingan dan pemantauan mutu satuan pendidikan PAUD berbasis bukti nyata.

### Fitur Utama
- Penilaian menyeluruh kondisi mutu pembelajaran
- Pemantauan layanan kesehatan, gizi, dan pengasuhan
- Portal Masuk, Daftar Akun Baru, dan opsi Pasang Aplikasi',
    'Edukasi & Komunitas',
    'PUBLIC',
    'https://mutupaud360.levelupmedia.workers.dev',
    '/covers/gaslyskills-catalog-default.jpg',
    false,
    true
  ),
  (
    'edumaster-digital',
    'EduMaster Digital — WebBook & Lembar Kerja Live',
    'Bangun sistem kerja yang rapi tanpa harus menebak sendirian. Platform e-learning interaktif dengan WebBook dan lembar kerja tersimpan otomatis.',
    E'### Ringkasan Aplikasi
**EduMaster Digital** menghadirkan kurikulum praktis berbasis sistem dengan WebBook Interaktif dan lembar kerja praktik live.

### Fitur Utama
- WebBook Interaktif (akses Bab 1 Gratis)
- Lembar kerja praktik live tersimpan otomatis ke akun peserta
- Dashboard Peserta & katalog Program Unggulan',
    'Edukasi & Komunitas',
    'PUBLIC',
    'https://edumaster.levelupmedia.workers.dev',
    '/covers/gaslyskills-catalog-default.jpg',
    true,
    true
  ),
  (
    'gaslyskills-hub',
    'Gaslyskills.hub PRO — Portal Galeri & Komunitas',
    'Satu rumah untuk karya WebApps, panduan praktis, jadwal webinar, dan komunitas pembelajar ekosistem Gaslyskills.',
    E'### Ringkasan Aplikasi
**Gaslyskills.hub PRO** adalah portal galeri WebApps, panduan praktis, dan komunitas pembelajar Gaslyskills.

### Fitur Utama
- Galeri WebApps interaktif dengan filter kategori & pencarian cepat
- Panduan praktis & tips optimasi
- Jadwal webinar rutin (daftar 1-klik) dan Area Member',
    'Edukasi & Komunitas',
    'PUBLIC',
    'https://gaslyskills-hub.levelupmedia.workers.dev',
    '/covers/gaslyskills-catalog-default.jpg',
    true,
    true
  ),
  (
    'landingpage-gyozen',
    'Dimsum Gyozen — Katalog & Frozen Food Sidoarjo',
    'Satu gigitan, bikin hari makin nagih. Landing page dan katalog menu Dimsum, Gyoza, serta frozen food lengkap dengan order WhatsApp.',
    E'### Ringkasan Aplikasi
**Dimsum Gyozen (@gyozen.sda)** adalah landing page dan katalog menu Dimsum, Gyoza, serta frozen food di Sidoarjo.

### Fitur Utama
- Katalog menu & harga dengan filter kategori
- Pilihan Dimsum Platter Komplit & Party Box Gyozen
- Pemesanan langsung via WhatsApp, Cara Pesan & FAQ',
    'Landing Page',
    'PUBLIC',
    'https://landingpage-gyozen.vercel.app',
    '/covers/gaslyskills-catalog-default.jpg',
    false,
    true
  ),
  (
    'landingpage-kebab',
    'Kebab Al Firdaus — Katalog Kebab & Roti Maryam',
    'Gigit hangatnya, nikmati rasanya. Landing page kuliner UMKM Medaeng untuk kebab panggang, kemasan frozen, roti maryam, dan pasokan grosir.',
    E'### Ringkasan Aplikasi
**Kebab Al Firdaus (Medaeng, Sidoarjo)** adalah landing page profil dan katalog kuliner kebab siap santap, frozen, dan roti maryam.

### Fitur Utama
- Menu lengkap beserta saran penyajian frozen
- Layanan pasokan bahan grosir & paket acara
- Order langsung via WhatsApp, lokasi, dan FAQ',
    'Landing Page',
    'PUBLIC',
    'https://landingpage-kebab.vercel.app',
    '/covers/gaslyskills-catalog-default.jpg',
    false,
    true
  ),
  (
    'levelup-journey',
    'LevelUp Journey — Pelacakan Misi & Progres Skill',
    'Turn Your Skills Into Your Next Level. Aplikasi pelacakan misi, draf belajar, dan progres pengembangan skill tersinkronisasi lintas perangkat.',
    E'### Ringkasan Aplikasi
**LevelUp Journey (by LevelUpMedia)** menyimpan draf, misi, dan progres pengembangan skill lintas perangkat.

### Fitur Utama
- Sinkronisasi cloud lintas perangkat
- Login Email & Password atau Google
- Manajemen progres & pemulihan akun',
    'Edukasi & Komunitas',
    'MEMBER',
    'https://levelup-journey.vercel.app',
    '/covers/gaslyskills-catalog-default.jpg',
    false,
    true
  ),
  (
    'lynkpage-builder',
    'Lynkpage Builder — Visual & AI Page Builder Lynk.id',
    'Bangun halaman Lynk.id profesional siap jualan dari satu kanvas dengan editor visual drag & drop dan bantuan AI Gemini.',
    E'### Ringkasan Aplikasi
**Lynkpage Builder (by ldsr.studio)** adalah aplikasi no-code & AI untuk membangun landing page Lynk.id.

### Fitur Utama
- Editor visual drag & drop tanpa coding
- Integrasi AI Gemini untuk pembuatan halaman
- Cloud Sync & login Google / Magic Link email',
    'AI & Marketing',
    'PUBLIC',
    'https://lynkpage-builder.vercel.app',
    '/covers/gaslyskills-catalog-default.jpg',
    true,
    true
  ),
  (
    'autothreads',
    'AutoThreads — Studio Utas AI & Auto-Scheduler Meta',
    'Studio Utas AI & engine publikasi resmi Meta Threads dengan Auto-Scheduler WIB prime time dan pelacakan metrik 24 jam.',
    E'### Ringkasan Aplikasi
**AutoThreads** adalah studio utas AI & engine publikasi resmi Meta Threads API.

### Fitur Utama
- Publikasi utas & balasan otomatis via Meta Threads API
- Auto-Scheduler WIB prime time (07.30, 12.00, 19.30 WIB)
- Metrik 24 jam (views, likes, reposts) & Mode Sandbox',
    'AI & Marketing',
    'MEMBER',
    'https://threadspro-three.vercel.app',
    '/covers/gaslyskills-catalog-default.jpg',
    true,
    true
  ),
  (
    'walig-pro',
    'WALIG Pro — Link Builder WhatsApp & Marketing AI',
    'Pelanggan klik, chat terbuka, pesan sudah terketik otomatis. Generator link wa.me, QR Code HD siap cetak, dan AI copywriter UMKM.',
    E'### Ringkasan Aplikasi
**WALIG Pro** adalah platform generator link WhatsApp (wa.me), QR Code HD, dan asisten copywriting AI UMKM.

### Fitur Utama
- Studio Link Builder wa.me dengan pesan pembuka otomatis
- Generator QR Code HD (PNG) siap cetak
- Marketing AI berbasis Google Gemini & riwayat link',
    'AI & Marketing',
    'PUBLIC',
    'https://walig.vercel.app',
    '/covers/gaslyskills-catalog-default.jpg',
    false,
    true
  ),
  (
    'resep-pro',
    'Resep Pro — Manajemen Resep & HPP Kuliner',
    'Aplikasi pencatatan resep standar, komposisi bahan, dan perhitungan HPP kuliner untuk pelaku usaha makanan & minuman.',
    E'### Ringkasan Aplikasi
**Resep Pro** membantu pelaku usaha kuliner merapikan master resep, takaran bahan baku, dan kalkulasi HPP.

### Catatan Tautan
- Domain resep.pro.vercel.app mengembalikan 404 saat pengecekan; perbarui URL jika domain deployment berubah.',
    'Keuangan & UMKM',
    'PUBLIC',
    'https://resep.pro.vercel.app',
    '/covers/gaslyskills-catalog-default.jpg',
    false,
    true
  ),
  (
    'home-levelupmedia',
    'Levelupmedia — Strategi Branding & Template UMKM',
    'Usaha kecil bukan berarti harus terlihat kecil. Platform strategi branding, panduan praktis, dan template konten digital siap pakai untuk UMKM.',
    E'### Ringkasan Aplikasi
**Levelupmedia** adalah landing page pusat strategi branding dan template konten digital untuk pemula dan UMKM.

### Fitur Utama
- Panduan & resource strategi branding praktis
- Akses langsung produk & template melalui Lynk.id
- Fitur, testimoni pengguna, dan FAQ lengkap',
    'Landing Page',
    'PUBLIC',
    'https://home-levelupmedia.vercel.app',
    '/covers/gaslyskills-catalog-default.jpg',
    false,
    true
  )
on conflict (slug) do update set
  title = excluded.title,
  summary = excluded.summary,
  description_md = excluded.description_md,
  category = excluded.category,
  badge_type = excluded.badge_type,
  app_url = excluded.app_url,
  thumbnail_url = excluded.thumbnail_url,
  is_featured = excluded.is_featured,
  is_published = excluded.is_published;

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
