/**
 * Automatische QA voor de KRZ-website (Playwright).
 *
 *   npm run build && npx astro preview --port 4340 &
 *   node tests/qa.cjs [baseUrl] [outDir]
 *
 * Controleert per pagina en per schermbreedte: JS-fouten, mislukte requests, layout shift (CLS)
 * tijdens het scrollen, of alle scroll-reveals echt zichtbaar worden, horizontale overloop,
 * kapotte afbeeldingen en ontbrekende alt-teksten. Daarnaast: SEO-basis (title, description,
 * één H1, canonical, JSON-LD), interne links, reduced motion, de intro, toetsenbordnavigatie,
 * de belbalk en alle toestanden van het contactformulier (met gesimuleerde server-antwoorden).
 * Exit-code 1 bij fouten.
 */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = (process.argv[2] || 'http://localhost:4340').replace(/\/$/, '');
const OUT = process.argv[3] || path.join(__dirname, '..', 'qa-output');
fs.mkdirSync(OUT, { recursive: true });

// Pagina's komen uit de sitemap (zo test de suite automatisch elke nieuwe pagina mee)
let PAGES = [];
const FULL = ['/', '/diensten/groepenkast-vervangen', '/kennisbank/kortsluiting-wat-te-doen', '/contact', '/en', '/en/services/electrical-panel-replacement'];
const isEn = (p) => p === '/en' || p.startsWith('/en/');
const WIDTHS = [375, 390, 430, 768, 1024, 1440, 1920];
const HEIGHT = { 375: 667, 390: 844, 430: 932, 768: 1024, 1024: 768, 1440: 900, 1920: 1080 };

const failures = [];
const fail = (where, msg) => failures.push(`${where}: ${msg}`);
const slug = (p) => (p === '/' ? 'home' : p.replace(/^\//, '').replace(/\//g, '_'));

async function newPage(browser, width, opts = {}) {
  const ctx = await browser.newContext({
    viewport: { width, height: HEIGHT[width] || 900 },
    deviceScaleFactor: 1,
    isMobile: width < 768,
    hasTouch: width < 1024,
    reducedMotion: opts.reducedMotion || 'no-preference',
  });
  if (!opts.intro) await ctx.addInitScript(() => { window.__krzNoIntro = true; });
  await ctx.addInitScript(() => {
    window.__cls = 0;
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
    }).observe({ type: 'layout-shift', buffered: true });
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push('console: ' + m.text()));
  page.on('requestfailed', (r) => {
    const f = r.failure()?.errorText || '';
    if (!/ERR_ABORTED/.test(f)) errors.push(`requestfailed: ${r.url()} ${f}`);
  });
  page.on('response', (r) => {
    if (r.status() >= 400 && !r.url().includes('/api/contact')) errors.push(`HTTP ${r.status()}: ${r.url()}`);
  });
  return { ctx, page, errors };
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.6);
    for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo(0, document.documentElement.scrollHeight);
  });
  await page.waitForTimeout(1600); // laatste reveals (max. 760 ms + 5 × 90 ms stagger) laten aflopen
}

async function checkLayout(page, where) {
  const r = await page.evaluate(() => {
    const hidden = [...document.querySelectorAll('[data-reveal], [data-step], [data-split], [data-hero-fade]')]
      .filter((el) => {
        const cs = getComputedStyle(el);
        return +cs.opacity < 0.99 || cs.visibility === 'hidden' || (cs.transform !== 'none' && !/matrix\(1, 0, 0, 1, 0, 0\)/.test(cs.transform));
      })
      .map((el) => el.tagName + '.' + [...el.classList].join('.'));
    const overflow = document.documentElement.scrollWidth - innerWidth;
    const imgs = [...document.images];
    const broken = imgs.filter((i) => i.complete && i.naturalWidth === 0 && i.loading !== 'lazy').map((i) => i.currentSrc || i.src);
    const noAlt = imgs.filter((i) => !i.hasAttribute('alt')).map((i) => i.src);
    // elementen die buiten het scherm uitsteken (oorzaak van horizontale overloop)
    const wide = overflow > 0
      ? [...document.querySelectorAll('body *')].filter((el) => el.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(el).position !== 'fixed').slice(0, 5).map((el) => el.className || el.tagName)
      : [];
    return { hidden, overflow, broken, noAlt, wide, cls: window.__cls };
  });
  if (r.hidden.length) fail(where, `niet zichtbaar na scrollen: ${r.hidden.slice(0, 5).join(', ')}`);
  if (r.overflow > 0) fail(where, `horizontale overloop ${r.overflow}px (${r.wide.join(' | ')})`);
  if (r.broken.length) fail(where, `kapotte afbeeldingen: ${r.broken.join(', ')}`);
  if (r.noAlt.length) fail(where, `img zonder alt: ${r.noAlt.join(', ')}`);
  if (r.cls > 0.1) fail(where, `CLS ${r.cls.toFixed(3)} > 0.1`);
  return r;
}

async function seoCheck(page, p, seen) {
  const s = await page.evaluate(() => {
    const meta = (n) => document.querySelector(`meta[name="${n}"], meta[property="${n}"]`)?.getAttribute('content') || '';
    let ld = [];
    let ldError = '';
    document.querySelectorAll('script[type="application/ld+json"]').forEach((sc) => {
      try {
        const j = JSON.parse(sc.textContent);
        ld = ld.concat(Array.isArray(j) ? j : [j]);
      } catch (e) {
        ldError = e.message;
      }
    });
    const headings = [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => +h.tagName[1]);
    let skip = '';
    for (let i = 1; i < headings.length; i++) if (headings[i] > headings[i - 1] + 1) skip = `h${headings[i - 1]}→h${headings[i]}`;
    return {
      title: document.title,
      desc: meta('description'),
      robots: meta('robots'),
      canonical: document.querySelector('link[rel=canonical]')?.href || '',
      alts: Object.fromEntries([...document.querySelectorAll('link[rel=alternate][hreflang]')].map((l) => [l.getAttribute('hreflang'), new URL(l.href).pathname])),
      h1: document.querySelectorAll('h1').length,
      lang: document.documentElement.lang,
      og: !!meta('og:title') && !!meta('og:description') && !!meta('og:image'),
      twitter: !!meta('twitter:card'),
      types: ld.map((x) => x['@type']),
      ldError,
      skip,
      links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    };
  });
  const w = `SEO ${p}`;
  if (!s.title || s.title.length > 70) fail(w, `title ontbreekt of te lang (${s.title.length})`);
  if (s.desc.length < 70 || s.desc.length > 170) fail(w, `meta description lengte ${s.desc.length}`);
  if (s.h1 !== 1) fail(w, `${s.h1} × h1`);
  if (new URL(s.canonical || 'http://x/none').pathname !== p) fail(w, `canonical ${s.canonical}`);
  if (s.lang !== (isEn(p) ? 'en' : 'nl')) fail(w, `lang ${s.lang} past niet bij de URL`);
  seen.alts[p] = s.alts;
  if (!s.og || !s.twitter) fail(w, 'OG/Twitter-tags ontbreken');
  if (s.ldError) fail(w, 'JSON-LD ongeldig: ' + s.ldError);
  if (!s.types.includes('Electrician')) fail(w, 'Electrician-schema ontbreekt');
  if ((p.startsWith('/diensten/') || p.startsWith('/en/services/')) && !['Service', 'BreadcrumbList', 'FAQPage'].every((t) => s.types.includes(t)))
    fail(w, `schema's: ${s.types.join(', ')}`);
  if (s.skip) fail(w, `kopniveau overgeslagen ${s.skip}`);
  if (seen.titles.has(s.title)) fail(w, 'title niet uniek');
  if (seen.descs.has(s.desc)) fail(w, 'description niet uniek');
  seen.titles.add(s.title);
  seen.descs.add(s.desc);
  s.links.forEach((l) => seen.links.add(l));
  return s;
}

async function formChecks(browser, lang = 'nl') {
  const en = lang === 'en';
  const where = `formulier 390 ${lang}`;
  const { ctx, page } = await newPage(browser, 390);
  let calls = 0;
  let reply = { status: 503, body: { ok: false, error: 'not_configured' } };
  await page.route('**/api/contact', async (route) => {
    calls++;
    await new Promise((r) => setTimeout(r, 400));
    await route.fulfill({ status: reply.status, contentType: 'application/json', body: JSON.stringify(reply.body) });
  });
  const open = async () => {
    await page.goto(BASE + (en ? '/en' : '/'), { waitUntil: 'networkidle' });
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
  };
  const fill = async () => {
    await page.fill('#f-naam', 'Test Persoon');
    await page.fill('#f-tel', '06 12345678');
    await page.fill('#f-mail', 'test@voorbeeld.nl');
    await page.fill('#f-bericht', 'Dit is een testbericht van de QA.');
    await page.waitForTimeout(2600); // tijdval
  };

  await open();
  await page.click('[data-submit]');
  const invalid = await page.$$eval('[aria-invalid="true"]', (els) => els.length);
  if (invalid < 4) fail(where, `lege verzending: ${invalid} velden gemarkeerd (verwacht 4)`);
  if (calls) fail(where, 'lege verzending deed toch een request');
  const errText = await page.textContent('#e-naam');
  if (!(en ? /Please enter/ : /Vul uw naam/).test(errText || '')) fail(where, `foutmelding in verkeerde taal: "${errText}"`);

  await fill();
  await page.click('[data-submit]');
  await page.click('[data-submit]', { force: true }).catch(() => {});
  await page.waitForTimeout(900);
  if (calls !== 1) fail(where, `dubbelklik gaf ${calls} requests`);
  if (!(await page.isVisible('[data-form-offline]'))) fail(where, '503 → offline-paneel niet zichtbaar');
  if (await page.isVisible('[data-form-done]')) fail(where, '503 → toch succesmelding');

  reply = { status: 502, body: { ok: false, error: 'send_failed' } };
  await open();
  await fill();
  await page.click('[data-submit]');
  await page.waitForTimeout(800);
  const st = await page.textContent('[data-form-status]');
  if (!(en ? /not been sent/ : /niet verstuurd/).test(st || '')) fail(where, `502 → foutmelding ontbreekt ("${st}")`);
  if (await page.isVisible('[data-form-done]')) fail(where, '502 → toch succesmelding');
  if ((await page.inputValue('#f-naam')) !== 'Test Persoon') fail(where, '502 → ingevulde gegevens gewist');

  reply = { status: 200, body: { ok: true } };
  await page.click('[data-submit]');
  await page.waitForTimeout(800);
  if (!(await page.isVisible('[data-form-done]'))) fail(where, '200 → succesmelding niet zichtbaar');
  const doneText = await page.textContent('[data-form-done] h3');
  if (!(en ? /Thank you/ : /Bedankt/).test(doneText || '')) fail(where, `succesmelding in verkeerde taal: "${doneText}"`);
  await page.screenshot({ path: path.join(OUT, `form-success-390-${lang}.png`) });
  await ctx.close();
}

(async () => {
  const browser = await chromium.launch();
  {
    const c = await browser.newContext();
    const xml = await (await c.request.get(BASE + '/sitemap.xml')).text();
    PAGES = [...xml.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1] || '/');
    await c.close();
    if (PAGES.length < 5) throw new Error('sitemap leeg of onleesbaar');
  }
  const seen = { titles: new Set(), descs: new Set(), links: new Set(), inbound: {}, alts: {} };
  const report = [];

  for (const p of PAGES) {
    for (const w of FULL.includes(p) ? WIDTHS : [375, 768, 1440]) {
      const where = `${p} @${w}`;
      const { ctx, page, errors } = await newPage(browser, w);
      const res = await page.goto(BASE + p, { waitUntil: 'networkidle' });
      if (!res || res.status() !== 200) fail(where, `status ${res && res.status()}`);
      if (w === 390 || w === 1440) await page.screenshot({ path: path.join(OUT, `${slug(p)}-${w}-top.png`) });
      if (w === 1440) {
        const s = await seoCheck(page, p, seen);
        s.links.forEach((l) => {
          const t = (l.split('#')[0] || '').replace(/\/$/, '') || '/';
          if (l.startsWith('/') && t !== p) (seen.inbound[t] = seen.inbound[t] || new Set()).add(p);
        });
      }
      // Belbalk mag bovenaan de pagina nooit over de eigen belknoppen (hero/dienstkop) liggen
      if (w < 1080) {
        const bar = await page.evaluate(
          () => !!document.querySelector('.hero__actions, .dh__actions') && document.querySelector('[data-callbar]')?.classList.contains('is-visible'),
        );
        if (bar) fail(where, 'belbalk zichtbaar bovenaan de pagina');
      }
      await scrollThrough(page);
      const r = await checkLayout(page, where);
      if ((w === 390 || w === 1440) && p === '/') await page.screenshot({ path: path.join(OUT, `${slug(p)}-${w}-full.png`), fullPage: true });
      errors.forEach((e) => fail(where, e));
      report.push({ page: p, width: w, cls: +r.cls.toFixed(4), errors: errors.length });
      await ctx.close();
    }
  }

  // Reduced motion: alles direct zichtbaar, zonder scrollen
  for (const p of ['/', '/diensten/groepenkast-vervangen']) {
    const { ctx, page, errors } = await newPage(browser, 390, { reducedMotion: 'reduce', intro: true });
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    const r = await page.evaluate(() => ({
      motion: document.documentElement.classList.contains('motion'),
      intro: document.documentElement.classList.contains('intro'),
      hidden: [...document.querySelectorAll('[data-reveal], [data-step], [data-split]')].filter((el) => +getComputedStyle(el).opacity < 0.99 || getComputedStyle(el).visibility === 'hidden').length,
    }));
    if (r.motion || r.intro || r.hidden) fail(`reduced motion ${p}`, JSON.stringify(r));
    errors.forEach((e) => fail(`reduced motion ${p}`, e));
    await ctx.close();
  }

  // Intro bij elk homepagebezoek: logo verschijnt en verdwijnt weer, daarna is de pagina bruikbaar
  {
    const { ctx, page } = await newPage(browser, 390, { intro: true });
    await page.goto(BASE + '/');
    await page.waitForTimeout(400);
    const during = await page.evaluate(() => getComputedStyle(document.querySelector('.splash')).display);
    await page.waitForTimeout(1700);
    const after = await page.evaluate(() => ({
      done: document.documentElement.classList.contains('intro-done'),
      display: getComputedStyle(document.querySelector('.splash')).display,
      overflow: getComputedStyle(document.documentElement).overflow,
    }));
    if (during === 'none') fail('intro', 'splash niet getoond bij eerste bezoek');
    if (!after.done || after.display !== 'none' || after.overflow === 'hidden') fail('intro', 'splash niet netjes afgesloten: ' + JSON.stringify(after));
    // Tweede bezoek (via het logo): de intro speelt opnieuw
    await page.goto(BASE + '/diensten', { waitUntil: 'networkidle' });
    await page.click('.hdr__logo');
    await page.waitForTimeout(400);
    if ((await page.evaluate(() => getComputedStyle(document.querySelector('.splash')).display)) === 'none') fail('intro', 'splash niet opnieuw getoond na klik op logo');
    // Sprong naar een onderdeel (/#contact): geen intro
    await page.goto(BASE + '/diensten', { waitUntil: 'networkidle' });
    await page.goto(BASE + '/#contact');
    await page.waitForTimeout(200);
    if ((await page.evaluate(() => getComputedStyle(document.querySelector('.splash')).display)) !== 'none') fail('intro', 'splash getoond bij /#contact');
    await ctx.close();
  }

  // Toetsenbord: eerste Tab = skip-link, menu met Escape te sluiten
  {
    const { ctx, page } = await newPage(browser, 390);
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.keyboard.press('Tab');
    const first = await page.evaluate(() => document.activeElement?.className);
    if (!/skip-link/.test(first || '')) fail('toetsenbord', `eerste focus: ${first}`);
    await page.click('[data-menu-toggle]');
    await page.waitForTimeout(500);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(800);
    if (await page.evaluate(() => document.documentElement.classList.contains('menu-open'))) fail('toetsenbord', 'menu sluit niet met Escape');
    await ctx.close();
  }

  await formChecks(browser, 'nl');
  await formChecks(browser, 'en');

  // Meertaligheid: hreflang wederzijds, zelfverwijzend, x-default = Nederlands
  for (const p of PAGES) {
    const a = seen.alts[p] || {};
    const w = `hreflang ${p}`;
    if (!a['nl-NL'] || !a['en-NL'] || !a['x-default']) { fail(w, `onvolledig: ${JSON.stringify(a)}`); continue; }
    if (a[isEn(p) ? 'en-NL' : 'nl-NL'] !== p) fail(w, 'verwijst niet naar zichzelf');
    if (a['x-default'] !== a['nl-NL']) fail(w, 'x-default ≠ Nederlandse versie');
    for (const t of [a['nl-NL'], a['en-NL']]) {
      const b = seen.alts[t];
      if (!b) fail(w, `tegenhanger ${t} niet in sitemap/niet getest`);
      else if (b['nl-NL'] !== a['nl-NL'] || b['en-NL'] !== a['en-NL']) fail(w, `niet wederzijds met ${t}`);
    }
  }
  {
    const c = await browser.newContext();
    const xml = await (await c.request.get(BASE + '/sitemap.xml')).text();
    const urls = xml.split('<url>').slice(1);
    const bad = urls.filter((u) => (u.match(/<xhtml:link rel="alternate"/g) || []).length !== 3);
    if (bad.length) fail('sitemap', `${bad.length} url's zonder 3 hreflang-links`);
    if (PAGES.filter(isEn).length !== PAGES.filter((p) => !isEn(p)).length) fail('sitemap', 'aantal NL- en EN-pagina\'s verschilt');
    await c.close();
  }

  // Taalwisselaar: desktop (header) en mobiel (menu), behoudt de pagina, onthoudt de keuze, nooit automatisch doorsturen
  {
    const { ctx: c1, page: d } = await newPage(browser, 1440);
    await d.goto(BASE + '/diensten/groepenkast-vervangen', { waitUntil: 'networkidle' });
    await d.click('.hdr__lang [data-lang-switch="en"]');
    await d.waitForURL('**/en/services/electrical-panel-replacement', { timeout: 8000 }).catch(() => {});
    await d.waitForLoadState('networkidle');
    if (new URL(d.url()).pathname !== '/en/services/electrical-panel-replacement') fail('taalwissel desktop', `kwam uit op ${d.url()}`);
    if ((await d.evaluate(() => localStorage.getItem('krz-lang'))) !== 'en') fail('taalwissel desktop', 'keuze niet onthouden');
    await d.goto(BASE + '/werkwijze', { waitUntil: 'networkidle' });
    await d.waitForTimeout(1800);
    if (new URL(d.url()).pathname !== '/werkwijze') fail('taalwissel', 'automatisch doorgestuurd');
    const hint = await d.locator('.langhint__go').getAttribute('href').catch(() => null);
    if (hint !== '/en/how-we-work') fail('taalwissel', `suggestie ontbreekt of verkeerd: ${hint}`);
    await d.screenshot({ path: path.join(OUT, 'langhint-1440.png') });
    await d.click('.langhint__go');
    await d.waitForURL('**/en/how-we-work', { timeout: 8000 }).catch(() => {});
    await d.waitForLoadState('networkidle');
    if (new URL(d.url()).pathname !== '/en/how-we-work') fail('taalwissel', 'suggestielink werkt niet');
    await c1.close();

    const { ctx: c2, page: m } = await newPage(browser, 390);
    await m.goto(BASE + '/en/guides/short-circuit-what-to-do', { waitUntil: 'networkidle' });
    if (await m.isVisible('.hdr__lang')) fail('taalwissel mobiel', 'header-wisselaar zichtbaar op 390 (te krap)');
    await m.click('[data-menu-toggle]');
    await m.waitForTimeout(900);
    await m.screenshot({ path: path.join(OUT, 'menu-390-en.png') });
    await m.click('.mmenu [data-lang-switch="nl"]');
    await m.waitForURL('**/kennisbank/kortsluiting-wat-te-doen', { timeout: 8000 }).catch(() => {});
    await m.waitForLoadState('networkidle');
    if (new URL(m.url()).pathname !== '/kennisbank/kortsluiting-wat-te-doen') fail('taalwissel mobiel', `kwam uit op ${m.url()}`);
    // Taalknop in de mobiele header: zichtbaar, wisselt naar dezelfde pagina en toont de taal-intro
    if (!(await m.isVisible('.hdr__lang-mini'))) fail('taalwissel mobiel', 'taalknop in de header niet zichtbaar op 390');
    await m.click('.hdr__lang-mini');
    await m.waitForURL('**/en/guides/short-circuit-what-to-do', { timeout: 8000 }).catch(() => {});
    if (new URL(m.url()).pathname !== '/en/guides/short-circuit-what-to-do') fail('taalwissel mobiel', `headerknop kwam uit op ${m.url()}`);
    const intro = await m.evaluate(() => ({ cls: document.documentElement.classList.contains('intro-lang'), txt: document.querySelector('.splash__lang')?.textContent }));
    if (!intro.cls || intro.txt !== 'English') fail('taalwissel mobiel', `taal-intro ontbreekt (${JSON.stringify(intro)})`);
    await m.waitForTimeout(2000);
    if (await m.evaluate(() => getComputedStyle(document.querySelector('.splash')).display !== 'none')) fail('taalwissel mobiel', 'taal-intro verdwijnt niet');
    await c2.close();
  }

  // Interne links (inclusief sitemap en robots)
  const ctx = await browser.newContext();
  const req = ctx.request;
  const internal = [...seen.links].filter((l) => l.startsWith('/') && !l.startsWith('//')).map((l) => l.split('#')[0] || '/');
  for (const l of new Set([...internal, '/sitemap.xml', '/robots.txt'])) {
    const r = await req.get(BASE + l);
    if (r.status() !== 200) fail('links', `${l} → ${r.status()}`);
  }
  // Geen weespagina's: elke pagina in de sitemap krijgt minstens één interne link van een andere pagina
  PAGES.filter((p) => p !== '/').forEach((p) => {
    if (!seen.inbound[p]) fail('interne links', `${p} wordt door geen enkele andere pagina gelinkt`);
  });
  // Oude dienst-URL's moeten bestaan in vercel.json als redirect (gecontroleerd in de build) — hier: robots
  const robots = await (await req.get(BASE + '/robots.txt')).text();
  if (!/Disallow: \/api\//.test(robots) || !/Sitemap: https:\/\/krzelektrotechniek\.nl\/sitemap\.xml/.test(robots)) fail('robots', robots);
  await browser.close();

  const maxCls = Math.max(...report.map((r) => r.cls));
  fs.writeFileSync(path.join(OUT, 'qa-report.json'), JSON.stringify({ base: BASE, failures, maxCls, report }, null, 2));
  console.log(`Pagina's: ${PAGES.length} · ${report.length} runs (pagina × breedte) · interne links: ${new Set(internal).size} · max CLS tijdens scrollen: ${maxCls}`);
  if (failures.length) {
    console.log(`\n✗ ${failures.length} probleem/problemen:\n - ` + failures.join('\n - '));
    process.exit(1);
  }
  console.log('✓ Alle controles geslaagd');
})();
