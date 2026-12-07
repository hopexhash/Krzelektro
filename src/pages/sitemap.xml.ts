import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { services } from '../config/content';
import { diensten } from '../config/diensten';
import { artikelen } from '../config/kennisbank';

/**
 * Sitemap met alle indexeerbare, canonieke pagina's. Wordt bij elke build opnieuw gemaakt,
 * dus nieuwe diensten en artikelen komen er automatisch in.
 * `lastmod` alleen waar die echt bekend is (artikelen); Google negeert priority/changefreq.
 */
const SITE_UPDATED = '2026-12-07'; // bijwerken bij inhoudelijke wijzigingen aan de vaste pagina's

const latest = artikelen.reduce((m, a) => (a.updated > m ? a.updated : m), SITE_UPDATED);

const pages: { path: string; lastmod: string }[] = [
  { path: '/', lastmod: SITE_UPDATED },
  { path: '/elektricien', lastmod: SITE_UPDATED },
  { path: '/diensten', lastmod: SITE_UPDATED },
  ...diensten
    .filter((d) => services.some((s) => s.slug === d.slug))
    .map((d) => ({ path: `/diensten/${d.slug}`, lastmod: SITE_UPDATED })),
  { path: '/elektricien-voor-particulieren', lastmod: SITE_UPDATED },
  { path: '/elektricien-voor-bedrijven', lastmod: SITE_UPDATED },
  { path: '/over-ons', lastmod: SITE_UPDATED },
  { path: '/werkwijze', lastmod: SITE_UPDATED },
  { path: '/kennisbank', lastmod: latest },
  ...artikelen.map((a) => ({ path: `/kennisbank/${a.slug}`, lastmod: a.updated })),
  { path: '/veelgestelde-vragen', lastmod: SITE_UPDATED },
  { path: '/contact', lastmod: SITE_UPDATED },
  { path: '/privacyverklaring', lastmod: SITE_UPDATED },
];

export const GET: APIRoute = () => {
  const base = site.url.replace(/\/$/, '');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url>\n    <loc>${base}${p.path}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n  </url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
