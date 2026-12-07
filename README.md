# KRZ Elektrotechniek — website

Premium website (licht, met een donkere "licht uit"-modus) voor **KRZ Elektrotechniek — Uw specialist in Elektrotechniek**.
Gebouwd voor één doel: bezoekers vertrouwen geven en laten **bellen**.

- **Astro 5** (statische output, zero-JS by default), **GSAP** (ScrollTrigger + SplitText) en **Lenis** voor motion
- Zelf-gehoste **Geist** en **Geist Mono** (geen externe font-requests)
- Geoptimaliseerde afbeeldingen (AVIF/WebP, responsive `srcset`) via `astro:assets`
- Volledig Nederlandstalig, met SEO-basis: meta, Open Graph, canonical, `sitemap.xml`, `robots.txt`, JSON-LD (`Electrician`, `WebSite`, diensten)
- Toegankelijk: semantische HTML, skip-link, toetsenbordnavigatie, focus-states, AA-contrast, `prefers-reduced-motion`

## Starten

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # statische site in /dist
npm run preview
```

Node 18.20+ / 20+ is vereist.

## ⚠️ Vóór livegang invullen

Alle bedrijfsgegevens staan op één plek: **`src/config/site.ts`**. Tijdens `npm run build` geeft de terminal een waarschuwing zolang er iets ontbreekt.

| Veld | Waarvoor | Status |
| --- | --- | --- |
| `phone` + `phoneDisplay` | Alle "Bel ons direct"-knoppen (`tel:`-links), sticky mobiele belknop, structured data | **Ontbreekt.** De site toont "06 – nummer volgt" en de knoppen verwijzen naar het contactblok |
| `email` | Contactblok, footer, privacyverklaring, e-mail-fallback van het formulier | Ontbreekt, wordt verborgen |
| `url` (of env `SITE_URL`) | Canonical, sitemap, OG-afbeelding, JSON-LD | Ingesteld: `https://krzelektrotechniek.nl` |
| `formEndpoint` (of env `PUBLIC_FORM_ENDPOINT`) | Contactformulier | Ontbreekt, zie hieronder |
| `address`, `kvk`, `btw`, `hours`, `areaServed`, `socials`, `termsUrl` | Footer, contact, structured data, link naar algemene voorwaarden | Optioneel, verborgen zolang leeg |

Er zijn bewust **geen** telefoonnummers, adressen, werkgebieden, jaartallen, klantaantallen, certificeringen of garanties verzonnen.

### Inhoud om te controleren

- **Diensten:** `src/config/content.ts`. Er was geen bedrijfsinformatie die de diensten bevestigt; de zes categorieën zijn gangbare werkzaamheden. Zet `enabled: false` bij alles wat KRZ niet doet. Navigatie, footer, formulier-dropdown en structured data passen zich automatisch aan.
- **Over ons:** `src/components/About.astro` bevat algemene, feitelijke tekst. Vul het echte verhaal aan (wie, sinds wanneer, waar).
- **Privacyverklaring:** `src/pages/privacyverklaring.astro` is een AVG-sjabloon. Laat het controleren.
- **Algemene voorwaarden:** zet `termsUrl` zodra die er zijn. De link verschijnt dan in de footer.

## Contactformulier koppelen

Het formulier (`src/scripts/form.ts`) valideert in het Nederlands en POST JSON naar de eigen serverfunctie
**`api/contact.js`** (Vercel Function, `POST /api/contact`). Die valideert opnieuw op de server, filtert spam
(honeypot-veld, tijdval, rate-limit per IP, alleen aanvragen vanaf de eigen site) en verstuurt de aanvraag als
e-mail via **[Resend](https://resend.com)**. Het antwoordadres (reply-to) is het e-mailadres van de bezoeker.

### Benodigde environment variables (Vercel → Project → Settings → Environment Variables)

| Variabele | Voorbeeld | Toelichting |
|---|---|---|
| `RESEND_API_KEY` | `re_xxxxxxxx` | API-sleutel uit het Resend-dashboard. **Nooit** in de code of met `PUBLIC_`-prefix. |
| `CONTACT_TO_EMAIL` | (privé inbox, alleen in Vercel) | Waar aanvragen naartoe gaan (meerdere: komma-gescheiden). Staat bewust niet in de code. |
| `CONTACT_FROM_EMAIL` | `KRZ Elektrotechniek <hallo@krzelektrotechniek.nl>` | Afzender. Het domein moet in Resend geverifieerd zijn (DNS-records bij GoDaddy toevoegen). |

Na het instellen: **Redeploy** in Vercel. Daarna werkt het formulier direct.

### Gedrag

- **Niet geconfigureerd** (variabelen ontbreken): de functie antwoordt `503 not_configured`. De bezoeker ziet eerlijk dat het
  formulier nog niet gekoppeld is, met belknop. Er wordt **niets** als verzonden gemeld.
- **Gelukt**: alleen als Resend de e-mail heeft geaccepteerd, verschijnt de bevestiging.
- **Fout** (validatie, provider, netwerk): duidelijke melding dat de aanvraag *niet* is verstuurd; de ingevulde gegevens blijven staan.
- Dubbel versturen wordt voorkomen (knop uitgeschakeld tijdens verzenden).

Liever een externe dienst (Formspree, Basin, Web3Forms)? Zet die URL als `PUBLIC_FORM_ENDPOINT`; dan wordt die gebruikt in plaats van `/api/contact`.

## Logo

`src/components/Logo.astro` is een vectorversie van het originele KRZ-logo: het huis-symbool met twee pijlvormige daken, doorkliefd door een bliksemschicht, in goud → amber (`#FFC629` → `#F4AA0B` → `#E07800`). Het woordmerk staat in Rajdhani. Het logo is aangepast voor de lichte achtergrond: donkere letters en een goudkleurige tagline.

- `<Logo />`: symbool + "KRZ ELEKTROTECHNIEK" + tagline (footer)
- `<Logo tagline={false} />`: compacte versie (navigatie)
- `<Logo variant="mark" />`: los symbool
- `public/favicon.svg` + PNG-iconen (symbool op zwart, zoals het origineel)
- `public/logo.png`, `public/logo-mark.svg`, `public/og-image.jpg` (1200×630, voor social sharing)

De themakleuren (`--yellow`, `--orange`, `--grad` in `src/styles/global.css`) zijn afgeleid van dit logo.

## Foto's

De beelden in `src/assets/images/` komen van [Unsplash](https://unsplash.com/license) (gratis commercieel te gebruiken, geen naamsvermelding verplicht). Uitzondering: `hero-elektricien.jpg` en `elektricien-storing.jpg` zijn met AI gegenereerde illustratiefoto's met het KRZ-logo op het shirt; dit zijn geen echte medewerkers. **Eigen projectfoto's werken nog beter voor vertrouwen:** vervang een bestand met dezelfde naam, of pas de imports aan in `src/config/content.ts`, `Hero.astro` en `About.astro`. Astro optimaliseert ze automatisch.

## Structuur

```
src/
  config/site.ts        ← bedrijfsgegevens (één bron) + menu
  config/content.ts     ← diensten (kaarten), USP's, werkwijze
  config/diensten.ts    ← teksten, FAQ's en SEO-titels van de dienstpagina's
  config/paginas.ts     ← Elektricien, Voor particulieren, Voor bedrijven, Over ons, Werkwijze
  config/kennisbank.ts  ← kennisbankartikelen (tekst, FAQ, publicatiedatum)
  config/tracking.ts    ← leest de PUBLIC_*-variabelen voor Search Console / GTM / GA4 / Ads
  components/           ← Header, Hero, Services, About, Contact, Footer, ContentPage (sjabloon
                          voor dienst-, doelgroep- en artikelpagina's), PageHero, ConsentBanner, …
  layouts/Base.astro    ← <head>, canonical, OG, JSON-LD (bedrijf, website, webpagina, kruimelpad)
  lib/rich.ts           ← eenvoudige opmaak in config-teksten: [tekst](/pad) en **vet**
  scripts/              ← nav, form, motion, theme, track (conversie-events)
  pages/                ← index, elektricien, elektricien-voor-particulieren, elektricien-voor-bedrijven,
                          over-ons, werkwijze, contact, veelgestelde-vragen, diensten/, kennisbank/,
                          privacyverklaring, 404, sitemap.xml, robots.txt
api/contact.js          ← serverfunctie voor het contactformulier (Resend)
docs/seo/               ← keywordstrategie, Search Console/tracking-handleiding, lokale SEO
tests/qa.cjs            ← Playwright-QA: `node tests/qa.cjs http://localhost:4321 ./qa-out`
public/                 ← favicon, iconen, manifest, OG-afbeelding
```

### Een pagina of artikel toevoegen

- **Kennisbankartikel:** voeg een object toe aan `artikelen` in `src/config/kennisbank.ts` (slug, titels, secties, FAQ,
  datums). De pagina, sitemap, het overzicht en de schema's worden automatisch gemaakt. Koppel het artikel aan een
  dienst via `articles` in `src/config/diensten.ts`, zodat er interne links naartoe lopen.
- **Nieuwe pagina:** voeg ook de URL toe aan `src/pages/sitemap.xml.ts`. De QA-test controleert of elke pagina in de
  sitemap minstens één interne link krijgt.
- **URL wijzigen:** zet altijd een permanente redirect van de oude naar de nieuwe URL in `vercel.json`.

## Deployen

Statische output in `dist/`. Werkt op Netlify, Vercel, Cloudflare Pages of elke webhost.
Build command `npm run build`, output directory `dist`. Zet `SITE_URL` en de formulier-variabelen hierboven als environment variables.
Caching (`vercel.json`): bestanden in `/_astro/` hebben een hash in de naam en worden een jaar gecachet; HTML wordt
door Vercel altijd opnieuw gevalideerd, zodat bezoekers nooit een verouderde pagina zien.
Pagina's worden als `pagina.html` gebouwd (`/privacyverklaring` → `privacyverklaring.html`); de genoemde hosts serveren die automatisch zonder `.html`.

## Licht uit (donkere modus)

Klik op de bliksemschicht in de hero-kop: die werkt als lichtschakelaar en schuift naar links, waarna het donkere thema zich vloeiend vanuit de schakelaar verspreidt. Nog een klik schuift hem terug en zet het licht weer aan. De keuze wordt onthouden in de browser.

- Kleuren: `html[data-theme='dark']` in `src/styles/global.css` (tokens zoals `--bg`, `--ink`, `--surface`, `--dark`, `--on-yellow`)
- Logica: `src/scripts/theme.ts`. Het thema wordt vóór de eerste paint toegepast in `Base.astro` (geen flits)
- Met `prefers-reduced-motion` wisselt het thema direct, zonder animatie

## Motion & performance

- Animaties draaien alleen met JavaScript én zonder `prefers-reduced-motion`; anders is alle inhoud direct zichtbaar. Een vangnet toont de inhoud ook als scripts niet laden.
- Eén bewegingstaal (`src/scripts/motion.ts`): reveals 760 ms, 26 px, stagger 90 ms (max. 5 stappen), easing `cubic-bezier(0.22, 1, 0.36, 1)`; alleen `transform`/`opacity`, elk element animeert één keer.
- Geen externe animatiebibliotheek: IntersectionObserver + Web Animations API.
- Hover-effecten met beweging alleen op apparaten met een muis (`@media (hover: hover)`).
- Hero-afbeelding: `fetchpriority="high"`; overige beelden lazy.
- Paginaovergangen via native cross-document View Transitions (progressive enhancement).

## Meertalig (Nederlands + Engels)

- Nederlands is de hoofdtaal (zonder prefix), Engels staat onder `/en` met eigen, Engelse URL's
  (`/en/services/electrical-panel-replacement`, `/en/guides/…`, `/en/electrician`, …).
- **Koppeling tussen de talen:** `src/i18n/index.ts` (PAGES, SERVICE_SLUGS, ARTICLE_SLUGS). Daaruit komen hreflang
  (`nl-NL`, `en-NL`, `x-default` → Nederlands), de taalwisselaar en de sitemap.
- **Engelse teksten:** `src/config/en/` (content, faq, diensten, paginas, kennisbank) met dezelfde structuur als de
  Nederlandse bestanden. Korte interface-teksten staan per component (`const t = en ? {...} : {...}`).
- **Pagina's:** de inhoud staat in `src/views/*View.astro` en wordt door zowel `src/pages/…` (NL) als
  `src/pages/en/…` (EN) gebruikt.
- **Nieuwe pagina/artikel/dienst:** voeg de Nederlandse én Engelse versie toe en het URL-paar in `src/i18n/index.ts`.
  De QA-test faalt als een pagina geen wederzijdse hreflang heeft of als het aantal NL- en EN-pagina's verschilt.
- **Taalwisselaar:** NL/EN in de header (vanaf tablet) en groot in het mobiele menu, plus een link in de footer.
  Altijd naar dezelfde pagina in de andere taal. Nooit automatisch doorsturen; de keuze wordt onthouden en
  bezoekers met een andere voorkeur (of een Engelstalige browser) zien een kleine, wegklikbare suggestie.
- **Formulier:** meldingen in de taal van de pagina; de e-mail aan KRZ vermeldt "Taal bezoeker" en krijgt `[EN]`
  in het onderwerp bij aanvragen via de Engelse site.

## SEO

Zie `docs/seo/` voor de keywordstrategie, de handleiding voor Search Console/GA4/GTM/Ads en het plan voor lokale SEO.

- Elke pagina: unieke title en meta description, één H1, canonical (zonder slash, zonder `.html`), Open Graph met eigen
  afbeelding, kruimelpad en JSON-LD die via `@id` aan elkaar gekoppeld is: `Electrician` (#bedrijf), `WebSite`,
  `WebPage`, `BreadcrumbList`, plus `Service` op dienstpagina's, `Article` op artikelen en `FAQPage` waar vragen staan.
- Structured data bevat alleen gegevens uit `site.ts`. Adres, werkgebied, openingstijden, KvK, coördinaten en
  Google-profiel verschijnen automatisch zodra ze daar zijn ingevuld.
- `sitemap.xml` met `lastmod`; `robots.txt` sluit alleen `/api/` uit.
- Redirects (`vercel.json`): `krz-elektrotechniek.vercel.app` → `krzelektrotechniek.nl`, oude dienst-URL's → nieuwe.

## Tracking (optioneel)

Zonder variabelen wordt er **niets** geladen en verschijnt er geen cookiemelding. Zet in Vercel (Production) en redeploy:

| Variabele | Voorbeeld | Doel |
|---|---|---|
| `PUBLIC_GSC_VERIFICATION` | inhoud van de HTML-tag | Search Console-verificatie (of gebruik DNS-verificatie) |
| `PUBLIC_GTM_ID` | `GTM-XXXXXXX` | Google Tag Manager (heeft voorrang op GA4/Ads hieronder) |
| `PUBLIC_GA4_ID` | `G-XXXXXXXXXX` | Google Analytics 4 zonder GTM |
| `PUBLIC_GADS_ID` | `AW-XXXXXXXXX` | Google Ads |
| `PUBLIC_GADS_LEAD_LABEL` / `PUBLIC_GADS_CALL_LABEL` | conversielabel | Ads-conversies voor aanvraag / belklik |

Consent Mode v2 staat standaard op *denied*; tags laden pas na *Accepteren*. Events: `phone_click`, `email_click`,
`whatsapp_click` en `generate_lead` (alleen na echte aflevering). Details: `docs/seo/search-console-en-tracking.md`.
