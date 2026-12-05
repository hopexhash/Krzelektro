// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Live domein: zet SITE_URL in de omgeving van uw hostingpartij (of pas src/config/site.ts aan).
  site: process.env.SITE_URL || 'https://krzelektrotechniek.nl',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  compressHTML: true,
  image: { responsiveStyles: false },
  vite: {
    build: { cssMinify: true },
  },
});
