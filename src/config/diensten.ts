/**
 * DIENSTPAGINA'S — inhoud voor /diensten/<slug>
 *
 * Teksten zijn informatief en eerlijk gehouden: geen prijzen, reactietijden,
 * garanties, certificeringen, werkgebieden of klantaantallen. Vul pas aan met
 * zulke gegevens als ze echt kloppen. De slug moet overeenkomen met `services`
 * in content.ts (afbeelding, korte tekst en volgorde komen daar vandaan).
 */

import type { Section } from './types';
export type DienstSection = Section;

export interface Dienst {
  slug: string;
  /** <title> — uniek, ± 50–60 tekens */
  seoTitle: string;
  /** meta description — uniek, ± 140–160 tekens */
  metaDescription: string;
  h1: string;
  intro: string[];
  sections: DienstSection[];
  faq: { q: string; a: string }[];
  /** Gerelateerde diensten (slugs) voor interne links */
  related: string[];
  /** Ondersteunende kennisbank-artikelen (slugs) */
  articles: string[];
}

export const diensten: Dienst[] = [
  {
    slug: 'elektrische-installaties',
    seoTitle: 'Elektrische installatie aanleggen | KRZ Elektrotechniek',
    metaDescription:
      'Elektrische installatie laten aanleggen, uitbreiden of aanpassen? KRZ Elektrotechniek werkt veilig en netjes in woningen en bedrijfspanden. Vraag advies aan.',
    h1: 'Elektrische installaties: aanleg, uitbreiding en aanpassing',
    intro: [
      'Een goede elektrische installatie merkt u niet op: alles werkt gewoon, veilig en zonder gedoe. Daar zorgen wij voor. KRZ Elektrotechniek legt nieuwe installaties aan, breidt bestaande installaties uit en past ze aan wanneer uw situatie verandert.',
      'Of het nu gaat om een paar extra stopcontacten, een nieuwe aansluiting voor de keuken of de complete elektra in een bedrijfspand: we kijken eerst goed naar wat er al is en wat u nodig heeft, en voeren het daarna vakkundig uit.',
    ],
    sections: [
      {
        h2: 'Wat wij voor u doen',
        body: ['Een greep uit de werkzaamheden aan elektrische installaties die wij uitvoeren:'],
        list: [
          'Nieuwe elektrische installaties aanleggen in woningen en bedrijfspanden',
          'Bestaande installaties uitbreiden met extra stopcontacten, schakelaars en aansluitpunten',
          'Aparte aansluitingen voor zware apparaten, zoals een kookplaat, oven of wasdroger',
          'Leidingwerk en bekabeling netjes wegwerken of opnieuw indelen',
          'Installaties aanpassen bij een verbouwing, aanbouw of nieuwe indeling',
        ],
      },
      {
        h2: 'Particulier of zakelijk',
        body: ['We werken voor particulieren en voor zakelijke opdrachtgevers. De aanpak is anders, het uitgangspunt hetzelfde: veilig, overzichtelijk en goed gedocumenteerd werk.'],
        items: [
          {
            h3: 'In en om de woning',
            text: 'Extra stopcontacten in de woonkamer, een nieuwe aansluiting op zolder of de elektra in een aanbouw. We werken schoon, beschermen uw interieur en laten de ruimte netjes achter.',
          },
          {
            h3: 'In bedrijfspanden',
            text: 'Werkplekken, kantoren, opslagruimtes of winkels: we stemmen de werkzaamheden af op uw bedrijfsvoering, zodat u zo min mogelijk last heeft van de uitvoering.',
          },
        ],
      },
      {
        h2: 'Veilig en volgens de geldende normen',
        body: [
          'Een elektrische installatie moet niet alleen vandaag werken, maar ook over jaren nog veilig zijn. Daarom werken we volgens de geldende normen, kiezen we passend materiaal en houden we rekening met de belasting van de installatie. Zo voorkomt u overbelaste groepen en onnodige storingen.',
          'Na afloop lopen we het werk samen met u door en leggen we uit wat er is aangepast, zodat u weet hoe uw installatie in elkaar zit.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kan mijn bestaande installatie worden uitgebreid?',
        a: 'Meestal wel. We bekijken eerst hoe zwaar de bestaande groepen al belast zijn en of er ruimte is in de groepenkast. Is dat niet zo, dan adviseren we wat er nodig is, bijvoorbeeld een extra groep.',
      },
      {
        q: 'Hoeveel stopcontacten mogen er op één groep?',
        a: 'Dat hangt af van wat erop wordt aangesloten. Zware apparaten zoals een kookplaat, oven of wasdroger krijgen bij voorkeur een eigen groep. We kijken per situatie wat veilig en verstandig is.',
      },
      {
        q: 'Werken jullie ook in bedrijfspanden?',
        a: 'Ja. We werken voor particulieren en voor zakelijke opdrachtgevers, en stemmen de planning af op uw situatie.',
      },
    ],
    related: ['groepenkast-vervangen', 'elektra-renovatie', 'verlichting-installeren'],
    articles: ['elektrische-installatie-vervangen', 'verschil-1-fase-3-fase', 'elektrische-installatie-bedrijfspand'],
  },
  {
    slug: 'groepenkast-vervangen',
    seoTitle: 'Groepenkast vervangen of uitbreiden | KRZ Elektrotechniek',
    metaDescription:
      'Groepenkast vervangen, uitbreiden of een extra groep nodig? KRZ Elektrotechniek zorgt voor een veilige, overzichtelijke meterkast. Bel of vraag een offerte aan.',
    h1: 'Groepenkast vervangen of uitbreiden',
    intro: [
      'De groepenkast is het hart van uw elektrische installatie. Is uw groepenkast verouderd, vol, of slaat er regelmatig iets door? Dan is het tijd om ernaar te laten kijken.',
      'KRZ Elektrotechniek vervangt en breidt groepenkasten uit, en deelt ze overzichtelijk in. Netjes bekabeld, duidelijk gelabeld en afgestemd op wat u in huis of in uw pand gebruikt.',
    ],
    sections: [
      {
        h2: 'Wanneer is een nieuwe groepenkast verstandig?',
        body: ['Een paar signalen dat uw groepenkast aandacht nodig heeft:'],
        list: [
          'Er zitten nog oude schroefzekeringen in de kast',
          'Er is geen of te weinig aardlekbeveiliging aanwezig',
          'Groepen slaan regelmatig door of zijn zwaar belast',
          'Er is geen ruimte meer voor een extra groep',
          'U gaat verbouwen of zwaardere apparaten gebruiken, zoals inductie koken',
        ],
      },
      {
        h2: 'Vervangen, uitbreiden of opnieuw indelen',
        body: ['Niet elke situatie vraagt om een complete nieuwe kast. We kijken eerst wat er nodig is.'],
        items: [
          {
            h3: 'Groepenkast vervangen',
            text: 'Een verouderde kast vervangen we door een moderne groepenkast met passende aardlekbeveiliging. We sluiten de bestaande groepen opnieuw aan en zorgen voor een duidelijke indeling.',
          },
          {
            h3: 'Groepenkast uitbreiden',
            text: 'Is er nog ruimte, dan kunnen we de kast uitbreiden met extra groepen, bijvoorbeeld voor de keuken, een wasmachine of een aanbouw.',
          },
          {
            h3: 'Overzichtelijk indelen',
            text: 'Een rommelige kast maakt storingen zoeken lastig. We ordenen de bekabeling en labelen elke groep, zodat u altijd weet welke schakelaar bij welke ruimte hoort.',
          },
        ],
      },
      {
        h2: 'Hoe gaat het in zijn werk?',
        body: [
          'We beginnen met een inventarisatie van de bestaande installatie. Daarna hoort u wat er nodig is en maken we heldere afspraken. Tijdens het vervangen staat de stroom tijdelijk uit; we laten u vooraf weten waar u rekening mee moet houden.',
          'Na afloop controleren we de installatie en lopen we de nieuwe indeling met u door.',
        ],
      },
    ],
    faq: [
      {
        q: 'Hoe weet ik of mijn groepenkast vervangen moet worden?',
        a: 'Oude schroefzekeringen, weinig of geen aardlekbeveiliging, groepen die vaak doorslaan of een volle kast zijn duidelijke signalen. Twijfelt u? Bel ons, dan denken we met u mee.',
      },
      {
        q: 'Heb ik een extra groep nodig voor inductie koken?',
        a: 'Een inductiekookplaat vraagt vaak een zwaardere of aparte aansluiting. We bekijken uw groepenkast en adviseren wat er nodig is.',
      },
      {
        q: 'Staat de stroom lang uit tijdens het vervangen?',
        a: 'Tijdens het vervangen staat de stroom een deel van de dag uit. Hoe lang precies hangt af van de situatie; dat bespreken we vooraf met u.',
      },
    ],
    related: ['elektrische-installaties', 'elektra-storing', 'elektra-renovatie'],
    articles: ['groepenkast-vervangen-wanneer', 'kosten-groepenkast-vervangen', 'overbelaste-groep-herkennen', 'verschil-1-fase-3-fase'],
  },
  {
    slug: 'verlichting-installeren',
    seoTitle: 'Verlichting installeren, binnen & buiten | KRZ Elektrotechniek',
    metaDescription:
      'Binnen- of buitenverlichting laten aanleggen? KRZ Elektrotechniek installeert functionele, sfeervolle en energiezuinige verlichting voor woning en bedrijf.',
    h1: 'Verlichting installeren, binnen en buiten',
    intro: [
      'Goede verlichting maakt een ruimte prettiger, veiliger en praktischer. KRZ Elektrotechniek installeert verlichting die past bij de ruimte en bij hoe u die gebruikt.',
      'Van spots in de keuken en sfeerverlichting in de woonkamer tot buitenverlichting langs de gevel of in de tuin: we denken mee over de plaatsing en zorgen voor een nette, veilige aansluiting.',
    ],
    sections: [
      {
        h2: 'Verlichting voor elke ruimte',
        body: ['Wij installeren onder andere:'],
        list: [
          'Inbouwspots en plafondverlichting',
          'Hanglampen, bijvoorbeeld boven een keukeneiland of eettafel',
          'Energiezuinige LED-verlichting',
          'Dimbare verlichting en extra schakelpunten',
          'Buitenverlichting aan de gevel, bij de voordeur of in de tuin',
          'Verlichting in bedrijfsruimtes, kantoren en werkplaatsen',
        ],
      },
      {
        h2: 'Functioneel en sfeervol',
        body: ['Een goed lichtplan combineert verschillende soorten licht.'],
        items: [
          { h3: 'Werklicht', text: 'Voldoende licht waar u werkt of kookt: helder, gelijkmatig en zonder schaduw op het werkblad.' },
          { h3: 'Sfeerlicht', text: 'Zachter, dimbaar licht voor de woonkamer of slaapkamer, zodat u de sfeer zelf kunt bepalen.' },
          { h3: 'Buitenlicht', text: 'Verlichting bij de entree, het pad of de tuin voor veiligheid en uitstraling. Buiten gebruiken we materiaal dat geschikt is voor vocht en weer.' },
        ],
      },
      {
        h2: 'Energiezuinig verlichten',
        body: [
          'LED-verlichting gebruikt minder stroom en gaat lang mee. Bij het vervangen of uitbreiden van verlichting adviseren we over passende armaturen, lichtkleur en dimmers die goed samenwerken met LED.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kunnen jullie bestaande verlichting vervangen door LED?',
        a: 'Ja. We kijken of de bestaande armaturen en dimmers geschikt zijn voor LED en adviseren wat er vervangen moet worden.',
      },
      {
        q: 'Leggen jullie ook buitenverlichting aan?',
        a: 'Ja, bijvoorbeeld aan de gevel, bij de voordeur of in de tuin. We gebruiken daarvoor materiaal dat geschikt is voor buiten.',
      },
      {
        q: 'Kan ik extra schakelaars of een dimmer laten plaatsen?',
        a: 'Dat kan. We bekijken of de bestaande bedrading geschikt is en plaatsen de schakelaars of dimmers op de plek die voor u het handigst is.',
      },
    ],
    related: ['elektrische-installaties', 'elektra-renovatie', 'elektrotechnische-werkzaamheden'],
    articles: ['elektra-bij-renovatie', 'elektrische-installatie-vervangen'],
  },
  {
    slug: 'elektra-storing',
    seoTitle: 'Elektra storing & reparatie | KRZ Elektrotechniek',
    metaDescription:
      'Valt de stroom uit of slaat de aardlekschakelaar steeds door? KRZ Elektrotechniek zoekt de oorzaak van de storing en lost het veilig op. Bel ons direct.',
    h1: 'Elektra storing opsporen en repareren',
    intro: [
      'Een storing in de elektra komt altijd ongelegen. Slaat een groep steeds door, valt de aardlekschakelaar eruit of werkt een deel van uw woning of pand niet meer? KRZ Elektrotechniek zoekt de oorzaak en lost het veilig op.',
      'Daarnaast kunt u bij ons terecht voor onderhoud en controle van uw installatie, zodat storingen minder kans krijgen.',
    ],
    sections: [
      {
        h2: 'Veelvoorkomende storingen',
        body: ['Storingen waarbij wij u kunnen helpen zijn bijvoorbeeld:'],
        list: [
          'Een aardlekschakelaar die steeds doorslaat',
          'Een groep die uitvalt zodra een bepaald apparaat aangaat',
          'Kortsluiting of sluiting naar aarde',
          'Stopcontacten of verlichting die niet (meer) werken',
          'Overbelaste groepen',
        ],
      },
      {
        h2: 'Wat kunt u zelf al doen?',
        body: [
          'Veiligheid gaat voor. Kom niet aan beschadigde, warme of verbrande onderdelen en schakel bij twijfel de betreffende groep uit. Haal apparaten op die groep uit het stopcontact en kijk of de groep daarna weer aan blijft. Lukt dat niet, of vertrouwt u het niet? Bel ons.',
        ],
      },
      {
        h2: 'Zo pakken wij een storing aan',
        body: ['We werken stap voor stap, zodat we de echte oorzaak vinden en niet alleen het symptoom.'],
        items: [
          { h3: '1. Bel ons', text: 'Vertel kort wat er aan de hand is. We denken direct met u mee.' },
          { h3: '2. Oorzaak opsporen', text: 'Met meetapparatuur sporen we de oorzaak op, bijvoorbeeld een defect apparaat, vocht of een beschadigde leiding.' },
          { h3: '3. Veilig herstellen', text: 'We verhelpen de storing en leggen uit wat er aan de hand was en hoe u het in de toekomst kunt voorkomen.' },
        ],
      },
      {
        h2: 'Onderhoud en controle',
        body: [
          'Een installatie die jaren meegaat, verdient af en toe aandacht. We controleren uw installatie op zichtbare gebreken, overbelasting en verouderde onderdelen, en adviseren wat er eventueel verbeterd kan worden.',
        ],
      },
    ],
    faq: [
      {
        q: 'Waarom slaat mijn aardlekschakelaar steeds door?',
        a: 'Vaak is een defect apparaat, vocht of een beschadigde leiding de oorzaak. Probeer apparaten op die groep los te koppelen. Blijft het probleem, dan sporen wij de oorzaak op met meetapparatuur.',
      },
      {
        q: 'Is een storing gevaarlijk?',
        a: 'Dat kan. Ruikt u een brandlucht, ziet u schroeiplekken of voelt iets warm aan? Schakel de groep uit, kom er niet aan en neem contact op.',
      },
      {
        q: 'Doen jullie ook periodiek onderhoud?',
        a: 'Ja, we kunnen uw installatie controleren op gebreken en verouderde onderdelen, en adviseren wat er verbeterd kan worden.',
      },
    ],
    related: ['groepenkast-vervangen', 'elektrische-installaties', 'elektrotechnische-werkzaamheden'],
    articles: ['kortsluiting-wat-te-doen', 'overbelaste-groep-herkennen', 'onderhoud-elektrische-installatie'],
  },
  {
    slug: 'elektra-renovatie',
    seoTitle: 'Elektra renovatie bij verbouwing | KRZ Elektrotechniek',
    metaDescription:
      'Gaat u verbouwen of renoveren? KRZ Elektrotechniek vernieuwt de elektra: leidingwerk, groepen, stopcontacten en schakelmateriaal. Vraag vrijblijvend advies.',
    h1: 'Elektra renovatie bij verbouwing en renovatie',
    intro: [
      'Een verbouwing of renovatie is hét moment om de elektra onder handen te nemen. De muren zijn toch open, de indeling verandert en vaak komen er nieuwe apparaten bij.',
      'KRZ Elektrotechniek vernieuwt de elektrische installatie van leidingwerk tot schakelmateriaal, afgestemd op hoe u de ruimte straks gaat gebruiken.',
    ],
    sections: [
      {
        h2: 'Wat komt er kijken bij elektra renoveren?',
        body: ['Bij een renovatie kijken we naar de hele installatie. Denk aan:'],
        list: [
          'Verouderd leidingwerk en bedrading vervangen',
          'Stopcontacten en schakelaars verplaatsen of toevoegen',
          'Nieuwe aansluitingen voor keuken, badkamer of werkruimte',
          'De groepenkast aanpassen aan de nieuwe situatie',
          'Nieuw schakelmateriaal en verlichtingspunten',
        ],
      },
      {
        h2: 'Op tijd betrekken bespaart werk',
        body: [
          'Hoe eerder we in de planning meedenken, hoe beter. Leidingen en dozen kunnen dan worden aangelegd voordat er gestuct of betegeld wordt. Dat voorkomt hak- en breekwerk achteraf en levert een nettere afwerking op.',
        ],
        items: [
          { h3: 'Samen plannen', text: 'We bespreken de nieuwe indeling: waar komen stopcontacten, schakelaars en verlichting, en welke apparaten wilt u aansluiten?' },
          { h3: 'Afstemmen met andere vakmensen', text: 'Bij een verbouwing werken vaak meerdere partijen. We stemmen onze werkzaamheden af, zodat alles in de juiste volgorde gebeurt.' },
        ],
      },
      {
        h2: 'Voor woningen en bedrijfspanden',
        body: [
          'Of het nu gaat om een woning, een appartement of een bedrijfsruimte: we zorgen dat de vernieuwde installatie veilig is, past bij het gebruik en netjes is afgewerkt.',
        ],
      },
    ],
    faq: [
      {
        q: 'Wanneer moet ik jullie inschakelen bij een verbouwing?',
        a: 'Zo vroeg mogelijk, het liefst voordat er gestuct of betegeld wordt. Dan kunnen leidingen netjes worden weggewerkt.',
      },
      {
        q: 'Moet bij een renovatie de hele installatie vervangen worden?',
        a: 'Niet altijd. We bekijken de staat van de bestaande installatie en adviseren wat vervangen moet worden en wat kan blijven.',
      },
      {
        q: 'Passen jullie ook de groepenkast aan?',
        a: 'Ja. Bij een renovatie is vaak een extra groep of een aangepaste indeling nodig. Dat nemen we mee in het plan.',
      },
    ],
    related: ['groepenkast-vervangen', 'elektrische-installaties', 'verlichting-installeren'],
    articles: ['elektra-bij-renovatie', 'elektrische-installatie-vervangen', 'groepenkast-vervangen-wanneer'],
  },
  {
    slug: 'elektrotechnische-werkzaamheden',
    seoTitle: 'Elektrotechnische werkzaamheden | KRZ Elektrotechniek',
    metaDescription:
      'Een elektrotechnisch vraagstuk of maatwerk nodig? KRZ Elektrotechniek denkt mee en voert technische werkzaamheden uit voor particulieren en bedrijven.',
    h1: 'Elektrotechnische werkzaamheden en maatwerk',
    intro: [
      'Niet elke klus past in een vast hokje. Heeft u een technisch vraagstuk of een situatie die om maatwerk vraagt? KRZ Elektrotechniek denkt mee en zoekt een oplossing die veilig en praktisch is.',
      'We werken voor particulieren en zakelijke opdrachtgevers, van een losse aanpassing tot een groter project.',
    ],
    sections: [
      {
        h2: 'Waarvoor kunt u ons inschakelen?',
        body: ['Een paar voorbeelden van elektrotechnische werkzaamheden:'],
        list: [
          'Aansluiten van apparatuur en machines',
          'Aanpassingen aan bestaande installaties',
          'Elektrotechnisch werk in bedrijfsruimtes en werkplaatsen',
          'Advies bij een technisch vraagstuk of een nieuwe situatie',
          'Klussen die net buiten de standaard vallen',
        ],
      },
      {
        h2: 'Meedenken vanaf het begin',
        body: [
          'Bij maatwerk begint alles met een goed gesprek. We bekijken de situatie, stellen de juiste vragen en leggen uit welke mogelijkheden er zijn. Pas daarna maken we heldere afspraken over de uitvoering.',
        ],
        items: [
          { h3: 'Voor particulieren', text: 'Een specifieke wens in huis of een klus waar u zelf niet uitkomt: we kijken graag met u mee.' },
          { h3: 'Voor bedrijven', text: 'Elektrotechnische ondersteuning die aansluit op uw bedrijfsvoering, met één vast aanspreekpunt.' },
        ],
      },
    ],
    faq: [
      {
        q: 'Mijn klus staat er niet tussen. Kunnen jullie helpen?',
        a: 'Neem gerust contact op. We bespreken uw situatie en zeggen eerlijk of we u kunnen helpen.',
      },
      {
        q: 'Werken jullie ook voor bedrijven?',
        a: 'Ja, we werken voor particulieren en voor zakelijke opdrachtgevers.',
      },
    ],
    related: ['elektrische-installaties', 'elektra-storing', 'groepenkast-vervangen'],
    articles: ['elektrische-installatie-bedrijfspand', 'onderhoud-elektrische-installatie'],
  },
];

export const dienstBySlug = (slug: string) => diensten.find((d) => d.slug === slug);
