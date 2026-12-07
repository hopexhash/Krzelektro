/**
 * SERVICE PAGES (English) — content for /en/services/<slug>
 *
 * English version of ../diensten.ts. Same honesty rules apply: no prices, response
 * times, guarantees, certifications, service areas or customer numbers.
 */

import type { Dienst } from '../diensten';

export const diensten: Dienst[] = [
  {
    slug: 'electrical-installations',
    seoTitle: 'Electrical Installation Services | KRZ Elektrotechniek',
    metaDescription:
      'Need a new electrical installation, an extension or alterations? KRZ Elektrotechniek works safely and tidily in homes and commercial premises. Ask for advice.',
    h1: 'Electrical installations: new installs, extensions and alterations',
    intro: [
      'A good electrical installation is one you never have to think about: everything simply works, safely and without fuss. That is what we take care of. KRZ Elektrotechniek installs new electrical systems, extends existing ones and adapts them when your situation changes.',
      'Whether you need a few extra sockets, a new connection for the kitchen or the complete electrics for a commercial building, we first look carefully at what is already there and what you need, and then carry out the work professionally.',
    ],
    sections: [
      {
        h2: 'What we can do for you',
        body: ['A selection of the electrical installation work we carry out:'],
        list: [
          'Installing new electrical systems in homes and commercial premises',
          'Extending existing installations with extra sockets, switches and connection points',
          'Dedicated connections for heavy appliances, such as a hob, oven or tumble dryer',
          'Neatly concealing or rerouting wiring and cabling',
          'Adapting installations for a renovation, an extension or a new layout',
        ],
      },
      {
        h2: 'Residential or commercial',
        body: ['We work for homeowners and tenants as well as for business clients. The approach differs, but the principle is the same: safe, well-organised and properly documented work.'],
        items: [
          {
            h3: 'In and around the home',
            text: 'Extra sockets in the living room, a new connection in the attic or the electrics for an extension. We work cleanly, protect your interior and leave the room tidy.',
          },
          {
            h3: 'In commercial premises',
            text: 'Workspaces, offices, storage areas or shops: we plan the work around your business operations, so the job causes as little disruption as possible.',
          },
        ],
      },
      {
        h2: 'Safe and in line with current standards',
        body: [
          'An electrical installation should not only work today, but still be safe years from now. That is why we work in line with current standards, choose suitable materials and take the load on the installation into account. This helps prevent overloaded circuits and unnecessary faults.',
          'When the job is done, we walk through the work with you and explain what has been changed, so you know how your installation is put together.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can my existing installation be extended?',
        a: 'Usually, yes. We first check how heavily the existing circuits are already loaded and whether there is room in the fuse box (groepenkast). If there is not, we advise you on what is needed, for example an extra circuit.',
      },
      {
        q: 'How many sockets can go on one circuit?',
        a: 'That depends on what will be plugged in. Heavy appliances such as a hob, oven or tumble dryer ideally get a circuit of their own. We assess what is safe and sensible for each situation.',
      },
      {
        q: 'Do you also work in commercial premises?',
        a: 'Yes. We work for private customers and business clients alike, and plan the work around your situation.',
      },
    ],
    related: ['electrical-panel-replacement', 'electrical-renovation', 'lighting-installation'],
    articles: ['when-to-replace-electrical-installation', 'single-phase-vs-three-phase', 'commercial-electrical-installation'],
  },
  {
    slug: 'electrical-panel-replacement',
    seoTitle: 'Fuse Box Replacement & Upgrades | KRZ Elektrotechniek',
    metaDescription:
      'Need to replace or extend your fuse box, or add a circuit? KRZ Elektrotechniek makes sure your meter cupboard is safe and well organised. Call or get a quote.',
    h1: 'Fuse box (electrical panel) replacement and upgrades',
    intro: [
      'The fuse box, known in Dutch as the groepenkast and also called an electrical panel or consumer unit, is the heart of your electrical installation. It usually sits in the meterkast (meter cupboard). Is your fuse box outdated or full, or does something trip regularly? Then it is time to have it checked.',
      'KRZ Elektrotechniek replaces and extends fuse boxes and lays them out clearly. Neatly wired, clearly labelled and matched to what you use at home or in your premises.',
    ],
    sections: [
      {
        h2: 'When is a new fuse box a good idea?',
        body: ['A few signs that your fuse box needs attention:'],
        list: [
          'It still contains old screw-in fuses',
          'There is no, or too little, RCD protection (aardlekschakelaar, residual current device)',
          'Circuits trip regularly or are heavily loaded',
          'There is no room left for an extra circuit',
          'You are planning a renovation or will be using heavier appliances, such as an induction hob',
        ],
      },
      {
        h2: 'Replace, extend or reorganise',
        body: ['Not every situation calls for a completely new unit. We first look at what is actually needed.'],
        items: [
          {
            h3: 'Replacing the fuse box',
            text: 'We replace an outdated unit with a modern fuse box with appropriate RCD protection. We reconnect the existing circuits and make sure the layout is clear.',
          },
          {
            h3: 'Extending the fuse box',
            text: 'If there is still room, we can add extra circuits, for example for the kitchen, a washing machine or an extension.',
          },
          {
            h3: 'A clear layout',
            text: 'A messy fuse box makes tracing faults difficult. We tidy up the cabling and label every circuit, so you always know which breaker belongs to which room.',
          },
        ],
      },
      {
        h2: 'How does it work?',
        body: [
          'We start by assessing the existing installation. You then hear what is needed and we make clear agreements. While the fuse box is being replaced, the power is off for a while; we let you know in advance what to expect.',
          'Afterwards we test the installation and go through the new layout with you.',
        ],
      },
    ],
    faq: [
      {
        q: 'How do I know if my fuse box needs replacing?',
        a: 'Old screw-in fuses, little or no RCD protection, circuits that trip often or a full fuse box are clear signs. Not sure? Give us a call and we will help you think it through.',
      },
      {
        q: 'Do I need an extra circuit for an induction hob?',
        a: 'An induction hob often needs a heavier or dedicated connection. We look at your fuse box and advise you on what is needed.',
      },
      {
        q: 'Will the power be off for long during the replacement?',
        a: 'The power is off for part of the day while the fuse box is being replaced. Exactly how long depends on the situation; we discuss this with you beforehand.',
      },
    ],
    related: ['electrical-installations', 'electrical-repairs', 'electrical-renovation'],
    articles: ['when-to-replace-electrical-panel', 'electrical-panel-replacement-cost', 'overloaded-circuit-signs', 'single-phase-vs-three-phase'],
  },
  {
    slug: 'lighting-installation',
    seoTitle: 'Lighting Installation, Indoor & Outdoor | KRZ Elektrotechniek',
    metaDescription:
      'Need indoor or outdoor lighting installed? KRZ Elektrotechniek fits practical, atmospheric and energy-efficient lighting for homes and businesses.',
    h1: 'Lighting installation, indoors and outdoors',
    intro: [
      'Good lighting makes a space more pleasant, safer and more practical. KRZ Elektrotechniek installs lighting that suits the room and the way you use it.',
      'From spotlights in the kitchen and mood lighting in the living room to outdoor lighting on the façade or in the garden: we help you decide where the lights should go and make sure they are connected neatly and safely.',
    ],
    sections: [
      {
        h2: 'Lighting for every room',
        body: ['Among other things, we install:'],
        list: [
          'Recessed spotlights (downlights) and ceiling lights',
          'Pendant lights, for example above a kitchen island or dining table',
          'Energy-efficient LED lighting',
          'Dimmable lighting and additional switch points',
          'Outdoor lighting on the façade, by the front door or in the garden',
          'Lighting in commercial spaces, offices and workshops',
        ],
      },
      {
        h2: 'Practical and atmospheric',
        body: ['A good lighting plan combines different types of light.'],
        items: [
          { h3: 'Task lighting', text: 'Enough light where you work or cook: bright, even and without shadows on the worktop.' },
          { h3: 'Mood lighting', text: 'Softer, dimmable light for the living room or bedroom, so you can set the atmosphere yourself.' },
          { h3: 'Outdoor lighting', text: 'Lighting at the entrance, along the path or in the garden for safety and kerb appeal. Outdoors, we use materials suitable for moisture and weather.' },
        ],
      },
      {
        h2: 'Energy-efficient lighting',
        body: [
          'LED lighting uses less electricity and lasts a long time. When replacing or adding lighting, we advise on suitable fittings, colour temperature and dimmers that work well with LED.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can you replace my existing lighting with LED?',
        a: 'Yes. We check whether your existing fittings and dimmers are suitable for LED and advise you on what needs replacing.',
      },
      {
        q: 'Do you install outdoor lighting as well?',
        a: 'Yes, for example on the façade, by the front door or in the garden. We use materials that are suitable for outdoor use.',
      },
      {
        q: 'Can I have extra switches or a dimmer fitted?',
        a: 'Certainly. We check whether the existing wiring is suitable and fit the switches or dimmers wherever is most convenient for you.',
      },
    ],
    related: ['electrical-installations', 'electrical-renovation', 'custom-electrical-work'],
    articles: ['electrics-during-renovation', 'when-to-replace-electrical-installation'],
  },
  {
    slug: 'electrical-repairs',
    seoTitle: 'Electrical Repairs & Fault Finding | KRZ Elektrotechniek',
    metaDescription:
      'Power gone off, or does your RCD keep tripping? KRZ Elektrotechniek traces the cause of the electrical fault and fixes it safely. Give us a call.',
    h1: 'Electrical fault finding and repairs',
    intro: [
      'An electrical fault never comes at a good time. Does a circuit keep tripping, has the RCD (aardlekschakelaar) switched off, or has part of your home or premises stopped working? KRZ Elektrotechniek traces the cause and fixes it safely.',
      'You can also come to us for maintenance and inspection of your installation, so faults are less likely to occur.',
    ],
    sections: [
      {
        h2: 'Common electrical faults',
        body: ['Faults we can help you with include:'],
        list: [
          'An RCD (residual current device) that keeps tripping',
          'A circuit that cuts out as soon as a particular appliance is switched on',
          'A short circuit or earth fault',
          'Sockets or lights that do not work (any more)',
          'Overloaded circuits',
        ],
      },
      {
        h2: 'What can you do yourself?',
        body: [
          'Safety comes first. Do not touch damaged, hot or burnt components and, if in doubt, switch off the circuit concerned. Unplug the appliances on that circuit and see whether the circuit then stays on. If it does not, or if you do not feel comfortable with it, give us a call.',
        ],
      },
      {
        h2: 'How we deal with a fault',
        body: ['We work step by step, so we find the real cause rather than just treating the symptom.'],
        items: [
          { h3: '1. Call us', text: 'Briefly tell us what is going on. We will think it through with you straight away.' },
          { h3: '2. Tracing the cause', text: 'Using test equipment, we track down the cause, for example a faulty appliance, moisture or a damaged cable.' },
          { h3: '3. Safe repair', text: 'We fix the fault and explain what was wrong and how you can prevent it in future.' },
        ],
      },
      {
        h2: 'Maintenance and inspection',
        body: [
          'An installation that lasts for years deserves some attention now and then. We check your installation for visible defects, overloading and outdated components, and advise on anything that could be improved.',
        ],
      },
    ],
    faq: [
      {
        q: 'Why does my RCD keep tripping?',
        a: 'A faulty appliance, moisture or a damaged cable is often the cause. Try unplugging the appliances on that circuit. If the problem persists, we will trace the cause with test equipment.',
      },
      {
        q: 'Is an electrical fault dangerous?',
        a: 'It can be. Can you smell burning, see scorch marks or does something feel hot? Switch off the circuit, do not touch anything and get in touch with us.',
      },
      {
        q: 'Do you also carry out periodic maintenance?',
        a: 'Yes, we can inspect your installation for defects and outdated components, and advise you on what could be improved.',
      },
    ],
    related: ['electrical-panel-replacement', 'electrical-installations', 'custom-electrical-work'],
    articles: ['short-circuit-what-to-do', 'overloaded-circuit-signs', 'electrical-maintenance'],
  },
  {
    slug: 'electrical-renovation',
    seoTitle: 'Home Electrical Renovation & Rewiring | KRZ Elektrotechniek',
    metaDescription:
      'Planning a renovation or refurbishment? KRZ Elektrotechniek renews your electrics: wiring, circuits, sockets and switches. Ask us for no-obligation advice.',
    h1: 'Electrical renovation for refurbishments and remodelling',
    intro: [
      'A renovation or refurbishment is the ideal moment to tackle the electrics. The walls are open anyway, the layout is changing and new appliances are often being added.',
      'KRZ Elektrotechniek renews the electrical installation, from the wiring to the switches and sockets, tailored to how you will be using the space.',
    ],
    sections: [
      {
        h2: 'What does an electrical renovation involve?',
        body: ['During a renovation we look at the installation as a whole. For example:'],
        list: [
          'Replacing outdated wiring and cabling',
          'Moving or adding sockets and switches',
          'New connections for the kitchen, bathroom or workspace',
          'Adapting the fuse box (groepenkast) to the new situation',
          'New switches, sockets and lighting points',
        ],
      },
      {
        h2: 'Involving us early saves work',
        body: [
          'The earlier we are involved in the planning, the better. Cables and back boxes can then be installed before plastering or tiling. That avoids chasing and breaking out walls afterwards and gives a neater finish.',
        ],
        items: [
          { h3: 'Planning together', text: 'We discuss the new layout: where will the sockets, switches and lighting go, and which appliances do you want to connect?' },
          { h3: 'Coordinating with other trades', text: 'A renovation often involves several contractors. We coordinate our work so that everything happens in the right order.' },
        ],
      },
      {
        h2: 'For homes and commercial premises',
        body: [
          'Whether it is a house, an apartment or a commercial space, we make sure the renewed installation is safe, suits how it will be used and is neatly finished.',
        ],
      },
    ],
    faq: [
      {
        q: 'When should I bring you in during a renovation?',
        a: 'As early as possible, ideally before any plastering or tiling. That way the cables can be neatly concealed.',
      },
      {
        q: 'Does the whole installation need replacing during a renovation?',
        a: 'Not always. We assess the condition of the existing installation and advise on what needs replacing and what can stay.',
      },
      {
        q: 'Do you also adapt the fuse box?',
        a: 'Yes. A renovation often calls for an extra circuit or a revised layout. We include that in the plan.',
      },
    ],
    related: ['electrical-panel-replacement', 'electrical-installations', 'lighting-installation'],
    articles: ['electrics-during-renovation', 'when-to-replace-electrical-installation', 'when-to-replace-electrical-panel'],
  },
  {
    slug: 'custom-electrical-work',
    seoTitle: 'Custom Electrical Work & Advice | KRZ Elektrotechniek',
    metaDescription:
      'Have an electrical engineering question or need a tailored solution? KRZ Elektrotechniek thinks along and carries out technical work for homes and businesses.',
    h1: 'Custom electrical engineering work',
    intro: [
      'Not every job fits neatly into a category. Do you have a technical question or a situation that calls for a tailored solution? KRZ Elektrotechniek thinks along with you and looks for a solution that is safe and practical.',
      'We work for private customers and business clients, from a single alteration to a larger project.',
    ],
    sections: [
      {
        h2: 'What can you call on us for?',
        body: ['A few examples of electrical engineering work:'],
        list: [
          'Connecting equipment and machinery',
          'Alterations to existing installations',
          'Electrical work in commercial spaces and workshops',
          'Advice on a technical question or a new situation',
          'Jobs that fall just outside the standard',
        ],
      },
      {
        h2: 'Involved from the start',
        body: [
          'With custom work, everything starts with a good conversation. We look at the situation, ask the right questions and explain the options. Only then do we make clear agreements about carrying out the work.',
        ],
        items: [
          { h3: 'For private customers', text: 'A specific wish at home, or a job you cannot quite figure out yourself: we are happy to take a look with you.' },
          { h3: 'For businesses', text: 'Electrical engineering support that fits your business operations, with one dedicated point of contact.' },
        ],
      },
    ],
    faq: [
      {
        q: 'My job is not listed. Can you help?',
        a: 'Feel free to get in touch. We will discuss your situation and tell you honestly whether we can help.',
      },
      {
        q: 'Do you also work for businesses?',
        a: 'Yes, we work for private customers and business clients alike.',
      },
    ],
    related: ['electrical-installations', 'electrical-repairs', 'electrical-panel-replacement'],
    articles: ['commercial-electrical-installation', 'electrical-maintenance'],
  },
];

export const dienstBySlug = (slug: string) => diensten.find((d) => d.slug === slug);
