# Google Search Console, GA4, GTM & Google Ads

Alles werkt via **environment variables** in Vercel (Project → Settings → Environment Variables → Production),
daarna **Redeploy**. Niets ingevuld = niets geladen, geen cookiemelding.

| Variabele | Waar vindt u de waarde? |
|---|---|
| `PUBLIC_GSC_VERIFICATION` | Search Console → Eigendom toevoegen → *URL-voorvoegsel* `https://krzelektrotechniek.nl` → methode *HTML-tag* → alleen de waarde van `content="…"` |
| `PUBLIC_GTM_ID` | Tag Manager → container-ID `GTM-XXXXXXX` (als dit is ingevuld, worden GA4/Ads via GTM beheerd) |
| `PUBLIC_GA4_ID` | GA4 → Beheer → Gegevensstreams → meet-ID `G-XXXXXXXXXX` |
| `PUBLIC_GADS_ID` | Google Ads → Doelen → Conversies → tag-instructies: `AW-XXXXXXXXX` |
| `PUBLIC_GADS_LEAD_LABEL` | Conversielabel van de actie "Aanvraag verstuurd" |
| `PUBLIC_GADS_CALL_LABEL` | Conversielabel van de actie "Klik op telefoonnummer" |

**Aanrader:** gebruik de **domeinverificatie via DNS** (TXT-record bij GoDaddy) in Search Console. Die dekt alle
varianten (www, http). Dan is `PUBLIC_GSC_VERIFICATION` niet nodig.

## Na verificatie

1. Search Console → *Sitemaps* → `sitemap.xml` indienen.
2. *URL-inspectie* → homepage en een dienstpagina → *Indexering aanvragen*.
3. Na enkele dagen: *Pagina's* (indexering) en *Verbeteringen* (broodkruimels, FAQ) controleren.

## Privacy & toestemming

- Google Consent Mode v2: standaard alles `denied`.
- De cookiemelding verschijnt alleen als er een tag is ingesteld. *Accepteren* en *Weigeren* zijn even prominent.
- Tags laden pas **na** *Accepteren* (basic consent mode). De keuze is te wijzigen via *Cookie-instellingen* in de footer.
- De privacyverklaring past zich automatisch aan (sectie Cookies).

## Gemeten conversies

| Event | Wanneer |
|---|---|
| `phone_click` | Klik op een telefoonnummer (`call_location` = welke knop) |
| `email_click` | Klik op een e-mailadres |
| `whatsapp_click` | Klik op een WhatsApp-link (als die er ooit komt) |
| `generate_lead` | Aanvraag **daadwerkelijk afgeleverd** door de server (niet bij fouten) |
| `quote_request` | Idem, met onderwerp "Offerte" |

In GA4: markeer `generate_lead` en `phone_click` als *belangrijke gebeurtenis* (conversie).
Met GTM: maak triggers op deze custom events en koppel GA4-/Ads-tags.
