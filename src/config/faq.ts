/**
 * VEELGESTELDE VRAGEN — bewerkbaar.
 * Alleen antwoorden die kloppen met wat elders op de site staat: geen prijzen,
 * garanties, reactietijden of certificaten. Pas aan of vul aan zodra bekend.
 */
import { services } from './content';
import { site } from './site';

const list = services.map((s) => s.title.toLowerCase());
const servicesText = `${list.slice(0, -1).join(', ')} en ${list[list.length - 1]}`;

export const faq = [
  {
    q: `Welke werkzaamheden voert ${site.name} uit?`,
    a: `Onder andere ${servicesText}. Staat uw klus er niet tussen? Neem gerust contact op, dan kijken we samen wat mogelijk is.`,
  },
  {
    q: 'Voor wie werken jullie?',
    a: 'Voor particulieren en zakelijke opdrachtgevers: in woningen en in bedrijfspanden.',
  },
  {
    q: 'Hoe vraag ik een offerte aan?',
    a: `Bel ons op ${site.phoneDisplay} of stuur een aanvraag via het formulier. We bespreken uw situatie en maken vooraf heldere afspraken.`,
  },
  {
    q: 'Wat kost een klus?',
    a: 'Dat hangt af van de werkzaamheden. Na een eerste gesprek, en waar nodig een kijkje bij de bestaande installatie, weet u vooraf waar u aan toe bent.',
  },
  {
    q: 'Wat doe ik bij een storing?',
    a: 'Kom niet aan beschadigde of warme onderdelen en schakel bij twijfel de betreffende groep uit. Bel ons daarna: we denken direct met u mee en plannen een moment om de oorzaak op te sporen.',
  },
  {
    q: 'Heb ik tijdens de klus één aanspreekpunt?',
    a: 'Ja. U heeft één vast aanspreekpunt, van de eerste vraag tot de oplevering.',
  },
];
