import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { services } from '../config/content';
import { diensten } from '../config/diensten';

const pages = [
  { path: '/', priority: '1.0', changefreq: 'monthly' },
  { path: '/diensten', priority: '0.8', changefreq: 'monthly' },
  ...diensten
    .filter((d) => services.some((s) => s.slug === d.slug))
    .map((d) => ({ path: `/diensten/${d.slug}`, priority: '0.8', changefreq: 'monthly' })),
  { path: '/privacyverklaring', priority: '0.3', changefreq: 'yearly' },
];

export const GET: APIRoute = () => {
  const base = site.url.replace(/\/$/, '');
  const today = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${base}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
