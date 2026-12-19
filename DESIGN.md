# Gaslyskills Hub Design Direction (Latest v22)

Data-only design direction for `gaslyskills-hub`, synchronized with the latest codebase (`src/`, `index.html`, `tailwind.config.js`). Used by `antislop` (R-37) as the visual source of truth alongside `ponytail` engineering rules.

## Identity & Personality

- **Product**: Gaslyskills.hub (galeri WebApps siap pakai, panduan praktis & UI Kit, serta jadwal webinar komunitas pembangun mandiri Indonesia).
- **Audience**: Kreator aplikasi, praktisi UMKM, dan pembelajar ekosistem Gaslyskills (pengunjung publik, member terdaftar, dan admin pengelola).
- **Visual Language**: Editorial SaaS startup hub. Hangat, kontras tinggi, kaya visual grafis (bukan kumpulan teks), dengan ritme majalah digital dan interaksi taktil di desktop maupun mobile.
- **Dial**: `ENERGY 2 / RHYTHM 3 / MOTION 3`
  - **ENERGY 2 (Balanced)**: Berkarakter kuat melalui tipografi editorial, aksen Tangerine terukur, kartu bertumpuk, dan panggung visual mini per kartu tanpa visual neon yang melelahkan.
  - **RHYTHM 3 (Varied)**: Komposisi setiap section di halaman Beranda sengaja berbeda satu sama lain.
  - **MOTION 3 (Choreographed)**: Enam efek tipografi terkurasi (`MotionEffects.tsx`), scroll-reveal dua arah (ke bawah dan ke atas), pinned scrollytelling 5-tahap, coverflow 3D, dan maskot Aero-Script yang hinggap dinamis per section. Wajib menghormati `prefers-reduced-motion: reduce`.

## Home Page Section Architecture (Latest)

1. **Hero (`src/components/HeroSection.tsx`)**:
   - Headline editorial terpusat: `"Bangun WebApp nyata, lebih cepat."` (`MaskedSlideUpText` + `MarkerHighlightText`).
   - Floating search bar interaktif dengan `TypewriterText` + blinking cursor dan CTA spesifik `"Cari WebApp"`.
   - Micro-tagline jargon `"Think. Design. Develop. Launch. Scale."` dengan `LetterWaveText`.
   - Enam ikon squircle taktil mengambang di tepi layar.
   - Tiga kartu pratinjau utama (Katalog WebApps, Panduan & UI Kit, Webinar & Komunitas): bertumpuk rapi (*stacked deck*) di mobile dan kipas tumpang-tindih 3 kolom di desktop.
2. **Ecosystem Strip (`src/components/TrustMarqueeSection.tsx`)**:
   - Strip ekosistem dua jalur menampilkan perangkat dan aplikasi inti nyata di ekosistem Gaslyskills.
3. **5-Phase Workflow Timeline (`src/components/WorkflowTimelineSection.tsx`)**:
   - Pinned Scrollytelling split-screen padat untuk desktop dan mobile dengan grafis khusus tiap tahap:
     - Tahap 1: Visual AI LLM + Input Ide
     - Tahap 2: Visual Dokumen PRD & Kontrak JSON
     - Tahap 3: Visual Dokumen Desain + Google Stitch
     - Tahap 4: Visual Apps Script, Supabase, Layar Coding & Preview Mockup
     - Tahap 5: Visual Panduan Deploy, Mockup Vercel & Cloudflare, Ikon Scale Up
4. **3D Showcase Coverflow (`src/components/ShowcaseCoverflow.tsx`, `src/styles/showcase-coverflow.css`)**:
   - Galeri pratinjau WebApps bergaya coverflow 3D interaktif dengan modal pratinjau cepat.
5. **Visual Highlights & Bento (`src/components/HomeHighlightsSection.tsx`)**:
   - **Sorotan Panduan & UI Kit**: Kartu dengan Mini Visual Stage, muncul bertahap (*staggered scroll-reveal* vertikal) di mobile maupun desktop.
   - **Webinar Pilihan**: Kartu media poster dengan layout atas-bawah di mobile dan 2 kolom di desktop.
   - **Strip "Dibangun dengan Gaslyskills"**: Metrik dinamis berbasis data riil (`appsCount`, `guides.length`, `webinars.length`) memakai `CountUpNumber`.
   - **Sorotan Area Member**: Bento 2 kolom dengan kolase kartu visual terproteksi.
6. **Minimalist Magazine Footer (`src/App.tsx`)**:
   - Baris meta editorial atas (`Edisi Digital · Gaslyskills` + tautan navigasi nyata: Katalog, Panduan, Webinar, Pintasan, Privasi).
   - Masthead wordmark besar `GASLYSKILLS HUB` (`LetterWaveText`) + subjudul `Newsreader` italic.
   - Garis colophon bawah dengan hak cipta dan jargon `"Think · Design · Develop · Launch · Scale"`.

## Shell, Navigation & Signature Components

- **Navigation**: `Navbar.tsx` (desktop/tablet sticky header), `MobileBottomNav.tsx` (dock mobile), `MobileSidebarDrawer.tsx` (drawer penuh), dan `CommandPalette.tsx` (pencarian cepat `Cmd/Ctrl + K`).
- **Glassmorphism Dose (`R-10`)**: `backdrop-blur` dibatasi hanya pada 2 elemen navigasi melayang (`Navbar.tsx` dan `MobileBottomNav.tsx`). Modal, drawer, toast, dan badge menggunakan permukaan solid/translucent tajam.
- **Border Radius Hierarchy (`R-11`)**: Input pencarian dan tombol aksi memakai `rounded-xl` (konsisten dengan search bar Hero); `rounded-full` dipakai khusus untuk badge status, chip filter, dan avatar.
- **Interactive Mascot (`src/components/FoxMascot.tsx`)**: Aero-Script GAS Rocket Bot (`74px` mobile / `86px` sm / `96px` lg), pelacak waypoint `[data-mascot-anchor]` dinamis kiri/kanan saat scroll, bubble singkat 1 baris, tidak berpindah posisi saat disentuh, tanpa tombol Play/Pause dan tanpa panel editor.
- **Reusable Motion Kit (`src/components/MotionEffects.tsx`)**: `MaskedSlideUpText`, `MarkerHighlightText`, `TypewriterText`, `CountUpNumber`, `RiseSquiggleText`, `LetterWaveText`, dan `ScrollRevealBlock` (bidirectional).
- **Scroll Container Invariant**: `position: relative` wajib dipertahankan pada `html`, `body`, `<main>`, wrapper tab aktif, dan `runwayRef` agar perhitungan scroll offset Framer Motion stabil.

## Palette (Light & Soft Pastel Dark Mode)

Defined in `src/index.css` and mapped in `tailwind.config.js`. Both Light and Dark modes are first-class and must pass WCAG AA contrast (R-25, R-34).

### Core Neutrals
- **Light**: Base `#FFFFFF`, Surface `#FFFFFF`, Soft `#F4F4F5`, Primary Text `#18181B`, Secondary Text `#52525B`, Helper `#63636B`, Border `#E4E4E7`.
- **Dark (Dusk Lavender-Slate)**: Base `#1F222E`, Surface `#272B3A`, Soft `#313649`, Primary Text `#F1EFEA`, Secondary Text `#C8CCDE`, Helper `#A1A7BF`, Border `#3B4158`.

### Primary Accent
- **Tangerine**: Light `#FF9E2C` (hover `#F58B14`, text `#18181B`), Dark `#F7BC88` (hover `#F2AE72`, text `#1E202B`).

### Semantic & Category Accents
- **Cream**: `#FDE6C4` / `#F3E1C8` (highlight hangat, label kategori).
- **Sage / Mint**: `#C7E8B5` / `#D1F5E8` (status sukses, fase validasi/scale).
- **Sky**: `#D6ECFF` / `#B6D8FA` (fase sistem/kode/Apps Script).
- **Lavender**: `#E9DDFC` / `#D3C2FA` (fase desain/UI/UX & Stitch).
- **Rose**: `#FDE0E6` / `#F7BDC9` (highlight interaktif & peringatan halus).
- **Dark Badge**: `#1E1E1E` (text `#FFFFFF`) / Dark `#373D54` (text `#F1EFEA`).

## Typography

Loaded in `index.html` and configured in `tailwind.config.js`:

- **Display & Body (`font-sans` / `font-display`)**: `Plus Jakarta Sans` (400, 500, 600, 700, 800).
- **Editorial Eyebrow & Accent (`font-eyebrow`)**: `Newsreader` (serif, regular 600/700 & italic 500).
- **Technical Mono (`font-mono`)**: `JetBrains Mono` (400, 500, 600) khusus untuk cuplikan kode, label teknis, dan indikator numerik.

## Copywriting & Privacy Standards

- Bahasa Indonesia natural, langsung, dan spesifik ke ekosistem Gaslyskills.
- Tanpa karakter em dash (`—`), tanpa buzzword klise AI, tanpa statistik atau testimoni fiktif.
- Privasi Area Member: panduan eksklusif member dan token akses hanya tampil bagi member terautentikasi.

## Recorded Owner Overrides (R-37)

Keputusan eksplisit pemilik proyek yang disetujui untuk dipertahankan meskipun bersinggungan dengan pola standar `antislop`:

1. **`R-07` Quadrille Grid & Mini Stage Dot Pattern (`#9`)**: Dipertahankan sebagai tekstur *blueprint studio* khas Gaslyskills pada band Hero dan panggung visual mini kartu.
2. **`R-06` Editorial Mono Uppercase (`#11`)**: Dipertahankan khusus pada micro-tagline Hero (`Think. Design. Develop. Launch. Scale.`) dan colophon Magazine Footer sebagai suara tipografi majalah digital.
3. **`R-05` Ecosystem Strip (`#15a`)**: `TrustMarqueeSection` dipertahankan di bawah Hero karena menampilkan stack & aplikasi nyata ekosistem Gaslyskills, bukan logo bar klien fiktif.
4. **`R-39` Tanpa Tombol Play/Pause Ekstra (`#3` & `#15b`)**: `TrustMarqueeSection`, `ShowcaseCoverflow`, dan `FoxMascot` dipertahankan tanpa tombol Play/Pause tambahan atas permintaan eksplisit pemilik agar antarmuka tetap bersih; seluruh animasi tetap otomatis berhenti saat `prefers-reduced-motion: reduce` aktif.
