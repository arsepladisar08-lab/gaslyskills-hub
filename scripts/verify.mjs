import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const failures = [];
const checks = [];

function check(name, passed, detail) {
  checks.push({ name, passed, detail });
  if (!passed) failures.push(`${name}: ${detail}`);
}

function readAllFiles(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...readAllFiles(full, exts));
    } else if (!exts || exts.some((e) => entry.name.endsWith(e))) {
      out.push(full);
    }
  }
  return out;
}

// 1. Check dist/ exists and has no leaked member-only body content
const distDir = path.join(root, 'dist');
const distJsFiles = readAllFiles(distDir, ['.js']);
const memberBodyMarkers = [
  'Arsitektur Outbox Sync',
  'Ringkasan Komponen (Eksklusif Member)',
  'Panduan Eksklusif Member'
];
const leakedMarkers = [];
for (const f of distJsFiles) {
  const txt = fs.readFileSync(f, 'utf8');
  for (const m of memberBodyMarkers) {
    if (txt.includes(m)) leakedMarkers.push(`${path.relative(root, f)} -> ${m}`);
  }
}
check(
  'NO_MEMBER_CONTENT_IN_DIST',
  distJsFiles.length > 0 && leakedMarkers.length === 0,
  distJsFiles.length === 0
    ? 'dist/ belum dibuild (jalankan npm run build dulu)'
    : leakedMarkers.length === 0
      ? `${distJsFiles.length} bundle JS diperiksa, 0 bocoran isi panduan member`
      : `Bocoran ditemukan: ${leakedMarkers.join(', ')}`
);

// 2. Verify every member guide in seedData.ts has content_md: null
const seedTxt = fs.readFileSync(path.join(root, 'src/data/seedData.ts'), 'utf8');
const seedLines = seedTxt.split('\n');
let badMemberSeed = 0;
for (let i = 0; i < seedLines.length; i++) {
  if (/access_level:\s*['"]member['"]/.test(seedLines[i])) {
    const windowTxt = seedLines.slice(i, i + 10).join('\n');
    if (!/content_md:\s*null/.test(windowTxt)) badMemberSeed++;
  }
}
check(
  'SEED_MEMBER_CONTENT_NULL',
  badMemberSeed === 0,
  badMemberSeed === 0
    ? 'Seluruh item member di seedData.ts memiliki content_md: null'
    : `${badMemberSeed} item member masih memuat content_md`
);

// 3. Check no server secrets or hardcoded JWTs in src/ or dist/
const srcFiles = readAllFiles(path.join(root, 'src'), ['.ts', '.tsx']);
const secretPatterns = ['service_role', 'SUPABASE_SERVICE_ROLE_KEY', 'eyJhbGci'];
const secretHits = [];
for (const f of [...srcFiles, ...distJsFiles]) {
  const txt = fs.readFileSync(f, 'utf8');
  for (const s of secretPatterns) {
    if (txt.includes(s)) secretHits.push(`${path.relative(root, f)} -> ${s}`);
  }
}
check(
  'NO_SECRETS_IN_CLIENT',
  secretHits.length === 0,
  secretHits.length === 0 ? '0 secret/JWT server di src/ & dist/' : `Ditemukan: ${secretHits.join(', ')}`
);

// 4. Check isMisconfiguredProd guard in App.tsx
const appTxt = fs.readFileSync(path.join(root, 'src/App.tsx'), 'utf8');
check(
  'PROD_MISCONFIG_GUARD',
  appTxt.includes('isMisconfiguredProd') && appTxt.includes('import.meta.env.DEV'),
  'Guard isMisconfiguredProd & DEV-only demo login terpasang di src/App.tsx'
);

// 5. Check GAS hardening (safeCell_ & assertInMediaFolder_)
const gasTxt = fs.readFileSync(path.join(root, 'gas-bridge/Code.gs'), 'utf8');
check(
  'GAS_HARDENING',
  gasTxt.includes('function safeCell_') && gasTxt.includes('function assertInMediaFolder_'),
  'safeCell_ & assertInMediaFolder_ terpasang di gas-bridge/Code.gs'
);

// 6. Check security headers & lockfile
check(
  'SECURITY_HEADERS_EXISTS',
  fs.existsSync(path.join(root, 'public/_headers')),
  'public/_headers tersedia'
);
check(
  'LOCKFILE_EXISTS',
  fs.existsSync(path.join(root, 'package-lock.json')),
  'package-lock.json tersedia untuk build reproducible'
);

// 7. Check 0 em dash in index.html, manifest.webmanifest, seedData.ts
const emTargets = ['index.html', 'public/manifest.webmanifest', 'src/data/seedData.ts'];
const emHits = emTargets.filter((rel) => fs.readFileSync(path.join(root, rel), 'utf8').includes('—'));
check(
  'NO_EM_DASH_CORE_FILES',
  emHits.length === 0,
  emHits.length === 0 ? '0 em dash di index.html, manifest, & seedData.ts' : `Ditemukan di: ${emHits.join(', ')}`
);

for (const c of checks) {
  console.log(`[${c.passed ? 'PASS' : 'FAIL'}] ${c.name} (${c.detail})`);
}

if (failures.length > 0) {
  console.error(`\nVerify gagal (${failures.length} temuan).`);
  process.exit(1);
}
console.log(`\nVerify lulus penuh (${checks.length}/${checks.length} cek).`);
