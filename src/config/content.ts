/**
 * Inhoud van de website. Teksten zijn bewust feitelijk gehouden: er worden
 * geen jaartallen, aantallen klanten, certificeringen of garanties geclaimd.
 *
 * ⚠️ DIENSTEN — CONTROLEREN
 * De onderstaande diensten zijn veelvoorkomende werkzaamheden voor een
 * elektrotechnisch bedrijf. Er was geen bestaande bedrijfsinformatie
 * beschikbaar om ze te bevestigen. Verwijder of wijzig wat KRZ niet uitvoert
 * (zet `enabled: false`) vóór livegang.
 */
import woningAvond from '../assets/images/elektrische-installatie-woning.jpg';
import groepenkastDetail from '../assets/images/groepenkast-installatieautomaten.jpg';
import groepenkastBekabeling from '../assets/images/groepenkast-bekabeling.jpg';
import verlichtingKeuken from '../assets/images/verlichting-installeren-keuken.jpg';
import elektricienMeterkast from '../assets/images/elektricien-storing.jpg';
import renovatieRuimte from '../assets/images/elektra-renovatie-woning.jpg';
import bouwplaats from '../assets/images/elektrotechnische-werkzaamheden-bouwplaats.jpg';

export const services = [
  {
    slug: 'elektrische-installaties',
    enabled: true,
    title: 'Elektrische installaties',
    short: 'Aanleg, uitbreiding en aanpassing van elektrische installaties in woningen en bedrijfspanden.',
    image: woningAvond,
    alt: 'Moderne woning in de avond met warme binnen- en buitenverlichting',
    position: '50% 55%',
  },
  {
    slug: 'groepenkast-vervangen',
    enabled: true,
    title: 'Groepenkast vervangen',
    short: 'Vervangen, uitbreiden of overzichtelijk indelen van uw groepenkast, netjes en volgens de geldende normen.',
    image: groepenkastDetail,
    alt: 'Close-up van een nette groepenkast met installatieautomaten en bekabeling',
    position: '50% 50%',
  },
  {
    slug: 'verlichting-installeren',
    enabled: true,
    title: 'Verlichting installeren',
    short: 'Binnen- en buitenverlichting die past bij de ruimte: functioneel, sfeervol en energiezuinig.',
    image: verlichtingKeuken,
    alt: 'Lichte keuken met hanglampen boven het kookeiland',
    position: '50% 40%',
  },
  {
    slug: 'elektra-storing',
    enabled: true,
    title: 'Storing & reparatie',
    short: 'Valt de stroom uit of slaat een groep steeds door? Wij zoeken de oorzaak en lossen het op.',
    image: groepenkastBekabeling,
    alt: 'Professioneel bekabelde groepenkast met overzichtelijk gelabelde installatieautomaten',
    position: '50% 45%',
  },
  {
    slug: 'elektra-renovatie',
    enabled: true,
    title: 'Elektra renovatie',
    short: 'Elektra vernieuwen bij een verbouwing of renovatie, van leidingwerk tot schakelmateriaal.',
    image: renovatieRuimte,
    alt: 'Lichte, gerenoveerde kamer met houten vloer en grote ramen',
    position: '50% 60%',
  },
  {
    slug: 'elektrotechnische-werkzaamheden',
    enabled: true,
    title: 'Elektrotechnische werkzaamheden',
    short: 'Technische vraagstukken en maatwerk voor particulieren en zakelijke opdrachtgevers.',
    image: bouwplaats,
    alt: 'Technici aan het werk op een bouwplaats met kabels en installatiemateriaal',
    position: '50% 50%',
  },
].filter((s) => s.enabled);

export const trustItems = [
  {
    icon: 'craft',
    title: 'Professioneel vakmanschap',
    text: 'Zorgvuldig uitgevoerd werk, met aandacht voor detail en een nette afwerking.',
  },
  {
    icon: 'shield',
    title: 'Kwaliteit en veiligheid',
    text: 'Veiligheid staat bij elke klus voorop: voor u, uw woning of pand en onze vakmensen.',
  },
  {
    icon: 'chat',
    title: 'Persoonlijk contact',
    text: 'Eén aanspreekpunt, korte lijnen en heldere afspraken. U weet waar u aan toe bent.',
  },
  {
    icon: 'check',
    title: 'Betrouwbare service',
    text: 'Wij komen onze afspraken na en houden u op de hoogte, van de eerste vraag tot de oplevering.',
  },
] as const;

export const steps = [
  {
    nr: '01',
    title: 'Kennismaking',
    text: 'U belt of stuurt een aanvraag. We bespreken uw situatie en wat u voor ogen heeft.',
  },
  {
    nr: '02',
    title: 'Inventarisatie',
    text: 'We bekijken de bestaande installatie, denken mee over de beste oplossing en maken heldere afspraken.',
  },
  {
    nr: '03',
    title: 'Uitvoering',
    text: 'Vakkundig, veilig en netjes uitgevoerd. U houdt tijdens het werk één vast aanspreekpunt.',
  },
  {
    nr: '04',
    title: 'Oplevering',
    text: 'We lopen het resultaat samen door, leggen uit wat er is gedaan en laten de werkplek schoon achter.',
  },
] as const;

/** Werkwijze bij een storing (algemeen; geen beloftes over reactietijd of bereikbaarheid). */
export const repairSteps = [
  { nr: '01', title: 'Bel ons', text: 'Vertel kort wat er aan de hand is. We denken direct met u mee.' },
  { nr: '02', title: 'Afspraak', text: 'We plannen zo snel mogelijk een moment om langs te komen.' },
  { nr: '03', title: 'Oorzaak opsporen', text: 'Met meetapparatuur zoeken we de oorzaak, bijvoorbeeld kortsluiting of een defecte groep.' },
  { nr: '04', title: 'Veilig herstellen', text: 'We verhelpen de storing en leggen uit wat er aan de hand was.' },
] as const;

export const images = {
  groepenkastBekabeling,
  /** Brede foto tussen diensten en 'Over ons' */
  elektricienMeterkast,
};

/**
 * PROJECTEN — portfolio
 * Alleen ECHTE, door KRZ uitgevoerde projecten met eigen foto's toevoegen.
 * Zolang deze lijst leeg is, wordt de projectensectie niet getoond.
 * Voorbeeld:
 *   import project1 from '../assets/images/projecten/groepenkast-utrecht.jpg';
 *   { title: 'Nieuwe groepenkast', place: 'Utrecht', type: 'Groepenkast', image: project1,
 *     alt: 'Nieuw geplaatste groepenkast met aardlekautomaten' },
 */
export const projects: {
  title: string;
  place?: string;
  type?: string;
  image: ImageMetadata;
  alt: string;
}[] = [];
