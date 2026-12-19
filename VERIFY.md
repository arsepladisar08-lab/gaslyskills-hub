# Laporan Verifikasi Build & Hardening Gaslyskills.hub (v24)

Dokumen ini merangkum pemeriksaan yang benar-benar dijalankan pada build v24 (Paket A + Paket B Frontend Hardening di atas v23 Security Hardening) serta area yang belum dijalankan di lingkungan sandbox.

## 1. Perintah yang Dijalankan (PASS)

1. `npm install --no-audit --no-fund`
   - Status: **PASS** (142 paket terpasang dari `package-lock.json`).
2. `npx tsc --noEmit`
   - Status: **PASS** (0 galat TypeScript).
3. `npm run build` (`tsc && vite build`)
   - Status: **PASS** (`✓ built in 4.47s`).
   - Output utama:
     - `dist/index.html`: 2.62 kB (gzip 1.04 kB)
     - `dist/assets/index-*.css`: 68.84 kB (gzip 14.01 kB)
     - `dist/assets/index-*.js`: 408.97 kB (gzip 105.10 kB)
     - `dist/assets/seedData-*.js` (lazy chunk): 37.65 kB (gzip 11.97 kB)
4. `npm run verify` (`node scripts/verify.mjs`)
   - Status: **PASS (8/8 cek)**:
     - `NO_MEMBER_CONTENT_IN_DIST`: 6 bundle JS diperiksa, 0 bocoran isi panduan member.
     - `SEED_MEMBER_CONTENT_NULL`: seluruh item member di `seedData.ts` memiliki `content_md: null`.
     - `NO_SECRETS_IN_CLIENT`: 0 secret/JWT server di `src/` & `dist/`.
     - `PROD_MISCONFIG_GUARD`: guard `isMisconfiguredProd` & DEV-only demo login terpasang di `src/App.tsx`.
     - `GAS_HARDENING`: `safeCell_` & `assertInMediaFolder_` terpasang di `gas-bridge/Code.gs`.
     - `SECURITY_HEADERS_EXISTS`: `public/_headers` tersedia.
     - `LOCKFILE_EXISTS`: `package-lock.json` tersedia untuk build reproducible.
     - `NO_EM_DASH_CORE_FILES`: 0 em dash di `index.html`, `manifest.webmanifest`, & `seedData.ts`.

## 2. Ringkasan Perbaikan Frontend v24 (Paket A + Paket B)

- **F-01 (`src/components/MotionEffects.tsx`, `src/components/HeroSection.tsx`)**: Memindahkan `whileInView` dari `motion.span` dalam ke wrapper luar `MaskedSlideUpText` dengan `variants`, `viewport={{ once: true, amount: 0.05 }}`, dan prop `immediate` pada H1 hero & H1 Galeri standalone agar tidak pernah tertahan di `opacity: 0`.
- **F-02 (`src/components/GuidesSection.tsx`, `src/App.tsx`)**: Menambahkan `e.preventDefault()` + `scrollIntoView({ behavior: 'smooth', block: 'start' })` pada tautan Daftar Isi artikel, serta mengubah `onPopState` agar hash non-tab (`#sec-*`, `#access_token=...`) tidak mereset tab aktif ke Beranda.
- **F-03 (`src/lib/useModalA11y.ts` + 8 komponen modal + `src/App.tsx`)**: Menambahkan hook `useModalA11y` (focus trap `Tab`/`Shift+Tab`, restore fokus ke pemicu, body scroll lock dengan ref-counting, penanganan `Escape`) di seluruh modal/drawer serta memblokir pintasan 1-huruf global saat ada `[role="dialog"]` terbuka.
- **F-04 (`src/App.tsx`, `src/components/GallerySection.tsx`)**: Sinkronisasi `document.title`, pemindahan fokus ke `#main-content` (`preventScroll: true`), pengumuman live region `aria-live="polite"`, dan `<h1>` pada tampilan standalone tab Galeri (`headingAs="h1"`).
- **F-05 (`src/index.css`, `DESIGN.md`)**: Menggelapkan token `--accent-stroke` mode terang dari `#C9660C` menjadi `#A85200` (kontras >= 5.19:1 di permukaan terang, lolos WCAG AA).
- **F-06 (`Navbar.tsx`, `HeroSection.tsx`, `GallerySection.tsx`, `GuidesSection.tsx`)**: Menaikkan target sentuh mobile menjadi minimal `44x44px` pada tombol cari & tema navbar, kolom input cari hero, chip filter kategori/akses, serta tombol `Pratinjau` & `Baca Penuh`.
- **F-07 (`MotionEffects.tsx`, `WebinarSection.tsx`, `ShowcaseCoverflow.tsx`)**: Menambahkan `role="img"` pada `LetterWaveText`, `aria-label` deskriptif pada tautan Google Calendar webinar, serta mengubah `.gc-card` menjadi `<article>` tanpa `role="button"` guna menghilangkan `nested-interactive`.
- **F-08 (`src/App.tsx`)**: Menambahkan sakelar `"Aktifkan pintasan 1-huruf (1–5, D, /, ?)"` yang tersimpan di `localStorage` di dalam modal Pintasan Keyboard (WCAG 2.1.4).
- **F-09 (`src/App.tsx`)**: Memindahkan `window.history.pushState` dan `window.scrollTo` keluar dari updater `setActiveTab` menggunakan `activeTabRef` agar bebas duplikasi riwayat pada `React.StrictMode`.

## 3. Pemeriksaan yang Belum Dijalankan (NOT RUN)

- **Playwright / axe-core live browser audit**: **NOT RUN** di lingkungan sandbox ini (tidak ada headless Chromium/Playwright terpasang). Disarankan menjalankan ulang audit Playwright + axe-core pada `npm run preview` di mesin lokal/CI untuk memverifikasi 0 violation runtime pada viewport desktop & mobile.
- **Live Supabase + GAS Bridge end-to-end test**: **NOT RUN** (membutuhkan kredensial proyek Supabase & URL deployment GAS aktif).
