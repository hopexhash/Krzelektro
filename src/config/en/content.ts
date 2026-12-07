/**
 * English content — same structure and facts as ../content.ts (no extra claims).
 * `id` = the Dutch slug, so both languages stay linked.
 */
import woningAvond from '../../assets/images/elektrische-installatie-woning.jpg';
import groepenkastDetail from '../../assets/images/groepenkast-installatieautomaten.jpg';
import groepenkastBekabeling from '../../assets/images/groepenkast-bekabeling.jpg';
import verlichtingKeuken from '../../assets/images/verlichting-installeren-keuken.jpg';
import renovatieRuimte from '../../assets/images/elektra-renovatie-woning.jpg';
import bouwplaats from '../../assets/images/elektrotechnische-werkzaamheden-bouwplaats.jpg';
import { SERVICE_SLUGS } from '../../i18n';

const s = (id: string) => ({ id, slug: SERVICE_SLUGS[id] });

export const services = [
  {
    ...s('elektrische-installaties'),
    enabled: true,
    title: 'Electrical installations',
    short: 'Installing, extending and adapting electrical installations in homes and commercial premises.',
    image: woningAvond,
    alt: 'Modern house in the evening with warm indoor and outdoor lighting',
    position: '50% 55%',
  },
  {
    ...s('groepenkast-vervangen'),
    enabled: true,
    title: 'Electrical panel replacement',
    short: 'Replacing, extending or reorganising your fuse box (groepenkast), neatly and in line with current standards.',
    image: groepenkastDetail,
    alt: 'Close-up of a tidy electrical panel with circuit breakers and wiring',
    position: '50% 50%',
  },
  {
    ...s('verlichting-installeren'),
    enabled: true,
    title: 'Lighting installation',
    short: 'Indoor and outdoor lighting that suits the space: practical, atmospheric and energy-efficient.',
    image: verlichtingKeuken,
    alt: 'Bright kitchen with pendant lights above the kitchen island',
    position: '50% 40%',
  },
  {
    ...s('elektra-storing'),
    enabled: true,
    title: 'Electrical faults & repairs',
    short: 'Power keeps cutting out or a circuit keeps tripping? We find the cause and fix it.',
    image: groepenkastBekabeling,
    alt: 'Professionally wired electrical panel with clearly labelled circuit breakers',
    position: '50% 45%',
  },
  {
    ...s('elektra-renovatie'),
    enabled: true,
    title: 'Electrical renovation',
    short: 'Renewing the electrics during a renovation or remodel, from wiring to switches and sockets.',
    image: renovatieRuimte,
    alt: 'Bright, renovated room with a wooden floor and large windows',
    position: '50% 60%',
  },
  {
    ...s('elektrotechnische-werkzaamheden'),
    enabled: true,
    title: 'Custom electrical work',
    short: 'Technical challenges and bespoke electrical work for homeowners and business clients.',
    image: bouwplaats,
    alt: 'Technicians at work on a building site with cables and installation materials',
    position: '50% 50%',
  },
].filter((x) => x.enabled);

export const trustItems = [
  { icon: 'craft', title: 'Professional craftsmanship', text: 'Carefully executed work, with attention to detail and a clean finish.' },
  { icon: 'shield', title: 'Quality and safety', text: 'Safety comes first on every job: for you, your home or premises and our electricians.' },
  { icon: 'chat', title: 'Personal contact', text: 'One point of contact, short lines and clear agreements. You always know where you stand.' },
  { icon: 'check', title: 'Reliable service', text: 'We keep our promises and keep you informed, from your first question to completion.' },
] as const;

export const steps = [
  { nr: '01', title: 'Introduction', text: 'You call or send a request. We discuss your situation and what you have in mind.' },
  { nr: '02', title: 'Assessment', text: 'We look at the existing installation, suggest the best solution and make clear agreements.' },
  { nr: '03', title: 'Execution', text: 'Skilled, safe and tidy work. You have one fixed point of contact throughout.' },
  { nr: '04', title: 'Handover', text: 'We go through the result together, explain what was done and leave the workplace clean.' },
] as const;

export const repairSteps = [
  { nr: '01', title: 'Call us', text: 'Briefly tell us what is going on. We will think along with you straight away.' },
  { nr: '02', title: 'Appointment', text: 'We schedule a visit as soon as possible.' },
  { nr: '03', title: 'Find the cause', text: 'Using measuring equipment, we trace the cause, such as a short circuit or a faulty circuit.' },
  { nr: '04', title: 'Safe repair', text: 'We fix the fault and explain what was wrong.' },
] as const;
