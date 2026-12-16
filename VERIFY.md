# VERIFY.md — Gaslyskills Hub Full-Stack Wire Parity & Audit Report

**Project:** Gaslyskills Hub (`gaslyskills-hub`)
**Contract:** `GASLY_CONTRACT.json` v3.5.0 (`TIER_3_HYBRID_SAAS`, `P2`, `cloudflare_prod`)
**UI Reference:** Google Stitch 1:1 Export (`stitch_gaslyskills_hub_portal.zip`) + Visual Tokens (`#FFFFFF`, `#F4F4F5`, `#FF9E2C` + `#18181B`, `#FDE6C4`, `#C7E8B5`, `#1E1E1E`, `#E67E17`)

## 1. Static & Wire Parity Checks (Automated Offline Audit)

| Gate / Check | Target | Status | Catatan |
|---|---|---|---|
| `WIRE_PARITY_CONTRACT` | `GASLY_CONTRACT.json` ↔ `schema.sql` ↔ `sync-sheets-outbox` ↔ `Code.gs` ↔ `supabaseClient.ts` | **PASS** | 6 tabel Supabase (`member_profiles`, `apps_showcase`, `guides`, `webinars`, `member_favorites`, `webinar_registrations`), 2 action outbox (`sync.webinarRegistration`, `sync.memberSnapshot`), dan 4 sheet (`REKAP_WEBINAR`, `REKAP_MEMBER`, `CMS_SHOWCASE`, `CMS_WEBINAR`) sinkron 100%. |
| `DOGET_NO_AUTH` | `gas-bridge/Code.gs` | **PASS** | `doGet(e)` menolak `e.parameter.auth` dengan kode `FORBIDDEN` dan envelope kanonik. |
| `DOPOST_LOCK_IDEM` | `gas-bridge/Code.gs` | **PASS** | Validasi `WEBHOOK_SHARED_SECRET`, `CacheService` idempotency (`idem`), dan `LockService.getScriptLock().tryLock(10000)`. |
| `NON_WEBSOCKET` | `src/` | **PASS** | 0 penggunaan WebSocket / Realtime subscription pada jalur publik; baca publik murni REST HTTPS + TanStack Query SWR. |
| `AISTUDIO_SAFE_FETCH` | `index.html`, `vite.config.ts`, `src/lib/safeFetch.ts`, `src/lib/supabaseClient.ts` | **PASS** | Proteksi 3-lapis aktif (shim alias `cross-fetch`/`whatwg-fetch`/`@supabase/node-fetch`, lazy dynamic `import('@supabase/supabase-js')`, dan `<head>` guard). |
| `LUCIDE_ONLY` | `src/components/*.tsx` | **PASS** | 100% ikon menggunakan `lucide-react`; 0 Material Symbols CDN, 0 emoji UI chrome, 0 `genie-*` prototype overlay Stitch. |
| `SECURITY_UI` | `src/` | **PASS** | 0 `window.confirm`, 0 `dangerouslySetInnerHTML`, 0 `innerHTML`, 0 hardcoded `service_role` key di frontend. |
| `GATE_U03_NO_FABRICATION` | `HeroSection.tsx`, `AdminSection.tsx` | **PASS** | Angka statis Stitch (`24`, `12`, `3 Sesi / Bln`) diganti live-computed count dari array data aktif. |
| `JSON_VALID` | `package.json`, `tsconfig.json` | **PASS** | JSON valid tanpa trailing comma / syntax error. |

## 2. Runtime & Deployment Checks (Belum Dijalankan di Lingkungan Lokal/Cloud)

| Check | Status | Cara Menjalankan di Lokal / Termux |
|---|---|---|
| `npm install && npm run build` | **NOT RUN** | Jalankan `npm install && npm run build` di folder `gaslyskills-hub/` (VM sandbox offline tidak memiliki `node_modules`). |
| `npx tsc --noEmit` | **NOT RUN** | Jalankan setelah `npm install` untuk verifikasi tipe TypeScript penuh. |
| `Supabase SQL + RLS Live Test` | **NOT RUN** | Eksekusi `supabase/schema.sql` di Supabase SQL Editor (`ap-southeast-1`), lalu uji login Google OAuth & RLS `guides` (`access_level = 'member'`). |
| `Edge Function + GAS /exec End-to-End` | **NOT RUN** | Deploy `supabase/functions/sync-sheets-outbox`, set secrets `GAS_BRIDGE_URL` & `WEBHOOK_SHARED_SECRET`, deploy `gas-bridge/Code.gs` sebagai Web App `/exec`, lalu uji pendaftaran webinar 1-klik hingga baris masuk ke `REKAP_WEBINAR`. |
