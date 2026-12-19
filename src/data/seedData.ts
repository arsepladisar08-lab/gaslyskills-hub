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
    title: 'Sakuruma: Ruang Keuangan Pribadi & Keluarga',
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
    title: 'Hikmahku Hub: Creative & Technology Workspace',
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
    title: 'MUTU PAUD 360+: Pendampingan Mutu Pendidikan',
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
    title: 'EduMaster Digital: WebBook & Lembar Kerja Live',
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
    title: 'Gaslyskills.hub PRO: Portal Galeri & Komunitas',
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
    title: 'Dimsum Gyozen: Katalog & Frozen Food Sidoarjo',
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
    title: 'Kebab Al Firdaus: Katalog Kebab & Roti Maryam',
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
    title: 'LevelUp Journey: Pelacakan Misi & Progres Skill',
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
    title: 'Lynkpage Builder: Visual & AI Page Builder Lynk.id',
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
    title: 'AutoThreads: Studio Utas AI & Auto-Scheduler Meta',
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
    title: 'WALIG Pro: Link Builder WhatsApp & Marketing AI',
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
    title: 'Resep Pro: Manajemen Resep & HPP Kuliner',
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
    title: 'Levelupmedia: Strategi Branding & Template UMKM',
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
    content_md: null,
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
    content_md: null,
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
    title: "UI Kit 01: Infinite Logo Marquee (.lm-*) Siap Copy-Paste",
    excerpt: "Deretan logo sponsor yang mengalir terus-menerus tanpa putus (mulus tanpa jeda) 100% Pure CSS, fade mask tepi, dan pause on hover.",
    guide_type: "tip",
    category: "UI Kit",
    access_level: "public",
    reading_time_min: 3,
    updated_at: "2026-12-17T11:00:00+07:00",
    content_md: "## Ringkasan Komponen\nKomponen **Infinite Logo Marquee** (`.lm-*`) menampilkan deretan logo mitra atau sponsor yang mengalir terus-menerus tanpa putus (*mulus loop*) menggunakan **100% Pure CSS** tanpa dependensi eksternal. Cocok untuk WordPress, Webflow, React, Vue, atau HTML statis.\n\n## Cara Kustomisasi Cepat\n1. Ubah kecepatan animasi cukup dengan mengganti nilai variabel CSS `--lm-speed` (misal: `18s` untuk lebih cepat atau `32s` untuk lebih santai).\n2. Pastikan isi di dalam `.lm-group` pertama dan kedua identik agar transisi `translate3d(-50%, 0, 0)` berjalan mulus tanpa patah.\n3. Ganti `<img src=\"assets/logo/...\" />` dengan path gambar logo atau SVG inline milik brand Anda.\n\n## Kode Lengkap Siap Copy-Paste (HTML + CSS)\n```html\n<style>\n/* === INFINITE LOGO MARQUEE (.lm-*) ===\n   Tips: Ubah --lm-speed untuk mengatur kecepatan animasi. */\n.lm-wrapper {\n  --lm-speed: 24s;\n  width: 100%;\n  overflow: hidden;\n  padding: 24px 0;\n  background: #ffffff;\n  border-radius: 12px;\n  border: 1px solid #e2e8f0;\n  box-sizing: border-box;\n  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%);\n  mask-image: linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%);\n}\n.lm-track {\n  display: flex;\n  width: max-content;\n  will-change: transform;\n  animation: lm-scroll var(--lm-speed) linear infinite;\n}\n.lm-wrapper:hover .lm-track {\n  animation-play-state: paused;\n}\n.lm-group {\n  display: flex;\n  align-items: center;\n  flex-shrink: 0;\n}\n.lm-item {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  padding: 0 28px;\n  font-family: system-ui, -apple-system, sans-serif;\n  font-size: 16px;\n  font-weight: 700;\n  color: #1e293b;\n  white-space: nowrap;\n  transition: filter 0.3s ease, opacity 0.3s ease, transform 0.3s ease;\n}\n.lm-item img {\n  height: 32px;\n  width: auto;\n  display: block;\n}\n.lm-item:hover {\n  transform: scale(1.05);\n}\n@keyframes lm-scroll {\n  0% { transform: translate3d(0, 0, 0); }\n  100% { transform: translate3d(-50%, 0, 0); }\n}\n</style>\n\n<!-- Infinite Logo Marquee: Ganti isi .lm-item pada KEDUA .lm-group -->\n<div class=\"lm-wrapper\">\n  <div class=\"lm-track\">\n    <div class=\"lm-group\">\n      <div class=\"lm-item\"><img src=\"assets/logo/awancloud.png\" alt=\"Logo AwanCloud\" /><span>AwanCloud</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/karsalab.png\" alt=\"Logo KarsaLab\" /><span>KarsaLab</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/lokapay.png\" alt=\"Logo LokaPay\" /><span>LokaPay</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/nusantara-ai.png\" alt=\"Logo NusantaraAI\" /><span>NusantaraAI</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/pijarmedia.png\" alt=\"Logo PijarMedia\" /><span>PijarMedia</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/geraktech.png\" alt=\"Logo GerakTech\" /><span>GerakTech</span></div>\n    </div>\n    <!-- Duplikat identik untuk loop mulus tanpa patah -->\n    <div class=\"lm-group\" aria-hidden=\"true\">\n      <div class=\"lm-item\"><img src=\"assets/logo/awancloud.png\" alt=\"Logo AwanCloud\" /><span>AwanCloud</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/karsalab.png\" alt=\"Logo KarsaLab\" /><span>KarsaLab</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/lokapay.png\" alt=\"Logo LokaPay\" /><span>LokaPay</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/nusantara-ai.png\" alt=\"Logo NusantaraAI\" /><span>NusantaraAI</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/pijarmedia.png\" alt=\"Logo PijarMedia\" /><span>PijarMedia</span></div>\n      <div class=\"lm-item\"><img src=\"assets/logo/geraktech.png\" alt=\"Logo GerakTech\" /><span>GerakTech</span></div>\n    </div>\n  </div>\n</div>\n```"
  },
  {
    id: "guide-07",
    slug: "ui-kit-logo-ticker-news-strip",
    title: "UI Kit 02: Logo Ticker News-Strip (.lt-*) Siap Copy-Paste",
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
    title: "UI Kit 04: Scrolling Logo Cloud 2-Row (.lcl-*) Bergaya SaaS",
    excerpt: "Dua baris kartu logo modern yang bergerak berlawanan arah (atas ke kiri, bawah ke kanan): 100% Pure CSS untuk katalog mitra & integrasi.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 4,
    updated_at: "2026-12-17T11:10:00+07:00",
    content_md: null,
  },
  {
    id: "guide-09",
    slug: "ui-kit-trust-bar-partner-strip",
    title: "UI Kit 05: Trust Bar / Partner Strip (.tb-*) Social Proof Hero",
    excerpt: "Layout siap pakai di bawah Hero Section lengkap dengan headline social proof, badge rating ★ 4.9/5, dan barisan logo mitra bergerak halus.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 4,
    updated_at: "2026-12-17T11:15:00+07:00",
    content_md: null,
  },
  {
    id: "guide-10",
    slug: "ui-kit-infinite-logo-carousel-slider",
    title: "UI Kit 03: Infinite Logo Carousel / Slider (.lc-*) Vanilla JS",
    excerpt: "Carousel kartu logo interaktif dengan tombol Prev/Next, indikator dot, auto-play pause on hover, dan grid responsif tanpa library eksternal (<35 baris JS).",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 5,
    updated_at: "2026-12-17T11:20:00+07:00",
    content_md: null,
  },
  {
    id: "guide-11",
    slug: "ui-kit-sd-reversible-scroll-reveal",
    title: "UI Kit 06: Bidirectional / Reversible Scroll Reveal (.sd-reveal-*)",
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
    title: "UI Kit 07: Staggered Reveal Muncul Bergiliran (.sd-stagger-*)",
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
    title: "UI Kit 08: Multi-Layer Parallax Scrolling 60fps (.sd-parallax-*)",
    excerpt: "Efek kedalaman multi-lapisan berbasis data-speed, requestAnimationFrame, dan translate3d() GPU-composited tanpa memicu layout reflow.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 5,
    updated_at: "2026-12-17T19:14:00+07:00",
    content_md: null,
  },
  {
    id: "guide-14",
    slug: "ui-kit-sd-scroll-scrubbing-3d",
    title: "UI Kit 09: Scroll Scrubbing 3D Timeline (.sd-scrub-*)",
    excerpt: "Animasi 3D perspective & progress bar yang terikat 100% presisi 0%–100% pada posisi scroll di dalam sticky track 220vh.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 5,
    updated_at: "2026-12-17T19:16:00+07:00",
    content_md: null,
  },
  {
    id: "guide-15",
    slug: "ui-kit-sd-pinned-scrollytelling",
    title: "UI Kit 10: Pinned / Sticky Scrollytelling Split-Screen (.sd-pinned-*)",
    excerpt: "Panggung split-screen tertahan sepanjang 300vh yang mengaktifkan 4 langkah narasi & panel visual secara presisi maju maupun mundur.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 6,
    updated_at: "2026-12-17T19:18:00+07:00",
    content_md: null,
  },
  {
    id: "guide-16",
    slug: "ui-kit-wm-ambient-brand-mascot",
    title: "UI Kit 11: Ambient Brand Mascot & Eye-Tracking (.wm-*)",
    excerpt: "Maskot pendamping selalu hadir dengan eye-tracking pupil kursor real-time, animasi napas lembut, kedipan natural, dan efek 3D tilt.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 5,
    updated_at: "2026-12-17T23:20:00+07:00",
    content_md: null,
  },
  {
    id: "guide-17",
    slug: "ui-kit-wm-scroll-perching-waypoint",
    title: "UI Kit 12: Scroll-Perching / Waypoint Mascot (.wm-*)",
    excerpt: "Maskot terbang melengkung mengikuti kurva Bezier kuadratik lalu hinggap kenyal (squash-and-stretch) pada titik jangkar kartu atau section.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 5,
    updated_at: "2026-12-17T23:22:00+07:00",
    content_md: null,
  },
  {
    id: "guide-18",
    slug: "ui-kit-wm-web-pet-shimeji",
    title: "UI Kit 13: Web Pet / Browser Shimeji Physics (.wm-*)",
    excerpt: "Maskot mini semi-otonom yang berjalan sendiri, bisa di-drag & drop dengan gravitasi, pantulan lantai, serta mode tidur Zzz.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 6,
    updated_at: "2026-12-17T23:24:00+07:00",
    content_md: null,
  },
  {
    id: "guide-19",
    slug: "ui-kit-wm-playful-poke-lab",
    title: "UI Kit 14: Playful Micro-interaction & Poke Lab (.wm-*)",
    excerpt: "Easter egg interaksi lengkap: hover blush, klik tunggal lompat + dialog, double-click salto 360°, dan spam-click 5x combo meter DIZZY.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 5,
    updated_at: "2026-12-17T23:26:00+07:00",
    content_md: null,
  },
  {
    id: "guide-20",
    slug: "ui-kit-wm-state-machine-rig",
    title: "UI Kit 15: State-Machine Character Vector Rig / FSM (.wm-*)",
    excerpt: "Rig karakter SVG berbasis Finite State Machine 7 status (IDLE, HOVER, SCROLLING, PERCHED, POKED, DIZZY, SLEEPING) lengkap dengan Transition Log.",
    guide_type: "guide",
    category: "UI Kit",
    access_level: "member",
    reading_time_min: 6,
    updated_at: "2026-12-17T23:28:00+07:00",
    content_md: null,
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
