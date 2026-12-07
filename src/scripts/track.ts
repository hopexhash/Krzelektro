/**
 * Conversiemeting — alleen actief als er een tag is ingesteld (zie config/tracking.ts).
 * Gebeurtenissen (GA4-aanbevolen namen waar mogelijk):
 *   phone_click      klik op een tel:-link      { call_location }
 *   email_click      klik op een mailto:-link
 *   whatsapp_click   klik op een WhatsApp-link
 *   generate_lead    aanvraag ECHT afgeleverd   { form_subject, service }
 *   quote_request    idem, onderwerp 'Offerte'  { service }
 * Met Google Tag Manager gaan ze als dataLayer-events; zonder GTM direct via gtag.
 * Vóór toestemming wordt er niets naar Google verstuurd (Consent Mode v2 + tags laden pas na 'Accepteren').
 */
type Cfg = { gtmId: string; ga4Id: string; adsId: string; adsLeadLabel: string; adsCallLabel: string };
type W = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; __krzTracking?: Cfg };

const w = window as W;
const cfg = () => w.__krzTracking;

function ads(label: string) {
  const c = cfg();
  if (c?.adsId && label && !c.gtmId) w.gtag?.('event', 'conversion', { send_to: `${c.adsId}/${label}` });
}

export function track(event: string, params: Record<string, string> = {}) {
  const c = cfg();
  if (!c || !w.dataLayer) return;
  if (c.gtmId) w.dataLayer.push({ event, ...params });
  else w.gtag?.('event', event, params);
  if (event === 'generate_lead') ads(c.adsLeadLabel);
  if (event === 'phone_click') ads(c.adsCallLabel);
}

export function initTracking() {
  if (!cfg()) return;
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (href.startsWith('tel:')) track('phone_click', { call_location: a.dataset.call || 'onbekend' });
    else if (href.startsWith('mailto:')) track('email_click', { link_location: a.dataset.call || 'onbekend' });
    else if (/wa\.me|whatsapp/.test(href)) track('whatsapp_click', { link_location: a.dataset.call || 'onbekend' });
  });
}
