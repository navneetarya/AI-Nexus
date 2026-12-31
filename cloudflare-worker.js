/**
 * Cloudflare Worker — AI Nexus Leads -> Notion
 *
 * Notion DB columns (from your actual database):
 *   Lead          — title        (page title, set to email)
 *   Email         — email
 *   Name          — rich_text
 *   Status        — status       (native Notion Status type)
 *   Source/Notes  — rich_text    (optional, left blank)
 *   Date added    — date         (optional)
 *
 * ENVIRONMENT VARIABLES (Cloudflare -> Worker -> Settings -> Variables):
 *   NOTION_TOKEN        — your Integration Token (secret_xxxx...)
 *   NOTION_DATABASE_ID  — 32-char database ID from Notion URL
 *   TURNSTILE_SECRET    — Cloudflare Turnstile secret key (secret)
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_ORIGINS = ['https://ainexustools.online', 'https://www.ainexustools.online'];
const MAX_BODY_BYTES = 4096;

export default {
  async fetch(request, env) {
    const response = await handleRequest(request, env);
    const origin = request.headers.get('Origin');
    response.headers.set('Access-Control-Allow-Origin', ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0]);
    response.headers.set('Vary', 'Origin');
    return response;
  }
};

async function handleRequest(request, env) {
    const origin = request.headers.get('Origin');
    if (origin && !ALLOWED_ORIGINS.includes(origin)) {
      return respond({ error: 'Origin not allowed' }, 403);
    }

    // CORS pre-flight
    if (request.method === 'OPTIONS') {
      return respond(null, 204);
    }

    if (request.method !== 'POST') {
      return respond({ error: 'Method not allowed' }, 405);
    }

    const declaredLength = Number(request.headers.get('Content-Length') || 0);
    if (declaredLength > MAX_BODY_BYTES) {
      return respond({ error: 'Request too large' }, 413);
    }

    // Env var guard
    if (!env.NOTION_TOKEN) {
      return respond({ error: 'Missing env var: NOTION_TOKEN' }, 500);
    }
    if (!env.NOTION_DATABASE_ID) {
      return respond({ error: 'Missing env var: NOTION_DATABASE_ID' }, 500);
    }
    if (!env.TURNSTILE_SECRET) {
      return respond({ error: 'Missing env var: TURNSTILE_SECRET' }, 500);
    }

    // Parse body
    let body;
    try { body = await request.json(); }
    catch { return respond({ error: 'Invalid JSON body' }, 400); }

    const email = (body.email || '').trim().toLowerCase();
    const name  = (body.name  || '').trim().slice(0, 100);

    if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      return respond({ error: 'Valid email required.' }, 400);
    }

    const turnstileToken = typeof body.turnstileToken === 'string' ? body.turnstileToken : '';
    if (!turnstileToken) {
      return respond({ error: 'Human verification required.' }, 400);
    }

    const verificationBody = new URLSearchParams({
      secret: env.TURNSTILE_SECRET,
      response: turnstileToken
    });
    const clientIp = request.headers.get('CF-Connecting-IP');
    if (clientIp) verificationBody.set('remoteip', clientIp);

    let verificationResponse;
    try {
      verificationResponse = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: verificationBody
      });
    } catch (error) {
      console.error('Turnstile verification request failed:', error);
      return respond({ error: 'Human verification unavailable.' }, 503);
    }

    let verification;
    try {
      verification = await verificationResponse.json();
    } catch (error) {
      console.error('Turnstile verification returned an invalid response:', error);
      return respond({ error: 'Human verification unavailable.' }, 503);
    }

    if (!verificationResponse.ok || verification?.success !== true) {
      return respond({ error: 'Human verification failed. Please try again.' }, 403);
    }

    const headers = {
      'Authorization': `Bearer ${env.NOTION_TOKEN}`,
      'Content-Type': 'application/json',
      'Notion-Version': '2022-06-28'
    };

    // Build payload matching your exact Notion DB column types
    const payload = {
      parent: { database_id: env.NOTION_DATABASE_ID },
      properties: {
        // "Lead" is the title column (page title) — set to email
        Lead: {
          title: [{ text: { content: email } }]
        },
        // "Email" is the email column
        Email: {
          email: email
        },
        // "Name" is a rich_text column
        Name: {
          rich_text: [{ text: { content: name || '' } }]
        },
        // "Status" is native Notion Status type — value: New
        Status: {
          status: { name: 'New' }
        }
      }
    };

    const res = await fetch('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      return respond({ success: true });
    }

    const err = await res.json().catch(() => ({ raw: 'could not parse Notion response' }));
    console.error('Notion error:', JSON.stringify(err));
    return respond({ error: 'Subscription service unavailable' }, 500);
}

function respond(data, status = 200) {
  return new Response(data ? JSON.stringify(data) : null, {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'",
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Content-Type-Options': 'nosniff',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}
