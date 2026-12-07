/**
 * Contactformulier — Vercel Function (POST /api/contact)
 *
 * Verstuurt een aanvraag van de website als e-mail via Resend (https://resend.com).
 * De sleutel staat ALLEEN op de server (Vercel → Project → Settings → Environment Variables):
 *
 *   RESEND_API_KEY      API-sleutel van Resend (verplicht)
 *   CONTACT_TO_EMAIL    Ontvanger(s) van aanvragen, komma-gescheiden (verplicht)
 *   CONTACT_FROM_EMAIL  Afzender op een bij Resend geverifieerd domein (verplicht),
 *                       bv. "KRZ Elektrotechniek <hallo@krzelektrotechniek.nl>"
 *
 * Ontbreekt er iets, dan antwoordt deze functie 503 `not_configured` en toont de website
 * eerlijk dat het formulier nog niet gekoppeld is (met belknop). Er wordt nooit
 * "verzonden" gemeld als de e-mail niet echt is afgeleverd bij Resend.
 */

const MAX_BODY = 20_000; // bytes
const MIN_FILL_MS = 2500; // sneller ingevuld = vrijwel zeker een bot
const RATE = { windowMs: 10 * 60_000, max: 5 }; // per IP, per serverinstantie (best effort)
const hits = new Map();

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const oneLine = (s) => s.replace(/[\r\n]+/g, ' ');

export function validate(input) {
  const d = {
    onderwerp: str(input.onderwerp, 20),
    naam: oneLine(str(input.naam, 100)),
    telefoon: oneLine(str(input.telefoon, 30)),
    email: oneLine(str(input.email, 150)),
    type: oneLine(str(input.type, 80)),
    bericht: str(input.bericht, 4000),
    taal: input.taal === 'en' ? 'en' : 'nl',
  };
  const en = d.taal === 'en';
  const errors = {};
  if (d.naam.length < 2) errors.naam = en ? 'Please enter your name.' : 'Vul uw naam in.';
  const digits = d.telefoon.replace(/\D/g, '');
  if (!/^[+()\d\s.-]+$/.test(d.telefoon) || digits.length < 10 || digits.length > 15)
    errors.telefoon = en ? 'Please enter a valid phone number.' : 'Vul een geldig telefoonnummer in.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) errors.email = en ? 'Please enter a valid email address.' : 'Vul een geldig e-mailadres in.';
  if (d.bericht.length < 10) errors.bericht = en ? 'Please give a little more detail (at least 10 characters).' : 'Geef iets meer informatie (minimaal 10 tekens).';
  if (d.onderwerp && !['Vraag', 'Afspraak', 'Offerte'].includes(d.onderwerp)) d.onderwerp = '';
  return { data: d, errors };
}

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < RATE.windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > RATE.max;
}

export async function POST(request) {
  const env = process.env;

  // Alleen aanvragen vanaf de eigen site (browsers sturen altijd Origin bij een POST met fetch)
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  if (origin && host) {
    let originHost = '';
    try {
      originHost = new URL(origin).host;
    } catch {}
    if (originHost !== host) return json(403, { ok: false, error: 'forbidden' });
  }

  if (!(request.headers.get('content-type') || '').includes('application/json'))
    return json(415, { ok: false, error: 'unsupported' });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return json(413, { ok: false, error: 'too_large' });
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: 'invalid_json' });
  }
  if (!input || typeof input !== 'object') return json(400, { ok: false, error: 'invalid_json' });

  // Honeypot: alleen bots vullen dit verborgen veld. Stil accepteren, niets versturen.
  if (str(input.website, 200)) return json(200, { ok: true });

  // Tijdval: binnen enkele seconden ingevuld en verstuurd is geen mens
  const elapsed = Number(input._elapsed);
  if (Number.isFinite(elapsed) && elapsed < MIN_FILL_MS) return json(429, { ok: false, error: 'too_fast' });

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'onbekend';
  if (rateLimited(ip)) return json(429, { ok: false, error: 'rate_limited' });

  const { data, errors } = validate(input);
  if (Object.keys(errors).length) return json(422, { ok: false, error: 'invalid', fields: errors });

  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL || !env.CONTACT_FROM_EMAIL)
    return json(503, { ok: false, error: 'not_configured' });

  const rows = [
    ['Onderwerp', data.onderwerp || '-'],
    ['Naam', data.naam],
    ['Telefoon', data.telefoon],
    ['E-mail', data.email],
    ['Type werkzaamheden', data.type || '-'],
    ['Taal bezoeker', data.taal === 'en' ? 'Engels (Engelstalige website)' : 'Nederlands'],
  ];
  const page = oneLine(str(input.bron, 300));
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nBericht:\n${data.bericht}\n\n— Verzonden via ${page || 'de website'}`;
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#666">${esc(k)}</td><td><strong>${esc(v)}</strong></td></tr>`)
    .join('')}</table><p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${esc(data.bericht)}</p><p style="font-family:Arial,sans-serif;font-size:12px;color:#888">Verzonden via ${esc(page || 'de website')}</p>`;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL,
        to: env.CONTACT_TO_EMAIL.split(',').map((s) => s.trim()).filter(Boolean),
        reply_to: data.email,
        subject: `Nieuwe aanvraag via website${data.onderwerp ? ` (${data.onderwerp})` : ''}${data.taal === 'en' ? ' [EN]' : ''} — ${data.naam}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error('Resend error', res.status, (await res.text()).slice(0, 300));
      return json(502, { ok: false, error: 'send_failed' });
    }
  } catch (err) {
    console.error('Resend request failed', err && err.message);
    return json(502, { ok: false, error: 'send_failed' });
  }
  return json(200, { ok: true });
}

export function GET() {
  return json(405, { ok: false, error: 'method_not_allowed' });
}
