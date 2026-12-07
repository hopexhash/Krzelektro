/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  KRZ ELEKTROTECHNIEK — CENTRALE CONFIGURATIE
 * ─────────────────────────────────────────────────────────────────────────────
 *  Alle bedrijfsgegevens staan op één plek. Pas hier aan, de hele website
 *  (knoppen, structured data, footer, contact) volgt automatisch.
 *
 *  ⚠️  Vul ALLEEN echte, controleerbare gegevens in. Velden die leeg blijven
 *      (`''`) worden automatisch verborgen of tonen een duidelijke placeholder.
 *      Tijdens `npm run build` verschijnt een waarschuwing voor ontbrekende data.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'KRZ Elektrotechniek',
  shortName: 'KRZ',
  tagline: 'Uw specialist in Elektrotechniek',

  /**
   * Live domein, zonder slash aan het eind. Nodig voor canonical-URL's,
   * sitemap, Open Graph en structured data. Kan ook via env `SITE_URL`.
   * TODO: vervang door het echte domein.
   */
  url: import.meta.env.SITE_URL || 'https://krzelektrotechniek.nl',

  /**
   * TELEFOONNUMMER — belangrijkste conversiepunt van de website.
   * `phone` in internationaal formaat (alleen cijfers en +), bv. '+31612345678'.
   * `phoneDisplay` zoals het getoond wordt, bv. '06 12 34 56 78'.
   * TODO: vul het echte nummer in. Zolang dit leeg is, toont de site een placeholder.
   */
  phone: '+31641103941',
  phoneDisplay: '06 41 10 39 41',

  /** E-mailadres op de site. Post voor dit adres wordt doorgestuurd (doorsturen instellen bij GoDaddy, zie README). */
  email: 'hallo@krzelektrotechniek.nl',

  /**
   * Formulierkoppeling. Endpoint dat een POST met JSON accepteert
   * (bv. Formspree, Web3Forms, Basin, of een eigen serverless functie).
   * Leeg = formulier valideert, maar verstuurt niets en verwijst de bezoeker
   * eerlijk naar telefoon/e-mail. Zie README → "Contactformulier koppelen".
   * Kan ook via env `PUBLIC_FORM_ENDPOINT`.
   */
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || '',

  /** Bedrijfsgegevens — alleen invullen indien bekend. Leeg = verborgen. */
  kvk: '',
  btw: '',
  /**
   * Vestigingsplaats Amsterdam: bevestigd door de eigenaar (Trustoo-profiel is van KRZ).
   * Straat + postcode pas invullen als ze bevestigd zijn én openbaar getoond mogen worden;
   * dan verschijnt het volledige adres in footer en structured data.
   */
  address: {
    street: '',
    postalCode: '',
    city: 'Amsterdam',
    country: 'NL',
  },
  /** Werkgebied (bevestigd door de eigenaar): provincie(s) waar KRZ standaard werkt. */
  areaServed: ['Noord-Holland'] as string[],
  /** Buiten het vaste werkgebied: op aanvraag in heel Nederland (bevestigd door de eigenaar). */
  areaOnRequest: true,

  /** Openingstijden als tekst, bv. 'Ma – vr 07:30 – 17:00'. Leeg = verborgen. */
  hours: '',
  /**
   * Openingstijden voor Google (structured data). Alleen invullen als ze kloppen, bv.:
   * [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '07:30', closes: '17:00' }]
   */
  hoursSpec: [] as Record<string, unknown>[],
  /** Coördinaten van het bedrijfsadres (alleen bij een echt, openbaar adres). */
  geo: null as null | { lat: number; lng: number },
  /** Link naar het Google Bedrijfsprofiel / Google Maps. Leeg = verborgen. */
  mapsUrl: '',
  /** WhatsApp-nummer in internationaal formaat zonder +, bv. '31612345678'. Leeg = geen WhatsApp-knop. */
  whatsapp: '',

  /** Social profielen (volledige URL's). Leeg = verborgen. */
  socials: {
    /** Reviewprofiel (bevestigd door de eigenaar) */
    trustoo: 'https://www.trustoo.nl/noord-holland/amsterdam/elektricien/krz-elektrotechniek/',
    instagram: '',
    facebook: '',
    linkedin: '',
  },

  /**
   * Reviewscores zoals ze op de platforms staan (handmatig overgenomen, niet automatisch bijgewerkt).
   * Bij een nieuwe review: score, aantal en `checked` bijwerken. Leeg aantal (0) = platform verborgen.
   */
  reviews: {
    checked: '2026-12-07',
    google: {
      rating: 5.0,
      scale: 5,
      count: 9,
      url: 'https://www.google.com/maps/search/?api=1&query=KRZ%20Elektrotechniek%20Amsterdam',
    },
    trustoo: {
      rating: 9.5,
      scale: 10,
      count: 19,
      url: 'https://www.trustoo.nl/noord-holland/amsterdam/elektricien/krz-elektrotechniek/',
    },
  },

  /** Algemene voorwaarden: URL naar pagina of PDF. Leeg = link verborgen. */
  termsUrl: '',
} as const;

/* ── Afgeleide helpers ─────────────────────────────────────────────────────── */

export const PHONE_PLACEHOLDER = '06 – nummer volgt';

export const hasPhone = site.phone.trim().length > 0;
export const hasEmail = site.email.trim().length > 0;
export const hasAddress = Boolean(site.address.street && site.address.city);

/** tel:-link. Zonder nummer verwijst de knop naar het contactblok. */
export const telHref = hasPhone ? `tel:${site.phone.replace(/[^\d+]/g, '')}` : '/#contact';
export const phoneLabel = hasPhone ? site.phoneDisplay || site.phone : PHONE_PLACEHOLDER;
export const mailHref = hasEmail ? `mailto:${site.email}` : '';

/**
 * Hoofdmenu: echte, indexeerbare pagina's. `id` = sectie op de homepage die bij dit
 * menu-item hoort (voor de actieve markering tijdens het scrollen).
 */
export const navItemsNl = [
  { label: 'Home', href: '/', id: 'top' },
  { label: 'Diensten', href: '/diensten', id: 'diensten' },
  { label: 'Over ons', href: '/over-ons', id: 'over-ons' },
  { label: 'Werkwijze', href: '/werkwijze', id: 'werkwijze' },
  { label: 'Kennisbank', href: '/kennisbank', id: 'kennisbank' },
  { label: 'Contact', href: '/contact', id: 'contact' },
] as const;

export const navItemsEn = [
  { label: 'Home', href: '/en', id: 'top' },
  { label: 'Services', href: '/en/services', id: 'diensten' },
  { label: 'About us', href: '/en/about-us', id: 'over-ons' },
  { label: 'How we work', href: '/en/how-we-work', id: 'werkwijze' },
  { label: 'Guides', href: '/en/guides', id: 'kennisbank' },
  { label: 'Contact', href: '/en/contact', id: 'contact' },
] as const;

export const getNav = (lang: 'nl' | 'en') => (lang === 'en' ? navItemsEn : navItemsNl);
/** @deprecated gebruik getNav(lang) */
export const navItems = navItemsNl;

/**
 * Gecombineerde reviewscore op een schaal van 5: gewogen gemiddelde over alle reviews
 * (Trustoo 9,5/10 telt als 4,75/5). Alleen platforms met reviews tellen mee.
 */
export const reviewSummary = (() => {
  const list = [site.reviews.google, site.reviews.trustoo].filter((r) => r.count > 0);
  const count = list.reduce((n, r) => n + r.count, 0);
  const avg = count ? list.reduce((n, r) => n + (r.rating / r.scale) * 5 * r.count, 0) / count : 0;
  return { count, rating: Math.round(avg * 10) / 10, exact: avg };
})();
