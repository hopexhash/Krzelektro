# Lokale SEO — plan en benodigde gegevens

## Status

De website bevat **geen** adres, werkgebied of openingstijden, omdat deze niet zijn bevestigd.
Er zijn bewust **geen plaatspagina's** gemaakt: pagina's per plaats zonder echte lokale inhoud gelden voor Google
als *doorway pages* en kunnen de hele site schaden.

Bij online onderzoek is een vermelding gevonden op Trustoo van "krz elektrotechniek" in Amsterdam
(De Leeuw van Vlaanderenstraat 8, lid van Techniek Nederland, 9,5 uit 19 beoordelingen). **Niet geverifieerd** of dit
hetzelfde bedrijf is; daarom niet overgenomen op de site.

## Wat er nodig is (src/config/site.ts)

| Veld | Effect |
|---|---|
| `address` (straat, postcode, plaats) — alleen als het een openbaar adres mag zijn | Footer, contact, `PostalAddress` in structured data |
| `areaServed` — alleen plaatsen waar KRZ echt werkt | Werkgebied-blok op de homepage, `areaServed` in schema |
| `hoursSpec` + `hours` | Openingstijden in footer en schema |
| `geo`, `mapsUrl` | Kaartlink en coördinaten in schema |
| `email`, `kvk` | Contact, footer, privacyverklaring |
| `socials` | `sameAs` in schema (o.a. Google Bedrijfsprofiel, Trustoo, Werkspot als die van KRZ zijn) |

## Plaatspagina's — alleen als ze echt iets toevoegen

Maak alleen een pagina "Elektricien in [plaats]" als u daar **regelmatig werkt** én er unieke inhoud is:
echte projecten in die plaats (met foto's), specifieke situaties (bv. veel oude woningen met verouderde
groepenkasten), reviews van klanten uit die plaats. Liever 2–3 sterke pagina's dan 30 dunne.

## Google Bedrijfsprofiel (grootste hefboom voor Google Maps)

1. Claim/maak het profiel op business.google.com met **exact** dezelfde naam en hetzelfde telefoonnummer als de site.
2. Categorie: *Elektricien* (primair), eventueel *Elektrotechnisch installatiebedrijf*.
3. Servicegebied instellen (zonder bezoekadres mag het adres verborgen blijven).
4. Website: `https://krzelektrotechniek.nl`, afspraak-/offertelink: `https://krzelektrotechniek.nl/contact`.
5. Diensten toevoegen die overeenkomen met de dienstpagina's.
6. Echte projectfoto's uploaden (bus, groepenkasten, opleveringen).
7. Klanten na een klus vragen om een review. **Nooit** reviews kopen of zelf schrijven.
8. Zet daarna de profiel-URL in `site.mapsUrl` en `site.socials`.

## Reviews op de website

Alleen echte reviews met bron (Google, Trustoo). Geen sterren of `AggregateRating` in de structured data voor eigen
reviews op de eigen site: dat staat Google niet toe voor LocalBusiness en levert geen sterren op.
