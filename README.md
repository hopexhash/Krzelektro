# KRZ Elektrotechniek — website

Premium website (licht, met een donkere "licht uit"-modus) voor **KRZ Elektrotechniek — Uw specialist in Elektrotechniek**.
Gebouwd voor één doel: bezoekers vertrouwen geven en laten **bellen**.

- **Astro 5** (statische output, zero-JS by default), **GSAP** (ScrollTrigger + SplitText) en **Lenis** voor motion
- Zelf-gehoste **Archivo** (variabele breedte, voor de smalle kapitalen), **Manrope** (tekst) en **JetBrains Mono** (technische labels); geen externe font-requests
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

Het formulier (`src/scripts/form.ts`) valideert in het Nederlands en POST bij verzenden JSON naar `formEndpoint`:

```json
{ "naam": "", "telefoon": "", "email": "", "type": "", "bericht": "", "_subject": "", "bron": "" }
```

Zonder endpoint wordt **niets verzonden**. De bezoeker krijgt dan eerlijk te zien dat het formulier nog niet gekoppeld is, met een belknop (en, als `email` is ingevuld, een "Verstuur per e-mail"-knop met de gegevens alvast ingevuld).

Koppelen, bijvoorbeeld met **Formspree**:

1. Maak een formulier aan op formspree.io en kopieer de URL (`https://formspree.io/f/xxxxxxx`).
2. Zet die als `PUBLIC_FORM_ENDPOINT` bij uw hostingpartij, of in `site.formEndpoint`.
3. Opnieuw builden. Klaar: succes- en foutmeldingen werken direct.

Ook geschikt: Basin, Getform, Web3Forms (zet `access_key` in `extraFields` in `form.ts`) of een eigen serverless functie die JSON accepteert en een 2xx teruggeeft. Er zit een honeypot-veld tegen spam in.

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
  config/site.ts        ← bedrijfsgegevens (één bron)
  config/content.ts     ← diensten, USP's, werkwijze
  components/           ← Header, Hero, Marquee, Trust, Services, About, Process, Contact, Footer, MobileCallBar, Logo, Icon, Button
  layouts/Base.astro    ← <head>, SEO, JSON-LD, fonts
  scripts/              ← nav (menu, scroll-spy, belbalk), form, motion (GSAP/Lenis, lazy geladen)
  styles/global.css     ← design tokens en basisstijlen
  pages/                ← index, privacyverklaring, 404, sitemap.xml, robots.txt
public/                 ← favicon, iconen, manifest, OG-afbeelding
```

## Deployen

Statische output in `dist/`. Werkt op Netlify, Vercel, Cloudflare Pages of elke webhost.
Build command `npm run build`, output directory `dist`. Zet `SITE_URL` (en eventueel `PUBLIC_FORM_ENDPOINT`) als environment variable.
Pagina's worden als `pagina.html` gebouwd (`/privacyverklaring` → `privacyverklaring.html`); de genoemde hosts serveren die automatisch zonder `.html`.

## Licht uit (donkere modus)

Klik op de lichtschakelaar (bliksem) rechtsboven in de navigatie: de knop schuift om, waarna het donkere thema zich vloeiend vanuit de schakelaar verspreidt. Nog een klik schuift hem terug en zet het licht weer aan. De keuze wordt onthouden in de browser.

- Kleuren: `html[data-theme='dark']` in `src/styles/global.css` (tokens zoals `--bg`, `--ink`, `--surface`, `--dark`, `--on-yellow`)
- Logica: `src/scripts/theme.ts`. Het thema wordt vóór de eerste paint toegepast in `Base.astro` (geen flits)
- Met `prefers-reduced-motion` wisselt het thema direct, zonder animatie

## Designsysteem "Spanning"

Een eigen beeldtaal rond elektriciteit, los van andere projecten:

- **Typografie:** grote, smalle kapitalen (Archivo 72% breedte) met technische labels in mono.
- **Vormen:** rechte hoeken en schuine snedes in de hoek van de KRZ-bliksem (knoppen, beelden, panelen).
- **Toon:** de pagina is licht, maar vloeit tijdens het scrollen naar zwart bij *Diensten* en *Werkwijze* en daarna weer terug naar wit. Alle kleuren mengen met één variabele `--tone` (zie `global.css`). Zonder animaties krijgen die secties gewoon een zwarte achtergrond.
- **Stroom als beweging:**
  - een openingsanimatie (één keer per bezoek, overslaanbaar), waarin een stroomstoot het KRZ-symbool laat oplichten;
  - een bliksem die in de kop inslaat;
  - stroombanen met lichtpulsen in de hero;
  - een stroomdraad links die meeloopt met het scrollen;
  - een bliksempad door de werkwijze-stappen;
  - stroom over randen en knoppen bij hover.
- **Toegankelijkheid:** met *prefers-reduced-motion* staat alles stil en is alle inhoud direct zichtbaar. Er zijn geen snelle of felle flitsen.

## Motion & performance

- Animaties draaien alleen met JavaScript én zonder `prefers-reduced-motion`; anders is alle inhoud direct zichtbaar. Een vangnet toont de inhoud ook als scripts niet laden.
- GSAP en Lenis worden pas ingeladen na de eerste render (dynamische import).
- Hero-afbeelding: `fetchpriority="high"`; overige beelden lazy.
- Paginaovergangen via native cross-document View Transitions (progressive enhancement).
