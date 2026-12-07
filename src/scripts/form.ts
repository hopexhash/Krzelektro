/**
 * Contactformulier: validatie, verzending en statusweergave.
 *
 * Integratiepunt: `site.formEndpoint` (of env PUBLIC_FORM_ENDPOINT).
 * Het formulier POST JSON naar dat endpoint met header `Accept: application/json`.
 * Werkt direct met o.a. Formspree (https://formspree.io/f/xxxx), Basin,
 * Web3Forms (voeg dan `access_key` toe in `extraFields`) of een eigen API.
 *
 * Standaard: eigen Vercel-functie /api/contact (zie api/contact.js). Is die niet
 * geconfigureerd (503) of niet bereikbaar (404), dan wordt er NIETS verzonden: de bezoeker
 * ziet eerlijk dat het formulier nog niet gekoppeld is en wordt naar telefoon/e-mail verwezen.
 */
import { site } from '../config/site';
import { track } from './track';

/** Eigen serverfunctie (api/contact.js) tenzij er een extern endpoint is ingesteld. */
const ENDPOINT = site.formEndpoint || '/api/contact';
/** Extra velden die met elke aanvraag mee moeten (bv. { access_key: '...' } voor Web3Forms). */
const extraFields: Record<string, string> = {};

const messages = {
  naam: { valueMissing: 'Vul uw naam in.', tooShort: 'Vul uw volledige naam in.' },
  telefoon: { valueMissing: 'Vul uw telefoonnummer in.', pattern: 'Vul een geldig telefoonnummer in, bijvoorbeeld 06 12345678.' },
  email: { valueMissing: 'Vul uw e-mailadres in.', typeMismatch: 'Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl.' },
  bericht: { valueMissing: 'Beschrijf kort uw klus of vraag.', tooShort: 'Geef iets meer informatie (minimaal 10 tekens).' },
} as const;

type FieldName = keyof typeof messages;

function validPhone(v: string) {
  const digits = v.replace(/\D/g, '');
  return /^[+()\d\s.-]+$/.test(v.trim()) && digits.length >= 10 && digits.length <= 15;
}
function validEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
}

function errorFor(el: HTMLInputElement | HTMLTextAreaElement): string {
  const name = el.name as FieldName;
  const m = messages[name] as Record<string, string> | undefined;
  if (!m) return '';
  const v = el.value.trim();
  if (!v) return m.valueMissing;
  if (name === 'naam' && v.length < 2) return m.tooShort;
  if (name === 'telefoon' && !validPhone(v)) return m.pattern;
  if (name === 'email' && !validEmail(v)) return m.typeMismatch;
  if (name === 'bericht' && v.length < 10) return m.tooShort;
  return '';
}

export function initForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;
  const done = document.querySelector<HTMLElement>('[data-form-done]');
  const offline = document.querySelector<HTMLElement>('[data-form-offline]');
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]');
  const submitLabel = form.querySelector<HTMLElement>('[data-submit-label]');
  const started = Date.now();
  let sending = false;
  const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[required], textarea[required]')];

  const show = (el: HTMLInputElement | HTMLTextAreaElement, msg: string) => {
    const err = document.getElementById(el.getAttribute('aria-describedby') || '');
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg;
  };

  fields.forEach((el) => {
    el.addEventListener('blur', () => el.value && show(el, errorFor(el)));
    el.addEventListener('input', () => el.getAttribute('aria-invalid') === 'true' && show(el, errorFor(el)));
  });

  const data = () => {
    const fd = new FormData(form);
    return {
      onderwerp: String(fd.get('onderwerp') || '').trim(),
      naam: String(fd.get('naam') || '').trim(),
      telefoon: String(fd.get('telefoon') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      type: String(fd.get('type') || '').trim(),
      bericht: String(fd.get('bericht') || '').trim(),
    };
  };

  const swap = (panel: HTMLElement | null) => {
    if (!panel) return;
    form.hidden = true;
    panel.hidden = false;
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return; // dubbel versturen voorkomen
    if (status) status.textContent = '';

    let firstInvalid: HTMLElement | null = null;
    fields.forEach((el) => {
      const msg = errorFor(el);
      show(el, msg);
      if (msg && !firstInvalid) firstInvalid = el;
    });
    if (firstInvalid) {
      (firstInvalid as HTMLElement).focus();
      return;
    }

    const hp = form.querySelector<HTMLInputElement>('[name="website"]');

    sending = true;
    submit?.setAttribute('disabled', '');
    submit?.setAttribute('aria-busy', 'true');
    if (submitLabel) submitLabel.textContent = 'Bezig met verzenden…';
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data(),
          ...extraFields,
          website: hp?.value || '',
          _elapsed: Date.now() - started,
          _subject: `Nieuwe aanvraag via website — ${data().naam}`,
          bron: location.href,
        }),
      });
      const body = await res.json().catch(() => ({}) as Record<string, unknown>);
      // Alleen een bevestiging tonen als de server de aanvraag echt heeft afgeleverd
      if (res.ok && (body as { ok?: boolean }).ok !== false) {
        const d = data();
        track('generate_lead', { form_subject: d.onderwerp || 'onbekend', service: d.type || 'onbekend' });
        if (d.onderwerp === 'Offerte') track('quote_request', { service: d.type || 'onbekend' });
        form.reset();
        swap(done);
        return;
      }
      // Formulier (nog) niet gekoppeld → eerlijk zeggen en naar telefoon/e-mail verwijzen
      if (res.status === 503 || res.status === 404) {
        swap(offline);
        return;
      }
      const err = (body as { error?: string; fields?: Record<string, string> }) || {};
      if (res.status === 422 && err.fields) {
        let first: HTMLElement | null = null;
        fields.forEach((el) => {
          const msg = err.fields![el.name] || '';
          show(el, msg);
          if (msg && !first) first = el;
        });
        (first as HTMLElement | null)?.focus();
        if (status) status.textContent = 'Controleer de gemarkeerde velden.';
        return;
      }
      if (status) {
        status.textContent =
          err.error === 'too_fast' || err.error === 'rate_limited'
            ? 'Even geduld: probeer het over een paar seconden opnieuw, of bel ons direct.'
            : 'Er ging iets mis bij het verzenden. Uw aanvraag is niet verstuurd. Probeer het opnieuw of bel ons direct.';
      }
    } catch {
      if (status) {
        status.textContent = 'Geen verbinding met de server. Uw aanvraag is niet verstuurd. Probeer het opnieuw of bel ons direct.';
      }
    } finally {
      sending = false;
      submit?.removeAttribute('disabled');
      submit?.removeAttribute('aria-busy');
      if (submitLabel) submitLabel.textContent = 'Verstuur aanvraag';
    }
  });

  // Fallback-scherm: terug naar formulier / mailto met ingevulde gegevens
  document.querySelector('[data-form-back]')?.addEventListener('click', () => {
    if (offline) offline.hidden = true;
    form.hidden = false;
    form.querySelector<HTMLElement>('input')?.focus();
  });
  document.querySelector<HTMLAnchorElement>('[data-mail-fallback]')?.addEventListener('click', (e) => {
    e.preventDefault();
    const d = data();
    const to = (e.currentTarget as HTMLElement).dataset.mailFallback!;
    const body = `Onderwerp: ${d.onderwerp || '-'}\nNaam: ${d.naam}\nTelefoon: ${d.telefoon}\nE-mail: ${d.email}\nType werkzaamheden: ${d.type || '-'}\n\n${d.bericht}`;
    location.href = `mailto:${to}?subject=${encodeURIComponent('Aanvraag via website')}&body=${encodeURIComponent(body)}`;
  });

  // ?dienst=… in de URL → werkzaamheden vooraf invullen
  const pre = new URLSearchParams(location.search).get('dienst');
  const select = form.querySelector<HTMLSelectElement>('#f-type');
  if (pre && select && [...select.options].some((o) => o.value === pre)) select.value = pre;
}
