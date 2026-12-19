// GASLYSKILLS HUB: SUPABASE EDGE FUNCTION gdrive-media-proxy
// Proxy aman ber-autentikasi JWT Admin untuk mengelola gambar Google Drive
// (upload, replace, delete, sync folder) dan memicu push CMS Sheets -> Supabase
// tanpa pernah mengekspos GAS_BRIDGE_URL atau WEBHOOK_SHARED_SECRET ke browser.
//
// Deploy:
//   supabase functions deploy gdrive-media-proxy
// Secrets wajib:
//   supabase secrets set GAS_BRIDGE_URL="https://script.google.com/macros/s/.../exec"
//   supabase secrets set WEBHOOK_SHARED_SECRET="<random-secret>"
//   supabase secrets set ALLOWED_ORIGIN="https://gaslyskills-hub.pages.dev"

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const ALLOWED_ORIGIN = Deno.env.get('ALLOWED_ORIGIN') || '*';
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

const ALLOWED_ACTIONS = new Set([
  'media.list',
  'media.upload',
  'media.replace',
  'media.delete',
  'media.syncFolder',
  'cms.pushAll',
  'cms.pullAll'
]);

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif'
]);

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

function estimateBase64Bytes(raw: string): number {
  const cleaned = raw.replace(/^data:[^;]+;base64,/, '').replace(/\s+/g, '');
  const padding = cleaned.endsWith('==') ? 2 : cleaned.endsWith('=') ? 1 : 0;
  return Math.floor((cleaned.length * 3) / 4) - padding;
}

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
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY') || '';

    if (!gasBridgeUrl || !webhookSecret || !supabaseUrl || !serviceRoleKey) {
      return jsonResponse(
        {
          status: 'error',
          code: 'CONFIG_MISSING',
          message: 'Konfigurasi server (GAS_BRIDGE_URL / WEBHOOK_SHARED_SECRET / SUPABASE) belum lengkap.'
        },
        500
      );
    }

    // 1. Verifikasi JWT & pastikan pemanggil adalah ADMIN di public.member_profiles
    const authHeader = req.headers.get('Authorization') || '';
    if (!authHeader.startsWith('Bearer ')) {
      return jsonResponse({ status: 'error', code: 'UNAUTHORIZED', message: 'Token login Admin diperlukan.' }, 401);
    }

    const userClient = createClient(supabaseUrl, anonKey || serviceRoleKey, {
      global: { headers: { Authorization: authHeader } }
    });
    const { data: userData, error: userErr } = await userClient.auth.getUser();
    if (userErr || !userData?.user) {
      return jsonResponse({ status: 'error', code: 'UNAUTHORIZED', message: 'Sesi login tidak valid.' }, 401);
    }

    const adminClient = createClient(supabaseUrl, serviceRoleKey);
    const { data: profile } = await adminClient
      .from('member_profiles')
      .select('role')
      .eq('id', userData.user.id)
      .maybeSingle();

    if (!profile || profile.role !== 'ADMIN') {
      return jsonResponse(
        { status: 'error', code: 'FORBIDDEN', message: 'Hanya Admin yang diizinkan mengelola media GDrive & CMS.' },
        403
      );
    }

    // 2. Validasi action & pembatasan upload media (S-07)
    const body = (await req.json()) as { action?: string; payload?: Record<string, unknown> };
    const action = String(body?.action || '');
    if (!ALLOWED_ACTIONS.has(action)) {
      return jsonResponse({ status: 'error', code: 'INVALID_ACTION', message: 'Action tidak diizinkan.' }, 400);
    }

    if (action === 'media.upload' || action === 'media.replace') {
      const mimeType = String(body.payload?.mimeType || '').trim().toLowerCase();
      const base64Data = String(body.payload?.base64Data || '');
      if (!ALLOWED_MIME_TYPES.has(mimeType)) {
        return jsonResponse(
          { status: 'error', code: 'INVALID_MIME', message: 'Hanya gambar JPEG, PNG, WebP, atau GIF yang diizinkan.' },
          400
        );
      }
      if (!base64Data || estimateBase64Bytes(base64Data) > MAX_UPLOAD_BYTES) {
        return jsonResponse(
          { status: 'error', code: 'PAYLOAD_TOO_LARGE', message: 'Ukuran gambar maksimal 5 MB.' },
          413
        );
      }
    }

    // 3. Teruskan ke GAS Bridge (/exec) dengan secret server-side
    const gasRes = await fetch(gasBridgeUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action,
        secret: webhookSecret,
        payload: body.payload || {}
      })
    });

    const gasJson = await gasRes.json();
    if (gasJson?.status !== 'success') {
      return jsonResponse(gasJson, 502);
    }

    // 4. Sinkronkan hasil langsung ke tabel public.media_assets di Supabase
    if ((action === 'media.upload' || action === 'media.replace') && gasJson.data?.slot_key) {
      const asset = gasJson.data;
      await adminClient.from('media_assets').upsert(
        {
          slot_key: asset.slot_key,
          label: asset.label,
          drive_file_id: asset.drive_file_id,
          public_url: asset.public_url,
          folder_name: asset.folder_name || 'Gaslyskills-Media',
          mime_type: asset.mime_type || 'image/jpeg'
        },
        { onConflict: 'slot_key' }
      );
    } else if (action === 'media.delete' && body.payload?.slotKey) {
      await adminClient.from('media_assets').delete().eq('slot_key', String(body.payload.slotKey));
    }

    return jsonResponse(gasJson, 200);
  } catch (err) {
    console.error('gdrive-media-proxy error:', err);
    return jsonResponse(
      { status: 'error', code: 'INTERNAL_ERROR', message: 'Gagal memproses permintaan media GDrive.' },
      500
    );
  }
});
