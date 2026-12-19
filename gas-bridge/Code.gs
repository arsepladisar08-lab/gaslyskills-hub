/**
 * GASLYSKILLS HUB — GOOGLE APPS SCRIPT FULL CMS & GDRIVE MEDIA BRIDGE (Code.gs)
 * Architecture Tier: TIER_3_HYBRID_SAAS (GASLY v3.6.0)
 *
 * Peran Utama:
 *  1) Outbox Sync (Supabase -> Google Sheets):
 *     - REKAP_WEBINAR & REKAP_MEMBER (via Edge Function sync-sheets-outbox)
 *  2) Full 2-Way CMS Sync (Google Sheets <-> Supabase):
 *     - CMS_SHOWCASE    <-> public.apps_showcase
 *     - CMS_GUIDES      <-> public.guides
 *     - CMS_WEBINAR     <-> public.webinars
 *     - CMS_SITE_CONFIG <-> public.site_settings
 *     - CMS_MEDIA       <-> public.media_assets
 *  3) Google Drive Media Hub (Edit Penuh Gambar Frontend):
 *     - Scan folder GDrive (default: "Gaslyskills-Media"), auto-set izin publik (ANYONE_WITH_LINK),
 *       konversi ke URL CDN stabil https://lh3.googleusercontent.com/d/<FILE_ID>=w1600
 *     - Upload, Replace, Delete, & List gambar via Edge Function gdrive-media-proxy (Admin JWT)
 *
 * ScriptProperties Wajib:
 *  - WEBHOOK_SHARED_SECRET : secret acak panjang yang sama dengan Supabase Edge Functions
 *  - SUPABASE_URL          : https://<project-ref>.supabase.co
 *  - SUPABASE_SERVICE_KEY  : service_role key (hanya di ScriptProperties, JANGAN di frontend)
 * ScriptProperties Opsional:
 *  - GDRIVE_MEDIA_FOLDER_ID : ID folder Google Drive untuk aset gambar (otomatis dibuat jika kosong)
 */

const MEDIA_FOLDER_DEFAULT_NAME = 'Gaslyskills-Media';

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Gaslyskills Hub')
    .addItem('1. Inisialisasi Semua Sheet CMS & Rekap', 'setupSheets')
    .addSeparator()
    .addItem('2. Pull Semua Data dari Supabase → Sheets', 'pullAllFromSupabase')
    .addItem('3. Push Semua Sheet CMS → Supabase', 'pushAllCmsToSupabase')
    .addSeparator()
    .addSubMenu(
      SpreadsheetApp.getUi()
        .createMenu('Push Per-Sheet ke Supabase')
        .addItem('Push CMS_SHOWCASE', 'pushCmsShowcaseToSupabase')
        .addItem('Push CMS_GUIDES', 'pushCmsGuidesToSupabase')
        .addItem('Push CMS_WEBINAR', 'pushCmsWebinarsToSupabase')
        .addItem('Push CMS_SITE_CONFIG', 'pushCmsSiteConfigToSupabase')
        .addItem('Push CMS_MEDIA', 'pushCmsMediaToSupabase')
    )
    .addSeparator()
    .addItem('4. Scan Folder GDrive → CMS_MEDIA & Push', 'syncDriveFolderToCmsMedia')
    .addToUi();
}

function setupSheets() {
  ensureSheetWithHeaders_('REKAP_WEBINAR', [
    'timestamp_iso',
    'webinar_id',
    'attendee_email',
    'attendee_name',
    'status'
  ]);
  ensureSheetWithHeaders_('REKAP_MEMBER', [
    'timestamp_iso',
    'email',
    'full_name',
    'membership_status'
  ]);
  ensureSheetWithHeaders_('CMS_SHOWCASE', [
    'slug',
    'title',
    'summary',
    'description_md',
    'category',
    'badge_type',
    'app_url',
    'thumbnail_url',
    'is_featured',
    'is_published'
  ]);
  ensureSheetWithHeaders_('CMS_GUIDES', [
    'slug',
    'title',
    'excerpt',
    'content_md',
    'guide_type',
    'category',
    'access_level',
    'reading_time_min',
    'is_published'
  ]);
  ensureSheetWithHeaders_('CMS_WEBINAR', [
    'slug',
    'title',
    'summary',
    'speaker_name',
    'scheduled_at',
    'duration_min',
    'status',
    'registration_url',
    'recording_url'
  ]);
  ensureSheetWithHeaders_('CMS_SITE_CONFIG', [
    'key',
    'section',
    'value_json',
    'notes'
  ]);
  ensureSheetWithHeaders_('CMS_MEDIA', [
    'slot_key',
    'label',
    'drive_file_id',
    'public_url',
    'folder_name',
    'mime_type'
  ]);

  toastSafe_('Semua 7 sheet CMS & Rekap Gaslyskills Hub siap digunakan.');
}

function doGet(e) {
  if (e && e.parameter && e.parameter.auth) {
    return jsonEnvelope_('error', null, 'Parameter auth dilarang pada GET.', 'FORBIDDEN');
  }
  return jsonEnvelope_(
    'success',
    {
      service: 'Gaslyskills Hub Bridge',
      schemaVersion: '2.1.0',
      status: 'ready'
    },
    'Bridge aktif.',
    'OK'
  );
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const req = JSON.parse(raw);
    const props = PropertiesService.getScriptProperties();
    const expectedSecret = props.getProperty('WEBHOOK_SHARED_SECRET') || '';

    if (!expectedSecret || !req.secret || req.secret !== expectedSecret) {
      return jsonEnvelope_('error', null, 'Kredensial webhook tidak valid.', 'FORBIDDEN');
    }

    const action = String(req.action || '');
    const idem = String(req.idem || '');
    if (idem) {
      const cache = CacheService.getScriptCache();
      const hit = cache.get('idem:' + action + ':' + idem);
      if (hit) {
        return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
      }
    }

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(15000)) {
      return jsonEnvelope_('error', null, 'Antrean sinkronisasi sedang padat.', 'LOCK_TIMEOUT');
    }

    try {
      const payload = req.payload || {};
      let resultData = null;

      if (action === 'sync.webinarRegistration') {
        resultData = appendWebinarRegistrationUnique_(payload);
      } else if (action === 'sync.webinarRegistrationBatch') {
        const rows = Array.isArray(payload.rows) ? payload.rows : [];
        let appended = 0;
        let skipped = 0;
        rows.forEach(function (r) {
          const res = appendWebinarRegistrationUnique_(r);
          if (res.appended) appended++;
          else skipped++;
        });
        resultData = { appended: appended, skipped: skipped, total: rows.length };
      } else if (action === 'media.list') {
        resultData = listDriveMediaFiles_();
      } else if (action === 'media.upload') {
        resultData = uploadDriveMedia_(payload);
      } else if (action === 'media.replace') {
        resultData = replaceDriveMedia_(payload);
      } else if (action === 'media.delete') {
        resultData = deleteDriveMedia_(payload);
      } else if (action === 'media.syncFolder') {
        resultData = syncDriveFolderToCmsMedia_(true);
      } else if (action === 'cms.pushAll') {
        resultData = pushAllCmsToSupabase_(true);
      } else if (action === 'cms.pullAll') {
        resultData = pullAllFromSupabase_(true);
      } else {
        return jsonEnvelope_('error', null, 'Action tidak terdaftar.', 'NOT_FOUND');
      }

      const responseStr = JSON.stringify({
        status: 'success',
        data: resultData,
        message: 'Proses berhasil.',
        code: 'OK',
        meta: { schemaVersion: '2.0.0', timestamp: new Date().toISOString() }
      });

      if (idem) {
        CacheService.getScriptCache().put('idem:' + action + ':' + idem, responseStr, 600);
      }
      return ContentService.createTextOutput(responseStr).setMimeType(ContentService.MimeType.JSON);
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    console.error(err);
    return jsonEnvelope_(
      'error',
      null,
      'Terjadi kesalahan internal: ' + (err && err.message ? err.message : String(err)),
      'INTERNAL_ERROR'
    );
  }
}

// ============================================================================
// BAGIAN 1: GOOGLE DRIVE MEDIA HUB (UPLOAD, REPLACE, DELETE, SCAN FOLDER)
// ============================================================================

function getOrCreateMediaFolder_() {
  const props = PropertiesService.getScriptProperties();
  const savedId = (props.getProperty('GDRIVE_MEDIA_FOLDER_ID') || '').trim();
  if (savedId) {
    try {
      return DriveApp.getFolderById(savedId);
    } catch (err) {
      console.warn('GDRIVE_MEDIA_FOLDER_ID tidak ditemukan, membuat folder default:', err);
    }
  }
  const iter = DriveApp.getFoldersByName(MEDIA_FOLDER_DEFAULT_NAME);
  const folder = iter.hasNext() ? iter.next() : DriveApp.createFolder(MEDIA_FOLDER_DEFAULT_NAME);
  props.setProperty('GDRIVE_MEDIA_FOLDER_ID', folder.getId());
  return folder;
}

function buildStableDriveUrl_(fileId) {
  return 'https://lh3.googleusercontent.com/d/' + fileId + '=w1600';
}

function extractDriveFileId_(raw) {
  const str = String(raw || '').trim();
  if (!str) return '';
  let m = str.match(/\/file\/d\/([a-zA-Z0-9_-]{10,})/);
  if (m) return m[1];
  m = str.match(/lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]{10,})/);
  if (m) return m[1];
  m = str.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
  if (m) return m[1];
  return '';
}

function normalizeDriveImageUrl_(rawUrl, mediaMap) {
  const str = String(rawUrl || '').trim();
  if (!str) return '';
  if (str.indexOf('slot:') === 0 && mediaMap) {
    const slotKey = str.slice(5).trim();
    if (mediaMap[slotKey]) return mediaMap[slotKey];
  }
  const driveId = extractDriveFileId_(str);
  if (driveId) {
    return buildStableDriveUrl_(driveId);
  }
  return str;
}

function slugifySlotKey_(name) {
  return String(name || '')
    .replace(/\.[^/.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '') || ('media_' + Date.now());
}

function listDriveMediaFiles_() {
  const folder = getOrCreateMediaFolder_();
  const files = folder.getFiles();
  const items = [];
  while (files.hasNext()) {
    const f = files.next();
    if (f.isTrashed()) continue;
    const mime = f.getMimeType() || '';
    if (mime.indexOf('image/') !== 0) continue;
    items.push({
      slot_key: slugifySlotKey_(f.getName()),
      label: f.getName(),
      drive_file_id: f.getId(),
      public_url: buildStableDriveUrl_(f.getId()),
      folder_name: folder.getName(),
      mime_type: mime,
      updated_at: f.getLastUpdated().toISOString()
    });
  }
  return items;
}

function uploadDriveMedia_(payload) {
  const base64 = String(payload.base64Data || '').replace(/^data:[^;]+;base64,/, '');
  if (!base64) throw new Error('base64Data gambar wajib diisi.');

  const ALLOWED_MIMES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  const mimeType = String(payload.mimeType || 'image/jpeg').trim().toLowerCase();
  if (ALLOWED_MIMES.indexOf(mimeType) < 0) {
    throw new Error('Tipe file tidak diizinkan: hanya JPEG, PNG, WebP, atau GIF.');
  }
  const fileName = String(payload.fileName || ('gasly-' + Date.now() + '.jpg')).trim();
  const slotKey = slugifySlotKey_(payload.slotKey || fileName);
  const label = String(payload.label || fileName).trim();

  const folder = getOrCreateMediaFolder_();
  const bytes = Utilities.base64Decode(base64);
  if (bytes.length > 5 * 1024 * 1024) {
    throw new Error('Ukuran file melebihi batas maksimal 5 MB.');
  }
  const blob = Utilities.newBlob(bytes, mimeType, fileName);
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  const asset = {
    slot_key: slotKey,
    label: label,
    drive_file_id: file.getId(),
    public_url: buildStableDriveUrl_(file.getId()),
    folder_name: folder.getName(),
    mime_type: mimeType
  };

  upsertCmsMediaRow_(asset);
  return asset;
}

function replaceDriveMedia_(payload) {
  const oldFileId = String(payload.oldDriveFileId || '').trim();
  const uploaded = uploadDriveMedia_(payload);

  if (oldFileId && oldFileId !== uploaded.drive_file_id) {
    try {
      const oldFile = DriveApp.getFileById(oldFileId);
      assertInMediaFolder_(oldFile);
      oldFile.setTrashed(true);
    } catch (err) {
      console.warn('File lama tidak dapat dipindah ke Trash:', err);
    }
  }
  return uploaded;
}

function deleteDriveMedia_(payload) {
  const driveFileId = String(payload.driveFileId || '').trim();
  const slotKey = String(payload.slotKey || '').trim();
  if (driveFileId) {
    try {
      const targetFile = DriveApp.getFileById(driveFileId);
      assertInMediaFolder_(targetFile);
      targetFile.setTrashed(true);
    } catch (err) {
      console.warn('Gagal memindahkan file GDrive ke Trash:', err);
    }
  }
  if (slotKey) {
    removeCmsMediaRowBySlot_(slotKey);
  }
  return { deleted: true, slot_key: slotKey, drive_file_id: driveFileId };
}

function syncDriveFolderToCmsMedia() {
  syncDriveFolderToCmsMedia_(false);
}

function syncDriveFolderToCmsMedia_(silent) {
  const folder = getOrCreateMediaFolder_();
  const files = folder.getFiles();
  const assets = [];

  while (files.hasNext()) {
    const f = files.next();
    if (f.isTrashed()) continue;
    const mime = f.getMimeType() || '';
    if (mime.indexOf('image/') !== 0) continue;

    // Pastikan izin publik read-only aktif agar tidak broken di <img>
    try {
      if (f.getSharingAccess() !== DriveApp.Access.ANYONE_WITH_LINK) {
        f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      }
    } catch (err) {
      console.warn('Skip setSharing untuk ' + f.getName() + ':', err);
    }

    const asset = {
      slot_key: slugifySlotKey_(f.getName()),
      label: f.getName(),
      drive_file_id: f.getId(),
      public_url: buildStableDriveUrl_(f.getId()),
      folder_name: folder.getName(),
      mime_type: mime
    };
    upsertCmsMediaRow_(asset);
    assets.push(asset);
  }

  if (assets.length > 0) {
    supabaseUpsert_('media_assets', 'slot_key', assets);
  }
  if (!silent) {
    toastSafe_('Berhasil memindai & sinkronisasi ' + assets.length + ' gambar dari folder "' + folder.getName() + '".');
  }
  return { folder: folder.getName(), count: assets.length, assets: assets };
}

function upsertCmsMediaRow_(asset) {
  const sheet = ensureSheetWithHeaders_('CMS_MEDIA', [
    'slot_key',
    'label',
    'drive_file_id',
    'public_url',
    'folder_name',
    'mime_type'
  ]);
  const values = sheet.getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]).trim() === asset.slot_key) {
      sheet.getRange(i + 1, 1, 1, 6).setValues([[
        asset.slot_key,
        asset.label,
        asset.drive_file_id,
        asset.public_url,
        asset.folder_name,
        asset.mime_type
      ]]);
      return;
    }
  }
  sheet.appendRow([
    asset.slot_key,
    asset.label,
    asset.drive_file_id,
    asset.public_url,
    asset.folder_name,
    asset.mime_type
  ]);
}

function removeCmsMediaRowBySlot_(slotKey) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('CMS_MEDIA');
  if (!sheet) return;
  const values = sheet.getDataRange().getValues();
  for (let i = values.length - 1; i >= 1; i--) {
    if (String(values[i][0]).trim() === slotKey) {
      sheet.deleteRow(i + 1);
    }
  }
}

function getMediaSlotMap_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('CMS_MEDIA');
  const map = {};
  if (!sheet) return map;
  const values = sheet.getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    const slotKey = String(values[i][0] || '').trim();
    const url = String(values[i][3] || '').trim();
    if (slotKey && url) map[slotKey] = url;
  }
  return map;
}

// ============================================================================
// BAGIAN 2: FULL CMS PUSH (GOOGLE SHEETS -> SUPABASE)
// ============================================================================

function pushAllCmsToSupabase() {
  pushAllCmsToSupabase_(false);
}

function pushAllCmsToSupabase_(silent) {
  const summary = {
    media: pushCmsMediaToSupabase_(true),
    showcase: pushCmsShowcaseToSupabase_(true),
    guides: pushCmsGuidesToSupabase_(true),
    webinars: pushCmsWebinarsToSupabase_(true),
    siteConfig: pushCmsSiteConfigToSupabase_(true)
  };
  if (!silent) {
    toastSafe_(
      'Push CMS selesai — Showcase: ' + summary.showcase +
      ', Guides: ' + summary.guides +
      ', Webinar: ' + summary.webinars +
      ', Config: ' + summary.siteConfig +
      ', Media: ' + summary.media
    );
  }
  return summary;
}

function pushCmsMediaToSupabase() {
  const n = pushCmsMediaToSupabase_(false);
  toastSafe_('Push CMS_MEDIA selesai (' + n + ' aset).');
}

function pushCmsMediaToSupabase_(silent) {
  const rows = readSheetObjects_('CMS_MEDIA')
    .filter(function (r) { return r.slot_key && (r.public_url || r.drive_file_id); })
    .map(function (r) {
      const driveId = String(r.drive_file_id || extractDriveFileId_(r.public_url) || '').trim();
      const publicUrl = driveId ? buildStableDriveUrl_(driveId) : normalizeDriveImageUrl_(r.public_url);
      return {
        slot_key: String(r.slot_key).trim(),
        label: String(r.label || r.slot_key).trim(),
        drive_file_id: driveId || null,
        public_url: publicUrl,
        folder_name: String(r.folder_name || MEDIA_FOLDER_DEFAULT_NAME).trim(),
        mime_type: String(r.mime_type || 'image/jpeg').trim()
      };
    });
  if (rows.length > 0) supabaseUpsert_('media_assets', 'slot_key', rows);
  if (!silent) toastSafe_('Push CMS_MEDIA berhasil (' + rows.length + ' baris).');
  return rows.length;
}

function pushCmsShowcaseToSupabase() {
  pushCmsShowcaseToSupabase_(false);
}

function pushCmsShowcaseToSupabase_(silent) {
  const mediaMap = getMediaSlotMap_();
  const rows = readSheetObjects_('CMS_SHOWCASE')
    .filter(function (r) { return r.slug && r.title; })
    .map(function (r) {
      return {
        slug: String(r.slug).trim(),
        title: String(r.title).trim(),
        summary: String(r.summary || '').trim(),
        description_md: String(r.description_md || r.summary || '').trim(),
        category: String(r.category || 'Keuangan & UMKM').trim(),
        badge_type: String(r.badge_type || 'PUBLIC').toUpperCase() === 'MEMBER' ? 'MEMBER' : 'PUBLIC',
        app_url: String(r.app_url || '').trim(),
        thumbnail_url: normalizeDriveImageUrl_(r.thumbnail_url || '/covers/gaslyskills-catalog-default.jpg', mediaMap),
        is_featured: parseBool_(r.is_featured, false),
        is_published: parseBool_(r.is_published, true)
      };
    });
  if (rows.length > 0) supabaseUpsert_('apps_showcase', 'slug', rows);
  if (!silent) toastSafe_('Push CMS_SHOWCASE berhasil (' + rows.length + ' WebApps).');
  return rows.length;
}

function pushCmsGuidesToSupabase() {
  pushCmsGuidesToSupabase_(false);
}

function pushCmsGuidesToSupabase_(silent) {
  const rows = readSheetObjects_('CMS_GUIDES')
    .filter(function (r) { return r.slug && r.title; })
    .map(function (r) {
      return {
        slug: String(r.slug).trim(),
        title: String(r.title).trim(),
        excerpt: String(r.excerpt || '').trim(),
        content_md: String(r.content_md || '').trim(),
        guide_type: String(r.guide_type || 'guide').toLowerCase() === 'tip' ? 'tip' : 'guide',
        category: String(r.category || 'Panduan').trim(),
        access_level: String(r.access_level || 'public').toLowerCase() === 'member' ? 'member' : 'public',
        reading_time_min: Math.max(1, Number(r.reading_time_min || 3)),
        is_published: parseBool_(r.is_published, true)
      };
    });
  if (rows.length > 0) supabaseUpsert_('guides', 'slug', rows);
  if (!silent) toastSafe_('Push CMS_GUIDES berhasil (' + rows.length + ' artikel).');
  return rows.length;
}

function pushCmsWebinarsToSupabase() {
  pushCmsWebinarsToSupabase_(false);
}

function pushCmsWebinarsToSupabase_(silent) {
  const rows = readSheetObjects_('CMS_WEBINAR')
    .filter(function (r) { return r.slug && r.title; })
    .map(function (r) {
      return {
        slug: String(r.slug).trim(),
        title: String(r.title).trim(),
        summary: String(r.summary || '').trim(),
        speaker_name: String(r.speaker_name || 'Tim Gaslyskills').trim(),
        scheduled_at: r.scheduled_at instanceof Date ? r.scheduled_at.toISOString() : String(r.scheduled_at || new Date().toISOString()).trim(),
        duration_min: Math.max(15, Number(r.duration_min || 60)),
        status: String(r.status || 'upcoming').toLowerCase() === 'completed' ? 'completed' : 'upcoming',
        registration_url: String(r.registration_url || '').trim() || null,
        recording_url: String(r.recording_url || '').trim() || null
      };
    });
  if (rows.length > 0) supabaseUpsert_('webinars', 'slug', rows);
  if (!silent) toastSafe_('Push CMS_WEBINAR berhasil (' + rows.length + ' webinar).');
  return rows.length;
}

function pushCmsSiteConfigToSupabase() {
  pushCmsSiteConfigToSupabase_(false);
}

function pushCmsSiteConfigToSupabase_(silent) {
  const rows = readSheetObjects_('CMS_SITE_CONFIG')
    .filter(function (r) { return r.key && r.value_json; })
    .map(function (r) {
      let parsedValue = {};
      try {
        parsedValue = typeof r.value_json === 'string' ? JSON.parse(r.value_json) : r.value_json;
      } catch (err) {
        throw new Error('JSON tidak valid pada CMS_SITE_CONFIG key "' + r.key + '": ' + err.message);
      }
      return {
        key: String(r.key).trim(),
        section: String(r.section || 'general').trim(),
        value: parsedValue,
        notes: String(r.notes || '').trim()
      };
    });
  if (rows.length > 0) supabaseUpsert_('site_settings', 'key', rows);
  if (!silent) toastSafe_('Push CMS_SITE_CONFIG berhasil (' + rows.length + ' konfigurasi).');
  return rows.length;
}

// ============================================================================
// BAGIAN 3: FULL CMS PULL (SUPABASE -> GOOGLE SHEETS)
// ============================================================================

function pullAllFromSupabase() {
  pullAllFromSupabase_(false);
}

function pullAllFromSupabase_(silent) {
  setupSheets();
  const apps = supabaseSelect_('apps_showcase?select=slug,title,summary,description_md,category,badge_type,app_url,thumbnail_url,is_featured,is_published&order=created_at.asc');
  overwriteSheetRows_('CMS_SHOWCASE', ['slug', 'title', 'summary', 'description_md', 'category', 'badge_type', 'app_url', 'thumbnail_url', 'is_featured', 'is_published'], apps.map(function (a) {
    return [a.slug, a.title, a.summary, a.description_md || '', a.category, a.badge_type, a.app_url, a.thumbnail_url, Boolean(a.is_featured), a.is_published !== false];
  }));

  const guides = supabaseSelect_('guides?select=slug,title,excerpt,content_md,guide_type,category,access_level,reading_time_min,is_published&order=created_at.asc');
  overwriteSheetRows_('CMS_GUIDES', ['slug', 'title', 'excerpt', 'content_md', 'guide_type', 'category', 'access_level', 'reading_time_min', 'is_published'], guides.map(function (g) {
    return [g.slug, g.title, g.excerpt, g.content_md || '', g.guide_type, g.category, g.access_level, g.reading_time_min, g.is_published !== false];
  }));

  const webinars = supabaseSelect_('webinars?select=slug,title,summary,speaker_name,scheduled_at,duration_min,status,registration_url,recording_url&order=scheduled_at.asc');
  overwriteSheetRows_('CMS_WEBINAR', ['slug', 'title', 'summary', 'speaker_name', 'scheduled_at', 'duration_min', 'status', 'registration_url', 'recording_url'], webinars.map(function (w) {
    return [w.slug, w.title, w.summary, w.speaker_name, w.scheduled_at, w.duration_min, w.status, w.registration_url || '', w.recording_url || ''];
  }));

  const settings = supabaseSelect_('site_settings?select=key,section,value,notes&order=key.asc');
  overwriteSheetRows_('CMS_SITE_CONFIG', ['key', 'section', 'value_json', 'notes'], settings.map(function (s) {
    return [s.key, s.section, JSON.stringify(s.value, null, 2), s.notes || ''];
  }));

  const media = supabaseSelect_('media_assets?select=slot_key,label,drive_file_id,public_url,folder_name,mime_type&order=updated_at.desc');
  overwriteSheetRows_('CMS_MEDIA', ['slot_key', 'label', 'drive_file_id', 'public_url', 'folder_name', 'mime_type'], media.map(function (m) {
    return [m.slot_key, m.label, m.drive_file_id || '', m.public_url, m.folder_name || MEDIA_FOLDER_DEFAULT_NAME, m.mime_type || 'image/jpeg'];
  }));

  const summary = {
    showcase: apps.length,
    guides: guides.length,
    webinars: webinars.length,
    siteConfig: settings.length,
    media: media.length
  };
  if (!silent) {
    toastSafe_('Pull Supabase selesai — Showcase: ' + apps.length + ', Guides: ' + guides.length + ', Webinar: ' + webinars.length + ', Config: ' + settings.length + ', Media: ' + media.length);
  }
  return summary;
}

// ============================================================================
// HELPER SUPABASE & SPREADSHEET
// ============================================================================

function getSupabaseCreds_() {
  const props = PropertiesService.getScriptProperties();
  const supabaseUrl = (props.getProperty('SUPABASE_URL') || '').replace(/\/+$/, '');
  const serviceKey = (props.getProperty('SUPABASE_SERVICE_KEY') || '').trim();
  if (!supabaseUrl || !serviceKey) {
    throw new Error('SUPABASE_URL dan SUPABASE_SERVICE_KEY wajib diisi di ScriptProperties.');
  }
  return { supabaseUrl: supabaseUrl, serviceKey: serviceKey };
}

function supabaseSelect_(pathWithQuery) {
  const creds = getSupabaseCreds_();
  const res = UrlFetchApp.fetch(creds.supabaseUrl + '/rest/v1/' + pathWithQuery, {
    method: 'get',
    headers: {
      apikey: creds.serviceKey,
      Authorization: 'Bearer ' + creds.serviceKey
    },
    muteHttpExceptions: true
  });
  const code = res.getResponseCode();
  if (code < 200 || code >= 300) {
    throw new Error('Gagal membaca Supabase (' + pathWithQuery + ' HTTP ' + code + '): ' + res.getContentText());
  }
  return JSON.parse(res.getContentText() || '[]');
}

function supabaseUpsert_(table, onConflictCol, rows) {
  const creds = getSupabaseCreds_();
  const res = UrlFetchApp.fetch(creds.supabaseUrl + '/rest/v1/' + table + '?on_conflict=' + encodeURIComponent(onConflictCol), {
    method: 'post',
    contentType: 'application/json',
    headers: {
      apikey: creds.serviceKey,
      Authorization: 'Bearer ' + creds.serviceKey,
      Prefer: 'resolution=merge-duplicates,return=minimal'
    },
    payload: JSON.stringify(rows),
    muteHttpExceptions: true
  });
  const code = res.getResponseCode();
  if (code < 200 || code >= 300) {
    throw new Error('Gagal push ke tabel ' + table + ' (HTTP ' + code + '): ' + res.getContentText());
  }
}

function readSheetObjects_(sheetName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) return [];
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  const headers = values[0].map(function (h) { return String(h).trim(); });
  const list = [];
  for (let i = 1; i < values.length; i++) {
    const obj = {};
    let hasAny = false;
    headers.forEach(function (h, idx) {
      if (!h) return;
      obj[h] = values[i][idx];
      if (values[i][idx] !== '' && values[i][idx] !== null && values[i][idx] !== undefined) {
        hasAny = true;
      }
    });
    if (hasAny) list.push(obj);
  }
  return list;
}

function safeCell_(v) {
  const s = String(v == null ? '' : v);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function safeHttpUrl_(raw) {
  const s = String(raw || '').trim();
  return /^https?:\/\//i.test(s) ? s : '';
}

function assertInMediaFolder_(file) {
  const folder = getOrCreateMediaFolder_();
  let ok = false;
  const parents = file.getParents();
  while (parents.hasNext()) {
    if (parents.next().getId() === folder.getId()) {
      ok = true;
      break;
    }
  }
  if (!ok) {
    throw new Error('Operasi ditolak: file berada di luar folder media Gaslyskills.');
  }
}

function appendWebinarRegistrationUnique_(payload) {
  const headers = ['timestamp', 'registration_id', 'webinar_id', 'attendee_email', 'attendee_name', 'status'];
  const sheet = ensureSheetWithHeaders_('REKAP_WEBINAR', headers);
  const regId = String(payload.registration_id || '').trim();
  if (regId && sheet.getLastRow() > 1) {
    const existingIds = sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues();
    for (let i = 0; i < existingIds.length; i++) {
      if (String(existingIds[i][0]).trim() === regId) {
        return { sheet: 'REKAP_WEBINAR', appended: false, duplicate: true, registration_id: regId };
      }
    }
  }
  sheet.appendRow([
    safeCell_(new Date().toISOString()),
    safeCell_(regId),
    safeCell_(payload.webinar_id || ''),
    safeCell_(payload.attendee_email || ''),
    safeCell_(payload.attendee_name || ''),
    safeCell_(payload.status || 'REGISTERED')
  ]);
  return { sheet: 'REKAP_WEBINAR', appended: true, registration_id: regId };
}

function overwriteSheetRows_(sheetName, headers, dataRows) {
  const sheet = ensureSheetWithHeaders_(sheetName, headers);
  sheet.clearContents();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.setFrozenRows(1);
  if (dataRows.length > 0) {
    const sanitized = dataRows.map(function (row) {
      return row.map(safeCell_);
    });
    sheet.getRange(2, 1, sanitized.length, headers.length).setValues(sanitized);
  }
}

function parseBool_(val, fallback) {
  if (val === '' || val === null || val === undefined) return fallback;
  if (typeof val === 'boolean') return val;
  const s = String(val).trim().toLowerCase();
  if (s === 'true' || s === '1' || s === 'ya' || s === 'yes') return true;
  if (s === 'false' || s === '0' || s === 'tidak' || s === 'no') return false;
  return fallback;
}

function ensureSheetWithHeaders_(sheetName, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function appendSheetRow_(sheetName, rowValues) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  sheet.appendRow(rowValues.map(safeCell_));
  return { sheet: sheetName, appended: true };
}

function toastSafe_(message) {
  try {
    SpreadsheetApp.getActiveSpreadsheet().toast(message, 'Gaslyskills Hub', 6);
  } catch (_err) {
    console.log(message);
  }
}

function jsonEnvelope_(status, data, message, code) {
  return ContentService.createTextOutput(
    JSON.stringify({
      status: status,
      data: data,
      message: message,
      code: code,
      meta: { schemaVersion: '2.0.0', timestamp: new Date().toISOString() }
    })
  ).setMimeType(ContentService.MimeType.JSON);
}
