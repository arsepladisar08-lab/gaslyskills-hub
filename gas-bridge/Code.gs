/**
 * GASLYSKILLS HUB — GOOGLE APPS SCRIPT OUTBOX BRIDGE (Code.gs)
 * Peran: Menerima sinkronisasi asinkron dari Supabase Edge Function ke Google Sheets
 * (TIDAK dipanggil langsung oleh browser publik demi kecepatan < 2 detik).
 */

function doGet(e) {
  if (e && e.parameter && e.parameter.auth) {
    return jsonEnvelope_('error', null, 'Parameter auth dilarang pada GET.', 'FORBIDDEN');
  }
  return jsonEnvelope_('success', { service: 'Gaslyskills Hub Sync Bridge', status: 'ready' }, 'Bridge aktif.', 'OK');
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
      let resultData = null;
      if (action === 'sync.webinarRegistration') {
        resultData = appendSheetRow_('REKAP_WEBINAR', [
          new Date().toISOString(),
          req.payload.webinar_id || '',
          req.payload.attendee_email || '',
          req.payload.attendee_name || '',
          req.payload.status || 'REGISTERED'
        ]);
      } else if (action === 'sync.memberSnapshot') {
        resultData = appendSheetRow_('REKAP_MEMBER', [
          new Date().toISOString(),
          req.payload.email || '',
          req.payload.full_name || '',
          req.payload.membership_status || 'PENDING'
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
