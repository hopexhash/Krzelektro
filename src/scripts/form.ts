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

const LANG: 'nl' | 'en' = document.documentElement.lang === 'en' ? 'en' : 'nl';

const allMessages = {
  nl: {
    naam: { valueMissing: 'Vul uw naam in.', tooShort: 'Vul uw volledige naam in.' },
    telefoon: { valueMissing: 'Vul uw telefoonnummer in.', pattern: 'Vul een geldig telefoonnummer in, bijvoorbeeld 06 12345678.' },
    email: { valueMissing: 'Vul uw e-mailadres in.', typeMismatch: 'Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl.' },
    bericht: { valueMissing: 'Beschrijf kort uw klus of vraag.', tooShort: 'Geef iets meer informatie (minimaal 10 tekens).' },
  },
  en: {
    naam: { valueMissing: 'Please enter your name.', tooShort: 'Please enter your full name.' },
    telefoon: { valueMissing: 'Please enter your phone number.', pattern: 'Please enter a valid phone number, for example 06 12345678 or +31 6 12345678.' },
    email: { valueMissing: 'Please enter your email address.', typeMismatch: 'Please enter a valid email address, for example name@example.com.' },
    bericht: { valueMissing: 'Briefly describe your job or question.', tooShort: 'Please give a little more detail (at least 10 characters).' },
  },
} as const;
const messages = allMessages[LANG];

const UI = {
  nl: {
    sending: 'Bezig met verzenden…',
    submit: 'Verstuur aanvraag',
    check: 'Controleer de gemarkeerde velden.',
    wait: 'Even geduld: probeer het over een paar seconden opnieuw, of bel ons direct.',
    failed: 'Er ging iets mis bij het verzenden. Uw aanvraag is niet verstuurd. Probeer het opnieuw of bel ons direct.',
    offline: 'Geen verbinding met de server. Uw aanvraag is niet verstuurd. Probeer het opnieuw of bel ons direct.',
    subject: 'Nieuwe aanvraag via website',
    mailSubject: 'Aanvraag via website',
    mail: ['Onderwerp', 'Naam', 'Telefoon', 'E-mail', 'Type werkzaamheden'],
  },
  en: {
    sending: 'Sending…',
    submit: 'Send request',
    check: 'Please check the highlighted fields.',
    wait: 'Please wait a moment and try again in a few seconds, or call us directly.',
    failed: 'Something went wrong while sending. Your request has not been sent. Please try again or call us directly.',
    offline: 'No connection to the server. Your request has not been sent. Please try again or call us directly.',
    subject: 'Nieuwe aanvraag via website [EN]',
    mailSubject: 'Request via website',
    mail: ['Subject', 'Name', 'Phone', 'Email', 'Type of work'],
  },
}[LANG];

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
    if (submitLabel) submitLabel.textContent = UI.sending;
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data(),
          ...extraFields,
          website: hp?.value || '',
          _elapsed: Date.now() - started,
          _subject: `${UI.subject} — ${data().naam}`,
          bron: location.href,
          taal: LANG,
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
        if (status) status.textContent = UI.check;
        return;
      }
      if (status) {
        status.textContent =
          err.error === 'too_fast' || err.error === 'rate_limited'
            ? UI.wait
            : UI.failed;
      }
    } catch {
      if (status) {
        status.textContent = UI.offline;
      }
    } finally {
      sending = false;
      submit?.removeAttribute('disabled');
      submit?.removeAttribute('aria-busy');
      if (submitLabel) submitLabel.textContent = UI.submit;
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
    const [k1, k2, k3, k4, k5] = UI.mail;
    const body = `${k1}: ${d.onderwerp || '-'}\n${k2}: ${d.naam}\n${k3}: ${d.telefoon}\n${k4}: ${d.email}\n${k5}: ${d.type || '-'}\n\n${d.bericht}`;
    location.href = `mailto:${to}?subject=${encodeURIComponent(UI.mailSubject)}&body=${encodeURIComponent(body)}`;
  });

  // ?dienst=… in de URL → werkzaamheden vooraf invullen
  const pre = new URLSearchParams(location.search).get('dienst');
  const select = form.querySelector<HTMLSelectElement>('#f-type');
  if (pre && select && [...select.options].some((o) => o.value === pre)) select.value = pre;
}
