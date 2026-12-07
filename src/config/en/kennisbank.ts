/**
 * GUIDES (EN) — English versions of the knowledge-base articles (/en/guides/<slug>).
 * `id` = the slug of the Dutch original in ../kennisbank.ts.
 * Same rules as the Dutch texts: no prices, response times, guarantees or certifications,
 * no invented standards or legal obligations; links in text: [link text](/path).
 */
import type { Artikel } from '../kennisbank';

const D = '2026-12-07';

export const artikelen: (Artikel & { id: string })[] = [
  {
    id: 'groepenkast-vervangen-wanneer',
    slug: 'when-to-replace-electrical-panel',
    seoTitle: 'When to replace your fuse box (groepenkast) | KRZ Elektrotechniek',
    metaDescription:
      'Old screw-in fuses, too few RCDs or a full fuse box? Learn the signs that your electrical panel (groepenkast) needs replacing or extending.',
    h1: 'When should you replace your fuse box?',
    summary: 'The signs that your fuse box (groepenkast) needs replacing or extending, and what to do next.',
    intro: [
      'The fuse box, known in the Netherlands as the **groepenkast** (also called an electrical panel or consumer unit), distributes the power in your home or building across separate circuits (groepen) and protects each of them. A fuse box lasts a long time, but the way we use electricity has changed considerably over the years. A fuse box that used to be more than adequate may fall short today.',
      'In this guide you will learn which signs show that your fuse box needs attention, and when replacing or extending it makes sense.',
    ],
    sections: [
      {
        h2: 'Signs that your fuse box needs replacing',
        body: ['There is no fixed age at which a fuse box has to be replaced. Look out mainly for these signs:'],
        list: [
          '**The fuse box still contains screw-in fuses (fuse cartridges).** This points to an older installation. Modern fuse boxes use circuit breakers (installatieautomaten, also known as MCBs) that you can simply switch back on after they trip.',
          '**There is no RCD, or only one.** An RCD (residual current device, in Dutch: aardlekschakelaar) cuts the power when current leaks away, for example when someone touches a live part. In older fuse boxes this protection is sometimes missing altogether, or there is just one for all circuits.',
          '**Circuits trip regularly.** This may indicate overloading or a fault. Read more about [the signs of an overloaded circuit](/en/guides/overloaded-circuit-signs).',
          '**The fuse box is full.** Do you want an extra circuit, for example for an induction hob or an extension, and is there no room left? Then the fuse box needs extending or replacing.',
          '**Visible damage.** Discolouration, scorch marks, a burning smell or components that feel warm are always a reason to have a professional take a look straight away.',
        ],
      },
      {
        h2: 'Replace or extend?',
        body: [
          'Not every situation calls for a completely new fuse box. If the existing fuse box is in good condition and there is still room, adding an extra circuit may be enough. If the fuse box and its protection are outdated, replacement is usually the best choice: in one go you get a clearly laid-out fuse box with suitable RCD protection.',
          'An existing installation does not automatically have to meet the latest requirements. However, if something is changed or added, that new part must be carried out in line with the applicable standards. An electrician will assess what is needed in your situation.',
        ],
      },
      {
        h2: 'Good times to replace your fuse box',
        body: ['Some moments are particularly well suited to tackling the fuse box:'],
        list: [
          'During a renovation or [electrical renovation](/en/services/electrical-renovation), when the layout is changing anyway.',
          'When you buy heavy appliances, such as an induction hob.',
          'After buying a home, especially an older one, so you know where you stand.',
          'If you regularly experience electrical faults.',
        ],
      },
      {
        h2: 'What does replacing a fuse box involve?',
        body: [
          'First the existing installation is inspected: how many circuits there are, how heavily they are loaded and what protection is in place. You then receive advice on the new layout. While the fuse box is being replaced, the power is off for part of the day. Afterwards the installation is checked and each circuit is clearly labelled.',
          'Would you like to know what your situation requires? Read more about [replacing or extending your electrical panel](/en/services/electrical-panel-replacement) or [ask for advice directly](#contact).',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I replace my fuse box myself?',
        a: 'Working in the fuse box means working on live components and requires professional expertise. Always have this done by an electrician, for your own safety as well.',
      },
      {
        q: 'How long does it take to replace a fuse box?',
        a: 'In an average home it is usually done within a day. The exact time depends on the condition of the existing installation and the number of circuits.',
      },
    ],
    services: ['electrical-panel-replacement', 'electrical-renovation'],
    published: D,
    updated: D,
  },
  {
    id: 'kosten-groepenkast-vervangen',
    slug: 'electrical-panel-replacement-cost',
    seoTitle: 'Fuse box replacement cost in the Netherlands | KRZ Elektrotechniek',
    metaDescription:
      'What determines the cost of a new fuse box (groepenkast)? Learn which factors affect the price and how to get a fair quote you can compare.',
    h1: 'How much does it cost to replace a fuse box?',
    summary: 'The factors that determine the price of a new fuse box, and what to look for in a quote.',
    intro: [
      'One of the first questions about a new fuse box (groepenkast) is: what will it cost? It is hard to give a fixed amount, because every installation is different. What we can do is explain which factors determine the price, so you can assess quotes properly.',
    ],
    sections: [
      {
        h2: 'The factors that determine the price',
        body: ['The cost of replacing a fuse box depends mainly on:'],
        list: [
          '**The number of circuits.** More circuits means more materials and more connection work.',
          '**The number of RCDs or RCBOs.** The protection chosen (aardlekschakelaars or aardlekautomaten) accounts for a large part of the material costs.',
          '**Single-phase or three-phase.** A three-phase fuse box is larger and more extensive. Read more about [the difference between single-phase and three-phase](/en/guides/single-phase-vs-three-phase).',
          '**Extra circuits.** For example a dedicated circuit for a hob, washing machine or extension.',
          '**The condition of the existing installation.** If conduits or wiring need to be replaced, that adds to the work.',
          '**Accessibility and finishing.** A cramped or hard-to-reach meter cupboard (meterkast) can take more time.',
        ],
      },
      {
        h2: 'How to get a fair quote',
        body: [
          'A reliable quote is based on your situation, not on a standard amount. That is why you should always ask for a quote that clearly states:',
        ],
        list: [
          'how many circuits and what protection the new fuse box will have;',
          'which extra circuits or modifications are included;',
          'whether reconnecting and labelling the circuits is included;',
          'what happens if additional defects are discovered during the work.',
        ],
        after: [
          'That way you can compare quotes properly and avoid surprises afterwards.',
        ],
      },
      {
        h2: 'Cheap is not always good value',
        body: [
          'A fuse box lasts for years and protects your home or building. So do not choose on price alone, but also on a clear explanation, tidy workmanship and a layout that suits your current and future use. An extra circuit you add now is often harder to add later.',
          'Would you like to know what a new fuse box would cost in your situation? [Request a quote](#contact) or read more about [electrical panel replacement](/en/services/electrical-panel-replacement).',
        ],
      },
    ],
    faq: [
      {
        q: 'Why don’t you quote a fixed price?',
        a: 'Because every installation is different. The number of circuits, the protection and the condition of the existing installation determine the price. After a short assessment you will know in advance where you stand.',
      },
      {
        q: 'Is extending cheaper than replacing?',
        a: 'Often, yes, if the existing fuse box is in good condition and there is room. If the fuse box is outdated, replacing it is usually the better choice in the long run.',
      },
    ],
    services: ['electrical-panel-replacement'],
    published: D,
    updated: D,
  },
  {
    id: 'elektrische-installatie-vervangen',
    slug: 'when-to-replace-electrical-installation',
    seoTitle: 'When to replace your electrical installation | KRZ Elektrotechniek',
    metaDescription:
      'Old wiring, no earthed sockets or frequent faults? Recognise the signs that your electrical installation needs to be partly or fully replaced.',
    h1: 'When does an electrical installation need replacing?',
    summary: 'Signs that your electrical installation is outdated, and when partial or full replacement makes sense.',
    intro: [
      'An electrical installation lasts a long time, but not forever. Insulation ages, connections can work loose and household electricity use has increased considerably. An outdated installation does not always cause problems straight away, but it may be less safe.',
    ],
    sections: [
      {
        h2: 'Signs of an outdated installation',
        body: ['Do you recognise one or more of these points? Then have your installation checked:'],
        list: [
          'Sockets without an earth connection (randaarde) in rooms where you would expect one, such as the kitchen or bathroom.',
          'Wiring with old, brittle or fabric insulation.',
          'Switches or sockets that get warm, discolour or crackle.',
          'Lights that flicker even though the bulb itself is not faulty.',
          'A fuse box with screw-in fuses or without RCD protection. Read more about [when to replace your fuse box](/en/guides/when-to-replace-electrical-panel).',
          'Frequent faults or circuits that trip.',
        ],
      },
      {
        h2: 'Partial or full replacement?',
        body: [
          'The entire installation by no means always needs to be renewed. It is often sensible to have the condition of the installation assessed first. You can then opt for targeted improvements, such as replacing the fuse box or certain wiring, or for a complete renewal.',
          'Planning a renovation? That is the ideal moment to tackle the installation, because the wiring can then be neatly concealed. Read more about [electrics during a renovation](/en/guides/electrics-during-renovation).',
        ],
      },
      {
        h2: 'Why not wait until something goes wrong?',
        body: [
          'An outdated installation is not dangerous by definition, but the risk of faults and overheating increases as components get older and are loaded more heavily. Having it checked in good time prevents inconvenience and ensures your installation suits the way you use electricity today.',
          'Would you like your installation assessed or renewed? See our [electrical installations](/en/services/electrical-installations) service or [get in touch](#contact).',
        ],
      },
    ],
    faq: [
      {
        q: 'How old can an electrical installation be?',
        a: 'There is no fixed maximum age. The condition of the installation and how it is used are what count. If in doubt, or in an older home, an inspection is sensible.',
      },
      {
        q: 'Does an old installation have to meet the latest standards?',
        a: 'An existing installation does not automatically have to be modified when the standards change. New or modified parts, however, must be installed in line with the applicable standards.',
      },
    ],
    services: ['electrical-installations', 'electrical-renovation'],
    published: D,
    updated: D,
  },
  {
    id: 'kortsluiting-wat-te-doen',
    slug: 'short-circuit-what-to-do',
    seoTitle: 'Short circuit at home: what to do | KRZ Elektrotechniek',
    metaDescription:
      'Power gone after a short circuit? Follow these steps to find out what you can safely do yourself, when to stop and when to call an electrician.',
    h1: 'What to do when you have a short circuit',
    summary: 'Step by step: what you can safely do yourself after a short circuit, and when to call in an electrician.',
    intro: [
      'A loud click, the lights go out and a switch in the fuse box (groepenkast) has flipped down: chances are there is a short circuit or another fault. Don’t panic. The protection in the fuse box is doing exactly what it is designed to do. It is important, though, to act safely afterwards.',
    ],
    sections: [
      {
        h2: 'What is a short circuit?',
        body: [
          'In a short circuit, live conductors come into direct contact with each other, without an appliance in between. This causes a very large current to flow within a fraction of a second. The circuit breaker (installatieautomaat) in the fuse box then switches the circuit off to prevent overheating and fire.',
          'A short circuit is not the same as an earth leakage fault. If the RCD (residual current device, in Dutch: aardlekschakelaar) trips, current has probably ‘leaked’ away, for example due to moisture or a faulty appliance.',
        ],
      },
      {
        h2: 'Step-by-step plan for a short circuit',
        body: ['If you don’t see or smell anything unusual, you can often trace the cause safely yourself:'],
        items: [
          { h3: '1. Check for danger', text: 'Do you smell burning, see smoke or scorch marks, or does something feel hot? Leave the circuit switched off, don’t touch anything and call an electrician. If there is smoke or fire, call 112.' },
          { h3: '2. Unplug appliances', text: 'Unplug the appliances on the affected circuit. Also switch off the lights on that circuit.' },
          { h3: '3. Switch the circuit back on', text: 'Push the circuit breaker in the fuse box back up. If it stays on, the cause is probably one of the appliances.' },
          { h3: '4. Reconnect appliances one at a time', text: 'Plug the appliances back in one by one. If the circuit trips when a particular appliance is connected, you have found the culprit. Stop using that appliance.' },
        ],
        after: [
          'Does the circuit trip again immediately, even with no appliances connected? Then the cause may lie in the fixed installation, such as a cable, switch or socket. Don’t keep trying again; call in an electrician instead.',
        ],
      },
      {
        h2: 'When should you call an electrician?',
        list: [
          'The circuit trips again immediately, even without any appliances.',
          'You smell burning or see scorch marks.',
          'A socket, switch or the fuse box feels warm.',
          'The fault keeps coming back.',
        ],
        body: [],
        after: [
          'An electrician uses measuring equipment to trace the cause and repairs it safely. Read more about [electrical faults and repairs](/en/services/electrical-repairs) or call us directly.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is a short circuit dangerous?',
        a: 'A short circuit can lead to overheating and, in the worst case, fire. The protection in the fuse box usually prevents this. Always take signs such as a burning smell or scorch marks seriously.',
      },
      {
        q: 'What is the difference between a short circuit and an overload?',
        a: 'In a short circuit, a very large current suddenly flows due to direct contact between conductors. In an overload, the appliances together draw more current than the circuit can handle. Both cause the circuit breaker to trip.',
      },
    ],
    services: ['electrical-repairs'],
    published: D,
    updated: D,
  },
  {
    id: 'overbelaste-groep-herkennen',
    slug: 'overloaded-circuit-signs',
    seoTitle: 'Signs of an overloaded circuit or fuse box | KRZ Elektrotechniek',
    metaDescription:
      'Does a circuit trip as soon as the washing machine and kettle are on at the same time? How to recognise an overloaded circuit and how to prevent it.',
    h1: 'How to recognise an overloaded circuit or fuse box',
    summary: 'The signs of overloading, how it differs from an RCD fault, and how to prevent it.',
    intro: [
      'More and more household appliances use a lot of power: induction hobs, tumble dryers, dishwashers and air fryers. If too many of these appliances are on the same circuit (groep), that circuit becomes overloaded. Fortunately this is easy to recognise and usually simple to solve.',
    ],
    sections: [
      {
        h2: 'Signs of overloading',
        body: [],
        list: [
          'A circuit trips when several heavy appliances are on at the same time, for example the washing machine and the kettle.',
          'The circuit stays on when you use those appliances one after the other.',
          'Plugs, sockets or extension leads get warm.',
          'You use a lot of multi-plug adapters and extension leads to connect everything.',
        ],
      },
      {
        h2: 'Overload or earth leakage fault?',
        body: [
          'Check in the fuse box (groepenkast) which switch has tripped. If a **circuit breaker** (installatieautomaat, the switch for a single circuit) is down, overloading or a short circuit is the most likely cause. If the **RCD** (aardlekschakelaar) has tripped, it is more likely to be earth leakage, for example due to moisture or a faulty appliance.',
          'Not sure, or does the circuit also trip when no heavy appliances are on? Then read [what to do in the event of a short circuit](/en/guides/short-circuit-what-to-do).',
        ],
      },
      {
        h2: 'How to prevent overloading',
        list: [
          'Spread heavy appliances across different circuits.',
          'Don’t chain too many multi-plug adapters together.',
          'Have a dedicated circuit installed for heavy appliances, such as a hob or tumble dryer.',
          'Is the fuse box full? Then [extending or replacing it](/en/services/electrical-panel-replacement) may be necessary.',
        ],
        body: [],
        after: [
          'Overloading is more than an inconvenience: cables that are overloaded for long periods get warm. So take it seriously and have an electrician take a look if problems keep recurring.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I install an extra circuit myself?',
        a: 'Installing an extra circuit means working in the fuse box and should be done by an electrician.',
      },
      {
        q: 'How many appliances can go on one circuit?',
        a: 'That depends on the power rating of the appliances and the circuit. Heavy appliances should preferably have their own circuit. An electrician can assess your situation.',
      },
    ],
    services: ['electrical-panel-replacement', 'electrical-repairs'],
    published: D,
    updated: D,
  },
  {
    id: 'verschil-1-fase-3-fase',
    slug: 'single-phase-vs-three-phase',
    seoTitle: 'Single-phase vs three-phase in the Netherlands | KRZ Elektrotechniek',
    metaDescription:
      'What is the difference between a single-phase and a three-phase connection, when do you need three-phase and how can you tell which one you have?',
    h1: 'Single-phase vs three-phase: what is the difference?',
    summary: 'Clearly explained: single-phase and three-phase, when you need three-phase and how to tell which you have.',
    intro: [
      'With a new hob, a renovation or a new fuse box, the question soon comes up: do you have a single-phase (1-fase) or a three-phase (3-fase) connection? The difference determines how much power you can use at the same time.',
    ],
    sections: [
      {
        h2: 'What do single-phase and three-phase mean?',
        body: [
          'With a **single-phase connection**, power enters your home via one phase. There is a voltage of 230 volts between phase and neutral. Many homes have this type of connection.',
          'With a **three-phase connection**, power enters via three phases. Each phase supplies 230 volts relative to neutral, and there are 400 volts between any two phases. Because the load is spread across three phases, you can use more power in total at the same time.',
        ],
      },
      {
        h2: 'When do you need three-phase?',
        body: ['A three-phase connection is mainly worth considering if you use a lot of power at the same time, for example with:'],
        list: [
          'a powerful induction hob;',
          'several heavy appliances running at the same time;',
          'machines or equipment in a workshop or commercial building.',
        ],
        after: [
          'Even with three-phase in the meter cupboard (meterkast), your fuse box is not automatically suitable for every application. The layout of the circuits must match what you want to connect.',
        ],
      },
      {
        h2: 'How can you tell which connection you have?',
        body: [
          'Look at the main switch or the connection in the meter cupboard. With a three-phase connection you will usually see three fuses or a three-pole main switch, and the connection capacity is often stated (for example 3x25A). With single-phase there is one (for example 1x35A). Not sure? An electrician can quickly determine it for you.',
        ],
      },
      {
        h2: 'Switching from single-phase to three-phase',
        body: [
          'The connection to the electricity grid itself is upgraded or modified by the grid operator (netbeheerder) in your region. In addition, the fuse box in your home or building must be suitable for three-phase. Read more about [replacing or extending your electrical panel](/en/services/electrical-panel-replacement), or [ask for advice](#contact) on your situation.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I need three-phase for an induction hob?',
        a: 'Not always. Some hobs work on single-phase, but powerful models often require a heavier or separate connection. Check the hob’s manual and, if in doubt, get advice.',
      },
      {
        q: 'Who arranges a heavier connection?',
        a: 'The grid connection is requested from the grid operator (netbeheerder) in your region. An electrician makes sure the installation in your home or building is adapted to it.',
      },
    ],
    services: ['electrical-panel-replacement', 'electrical-installations'],
    published: D,
    updated: D,
  },
  {
    id: 'elektra-bij-renovatie',
    slug: 'electrics-during-renovation',
    seoTitle: 'Electrics during a renovation: what to plan | KRZ Elektrotechniek',
    metaDescription:
      'Planning a renovation? What to consider for the electrics: timing, sockets, lighting, circuits and the right moment to bring in an electrician.',
    h1: 'What to consider for the electrics during a renovation',
    summary: 'A practical checklist for the electrics during a refurbishment or renovation.',
    intro: [
      'A renovation is the perfect moment to get the electrics right. Walls and ceilings are open, the layout is changing and you are deciding afresh what you need where. Thinking this through in advance saves you from cutting into walls later and from extension leads running all over the house.',
    ],
    sections: [
      {
        h2: 'Start in good time',
        body: [
          'Involve the electrician early in the planning, ideally before any plastering or tiling is done. Cables and back boxes can then be neatly concealed in the wall or ceiling. Doing this afterwards is more difficult, more expensive and less attractive.',
        ],
      },
      {
        h2: 'Room-by-room checklist',
        body: ['Go through these questions for each room:'],
        list: [
          '**Sockets:** where will the desk, bed, TV and kitchen appliances go? Better to plan a few sockets too many than too few.',
          '**Switches:** do you want to control the lighting from more than one place, for example at the top and bottom of the stairs?',
          '**Lighting:** where will spotlights, pendant lights or wall lights go, and do you want to be able to dim them? Read more about [lighting installation](/en/services/lighting-installation).',
          '**Heavy appliances:** the hob, oven, dishwasher, washing machine and dryer should preferably each have their own circuit.',
          '**Outdoors:** think about outdoor lighting and an outdoor socket.',
        ],
      },
      {
        h2: 'Don’t forget the fuse box',
        body: [
          'More sockets and heavier appliances often mean the fuse box (groepenkast) has to be extended or replaced. Include this in your planning. Read [when a fuse box needs replacing](/en/guides/when-to-replace-electrical-panel).',
        ],
      },
      {
        h2: 'Coordinating with other trades',
        body: [
          'A renovation often involves several parties. The right sequence prevents work being done twice: first the wiring, then the plastering or tiling, and only then fitting the switches, sockets and lighting.',
          'See our [electrical renovation](/en/services/electrical-renovation) service or [ask for advice](#contact) on your renovation.',
        ],
      },
    ],
    faq: [
      {
        q: 'When should I bring in an electrician for a renovation?',
        a: 'As early as possible, and in any case before any plastering or tiling is done.',
      },
      {
        q: 'Does the whole installation need renewing during a renovation?',
        a: 'Not always. That depends on the condition of the existing installation and the changes you are planning.',
      },
    ],
    services: ['electrical-renovation', 'lighting-installation'],
    published: D,
    updated: D,
  },
  {
    id: 'onderhoud-elektrische-installatie',
    slug: 'electrical-maintenance',
    seoTitle: 'Electrical maintenance: why inspections pay off | KRZ Elektrotechniek',
    metaDescription:
      'Why is periodic inspection of an electrical installation sensible, for homes and commercial premises alike? Learn what is checked and what it delivers.',
    h1: 'Why is electrical maintenance important?',
    summary: 'What periodic inspection of an electrical installation delivers, for homes and for businesses.',
    intro: [
      'An electrical installation is largely out of sight. As long as everything works, we rarely give it a thought. Yet over the years defects can develop: connections work loose, insulation ages and the load increases. Periodic inspection helps to find problems before they lead to faults or dangerous situations.',
    ],
    sections: [
      {
        h2: 'What does an inspection deliver?',
        list: [
          'Less chance of faults and unexpected power cuts.',
          'Defects are found before they lead to overheating or damage.',
          'Insight into the condition of your installation, so you can plan replacements.',
          'An installation that suits the way you use electricity today.',
        ],
        body: [],
      },
      {
        h2: 'What is checked?',
        body: ['An inspection looks at, among other things:'],
        list: [
          'the condition of the fuse box (groepenkast) and its protection;',
          'whether the RCD protection works properly;',
          'visible defects in wiring, switches and sockets;',
          'signs of overloading or overheating.',
        ],
      },
      {
        h2: 'For businesses',
        body: [
          'For commercial premises, a safe electrical installation is especially important: people work there, equipment is in use and downtime costs money. Employers are responsible for a safe working environment, and that includes a safe electrical installation. Which inspections are mandatory or advisable in your situation may depend on your sector and your insurer. Make sure you are properly informed about this.',
          'Read more about [electrical services for businesses](/en/commercial-electrician).',
        ],
      },
      {
        h2: 'Having maintenance carried out',
        body: [
          'Would you like your installation inspected, or are you dealing with recurring faults? See our [electrical faults and repairs](/en/services/electrical-repairs) service or [get in touch](#contact).',
        ],
      },
    ],
    faq: [
      {
        q: 'How often should an electrical installation be inspected?',
        a: 'For homes there is no fixed interval. With an older installation, after a renovation or in case of recurring faults, an inspection is sensible. For businesses, this may depend on the sector and the insurer’s requirements.',
      },
    ],
    services: ['electrical-repairs', 'electrical-installations'],
    published: D,
    updated: D,
  },
  {
    id: 'elektrische-installatie-bedrijfspand',
    slug: 'commercial-electrical-installation',
    seoTitle: 'Electrical installation for business premises | KRZ Elektrotechniek',
    metaDescription:
      'What should you consider for the electrical installation of an office, shop or workshop? Read about capacity, circuits, lighting and planning.',
    h1: 'What electrical installation does a commercial building need?',
    summary: 'What to consider for the electrical installation of an office, shop or workshop.',
    intro: [
      'A commercial building places different demands on the electrical installation than a home. There is often more equipment, more people work there and downtime has a direct impact on your operations. A well-designed installation prevents problems and grows with your business.',
    ],
    sections: [
      {
        h2: 'Start with how the building is used',
        body: ['The right installation starts with the question of how the building will be used:'],
        list: [
          'What equipment and machines will be used, and how much power do they need?',
          'How many workstations are there, and where will they be?',
          'What spaces are there: office, storage, workshop, canteen or shop?',
          'Do you expect to grow or to change the layout later?',
        ],
      },
      {
        h2: 'Key points to consider',
        items: [
          { h3: 'Capacity and connection', text: 'Heavy equipment or machines often require a three-phase connection. Read more about [the difference between single-phase and three-phase](/en/guides/single-phase-vs-three-phase).' },
          { h3: 'Circuit layout', text: 'A logical distribution across circuits prevents a single fault from shutting down the entire building. Critical equipment should preferably have its own circuit.' },
          { h3: 'Lighting', text: 'Good lighting at workstations is important for comfort and safety. Energy-efficient LED lighting keeps consumption down.' },
          { h3: 'Room to expand', text: 'Leave space in the fuse box (groepenkast) for future expansion. That is often simpler and cheaper later on.' },
        ],
        body: [],
      },
      {
        h2: 'Planning without downtime',
        body: [
          'Work in a commercial building requires careful coordination. Consider working outside opening hours or in phases, so your business can keep running as much as possible.',
          'Read more about [electrical services for businesses](/en/commercial-electrician) or [ask for advice](#contact) on your premises.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does every commercial building need a three-phase connection?',
        a: 'No. That depends on the power you use. Offices often need less than a workshop with machines.',
      },
      {
        q: 'Can the work be carried out outside opening hours?',
        a: 'We are happy to discuss that. We tailor the planning to your business operations.',
      },
    ],
    services: ['custom-electrical-work', 'electrical-installations'],
    published: D,
    updated: D,
  },
];

export const artikelBySlug = (slug: string) => artikelen.find((a) => a.slug === slug);
