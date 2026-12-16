/**
 * GASLYSKILLS HUB — GOOGLE APPS SCRIPT OUTBOX BRIDGE (Code.gs)
 * Architecture Tier: TIER_3_HYBRID_SAAS (GASLY v3.5.0)
 * Peran:
 *  1) Menerima sinkronisasi asinkron (Supabase -> Google Sheets) untuk REKAP_WEBINAR & REKAP_MEMBER.
 *  2) Menyediakan menu opsional Admin CMS Sync (CMS_SHOWCASE / CMS_WEBINAR -> Supabase) via UrlFetchApp.
 * Catatan: Browser publik TIDAK pernah memanggil /exec ini langsung (menjaga FCP/LCP < 1.5 detik).
 *
 * ScriptProperties wajib:
 *  - WEBHOOK_SHARED_SECRET : secret acak panjang yang sama dengan Supabase Edge Function
 * ScriptProperties opsional (hanya jika pakai Admin CMS Sync dari Sheets):
 *  - SUPABASE_URL          : https://<project-ref>.supabase.co
 *  - SUPABASE_SERVICE_KEY  : service_role key (hanya di ScriptProperties, jangan pernah di frontend)
 */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Gaslyskills Hub')
    .addItem('Inisialisasi Sheet Rekap & CMS', 'setupSheets')
    .addSeparator()
    .addItem('Push CMS_SHOWCASE ke Supabase', 'pushCmsShowcaseToSupabase')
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
    'category',
    'badge_type',
    'app_url',
    'thumbnail_url',
    'is_featured',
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
    'recording_url'
  ]);
}

function doGet(e) {
  if (e && e.parameter && e.parameter.auth) {
    return jsonEnvelope_('error', null, 'Parameter auth dilarang pada GET.', 'FORBIDDEN');
  }
  return jsonEnvelope_(
    'success',
    {
      service: 'Gaslyskills Hub Sync Bridge',
      schemaVersion: '1.0.0',
      actions: ['sync.webinarRegistration', 'sync.memberSnapshot'],
      status: 'ready'
    },
    'Bridge aktif.',
    'OK'
  );
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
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
    if (!lock.tryLock(10000)) {
      return jsonEnvelope_('error', null, 'Antrean sinkronisasi sedang padat.', 'LOCK_TIMEOUT');
    }

    try {
      const payload = req.payload || {};
      let resultData = null;

      if (action === 'sync.webinarRegistration') {
        resultData = appendSheetRow_('REKAP_WEBINAR', [
          new Date().toISOString(),
          String(payload.webinar_id || ''),
          String(payload.attendee_email || ''),
          String(payload.attendee_name || ''),
          String(payload.status || 'REGISTERED')
        ]);
      } else if (action === 'sync.memberSnapshot') {
        resultData = appendSheetRow_('REKAP_MEMBER', [
          new Date().toISOString(),
          String(payload.email || ''),
          String(payload.full_name || ''),
          String(payload.membership_status || 'PENDING')
        ]);
      } else {
        return jsonEnvelope_('error', null, 'Action tidak terdaftar.', 'NOT_FOUND');
      }

      const responseStr = JSON.stringify({
        status: 'success',
        data: resultData,
        message: 'Sinkronisasi berhasil.',
        code: 'OK',
        meta: { schemaVersion: '1.0.0', timestamp: new Date().toISOString() }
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
    return jsonEnvelope_('error', null, 'Terjadi kesalahan internal saat sinkronisasi.', 'INTERNAL_ERROR');
  }
}

function pushCmsShowcaseToSupabase() {
  const props = PropertiesService.getScriptProperties();
  const supabaseUrl = props.getProperty('SUPABASE_URL') || '';
  const serviceKey = props.getProperty('SUPABASE_SERVICE_KEY') || '';
  if (!supabaseUrl || !serviceKey) {
    throw new Error('SUPABASE_URL dan SUPABASE_SERVICE_KEY wajib diisi di ScriptProperties.');
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('CMS_SHOWCASE');
  if (!sheet) throw new Error('Sheet CMS_SHOWCASE belum ditemukan.');

  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return;
  const headers = values[0].map(function (h) { return String(h).trim(); });
  const rows = [];

  for (let i = 1; i < values.length; i++) {
    const rowObj = {};
    headers.forEach(function (h, idx) {
      rowObj[h] = values[i][idx];
    });
    if (!rowObj.slug || !rowObj.title) continue;
    rows.push({
      slug: String(rowObj.slug).trim(),
      title: String(rowObj.title).trim(),
      summary: String(rowObj.summary || '').trim(),
      category: String(rowObj.category || 'Kasir & UMKM').trim(),
      badge_type: String(rowObj.badge_type || 'PUBLIC').toUpperCase() === 'MEMBER' ? 'MEMBER' : 'PUBLIC',
      app_url: String(rowObj.app_url || '').trim(),
      thumbnail_url: String(rowObj.thumbnail_url || '').trim(),
      is_featured: Boolean(rowObj.is_featured),
      is_published: rowObj.is_published !== false
    });
  }

  if (rows.length === 0) return;

  const res = UrlFetchApp.fetch(supabaseUrl + '/rest/v1/apps_showcase?on_conflict=slug', {
    method: 'post',
    contentType: 'application/json',
    headers: {
      apikey: serviceKey,
      Authorization: 'Bearer ' + serviceKey,
      Prefer: 'resolution=merge-duplicates,return=minimal'
    },
    payload: JSON.stringify(rows),
    muteHttpExceptions: true
  });

  const code = res.getResponseCode();
  if (code < 200 || code >= 300) {
    throw new Error('Gagal push ke Supabase (HTTP ' + code + '): ' + res.getContentText());
  }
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
  sheet.appendRow(rowValues);
  return { sheet: sheetName, appended: true };
}

function jsonEnvelope_(status, data, message, code) {
  return ContentService.createTextOutput(
    JSON.stringify({
      status: status,
      data: data,
      message: message,
      code: code,
      meta: { schemaVersion: '1.0.0', timestamp: new Date().toISOString() }
    })
  ).setMimeType(ContentService.MimeType.JSON);
}
