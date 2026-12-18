import {
  AppShowcaseDetail,
  GuideDetail,
  HeroSiteConfig,
  MediaAsset,
  TrustMarqueeConfig,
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
  },
  {
    id: "guide-06",
    slug: "ui-kit-infinite-logo-marquee",
    title: "UI Kit 01 — Infinite Logo Marquee (.lm-*) Siap Copy-Paste",
    excerpt: "Deretan logo sponsor yang mengalir terus-menerus tanpa putus (seamless loop) 100% Pure CSS, fade mask tepi, dan pause on hover.",
    guide_type: "tip",
    category: "UI Kit",
    access_level: "public",
    reading_time_min: 3,
    updated_at: "2026-12-17T11:00:00+07:00",
    content_md: "## Ringkasan Komponen\nKomponen **Infinite Logo Marquee** (`.lm-*`) menampilkan deretan logo mitra atau sponsor yang mengalir terus-menerus tanpa putus (*seamless loop*) menggunakan **100% Pure CSS** tanpa dependensi eksternal. Cocok untuk WordPress, Webflow, React, Vue, atau HTML statis.\n\n## Cara Kustomisasi Cepat\n1. Ubah kecepatan animasi cukup dengan mengganti nilai variabel CSS `--lm-speed` (misal: `18s` untuk lebih cepat atau `32s` untuk lebih santai).\n2. Pastikan isi di dalam `.lm-group` pertama dan kedua identik agar transisi `translate3d(-50%, 0, 0)` berjalan mulus tanpa patah.\n3. Ganti `<img src=\"assets/logo/...\" />` dengan path gambar logo atau SVG inline milik brand Anda.\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS)\n```html\n<style>\n/* === INFINITE LOGO MARQUEE (.lm-*) ===\n   Tips: Ubah --lm-speed untuk mengatur kecepatan animasi. */\n.lm-wrapper {\n  --lm-speed: 24s;\n  width: 100%;\n  overflow: hidden;\n  padding: 24px 0;\n  background: #ffffff;\n  border-radius: 12px;\n  border: 1px solid #e2e8f0;\n  box-sizing: border-box;\n  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%);\n  mask-image: linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%);\n}\n.lm-track {\n  display: flex;\n  width: max-content;\n  will-change: transform;\n  animation: lm-scroll var(--lm-speed) linear infinite;\n}\n.lm-wrapper:hover .lm-track {\n  animation-play-state: paused;\n}\n.lm-group {\n  display: flex;\n  align-items: center;\n  flex-shrink: 0;\n}\n.lm-item {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  padding: 0 28px;\n  font-family: system-ui, -apple-system, sans-serif;\n  font-size: 16px;\n  font-weight: 700;\n  color: #1e293b;\n  white-space: nowrap;\n  transition: filter 0.3s ease, opacity 0.3s ease, transform 0.3s ease;\n}\n.lm-item img {\n  height: 32px;\n  width: auto;\n  display: block;\n}\n.lm-item:hover {\n  transform: scale(1.05);\n}\n@keyframes lm-scroll {\n  0% { transform: translate3d(0, 0, 0); }\n  100% { transform: translate3d(-50%, 0, 0); }\n}\n</style>\n\n<!-- Infinite Logo Marquee: Ganti isi .lm-item pada KEDUA .lm-group -->\n<div class=\"lm-wrapper\">\n  <div class=\"lm-track\">\n    <div class=\"lm-group\">\n      <div class=\"lm-item\"><img src=\"assets/logo/awancloud.png\" alt=\"Logo AwanCloud\" /><span>AwanCloud</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/karsalab.png\" alt=\"Logo KarsaLab\" /><span>KarsaLab</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/lokapay.png\" alt=\"Logo LokaPay\" /><span>LokaPay</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/nusantara-ai.png\" alt=\"Logo NusantaraAI\" /><span>NusantaraAI</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/pijarmedia.png\" alt=\"Logo PijarMedia\" /><span>PijarMedia</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/geraktech.png\" alt=\"Logo GerakTech\" /><span>GerakTech</span></div>\n    </div>\n    <!-- Duplikat identik untuk loop mulus tanpa patah -->\n    <div class=\"lm-group\" aria-hidden=\"true\">\n      <div class=\"lm-item\"><img src=\"assets/logo/awancloud.png\" alt=\"Logo AwanCloud\" /><span>AwanCloud</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/karsalab.png\" alt=\"Logo KarsaLab\" /><span>KarsaLab</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/lokapay.png\" alt=\"Logo LokaPay\" /><span>LokaPay</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/nusantara-ai.png\" alt=\"Logo NusantaraAI\" /><span>NusantaraAI</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/pijarmedia.png\" alt=\"Logo PijarMedia\" /><span>PijarMedia</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/geraktech.png\" alt=\"Logo GerakTech\" /><span>GerakTech</span></div>\n    </div>\n  </div>\n</div>\n```"
  },
  {
    id: "guide-07",
    slug: "ui-kit-logo-ticker-news-strip",
    title: "UI Kit 02 — Logo Ticker News-Strip (.lt-*) Siap Copy-Paste",
    excerpt: "Strip logo bergaya papan berita (news ticker) lengkap dengan badge indikator PARTNERS, titik aksen, dan pemisah miring antar item.",
    guide_type: "tip",
    category: "UI Kit",
    access_level: "public",
    reading_time_min: 3,
    updated_at: "2026-12-17T11:05:00+07:00",
    content_md: "## Ringkasan Komponen\nKomponen **Logo Ticker** (`.lt-*`) terinspirasi dari papan teks berjalan (*news ticker*) dengan badge tetap `PARTNERS`, titik indikator merah, tag kategori ringkas, serta garis pemisah `/` antar item. Sangat pas untuk announcement bar event atau pemisah antar section.\n\n## Cara Kustomisasi Cepat\n1. Ubah teks badge di sisi kiri langsung pada elemen `.lt-badge` (misalnya `\"SPONSOR RESMI\"` atau `\"LIVE PARTNERS\"`).\n2. Atur kecepatan aliran melalui variabel CSS `--lt-speed` di selector `.lt-container`.\n3. Semua class memakai prefix `.lt-` sehingga aman ditempel ke tema Tailwind, WordPress, maupun Webflow tanpa bentrok.\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS)\n```html\n<style>\n/* === LOGO TICKER (.lt-*) ===\n   Tips: Ubah --lt-speed untuk mengatur kecepatan ticker. */\n.lt-container {\n  --lt-speed: 24s;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  background: #ffffff;\n  border-top: 2px solid #0f172a;\n  border-bottom: 2px solid #0f172a;\n  overflow: hidden;\n  font-family: system-ui, -apple-system, sans-serif;\n  box-sizing: border-box;\n}\n.lt-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 16px;\n  background: #0f172a;\n  color: #ffffff;\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  flex-shrink: 0;\n  z-index: 2;\n}\n.lt-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: #f43f5e;\n  box-shadow: 0 0 0 3px rgba(244, 63, 94, 0.3);\n}\n.lt-viewport {\n  flex: 1;\n  overflow: hidden;\n  -webkit-mask-image: linear-gradient(to right, transparent, #000 5%, #000 95%, transparent);\n  mask-image: linear-gradient(to right, transparent, #000 5%, #000 95%, transparent);\n}\n.lt-track {\n  display: flex;\n  width: max-content;\n  animation: lt-move var(--lt-speed) linear infinite;\n}\n.lt-viewport:hover .lt-track {\n  animation-play-state: paused;\n}\n.lt-group {\n  display: flex;\n  align-items: center;\n  flex-shrink: 0;\n}\n.lt-item {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 18px;\n  font-size: 14px;\n  font-weight: 700;\n  color: #0f172a;\n  white-space: nowrap;\n  transition: filter 0.3s ease, opacity 0.3s ease;\n}\n.lt-item img { height: 24px; width: auto; display: block; }\n.lt-cat {\n  font-size: 11px;\n  font-weight: 600;\n  padding: 2px 7px;\n  border-radius: 4px;\n  background: #f1f5f9;\n  color: #64748b;\n}\n.lt-sep {\n  color: #cbd5e1;\n  font-weight: 700;\n  user-select: none;\n}\n@keyframes lt-move {\n  0% { transform: translate3d(0, 0, 0); }\n  100% { transform: translate3d(-50%, 0, 0); }\n}\n</style>\n\n<!-- Logo Ticker: Strip bergaya news ticker dengan badge tetap -->\n<div class=\"lt-container\">\n  <div class=\"lt-badge\">\n    <span class=\"lt-dot\"></span>\n    <span>PARTNERS</span>\n  </div>\n  <div class=\"lt-viewport\">\n    <div class=\"lt-track\">\n      <div class=\"lt-group\">\n        <div class=\"lt-item\"><span>AwanCloud</span><span class=\"lt-cat\">Cloud</span></div>\n        <span class=\"lt-sep\" aria-hidden=\"true\">/</span>\n        <div class=\"lt-item\"><span>KarsaLab</span><span class=\"lt-cat\">Studio</span></div>\n        <span class=\"lt-sep\" aria-hidden=\"true\">/</span>\n        <div class=\"lt-item\"><span>LokaPay</span><span class=\"lt-cat\">Fintech</span></div>\n        <span class=\"lt-sep\" aria-hidden=\"true\">/</span>\n        <div class=\"lt-item\"><span>NusantaraAI</span><span class=\"lt-cat\">AI Tech</span></div>\n        <span class=\"lt-sep\" aria-hidden=\"true\">/</span>\n        <div class=\"lt-item\"><span>PijarMedia</span><span class=\"lt-cat\">Media</span></div>\n        <span class=\"lt-sep\" aria-hidden=\"true\">/</span>\n        <div class=\"lt-item\"><span>GerakTech</span><span class=\"lt-cat\">Logistik</span></div>\n        <span class=\"lt-sep\" aria-hidden=\"true\">/</span>\n      </div>\n      <div class=\"lt-group\" aria-hidden=\"true\">\n        <div class=\"lt-item\"><span>AwanCloud</span><span class=\"lt-cat\">Cloud</span></div>\n        <span class=\"lt-sep\" aria-hidden=\"true\">/</span>\n        <div class=\"lt-item\"><span>KarsaLab</span><span class=\"lt-cat\">Studio</span></div>\n        <span class=\"lt-sep\" aria-hidden=\"true\">/</span>\n        <div class=\"lt-item\"><span>LokaPay</span><span class=\"lt-cat\">Fintech</span></div>\n        <span class=\"lt-sep\" aria-hidden=\"true\">/</span>\n        <div class=\"lt-item\"><span>NusantaraAI</span><span class=\"lt-cat\">AI Tech</span></div>\n        <span class=\"lt-sep\" aria-hidden=\"true\">/</span>\n        <div class=\"lt-item\"><span>PijarMedia</span><span class=\"lt-cat\">Media</span></div>\n        <span class=\"lt-sep\" aria-hidden=\"true\">/</span>\n        <div class=\"lt-item\"><span>GerakTech</span><span class=\"lt-cat\">Logistik</span></div>\n        <span class=\"lt-sep\" aria-hidden=\"true\">/</span>\n      </div>\n    </div>\n  </div>\n</div>\n```"
  },
  {
    id: "guide-08",
    slug: "ui-kit-scrolling-logo-cloud-2-row",
    title: "UI Kit 04 — Scrolling Logo Cloud 2-Row (.lcl-*) Bergaya SaaS",
    excerpt: "Dua baris kartu logo modern yang bergerak berlawanan arah (atas ke kiri, bawah ke kanan) — 100% Pure CSS untuk katalog mitra & integrasi.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 4,
    updated_at: "2026-12-17T11:10:00+07:00",
    content_md: "## Ringkasan Komponen (Eksklusif Member)\nKomponen **Scrolling / Animated Logo Cloud** (`.lcl-*`) menampilkan dua baris kartu logo bergaya SaaS modern yang bergerak berlawanan arah: baris atas mengalir ke kiri (`lcl-left`) dan baris bawah mengalir ke kanan (`lcl-right`). Sangat efektif untuk menampilkan banyak mitra, integrasi, atau stack teknologi sekaligus.\n\n## Cara Kustomisasi Cepat\n1. Anda bisa mengisi daftar logo yang berbeda antara baris atas dan baris bawah untuk memperkaya variasi visual.\n2. Atur kecepatan kedua baris sekaligus lewat variabel `--lcl-speed` di `.lcl-section`.\n3. Hover pada salah satu baris akan menjeda baris tersebut secara independen (`animation-play-state: paused`).\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS)\n```html\n<style>\n/* === SCROLLING LOGO CLOUD 2-ROW (.lcl-*) === */\n.lcl-section {\n  --lcl-speed: 24s;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  width: 100%;\n  font-family: system-ui, -apple-system, sans-serif;\n}\n.lcl-row {\n  width: 100%;\n  overflow: hidden;\n  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%);\n  mask-image: linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%);\n}\n.lcl-track {\n  display: flex;\n  width: max-content;\n  will-change: transform;\n}\n.lcl-left { animation: lcl-move-left var(--lcl-speed) linear infinite; }\n.lcl-right { animation: lcl-move-right var(--lcl-speed) linear infinite; }\n.lcl-row:hover .lcl-track { animation-play-state: paused; }\n.lcl-group {\n  display: flex;\n  align-items: center;\n  flex-shrink: 0;\n}\n.lcl-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  margin-right: 14px;\n  padding: 12px 20px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  font-size: 14px;\n  font-weight: 700;\n  color: #1e293b;\n  white-space: nowrap;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n  transition: border-color 0.25s, filter 0.3s, opacity 0.3s;\n}\n.lcl-pill img { height: 26px; width: auto; display: block; }\n.lcl-pill:hover { border-color: #6366f1; }\n@keyframes lcl-move-left {\n  0% { transform: translate3d(0, 0, 0); }\n  100% { transform: translate3d(-50%, 0, 0); }\n}\n@keyframes lcl-move-right {\n  0% { transform: translate3d(-50%, 0, 0); }\n  100% { transform: translate3d(0, 0, 0); }\n}\n</style>\n\n<!-- Scrolling Logo Cloud: 2 Baris Berlawanan Arah -->\n<div class=\"lcl-section\">\n  <!-- Baris 1: Ke Kiri -->\n  <div class=\"lcl-row\">\n    <div class=\"lcl-track lcl-left\">\n      <div class=\"lcl-group\">\n        <div class=\"lcl-pill\"><img src=\"assets/logo/awancloud.png\" alt=\"AwanCloud\" /><span>AwanCloud</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/karsalab.png\" alt=\"KarsaLab\" /><span>KarsaLab</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/lokapay.png\" alt=\"LokaPay\" /><span>LokaPay</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/nusantara-ai.png\" alt=\"NusantaraAI\" /><span>NusantaraAI</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/pijarmedia.png\" alt=\"PijarMedia\" /><span>PijarMedia</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/geraktech.png\" alt=\"GerakTech\" /><span>GerakTech</span></div>\n      </div>\n      <div class=\"lcl-group\" aria-hidden=\"true\">\n        <div class=\"lcl-pill\"><img src=\"assets/logo/awancloud.png\" alt=\"AwanCloud\" /><span>AwanCloud</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/karsalab.png\" alt=\"KarsaLab\" /><span>KarsaLab</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/lokapay.png\" alt=\"LokaPay\" /><span>LokaPay</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/nusantara-ai.png\" alt=\"NusantaraAI\" /><span>NusantaraAI</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/pijarmedia.png\" alt=\"PijarMedia\" /><span>PijarMedia</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/geraktech.png\" alt=\"GerakTech\" /><span>GerakTech</span></div>\n      </div>\n    </div>\n  </div>\n  <!-- Baris 2: Ke Kanan -->\n  <div class=\"lcl-row\">\n    <div class=\"lcl-track lcl-right\">\n      <div class=\"lcl-group\">\n        <div class=\"lcl-pill\"><img src=\"assets/logo/geraktech.png\" alt=\"GerakTech\" /><span>GerakTech</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/pijarmedia.png\" alt=\"PijarMedia\" /><span>PijarMedia</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/nusantara-ai.png\" alt=\"NusantaraAI\" /><span>NusantaraAI</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/lokapay.png\" alt=\"LokaPay\" /><span>LokaPay</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/karsalab.png\" alt=\"KarsaLab\" /><span>KarsaLab</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/awancloud.png\" alt=\"AwanCloud\" /><span>AwanCloud</span></div>\n      </div>\n      <div class=\"lcl-group\" aria-hidden=\"true\">\n        <div class=\"lcl-pill\"><img src=\"assets/logo/geraktech.png\" alt=\"GerakTech\" /><span>GerakTech</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/pijarmedia.png\" alt=\"PijarMedia\" /><span>PijarMedia</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/nusantara-ai.png\" alt=\"NusantaraAI\" /><span>NusantaraAI</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/lokapay.png\" alt=\"LokaPay\" /><span>LokaPay</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/karsalab.png\" alt=\"KarsaLab\" /><span>KarsaLab</span></div>\n        <div class=\"lcl-pill\"><img src=\"assets/logo/awancloud.png\" alt=\"AwanCloud\" /><span>AwanCloud</span></div>\n      </div>\n    </div>\n  </div>\n</div>\n```"
  },
  {
    id: "guide-09",
    slug: "ui-kit-trust-bar-partner-strip",
    title: "UI Kit 05 — Trust Bar / Partner Strip (.tb-*) Social Proof Hero",
    excerpt: "Layout siap pakai di bawah Hero Section lengkap dengan headline social proof, badge rating ★ 4.9/5, dan barisan logo mitra bergerak halus.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 4,
    updated_at: "2026-12-17T11:15:00+07:00",
    content_md: "## Ringkasan Komponen (Eksklusif Member)\nKomponen **Trust Bar / Partner Strip** (`.tb-*`) dirancang khusus untuk ditempatkan tepat di bawah tombol CTA utama pada Hero Section landing page. Menggabungkan badge rating singkat (`★ 4.9/5`), headline *social proof*, dan marquee logo mitra dalam satu blok konversi.\n\n## Cara Kustomisasi Cepat\n1. Ganti teks headline di dalam `.tb-title` dan badge rating di `.tb-rating` sesuai metrik bisnis Anda.\n2. Seluruh class memakai prefix `.tb-` sehingga tidak bentrok dengan Tailwind CSS, WordPress, atau Webflow.\n3. Ubah kecepatan aliran melalui variabel `--tb-speed`.\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS)\n```html\n<style>\n/* === TRUST BAR / PARTNER STRIP (.tb-*) === */\n.tb-section {\n  --tb-speed: 24s;\n  width: 100%;\n  padding: 28px 20px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 16px;\n  text-align: center;\n  font-family: system-ui, -apple-system, sans-serif;\n  box-sizing: border-box;\n}\n.tb-header {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  margin-bottom: 20px;\n}\n.tb-rating {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 10px;\n  border-radius: 99px;\n  background: #fef3c7;\n  color: #b45309;\n  font-size: 12px;\n  font-weight: 700;\n}\n.tb-title {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: #334155;\n  letter-spacing: 0.02em;\n}\n.tb-marquee {\n  width: 100%;\n  overflow: hidden;\n  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%);\n  mask-image: linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%);\n}\n.tb-track {\n  display: flex;\n  width: max-content;\n  animation: tb-scroll var(--tb-speed) linear infinite;\n}\n.tb-marquee:hover .tb-track { animation-play-state: paused; }\n.tb-group {\n  display: flex;\n  align-items: center;\n  flex-shrink: 0;\n}\n.tb-logo {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 24px;\n  font-size: 15px;\n  font-weight: 700;\n  color: #334155;\n  white-space: nowrap;\n  transition: filter 0.3s, opacity 0.3s;\n}\n.tb-logo img { height: 28px; width: auto; display: block; }\n@keyframes tb-scroll {\n  0% { transform: translate3d(0, 0, 0); }\n  100% { transform: translate3d(-50%, 0, 0); }\n}\n</style>\n\n<!-- Trust Bar / Partner Strip untuk Hero Landing Page -->\n<section class=\"tb-section\">\n  <div class=\"tb-header\">\n    <span class=\"tb-rating\">&#9733; 4.9/5 Rating</span>\n    <p class=\"tb-title\">Dipercaya oleh 500+ Brand &amp; Instansi di Indonesia</p>\n  </div>\n  <div class=\"tb-marquee\">\n    <div class=\"tb-track\">\n      <div class=\"tb-group\">\n        <div class=\"tb-logo\"><img src=\"assets/logo/awancloud.png\" alt=\"AwanCloud\" /><span>AwanCloud</span></div>\n        <div class=\"tb-logo\"><img src=\"assets/logo/karsalab.png\" alt=\"KarsaLab\" /><span>KarsaLab</span></div>\n        <div class=\"tb-logo\"><img src=\"assets/logo/lokapay.png\" alt=\"LokaPay\" /><span>LokaPay</span></div>\n        <div class=\"tb-logo\"><img src=\"assets/logo/nusantara-ai.png\" alt=\"NusantaraAI\" /><span>NusantaraAI</span></div>\n        <div class=\"tb-logo\"><img src=\"assets/logo/pijarmedia.png\" alt=\"PijarMedia\" /><span>PijarMedia</span></div>\n        <div class=\"tb-logo\"><img src=\"assets/logo/geraktech.png\" alt=\"GerakTech\" /><span>GerakTech</span></div>\n      </div>\n      <div class=\"tb-group\" aria-hidden=\"true\">\n        <div class=\"tb-logo\"><img src=\"assets/logo/awancloud.png\" alt=\"AwanCloud\" /><span>AwanCloud</span></div>\n        <div class=\"tb-logo\"><img src=\"assets/logo/karsalab.png\" alt=\"KarsaLab\" /><span>KarsaLab</span></div>\n        <div class=\"tb-logo\"><img src=\"assets/logo/lokapay.png\" alt=\"LokaPay\" /><span>LokaPay</span></div>\n        <div class=\"tb-logo\"><img src=\"assets/logo/nusantara-ai.png\" alt=\"NusantaraAI\" /><span>NusantaraAI</span></div>\n        <div class=\"tb-logo\"><img src=\"assets/logo/pijarmedia.png\" alt=\"PijarMedia\" /><span>PijarMedia</span></div>\n        <div class=\"tb-logo\"><img src=\"assets/logo/geraktech.png\" alt=\"GerakTech\" /><span>GerakTech</span></div>\n      </div>\n    </div>\n  </div>\n</section>\n```"
  },
  {
    id: "guide-10",
    slug: "ui-kit-infinite-logo-carousel-slider",
    title: "UI Kit 03 — Infinite Logo Carousel / Slider (.lc-*) Vanilla JS",
    excerpt: "Carousel kartu logo interaktif dengan tombol Prev/Next, indikator dot, auto-play pause on hover, dan grid responsif tanpa library eksternal (<35 baris JS).",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 5,
    updated_at: "2026-12-17T11:20:00+07:00",
    content_md: "## Ringkasan Komponen (Eksklusif Member)\nKomponen **Infinite Logo Carousel / Slider** (`.lc-*`) menyajikan kartu logo secara bertahap per slide lengkap dengan tombol navigasi **Prev/Next**, indikator **dot aktif**, **auto-play** yang otomatis jeda saat di-hover, dan layout grid responsif (`3 kolom` di desktop menjadi `1 kolom` di mobile) dengan murni Vanilla JS kurang dari 35 baris.\n\n## Cara Kustomisasi Cepat\n1. Sertakan blok `<script>` di bagian bawah agar tombol Prev/Next, indikator dot, dan auto-play langsung bekerja.\n2. Ubah interval pergantian slide pada konstanta `intervalMs` (default `2640` ms).\n3. Tidak membutuhkan library berat seperti Swiper atau Slick — cukup tempel HTML, CSS, dan JS di bawah ini.\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS + Vanilla JS)\n```html\n<style>\n/* === INFINITE LOGO CAROUSEL (.lc-*) === */\n.lc-root {\n  width: 100%;\n  font-family: system-ui, -apple-system, sans-serif;\n  box-sizing: border-box;\n}\n.lc-viewport {\n  overflow: hidden;\n  border-radius: 14px;\n}\n.lc-slides {\n  display: flex;\n  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.lc-slide {\n  min-width: 100%;\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 14px;\n  padding: 4px;\n  box-sizing: border-box;\n}\n@media (max-width: 640px) {\n  .lc-slide { grid-template-columns: 1fr; }\n}\n.lc-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 20px 16px;\n  text-align: center;\n  transition: border-color 0.25s ease, transform 0.25s ease;\n}\n.lc-card:hover {\n  border-color: #6366f1;\n  transform: translateY(-2px);\n}\n.lc-card-inner {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  color: #0f172a;\n  font-weight: 700;\n  font-size: 15px;\n  transition: filter 0.3s ease, opacity 0.3s ease;\n}\n.lc-card-inner img { height: 32px; width: auto; }\n.lc-card-inner small {\n  font-size: 11px;\n  font-weight: 500;\n  color: #64748b;\n}\n.lc-controls {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: 14px;\n}\n.lc-btn {\n  padding: 7px 14px;\n  border-radius: 8px;\n  border: 1px solid #e2e8f0;\n  background: #ffffff;\n  color: #0f172a;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: border-color 0.2s;\n}\n.lc-btn:hover { border-color: #6366f1; }\n.lc-dots { display: flex; gap: 6px; }\n.lc-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 99px;\n  border: none;\n  background: #cbd5e1;\n  cursor: pointer;\n  transition: width 0.3s, background 0.3s;\n}\n.lc-dot.lc-active {\n  width: 24px;\n  background: #6366f1;\n}\n</style>\n\n<!-- Infinite Logo Carousel: Dilengkapi Prev/Next, Dots, & Auto-Play -->\n<div class=\"lc-root\" id=\"lc-demo\">\n  <div class=\"lc-viewport\">\n    <div class=\"lc-slides\">\n      <div class=\"lc-slide\">\n        <div class=\"lc-card\"><div class=\"lc-card-inner\"><img src=\"assets/logo/awancloud.png\" alt=\"AwanCloud\" /><span>AwanCloud</span><small>Cloud</small></div></div>\n        <div class=\"lc-card\"><div class=\"lc-card-inner\"><img src=\"assets/logo/karsalab.png\" alt=\"KarsaLab\" /><span>KarsaLab</span><small>Studio</small></div></div>\n        <div class=\"lc-card\"><div class=\"lc-card-inner\"><img src=\"assets/logo/lokapay.png\" alt=\"LokaPay\" /><span>LokaPay</span><small>Fintech</small></div></div>\n      </div>\n      <div class=\"lc-slide\">\n        <div class=\"lc-card\"><div class=\"lc-card-inner\"><img src=\"assets/logo/nusantara-ai.png\" alt=\"NusantaraAI\" /><span>NusantaraAI</span><small>AI Tech</small></div></div>\n        <div class=\"lc-card\"><div class=\"lc-card-inner\"><img src=\"assets/logo/pijarmedia.png\" alt=\"PijarMedia\" /><span>PijarMedia</span><small>Media</small></div></div>\n        <div class=\"lc-card\"><div class=\"lc-card-inner\"><img src=\"assets/logo/geraktech.png\" alt=\"GerakTech\" /><span>GerakTech</span><small>Logistik</small></div></div>\n      </div>\n    </div>\n  </div>\n  <div class=\"lc-controls\">\n    <button type=\"button\" class=\"lc-btn lc-prev\">&larr; Prev</button>\n    <div class=\"lc-dots\">\n      <button type=\"button\" class=\"lc-dot lc-active\" aria-label=\"Slide 1\"></button>\n      <button type=\"button\" class=\"lc-dot\" aria-label=\"Slide 2\"></button>\n    </div>\n    <button type=\"button\" class=\"lc-btn lc-next\">Next &rarr;</button>\n  </div>\n</div>\n\n<script>\n// Vanilla JS Ringan untuk Logo Carousel (Zero Dependency)\n(function() {\n  const root = document.getElementById('lc-demo');\n  if (!root) return;\n  const track = root.querySelector('.lc-slides');\n  const slides = root.querySelectorAll('.lc-slide');\n  const dots = root.querySelectorAll('.lc-dot');\n  let idx = 0, timer = null;\n  const intervalMs = 2640;\n\n  function go(n) {\n    idx = (n + slides.length) % slides.length;\n    track.style.transform = 'translateX(-' + (idx * 100) + '%)';\n    dots.forEach((d, i) => d.classList.toggle('lc-active', i === idx));\n  }\n  function start() { stop(); timer = setInterval(() => go(idx + 1), intervalMs); }\n  function stop() { if (timer) clearInterval(timer); }\n\n  root.querySelector('.lc-prev').addEventListener('click', () => { go(idx - 1); start(); });\n  root.querySelector('.lc-next').addEventListener('click', () => { go(idx + 1); start(); });\n  dots.forEach((d, i) => d.addEventListener('click', () => { go(i); start(); }));\n  root.addEventListener('mouseenter', stop);\n  root.addEventListener('mouseleave', start);\n  start();\n})();\n</script>\n```"
  },
  {
    id: "guide-11",
    slug: "ui-kit-sd-reversible-scroll-reveal",
    title: "UI Kit 06 — Bidirectional / Reversible Scroll Reveal (.sd-reveal-*)",
    excerpt: "Animasi muncul dari 4 arah (kiri, kanan, bawah, zoom) dengan IntersectionObserver yang otomatis sembunyi kembali saat di-scroll ke atas.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "public",
    reading_time_min: 4,
    updated_at: "2026-12-17T19:10:00+07:00",
    content_md: "## Ringkasan Komponen (Akses Publik)\nKomponen **Bidirectional / Reversible Scroll Reveal** (`.sd-reveal-*`) memunculkan elemen dari 4 arah berbeda (`left`, `right`, `up`, `zoom`) saat memasuki viewport menggunakan **IntersectionObserver** bawaan browser (zero dependency). Saat mode `reversible = true` aktif, elemen otomatis kembali tersembunyi ketika pengguna menggulir balik ke atas.\n\n## Cara Kustomisasi Cepat\n1. Ubah atribut `data-dir` pada tiap `.sd-reveal-item` ke `left`, `right`, `up`, atau `zoom`.\n2. Ubah `const reversible = true;` menjadi `false` bila Anda ingin elemen tetap terlihat setelah muncul sekali.\n3. Semua class menggunakan prefix `.sd-reveal-*` sehingga aman ditempel ke Tailwind CSS, WordPress, Webflow, React, maupun HTML statis.\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS + Vanilla JS)\n```html\n<style>\n/* === BIDIRECTIONAL / REVERSIBLE SCROLL REVEAL (.sd-reveal-*) === */\n.sd-reveal-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n  font-family: system-ui, -apple-system, sans-serif;\n  padding: 8px;\n}\n.sd-reveal-item {\n  padding: 20px;\n  border-radius: 16px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  color: #0f172a;\n  opacity: 0;\n  will-change: transform, opacity;\n  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.65s ease;\n}\n.sd-reveal-item h3 { margin: 0; font-size: 16px; font-weight: 700; }\n.sd-reveal-item p { color: #475569; margin: 6px 0 0; font-size: 13px; }\n.sd-reveal-item[data-dir=\"left\"]  { transform: translate3d(-48px, 0, 0); }\n.sd-reveal-item[data-dir=\"right\"] { transform: translate3d(48px, 0, 0); }\n.sd-reveal-item[data-dir=\"up\"]    { transform: translate3d(0, 44px, 0); }\n.sd-reveal-item[data-dir=\"zoom\"]  { transform: scale(0.85); }\n.sd-reveal-item.sd-visible {\n  opacity: 1;\n  transform: translate3d(0, 0, 0) scale(1);\n}\n</style>\n\n<!-- Bidirectional / Reversible Scroll Reveal (.sd-reveal-*) -->\n<div class=\"sd-reveal-grid\">\n  <div class=\"sd-reveal-item\" data-dir=\"left\"><h3>Masuk dari Kiri</h3><p>Meluncur halus dengan translate3d(-48px, 0, 0).</p></div>\n  <div class=\"sd-reveal-item\" data-dir=\"right\"><h3>Masuk dari Kanan</h3><p>Pasangan simetris untuk layout dua kolom.</p></div>\n  <div class=\"sd-reveal-item\" data-dir=\"up\"><h3>Naik dari Bawah</h3><p>Pola universal untuk kartu fitur &amp; artikel.</p></div>\n  <div class=\"sd-reveal-item\" data-dir=\"zoom\"><h3>Zoom Scale</h3><p>Kombinasi scale(0.85) dan opacity lembut.</p></div>\n</div>\n\n<script>\n(function() {\n  const reversible = true; // true = sembunyi lagi saat scroll balik ke atas\n  const items = document.querySelectorAll('.sd-reveal-item');\n  const observer = new IntersectionObserver((entries) => {\n    entries.forEach((entry) => {\n      if (entry.isIntersecting) {\n        entry.target.classList.add('sd-visible');\n      } else if (reversible) {\n        entry.target.classList.remove('sd-visible');\n      }\n    });\n  }, { threshold: 0.18 });\n  items.forEach((el) => observer.observe(el));\n})();\n</script>\n```"
  },
  {
    id: "guide-12",
    slug: "ui-kit-sd-staggered-reveal",
    title: "UI Kit 07 — Staggered Reveal Muncul Bergiliran (.sd-stagger-*)",
    excerpt: "Grid 6 kartu fitur yang muncul beruntun dengan jeda otomatis (120ms) dan reset terbalik saat di-scroll ke atas tanpa library eksternal.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "public",
    reading_time_min: 4,
    updated_at: "2026-12-17T19:12:00+07:00",
    content_md: "## Ringkasan Komponen (Akses Publik)\nKomponen **Staggered Reveal** (`.sd-stagger-*`) menggunakan satu `IntersectionObserver` pada container grid untuk memunculkan kartu fitur secara beruntun dengan jeda (`transition-delay`) kelipatan indeks. Saat pengguna menggulir balik ke atas, urutan jeda dibalik otomatis sehingga kartu menyembunyikan diri dengan ritme halus.\n\n## Cara Kustomisasi Cepat\n1. Ubah konstanta `staggerMs = 120` (ms) untuk mengatur tempo kemunculan antar kartu (misal `80` untuk cepat, `180` untuk dramatis).\n2. Setel `reversible = false` jika hanya ingin animasi berjalan satu kali saat pertama terlihat.\n3. Grid otomatis menyesuaikan jumlah kolom secara responsif lewat `repeat(auto-fit, minmax(180px, 1fr))`.\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS + Vanilla JS)\n```html\n<style>\n/* === STAGGERED REVEAL: MUNCUL BERGILIRAN (.sd-stagger-*) === */\n.sd-stagger-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 14px;\n  font-family: system-ui, -apple-system, sans-serif;\n  padding: 8px;\n}\n.sd-stagger-card {\n  padding: 18px;\n  border-radius: 16px;\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  color: #0f172a;\n  opacity: 0;\n  transform: translate3d(0, 36px, 0) scale(0.96);\n  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease;\n}\n.sd-stagger-card h4 { margin: 0; font-size: 15px; font-weight: 700; }\n.sd-stagger-card p { color: #475569; margin: 6px 0 0; font-size: 13px; }\n.sd-stagger-grid.sd-visible .sd-stagger-card {\n  opacity: 1;\n  transform: translate3d(0, 0, 0) scale(1);\n}\n</style>\n\n<!-- Staggered Reveal: Muncul Bergiliran (.sd-stagger-*) -->\n<div class=\"sd-stagger-grid\" id=\"sdStaggerGrid\">\n  <div class=\"sd-stagger-card\"><h4>01. Deteksi Viewport</h4><p>Satu observer ringan untuk seluruh grid.</p></div>\n  <div class=\"sd-stagger-card\"><h4>02. Delay Beruntun</h4><p>Jeda +120ms kelipatan tiap kartu.</p></div>\n  <div class=\"sd-stagger-card\"><h4>03. Reset Otomatis</h4><p>Urutan terbalik saat scroll balik ke atas.</p></div>\n  <div class=\"sd-stagger-card\"><h4>04. Responsif Penuh</h4><p>Otomatis adaptif di desktop &amp; mobile.</p></div>\n  <div class=\"sd-stagger-card\"><h4>05. Kurva Alami</h4><p>Easing cubic-bezier(0.22, 1, 0.36, 1).</p></div>\n  <div class=\"sd-stagger-card\"><h4>06. Zero Dependency</h4><p>100% Vanilla HTML, CSS &amp; JS.</p></div>\n</div>\n\n<script>\n(function() {\n  const grid = document.getElementById('sdStaggerGrid');\n  if (!grid) return;\n  const cards = grid.querySelectorAll('.sd-stagger-card');\n  const staggerMs = 120; // Jeda antar kartu (ms)\n  const reversible = true; // true = reset saat scroll balik ke atas\n\n  function setDelays(entering) {\n    cards.forEach((c, i) => {\n      const d = entering ? i * staggerMs : (cards.length - 1 - i) * Math.round(staggerMs * 0.45);\n      c.style.transitionDelay = d + 'ms';\n    });\n  }\n  setDelays(true);\n\n  const observer = new IntersectionObserver((entries) => {\n    entries.forEach((e) => {\n      if (e.isIntersecting) {\n        setDelays(true);\n        grid.classList.add('sd-visible');\n      } else if (reversible) {\n        setDelays(false);\n        grid.classList.remove('sd-visible');\n      }\n    });\n  }, { threshold: 0.16 });\n  observer.observe(grid);\n})();\n</script>\n```"
  },
  {
    id: "guide-13",
    slug: "ui-kit-sd-multi-layer-parallax",
    title: "UI Kit 08 — Multi-Layer Parallax Scrolling 60fps (.sd-parallax-*)",
    excerpt: "Efek kedalaman multi-lapisan berbasis data-speed, requestAnimationFrame, dan translate3d() GPU-composited tanpa memicu layout reflow.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 5,
    updated_at: "2026-12-17T19:14:00+07:00",
    content_md: "## Ringkasan Komponen (Eksklusif Member)\nKomponen **Multi-Layer Parallax Scrolling** (`.sd-parallax-*`) menggerakkan lapisan latar belakang, elemen tengah, dan tipografi depan dengan kecepatan berbeda melalui atribut `data-speed`. Seluruh kalkulasi berjalan di dalam `requestAnimationFrame` dan hanya mengubah `translate3d()` agar mulus 60fps.\n\n## Cara Kustomisasi Cepat\n1. Atur kecepatan tiap lapisan melalui atribut `data-speed` (semakin besar nilainya, semakin cepat lapisan bergerak).\n2. Ubah nilai `const intensity = 1.0;` (rentang `0.5` hingga `2.0`) untuk memperkuat atau memperhalus kedalaman parallax.\n3. Gunakan `overflow-x: clip` (bukan `overflow: hidden`) pada `html, body` agar aman digabungkan dengan section `sticky`.\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS + Vanilla JS)\n```html\n<style>\n/* === MULTI-LAYER PARALLAX SCROLLING (.sd-parallax-*) === */\n.sd-parallax-stage {\n  position: relative;\n  height: 360px;\n  border-radius: 20px;\n  overflow: hidden;\n  background: #0f172a;\n  border: 1px solid rgba(148, 163, 184, 0.2);\n  display: grid;\n  place-items: center;\n  font-family: system-ui, -apple-system, sans-serif;\n  color: #f8fafc;\n}\n.sd-parallax-layer {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  will-change: transform;\n  pointer-events: none;\n}\n.sd-parallax-bg {\n  inset: -50px;\n  background-image:\n    radial-gradient(circle at 25% 25%, rgba(56, 189, 248, 0.28), transparent 50%),\n    radial-gradient(circle at 75% 75%, rgba(192, 132, 252, 0.26), transparent 52%);\n}\n.sd-parallax-card {\n  padding: 14px 22px;\n  border-radius: 14px;\n  background: rgba(17, 28, 51, 0.86);\n  border: 1px solid rgba(148, 163, 184, 0.3);\n  font-weight: 700;\n  font-size: 13px;\n}\n.sd-parallax-front h2 {\n  margin: 0;\n  font-size: clamp(1.8rem, 5vw, 3.2rem);\n  letter-spacing: -0.03em;\n  background: linear-gradient(135deg, #38bdf8, #818cf8, #c084fc);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\n</style>\n\n<!-- Multi-Layer Parallax (.sd-parallax-*) -->\n<section class=\"sd-parallax-stage\" id=\"sdParallax\">\n  <div class=\"sd-parallax-layer sd-parallax-bg\" data-speed=\"0.15\"></div>\n  <div class=\"sd-parallax-layer sd-parallax-mid\" data-speed=\"0.45\">\n    <div class=\"sd-parallax-card\">Layer Tengah (0.45x GPU)</div>\n  </div>\n  <div class=\"sd-parallax-layer sd-parallax-front\" data-speed=\"0.85\">\n    <h2>DEPTH IN MOTION</h2>\n  </div>\n</section>\n\n<script>\n(function() {\n  const stage = document.getElementById('sdParallax');\n  if (!stage) return;\n  const layers = stage.querySelectorAll('.sd-parallax-layer');\n  const intensity = 1.0; // Rentang 0.5 - 2.0\n\n  function update() {\n    const rect = stage.getBoundingClientRect();\n    const delta = (window.innerHeight / 2 - (rect.top + rect.height / 2)) * 0.25 * intensity;\n    layers.forEach((el) => {\n      const speed = parseFloat(el.dataset.speed || '0.3');\n      el.style.transform = 'translate3d(0, ' + Math.round(delta * speed) + 'px, 0)';\n    });\n  }\n  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });\n  update();\n})();\n</script>\n```"
  },
  {
    id: "guide-14",
    slug: "ui-kit-sd-scroll-scrubbing-3d",
    title: "UI Kit 09 — Scroll Scrubbing 3D Timeline (.sd-scrub-*)",
    excerpt: "Animasi 3D perspective & progress bar yang terikat 100% presisi 0%–100% pada posisi scroll di dalam sticky track 220vh.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 5,
    updated_at: "2026-12-17T19:16:00+07:00",
    content_md: "## Ringkasan Komponen (Eksklusif Member)\nKomponen **Scroll Scrubbing 3D** (`.sd-scrub-*`) mengikat rotasi `rotateY`, skala `scale`, dan bilah progres secara langsung ke rasio posisi scroll (`0` hingga `1`) di dalam track `220vh`. Gulir ke bawah memutar maju frame-demi-frame, dan gulir ke atas langsung memutar balik tanpa loncatan.\n\n## Cara Kustomisasi Cepat\n1. **Wajib**: Pastikan `html, body` memakai `overflow-x: clip` (bukan `overflow: hidden`) agar `position: sticky` bekerja mulus.\n2. Ubah tinggi `.sd-scrub-track` (misal `180vh` atau `260vh`) untuk mengatur panjang lintasan scrub.\n3. Sesuaikan `const intensity = 1.0;` untuk mengubah sudut rotasi 3D kartu.\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS + Vanilla JS)\n```html\n<style>\n/* === SCROLL SCRUBBING 3D (.sd-scrub-*) === */\n.sd-scrub-track {\n  position: relative;\n  height: 220vh;\n  font-family: system-ui, -apple-system, sans-serif;\n}\n.sd-scrub-sticky {\n  position: sticky;\n  top: 24px;\n  height: 75vh;\n  min-height: 260px;\n  border-radius: 22px;\n  background: #0f172a;\n  border: 1px solid rgba(148, 163, 184, 0.22);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  perspective: 1000px;\n  overflow: hidden;\n}\n.sd-scrub-card {\n  width: min(290px, 82vw);\n  padding: 24px;\n  border-radius: 20px;\n  background: #111c33;\n  border: 1px solid rgba(56, 189, 248, 0.35);\n  color: #f8fafc;\n  text-align: center;\n  will-change: transform;\n}\n.sd-scrub-card strong { font-size: 28px; color: #38bdf8; display: block; }\n.sd-scrub-card h3 { margin: 6px 0 4px; font-size: 17px; }\n.sd-scrub-card p { color: #94a3b8; font-size: 13px; margin: 0; }\n.sd-scrub-bar {\n  position: absolute;\n  bottom: 18px;\n  left: 22px;\n  right: 22px;\n  height: 6px;\n  border-radius: 99px;\n  background: rgba(148, 163, 184, 0.2);\n  overflow: hidden;\n}\n.sd-scrub-fill {\n  height: 100%;\n  width: 0%;\n  background: linear-gradient(90deg, #38bdf8, #818cf8, #c084fc);\n}\n</style>\n\n<!-- Scroll Scrubbing 3D (.sd-scrub-*) -->\n<section class=\"sd-scrub-track\" id=\"sdScrubTrack\">\n  <div class=\"sd-scrub-sticky\">\n    <div class=\"sd-scrub-card\" id=\"sdScrubCard\">\n      <strong id=\"sdScrubPct\">0%</strong>\n      <h3>Scroll Scrubbing 3D</h3>\n      <p>Gulir maju &amp; mundur untuk mengontrol animasi.</p>\n    </div>\n    <div class=\"sd-scrub-bar\"><div class=\"sd-scrub-fill\" id=\"sdScrubFill\"></div></div>\n  </div>\n</section>\n\n<script>\n(function() {\n  const track = document.getElementById('sdScrubTrack');\n  const card = document.getElementById('sdScrubCard');\n  const pctEl = document.getElementById('sdScrubPct');\n  const fillEl = document.getElementById('sdScrubFill');\n  if (!track || !card) return;\n  const intensity = 1.0;\n\n  function update() {\n    const rect = track.getBoundingClientRect();\n    const total = track.offsetHeight - window.innerHeight;\n    const p = Math.min(1, Math.max(0, total > 0 ? -rect.top / total : 0));\n    const rotY = (-24 + p * 48) * intensity;\n    const scale = 0.88 + p * 0.2;\n    card.style.transform = 'rotateY(' + rotY.toFixed(1) + 'deg) scale(' + scale.toFixed(3) + ')';\n    pctEl.textContent = Math.round(p * 100) + '%';\n    fillEl.style.width = (p * 100).toFixed(1) + '%';\n  }\n  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });\n  update();\n})();\n</script>\n```"
  },
  {
    id: "guide-15",
    slug: "ui-kit-sd-pinned-scrollytelling",
    title: "UI Kit 10 — Pinned / Sticky Scrollytelling Split-Screen (.sd-pinned-*)",
    excerpt: "Panggung split-screen tertahan sepanjang 300vh yang mengaktifkan 4 langkah narasi & panel visual secara presisi maju maupun mundur.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 6,
    updated_at: "2026-12-17T19:18:00+07:00",
    content_md: "## Ringkasan Komponen (Eksklusif Member)\nKomponen **Pinned / Sticky Scrollytelling** (`.sd-pinned-*`) menahan panggung split-screen di layar sepanjang `300vh`. Saat pengguna menggulir melewati 4 tahapan narasi di kolom kiri, panel visual di kolom kanan bertransisi otomatis mengikuti step aktif baik saat gulir ke bawah maupun balik ke atas.\n\n## Cara Kustomisasi Cepat\n1. **Wajib**: Jangan gunakan `overflow: hidden` pada `html` atau `body` — selalu gunakan `overflow-x: clip`.\n2. Tambah atau kurangi `.sd-pinned-step` dan sesuaikan array `titles` di dalam blok `<script>`.\n3. Cocok untuk menjelaskan alur produk, fitur SaaS bertahap, atau studi kasus interaktif.\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS + Vanilla JS)\n```html\n<style>\n/* === PINNED / STICKY SCROLLYTELLING (.sd-pinned-*) === */\n.sd-pinned-track {\n  position: relative;\n  height: 300vh;\n  font-family: system-ui, -apple-system, sans-serif;\n}\n.sd-pinned-sticky {\n  position: sticky;\n  top: 24px;\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 18px;\n  align-items: stretch;\n}\n.sd-pinned-steps { display: flex; flex-direction: column; gap: 10px; }\n.sd-pinned-step {\n  padding: 14px 16px;\n  border-radius: 14px;\n  background: #111c33;\n  border: 1px solid rgba(148, 163, 184, 0.2);\n  color: #f8fafc;\n  opacity: 0.45;\n  transition: opacity 0.3s, border-color 0.3s, transform 0.3s;\n}\n.sd-pinned-step h4 { margin: 0; font-size: 14px; }\n.sd-pinned-step p { color: #94a3b8; margin: 4px 0 0; font-size: 12.5px; }\n.sd-pinned-step.sd-active {\n  opacity: 1;\n  border-color: #38bdf8;\n  transform: translate3d(6px, 0, 0);\n}\n.sd-pinned-visual {\n  min-height: 240px;\n  padding: 24px;\n  border-radius: 20px;\n  background: #0f172a;\n  border: 1px solid #38bdf8;\n  color: #f8fafc;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  text-align: center;\n  gap: 8px;\n}\n#sdPinnedBadge {\n  font-family: ui-monospace, monospace;\n  font-size: 11px;\n  font-weight: 800;\n  color: #38bdf8;\n  padding: 4px 10px;\n  border-radius: 99px;\n  background: rgba(56, 189, 248, 0.16);\n}\n</style>\n\n<!-- Pinned / Sticky Scrollytelling (.sd-pinned-*) -->\n<section class=\"sd-pinned-track\" id=\"sdPinnedTrack\">\n  <div class=\"sd-pinned-sticky\">\n    <div class=\"sd-pinned-steps\">\n      <div class=\"sd-pinned-step sd-active\"><h4>01. Arsitektur</h4><p>Struktur sticky bebas overflow:hidden.</p></div>\n      <div class=\"sd-pinned-step\"><h4>02. Responsivitas</h4><p>CSS Grid adaptif di desktop &amp; mobile.</p></div>\n      <div class=\"sd-pinned-step\"><h4>03. Performa 60fps</h4><p>Sinkronisasi 1x requestAnimationFrame.</p></div>\n      <div class=\"sd-pinned-step\"><h4>04. Siap Produksi</h4><p>Scoped class .sd-* anti-bentrok.</p></div>\n    </div>\n    <div class=\"sd-pinned-visual\" id=\"sdPinnedVisual\">\n      <span id=\"sdPinnedBadge\">STEP 1 / 4</span>\n      <h3 id=\"sdPinnedTitle\" style=\"margin:0;\">01. Arsitektur</h3>\n    </div>\n  </div>\n</section>\n\n<script>\n(function() {\n  const track = document.getElementById('sdPinnedTrack');\n  if (!track) return;\n  const steps = track.querySelectorAll('.sd-pinned-step');\n  const badge = document.getElementById('sdPinnedBadge');\n  const title = document.getElementById('sdPinnedTitle');\n  const titles = ['01. Arsitektur', '02. Responsivitas', '03. Performa 60fps', '04. Siap Produksi'];\n\n  function update() {\n    const rect = track.getBoundingClientRect();\n    const total = track.offsetHeight - window.innerHeight;\n    const p = Math.min(0.999, Math.max(0, total > 0 ? -rect.top / total : 0));\n    const idx = Math.floor(p * steps.length);\n    steps.forEach((el, i) => el.classList.toggle('sd-active', i === idx));\n    badge.textContent = 'STEP ' + (idx + 1) + ' / ' + steps.length;\n    title.textContent = titles[idx];\n  }\n  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });\n  update();\n})();\n</script>\n```"
  },
  {
    id: "guide-16",
    slug: "ui-kit-wm-ambient-brand-mascot",
    title: "UI Kit 11 — Ambient Brand Mascot & Eye-Tracking (.wm-*)",
    excerpt: "Maskot pendamping selalu hadir dengan eye-tracking pupil kursor real-time, animasi napas lembut, kedipan natural, dan efek 3D tilt.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 5,
    updated_at: "2026-12-17T23:20:00+07:00",
    content_md: "## Ringkasan Komponen (Eksklusif Member)\nKomponen **Ambient Brand Mascot** (`.wm-*`) menghadirkan karakter SVG vektor yang hidup dengan *eye-tracking* mengikuti arah kursor secara real-time, animasi napas (`wm-breathe`), efek 3D *tilt* saat pointer mendekat, dan reaksi lompat ceria saat diklik.\n\n## Cara Kustomisasi Cepat\n1. Ganti isi `<svg>` dengan karakter maskot brand milikmu sambil mempertahankan class `.wm-pupil`, `.wm-eye-open`, dan `.wm-eye-happy`.\n2. Ubah `const maxOffset = 3.2;` di script untuk mengatur sensitivitas gerakan pupil mata.\n3. Seluruh aturan sudah aman dari bentrok CSS berkat prefix `.wm-*` dan mendukung `prefers-reduced-motion`.\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS + Vanilla JS)\n```html\n<style>\n/* === INTERACTIVE WEB MASCOT BASE (.wm-*) === */\n.wm-stage {\n  min-height: 185px;\n  border-radius: 18px;\n  background: radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.14), transparent 65%), #0f172a;\n  border: 1px solid rgba(148, 163, 184, 0.22);\n  color: #f8fafc;\n  font-family: system-ui, -apple-system, sans-serif;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 18px;\n  position: relative;\n  overflow: hidden;\n}\n.wm-mascot { width: 96px; height: 96px; cursor: pointer; user-select: none; will-change: transform; }\n.wm-svg { width: 100%; height: 100%; overflow: visible; }\n.wm-body { animation: wm-breathe 3s ease-in-out infinite; transform-origin: 50px 85px; }\n.wm-eye-sleep, .wm-eye-dizzy, .wm-eye-happy, .wm-mouth-open, .wm-mouth-dizzy, .wm-dizzy-stars, .wm-zzz { opacity: 0; transition: opacity 0.2s ease; }\n.wm-mascot.wm-poked { animation: wm-jump 0.52s cubic-bezier(0.22, 1, 0.36, 1); }\n.wm-mascot.wm-poked .wm-eye-open, .wm-mascot.wm-poked .wm-mouth-normal { opacity: 0; }\n.wm-mascot.wm-poked .wm-eye-happy, .wm-mascot.wm-poked .wm-mouth-open { opacity: 1; }\n@keyframes wm-breathe { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1.03, 0.97) translateY(1.5px); } }\n@keyframes wm-jump { 0% { transform: scale(1.16, 0.84); } 40% { transform: translateY(-22px) scale(0.92, 1.12); } 100% { transform: none; } }\n@media (prefers-reduced-motion: reduce) { .wm-mascot, .wm-mascot * { animation: none !important; transition: none !important; } }\n.wm-hint { font-size: 12px; color: #94a3b8; }\n</style>\n\n<!-- Ambient Brand Mascot (.wm-*) -->\n<div class=\"wm-stage\" id=\"wmAmbientStage\">\n  <div class=\"wm-mascot\" id=\"wmAmbientMascot\" title=\"Gerakkan kursor & klik aku!\"><svg class=\"wm-svg\" viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\"><g class=\"wm-dizzy-stars\" fill=\"#fbbf24\"><circle cx=\"32\" cy=\"14\" r=\"3.5\"/><circle cx=\"50\" cy=\"8\" r=\"4\"/><circle cx=\"68\" cy=\"14\" r=\"3.5\"/></g><text class=\"wm-zzz\" x=\"72\" y=\"24\" fill=\"#38bdf8\" font-size=\"14\" font-weight=\"900\" font-family=\"sans-serif\">Zzz</text><g class=\"wm-body\"><line x1=\"50\" y1=\"24\" x2=\"50\" y2=\"12\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"10\" r=\"5\" fill=\"#fbbf24\"/><rect x=\"18\" y=\"24\" width=\"64\" height=\"58\" rx=\"20\" fill=\"#0ea5e9\" stroke=\"#bae6fd\" stroke-width=\"3\"/><rect x=\"25\" y=\"33\" width=\"50\" height=\"36\" rx=\"12\" fill=\"#0f172a\"/><ellipse class=\"wm-blush\" cx=\"31\" cy=\"58\" rx=\"4.5\" ry=\"2.5\" fill=\"#f472b6\" opacity=\"0.25\"/><ellipse class=\"wm-blush\" cx=\"69\" cy=\"58\" rx=\"4.5\" ry=\"2.5\" fill=\"#f472b6\" opacity=\"0.25\"/><g class=\"wm-eye-open\"><circle cx=\"39\" cy=\"48\" r=\"6.5\" fill=\"#38bdf8\"/><circle cx=\"61\" cy=\"48\" r=\"6.5\" fill=\"#38bdf8\"/><circle class=\"wm-pupil\" cx=\"39\" cy=\"48\" r=\"3\" fill=\"#ffffff\"/><circle class=\"wm-pupil\" cx=\"61\" cy=\"48\" r=\"3\" fill=\"#ffffff\"/></g><g class=\"wm-eye-sleep\" stroke=\"#38bdf8\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"><path d=\"M33 49 Q39 54 45 49\"/><path d=\"M55 49 Q61 54 67 49\"/></g><g class=\"wm-eye-happy\" stroke=\"#34d399\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\"><path d=\"M33 50 Q39 43 45 50\"/><path d=\"M55 50 Q61 43 67 50\"/></g><g class=\"wm-eye-dizzy\" stroke=\"#fbbf24\" stroke-width=\"2.8\" stroke-linecap=\"round\"><path d=\"M35 44 L43 52 M43 44 L35 52\"/><path d=\"M57 44 L65 52 M65 44 L57 52\"/></g><path class=\"wm-mouth-normal\" d=\"M44 60 Q50 64 56 60\" stroke=\"#38bdf8\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\"/><circle class=\"wm-mouth-open\" cx=\"50\" cy=\"60\" r=\"4.5\" fill=\"#34d399\"/><path class=\"wm-mouth-dizzy\" d=\"M43 61 Q47 57 50 61 T57 61\" stroke=\"#fbbf24\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\"/></g></svg></div>\n  <span class=\"wm-hint\">Gerakkan kursor untuk eye-tracking + 3D tilt, lalu klik maskot!</span>\n</div>\n\n<script>\n(function() {\n  const stage = document.getElementById('wmAmbientStage');\n  const m = document.getElementById('wmAmbientMascot');\n  if (!stage || !m) return;\n  window.addEventListener('pointermove', (e) => {\n    m.querySelectorAll('.wm-pupil').forEach((p) => {\n      const r = p.getBoundingClientRect();\n      const ang = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));\n      p.style.transform = 'translate(' + (Math.cos(ang) * 3.2).toFixed(1) + 'px,' + (Math.sin(ang) * 3.2).toFixed(1) + 'px)';\n    });\n    const sr = stage.getBoundingClientRect();\n    const nx = (e.clientX - sr.left) / sr.width - 0.5;\n    const ny = (e.clientY - sr.top) / sr.height - 0.5;\n    m.style.transform = 'perspective(600px) rotateY(' + (nx * 24).toFixed(1) + 'deg) rotateX(' + (-ny * 18).toFixed(1) + 'deg)';\n  }, { passive: true });\n  stage.addEventListener('pointerleave', () => { m.style.transform = ''; });\n  m.addEventListener('click', () => {\n    m.classList.add('wm-poked');\n    setTimeout(() => m.classList.remove('wm-poked'), 550);\n  });\n})();\n</script>\n```"
  },
  {
    id: "guide-17",
    slug: "ui-kit-wm-scroll-perching-waypoint",
    title: "UI Kit 12 — Scroll-Perching / Waypoint Mascot (.wm-*)",
    excerpt: "Maskot terbang melengkung mengikuti kurva Bezier kuadratik lalu hinggap kenyal (squash-and-stretch) pada titik jangkar kartu atau section.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 5,
    updated_at: "2026-12-17T23:22:00+07:00",
    content_md: "## Ringkasan Komponen (Eksklusif Member)\nKomponen **Scroll-Perching / Waypoint Mascot** (`.wm-*`) menerbangkan maskot secara otomatis ke elemen bertanda `data-wm-anchor` memakai lintasan parabola lembut dan pendaratan *squash-and-stretch*. Cocok untuk memandu perhatian pengunjung pada kartu harga, fitur unggulan, atau CTA.\n\n## Cara Kustomisasi Cepat\n1. Tambahkan atribut `data-wm-anchor` pada kartu atau section target di halamanmu.\n2. Panggil `wmPerchTo(element)` untuk menerbangkan maskot secara manual atau sambungkan dengan `IntersectionObserver` saat scroll.\n3. Ubah durasi `480ms` pada fungsi `flyTo()` agar lintasan lebih gesit atau lebih santai.\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS + Vanilla JS)\n```html\n<style>\n/* === INTERACTIVE WEB MASCOT BASE (.wm-*) === */\n.wm-stage {\n  min-height: 185px;\n  border-radius: 18px;\n  background: radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.14), transparent 65%), #0f172a;\n  border: 1px solid rgba(148, 163, 184, 0.22);\n  color: #f8fafc;\n  font-family: system-ui, -apple-system, sans-serif;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 18px;\n  position: relative;\n  overflow: hidden;\n}\n.wm-mascot { width: 96px; height: 96px; cursor: pointer; user-select: none; will-change: transform; }\n.wm-svg { width: 100%; height: 100%; overflow: visible; }\n.wm-body { animation: wm-breathe 3s ease-in-out infinite; transform-origin: 50px 85px; }\n.wm-eye-sleep, .wm-eye-dizzy, .wm-eye-happy, .wm-mouth-open, .wm-mouth-dizzy, .wm-dizzy-stars, .wm-zzz { opacity: 0; transition: opacity 0.2s ease; }\n.wm-mascot.wm-poked { animation: wm-jump 0.52s cubic-bezier(0.22, 1, 0.36, 1); }\n.wm-mascot.wm-poked .wm-eye-open, .wm-mascot.wm-poked .wm-mouth-normal { opacity: 0; }\n.wm-mascot.wm-poked .wm-eye-happy, .wm-mascot.wm-poked .wm-mouth-open { opacity: 1; }\n@keyframes wm-breathe { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1.03, 0.97) translateY(1.5px); } }\n@keyframes wm-jump { 0% { transform: scale(1.16, 0.84); } 40% { transform: translateY(-22px) scale(0.92, 1.12); } 100% { transform: none; } }\n@media (prefers-reduced-motion: reduce) { .wm-mascot, .wm-mascot * { animation: none !important; transition: none !important; } }\n.wm-perch-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; width: 100%; max-width: 520px; }\n.wm-anchor-card { padding: 14px 10px; border-radius: 12px; background: #131f38; border: 1px solid rgba(148,163,184,0.25); text-align: center; cursor: pointer; font-size: 12px; font-weight: 700; color: #e2e8f0; transition: border-color 0.2s; }\n.wm-anchor-card.is-active { border-color: #38bdf8; box-shadow: 0 0 0 2px rgba(56,189,248,0.22); }\n.wm-flyer { position: absolute; top: 0; left: 0; width: 66px; height: 66px; z-index: 5; pointer-events: none; }\n</style>\n\n<!-- Scroll-Perching / Waypoint Mascot (.wm-*) -->\n<div class=\"wm-stage\" id=\"wmPerchStage\" style=\"padding-top:68px;\">\n  <div class=\"wm-mascot wm-flyer\" id=\"wmPerchMascot\"><svg class=\"wm-svg\" viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\"><g class=\"wm-dizzy-stars\" fill=\"#fbbf24\"><circle cx=\"32\" cy=\"14\" r=\"3.5\"/><circle cx=\"50\" cy=\"8\" r=\"4\"/><circle cx=\"68\" cy=\"14\" r=\"3.5\"/></g><text class=\"wm-zzz\" x=\"72\" y=\"24\" fill=\"#38bdf8\" font-size=\"14\" font-weight=\"900\" font-family=\"sans-serif\">Zzz</text><g class=\"wm-body\"><polygon points=\"22,34 30,16 42,28\" fill=\"#6366f1\"/><polygon points=\"78,34 70,16 58,28\" fill=\"#6366f1\"/><rect x=\"20\" y=\"24\" width=\"60\" height=\"62\" rx=\"28\" fill=\"#818cf8\" stroke=\"#c7d2fe\" stroke-width=\"3\"/><ellipse cx=\"50\" cy=\"68\" rx=\"19\" ry=\"15\" fill=\"#e0e7ff\"/><ellipse class=\"wm-blush\" cx=\"29\" cy=\"56\" rx=\"5\" ry=\"3\" fill=\"#f43f5e\" opacity=\"0.3\"/><ellipse class=\"wm-blush\" cx=\"71\" cy=\"56\" rx=\"5\" ry=\"3\" fill=\"#f43f5e\" opacity=\"0.3\"/><g class=\"wm-eye-open\"><circle cx=\"38\" cy=\"46\" r=\"9.5\" fill=\"#ffffff\"/><circle cx=\"62\" cy=\"46\" r=\"9.5\" fill=\"#ffffff\"/><circle class=\"wm-pupil\" cx=\"38\" cy=\"46\" r=\"4.5\" fill=\"#0f172a\"/><circle class=\"wm-pupil\" cx=\"62\" cy=\"46\" r=\"4.5\" fill=\"#0f172a\"/></g><g class=\"wm-eye-sleep\" stroke=\"#0f172a\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"><path d=\"M31 47 Q38 53 45 47\"/><path d=\"M55 47 Q62 53 69 47\"/></g><g class=\"wm-eye-happy\" stroke=\"#0f172a\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\"><path d=\"M31 48 Q38 40 45 48\"/><path d=\"M55 48 Q62 40 69 48\"/></g><g class=\"wm-eye-dizzy\" stroke=\"#0f172a\" stroke-width=\"2.8\" stroke-linecap=\"round\"><path d=\"M34 42 L42 50 M42 42 L34 50\"/><path d=\"M58 42 L66 50 M66 42 L58 50\"/></g><polygon class=\"wm-mouth-normal\" points=\"45,54 55,54 50,62\" fill=\"#f59e0b\"/><circle class=\"wm-mouth-open\" cx=\"50\" cy=\"58\" r=\"5\" fill=\"#f59e0b\"/><polygon class=\"wm-mouth-dizzy\" points=\"45,56 55,56 50,62\" fill=\"#f59e0b\"/></g></svg></div>\n  <div class=\"wm-perch-grid\">\n    <button type=\"button\" class=\"wm-anchor-card is-active\" data-wm-anchor>Anchor A</button>\n    <button type=\"button\" class=\"wm-anchor-card\" data-wm-anchor>Anchor B</button>\n    <button type=\"button\" class=\"wm-anchor-card\" data-wm-anchor>Anchor C</button>\n  </div>\n</div>\n\n<script>\n(function() {\n  const stage = document.getElementById('wmPerchStage');\n  const mascot = document.getElementById('wmPerchMascot');\n  const cards = Array.from(stage.querySelectorAll('[data-wm-anchor]'));\n  let curX = 30, curY = 12;\n  function perch(el) {\n    cards.forEach((c) => c.classList.toggle('is-active', c === el));\n    const sr = stage.getBoundingClientRect();\n    const r = el.getBoundingClientRect();\n    const tx = r.left - sr.left + r.width / 2 - 33;\n    const ty = r.top - sr.top - 52;\n    const sx = curX, sy = curY, cpX = (sx + tx) / 2, cpY = Math.min(sy, ty) - 36;\n    const t0 = performance.now();\n    function step(now) {\n      const t = Math.min(1, (now - t0) / 460);\n      const e = 1 - Math.pow(1 - t, 3), inv = 1 - e;\n      curX = inv*inv*sx + 2*inv*e*cpX + e*e*tx;\n      curY = inv*inv*sy + 2*inv*e*cpY + e*e*ty;\n      mascot.style.transform = 'translate3d(' + curX.toFixed(1) + 'px,' + curY.toFixed(1) + 'px,0)';\n      if (t < 1) requestAnimationFrame(step);\n    }\n    requestAnimationFrame(step);\n  }\n  cards.forEach((c) => c.addEventListener('click', () => perch(c)));\n  setTimeout(() => perch(cards[0]), 60);\n})();\n</script>\n```"
  },
  {
    id: "guide-18",
    slug: "ui-kit-wm-web-pet-shimeji",
    title: "UI Kit 13 — Web Pet / Browser Shimeji Physics (.wm-*)",
    excerpt: "Maskot mini semi-otonom yang berjalan sendiri, bisa di-drag & drop dengan gravitasi, pantulan lantai, serta mode tidur Zzz.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 6,
    updated_at: "2026-12-17T23:24:00+07:00",
    content_md: "## Ringkasan Komponen (Eksklusif Member)\nKomponen **Web Pet / Browser Shimeji** (`.wm-*`) menggunakan loop fisika `requestAnimationFrame` ringan (gravitasi, pantulan dinding/lantai, dan orientasi arah `scaleX`) sehingga maskot bisa berjalan bebas dan diseret lalu dijatuhkan oleh pengguna.\n\n## Cara Kustomisasi Cepat\n1. Ubah konstanta gravitasi `vy += 0.45` dan faktor pantulan `-vy * 0.35` untuk mengatur bobot karakter.\n2. Gunakan `touch-action: none` pada `.wm-pet` agar interaksi *drag & drop* mulus di layar sentuh mobile.\n3. Tambahkan tombol *Tidur* (`wm-sleeping`) untuk menghentikan kecepatan horizontal `vx` dan memunculkan animasi `Zzz`.\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS + Vanilla JS)\n```html\n<style>\n/* === INTERACTIVE WEB MASCOT BASE (.wm-*) === */\n.wm-stage {\n  min-height: 185px;\n  border-radius: 18px;\n  background: radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.14), transparent 65%), #0f172a;\n  border: 1px solid rgba(148, 163, 184, 0.22);\n  color: #f8fafc;\n  font-family: system-ui, -apple-system, sans-serif;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 18px;\n  position: relative;\n  overflow: hidden;\n}\n.wm-mascot { width: 96px; height: 96px; cursor: pointer; user-select: none; will-change: transform; }\n.wm-svg { width: 100%; height: 100%; overflow: visible; }\n.wm-body { animation: wm-breathe 3s ease-in-out infinite; transform-origin: 50px 85px; }\n.wm-eye-sleep, .wm-eye-dizzy, .wm-eye-happy, .wm-mouth-open, .wm-mouth-dizzy, .wm-dizzy-stars, .wm-zzz { opacity: 0; transition: opacity 0.2s ease; }\n.wm-mascot.wm-poked { animation: wm-jump 0.52s cubic-bezier(0.22, 1, 0.36, 1); }\n.wm-mascot.wm-poked .wm-eye-open, .wm-mascot.wm-poked .wm-mouth-normal { opacity: 0; }\n.wm-mascot.wm-poked .wm-eye-happy, .wm-mascot.wm-poked .wm-mouth-open { opacity: 1; }\n@keyframes wm-breathe { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1.03, 0.97) translateY(1.5px); } }\n@keyframes wm-jump { 0% { transform: scale(1.16, 0.84); } 40% { transform: translateY(-22px) scale(0.92, 1.12); } 100% { transform: none; } }\n@media (prefers-reduced-motion: reduce) { .wm-mascot, .wm-mascot * { animation: none !important; transition: none !important; } }\n.wm-shimeji-box { position: relative; width: 100%; height: 190px; border-radius: 16px; background: #0f172a; border: 1px solid rgba(148,163,184,0.26); overflow: hidden; user-select: none; }\n.wm-floor { position: absolute; bottom: 0; left: 0; right: 0; height: 16px; background: repeating-linear-gradient(45deg, rgba(148,163,184,0.2), rgba(148,163,184,0.2) 8px, transparent 8px, transparent 16px); border-top: 1px solid rgba(148,163,184,0.35); }\n.wm-pet { position: absolute; width: 64px; height: 64px; cursor: grab; touch-action: none; }\n.wm-pet:active { cursor: grabbing; }\n</style>\n\n<!-- Web Pet / Browser Shimeji (.wm-*) -->\n<div class=\"wm-shimeji-box\" id=\"wmShimejiBox\">\n  <div class=\"wm-mascot wm-pet\" id=\"wmPet\" title=\"Seret & jatuhkan aku!\"><svg class=\"wm-svg\" viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\"><g class=\"wm-dizzy-stars\" fill=\"#fbbf24\"><circle cx=\"32\" cy=\"14\" r=\"3.5\"/><circle cx=\"50\" cy=\"8\" r=\"4\"/><circle cx=\"68\" cy=\"14\" r=\"3.5\"/></g><text class=\"wm-zzz\" x=\"72\" y=\"24\" fill=\"#38bdf8\" font-size=\"14\" font-weight=\"900\" font-family=\"sans-serif\">Zzz</text><g class=\"wm-body\"><path d=\"M16 68 C16 32, 30 22, 50 22 C70 22, 84 32, 84 68 C84 82, 74 88, 50 88 C26 88, 16 82, 16 68 Z\" fill=\"#f472b6\" stroke=\"#fbcfe8\" stroke-width=\"3\"/><ellipse cx=\"36\" cy=\"36\" rx=\"9\" ry=\"5\" fill=\"#ffffff\" opacity=\"0.45\" transform=\"rotate(-20 36 36)\"/><ellipse class=\"wm-blush\" cx=\"28\" cy=\"60\" rx=\"6\" ry=\"3.5\" fill=\"#be185d\" opacity=\"0.35\"/><ellipse class=\"wm-blush\" cx=\"72\" cy=\"60\" rx=\"6\" ry=\"3.5\" fill=\"#be185d\" opacity=\"0.35\"/><g class=\"wm-eye-open\"><circle cx=\"37\" cy=\"52\" r=\"7\" fill=\"#ffffff\"/><circle cx=\"63\" cy=\"52\" r=\"7\" fill=\"#ffffff\"/><circle class=\"wm-pupil\" cx=\"37\" cy=\"52\" r=\"3.8\" fill=\"#0f172a\"/><circle class=\"wm-pupil\" cx=\"63\" cy=\"52\" r=\"3.8\" fill=\"#0f172a\"/></g><g class=\"wm-eye-sleep\" stroke=\"#0f172a\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"><path d=\"M31 53 Q37 58 43 53\"/><path d=\"M57 53 Q63 58 69 53\"/></g><g class=\"wm-eye-happy\" stroke=\"#0f172a\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\"><path d=\"M31 54 Q37 46 43 54\"/><path d=\"M57 54 Q63 46 69 54\"/></g><g class=\"wm-eye-dizzy\" stroke=\"#0f172a\" stroke-width=\"2.8\" stroke-linecap=\"round\"><path d=\"M33 48 L41 56 M41 48 L33 56\"/><path d=\"M59 48 L67 56 M67 48 L59 56\"/></g><path class=\"wm-mouth-normal\" d=\"M44 63 Q50 68 56 63\" stroke=\"#0f172a\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><circle class=\"wm-mouth-open\" cx=\"50\" cy=\"66\" r=\"5\" fill=\"#0f172a\"/><path class=\"wm-mouth-dizzy\" d=\"M43 66 Q47 62 50 66 T57 66\" stroke=\"#0f172a\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\"/></g></svg></div>\n  <div class=\"wm-floor\"></div>\n</div>\n\n<script>\n(function() {\n  const box = document.getElementById('wmShimejiBox');\n  const pet = document.getElementById('wmPet');\n  if (!box || !pet) return;\n  let x = 36, y = 24, vx = 1.6, vy = 0, drag = false;\n  pet.addEventListener('pointerdown', (e) => { drag = true; pet.setPointerCapture(e.pointerId); });\n  window.addEventListener('pointermove', (e) => {\n    if (!drag) return;\n    const r = box.getBoundingClientRect();\n    x = Math.max(0, Math.min(r.width - 64, e.clientX - r.left - 32));\n    y = Math.max(0, Math.min(r.height - 80, e.clientY - r.top - 32));\n    vy = 0;\n  });\n  window.addEventListener('pointerup', () => { drag = false; });\n  function loop() {\n    const floorY = box.clientHeight - 16 - 64;\n    if (!drag) {\n      vy += 0.45; y += vy; x += vx;\n      if (x <= 4) { x = 4; vx = Math.abs(vx); }\n      if (x >= box.clientWidth - 68) { x = box.clientWidth - 68; vx = -Math.abs(vx); }\n      if (y >= floorY) { y = floorY; vy = vy > 3 ? -vy * 0.35 : 0; }\n    }\n    pet.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scaleX(' + (vx < 0 ? -1 : 1) + ')';\n    requestAnimationFrame(loop);\n  }\n  loop();\n})();\n</script>\n```"
  },
  {
    id: "guide-19",
    slug: "ui-kit-wm-playful-poke-lab",
    title: "UI Kit 14 — Playful Micro-interaction & Poke Lab (.wm-*)",
    excerpt: "Easter egg interaksi lengkap: hover blush, klik tunggal lompat + dialog, double-click salto 360°, dan spam-click 5x combo meter DIZZY.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 5,
    updated_at: "2026-12-17T23:26:00+07:00",
    content_md: "## Ringkasan Komponen (Eksklusif Member)\nKomponen **Playful Micro-interaction / Poke Lab** (`.wm-*`) menambahkan *delight* yang membuat pengguna betah: hover memunculkan pipi merona (*blush*), single-click memicu lompatan kaget, double-click memicu **salto 360°**, dan spam-click 5x cepat mengisi *combo meter* lalu memicu state **DIZZY**.\n\n## Cara Kustomisasi Cepat\n1. Sesuaikan ambang `combo >= 5` dan durasi reset `2200ms` agar tingkat kesulitan *easter egg* pas.\n2. Ganti teks pada array dialog untuk menyesuaikan gaya bahasa brand kamu.\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS + Vanilla JS)\n```html\n<style>\n/* === INTERACTIVE WEB MASCOT BASE (.wm-*) === */\n.wm-stage {\n  min-height: 185px;\n  border-radius: 18px;\n  background: radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.14), transparent 65%), #0f172a;\n  border: 1px solid rgba(148, 163, 184, 0.22);\n  color: #f8fafc;\n  font-family: system-ui, -apple-system, sans-serif;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 18px;\n  position: relative;\n  overflow: hidden;\n}\n.wm-mascot { width: 96px; height: 96px; cursor: pointer; user-select: none; will-change: transform; }\n.wm-svg { width: 100%; height: 100%; overflow: visible; }\n.wm-body { animation: wm-breathe 3s ease-in-out infinite; transform-origin: 50px 85px; }\n.wm-eye-sleep, .wm-eye-dizzy, .wm-eye-happy, .wm-mouth-open, .wm-mouth-dizzy, .wm-dizzy-stars, .wm-zzz { opacity: 0; transition: opacity 0.2s ease; }\n.wm-mascot.wm-poked { animation: wm-jump 0.52s cubic-bezier(0.22, 1, 0.36, 1); }\n.wm-mascot.wm-poked .wm-eye-open, .wm-mascot.wm-poked .wm-mouth-normal { opacity: 0; }\n.wm-mascot.wm-poked .wm-eye-happy, .wm-mascot.wm-poked .wm-mouth-open { opacity: 1; }\n@keyframes wm-breathe { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1.03, 0.97) translateY(1.5px); } }\n@keyframes wm-jump { 0% { transform: scale(1.16, 0.84); } 40% { transform: translateY(-22px) scale(0.92, 1.12); } 100% { transform: none; } }\n@media (prefers-reduced-motion: reduce) { .wm-mascot, .wm-mascot * { animation: none !important; transition: none !important; } }\n.wm-mascot:hover .wm-blush { opacity: 0.9 !important; }\n.wm-mascot.wm-salto { animation: wm-salto 0.7s cubic-bezier(0.22,1,0.36,1); }\n.wm-mascot.wm-dizzy { animation: wm-wobble 0.55s ease-in-out infinite; }\n.wm-mascot.wm-dizzy .wm-eye-open, .wm-mascot.wm-dizzy .wm-mouth-normal { opacity: 0; }\n.wm-mascot.wm-dizzy .wm-eye-dizzy, .wm-mascot.wm-dizzy .wm-mouth-dizzy, .wm-mascot.wm-dizzy .wm-dizzy-stars { opacity: 1; }\n.wm-combo-badge { font-family: ui-monospace, monospace; font-size: 12px; font-weight: 800; color: #f472b6; }\n@keyframes wm-salto { 0%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-30px) rotate(180deg)} 100%{transform:translateY(0) rotate(360deg)} }\n@keyframes wm-wobble { 0%,100%{transform:rotate(-6deg)} 50%{transform:rotate(6deg)} }\n</style>\n\n<!-- Playful Poke Lab (.wm-*) -->\n<div class=\"wm-stage\">\n  <div class=\"wm-mascot\" id=\"wmPokeMascot\" title=\"Klik, Double-Click, atau Spam 5x!\"><svg class=\"wm-svg\" viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\"><g class=\"wm-dizzy-stars\" fill=\"#fbbf24\"><circle cx=\"32\" cy=\"14\" r=\"3.5\"/><circle cx=\"50\" cy=\"8\" r=\"4\"/><circle cx=\"68\" cy=\"14\" r=\"3.5\"/></g><text class=\"wm-zzz\" x=\"72\" y=\"24\" fill=\"#38bdf8\" font-size=\"14\" font-weight=\"900\" font-family=\"sans-serif\">Zzz</text><g class=\"wm-body\"><path d=\"M16 68 C16 32, 30 22, 50 22 C70 22, 84 32, 84 68 C84 82, 74 88, 50 88 C26 88, 16 82, 16 68 Z\" fill=\"#f472b6\" stroke=\"#fbcfe8\" stroke-width=\"3\"/><ellipse cx=\"36\" cy=\"36\" rx=\"9\" ry=\"5\" fill=\"#ffffff\" opacity=\"0.45\" transform=\"rotate(-20 36 36)\"/><ellipse class=\"wm-blush\" cx=\"28\" cy=\"60\" rx=\"6\" ry=\"3.5\" fill=\"#be185d\" opacity=\"0.35\"/><ellipse class=\"wm-blush\" cx=\"72\" cy=\"60\" rx=\"6\" ry=\"3.5\" fill=\"#be185d\" opacity=\"0.35\"/><g class=\"wm-eye-open\"><circle cx=\"37\" cy=\"52\" r=\"7\" fill=\"#ffffff\"/><circle cx=\"63\" cy=\"52\" r=\"7\" fill=\"#ffffff\"/><circle class=\"wm-pupil\" cx=\"37\" cy=\"52\" r=\"3.8\" fill=\"#0f172a\"/><circle class=\"wm-pupil\" cx=\"63\" cy=\"52\" r=\"3.8\" fill=\"#0f172a\"/></g><g class=\"wm-eye-sleep\" stroke=\"#0f172a\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"><path d=\"M31 53 Q37 58 43 53\"/><path d=\"M57 53 Q63 58 69 53\"/></g><g class=\"wm-eye-happy\" stroke=\"#0f172a\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\"><path d=\"M31 54 Q37 46 43 54\"/><path d=\"M57 54 Q63 46 69 54\"/></g><g class=\"wm-eye-dizzy\" stroke=\"#0f172a\" stroke-width=\"2.8\" stroke-linecap=\"round\"><path d=\"M33 48 L41 56 M41 48 L33 56\"/><path d=\"M59 48 L67 56 M67 48 L59 56\"/></g><path class=\"wm-mouth-normal\" d=\"M44 63 Q50 68 56 63\" stroke=\"#0f172a\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><circle class=\"wm-mouth-open\" cx=\"50\" cy=\"66\" r=\"5\" fill=\"#0f172a\"/><path class=\"wm-mouth-dizzy\" d=\"M43 66 Q47 62 50 66 T57 66\" stroke=\"#0f172a\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\"/></g></svg></div>\n  <div class=\"wm-combo-badge\" id=\"wmPokeStatus\">Combo: 0 / 5 — Klik 2x untuk Salto!</div>\n</div>\n\n<script>\n(function() {\n  const m = document.getElementById('wmPokeMascot');\n  const st = document.getElementById('wmPokeStatus');\n  if (!m || !st) return;\n  let combo = 0, timer;\n  m.addEventListener('click', () => {\n    combo = Math.min(5, combo + 1);\n    clearTimeout(timer);\n    timer = setTimeout(() => { combo = 0; m.classList.remove('wm-dizzy'); st.textContent = 'Combo: 0 / 5 — Klik 2x untuk Salto!'; }, 2200);\n    if (combo >= 5) {\n      m.classList.add('wm-dizzy');\n      st.textContent = 'DIZZY! (5 / 5) Bintangnya berputar~';\n    } else {\n      m.classList.add('wm-poked');\n      st.textContent = 'Combo: ' + combo + ' / 5 — Hei, geli tau!';\n      setTimeout(() => m.classList.remove('wm-poked'), 520);\n    }\n  });\n  m.addEventListener('dblclick', () => {\n    m.classList.add('wm-salto');\n    st.textContent = 'Wihh! Salto 360 derajat!';\n    setTimeout(() => m.classList.remove('wm-salto'), 720);\n  });\n})();\n</script>\n```"
  },
  {
    id: "guide-20",
    slug: "ui-kit-wm-state-machine-rig",
    title: "UI Kit 15 — State-Machine Character Vector Rig / FSM (.wm-*)",
    excerpt: "Rig karakter SVG berbasis Finite State Machine 7 status (IDLE, HOVER, SCROLLING, PERCHED, POKED, DIZZY, SLEEPING) lengkap dengan Transition Log.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 6,
    updated_at: "2026-12-17T23:28:00+07:00",
    content_md: "## Ringkasan Komponen (Eksklusif Member)\nKomponen **State-Machine Character Vector Rig** (`.wm-*`) memisahkan logika status karakter dari tampilan SVG melalui pola **Finite State Machine (FSM)**. Setiap perubahan state otomatis memperbarui ekspresi wajah, animasi tubuh, dan mencatat riwayat transisi secara deterministik.\n\n## Cara Kustomisasi Cepat\n1. Hubungkan fungsi `setWmState(nextState)` ke event nyata aplikasi seperti `fetch` loading (`thinking`), sukses form (`poked`), atau idle timer (`sleeping`).\n2. Seluruh state hanya mengganti class root `.wm-state-*`, sehingga performanya sangat ringan (tanpa re-render DOM berat).\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS + Vanilla JS)\n```html\n<style>\n/* === INTERACTIVE WEB MASCOT BASE (.wm-*) === */\n.wm-stage {\n  min-height: 185px;\n  border-radius: 18px;\n  background: radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.14), transparent 65%), #0f172a;\n  border: 1px solid rgba(148, 163, 184, 0.22);\n  color: #f8fafc;\n  font-family: system-ui, -apple-system, sans-serif;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 18px;\n  position: relative;\n  overflow: hidden;\n}\n.wm-mascot { width: 96px; height: 96px; cursor: pointer; user-select: none; will-change: transform; }\n.wm-svg { width: 100%; height: 100%; overflow: visible; }\n.wm-body { animation: wm-breathe 3s ease-in-out infinite; transform-origin: 50px 85px; }\n.wm-eye-sleep, .wm-eye-dizzy, .wm-eye-happy, .wm-mouth-open, .wm-mouth-dizzy, .wm-dizzy-stars, .wm-zzz { opacity: 0; transition: opacity 0.2s ease; }\n.wm-mascot.wm-poked { animation: wm-jump 0.52s cubic-bezier(0.22, 1, 0.36, 1); }\n.wm-mascot.wm-poked .wm-eye-open, .wm-mascot.wm-poked .wm-mouth-normal { opacity: 0; }\n.wm-mascot.wm-poked .wm-eye-happy, .wm-mascot.wm-poked .wm-mouth-open { opacity: 1; }\n@keyframes wm-breathe { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1.03, 0.97) translateY(1.5px); } }\n@keyframes wm-jump { 0% { transform: scale(1.16, 0.84); } 40% { transform: translateY(-22px) scale(0.92, 1.12); } 100% { transform: none; } }\n@media (prefers-reduced-motion: reduce) { .wm-mascot, .wm-mascot * { animation: none !important; transition: none !important; } }\n.wm-state-sleeping .wm-eye-open { opacity: 0; }\n.wm-state-sleeping .wm-eye-sleep, .wm-state-sleeping .wm-zzz { opacity: 1; }\n.wm-state-dizzy .wm-eye-open, .wm-state-dizzy .wm-mouth-normal { opacity: 0; }\n.wm-state-dizzy .wm-eye-dizzy, .wm-state-dizzy .wm-mouth-dizzy, .wm-state-dizzy .wm-dizzy-stars { opacity: 1; }\n.wm-fsm-btns { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }\n.wm-fsm-btn { padding: 5px 10px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.35); background: #131f38; color: #cbd5e1; font-family: ui-monospace, monospace; font-size: 11px; font-weight: 800; cursor: pointer; }\n.wm-fsm-btn.is-on { border-color: #38bdf8; color: #38bdf8; background: rgba(56,189,248,0.16); }\n.wm-fsm-log { font-family: ui-monospace, monospace; font-size: 11px; color: #94a3b8; }\n</style>\n\n<!-- State-Machine Character Vector Rig (.wm-*) -->\n<div class=\"wm-stage\">\n  <div class=\"wm-mascot wm-state-idle\" id=\"wmFsmMascot\"><svg class=\"wm-svg\" viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\"><g class=\"wm-dizzy-stars\" fill=\"#fbbf24\"><circle cx=\"32\" cy=\"14\" r=\"3.5\"/><circle cx=\"50\" cy=\"8\" r=\"4\"/><circle cx=\"68\" cy=\"14\" r=\"3.5\"/></g><text class=\"wm-zzz\" x=\"72\" y=\"24\" fill=\"#38bdf8\" font-size=\"14\" font-weight=\"900\" font-family=\"sans-serif\">Zzz</text><g class=\"wm-body\"><line x1=\"50\" y1=\"24\" x2=\"50\" y2=\"12\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"10\" r=\"5\" fill=\"#fbbf24\"/><rect x=\"18\" y=\"24\" width=\"64\" height=\"58\" rx=\"20\" fill=\"#0ea5e9\" stroke=\"#bae6fd\" stroke-width=\"3\"/><rect x=\"25\" y=\"33\" width=\"50\" height=\"36\" rx=\"12\" fill=\"#0f172a\"/><ellipse class=\"wm-blush\" cx=\"31\" cy=\"58\" rx=\"4.5\" ry=\"2.5\" fill=\"#f472b6\" opacity=\"0.25\"/><ellipse class=\"wm-blush\" cx=\"69\" cy=\"58\" rx=\"4.5\" ry=\"2.5\" fill=\"#f472b6\" opacity=\"0.25\"/><g class=\"wm-eye-open\"><circle cx=\"39\" cy=\"48\" r=\"6.5\" fill=\"#38bdf8\"/><circle cx=\"61\" cy=\"48\" r=\"6.5\" fill=\"#38bdf8\"/><circle class=\"wm-pupil\" cx=\"39\" cy=\"48\" r=\"3\" fill=\"#ffffff\"/><circle class=\"wm-pupil\" cx=\"61\" cy=\"48\" r=\"3\" fill=\"#ffffff\"/></g><g class=\"wm-eye-sleep\" stroke=\"#38bdf8\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"><path d=\"M33 49 Q39 54 45 49\"/><path d=\"M55 49 Q61 54 67 49\"/></g><g class=\"wm-eye-happy\" stroke=\"#34d399\" stroke-width=\"3.2\" fill=\"none\" stroke-linecap=\"round\"><path d=\"M33 50 Q39 43 45 50\"/><path d=\"M55 50 Q61 43 67 50\"/></g><g class=\"wm-eye-dizzy\" stroke=\"#fbbf24\" stroke-width=\"2.8\" stroke-linecap=\"round\"><path d=\"M35 44 L43 52 M43 44 L35 52\"/><path d=\"M57 44 L65 52 M65 44 L57 52\"/></g><path class=\"wm-mouth-normal\" d=\"M44 60 Q50 64 56 60\" stroke=\"#38bdf8\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\"/><circle class=\"wm-mouth-open\" cx=\"50\" cy=\"60\" r=\"4.5\" fill=\"#34d399\"/><path class=\"wm-mouth-dizzy\" d=\"M43 61 Q47 57 50 61 T57 61\" stroke=\"#fbbf24\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\"/></g></svg></div>\n  <div class=\"wm-fsm-btns\" id=\"wmFsmBtns\">\n    <button type=\"button\" class=\"wm-fsm-btn is-on\" data-st=\"idle\">IDLE</button>\n    <button type=\"button\" class=\"wm-fsm-btn\" data-st=\"poked\">POKED</button>\n    <button type=\"button\" class=\"wm-fsm-btn\" data-st=\"dizzy\">DIZZY</button>\n    <button type=\"button\" class=\"wm-fsm-btn\" data-st=\"sleeping\">SLEEPING</button>\n  </div>\n  <div class=\"wm-fsm-log\" id=\"wmFsmLog\">[INIT] BOOT &rarr; IDLE</div>\n</div>\n\n<script>\n(function() {\n  const m = document.getElementById('wmFsmMascot');\n  const log = document.getElementById('wmFsmLog');\n  const btns = Array.from(document.querySelectorAll('#wmFsmBtns .wm-fsm-btn'));\n  let prev = 'IDLE';\n  function setWmState(st) {\n    m.className = 'wm-mascot wm-state-' + st + (st === 'poked' ? ' wm-poked' : '');\n    btns.forEach((b) => b.classList.toggle('is-on', b.dataset.st === st));\n    const upper = st.toUpperCase();\n    log.textContent = '[TRANSITION] ' + prev + ' -> ' + upper;\n    prev = upper;\n  }\n  btns.forEach((b) => b.addEventListener('click', () => setWmState(b.dataset.st)));\n})();\n</script>\n```"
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

export const DEFAULT_HERO_CONFIG: HeroSiteConfig = {
  eyebrow: 'Satu rumah untuk karya, panduan & komunitas Gaslyskills',
  headlinePrefix: 'Karya',
  headlineMiddle: 'nyata',
  kineticPhrases: [
    'WebApps & panduan praktis',
    'kasir UMKM & stok harian',
    'dasbor tim siap pakai'
  ],
  description:
    'Jelajahi aplikasi kasir UMKM, inventaris, dan dasbor operasional siap pakai yang dibangun langsung bersama komunitas pembelajar Gaslyskills.'
};

export const DEFAULT_TRUST_MARQUEE_CONFIG: TrustMarqueeConfig = {
  eyebrow: 'Ekosistem & stack aktif',
  headline: 'Dibangun di atas stack modern & karya nyata komunitas'
};

export const SEED_MEDIA_ASSETS: MediaAsset[] = [
  {
    id: 'media-01',
    slot_key: 'catalog_default_cover',
    label: 'Cover Default Katalog Gaslyskills Hub',
    drive_file_id: null,
    public_url: DEFAULT_CATALOG_COVER,
    folder_name: 'Gaslyskills-Media',
    mime_type: 'image/jpeg',
    updated_at: '2026-12-17T10:00:00+07:00'
  }
];
