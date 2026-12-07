/**
 * Meten & Google-koppelingen. ALLES via environment variables (Vercel → Settings → Environment Variables).
 * Niets ingevuld = er wordt niets geladen, er verschijnt geen cookiemelding en er gaan geen gegevens naar Google.
 *
 *   PUBLIC_GSC_VERIFICATION   Inhoud van de Search Console HTML-tag (alleen de code)
 *   PUBLIC_GTM_ID             Google Tag Manager container, bv. GTM-XXXXXXX (heeft voorrang op GA4-direct)
 *   PUBLIC_GA4_ID             Google Analytics 4 meet-ID, bv. G-XXXXXXXXXX
 *   PUBLIC_GADS_ID            Google Ads-account, bv. AW-123456789
 *   PUBLIC_GADS_LEAD_LABEL    Conversielabel voor een verstuurde aanvraag
 *   PUBLIC_GADS_CALL_LABEL    Conversielabel voor een klik op het telefoonnummer
 */
const env = import.meta.env;
const clean = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

export const tracking = {
  gscVerification: clean(env.PUBLIC_GSC_VERIFICATION),
  gtmId: clean(env.PUBLIC_GTM_ID),
  ga4Id: clean(env.PUBLIC_GA4_ID),
  adsId: clean(env.PUBLIC_GADS_ID),
  adsLeadLabel: clean(env.PUBLIC_GADS_LEAD_LABEL),
  adsCallLabel: clean(env.PUBLIC_GADS_CALL_LABEL),
};

/** Is er een meet- of advertentietag ingesteld? Alleen dan cookiemelding + Consent Mode. */
export const hasTracking = Boolean(tracking.gtmId || tracking.ga4Id || tracking.adsId);
