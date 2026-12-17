import {
  AppShowcaseDetail,
  GuideDetail,
  WebinarListItem
} from '../types/hub';

export const DEFAULT_CATALOG_COVER = '/covers/gaslyskills-catalog-default.jpg';

export const SEED_APPS: AppShowcaseDetail[] = [
  {
    id: 'app-01',
    slug: 'sakuruma',
    title: 'Sakuruma — Ruang Keuangan Pribadi & Keluarga',
    summary:
      'Tenang bareng, tercatat rapi di rumah sendiri. PWA pencatatan kas rumah, dompet pribadi, dan scan struk otomatis berbasis Gemini AI.',
    description_md: `### Ringkasan Aplikasi
**Sakuruma (v2.7.0)** adalah aplikasi PWA pencatatan keuangan pribadi dan keluarga serumah dengan pendekatan hangat dan privat.

### Fitur Utama
- Kas Rumah & Dompet Pribadi untuk pencatatan pemasukan, pengeluaran, dan saldo
- Scan Struk otomatis menggunakan Gemini AI
- Perawatan aset, kalender pengingat, ruang obrolan "Berdua", serta penyimpanan privat 1-klik ke Google Drive sendiri`,
    category: 'Keuangan & UMKM',
    badge_type: 'PUBLIC',
    app_url: 'https://sakuruma.levelupmedia.workers.dev',
    thumbnail_url: DEFAULT_CATALOG_COVER,
    is_featured: true,
    updated_at: '2026-12-17T10:00:00+07:00'
  },
  {
    id: 'app-02',
    slug: 'hikmahku-hub',
    title: 'Hikmahku Hub — Creative & Technology Workspace',
    summary:
      'Fokus berkarya, alur rapi terjaga. Workspace internal tim multimedia & teknologi untuk pelacakan pipeline produksi hingga siap rilis.',
    description_md: `### Ringkasan Aplikasi
**Hikmahku Hub** adalah aplikasi manajemen alur kerja internal yang dirancang khusus untuk tim kreatif, multimedia, dan teknologi.

### Fitur Utama
- Pelacakan Pipeline Produksi lengkap (Animasi, Footage, Gambar, Simulasi Interaktif, Audio Sync, hingga Siap Rilis)
- Autentikasi fleksibel: Google, Email & Passphrase Internal, atau Nama & PIN
- Tersedia Mode Preview Tamu untuk simulasi data contoh serta dukungan instalasi PWA`,
    category: 'Workspace & Produktivitas',
    badge_type: 'MEMBER',
    app_url: 'https://hikmahku-hub.levelupmedia.workers.dev',
    thumbnail_url: DEFAULT_CATALOG_COVER,
    is_featured: true,
    updated_at: '2026-12-17T10:00:00+07:00'
  },
  {
    id: 'app-03',
    slug: 'mutupaud360',
    title: 'MUTU PAUD 360+ — Pendampingan Mutu Pendidikan',
    summary:
      'Pantau mutu Satuan Pendidikan berbasis bukti nyata. Sistem evaluasi pembelajaran, layanan kesehatan, gizi, dan pengasuhan PAUD.',
    description_md: `### Ringkasan Aplikasi
**MUTU PAUD 360+** adalah sistem pendampingan dan pemantauan mutu satuan pendidikan anak usia dini berbasis data dan bukti nyata.

### Fitur Utama
- Penilaian menyeluruh kondisi mutu pembelajaran satuan PAUD
- Pemantauan kelengkapan layanan kesehatan, gizi, dan pengasuhan
- Portal Masuk & Daftar Akun Baru yang dapat langsung dipasang sebagai aplikasi`,
    category: 'Edukasi & Komunitas',
    badge_type: 'PUBLIC',
    app_url: 'https://mutupaud360.levelupmedia.workers.dev',
    thumbnail_url: DEFAULT_CATALOG_COVER,
    is_featured: false,
    updated_at: '2026-12-17T10:00:00+07:00'
  },
  {
    id: 'app-04',
    slug: 'edumaster-digital',
    title: 'EduMaster Digital — WebBook & Lembar Kerja Live',
    summary:
      'Bangun sistem kerja yang rapi tanpa harus menebak sendirian. Platform e-learning interaktif dengan WebBook dan lembar kerja tersimpan otomatis.',
    description_md: `### Ringkasan Aplikasi
**EduMaster Digital** menghadirkan kurikulum praktis berbasis sistem untuk pembelajaran bisnis dan operasional secara terstruktur.

### Fitur Utama
- WebBook Interaktif terstruktur (termasuk akses Bab 1 Gratis pada program rekomendasi)
- Lembar kerja praktik live yang tersimpan otomatis ke akun peserta
- Dashboard Peserta, katalog Program Unggulan, dan portal Peserta & Admin`,
    category: 'Edukasi & Komunitas',
    badge_type: 'PUBLIC',
    app_url: 'https://edumaster.levelupmedia.workers.dev',
    thumbnail_url: DEFAULT_CATALOG_COVER,
    is_featured: true,
    updated_at: '2026-12-17T10:00:00+07:00'
  },
  {
    id: 'app-05',
    slug: 'gaslyskills-hub',
    title: 'Gaslyskills.hub PRO — Portal Galeri & Komunitas',
    summary:
      'Satu rumah untuk karya WebApps, panduan praktis, jadwal webinar, dan komunitas pembelajar ekosistem Gaslyskills.',
    description_md: `### Ringkasan Aplikasi
**Gaslyskills.hub PRO** adalah portal utama untuk menjelajahi karya nyata WebApps, dokumentasi praktis, dan komunitas pembelajar.

### Fitur Utama
- Galeri WebApps interaktif lengkap dengan filter kategori & pencarian cepat
- Direktori panduan praktis dan tips optimasi WebApp
- Jadwal webinar rutin dengan pendaftaran 1-klik serta Area Member`,
    category: 'Edukasi & Komunitas',
    badge_type: 'PUBLIC',
    app_url: 'https://gaslyskills-hub.levelupmedia.workers.dev',
    thumbnail_url: DEFAULT_CATALOG_COVER,
    is_featured: true,
    updated_at: '2026-12-17T10:00:00+07:00'
  },
  {
    id: 'app-06',
    slug: 'landingpage-gyozen',
    title: 'Dimsum Gyozen — Katalog & Frozen Food Sidoarjo',
    summary:
      'Satu gigitan, bikin hari makin nagih. Landing page dan katalog menu Dimsum, Gyoza, serta frozen food lengkap dengan order WhatsApp.',
    description_md: `### Ringkasan Aplikasi
**Dimsum Gyozen (@gyozen.sda)** adalah landing page dan katalog menu kuliner UMKM untuk produk Dimsum, Gyoza, dan frozen food di Sidoarjo.

### Fitur Utama
- Katalog menu lengkap dengan harga dan filter (Siap Santap, Ready Frozen, Pelengkap)
- Pilihan paket Dimsum Platter Komplit & Party Box Gyozen
- Pemesanan langsung ke WhatsApp lengkap dengan panduan Cara Pesan & FAQ`,
    category: 'Landing Page',
    badge_type: 'PUBLIC',
    app_url: 'https://landingpage-gyozen.vercel.app',
    thumbnail_url: DEFAULT_CATALOG_COVER,
    is_featured: false,
    updated_at: '2026-12-17T10:00:00+07:00'
  },
  {
    id: 'app-07',
    slug: 'landingpage-kebab',
    title: 'Kebab Al Firdaus — Katalog Kebab & Roti Maryam',
    summary:
      'Gigit hangatnya, nikmati rasanya. Landing page kuliner UMKM Medaeng untuk kebab panggang, kemasan frozen, roti maryam, dan pasokan grosir.',
    description_md: `### Ringkasan Aplikasi
**Kebab Al Firdaus (Medaeng, Sidoarjo)** adalah landing page profil dan katalog kuliner untuk kebab siap santap, frozen, dan roti maryam hangat.

### Fitur Utama
- Daftar menu lengkap (kebab panggang, frozen isi 5/6/10, roti maryam) beserta saran penyajian
- Informasi layanan pasokan bahan grosir & paket acara
- Tombol pemesanan langsung via WhatsApp, lokasi usaha, dan FAQ`,
    category: 'Landing Page',
    badge_type: 'PUBLIC',
    app_url: 'https://landingpage-kebab.vercel.app',
    thumbnail_url: DEFAULT_CATALOG_COVER,
    is_featured: false,
    updated_at: '2026-12-17T10:00:00+07:00'
  },
  {
    id: 'app-08',
    slug: 'levelup-journey',
    title: 'LevelUp Journey — Pelacakan Misi & Progres Skill',
    summary:
      'Turn Your Skills Into Your Next Level. Aplikasi pelacakan misi, draf belajar, dan progres pengembangan skill tersinkronisasi lintas perangkat.',
    description_md: `### Ringkasan Aplikasi
**LevelUp Journey (by LevelUpMedia)** membantu pengguna mencatat misi, menyimpan draf, dan memantau progres peningkatan skill dari perangkat mana pun.

### Fitur Utama
- Sinkronisasi cloud otomatis untuk semua draf dan misi belajar lintas perangkat
- Autentikasi aman via Email & Password maupun Login Google
- Dukungan pemulihan akun dan manajemen progres terpusat`,
    category: 'Edukasi & Komunitas',
    badge_type: 'MEMBER',
    app_url: 'https://levelup-journey.vercel.app',
    thumbnail_url: DEFAULT_CATALOG_COVER,
    is_featured: false,
    updated_at: '2026-12-17T10:00:00+07:00'
  },
  {
    id: 'app-09',
    slug: 'lynkpage-builder',
    title: 'Lynkpage Builder — Visual & AI Page Builder Lynk.id',
    summary:
      'Bangun halaman Lynk.id profesional siap jualan dari satu kanvas dengan editor visual drag & drop dan bantuan AI Gemini.',
    description_md: `### Ringkasan Aplikasi
**Lynkpage Builder (by ldsr.studio)** adalah aplikasi no-code & AI untuk merancang landing page dan halaman bio Lynk.id dengan cepat.

### Fitur Utama
- Editor visual drag & drop tanpa perlu menulis kode
- Asisten AI Gemini terintegrasi untuk penyusunan blok & copywriting halaman
- Cloud Sync, pengelolaan akses, dan login cepat via Google atau Magic Link email`,
    category: 'AI & Marketing',
    badge_type: 'PUBLIC',
    app_url: 'https://lynkpage-builder.vercel.app',
    thumbnail_url: DEFAULT_CATALOG_COVER,
    is_featured: true,
    updated_at: '2026-12-17T10:00:00+07:00'
  },
  {
    id: 'app-10',
    slug: 'autothreads',
    title: 'AutoThreads — Studio Utas AI & Auto-Scheduler Meta',
    summary:
      'Studio Utas AI & engine publikasi resmi Meta Threads dengan Auto-Scheduler WIB prime time dan pelacakan metrik 24 jam.',
    description_md: `### Ringkasan Aplikasi
**AutoThreads** adalah aplikasi manajemen dan otomasi konten media sosial berbasis AI yang terhubung ke Meta Threads API resmi.

### Fitur Utama
- Publikasi utas & balasan otomatis langsung lewat Meta Threads API resmi
- Auto-Scheduler WIB untuk jam prime time Indonesia (07.30, 12.00, 19.30 WIB)
- Pantauan metrik 24 jam (views, likes, reposts) serta opsi onboarding OAuth, Token Meta, atau Mode Sandbox`,
    category: 'AI & Marketing',
    badge_type: 'MEMBER',
    app_url: 'https://threadspro-three.vercel.app',
    thumbnail_url: DEFAULT_CATALOG_COVER,
    is_featured: true,
    updated_at: '2026-12-17T10:00:00+07:00'
  },
  {
    id: 'app-11',
    slug: 'walig-pro',
    title: 'WALIG Pro — Link Builder WhatsApp & Marketing AI',
    summary:
      'Pelanggan klik, chat terbuka, pesan sudah terketik otomatis. Generator link wa.me, QR Code HD siap cetak, dan AI copywriter UMKM.',
    description_md: `### Ringkasan Aplikasi
**WALIG Pro** mempermudah UMKM membuat tautan pemesanan WhatsApp profesional lengkap dengan pesan pembuka otomatis dan copywriting AI.

### Fitur Utama
- Studio Link Builder resmi wa.me dengan pesan otomatis siap kirim
- Generator QR Code HD (PNG) siap cetak untuk kemasan atau kasir
- Asisten Marketing AI berbasis Google Gemini serta riwayat tautan tersimpan`,
    category: 'AI & Marketing',
    badge_type: 'PUBLIC',
    app_url: 'https://walig.vercel.app',
    thumbnail_url: DEFAULT_CATALOG_COVER,
    is_featured: false,
    updated_at: '2026-12-17T10:00:00+07:00'
  },
  {
    id: 'app-12',
    slug: 'resep-pro',
    title: 'Resep Pro — Manajemen Resep & HPP Kuliner',
    summary:
      'Aplikasi pencatatan resep standar, komposisi bahan, dan perhitungan HPP kuliner untuk pelaku usaha makanan & minuman.',
    description_md: `### Ringkasan Aplikasi
**Resep Pro** dirancang untuk membantu pelaku usaha kuliner merapikan master resep, takaran bahan baku, dan kalkulasi HPP menu secara konsisten.

### Catatan Tautan
- Saat pengecekan katalog, domain \`resep.pro.vercel.app\` mengembalikan status 404 (Deployment Not Found); pastikan URL deployment aktif terbaru di Vercel sudah disesuaikan.`,
    category: 'Keuangan & UMKM',
    badge_type: 'PUBLIC',
    app_url: 'https://resep.pro.vercel.app',
    thumbnail_url: DEFAULT_CATALOG_COVER,
    is_featured: false,
    updated_at: '2026-12-17T10:00:00+07:00'
  },
  {
    id: 'app-13',
    slug: 'home-levelupmedia',
    title: 'Levelupmedia — Strategi Branding & Template UMKM',
    summary:
      'Usaha kecil bukan berarti harus terlihat kecil. Platform strategi branding, panduan praktis, dan template konten digital siap pakai untuk UMKM.',
    description_md: `### Ringkasan Aplikasi
**Levelupmedia** adalah landing page pusat strategi branding dan resource konten digital bagi pemula maupun pemilik UMKM yang ingin naik kelas.

### Fitur Utama
- Panduan & resource strategi branding praktis yang siap langsung diterapkan
- Akses cepat produk dan template digital melalui integrasi Lynk.id
- Informasi fitur, testimoni pengguna, serta FAQ terstruktur`,
    category: 'Landing Page',
    badge_type: 'PUBLIC',
    app_url: 'https://home-levelupmedia.vercel.app',
    thumbnail_url: DEFAULT_CATALOG_COVER,
    is_featured: false,
    updated_at: '2026-12-17T10:00:00+07:00'
  }
];

export const SEED_GUIDES: GuideDetail[] = [
  {
    id: 'guide-01',
    slug: 'alur-kerja-gasly-dari-ide-ke-produksi',
    title: 'Alur Kerja Lengkap Gaslyskills: Dari Ide Mentah ke WebApp Produksi',
    excerpt: 'Pelajari urutan pemakaian gasly-start, gasly-prd, gasly-prd-to-uiux, hingga deploy ke Cloudflare Pages tanpa kode yang saling bertabrakan.',
    guide_type: 'guide',
    category: 'Mulai Cepat',
    access_level: 'public',
    reading_time_min: 5,
    updated_at: '2026-12-11T10:00:00+07:00',
    content_md: `## 1. Mulai dengan @gasly-start\nSelalu awali proyek baru dengan \`@gasly-start\` agar AI memetakan kebutuhan Anda ke skill yang tepat. Jangan langsung melompat menulis kode sebelum kontrak \`GASLY_CONTRACT.json\` terkunci.\n\n## 2. Kunci Spesifikasi di @gasly-prd\nPada tahap ini Anda menentukan profil akses (\`P1\`–\`P4\`), struktur tabel/sheet, dan preset visual. Gunakan prompt berikut untuk memulai cepat:\n\n\`\`\`text\n@gasly-prd Saya ingin membuat aplikasi [jenis aplikasi] untuk [target pengguna].\nFitur inti: [daftar 3 fitur utama]. Gunakan preset editorial-light.\n\`\`\`\n\n## 3. Pisahkan Jalur Baca & Tulis untuk Kecepatan\nUntuk aplikasi publik bertrafik tinggi, gunakan pola \`TIER_3_HYBRID_SAAS\` (Supabase sebagai database utama + Google Sheets sebagai rekap otomatis).`
  },
  {
    id: 'guide-02',
    slug: 'tips-performa-query-supabase-dan-swr',
    title: 'Tips & Trik: Memuat Daftar Data di Bawah 100 ms dengan Selective Columns',
    excerpt: 'Hindari SELECT * pada halaman daftar. Ambil hanya kolom ringkas kartu dan gabungkan dengan cache TanStack Query.',
    guide_type: 'tip',
    category: 'Performa',
    access_level: 'public',
    reading_time_min: 3,
    updated_at: '2026-12-09T09:00:00+07:00',
    content_md: `## Kenapa Daftar Terasa Lambat?\nKesalahan paling umum adalah memuat kolom artikel panjang (\`content_md\` atau \`description_md\`) saat menampilkan daftar kartu.\n\n## Pola Kueri Ringkas\n\`\`\`typescript\nconst { data } = await supabase\n  .from('apps_showcase')\n  .select('id, slug, title, summary, category, badge_type, app_url, thumbnail_url')\n  .eq('is_published', true)\n  .range(0, 11);\n\`\`\`\n\nDengan pola ini ukuran payload turun hingga 85% sehingga tampilan awal di ponsel tetap ringan.`
  },
  {
    id: 'guide-03',
    slug: 'pola-webhook-supabase-ke-google-sheets',
    title: 'Panduan Eksklusif: Jembatan Outbox Sync Supabase ke Google Sheets (GAS /exec)',
    excerpt: 'Cara aman meneruskan pendaftaran webinar dan member baru ke Google Sheets secara asinkron dengan WEBHOOK_SHARED_SECRET dan LockService.',
    guide_type: 'guide',
    category: 'Integrasi',
    access_level: 'member',
    reading_time_min: 7,
    updated_at: '2026-12-07T15:30:00+07:00',
    content_md: `## Arsitektur Outbox Sync\nBrowser pengguna tidak pernah memanggil URL \`.../exec\` Apps Script secara langsung. Supabase Edge Function mengirim permintaan \`POST\` dengan \`WEBHOOK_SHARED_SECRET\` dan kunci idempotensi \`idem\`.\n\n\`\`\`javascript\nfunction handleSyncWebinar_(body) {\n  const lock = LockService.getScriptLock();\n  if (!lock.tryLock(10000)) return jsonError_('LOCK_TIMEOUT', 'Antrean padat');\n  try {\n    // Tulis baris ke sheet REKAP_WEBINAR\n  } finally {\n    lock.releaseLock();\n  }\n}\n\`\`\``
  },
  {
    id: 'guide-04',
    slug: 'checklist-anti-slop-ui-sebelum-rilis',
    title: 'Checklist Anti-Slop UI: Menjaga Kontras WCAG AA & Target Sentuh Mobile',
    excerpt: 'Daftar periksa cepat sebelum merilis WebApp ke pengguna nyata: lantai font 14px, nol emoji di tombol navigasi, dan Bottom Sheet mobile.',
    guide_type: 'tip',
    category: 'UI & UX',
    access_level: 'member',
    reading_time_min: 4,
    updated_at: '2026-12-04T13:00:00+07:00',
    content_md: `## 4 Poin Wajib Sebelum Rilis\n1. Pastikan seluruh tombol aksi dan filter pill di layar \`< 768px\` minimal \`40px × 40px\`.\n2. Ganti seluruh emoji UI dengan ikon \`lucide-react\`.\n3. Bungkus form tambah/edit di Slide-Over Drawer (desktop) atau Bottom Sheet (mobile).\n4. Pastikan rasio kontras teks tombol utama minimal \`4,5:1\`.`
  },
  {
    id: 'guide-05',
    slug: 'skill-ponytail-lazy-senior-dev-mode',
    title: 'Skill Ponytail: Mode Lazy Senior Dev Anti Over-Engineering',
    excerpt: 'Panduan penggunaan skill Ponytail (.agents/skills/ponytail/SKILL.md) untuk menghasilkan perubahan kode paling ringkas, tuntas, dan bebas bloat.',
    guide_type: 'tip',
    category: 'AI Skills',
    access_level: 'public',
    reading_time_min: 3,
    updated_at: '2026-12-16T14:30:00+07:00',
    content_md: `## Apa itu Skill Ponytail?\nSkill **Ponytail** mengaktifkan mode *lazy senior developer*: menyelesaikan seluruh masalah dengan perubahan kode paling minimal yang tuntas, tanpa abstraksi atau boilerplate berlebih.\n\n## 3 Level Aktivasi\nGunakan perintah \`/ponytail lite\`, \`/ponytail full\` (default), atau \`/ponytail ultra\` untuk mengontrol seberapa ketat AI menahan fitur yang tidak diperlukan.\n\n## Contoh Aktivasi di Editor / Agent\n\`\`\`text\n/ponytail full\nPerbaiki bug filter galeri dengan diff paling singkat tanpa menambah dependensi baru.\n\`\`\`\n\n## Aturan yang Tidak Pernah Dipotong\nValidasi di batas keamanan (trust boundary), penanganan error pencegah kehilangan data, keamanan (RLS), aksesibilitas, dan seluruh permintaan eksplisit pengguna tetap wajib dijaga penuh.`
  }
];

export const SEED_WEBINARS: WebinarListItem[] = [
  {
    id: 'web-01',
    slug: 'bangun-portal-cepat-hybrid-supabase-gas',
    title: 'Membangun Portal WebApp Cepat dengan Arsitektur Hybrid Supabase + Google Sheets',
    summary: 'Bedah arsitektur TIER_3_HYBRID_SAAS agar website publik tampil di bawah 1,5 detik namun rekap admin tetap otomatis masuk ke Sheets.',
    speaker_name: 'Arsep Ladisar (LDSR)',
    scheduled_at: '2026-12-20T19:30:00+07:00',
    duration_min: 90,
    status: 'upcoming',
    recording_url: null
  },
  {
    id: 'web-02',
    slug: 'klinik-ui-ux-stitch-ke-react-vite',
    title: 'Klinik Desain: Mengubah Referensi Visual Menjadi Aplikasi React + Tailwind Siap Pakai',
    summary: 'Praktik langsung memetakan inspirasi antarmuka menjadi sistem komponen yang konsisten, responsif, dan lulus uji kontras.',
    speaker_name: 'Tim Gaslyskills',
    scheduled_at: '2026-12-27T19:30:00+07:00',
    duration_min: 75,
    status: 'upcoming',
    recording_url: null
  },
  {
    id: 'web-03',
    slug: 'arsip-bedah-gasly-v3-lockservice',
    title: 'Arsip Sesi: Mencegah Data Stok Bentrok dengan LockService & Idempotency Key',
    summary: 'Rekaman sesi pembahasan teknik penguncian mutasi stok dan penanganan antrean transaksi di Google Apps Script.',
    speaker_name: 'Arsep Ladisar (LDSR)',
    scheduled_at: '2026-12-01T19:30:00+07:00',
    duration_min: 80,
    status: 'completed',
    recording_url: 'https://gaslyskills.example.com/recordings/lockservice-v3'
  }
];
