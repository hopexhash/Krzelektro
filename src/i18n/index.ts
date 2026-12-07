/**
 * MEERTALIGHEID — Nederlands (primair, zonder prefix) en Engels (/en).
 *
 * Elke Nederlandse URL heeft precies één Engelse tegenhanger (en andersom). Die koppeling
 * staat hieronder op één plek; hreflang, de taalwisselaar en de sitemap lezen haar uit.
 * Nieuwe pagina of artikel? Voeg het paar toe aan PAGES / SERVICES / ARTICLES.
 */
export type Lang = 'nl' | 'en';
export const LANGS: Lang[] = ['nl', 'en'];
export const DEFAULT_LANG: Lang = 'nl';

/** hreflang-codes: Nederlands en Engels, beide gericht op Nederland */
export const HREFLANG: Record<Lang, string> = { nl: 'nl-NL', en: 'en-NL' };
export const OG_LOCALE: Record<Lang, string> = { nl: 'nl_NL', en: 'en_GB' };
export const LANG_NAME: Record<Lang, string> = { nl: 'Nederlands', en: 'English' };

/** Dienst-slugs: NL → EN */
export const SERVICE_SLUGS: Record<string, string> = {
  'elektrische-installaties': 'electrical-installations',
  'groepenkast-vervangen': 'electrical-panel-replacement',
  'verlichting-installeren': 'lighting-installation',
  'elektra-storing': 'electrical-repairs',
  'elektra-renovatie': 'electrical-renovation',
  'elektrotechnische-werkzaamheden': 'custom-electrical-work',
};

/** Kennisbank-slugs: NL → EN */
export const ARTICLE_SLUGS: Record<string, string> = {
  'groepenkast-vervangen-wanneer': 'when-to-replace-electrical-panel',
  'kosten-groepenkast-vervangen': 'electrical-panel-replacement-cost',
  'elektrische-installatie-vervangen': 'when-to-replace-electrical-installation',
  'kortsluiting-wat-te-doen': 'short-circuit-what-to-do',
  'overbelaste-groep-herkennen': 'overloaded-circuit-signs',
  'verschil-1-fase-3-fase': 'single-phase-vs-three-phase',
  'elektra-bij-renovatie': 'electrics-during-renovation',
  'onderhoud-elektrische-installatie': 'electrical-maintenance',
  'elektrische-installatie-bedrijfspand': 'commercial-electrical-installation',
};

/** Losse pagina's: NL → EN */
export const PAGES: Record<string, string> = {
  '/': '/en',
  '/diensten': '/en/services',
  '/elektricien': '/en/electrician',
  '/elektricien-voor-particulieren': '/en/residential-electrician',
  '/elektricien-voor-bedrijven': '/en/commercial-electrician',
  '/over-ons': '/en/about-us',
  '/werkwijze': '/en/how-we-work',
  '/contact': '/en/contact',
  '/veelgestelde-vragen': '/en/faq',
  '/kennisbank': '/en/guides',
  '/privacyverklaring': '/en/privacy-policy',
};

const NL_TO_EN = new Map<string, string>(Object.entries(PAGES));
for (const [nl, en] of Object.entries(SERVICE_SLUGS)) NL_TO_EN.set(`/diensten/${nl}`, `/en/services/${en}`);
for (const [nl, en] of Object.entries(ARTICLE_SLUGS)) NL_TO_EN.set(`/kennisbank/${nl}`, `/en/guides/${en}`);
const EN_TO_NL = new Map<string, string>([...NL_TO_EN].map(([nl, en]) => [en, nl]));

/** Alle vertaalde paren [nl, en] (voor sitemap en tests) */
export const ROUTE_PAIRS: [string, string][] = [...NL_TO_EN];

const clean = (p: string) => (p.length > 1 ? p.replace(/\/$/, '').replace(/\.html$/, '') : p) || '/';

export function getLang(url: URL | string): Lang {
  const p = clean(typeof url === 'string' ? url : url.pathname);
  return p === '/en' || p.startsWith('/en/') ? 'en' : 'nl';
}

/** Tegenhangers van een pad in beide talen, of null als er geen vertaling is */
export function alternatesOf(path: string): Record<Lang, string> | null {
  const p = clean(path);
  if (NL_TO_EN.has(p)) return { nl: p, en: NL_TO_EN.get(p)! };
  if (EN_TO_NL.has(p)) return { nl: EN_TO_NL.get(p)!, en: p };
  return null;
}

/**
 * Een Nederlands pad (eventueel met #anker) omzetten naar de gegeven taal.
 * Gebruik in componenten: l('/contact') → '/contact' of '/en/contact'.
 */
export function localize(nlPath: string, lang: Lang): string {
  if (lang === 'nl') return nlPath;
  const [p, hash] = nlPath.split('#');
  const target = p === '' ? '' : NL_TO_EN.get(clean(p));
  if (target === undefined) throw new Error(`Geen Engelse route voor ${nlPath}`);
  if (p === '' || p === '/') return (hash !== undefined ? (p === '' ? '' : '/en') : '/en') + (hash !== undefined ? `#${hash}` : '');
  return target + (hash !== undefined ? `#${hash}` : '');
}

export const serviceHref = (slug: string, lang: Lang) => (lang === 'en' ? `/en/services/${slug}` : `/diensten/${slug}`);
export const articleHref = (slug: string, lang: Lang) => (lang === 'en' ? `/en/guides/${slug}` : `/kennisbank/${slug}`);
export const homeHref = (lang: Lang) => (lang === 'en' ? '/en' : '/');
