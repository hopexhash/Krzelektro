/**
 * LOSSE PAGINA'S — elektricien, doelgroepen, over ons, werkwijze.
 * Alleen feitelijke, controleerbare inhoud: geen jaartallen, certificaten, klantaantallen,
 * reviews of werkgebieden die niet zijn bevestigd. Teksten mogen [link](/pad) en **vet** bevatten.
 */
import type { Section, Faq } from './types';

export interface Pagina {
  path: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  sections: Section[];
  faq: Faq[];
  /** Dienstpagina's (slugs) om naar te verwijzen */
  services: string[];
  /** Kennisbank-artikelen (slugs) */
  articles: string[];
  /** schema.org type van de pagina */
  pageType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
}

export const paginas: Record<string, Pagina> = {
  elektricien: {
    path: '/elektricien',
    seoTitle: 'Elektricien nodig? Voor woning en bedrijf | KRZ Elektrotechniek',
    metaDescription:
      'Op zoek naar een betrouwbare elektricien? KRZ Elektrotechniek helpt bij installaties, groepenkasten, verlichting, storingen en renovaties. Bel of vraag een offerte aan.',
    eyebrow: 'Elektricien',
    h1: 'Elektricien nodig? KRZ Elektrotechniek helpt u verder',
    intro: [
      'Een elektricien schakelt u in als het om veiligheid gaat: bij een nieuwe aansluiting, een groepenkast die vol zit, een storing die steeds terugkomt of een verbouwing. KRZ Elektrotechniek is uw elektricien voor woningen en bedrijfspanden.',
      'We luisteren eerst naar uw vraag, adviseren eerlijk wat nodig is en voeren het werk daarna vakkundig en netjes uit.',
    ],
    sections: [
      {
        h2: 'Waarvoor schakelt u een elektricien in?',
        body: ['Elektrisch werk vraagt vakkennis. Een elektricien helpt u onder andere bij:'],
        list: [
          'het aanleggen, uitbreiden of aanpassen van een [elektrische installatie](/diensten/elektrische-installaties);',
          'het [vervangen of uitbreiden van een groepenkast](/diensten/groepenkast-vervangen);',
          'het [installeren van verlichting](/diensten/verlichting-installeren), binnen en buiten;',
          'het opsporen en verhelpen van een [storing in de elektra](/diensten/elektra-storing);',
          'het vernieuwen van de elektra bij een [renovatie of verbouwing](/diensten/elektra-renovatie);',
          'overige [elektrotechnische werkzaamheden](/diensten/elektrotechnische-werkzaamheden) en maatwerk.',
        ],
      },
      {
        h2: 'Waarom kiezen voor KRZ Elektrotechniek?',
        items: [
          { h3: 'Eerlijk advies', text: 'U hoort wat nodig is, en wat niet. Zonder onnodige extra’s.' },
          { h3: 'Heldere afspraken', text: 'Vooraf duidelijk wat er gebeurt, wanneer en hoe. Geen verrassingen achteraf.' },
          { h3: 'Eén aanspreekpunt', text: 'Van de eerste vraag tot de oplevering heeft u één vast contactpersoon.' },
          { h3: 'Nette oplevering', text: 'We werken schoon, leggen uit wat er is gedaan en laten de werkplek opgeruimd achter.' },
        ],
        body: [],
      },
      {
        h2: 'Voor particulieren en bedrijven',
        body: [
          'We werken in woningen en in bedrijfspanden. Thuis gaat het vaak om extra stopcontacten, een nieuwe groepenkast, verlichting of een storing. In een bedrijfspand om werkplekken, verlichting, machines of een installatie die meegroeit met uw bedrijf.',
          'Lees meer over onze aanpak voor [particulieren](/elektricien-voor-particulieren) en voor [bedrijven](/elektricien-voor-bedrijven).',
        ],
      },
      {
        h2: 'Zelf doen of een elektricien?',
        body: [
          'Een lamp vervangen of een stekker in het stopcontact steken doet u natuurlijk zelf. Maar werk aan de vaste installatie, zoals leidingen, stopcontacten, schakelaars en de groepenkast, is werk voor een vakman. Een fout kan leiden tot kortsluiting, een elektrische schok of brand.',
          'Twijfelt u? Bel ons gerust, dan denken we met u mee. Lees ook [wat u kunt doen bij kortsluiting](/kennisbank/kortsluiting-wat-te-doen).',
        ],
      },
      {
        h2: 'Zo werken wij',
        body: [
          'U belt of stuurt een aanvraag. We bespreken uw situatie, bekijken waar nodig de bestaande installatie en maken heldere afspraken. Daarna voeren we het werk uit en lopen we het resultaat samen met u door. Lees meer over [onze werkwijze](/werkwijze).',
        ],
      },
    ],
    faq: [
      {
        q: 'Wat doet een elektricien?',
        a: 'Een elektricien legt elektrische installaties aan, past ze aan, onderhoudt ze en lost storingen op. Denk aan groepenkasten, stopcontacten, schakelaars, verlichting en aansluitingen voor apparaten.',
      },
      {
        q: 'Werken jullie voor particulieren en bedrijven?',
        a: 'Ja. We werken in woningen en in bedrijfspanden, voor particulieren en zakelijke opdrachtgevers.',
      },
      {
        q: 'Hoe vraag ik een offerte aan?',
        a: 'Bel ons of stuur een aanvraag via het formulier op deze pagina. We bespreken uw situatie en maken vooraf heldere afspraken.',
      },
    ],
    services: ['elektrische-installaties', 'groepenkast-vervangen', 'elektra-storing'],
    articles: ['groepenkast-vervangen-wanneer', 'kortsluiting-wat-te-doen', 'elektrische-installatie-vervangen'],
  },

  bedrijven: {
    path: '/elektricien-voor-bedrijven',
    seoTitle: 'Elektricien voor bedrijven & bedrijfspanden | KRZ Elektrotechniek',
    metaDescription:
      'Elektrotechniek voor kantoren, winkels en werkplaatsen. KRZ Elektrotechniek denkt mee, plant rond uw bedrijfsvoering en werkt met één vast aanspreekpunt.',
    eyebrow: 'Zakelijk',
    h1: 'Elektrotechniek voor bedrijven',
    intro: [
      'In een bedrijfspand moet de elektra gewoon werken. Uitval kost tijd en geld, en uw medewerkers en klanten moeten veilig zijn. KRZ Elektrotechniek helpt zakelijke opdrachtgevers met installaties, aanpassingen, verlichting en storingen.',
      'We stemmen de werkzaamheden af op uw bedrijfsvoering, zodat u zo min mogelijk hinder heeft.',
    ],
    sections: [
      {
        h2: 'Waarmee wij bedrijven helpen',
        list: [
          'Elektrische installaties in kantoren, winkels, opslagruimtes en werkplaatsen. Zie [elektrische installaties](/diensten/elektrische-installaties).',
          'Groepenkasten uitbreiden of vervangen, bijvoorbeeld bij uitbreiding van het pand. Zie [groepenkast vervangen](/diensten/groepenkast-vervangen).',
          'Verlichting op werkplekken en in bedrijfsruimtes. Zie [verlichting installeren](/diensten/verlichting-installeren).',
          'Aansluiten van apparatuur en machines, en overige [elektrotechnische werkzaamheden](/diensten/elektrotechnische-werkzaamheden).',
          'Storingen opsporen en verhelpen. Zie [storing en reparatie](/diensten/elektra-storing).',
        ],
        body: [],
      },
      {
        h2: 'Wat u van ons kunt verwachten',
        items: [
          { h3: 'Planning rond uw bedrijf', text: 'We bespreken vooraf wanneer het werk het minst hinderlijk is, en werken waar mogelijk in fasen.' },
          { h3: 'Eén vast aanspreekpunt', text: 'Korte lijnen: u weet altijd bij wie u terechtkunt.' },
          { h3: 'Meedenken over de toekomst', text: 'We houden rekening met groei en veranderend gebruik, zodat uw installatie later eenvoudig uit te breiden is.' },
          { h3: 'Duidelijke offerte', text: 'Vooraf helder wat er gebeurt en wat het kost.' },
        ],
        body: [],
      },
      {
        h2: 'Veiligheid op de werkvloer',
        body: [
          'Een veilige elektrische installatie hoort bij een veilige werkomgeving. Periodieke controle helpt om gebreken op tijd te ontdekken. Lees meer over [het belang van onderhoud](/kennisbank/onderhoud-elektrische-installatie) en over [de elektrische installatie van een bedrijfspand](/kennisbank/elektrische-installatie-bedrijfspand).',
        ],
      },
    ],
    faq: [
      {
        q: 'Kunnen jullie buiten openingstijden werken?',
        a: 'Dat bespreken we graag. We stemmen de planning af op uw bedrijfsvoering.',
      },
      {
        q: 'Werken jullie ook voor kleine bedrijven en zzp’ers?',
        a: 'Ja, van een kleine aanpassing in een kantoorruimte tot een grotere klus in een bedrijfspand.',
      },
    ],
    services: ['elektrotechnische-werkzaamheden', 'elektrische-installaties', 'groepenkast-vervangen'],
    articles: ['elektrische-installatie-bedrijfspand', 'onderhoud-elektrische-installatie', 'verschil-1-fase-3-fase'],
  },

  particulieren: {
    path: '/elektricien-voor-particulieren',
    seoTitle: 'Elektricien aan huis voor particulieren | KRZ Elektrotechniek',
    metaDescription:
      'Elektricien aan huis nodig? Extra stopcontacten, een nieuwe groepenkast, verlichting of een storing: KRZ Elektrotechniek helpt u vakkundig en netjes.',
    eyebrow: 'Particulier',
    h1: 'Elektricien aan huis voor particulieren',
    intro: [
      'Of het nu gaat om een paar extra stopcontacten, een groepenkast die vol zit, nieuwe verlichting of een storing: in uw eigen huis wilt u een elektricien die netjes werkt, duidelijk uitlegt en zich aan de afspraken houdt.',
      'KRZ Elektrotechniek helpt particulieren met alle elektrotechnische klussen in en om de woning.',
    ],
    sections: [
      {
        h2: 'Veelvoorkomende klussen in huis',
        list: [
          'Extra stopcontacten, schakelaars of aansluitpunten. Zie [elektrische installaties](/diensten/elektrische-installaties).',
          'Een extra groep voor een inductiekookplaat, wasmachine of droger. Zie [groepenkast vervangen of uitbreiden](/diensten/groepenkast-vervangen).',
          'Spots, hanglampen, dimmers en buitenverlichting. Zie [verlichting installeren](/diensten/verlichting-installeren).',
          'Een groep of aardlekschakelaar die steeds uitslaat. Zie [storing en reparatie](/diensten/elektra-storing).',
          'Nieuwe elektra bij een verbouwing. Zie [elektra renovatie](/diensten/elektra-renovatie).',
        ],
        body: [],
      },
      {
        h2: 'Schoon en zorgvuldig in uw woning',
        body: [
          'We werken in uw huis alsof het ons eigen huis is. We beschermen vloeren en meubels waar nodig, ruimen na afloop op en leggen uit wat we hebben gedaan. Zo weet u precies hoe uw installatie in elkaar zit.',
        ],
      },
      {
        h2: 'Handig om vooraf te weten',
        body: [
          'In onze kennisbank vindt u antwoord op veelgestelde vragen, zoals [wanneer een groepenkast vervangen moet worden](/kennisbank/groepenkast-vervangen-wanneer), [hoe u een overbelaste groep herkent](/kennisbank/overbelaste-groep-herkennen) en [het verschil tussen 1-fase en 3-fase](/kennisbank/verschil-1-fase-3-fase).',
        ],
      },
    ],
    faq: [
      {
        q: 'Moet ik thuis zijn tijdens de werkzaamheden?',
        a: 'Dat spreken we vooraf met u af. Vaak is het handig als u aan het begin en bij de oplevering aanwezig bent.',
      },
      {
        q: 'Staat de stroom de hele dag uit?',
        a: 'Alleen als dat nodig is, bijvoorbeeld bij het vervangen van de groepenkast. We laten u vooraf weten waar u rekening mee moet houden.',
      },
    ],
    services: ['groepenkast-vervangen', 'verlichting-installeren', 'elektra-storing'],
    articles: ['groepenkast-vervangen-wanneer', 'overbelaste-groep-herkennen', 'elektra-bij-renovatie'],
  },

  overOns: {
    path: '/over-ons',
    seoTitle: 'Over KRZ Elektrotechniek | Uw specialist in elektrotechniek',
    metaDescription:
      'Maak kennis met KRZ Elektrotechniek: uw specialist in elektrotechniek voor woningen en bedrijfspanden. Eerlijk advies, heldere afspraken en vakkundig werk.',
    eyebrow: 'Over ons',
    h1: 'Over KRZ Elektrotechniek',
    intro: [
      'KRZ Elektrotechniek is uw specialist in elektrotechniek. We helpen particulieren en bedrijven met elektrische installaties, groepenkasten, verlichting, storingen en renovaties.',
      'Bij ons draait alles om goed, veilig en eerlijk werk. We luisteren eerst, adviseren daarna en voeren pas uit als alles helder is.',
    ],
    sections: [
      {
        h2: 'Waar wij voor staan',
        items: [
          { h3: 'Professioneel vakmanschap', text: 'Zorgvuldig uitgevoerd werk, met aandacht voor detail en een nette afwerking.' },
          { h3: 'Kwaliteit en veiligheid', text: 'Veiligheid staat bij elke klus voorop: voor u, uw woning of pand en onze vakmensen.' },
          { h3: 'Persoonlijk contact', text: 'Eén aanspreekpunt, korte lijnen en heldere afspraken. U weet waar u aan toe bent.' },
          { h3: 'Betrouwbare service', text: 'Wij komen onze afspraken na en houden u op de hoogte, van de eerste vraag tot de oplevering.' },
        ],
        body: [],
      },
      {
        h2: 'Wat wij doen',
        body: [
          'Onze werkzaamheden lopen van een enkele storing tot een complete installatie. Bekijk [al onze diensten](/diensten), of lees meer over ons werk voor [particulieren](/elektricien-voor-particulieren) en [bedrijven](/elektricien-voor-bedrijven).',
        ],
      },
      {
        h2: 'Hoe wij werken',
        body: [
          'Elke klus begint met een goed gesprek. We bekijken uw situatie, maken heldere afspraken en voeren het werk vakkundig uit. Bij de oplevering lopen we alles samen met u door. Lees meer over [onze werkwijze](/werkwijze).',
        ],
      },
    ],
    faq: [],
    services: ['elektrische-installaties', 'groepenkast-vervangen', 'elektra-storing'],
    articles: [],
    pageType: 'AboutPage',
  },

  werkwijze: {
    path: '/werkwijze',
    seoTitle: 'Onze werkwijze: zo werkt KRZ Elektrotechniek',
    metaDescription:
      'Van kennismaking tot oplevering: zo werkt KRZ Elektrotechniek. Heldere afspraken, vakkundige uitvoering en één vast aanspreekpunt. Ook bij storingen.',
    eyebrow: 'Werkwijze',
    h1: 'Onze werkwijze: in vier heldere stappen',
    intro: [
      'U wilt weten waar u aan toe bent. Daarom werken we volgens een vaste, overzichtelijke aanpak: van het eerste gesprek tot de oplevering.',
    ],
    sections: [
      {
        h2: 'Installatie, renovatie en onderhoud',
        items: [
          { h3: '1. Kennismaking', text: 'U belt of stuurt een aanvraag. We bespreken uw situatie en wat u voor ogen heeft.' },
          { h3: '2. Inventarisatie', text: 'We bekijken de bestaande installatie, denken mee over de beste oplossing en maken heldere afspraken.' },
          { h3: '3. Uitvoering', text: 'Vakkundig, veilig en netjes uitgevoerd. U houdt tijdens het werk één vast aanspreekpunt.' },
          { h3: '4. Oplevering', text: 'We lopen het resultaat samen door, leggen uit wat er is gedaan en laten de werkplek schoon achter.' },
        ],
        body: [],
      },
      {
        h2: 'Bij een storing',
        items: [
          { h3: '1. Bel ons', text: 'Vertel kort wat er aan de hand is. We denken direct met u mee.' },
          { h3: '2. Afspraak', text: 'We plannen zo snel mogelijk een moment om langs te komen.' },
          { h3: '3. Oorzaak opsporen', text: 'Met meetapparatuur zoeken we de oorzaak, bijvoorbeeld kortsluiting of een defecte groep.' },
          { h3: '4. Veilig herstellen', text: 'We verhelpen de storing en leggen uit wat er aan de hand was.' },
        ],
        body: [],
        after: [
          'Lees ook [wat u zelf kunt doen bij kortsluiting](/kennisbank/kortsluiting-wat-te-doen) of bekijk onze dienst [storing en reparatie](/diensten/elektra-storing).',
        ],
      },
    ],
    faq: [
      {
        q: 'Krijg ik vooraf een offerte?',
        a: 'Ja. Na de kennismaking en, waar nodig, een kijkje bij de bestaande installatie, weet u vooraf waar u aan toe bent.',
      },
      {
        q: 'Heb ik tijdens de klus één aanspreekpunt?',
        a: 'Ja. U heeft één vast aanspreekpunt, van de eerste vraag tot de oplevering.',
      },
    ],
    services: ['elektrische-installaties', 'elektra-storing', 'elektra-renovatie'],
    articles: ['kortsluiting-wat-te-doen'],
  },
};
