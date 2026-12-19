# VERIFY.md: Gaslyskills Hub v23 (Security Hardened)

Tanggal verifikasi: 19 Desember 2026
Arsitektur aktual: React 18 + Vite 6 + Tailwind CSS + Supabase REST (`globalThis.fetch`, 0 `supabase-js`) + 2 Supabase Edge Functions (`sync-sheets-outbox`, `gdrive-media-proxy`) + Google Apps Script Bridge (`gas-bridge/Code.gs`, v2.1.0) + 8 tabel Supabase + 1 view `public.guides_teaser`.

## 1. Pemeriksaan yang Dijalankan Secara Nyata

| Pemeriksaan | Perintah | Status | Bukti |
|---|---|---|---|
| TypeScript Strict | `npx tsc --noEmit` | **PASS** | Exit 0, 0 error (`strict` + `noUnusedLocals`) |
| Production Build | `npm run build` | **PASS** | Exit 0, `dist/assets/index-*.js` 404.89 kB (103.74 kB gzip), `seedData` terpisah sebagai lazy chunk 37.65 kB |
| Automated Guardrails | `npm run verify` | **PASS** | Exit 0, 8/8 cek lulus (`NO_MEMBER_CONTENT_IN_DIST`, `SEED_MEMBER_CONTENT_NULL`, `NO_SECRETS_IN_CLIENT`, `PROD_MISCONFIG_GUARD`, `GAS_HARDENING`, `SECURITY_HEADERS_EXISTS`, `LOCKFILE_EXISTS`, `NO_EM_DASH_CORE_FILES`) |
| Security UI | Inspeksi `src/` | **PASS** | 0 `dangerouslySetInnerHTML`, 0 `innerHTML`, 0 `service_role`, semua tautan eksternal CMS dibungkus `safeHttpUrl()` |
| Non-WebSocket | Inspeksi `package.json` & `src/` | **PASS** | 5 dependensi runtime, 0 koneksi WebSocket/Realtime |

## 2. Hardening Keamanan & Produksi yang Diterapkan (v23)

- **T-01 & Opsi B Outbox:** `supabase/functions/sync-sheets-outbox/index.ts` mewajibkan JWT user, mengambil baris `webinar_registrations` dari DB lewat RLS (mengabaikan `body.payload`), menghapus `sync.memberSnapshot`, dan menambahkan `action: 'outbox.flush'` (dilindungi `X-Outbox-Secret` atau JWT Admin) untuk menyapu baris `synced_to_sheets_at IS NULL`. `gas-bridge/Code.gs` menerapkan `safeCell_` anti formula injection dan idempotency berbasis kolom `registration_id` di `REKAP_WEBINAR`.
- **T-02:** Seluruh 13 item `access_level: 'member'` di `src/data/seedData.ts` dibersihkan (`content_md: null`) dan `seedData.ts` hanya dimuat via dynamic `import()` saat `!isLiveSupabase`.
- **T-03:** `src/lib/supabaseClient.ts` menyimpan `refresh_token` & `expires_at`, melakukan refresh otomatis sebelum kedaluwarsa, dan retry-anon saat HTTP 401 pada request GET publik.
- **T-04 & T-05:** `isMisconfiguredProd` menampilkan halaman konfigurasi jujur jika build produksi tanpa env `VITE_SUPABASE_*`; demo login Admin dibatasi hanya untuk `import.meta.env.DEV`; seluruh fallback diam-diam ke seed saat mode live dihapus.
- **T-06 & R-02:** Ditambahkan `public/_headers` (`Content-Security-Policy-Report-Only`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`), `public/sw.js` hanya meng-cache app shell (bukan `/assets/` ber-hash), dan `public/manifest.webmanifest` bebas em dash.
- **S-01, S-02, S-03, S-04, S-07, S-08:** Sanitasi filter PostgREST `sanitizePostgrestSearch`, helper `safeHttpUrl`, `supabase/seed.sql` murni `ON CONFLICT DO NOTHING`, `set search_path = public` + view `public.guides_teaser` + trigger anti-spoofing registrasi di `supabase/schema.sql`, `assertInMediaFolder_` + allowlist MIME/5 MB di GAS & `gdrive-media-proxy`, serta `.gitignore`, `package-lock.json`, dan `npm run verify`.

## 3. Belum Dijalankan (NOT RUN — Wajib Diuji Saat Deploy Live)

- **Uji RLS Supabase Live (`NOT RUN`):** Login dengan 4 peran nyata (`anon`, `USER PENDING`, `MEMBER ACTIVE`, `ADMIN`) untuk memverifikasi policy RLS dan trigger `populate_webinar_registration_attendee`.
- **Uji Curl `sync-sheets-outbox` Live (`NOT RUN`):** Panggil endpoint dengan anon key saja (harus HTTP 401) dan uji jadwal `outbox.flush`.
- **Uji Browser & Lighthouse (`NOT RUN`):** Uji visual desktop/mobile, kontras runtime, dan Core Web Vitals di Cloudflare Pages live (termasuk meninjau laporan `Content-Security-Policy-Report-Only` sebelum menggantinya menjadi `Content-Security-Policy` enforce).
