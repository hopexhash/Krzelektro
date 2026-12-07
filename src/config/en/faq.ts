/** General FAQ (English) — same facts as ../faq.ts: no prices, guarantees, response times or certificates. */
import { services } from './content';
import { site } from '../site';

const list = services.map((s) => s.title.toLowerCase());
const servicesText = `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`;

export const faq = [
  {
    q: `What work does ${site.name} carry out?`,
    a: `Among other things: ${servicesText}. Is your job not listed? Feel free to get in touch and we will look at what is possible.`,
  },
  {
    q: 'Can you help me in English?',
    a: 'Yes. You can call us, send a request in English and discuss your job in English.',
  },
  {
    q: 'Who do you work for?',
    a: 'For homeowners, tenants and business clients: in homes and in commercial premises.',
  },
  {
    q: 'How do I request a quote?',
    a: `Call us on ${site.phoneDisplay} or send a request using the form. We discuss your situation and make clear agreements in advance.`,
  },
  {
    q: 'How much does a job cost?',
    a: 'That depends on the work involved. After an initial conversation, and a look at the existing installation where needed, you know in advance where you stand.',
  },
  {
    q: 'What should I do in case of an electrical fault?',
    a: 'Do not touch damaged or hot parts and, if in doubt, switch off the affected circuit. Then call us: we will think along with you straight away and schedule a time to trace the cause.',
  },
  {
    q: 'Will I have one point of contact during the job?',
    a: 'Yes. You have one fixed point of contact, from your first question to completion.',
  },
];
