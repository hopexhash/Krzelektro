/**
 * KENNISBANK — informatieve artikelen (/kennisbank/<slug>)
 *
 * Doel: vragen beantwoorden die mensen echt aan Google stellen, en van daaruit naar de
 * passende dienstpagina verwijzen. Regels voor deze teksten:
 *  - geen prijzen, reactietijden, garanties of certificeringen van KRZ;
 *  - geen verzonnen normen of wettelijke plichten: technische uitleg blijft algemeen en
 *    verwijst bij twijfel naar vakkundig advies;
 *  - links in de tekst: [linktekst](/pad).
 * Datums in ISO-formaat (JJJJ-MM-DD). Werk `updated` bij als een artikel inhoudelijk wijzigt.
 */
import type { Section, Faq } from './types';

export interface Artikel {
  slug: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  /** Korte omschrijving voor overzichten */
  summary: string;
  intro: string[];
  sections: Section[];
  faq: Faq[];
  /** Dienstpagina's (slugs) waar dit artikel naar verwijst */
  services: string[];
  published: string;
  updated: string;
}

const D = '2026-12-07';

export const artikelen: Artikel[] = [
  {
    slug: 'groepenkast-vervangen-wanneer',
    seoTitle: 'Wanneer moet u een groepenkast vervangen? | KRZ Elektrotechniek',
    metaDescription:
      'Schroefzekeringen, te weinig aardlekbeveiliging of een volle kast? Lees aan welke signalen u ziet dat uw groepenkast vervangen of uitgebreid moet worden.',
    h1: 'Wanneer moet u een groepenkast vervangen?',
    summary: 'De signalen dat uw groepenkast aan vervanging of uitbreiding toe is, en wat u dan het beste kunt doen.',
    intro: [
      'De groepenkast verdeelt de stroom in uw woning of pand over verschillende groepen en beveiligt die groepen. Een groepenkast gaat lang mee, maar de manier waarop we stroom gebruiken is in de loop der jaren flink veranderd. Een kast die vroeger ruim voldoende was, kan vandaag tekortschieten.',
      'In dit artikel leest u aan welke signalen u herkent dat uw groepenkast aandacht nodig heeft, en wanneer vervangen of uitbreiden verstandig is.',
    ],
    sections: [
      {
        h2: 'Signalen dat uw groepenkast aan vervanging toe is',
        body: ['Er is geen vaste leeftijd waarop een groepenkast vervangen moet worden. Let vooral op deze signalen:'],
        list: [
          '**Er zitten nog schroefzekeringen (smeltpatronen) in de kast.** Dit wijst op een oudere installatie. Moderne kasten werken met installatieautomaten die u na het uitschakelen eenvoudig weer aanzet.',
          '**Er is geen of maar één aardlekschakelaar.** Een aardlekschakelaar schakelt de stroom uit bij een lekstroom, bijvoorbeeld als iemand een spanningvoerend deel aanraakt. In oudere kasten ontbreekt die beveiliging soms helemaal of is er één voor alle groepen.',
          '**Groepen slaan regelmatig door.** Dat kan wijzen op overbelasting of een defect. Lees meer over [een overbelaste groep herkennen](/kennisbank/overbelaste-groep-herkennen).',
          '**De kast zit vol.** Wilt u een extra groep, bijvoorbeeld voor een inductiekookplaat of een aanbouw, en is er geen ruimte meer? Dan is uitbreiden of vervangen nodig.',
          '**Zichtbare schade.** Verkleuringen, schroeiplekken, een brandlucht of onderdelen die warm aanvoelen zijn altijd een reden om direct een vakman te laten kijken.',
        ],
      },
      {
        h2: 'Vervangen of uitbreiden?',
        body: [
          'Niet elke situatie vraagt om een complete nieuwe groepenkast. Is de bestaande kast in goede staat en is er nog ruimte, dan kan uitbreiden met een extra groep volstaan. Zijn de kast en de beveiliging verouderd, dan is vervangen meestal de beste keuze: u krijgt dan in één keer een overzichtelijke kast met passende aardlekbeveiliging.',
          'Een bestaande installatie hoeft niet automatisch aan de nieuwste eisen te voldoen. Wordt er iets gewijzigd of toegevoegd, dan moet dat nieuwe deel wel volgens de geldende normen worden uitgevoerd. Een elektricien beoordeelt wat er in uw situatie nodig is.',
        ],
      },
      {
        h2: 'Goede momenten om de groepenkast te vervangen',
        body: ['Sommige momenten lenen zich extra goed om de groepenkast aan te pakken:'],
        list: [
          'Bij een verbouwing of [elektra renovatie](/diensten/elektra-renovatie), wanneer de indeling toch verandert.',
          'Bij de aanschaf van zware apparaten, zoals een inductiekookplaat.',
          'Na de aankoop van een (oudere) woning, zodat u weet waar u aan toe bent.',
          'Als u regelmatig last heeft van storingen.',
        ],
      },
      {
        h2: 'Hoe gaat het vervangen in zijn werk?',
        body: [
          'Eerst wordt de bestaande installatie bekeken: hoeveel groepen zijn er, hoe zwaar worden ze belast en welke beveiliging is aanwezig. Daarna volgt een advies over de nieuwe indeling. Tijdens het vervangen staat de stroom een deel van de dag uit. Na afloop wordt de installatie gecontroleerd en krijgt elke groep een duidelijk label.',
          'Wilt u weten wat er in uw situatie nodig is? Lees meer over [groepenkast vervangen of uitbreiden](/diensten/groepenkast-vervangen) of [vraag direct advies aan](#contact).',
        ],
      },
    ],
    faq: [
      {
        q: 'Mag ik zelf mijn groepenkast vervangen?',
        a: 'Werken in de groepenkast is werken aan spanningvoerende onderdelen en vraagt vakkennis. Laat dit altijd door een elektricien uitvoeren, ook voor uw eigen veiligheid.',
      },
      {
        q: 'Hoe lang duurt het vervangen van een groepenkast?',
        a: 'In een gemiddelde woning is het meestal binnen een dag gebeurd. De precieze duur hangt af van de staat van de bestaande installatie en het aantal groepen.',
      },
    ],
    services: ['groepenkast-vervangen', 'elektra-renovatie'],
    published: D,
    updated: D,
  },
  {
    slug: 'kosten-groepenkast-vervangen',
    seoTitle: 'Wat kost een groepenkast vervangen? De kostenfactoren | KRZ',
    metaDescription:
      'Wat bepaalt de prijs van een nieuwe groepenkast? Lees welke factoren de kosten beïnvloeden en hoe u een eerlijke, vergelijkbare offerte krijgt.',
    h1: 'Wat kost het vervangen van een groepenkast?',
    summary: 'Welke factoren de prijs van een nieuwe groepenkast bepalen, en waar u op let bij een offerte.',
    intro: [
      'Een van de eerste vragen bij een nieuwe groepenkast is: wat gaat het kosten? Een vast bedrag is lastig te noemen, omdat elke installatie anders is. Wel kunnen we uitleggen welke factoren de prijs bepalen, zodat u offertes goed kunt beoordelen.',
    ],
    sections: [
      {
        h2: 'Deze factoren bepalen de prijs',
        body: ['De kosten voor het vervangen van een groepenkast hangen vooral af van:'],
        list: [
          '**Het aantal groepen.** Meer groepen betekent meer materiaal en meer aansluitwerk.',
          '**Het aantal aardlekschakelaars of aardlekautomaten.** De gekozen beveiliging bepaalt voor een belangrijk deel de materiaalkosten.',
          '**1-fase of 3-fase.** Een 3-fase groepenkast is groter en uitgebreider. Lees meer over [het verschil tussen 1-fase en 3-fase](/kennisbank/verschil-1-fase-3-fase).',
          '**Extra groepen.** Bijvoorbeeld een aparte groep voor een kookplaat, wasmachine of aanbouw.',
          '**De staat van de bestaande installatie.** Moeten er leidingen of bedrading worden vervangen, dan komt daar werk bij.',
          '**Bereikbaarheid en afwerking.** Een krappe of lastig bereikbare meterkast kan meer tijd kosten.',
        ],
      },
      {
        h2: 'Zo krijgt u een eerlijke offerte',
        body: [
          'Een betrouwbare offerte is gebaseerd op uw situatie, niet op een standaardbedrag. Vraag daarom altijd om een offerte waarin duidelijk staat:',
        ],
        list: [
          'hoeveel groepen en welke beveiliging de nieuwe kast krijgt;',
          'welke extra groepen of aanpassingen zijn inbegrepen;',
          'of het opnieuw aansluiten en labelen van de groepen is inbegrepen;',
          'wat er gebeurt als tijdens het werk extra gebreken worden ontdekt.',
        ],
        after: [
          'Zo kunt u offertes goed met elkaar vergelijken en komt u achteraf niet voor verrassingen te staan.',
        ],
      },
      {
        h2: 'Goedkoop is niet altijd voordelig',
        body: [
          'Een groepenkast gaat jarenlang mee en beschermt uw woning of pand. Kies daarom niet alleen op prijs, maar ook op een duidelijke uitleg, nette uitvoering en een indeling die past bij uw huidige en toekomstige gebruik. Een extra groep die u nu meeneemt, is later vaak lastiger toe te voegen.',
          'Wilt u weten wat een nieuwe groepenkast in uw situatie kost? [Vraag een offerte aan](#contact) of lees meer over [groepenkast vervangen](/diensten/groepenkast-vervangen).',
        ],
      },
    ],
    faq: [
      {
        q: 'Waarom noemen jullie geen vaste prijs?',
        a: 'Omdat elke installatie anders is. Het aantal groepen, de beveiliging en de staat van de bestaande installatie bepalen de prijs. Na een korte inventarisatie weet u vooraf waar u aan toe bent.',
      },
      {
        q: 'Is uitbreiden goedkoper dan vervangen?',
        a: 'Vaak wel, als de bestaande kast in goede staat is en er ruimte is. Is de kast verouderd, dan is vervangen op de lange termijn meestal de betere keuze.',
      },
    ],
    services: ['groepenkast-vervangen'],
    published: D,
    updated: D,
  },
  {
    slug: 'elektrische-installatie-vervangen',
    seoTitle: 'Wanneer is een elektrische installatie aan vervanging toe? | KRZ',
    metaDescription:
      'Oude bedrading, geen randaarde of regelmatig storingen? Herken de signalen dat uw elektrische installatie (gedeeltelijk) vervangen moet worden.',
    h1: 'Wanneer is een elektrische installatie aan vervanging toe?',
    summary: 'Signalen dat uw elektrische installatie verouderd is, en wanneer gedeeltelijk of volledig vervangen verstandig is.',
    intro: [
      'Een elektrische installatie gaat lang mee, maar niet eeuwig. Isolatie veroudert, verbindingen kunnen loskomen en het stroomverbruik in huis is flink toegenomen. Een verouderde installatie geeft niet altijd direct problemen, maar kan wel minder veilig zijn.',
    ],
    sections: [
      {
        h2: 'Signalen van een verouderde installatie',
        body: ['Herkent u een of meer van deze punten? Laat uw installatie dan controleren:'],
        list: [
          'Stopcontacten zonder randaarde in ruimtes waar dat wel wordt verwacht, zoals de keuken of badkamer.',
          'Bedrading met oude, brosse of stoffen isolatie.',
          'Schakelaars of stopcontacten die warm worden, verkleuren of knetteren.',
          'Lampen die flikkeren zonder dat de lamp zelf defect is.',
          'Een groepenkast met schroefzekeringen of zonder aardlekbeveiliging. Lees meer over [wanneer u een groepenkast vervangt](/kennisbank/groepenkast-vervangen-wanneer).',
          'Regelmatig storingen of groepen die doorslaan.',
        ],
      },
      {
        h2: 'Gedeeltelijk of volledig vervangen?',
        body: [
          'Lang niet altijd hoeft de hele installatie te worden vernieuwd. Vaak is het verstandig om eerst te laten beoordelen wat de staat van de installatie is. Daarna kunt u kiezen voor gerichte verbeteringen, zoals het vervangen van de groepenkast of van bepaalde leidingen, of voor een complete vernieuwing.',
          'Gaat u verbouwen? Dan is dat het ideale moment om de installatie aan te pakken, omdat leidingen dan netjes kunnen worden weggewerkt. Lees meer over [elektra bij een renovatie](/kennisbank/elektra-bij-renovatie).',
        ],
      },
      {
        h2: 'Waarom niet wachten tot het misgaat?',
        body: [
          'Een verouderde installatie is niet per definitie gevaarlijk, maar het risico op storingen en oververhitting neemt toe naarmate onderdelen ouder worden en zwaarder worden belast. Door tijdig te laten kijken, voorkomt u ongemak en weet u zeker dat uw installatie past bij hoe u nu stroom gebruikt.',
          'Wilt u uw installatie laten beoordelen of vernieuwen? Bekijk onze dienst [elektrische installaties](/diensten/elektrische-installaties) of [neem contact op](#contact).',
        ],
      },
    ],
    faq: [
      {
        q: 'Hoe oud mag een elektrische installatie zijn?',
        a: 'Er is geen vaste maximumleeftijd. De staat van de installatie en het gebruik zijn bepalend. Bij twijfel of bij een oudere woning is een controle verstandig.',
      },
      {
        q: 'Moet een oude installatie aan de nieuwste normen voldoen?',
        a: 'Een bestaande installatie hoeft niet automatisch te worden aangepast als de normen veranderen. Nieuwe of gewijzigde delen moeten wel volgens de geldende normen worden aangelegd.',
      },
    ],
    services: ['elektrische-installaties', 'elektra-renovatie'],
    published: D,
    updated: D,
  },
  {
    slug: 'kortsluiting-wat-te-doen',
    seoTitle: 'Kortsluiting in huis: wat moet u doen? | KRZ Elektrotechniek',
    metaDescription:
      'Valt de stroom uit door kortsluiting? Lees stap voor stap wat u veilig zelf kunt doen, wanneer u moet stoppen en wanneer u een elektricien belt.',
    h1: 'Wat moet u doen bij kortsluiting?',
    summary: 'Stap voor stap: wat u veilig zelf kunt doen bij kortsluiting, en wanneer u een elektricien inschakelt.',
    intro: [
      'Een harde klik, het licht gaat uit en in de groepenkast staat een schakelaar omlaag: grote kans dat er sprake is van kortsluiting of een andere storing. Schrik niet. De beveiliging in de groepenkast doet precies waarvoor ze bedoeld is. Wel is het belangrijk om daarna veilig te handelen.',
    ],
    sections: [
      {
        h2: 'Wat is kortsluiting?',
        body: [
          'Bij kortsluiting maken spanningvoerende geleiders direct contact met elkaar, zonder dat er een apparaat tussen zit. Daardoor loopt er in een fractie van een seconde een zeer grote stroom. De installatieautomaat in de groepenkast schakelt de groep dan uit om oververhitting en brand te voorkomen.',
          'Kortsluiting is iets anders dan een aardlekstoring. Schakelt de aardlekschakelaar uit, dan is er waarschijnlijk stroom ‘weggelekt’, bijvoorbeeld door vocht of een defect apparaat.',
        ],
      },
      {
        h2: 'Stappenplan bij kortsluiting',
        body: ['Ziet en ruikt u niets bijzonders, dan kunt u de oorzaak vaak zelf veilig opsporen:'],
        items: [
          { h3: '1. Controleer op gevaar', text: 'Ruikt u een brandlucht, ziet u rook of schroeiplekken, of voelt iets heet aan? Laat de groep uit, kom nergens aan en bel een elektricien. Bij rook of vuur belt u 112.' },
          { h3: '2. Koppel apparaten los', text: 'Haal de stekkers van de apparaten op de getroffen groep uit het stopcontact. Doe ook de lampen op die groep uit.' },
          { h3: '3. Zet de groep weer aan', text: 'Zet de installatieautomaat in de groepenkast weer omhoog. Blijft hij aan, dan zit de oorzaak waarschijnlijk in een van de apparaten.' },
          { h3: '4. Sluit apparaten één voor één aan', text: 'Sluit de apparaten één voor één weer aan. Slaat de groep uit bij een bepaald apparaat, dan heeft u de boosdoener gevonden. Gebruik dat apparaat niet meer.' },
        ],
        after: [
          'Slaat de groep direct weer uit, ook zonder aangesloten apparaten? Dan zit de oorzaak mogelijk in de vaste installatie, zoals een leiding, schakelaar of stopcontact. Probeer het dan niet steeds opnieuw, maar schakel een elektricien in.',
        ],
      },
      {
        h2: 'Wanneer belt u een elektricien?',
        list: [
          'De groep slaat direct opnieuw uit, ook zonder apparaten.',
          'U ruikt een brandlucht of ziet schroeiplekken.',
          'Een stopcontact, schakelaar of de groepenkast voelt warm aan.',
          'De storing komt steeds terug.',
        ],
        body: [],
        after: [
          'Een elektricien spoort met meetapparatuur de oorzaak op en herstelt die veilig. Lees meer over [storing en reparatie](/diensten/elektra-storing) of bel ons direct.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is kortsluiting gevaarlijk?',
        a: 'Kortsluiting kan leiden tot oververhitting en in het ergste geval brand. De beveiliging in de groepenkast voorkomt dat meestal. Neem signalen zoals een brandlucht of schroeiplekken altijd serieus.',
      },
      {
        q: 'Wat is het verschil tussen kortsluiting en overbelasting?',
        a: 'Bij kortsluiting loopt er plotseling een zeer grote stroom door direct contact tussen geleiders. Bij overbelasting gebruiken de apparaten samen meer stroom dan de groep aankan. Beide laten de installatieautomaat uitschakelen.',
      },
    ],
    services: ['elektra-storing'],
    published: D,
    updated: D,
  },
  {
    slug: 'overbelaste-groep-herkennen',
    seoTitle: 'Overbelaste groep of groepenkast herkennen | KRZ Elektrotechniek',
    metaDescription:
      'Slaat een groep uit zodra de wasmachine en waterkoker tegelijk aan staan? Zo herkent u overbelasting en zo voorkomt u het.',
    h1: 'Hoe herkent u een overbelaste groep of groepenkast?',
    summary: 'De signalen van overbelasting, het verschil met een aardlekstoring en hoe u het voorkomt.',
    intro: [
      'Steeds meer apparaten in huis gebruiken veel stroom: inductiekookplaten, wasdrogers, vaatwassers en airfryers. Staan er te veel van die apparaten op dezelfde groep, dan raakt die groep overbelast. Gelukkig is dat goed te herkennen en meestal eenvoudig op te lossen.',
    ],
    sections: [
      {
        h2: 'Signalen van overbelasting',
        body: [],
        list: [
          'Een groep slaat uit als meerdere zware apparaten tegelijk aan staan, bijvoorbeeld de wasmachine en de waterkoker.',
          'De groep blijft wel aan als u die apparaten na elkaar gebruikt.',
          'Stekkers, contactdozen of verlengsnoeren worden warm.',
          'U gebruikt veel verdeeldozen en verlengsnoeren om alles aan te sluiten.',
        ],
      },
      {
        h2: 'Overbelasting of aardlekstoring?',
        body: [
          'Kijk in de groepenkast welke schakelaar is uitgeschakeld. Staat een **installatieautomaat** (de schakelaar van één groep) omlaag, dan is overbelasting of kortsluiting de meest waarschijnlijke oorzaak. Is de **aardlekschakelaar** uitgeschakeld, dan gaat het eerder om een lekstroom, bijvoorbeeld door vocht of een defect apparaat.',
          'Twijfelt u, of slaat de groep ook uit zonder dat er zware apparaten aan staan? Lees dan [wat u kunt doen bij kortsluiting](/kennisbank/kortsluiting-wat-te-doen).',
        ],
      },
      {
        h2: 'Zo voorkomt u overbelasting',
        list: [
          'Verdeel zware apparaten over verschillende groepen.',
          'Gebruik niet te veel verdeeldozen achter elkaar.',
          'Laat voor zware apparaten, zoals een kookplaat of wasdroger, een aparte groep aanleggen.',
          'Is de groepenkast vol? Dan kan [uitbreiden of vervangen](/diensten/groepenkast-vervangen) nodig zijn.',
        ],
        body: [],
        after: [
          'Overbelasting is meer dan een ongemak: kabels die langdurig te zwaar worden belast, worden warm. Neem het daarom serieus en laat bij terugkerende problemen een elektricien kijken.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kan ik zelf een extra groep aanleggen?',
        a: 'Een extra groep aanleggen is werk in de groepenkast en hoort door een elektricien te worden gedaan.',
      },
      {
        q: 'Hoeveel apparaten mogen er op één groep?',
        a: 'Dat hangt af van het vermogen van de apparaten en de groep. Zware apparaten krijgen bij voorkeur een eigen groep. Een elektricien kan uw situatie beoordelen.',
      },
    ],
    services: ['groepenkast-vervangen', 'elektra-storing'],
    published: D,
    updated: D,
  },
  {
    slug: 'verschil-1-fase-3-fase',
    seoTitle: 'Verschil tussen 1-fase en 3-fase aansluiting | KRZ Elektrotechniek',
    metaDescription:
      'Wat is het verschil tussen een 1-fase en een 3-fase aansluiting, wanneer heeft u 3-fase nodig en hoe ziet u welke aansluiting u heeft? Helder uitgelegd.',
    h1: 'Wat is het verschil tussen 1-fase en 3-fase?',
    summary: 'Helder uitgelegd: 1-fase en 3-fase, wanneer u 3-fase nodig heeft en hoe u ziet wat u heeft.',
    intro: [
      'Bij een nieuwe kookplaat, een verbouwing of een nieuwe groepenkast valt al snel de vraag: heeft u een 1-fase of een 3-fase aansluiting? Het verschil bepaalt hoeveel vermogen u tegelijk kunt gebruiken.',
    ],
    sections: [
      {
        h2: 'Wat betekent 1-fase en 3-fase?',
        body: [
          'Bij een **1-fase aansluiting** komt de stroom via één fase uw woning binnen. Tussen fase en nul staat een spanning van 230 volt. Veel woningen hebben deze aansluiting.',
          'Bij een **3-fase aansluiting** komt de stroom via drie fasen binnen. Elke fase levert 230 volt ten opzichte van de nul, en tussen twee fasen staat 400 volt. Doordat de belasting over drie fasen wordt verdeeld, kunt u in totaal meer vermogen tegelijk gebruiken.',
        ],
      },
      {
        h2: 'Wanneer heeft u 3-fase nodig?',
        body: ['Een 3-fase aansluiting is vooral interessant als u veel vermogen tegelijk gebruikt, bijvoorbeeld bij:'],
        list: [
          'een zware inductiekookplaat;',
          'meerdere zware apparaten die tegelijk draaien;',
          'machines of installaties in een werkplaats of bedrijfspand.',
        ],
        after: [
          'Ook met 3-fase in de meterkast is uw groepenkast niet automatisch geschikt voor elke toepassing. De indeling van de groepen moet passen bij wat u wilt aansluiten.',
        ],
      },
      {
        h2: 'Hoe ziet u welke aansluiting u heeft?',
        body: [
          'Kijk naar de hoofdschakelaar of de aansluiting in de meterkast. Bij een 3-fase aansluiting ziet u meestal drie zekeringen of een driepolige hoofdschakelaar, en vaak staat de aansluitwaarde vermeld (bijvoorbeeld 3x25A). Bij 1-fase is dat er één (bijvoorbeeld 1x35A). Twijfelt u? Een elektricien kan het snel voor u vaststellen.',
        ],
      },
      {
        h2: 'Overstappen van 1-fase naar 3-fase',
        body: [
          'De aansluiting op het elektriciteitsnet zelf wordt verzwaard of aangepast door de netbeheerder in uw regio. Daarnaast moet de groepenkast in uw woning of pand geschikt zijn voor 3-fase. Lees meer over [groepenkast vervangen of uitbreiden](/diensten/groepenkast-vervangen), of [vraag advies aan](#contact) over uw situatie.',
        ],
      },
    ],
    faq: [
      {
        q: 'Heb ik 3-fase nodig voor een inductiekookplaat?',
        a: 'Niet altijd. Er zijn kookplaten die op 1-fase werken, maar zware modellen vragen vaak om een zwaardere of aparte aansluiting. Kijk in de handleiding van de kookplaat en laat bij twijfel advies geven.',
      },
      {
        q: 'Wie regelt een zwaardere aansluiting?',
        a: 'De aansluiting op het net wordt aangevraagd bij de netbeheerder in uw regio. Een elektricien zorgt ervoor dat de installatie in uw woning of pand daarop is aangepast.',
      },
    ],
    services: ['groepenkast-vervangen', 'elektrische-installaties'],
    published: D,
    updated: D,
  },
  {
    slug: 'elektra-bij-renovatie',
    seoTitle: 'Elektra bij een renovatie: waar let u op? | KRZ Elektrotechniek',
    metaDescription:
      'Gaat u verbouwen? Lees waar u op let bij de elektra: planning, stopcontacten, verlichting, groepen en het juiste moment om de elektricien in te schakelen.',
    h1: 'Waar moet u op letten bij elektra tijdens een renovatie?',
    summary: 'Een praktische checklist voor de elektra bij een verbouwing of renovatie.',
    intro: [
      'Een verbouwing is hét moment om de elektra goed te regelen. Muren en plafonds liggen open, de indeling verandert en u bepaalt opnieuw waar u wat nodig heeft. Wie hier vooraf goed over nadenkt, voorkomt later hak- en breekwerk en verlengsnoeren door het hele huis.',
    ],
    sections: [
      {
        h2: 'Begin op tijd',
        body: [
          'Betrek de elektricien vroeg in de planning, het liefst voordat er gestuct of betegeld wordt. Leidingen en inbouwdozen kunnen dan netjes in de muur of het plafond worden weggewerkt. Achteraf is dat lastiger, duurder en minder mooi.',
        ],
      },
      {
        h2: 'Checklist per ruimte',
        body: ['Loop per ruimte deze vragen langs:'],
        list: [
          '**Stopcontacten:** waar komen bureau, bed, tv en keukenapparaten? Plan liever een paar stopcontacten te veel dan te weinig.',
          '**Schakelaars:** wilt u de verlichting vanaf meerdere plekken bedienen, bijvoorbeeld onder en boven aan de trap?',
          '**Verlichting:** waar komen spots, hanglampen of wandlampen, en wilt u kunnen dimmen? Lees meer over [verlichting installeren](/diensten/verlichting-installeren).',
          '**Zware apparaten:** kookplaat, oven, vaatwasser, wasmachine en droger krijgen bij voorkeur een eigen groep.',
          '**Buiten:** denk aan buitenverlichting en een buitenstopcontact.',
        ],
      },
      {
        h2: 'Vergeet de groepenkast niet',
        body: [
          'Meer stopcontacten en zwaardere apparaten betekenen vaak dat de groepenkast moet worden uitgebreid of vervangen. Neem dat mee in de planning. Lees [wanneer een groepenkast vervangen moet worden](/kennisbank/groepenkast-vervangen-wanneer).',
        ],
      },
      {
        h2: 'Afstemmen met andere vakmensen',
        body: [
          'Bij een renovatie werken vaak meerdere partijen. Een goede volgorde voorkomt dubbel werk: eerst het leidingwerk, dan het stucwerk of de tegels, en pas daarna het afmonteren van schakelaars, stopcontacten en verlichting.',
          'Bekijk onze dienst [elektra renovatie](/diensten/elektra-renovatie) of [vraag advies aan](#contact) voor uw verbouwing.',
        ],
      },
    ],
    faq: [
      {
        q: 'Wanneer schakel ik de elektricien in bij een verbouwing?',
        a: 'Zo vroeg mogelijk, in elk geval voordat er gestuct of betegeld wordt.',
      },
      {
        q: 'Moet de hele installatie vernieuwd worden bij een renovatie?',
        a: 'Niet altijd. Dat hangt af van de staat van de bestaande installatie en de wijzigingen die u plant.',
      },
    ],
    services: ['elektra-renovatie', 'verlichting-installeren'],
    published: D,
    updated: D,
  },
  {
    slug: 'onderhoud-elektrische-installatie',
    seoTitle: 'Waarom onderhoud aan uw elektrische installatie loont | KRZ',
    metaDescription:
      'Waarom is periodieke controle van een elektrische installatie verstandig, voor woningen én bedrijfspanden? Lees wat er wordt gecontroleerd en wat het oplevert.',
    h1: 'Waarom is onderhoud van elektrische installaties belangrijk?',
    summary: 'Wat periodieke controle van een elektrische installatie oplevert, voor woningen en voor bedrijven.',
    intro: [
      'Een elektrische installatie zit grotendeels uit het zicht. Zolang alles werkt, denken we er weinig over na. Toch kunnen er in de loop der jaren gebreken ontstaan: verbindingen raken los, isolatie veroudert en de belasting neemt toe. Periodieke controle helpt om problemen te vinden voordat ze tot storingen of gevaarlijke situaties leiden.',
    ],
    sections: [
      {
        h2: 'Wat levert controle op?',
        list: [
          'Minder kans op storingen en onverwachte uitval.',
          'Gebreken worden gevonden voordat ze tot oververhitting of schade leiden.',
          'Inzicht in de staat van uw installatie, zodat u vervanging kunt plannen.',
          'Een installatie die past bij hoe u nu stroom gebruikt.',
        ],
        body: [],
      },
      {
        h2: 'Waar wordt op gelet?',
        body: ['Bij een controle wordt onder andere gekeken naar:'],
        list: [
          'de staat van de groepenkast en de beveiliging;',
          'de werking van de aardlekbeveiliging;',
          'zichtbare gebreken aan leidingen, schakelaars en stopcontacten;',
          'tekenen van overbelasting of oververhitting.',
        ],
      },
      {
        h2: 'Voor bedrijven',
        body: [
          'Voor bedrijfspanden is een veilige elektrische installatie extra belangrijk: er werken mensen, er staat apparatuur en uitval kost geld. Werkgevers zijn verantwoordelijk voor een veilige werkomgeving, en daar hoort een veilige elektrische installatie bij. Welke inspecties in uw situatie verplicht of verstandig zijn, kan afhangen van uw branche en uw verzekeraar. Laat u daarover goed informeren.',
          'Lees meer over [elektrotechniek voor bedrijven](/elektricien-voor-bedrijven).',
        ],
      },
      {
        h2: 'Onderhoud laten uitvoeren',
        body: [
          'Wilt u uw installatie laten controleren, of heeft u last van terugkerende storingen? Bekijk onze dienst [storing en reparatie](/diensten/elektra-storing) of [neem contact op](#contact).',
        ],
      },
    ],
    faq: [
      {
        q: 'Hoe vaak moet een elektrische installatie gecontroleerd worden?',
        a: 'Voor woningen is er geen vaste termijn. Bij een oudere installatie, na een verbouwing of bij terugkerende storingen is een controle verstandig. Voor bedrijven kan dit afhangen van de branche en de eisen van de verzekeraar.',
      },
    ],
    services: ['elektra-storing', 'elektrische-installaties'],
    published: D,
    updated: D,
  },
  {
    slug: 'elektrische-installatie-bedrijfspand',
    seoTitle: 'Elektrische installatie voor een bedrijfspand | KRZ Elektrotechniek',
    metaDescription:
      'Waar let u op bij de elektrische installatie van een kantoor, winkel of werkplaats? Lees over capaciteit, groepen, verlichting en planning.',
    h1: 'Welke elektrische installatie heeft een bedrijfspand nodig?',
    summary: 'Waar u op let bij de elektrische installatie van een kantoor, winkel of werkplaats.',
    intro: [
      'Een bedrijfspand stelt andere eisen aan de elektrische installatie dan een woning. Er staat vaak meer apparatuur, er werken meer mensen en uitval heeft direct gevolgen voor uw bedrijfsvoering. Een goed doordachte installatie voorkomt problemen en groeit mee met uw bedrijf.',
    ],
    sections: [
      {
        h2: 'Begin bij het gebruik',
        body: ['De juiste installatie begint met de vraag hoe het pand wordt gebruikt:'],
        list: [
          'Welke apparatuur en machines worden er gebruikt, en hoeveel vermogen vragen ze?',
          'Hoeveel werkplekken zijn er, en waar komen ze?',
          'Welke ruimtes zijn er: kantoor, opslag, werkplaats, kantine of winkel?',
          'Verwacht u te groeien of de indeling later te wijzigen?',
        ],
      },
      {
        h2: 'Belangrijke aandachtspunten',
        items: [
          { h3: 'Capaciteit en aansluiting', text: 'Bij zware apparatuur of machines is vaak een 3-fase aansluiting nodig. Lees meer over [het verschil tussen 1-fase en 3-fase](/kennisbank/verschil-1-fase-3-fase).' },
          { h3: 'Groepenindeling', text: 'Een logische verdeling over groepen voorkomt dat één storing het hele pand stillegt. Kritische apparatuur krijgt bij voorkeur een eigen groep.' },
          { h3: 'Verlichting', text: 'Goede verlichting op werkplekken is belangrijk voor comfort en veiligheid. Energiezuinige LED-verlichting beperkt het verbruik.' },
          { h3: 'Uitbreidbaarheid', text: 'Houd ruimte in de groepenkast voor toekomstige uitbreiding. Dat is later vaak eenvoudiger en goedkoper.' },
        ],
        body: [],
      },
      {
        h2: 'Planning zonder stilstand',
        body: [
          'Werkzaamheden in een bedrijfspand vragen om goede afstemming. Denk aan werken buiten openingstijden of in fasen, zodat uw bedrijf zo veel mogelijk door kan draaien.',
          'Lees meer over [elektrotechniek voor bedrijven](/elektricien-voor-bedrijven) of [vraag advies aan](#contact) voor uw pand.',
        ],
      },
    ],
    faq: [
      {
        q: 'Heeft elk bedrijfspand een 3-fase aansluiting nodig?',
        a: 'Nee. Dat hangt af van het vermogen dat u gebruikt. Voor kantoren volstaat vaak minder dan voor een werkplaats met machines.',
      },
      {
        q: 'Kunnen de werkzaamheden buiten openingstijden?',
        a: 'Dat bespreken we graag. We stemmen de planning af op uw bedrijfsvoering.',
      },
    ],
    services: ['elektrotechnische-werkzaamheden', 'elektrische-installaties'],
    published: D,
    updated: D,
  },
];

export const artikelBySlug = (slug: string) => artikelen.find((a) => a.slug === slug);
