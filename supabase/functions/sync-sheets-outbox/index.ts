// GASLYSKILLS HUB: SUPABASE EDGE FUNCTION sync-sheets-outbox (Opsi B: Real Outbox)
// 1) action = 'sync.webinarRegistration': wajib JWT user, baca baris milik user dari DB (RLS),
//    abaikan body.payload dari klien, kirim ke GAS Bridge dengan idempotency registration_id.
// 2) action = 'outbox.flush': dipanggil oleh Supabase Scheduled Cron (header X-Outbox-Secret)
//    atau Admin JWT untuk menyapu baris webinar_registrations dengan synced_to_sheets_at IS NULL.
//
// Deploy: supabase functions deploy sync-sheets-outbox
// Secrets:
//   supabase secrets set GAS_BRIDGE_URL="https://script.google.com/macros/s/.../exec"
//   supabase secrets set WEBHOOK_SHARED_SECRET="<random-secret>"
//   supabase secrets set ALLOWED_ORIGIN="https://gaslyskills-hub.pages.dev"

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

interface SyncRequestBody {
  action: 'sync.webinarRegistration' | 'outbox.flush';
  record_id?: string;
}

const ALLOWED_ORIGIN = Deno.env.get('ALLOWED_ORIGIN') || '*';
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-outbox-secret',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }
  if (req.method !== 'POST') {
    return jsonResponse({ status: 'error', code: 'METHOD_NOT_ALLOWED', message: 'Gunakan POST.' }, 405);
  }

  try {
    const gasBridgeUrl = Deno.env.get('GAS_BRIDGE_URL') || '';
    const webhookSecret = Deno.env.get('WEBHOOK_SHARED_SECRET') || '';
    const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY') || '';
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';

    if (!gasBridgeUrl || !webhookSecret || !supabaseUrl || !serviceRoleKey || !anonKey) {
      return jsonResponse(
        {
          status: 'error',
          code: 'CONFIG_MISSING',
          message: 'Konfigurasi server (GAS_BRIDGE_URL / WEBHOOK_SHARED_SECRET / SUPABASE) belum lengkap.'
        },
        500
      );
    }

    const body = (await req.json().catch(() => ({}))) as SyncRequestBody;
    const action = body?.action;
    const adminClient = createClient(supabaseUrl, serviceRoleKey);

    // Jalur 1: Flush batch outbox terjadwal (pg_cron / Scheduled Edge Function / Admin)
    if (action === 'outbox.flush') {
      const outboxSecretHeader = req.headers.get('X-Outbox-Secret') || '';
      let authorized = Boolean(outboxSecretHeader && outboxSecretHeader === webhookSecret);

      if (!authorized) {
        const authHeader = req.headers.get('Authorization') || '';
        if (authHeader.startsWith('Bearer ')) {
          const userClient = createClient(supabaseUrl, anonKey, {
            global: { headers: { Authorization: authHeader } }
          });
          const { data: userData } = await userClient.auth.getUser();
          if (userData?.user?.id) {
            const { data: profile } = await adminClient
              .from('member_profiles')
              .select('role')
              .eq('id', userData.user.id)
              .maybeSingle();
            authorized = profile?.role === 'ADMIN';
          }
        }
      }

      if (!authorized) {
        return jsonResponse({ status: 'error', code: 'UNAUTHORIZED', message: 'Otorisasi outbox gagal.' }, 401);
      }

      const { data: pendingRows, error: pendingErr } = await adminClient
        .from('webinar_registrations')
        .select('id, webinar_id, attendee_email, attendee_name, status, created_at')
        .is('synced_to_sheets_at', null)
        .order('created_at', { ascending: true })
        .limit(50);

      if (pendingErr) {
        return jsonResponse({ status: 'error', code: 'DB_ERROR', message: 'Gagal membaca antrean outbox.' }, 500);
      }

      if (!pendingRows || pendingRows.length === 0) {
        return jsonResponse({ status: 'success', data: { flushed: 0 }, code: 'OK' }, 200);
      }

      const gasRes = await fetch(gasBridgeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'sync.webinarRegistrationBatch',
          secret: webhookSecret,
          payload: {
            rows: pendingRows.map((r) => ({
              registration_id: r.id,
              webinar_id: r.webinar_id,
              attendee_email: r.attendee_email,
              attendee_name: r.attendee_name,
              status: r.status
            }))
          }
        })
      });

      const gasJson = await gasRes.json();
      if (gasJson?.status !== 'success') {
        return jsonResponse(gasJson, 502);
      }

      const syncedIds = pendingRows.map((r) => r.id);
      await adminClient
        .from('webinar_registrations')
        .update({ synced_to_sheets_at: new Date().toISOString() })
        .in('id', syncedIds);

      return jsonResponse(
        { status: 'success', data: { flushed: syncedIds.length, gas: gasJson.data }, code: 'OK' },
        200
      );
    }

    // Jalur 2: Sinkronisasi 1 pendaftaran webinar milik user terautentikasi
    if (action !== 'sync.webinarRegistration') {
      return jsonResponse({ status: 'error', code: 'INVALID_ACTION', message: 'Action tidak valid.' }, 400);
    }

    const authHeader = req.headers.get('Authorization') || '';
    if (!authHeader.startsWith('Bearer ')) {
      return jsonResponse({ status: 'error', code: 'UNAUTHORIZED', message: 'Token login diperlukan.' }, 401);
    }

    if (!body.record_id) {
      return jsonResponse({ status: 'error', code: 'BAD_REQUEST', message: 'record_id wajib diisi.' }, 400);
    }

    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } }
    });
    const { data: userData, error: userErr } = await userClient.auth.getUser();
    if (userErr || !userData?.user) {
      return jsonResponse({ status: 'error', code: 'UNAUTHORIZED', message: 'Sesi login tidak valid.' }, 401);
    }

    // Ambil data resmi dari DB dengan RLS milik user sendiri (abaikan payload dari klien)
    const { data: reg, error: regErr } = await userClient
      .from('webinar_registrations')
      .select('id, webinar_id, attendee_email, attendee_name, status')
      .eq('id', body.record_id)
      .single();

    if (regErr || !reg) {
      return jsonResponse({ status: 'error', code: 'NOT_FOUND', message: 'Data pendaftaran tidak ditemukan.' }, 404);
    }

    const gasRes = await fetch(gasBridgeUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'sync.webinarRegistration',
        secret: webhookSecret,
        idem: `sync.webinarRegistration:${reg.id}`,
        payload: {
          registration_id: reg.id,
          webinar_id: reg.webinar_id,
          attendee_email: reg.attendee_email,
          attendee_name: reg.attendee_name,
          status: reg.status
        }
      })
    });

    const gasJson = await gasRes.json();

    if (gasJson?.status === 'success') {
      await adminClient
        .from('webinar_registrations')
        .update({ synced_to_sheets_at: new Date().toISOString() })
        .eq('id', reg.id);
    }

    return jsonResponse(gasJson, gasJson?.status === 'success' ? 200 : 502);
  } catch (err) {
    console.error('sync-sheets-outbox error:', err);
    return jsonResponse(
      {
        status: 'error',
        code: 'INTERNAL_ERROR',
        message: 'Gagal meneruskan data ke Google Sheets Bridge.'
      },
      500
    );
  }
});
