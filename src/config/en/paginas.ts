/**
 * STANDALONE PAGES (English) — electrician, audiences, about us, how we work.
 * English version of ../paginas.ts. Factual, verifiable content only: no years,
 * certificates, customer numbers, reviews or unconfirmed service areas.
 * Text may contain [link](/path) and **bold**.
 */
import type { Pagina } from '../paginas';

export const paginas: Record<string, Pagina> = {
  elektricien: {
    path: '/en/electrician',
    seoTitle: 'English-Speaking Electrician in Amsterdam | KRZ Elektrotechniek',
    metaDescription:
      'Looking for a reliable electrician in Amsterdam who speaks English? KRZ Elektrotechniek helps with installations, fuse boxes, lighting, faults and renovations.',
    eyebrow: 'Electrician',
    h1: 'Need an electrician in Amsterdam? KRZ Elektrotechniek can help',
    intro: [
      'You call in an electrician when safety is at stake: for a new connection, a fuse box that is full, a fault that keeps coming back or a renovation. KRZ Elektrotechniek, based in Amsterdam, is your electrician for homes and commercial premises, and we are happy to help you in English.',
      'We listen to your question first, give you honest advice about what is needed, and then carry out the work professionally and tidily.',
    ],
    sections: [
      {
        h2: 'What do you need an electrician for?',
        body: ['Electrical work requires expertise. An electrician can help you with, among other things:'],
        list: [
          'installing, extending or altering an [electrical installation](/en/services/electrical-installations);',
          '[replacing or extending a fuse box](/en/services/electrical-panel-replacement) (groepenkast);',
          '[installing lighting](/en/services/lighting-installation), indoors and outdoors;',
          'tracing and fixing an [electrical fault](/en/services/electrical-repairs);',
          'renewing the electrics during a [renovation or refurbishment](/en/services/electrical-renovation);',
          'other [electrical engineering work](/en/services/custom-electrical-work) and custom jobs.',
        ],
      },
      {
        h2: 'Why choose KRZ Elektrotechniek?',
        items: [
          { h3: 'Honest advice', text: 'You hear what is needed, and what is not. No unnecessary extras.' },
          { h3: 'Clear agreements', text: 'It is clear in advance what will happen, when and how. No surprises afterwards.' },
          { h3: 'One point of contact', text: 'From your first question to completion, you have one dedicated contact person.' },
          { h3: 'Tidy handover', text: 'We work cleanly, explain what has been done and leave the work area tidy.' },
        ],
        body: [],
      },
      {
        h2: 'For homes and businesses',
        body: [
          'We work in homes and in commercial premises. At home, it is often about extra sockets, a new fuse box, lighting or a fault. In commercial premises, it is about workstations, lighting, machinery or an installation that grows with your business.',
          'Read more about our approach for [homeowners and tenants](/en/residential-electrician) and for [businesses](/en/commercial-electrician).',
        ],
      },
      {
        h2: 'DIY or call an electrician?',
        body: [
          'Changing a light bulb or plugging something in is of course something you do yourself. But work on the fixed installation, such as cables, sockets, switches and the fuse box, is a job for a professional. A mistake can lead to a short circuit, an electric shock or a fire.',
          'Not sure? Feel free to call us and we will help you think it through. Also read [what to do if you have a short circuit](/en/guides/short-circuit-what-to-do).',
        ],
      },
      {
        h2: 'How we work',
        body: [
          'You call us or send a request. We discuss your situation, look at the existing installation where necessary and make clear agreements. We then carry out the work and go through the result together with you. Read more about [how we work](/en/how-we-work).',
        ],
      },
    ],
    faq: [
      {
        q: 'What does an electrician do?',
        a: 'An electrician installs, alters and maintains electrical installations and fixes faults. Think of fuse boxes, sockets, switches, lighting and connections for appliances.',
      },
      {
        q: 'Do you work for both private customers and businesses?',
        a: 'Yes. We work in homes and in commercial premises, for private customers and business clients.',
      },
      {
        q: 'Can I communicate with you in English?',
        a: 'Yes. We are happy to help you in English, from your first question to the completion of the work.',
      },
      {
        q: 'How do I request a quote?',
        a: 'Call us or send a request using the form on this page. We discuss your situation and make clear agreements in advance.',
      },
    ],
    services: ['electrical-installations', 'electrical-panel-replacement', 'electrical-repairs'],
    articles: ['when-to-replace-electrical-panel', 'short-circuit-what-to-do', 'when-to-replace-electrical-installation'],
  },

  bedrijven: {
    path: '/en/commercial-electrician',
    seoTitle: 'Commercial Electrician for Businesses | KRZ Elektrotechniek',
    metaDescription:
      'Commercial electrical services for offices, shops and workshops. KRZ Elektrotechniek plans around your business and gives you one dedicated point of contact.',
    eyebrow: 'Commercial',
    h1: 'Commercial electrical services for businesses',
    intro: [
      'In a commercial building, the electrics simply have to work. Downtime costs time and money, and your staff and customers need to be safe. KRZ Elektrotechniek helps business clients with installations, alterations, lighting and faults, and we are happy to work with you in English.',
      'We plan the work around your business operations, so you experience as little disruption as possible.',
    ],
    sections: [
      {
        h2: 'How we help businesses',
        list: [
          'Electrical installations in offices, shops, storage spaces and workshops. See [electrical installations](/en/services/electrical-installations).',
          'Extending or replacing fuse boxes, for example when the premises are expanded. See [fuse box replacement](/en/services/electrical-panel-replacement).',
          'Lighting for workstations and commercial spaces. See [lighting installation](/en/services/lighting-installation).',
          'Connecting equipment and machinery, and other [electrical engineering work](/en/services/custom-electrical-work).',
          'Tracing and fixing faults. See [electrical repairs](/en/services/electrical-repairs).',
        ],
        body: [],
      },
      {
        h2: 'What you can expect from us',
        items: [
          { h3: 'Planning around your business', text: 'We agree in advance when the work will cause the least disruption, and work in phases where possible.' },
          { h3: 'One dedicated point of contact', text: 'Short lines of communication: you always know who to turn to.' },
          { h3: 'Thinking ahead', text: 'We take growth and changing use into account, so your installation is easy to extend later on.' },
          { h3: 'A clear quote', text: 'It is clear in advance what will be done and what it will cost.' },
        ],
        body: [],
      },
      {
        h2: 'Safety in the workplace',
        body: [
          'A safe electrical installation is part of a safe working environment. Periodic inspection helps to spot defects in good time. Read more about [the importance of maintenance](/en/guides/electrical-maintenance) and about [the electrical installation in commercial premises](/en/guides/commercial-electrical-installation).',
        ],
      },
    ],
    faq: [
      {
        q: 'Can you work outside business hours?',
        a: 'We are happy to discuss this. We plan the work around your business operations.',
      },
      {
        q: 'Do you also work for small businesses and freelancers?',
        a: 'Yes, from a small alteration in an office space to a larger job in a commercial building.',
      },
    ],
    services: ['custom-electrical-work', 'electrical-installations', 'electrical-panel-replacement'],
    articles: ['commercial-electrical-installation', 'electrical-maintenance', 'single-phase-vs-three-phase'],
  },

  particulieren: {
    path: '/en/residential-electrician',
    seoTitle: 'Residential Electrician for Your Home | KRZ Elektrotechniek',
    metaDescription:
      'Need an electrician at home? Extra sockets, a new fuse box, lighting or a fault: KRZ Elektrotechniek helps homeowners and tenants professionally and tidily.',
    eyebrow: 'Residential',
    h1: 'Residential electrician for homeowners and tenants',
    intro: [
      'Whether you need a few extra sockets, have a fuse box that is full, want new lighting or have a fault: in your own home you want an electrician who works tidily, explains things clearly and sticks to what was agreed.',
      'KRZ Elektrotechniek helps private customers with all kinds of electrical jobs in and around the home, and we are happy to help you in English.',
    ],
    sections: [
      {
        h2: 'Common jobs around the home',
        list: [
          'Extra sockets, switches or connection points. See [electrical installations](/en/services/electrical-installations).',
          'An extra circuit for an induction hob, washing machine or tumble dryer. See [fuse box replacement and upgrades](/en/services/electrical-panel-replacement).',
          'Spotlights, pendant lights, dimmers and outdoor lighting. See [lighting installation](/en/services/lighting-installation).',
          'A circuit or RCD (aardlekschakelaar) that keeps tripping. See [electrical repairs](/en/services/electrical-repairs).',
          'New electrics during a renovation. See [electrical renovation](/en/services/electrical-renovation).',
        ],
        body: [],
      },
      {
        h2: 'Clean and careful in your home',
        body: [
          'We treat your home as if it were our own. We protect floors and furniture where needed, tidy up afterwards and explain what we have done. That way you know exactly how your installation is put together.',
        ],
      },
      {
        h2: 'Useful to know in advance',
        body: [
          'In our guides you will find answers to common questions, such as [when a fuse box needs replacing](/en/guides/when-to-replace-electrical-panel), [how to recognise an overloaded circuit](/en/guides/overloaded-circuit-signs) and [the difference between single-phase and three-phase](/en/guides/single-phase-vs-three-phase).',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I need to be at home during the work?',
        a: 'We agree this with you in advance. It is often useful if you are there at the start and at the handover.',
      },
      {
        q: 'Will the power be off all day?',
        a: 'Only if necessary, for example when the fuse box is being replaced. We let you know in advance what to expect.',
      },
    ],
    services: ['electrical-panel-replacement', 'lighting-installation', 'electrical-repairs'],
    articles: ['when-to-replace-electrical-panel', 'overloaded-circuit-signs', 'electrics-during-renovation'],
  },

  overOns: {
    path: '/en/about-us',
    seoTitle: 'About KRZ Elektrotechniek | Electrical Specialist in Amsterdam',
    metaDescription:
      'Meet KRZ Elektrotechniek: your Amsterdam-based specialist in electrical engineering for homes and businesses. Honest advice, clear agreements and skilled work.',
    eyebrow: 'About us',
    h1: 'About KRZ Elektrotechniek',
    intro: [
      'KRZ Elektrotechniek is your specialist in electrical engineering, based in Amsterdam. We help private customers and businesses with electrical installations, fuse boxes, lighting, faults and renovations, and we are happy to help you in English.',
      'For us, it is all about good, safe and honest work. We listen first, then advise, and only start the work once everything is clear.',
    ],
    sections: [
      {
        h2: 'What we stand for',
        items: [
          { h3: 'Professional craftsmanship', text: 'Carefully executed work, with attention to detail and a neat finish.' },
          { h3: 'Quality and safety', text: 'Safety comes first on every job: for you, your home or premises, and our own team.' },
          { h3: 'Personal contact', text: 'One point of contact, short lines of communication and clear agreements. You know where you stand.' },
          { h3: 'Reliable service', text: 'We keep our promises and keep you informed, from your first question to completion.' },
        ],
        body: [],
      },
      {
        h2: 'What we do',
        body: [
          'Our work ranges from a single fault to a complete installation. View [all our services](/en/services), or read more about our work for [homeowners and tenants](/en/residential-electrician) and [businesses](/en/commercial-electrician).',
        ],
      },
      {
        h2: 'How we work',
        body: [
          'Every job starts with a good conversation. We look at your situation, make clear agreements and carry out the work professionally. At the handover, we go through everything together with you. Read more about [how we work](/en/how-we-work).',
        ],
      },
    ],
    faq: [],
    services: ['electrical-installations', 'electrical-panel-replacement', 'electrical-repairs'],
    articles: [],
    pageType: 'AboutPage',
  },

  werkwijze: {
    path: '/en/how-we-work',
    seoTitle: 'How We Work: Our Four-Step Approach | KRZ Elektrotechniek',
    metaDescription:
      'From first contact to handover: this is how KRZ Elektrotechniek works. Clear agreements, skilled work and one dedicated point of contact. Also for faults.',
    eyebrow: 'How we work',
    h1: 'How we work: four clear steps',
    intro: [
      'You want to know where you stand. That is why we follow a fixed, straightforward approach: from the first conversation to the handover.',
    ],
    sections: [
      {
        h2: 'Installation, renovation and maintenance',
        items: [
          { h3: '1. Introduction', text: 'You call us or send a request. We discuss your situation and what you have in mind.' },
          { h3: '2. Assessment', text: 'We look at the existing installation, think about the best solution with you and make clear agreements.' },
          { h3: '3. Carrying out the work', text: 'Done professionally, safely and tidily. Throughout the job, you keep one dedicated point of contact.' },
          { h3: '4. Handover', text: 'We go through the result together, explain what has been done and leave the work area clean.' },
        ],
        body: [],
      },
      {
        h2: 'When you have a fault',
        items: [
          { h3: '1. Call us', text: 'Briefly tell us what is going on. We will think it through with you straight away.' },
          { h3: '2. Appointment', text: 'We schedule a visit as soon as possible.' },
          { h3: '3. Tracing the cause', text: 'Using test equipment, we look for the cause, for example a short circuit or a faulty circuit.' },
          { h3: '4. Safe repair', text: 'We fix the fault and explain what was wrong.' },
        ],
        body: [],
        after: [
          'Also read [what you can do yourself if you have a short circuit](/en/guides/short-circuit-what-to-do) or see our [electrical repairs](/en/services/electrical-repairs) service.',
        ],
      },
    ],
    faq: [
      {
        q: 'Will I get a quote in advance?',
        a: 'Yes. After the introduction and, where necessary, a look at the existing installation, you will know in advance where you stand.',
      },
      {
        q: 'Will I have one point of contact during the job?',
        a: 'Yes. You have one dedicated point of contact, from your first question to the handover.',
      },
    ],
    services: ['electrical-installations', 'electrical-repairs', 'electrical-renovation'],
    articles: ['short-circuit-what-to-do'],
  },
};
