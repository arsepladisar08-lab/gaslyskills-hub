import {
  AppShowcaseDetail,
  GuideDetail,
  WebinarListItem
} from '../types/hub';

export const SEED_APPS: AppShowcaseDetail[] = [
  {
    id: 'app-01',
    slug: 'kasir-umkm-gasly',
    title: 'Kasir UMKM & Stok Harian',
    summary: 'Aplikasi kasir mobile-first dengan pencatatan transaksi cepat, potong stok otomatis, dan struk WhatsApp.',
    description_md: `### Ringkasan Aplikasi\nDibangun menggunakan **gasly-prd** dan **gasly-ui** dengan preset \`warm-friendly\`. Seluruh mutasi stok memakai \`DELTA_LOCK_ONLY\` agar transaksi kasir bersamaan tidak pernah bentrok.\n\n### Fitur Utama\n- Pencarian produk cepat & keranjang mobile\n- Pemotongan stok otomatis saat checkout\n- Rekap omzet harian langsung ke Google Sheets`,
    category: 'Kasir & UMKM',
    badge_type: 'PUBLIC',
    app_url: 'https://gaslyskills.example.com/demo/kasir-umkm',
    thumbnail_url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
    is_featured: true,
    updated_at: '2026-12-10T09:00:00+07:00'
  },
  {
    id: 'app-02',
    slug: 'inventaris-gudang-qr',
    title: 'Inventaris Gudang & Mutasi Barang',
    summary: 'Pantau barang masuk/keluar, ambang batas stok menipis, dan audit log per staf dalam satu tampilan padat.',
    description_md: `### Ringkasan Aplikasi\nMenggunakan preset \`dense-dashboard\` untuk keterbacaan tabel tinggi di layar desktop maupun kartu ringkas di ponsel.\n\n### Fitur Utama\n- Pemisahan mutasi \`IN\` dan \`OUT\` dengan \`LockService\`\n- Unggah foto bukti surat jalan ke Google Drive\n- Ekspor laporan bulanan CSV siap cetak`,
    category: 'Inventaris',
    badge_type: 'PUBLIC',
    app_url: 'https://gaslyskills.example.com/demo/inventaris-gudang',
    thumbnail_url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    is_featured: false,
    updated_at: '2026-12-09T14:30:00+07:00'
  },
  {
    id: 'app-03',
    slug: 'reservasi-klinik-jadwal',
    title: 'Reservasi Klinik & Antrean Pasien',
    summary: 'Halaman booking publik untuk pasien dengan nomor antrean unik dan panel petugas terproteksi PIN.',
    description_md: `### Ringkasan Aplikasi\nMenggunakan profil akses \`P3\` (\`public-plus-admin\`) dengan \`tracking_token\` anti-enumerasi agar pasien bisa memantau status antrean secara aman.\n\n### Fitur Utama\n- Booking slot jadwal mandiri dari ponsel\n- Cek status antrean dengan token unik\n- Panel admin konfirmasi & reschedule`,
    category: 'Reservasi',
    badge_type: 'MEMBER',
    app_url: 'https://gaslyskills.example.com/demo/reservasi-klinik',
    thumbnail_url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    is_featured: false,
    updated_at: '2026-12-08T11:15:00+07:00'
  },
  {
    id: 'app-04',
    slug: 'dashboard-reimburse-tim',
    title: 'Dashboard Reimburse & Klaim Tim',
    summary: 'Pengajuan klaim pengeluaran tim lengkap dengan unggah foto struk privat dan alur persetujuan manajer.',
    description_md: `### Ringkasan Aplikasi\nBukti struk diklasifikasikan sebagai \`CONFIDENTIAL\` dan otomatis disimpan di folder Google Drive privat (Gate U-10).\n\n### Fitur Utama\n- Kompresi foto struk otomatis di browser (~1 MB)\n- Persetujuan berjenjang dengan Step-Up PIN 6 digit\n- Ringkasan total klaim per departemen`,
    category: 'Dashboard',
    badge_type: 'MEMBER',
    app_url: 'https://gaslyskills.example.com/demo/reimburse-tim',
    thumbnail_url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
    is_featured: false,
    updated_at: '2026-12-05T16:45:00+07:00'
  },
  {
    id: 'app-05',
    slug: 'katalog-preorder-umkm',
    title: 'Katalog Pre-Order & Cek Status',
    summary: 'Etalase produk pre-order dengan keranjang sederhana, unggah bukti transfer, dan lacak pesanan publik.',
    description_md: `### Ringkasan Aplikasi\nDirancang untuk pelaku usaha kuliner atau konveksi yang membutuhkan etalase cepat di Cloudflare Pages dengan rekap otomatis ke Google Sheets.`,
    category: 'Kasir & UMKM',
    badge_type: 'PUBLIC',
    app_url: 'https://gaslyskills.example.com/demo/katalog-po',
    thumbnail_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    is_featured: false,
    updated_at: '2026-12-02T10:00:00+07:00'
  },
  {
    id: 'app-06',
    slug: 'crm-prospek-kecil',
    title: 'CRM Prospek & Follow-Up Penjualan',
    summary: 'Pelacakan prospek harian tim sales dengan filter status penawaran dan catatan tindak lanjut.',
    description_md: `### Ringkasan Aplikasi\nMemudahkan tim kecil mengelola prospek dari tahap kontak awal hingga closing tanpa biaya langganan CRM mahal.`,
    category: 'Dashboard',
    badge_type: 'PUBLIC',
    app_url: 'https://gaslyskills.example.com/demo/crm-prospek',
    thumbnail_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    is_featured: false,
    updated_at: '2026-12-01T08:20:00+07:00'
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
