// GASLYSKILLS HUB — SUPABASE EDGE FUNCTION: sync-sheets-outbox
// Meneruskan event pendaftaran webinar & snapshot member secara asinkron
// ke Google Apps Script Bridge (/exec) dengan secret server-side + idempotency key.
//
// Deploy: supabase functions deploy sync-sheets-outbox
// Secrets:
//   supabase secrets set GAS_BRIDGE_URL="https://script.google.com/macros/s/.../exec"
//   supabase secrets set WEBHOOK_SHARED_SECRET="<random-secret>"

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

interface SyncRequestBody {
  action: 'sync.webinarRegistration' | 'sync.memberSnapshot';
  record_id?: string;
  payload: Record<string, unknown>;
}

const ALLOWED_ACTIONS = new Set(['sync.webinarRegistration', 'sync.memberSnapshot']);

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ status: 'error', code: 'METHOD_NOT_ALLOWED', message: 'Gunakan POST.' }),
      { status: 405, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const gasBridgeUrl = Deno.env.get('GAS_BRIDGE_URL') || '';
    const webhookSecret = Deno.env.get('WEBHOOK_SHARED_SECRET') || '';
    const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';

    if (!gasBridgeUrl || !webhookSecret) {
      return new Response(
        JSON.stringify({
          status: 'error',
          code: 'CONFIG_MISSING',
          message: 'GAS_BRIDGE_URL atau WEBHOOK_SHARED_SECRET belum dikonfigurasi.'
        }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const body = (await req.json()) as SyncRequestBody;
    if (!body?.action || !ALLOWED_ACTIONS.has(body.action)) {
      return new Response(
        JSON.stringify({ status: 'error', code: 'INVALID_ACTION', message: 'Action tidak valid.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const idem = body.record_id ? `${body.action}:${body.record_id}` : crypto.randomUUID();

    const gasRes = await fetch(gasBridgeUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: body.action,
        secret: webhookSecret,
        idem,
        payload: body.payload || {}
      })
    });

    const gasJson = await gasRes.json();

    if (
      gasJson?.status === 'success' &&
      body.action === 'sync.webinarRegistration' &&
      body.record_id &&
      supabaseUrl &&
      serviceRoleKey
    ) {
      const adminClient = createClient(supabaseUrl, serviceRoleKey);
      await adminClient
        .from('webinar_registrations')
        .update({ synced_to_sheets_at: new Date().toISOString() })
        .eq('id', body.record_id);
    }

    return new Response(JSON.stringify(gasJson), {
      status: gasJson?.status === 'success' ? 200 : 502,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    console.error('sync-sheets-outbox error:', err);
    return new Response(
      JSON.stringify({
        status: 'error',
        code: 'INTERNAL_ERROR',
        message: 'Gagal meneruskan data ke Google Sheets Bridge.'
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
});
