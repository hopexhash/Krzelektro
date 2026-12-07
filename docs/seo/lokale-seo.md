# Lokale SEO — plan en benodigde gegevens

## Status

**Bevestigd door de eigenaar (december 2026):** het Trustoo-profiel van "KRZ Elektrotechniek" in Amsterdam is van KRZ.
Daarom staat nu op de site en in de structured data:
- vestigingsplaats **Amsterdam** (footer, contact, `PostalAddress.addressLocality`);
- werkgebied **Noord-Holland** (`areaServed`), en op aanvraag heel Nederland (bevestigd door de eigenaar, december 2026);
- de Trustoo-profiellink (footer "Reviews op Trustoo", `sameAs` in de structured data).

**Nog niet overgenomen**, bewust:
- **Straat en postcode:** de straatnaam uit een zoekresultaat (De Leeuw van Vlaanderenstraat 8) kon niet rechtstreeks
  op Trustoo worden gecontroleerd en de postcode ontbreekt. Bevestig het volledige adres én of het openbaar mag
  (bij een woonadres liever niet tonen; Google Bedrijfsprofiel kan dan een servicegebied zonder adres gebruiken).
- **Lidmaatschap Techniek Nederland:** alleen tonen als dit actueel is (eventueel met lidnummer).
- **Reviewscore (9,5 / 19 reviews):** verandert in de loop van de tijd. Niet als vast getal of `AggregateRating` op
  de eigen site; de link naar Trustoo laat de actuele score zien.

Er zijn bewust **geen plaatspagina's** gemaakt: pagina's per plaats zonder echte lokale inhoud gelden voor Google
als *doorway pages* en kunnen de hele site schaden.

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
