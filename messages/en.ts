import { COMPANY } from '@/lib/company'
import { ANCHORS, anchorPath, path } from '@/lib/routes'
import { TENSEL_URL } from '@/lib/site'

/**
 * English message catalogue. Checked against the shape of messages/fr.ts in
 * lib/i18n.ts, but written as English rather than transposed from the French:
 * the two say the same thing, sentence for sentence they do not.
 *
 * The company name is a proper noun and stays in French throughout, wordmark
 * included, as do the French legal identifiers in the legal notice. British
 * spelling, and English typography everywhere else: no no-break space before
 * `:` `;` `!` `?`, and the percent sign tight against its number.
 */
export const en = {
  metadata: {
    title: 'La Française du Logiciel · Custom software, web applications and audits',
    /** {price} is the monthly subscription, filled in from lib/offer. */
    description:
      'Your company’s development team for {price} a month excl. VAT, with unlimited requests and no commitment.',
    /** Appended to every page title except the home page. */
    titleSuffix: ' · La Française du Logiciel',
  },

  brand: {
    name: 'La Française du Logiciel',
    homeLabel: 'Home, La Française du Logiciel',
    /* The wordmark sets the name on two lines; a proper noun, so it is
       repeated verbatim rather than translated. */
    wordmark: { top: 'La Française', bottom: 'du Logiciel' },
    /** The founders' job title in the Organization's JSON-LD. */
    founderTitle: 'Co-founder',
  },

  nav: {
    primaryLabel: 'Main navigation',
    mobileLabel: 'Mobile navigation',
    openMenu: 'Open menu',
    skip: 'Skip to content',
    closeMenu: 'Close menu',
    cta: 'Book a call',
    language: {
      /** Names the FR/EN control for screen readers. */
      label: 'Language',
      /** {language} is replaced by the target language's own name. */
      switchTo: 'Switch to {language}',
    },
    items: [
      { key: 'offer', label: 'The offer', href: anchorPath('home', 'en', ANCHORS.offer) },
      { key: 'methode', label: 'Method', href: path('methode', 'en') },
      { key: 'questions', label: 'Questions', href: anchorPath('home', 'en', ANCHORS.questions) },
    ],
  },

  home: {
    hero: {
      headline: ['Your company’s development team.'],
      lede: {
        before: 'A French team',
        after: ' builds and maintains your business tools, your automations and your integrations. The code is yours.',
      },
      flag: 'French flag',
      per: 'a month, excl. VAT',
      terms: 'Unlimited requests and no commitment.',
      cta: 'Book a call',
      more: 'The offer in detail',
    },

    /* The client is a French joinery and keeps its name; its software
       speaks the reader's language. */
    stage: {
      label: 'Example: a joinery’s request queue',
      description:
        'Animated demonstration, fictional client. The request queue of Menuiserie Morel, a joinery: the client adds a request and moves another to the top of the queue; a finished request moves to “Delivered, to review” and the next one starts. Then the delivered feature opens in the joinery’s order tool: when a quote is created, the timber is checked and reserved in stock.',
      bar: {
        queueTitle: 'Menuiserie Morel',
        queueUrl: 'francaisedulogiciel.fr/requests',
        appTitle: 'Orders',
        appUrl: 'orders.menuiserie-morel.fr',
        client: 'Claire Morel',
        clientInitials: 'CM',
      },
      queue: {
        title: 'Your requests',
        subtitle: 'One slot · one request in progress at a time',
        meeting: 'Next check-in Thu 11 Dec',
        founderInitials: 'VW',
        todo: 'To do',
        doing: 'In progress',
        doingNote: '1 slot',
        done: 'Delivered, to review',
        add: '+ Add a request',
        export: { title: 'Monthly accounting export', meta: 'Added 2 Dec' },
        sms: { title: 'Text reminder the day before a fitting', meta: 'Added 3 Dec' },
        planning: {
          title: 'Fix the workshop schedule on tablets',
          meta: 'Added yesterday',
          next: 'Vincent · in progress',
        },
        stock: {
          title: 'Link quotes to the timber stock',
          meta: 'Vincent · in review',
          next: 'Delivered today',
          open: 'View',
        },
        delivered: [
          { title: 'Delivery notes signed on a tablet', meta: 'Delivered 4 Dec' },
          { title: 'Import customers from the old spreadsheet', meta: 'Delivered 28 Nov' },
        ],
        added: { title: 'Hours logged per job site', meta: 'Added just now' },
      },
      orders: {
        brand: 'Menuiserie Morel',
        brandInitials: 'MM',
        nav: ['Dashboard', 'Orders', 'Quotes', 'Customers', 'Workshop schedule', 'Timber stock'],
        hosted: 'Hosted in France',
        owned: 'Code and data belong to the joinery',
        title: 'Orders',
        subtitle: 'Week 50 · 24 open',
        filter: 'Filter',
        create: '+ New order',
        noticeTag: 'New',
        notice: 'Every quote now checks and reserves the timber in stock.',
        pipeline: { devis: 'Quotes', validee: 'Confirmed', fab: 'In the workshop', pose: 'Fitting', livree: 'Delivered' },
        columns: ['No.', 'Customer', 'Job', 'Timber', 'Excl. VAT', 'Status'],
        status: { devis: 'Quote', fab: 'In the workshop', pose: 'Fitting', livree: 'Delivered', sent: 'Quote sent' },
        rows: [
          { ref: 'CM-2412', client: 'Mrs Lefèvre', work: 'Quarter-turn staircase', wood: 'Oak', amount: 8940, status: 'fab' },
          { ref: 'CM-2411', client: 'SCI Les Tilleuls', work: '12 tilt-and-turn windows', wood: 'Larch', amount: 21380, status: 'fab' },
          { ref: 'CM-2410', client: 'Boulangerie Kessler', work: 'Shop counter fit-out', wood: 'Beech', amount: 6120, status: 'pose' },
          { ref: 'CM-2409', client: 'Mr Haag', work: 'Built-in bookcase', wood: 'Walnut', amount: 4750, status: 'fab' },
          { ref: 'CM-2408', client: 'Rosheim town hall', work: 'Village hall doors', wood: 'Oak', amount: 14200, status: 'devis' },
          { ref: 'CM-2407', client: 'Mr and Mrs Roth', work: 'Chevron parquet floor', wood: 'Oak', amount: 5380, status: 'livree' },
        ],
        sheet: {
          title: 'Order from a quote',
          ref: 'Quote D-0412 · CM-2413',
          clientLabel: 'Customer',
          client: 'Mr and Mrs Schaller',
          workLabel: 'Job',
          work: 'Fitted kitchen, solid wood fronts',
          woodLabel: 'Timber',
          wood: 'Solid oak',
          amountLabel: 'Excl. VAT',
          amount: 12480,
          stock: 'Solid oak: 3.4 m³ in stock',
          reserved: '1.1 m³ reserved for this order',
          cancel: 'Cancel',
          submit: 'Create and send the quote',
        },
        toast: 'Quote sent, timber reserved',
        toastNote: 'Mr and Mrs Schaller · CM-2413',
        added: { ref: 'CM-2413', client: 'Mr and Mrs Schaller', work: 'Fitted kitchen', wood: 'Oak', amount: 12480 },
      },
    },

    offer: {
      name: 'The subscription',
      scope:
        'Development, interface design, automation and AI, integrations. Taking over the software you already have is included.',
      cta: 'Book a call',
      foot: 'Two things at once? A second slot, at the same price.',
      facts: [
        {
          title: 'Unlimited',
          desc: 'As many requests as you like. We deliver them one at a time, in your order.',
        },
        { title: 'No commitment', desc: 'Month by month. Stop whenever you like, with no notice and no fees.' },
        {
          title: 'The code is yours',
          desc: 'Repository, documentation and access in your name, from the first delivery.',
        },
        { title: 'Reviewed by an engineer', desc: 'AI speeds things up. An engineer signs off every delivery.' },
        { title: 'Direct', desc: 'You talk to the people writing your code, seven days a week.' },
      ],
      alternatives: {
        title: 'A clearly bounded need?',
        from: 'from {price}',
        tax: 'excl. VAT',
        project: {
          title: 'Fixed-price business tool',
          desc: 'One process in your business built from end to end at a firm price.',
          href: path('conseil', 'en'),
        },
        audit: {
          title: 'Audit of what you run',
          desc: 'A written report on your code and your data, and two costed routes: take it over, or rebuild.',
          href: path('audit', 'en'),
        },
      },
    },

    ownership: {
      title: 'Everything we write belongs to you.',
      keys: [
        { key: 'code', text: 'The code lives in a repository in your name.' },
        { key: 'docs', text: 'The documentation explains every choice.' },
        { key: 'access', text: 'Designs, data and access are yours.' },
        { key: 'leave', text: 'You can leave whenever you like, with all of it.' },
      ],
      repo: {
        description:
          'The code repository of a fictional client, Menuiserie Morel: a file tree with a README, documentation and code, the history of changes, and the repository’s owner: Menuiserie Morel.',
        owner: 'menuiserie-morel',
        name: 'orders',
        tree: [
          { line: 'menuiserie-morel/', group: 'root', dir: true },
          { line: '├─ README.md', group: 'readme', dir: false },
          { line: '├─ docs/', group: 'docs', dir: true },
          { line: '│  ├─ setup.md', group: 'docs', dir: false },
          { line: '│  ├─ operations.md', group: 'docs', dir: false },
          { line: '│  └─ decisions.md', group: 'docs', dir: false },
          { line: '├─ src/', group: 'src', dir: true },
          { line: '│  ├─ orders/', group: 'src', dir: false },
          { line: '│  ├─ quotes/', group: 'src', dir: false },
          { line: '│  └─ stock/', group: 'src', dir: false },
          { line: '├─ infra/', group: 'infra', dir: true },
          { line: '│  └─ backups.md', group: 'infra', dir: false },
          { line: '└─ ACCESS.md', group: 'access', dir: false },
        ],
        log: [
          { hash: 'a1f03c2', message: 'Orders and customers' },
          { hash: '7be41d9', message: 'Quote PDFs in the joinery’s name' },
          { hash: 'e44b8f1', message: 'Import customers from the old spreadsheet' },
          { hash: 'c90e2aa', message: 'Delivery notes signed on a tablet' },
          { hash: '5d21f7e', message: 'Quotes linked to the timber stock' },
          { hash: '19d7a35', message: 'Docs: operations and backups' },
        ],
        remote: 'origin  forge.menuiserie-morel.fr/orders',
        ownerLabel: 'Owner',
        from: 'La Française du Logiciel',
        to: 'Menuiserie Morel',
        done: '✓ rights transferred',
      },
      replay: 'Play again',
    },

    founders: {
      title: 'You talk to the people who build.',
      lede: 'A direct line to your engineers, seven days a week. AI speeds up the work. It never ships anything they have not reviewed.',
      /** Alt text of a portrait; {name} is the founder's name. */
      portraitAlt: 'Portrait of {name}',
      people: [
        { name: 'Vincent Wendling', city: 'Paris', portrait: '/images/founders/vincent-wendling.webp' },
        { name: 'Filipe Augusto', city: 'Strasbourg', portrait: '/images/founders/filipe-augusto.webp' },
      ],
    },

    faq: {
      title: 'The terms.',
      aside: 'Another question?',
      write: 'Write to us',
      items: [
        {
          question: 'What can I ask for?',
          answer:
            'Anything to do with your software: a feature, a fix, an integration, an automation, a new tool. You add as many requests as you like and you rank them. We take the first, deliver it, then move to the next.',
        },
        {
          question: 'How many requests get done in a month?',
          answer:
            'That depends on their size. A fix takes hours, a module takes weeks. Before each request, we agree its scope and its steps with you.',
        },
        {
          question: 'What if two things are urgent at once?',
          answer:
            'You take a second slot at the same price, {price} a month excl. VAT. You drop it once the rush is over.',
        },
        {
          question: 'How do I reach you?',
          answer:
            'Directly, with no ticket and no go-between. You write to or call the engineers working on your software, seven days a week. Only a contractually guaranteed response time is agreed separately.',
        },
        {
          question: 'Does AI work on my software?',
          answer:
            'Yes, and that is what makes this price possible. It drafts, our engineers design, review and test. No delivery goes out until an engineer has signed it off.',
        },
        {
          question: 'We already have software. Will you take it over?',
          answer:
            'Yes. We read your code on the first call and tell you whether we will take it on as it is. When the question is whether to keep it or rebuild it, the audit answers in writing, with both routes costed.',
        },
        {
          question: 'What do I still pay for?',
          answer:
            'Third-party costs: hosting, domain names, licences, APIs. The providers bill you directly, in your name.',
        },
        {
          question: 'How do I stop, or pause?',
          answer:
            'You stop whenever you like, with no notice and no fees, and you start again the same way. A month once started is due. With several slots, you can suspend one for a month.',
        },
        {
          question: 'What if I want to leave with my software?',
          answer:
            'You already have it. The repository has been in your name since the first delivery, with the documentation and the access. Another team can carry on without asking us for anything.',
        },
        {
          question: 'Subscription or fixed price?',
          answer:
            'The subscription, when your software has to keep changing. The fixed price, when the need fits in one process and you want a firm figure before we start.',
        },
      ],
    },

    seal: {
      motto: 'THE CODE IS YOURS · MADE IN FRANCE · THE CODE IS YOURS · MADE IN FRANCE · ',
      scale: 'SCALE 1:20',
    },
  },

  approach: {
    title: 'How we work.',
    intro:
      'A queue of requests, one delivery after another. You watch your software move forward continuously, and you decide the order.',
    steps: [
      {
        num: '01',
        title: 'You ask',
        desc: 'A few lines are enough. We come back with the questions that are missing, then with a scope and its steps. Every so often we talk you out of half of what you had in mind.',
      },
      {
        num: '02',
        title: 'You rank',
        desc: 'The queue is yours. We work on the request at the top. When your priorities change, you change the order, and nothing gets renegotiated.',
      },
      {
        num: '03',
        title: 'We deliver',
        desc: 'One request at a time, all the way through: designed, written, reviewed by an engineer, tested, put live. You approve it, and the next one starts.',
      },
      {
        num: '04',
        title: 'It all stays with you',
        desc: 'Every delivery lands in your repository, with its documentation. If you would rather carry on without us, we sign over full control of the technical accounts and run the handover.',
      },
    ],
  },

  manifesto: {
    quote: [
      {
        text: 'For twenty years, going with an American supplier was the sensible call: better, cheaper, more integrated.',
      },
      { text: 'That is no longer true everywhere,' },
      { text: 'while the legal risk' },
      { text: 'has only grown.' },
    ],
    values: [
      {
        title: 'Useful first',
        desc: 'We would rather build a simple tool your team uses than a thorough one they avoid. Even if that means talking you out of features along the way.',
      },
      {
        title: 'European by preference',
        desc: 'Where the service is genuinely comparable, we choose European suppliers. We explain the choice, and we fit it to your situation.',
      },
      {
        title: 'Reversible',
        desc: 'You have to be able to walk away. The code, the data and the documentation are yours, and we sign over the technical accounts whenever you ask.',
      },
    ],
  },

  contact: {
    title: 'Tell us what brings you here.',
    intro:
      'A specific project, an idea that is still vague, or something you already run and want an outside opinion on. The first conversation commits you to nothing, and you talk directly to the people who build.',
    email: 'contact@francaisedulogiciel.fr',
    write: 'Write to us',
    responseTime: 'We reply within 24 hours, seven days a week',
    closing: {
      title: 'Let’s talk.',
      lead: 'A free hour with Vincent, by phone or video call.',
      cta: 'Book a call',
    },
  },

  pages: {
    conseil: {
      metaTitle: 'Custom software development',
      metaDescription:
        'Custom software, web applications and automation at a firm price: one process from end to end, delivered with the code and the documentation.',
      title: 'We build the tool your team is missing.',
      intro:
        'Custom business software is only useful if your team opens it every morning without thinking about it. That is the only test we are interested in.',
      build: {
        title: 'What we build',
        items: [
          {
            title: 'Websites and web applications',
            desc: 'Public site, customer portal, back office, internal tool. We look after performance and search visibility too, because a slow site loses customers before they have read a word.',
          },
          {
            title: 'Business software',
            desc: 'The tool that replaces the shared spreadsheet, the chasing emails and the double data entry. It follows your rules, not those of a vendor selling the same product to everyone.',
          },
          {
            title: 'Automation and artificial intelligence',
            desc: 'Scripts, integrations between the tools you already have, sometimes a language model. We will also tell you when AI adds nothing to your problem, which happens often.',
          },
          {
            title: 'Inherited systems',
            desc: 'A tool built by a supplier who stopped answering, software nobody dares touch: we take the code on, steady it, then build on it.',
          },
        ],
      },
      how: {
        title: 'The fixed price',
        items: [
          {
            title: 'One process, from end to end',
            desc: 'The fixed price covers one process in your business, from its first step to its last: from quote to invoice, or from order to delivery. It includes the screens, your business rules and bringing your existing data across, spreadsheets included.',
          },
          {
            title: 'A firm price, in writing before we start',
            desc: 'After a free hour of conversation, you get a proposal: scope, date, price. Plus the list of what we are leaving out of the first version. Projects fail when nobody dares cut the scope.',
          },
          {
            title: 'Regular releases',
            desc: 'You test something usable very early, then every two weeks. Whatever nobody uses gets dropped along the way.',
          },
          {
            title: 'Once it is live',
            desc: 'You carry on alone, with another team, or with our subscription to keep the tool moving. In all three cases, the code is with you.',
          },
        ],
      },
      deliver: {
        title: 'What you take away',
        intro: 'At the end of a project, everything sits with you. It is not a paid extra.',
        items: [
          { title: 'The source code', desc: 'In your repository, in your name, with the full history.' },
          {
            title: 'The documentation',
            desc: 'Installation, day-to-day operation, and the technical decisions with the reasoning behind them.',
          },
          {
            title: 'Control of the accounts',
            desc: 'We can administer the technical accounts while we are working together. Whenever you ask, we sign over full control, with admin rights and the means to recover them.',
          },
          {
            title: 'A proper handover',
            desc: 'If you bring the work in-house, we train whoever picks it up.',
          },
        ],
      },
      areas: {
        title: 'Where we work',
        intro:
          'A team in Strasbourg and near Paris, working remotely with clients across France. We travel wherever the project needs us.',
      },
      sectors: {
        title: 'For which trades',
        intro:
          'Custom software earns its keep where off-the-shelf tools impose their boxes. A few trades where we know what to build:',
      },
    },

    audit: {
      metaTitle: 'Application audits and inherited systems',
      metaDescription:
        'An audit of the code, the deployment and the data: risks, maintenance costs, a plan for putting things right, and a costed comparison between keeping and rebuilding.',
      title: 'Before you keep it or rebuild it, you need to know what is actually there.',
      intro:
        'We examine your application and the technical environment around it without assuming the answer. The point is not to find fault, it is to give you the technical and financial grounds to decide what happens next.',
      scope: {
        title: 'What we look at',
        items: [
          {
            title: 'The code',
            desc: 'Architecture, readability, dependencies, tests, security, and whether a new team could take it on without starting over.',
          },
          {
            title: 'The technical environment',
            desc: 'Deployments, backups, monitoring, environments and the access that keeps the application running. Above all, whatever could take the service down.',
          },
          {
            title: 'The data',
            desc: 'Structure, quality, duplicates, access rights, flows and the migrations to plan for. A rebuild that works usually starts by working out what has to survive.',
          },
          {
            title: 'The hidden costs',
            desc: 'Licences, infrastructure bills, manual work, and the hours people spend working around the tool. The real cost is not all in the code.',
          },
        ],
      },
      perimeter: {
        title: 'A clear scope before we start',
        paragraphs: [
          'We audit the application and what keeps it running: its code, its architecture, its deployment, its database and its data flows. We do not dress that up as a full audit of your information systems.',
          'If the diagnosis needs to cover offensive security, networks, complex infrastructure or regulatory compliance, we bring in the specialists first and propose a scope and a price after that.',
        ],
      },
      deliver: {
        title: 'What you take away',
        intro:
          'Not a document for developers only. Something management, the business teams and the technical team can read together and decide from.',
        items: [
          {
            title: 'A report you can read',
            desc: 'Findings in plain language, backed by evidence and sorted by how much risk they carry.',
          },
          {
            title: 'A plan of action',
            desc: 'What to secure now, what to put right next, and what can reasonably wait.',
          },
          {
            title: 'A costed estimate',
            desc: 'What putting things right would cost and how long it would take, with the assumptions stated and anything left out of scope.',
          },
          {
            title: 'A reasoned choice',
            desc: 'Keeping it or rebuilding it, compared on cost, time, risk and how long each would last.',
          },
        ],
      },
      process: {
        title: 'How an audit runs',
        items: [
          {
            title: 'Scoping',
            desc: 'We talk to the people who use the tool, the people who maintain it and the people who pay for it, so we understand the context as well as the symptoms.',
          },
          {
            title: 'Analysis',
            desc: 'We work through the code, the data, the documentation and production with the right access. Every finding that matters gets verified.',
          },
          {
            title: 'Findings',
            desc: 'We present the conclusions, answer questions and hand over the documents. You can use them with us or with anyone else.',
          },
        ],
      },
      decision: {
        title: 'An audit is not an excuse to rebuild everything',
        paragraphs: [
          'An imperfect codebase can still be sound, worth keeping and possible to take on. We separate the flaws that are merely irritating from the risks that threaten the business.',
          'If what you have can be steadied, we set out a path to take it on in stages. If starting again costs less or carries less risk over the medium term, we say so, using the same figures.',
        ],
        pull: 'The conclusion has to hold even if you hand the work to someone else.',
      },
    },

    methode: {
      metaTitle: 'Our software development method',
      metaDescription:
        'How a request becomes a delivery: your queue, your order, one request at a time, and software you can take over at any point.',
      title: 'How we work.',
      intro:
        'A queue of requests, one delivery after another. You watch your software move forward continuously, and you decide the order.',
      stepsTitle: 'The path of a request',
      refusals: {
        title: 'What we will not do',
        items: [
          {
            title: 'A fixed price on an unknown scope',
            desc: 'Quoting firmly for work nobody has explored yet means either guessing wrong or padding the number. We scope first, then we price.',
          },
          {
            title: 'Code you could not take over',
            desc: 'No in-house framework, no dependency on one individual. Another team has to be able to carry on just by reading the repository.',
          },
          {
            title: 'A dependency you cannot leave',
            desc: 'We can administer the technical accounts while we are working together. If you take the work back in-house, we sign over full control with the documentation you need, and nothing goes down in the process.',
          },
        ],
      },
    },

    convictions: {
      metaTitle: 'Principles',
      metaDescription:
        'Why we build software that is useful, reversible and founded on dependencies you choose rather than inherit.',
      title: 'Dependency you choose, not dependency you inherit.',
      intro: 'What we think, and what it changes in practice on our projects.',
      valuesTitle: 'What that changes, in practice',
      paragraphs: [
        'We do not think American tools are bad. Most of them are excellent, and we used them for years. The problem is not their quality, it is the position you are in once you depend on them. A change of price, of terms or of policy, and you have no recourse.',
        'A company that controls neither its code, nor its data, nor its ability to recover the accounts its software runs on does not really own its tools. It rents them, on terms it never negotiated.',
        'Our job is to make that dependency something you choose rather than something you inherit: open standards, documented exports, account control that can be signed over, and a choice of suppliers we can justify. We prefer a European option where it does the job, without turning that into a promise detached from your situation.',
        'That is what we mean by digital sovereignty: being able to choose your dependencies, and to leave them. It is not a hosting package. It is a design constraint on everything we write, and the direction we are headed in.',
      ],
      sovereigntyLink: 'Digital sovereignty, in practice',
    },

    souverainete: {
      metaTitle: 'Digital sovereignty',
      metaDescription:
        'What digital sovereignty changes for a small business: reversible software, data you control, and European suppliers chosen rather than inherited.',
      title: 'Digital sovereignty is a capability, not a badge.',
      intro:
        'Being able to choose your dependencies, and to leave them. Here is what that means for your software, your data and your suppliers.',
      definition: {
        paragraphs: [
          'Digital sovereignty gets talked about a great deal, usually as a badge or a hosting offer. Our definition is more down to earth: a company is sovereign over its tools when it can choose its dependencies and walk away from them without putting the business at risk.',
          'The test is simple. If your vendor doubles its prices, if your supplier stops answering, if a provider changes its terms overnight: what happens next? If the answer is “we have no choice”, you do not own your tools. You rent them, on terms you never negotiated.',
          'Sovereignty is not something you declare. It is built project by project: in the choice of standards, in where the data is hosted, in who owns the code, and in who controls the technical accounts.',
        ],
      },
      practice: {
        title: 'What that changes on our projects',
        items: [
          {
            title: 'Open standards',
            desc: 'Documented data formats, widely used building blocks, no in-house framework. Whatever we build can be taken over by any competent team.',
          },
          {
            title: 'Your code, your data',
            desc: 'The repository is in your name with its full history, the exports are documented, and the database belongs to you, structure included.',
          },
          {
            title: 'Account control you can take back',
            desc: 'Hosting, domains, email: we can administer them while we work together, and we sign over full control whenever you ask.',
          },
          {
            title: 'European suppliers by preference',
            desc: 'Where the service is comparable, we choose a supplier under European law. And where no serious alternative exists, we say so.',
          },
        ],
      },
      europe: {
        title: 'Where Europe holds its own',
        paragraphs: [
          'Hosting is the clearest case. Several French hosts hold their own for most applications, and we are building Tensel to make that choice as easy as deploying with an American giant.',
          'In other areas the gap is still real. We will never recommend a worse tool purely because it is European: the choice is compared, explained, and fitted to your situation.',
        ],
        link: 'Discover Tensel',
      },
      faq: {
        title: 'Frequently asked questions',
        items: [
          {
            title: 'What is sovereign software?',
            desc: 'Software whose code, data and technical accounts you control. You can hand it to the team of your choice, host it where you like and leave with your data: sovereignty is measured by how easy it is to walk away, not by the flag on the brochure.',
          },
          {
            title: 'Is digital sovereignty the same thing as hosting in Europe?',
            desc: 'No. Hosting in Europe shields your data from non-European law, but software hosted in Paris whose code and exports you do not own is still a rental. Hosting is one part of the answer; reversibility is the test.',
          },
          {
            title: 'Should we replace every American tool?',
            desc: 'No, and we do not advise it. Many are excellent and some have no serious equivalent. Our rule: where the service is comparable, prefer a European supplier; where it is not, choose knowingly and keep a documented way out.',
          },
          {
            title: 'How do you make custom software reversible?',
            desc: 'Through choices you can verify: the code in a repository in your name, widespread standards rather than an in-house framework, operating documentation, documented data exports, and control of the technical accounts signed over on request.',
          },
          {
            title: 'Where do we start, concretely?',
            desc: 'With an inventory: who holds your accounts, your domain names, your code, your data? An audit of what you already run often shows the riskiest dependency is not the one you expected. It is also a far cheaper starting point than a forced migration.',
          },
        ],
      },
    },

    contact: {
      metaTitle: 'Contact',
      metaDescription:
        'Write to us about a project, about software you already run, or just to ask a question. We reply within 24 hours, seven days a week.',
      helpTitle: 'What helps us to know',
      helpItems: [
        'What your company does, in a sentence.',
        'The problem you want solved, or the task eating your time.',
        'Whether you already have a tool in place, and which one.',
        'Your deadline, if there is one.',
      ],
      helpNote: 'None of it is required. Three lines are plenty to start with.',
      form: {
        nameLabel: 'Your name, or your company',
        namePlaceholder: 'Optional',
        emailLabel: 'Your email address',
        emailPlaceholder: 'So that we can reply',
        messageLabel: 'Your message',
        messagePlaceholder: 'What you do, where you are stuck, what you want to build.',
        submit: 'Send message',
        sending: 'Sending…',
        success: 'Message sent. We will reply within 24 hours, seven days a week.',
        error: 'That did not send. Write to us directly at the address below.',
        hint: 'We use your message to reply to you, and for nothing else.',
        directLabel: 'Or write to us directly',
        copy: 'Copy',
        copied: 'Copied',
      },
    },

    mentionsLegales: {
      metaTitle: 'Legal notice',
      metaDescription:
        'Publisher, host and intellectual property for the La Française du Logiciel website.',
      title: 'Legal notice',
      intro:
        'The information required by article 6 of the French Act of 21 June 2004 on confidence in the digital economy.',
      publisher: {
        title: 'Site publisher',
        /* Registered identifiers and addresses are legal facts and stay as
           filed; only the labels are translated. */
        entries: [
          { label: 'Publisher', value: `${COMPANY.legalName}, sole trader (entrepreneur individuel)` },
          { label: 'Trading name', value: COMPANY.tradingName },
          { label: 'Registered office', value: COMPANY.address.oneLine },
          { label: 'SIREN', value: COMPANY.siren },
          { label: 'SIRET (registered office)', value: COMPANY.siret },
          { label: 'APE code', value: `${COMPANY.apeCode} — Publishing of application software` },
          { label: 'Registration', value: 'French national business register (RNE)' },
          { label: 'Director of publication', value: COMPANY.founder },
          { label: 'Contact', value: COMPANY.email },
        ],
      },
      host: {
        title: 'Host',
        entries: [
          { label: 'Host', value: 'Vercel Inc.' },
          { label: 'Address', value: '440 N Barranca Avenue #4133, Covina, CA 91723, United States' },
          { label: 'Contact', value: 'privacy@vercel.com' },
          { label: 'Website', value: 'vercel.com' },
        ],
      },
      ip: {
        title: 'Intellectual property',
        paragraphs: [
          'The text, the visual identity and the code of this site belong to Vincent Wendling unless stated otherwise. They may not be reproduced on another medium without written permission beforehand.',
          'Software we develop for our clients is not covered by that clause: those rights pass to the client on the terms set out in the contract.',
        ],
      },
    },

    confidentialite: {
      metaTitle: 'Privacy',
      metaDescription:
        'This site does not measure its audience and loads nothing from third parties. What we do with anything you send us.',
      title: 'This site collects nothing about you.',
      intro:
        'The shortest page on the site, and we would like to keep it that way. Here is exactly what happens when you read it.',
      sections: [
        {
          title: 'No tracking, no analytics',
          paragraphs: [
            'This site does not measure its audience and loads nothing from a third-party server. The fonts are served from our own domain rather than from an outside service.',
            'The only cookie here records the language you pick from the menu yourself. It holds “fr” or “en”, stays on your device, and does nothing beyond showing you the site in the right language. Until you change language, no cookie is set at all.',
            'Check it for yourself: open your browser’s network tab and look at the list of domains contacted. There is one.',
          ],
        },
        {
          title: 'What reaches us if you write',
          paragraphs: [
            'If you write to us, through the form or by email, we receive your address, your message and whatever you chose to put in it. We use that to reply and, where it goes further, to put a proposal together. None of it is sold, passed on, or used for cold outreach.',
            'We keep those exchanges for as long as we are working together, then for three years from the last contact. Accounting records tied to a project follow the statutory retention periods.',
          ],
        },
        {
          title: 'Where that data sits',
          paragraphs: [
            'The site is hosted by Vercel Inc., an American company, and its pages are served from Paris. Like any host, Vercel receives your IP address in order to answer you, and keeps technical logs. That data may be processed in the United States. Vercel is certified under the EU-U.S. Data Privacy Framework and commits to standard contractual clauses.',
            'Messages from the form reach us through Scaleway’s email relay, in France. Our mailboxes are in Europe, with a provider under European law.',
          ],
        },
        {
          title: 'Your rights',
          paragraphs: [
            'You can ask to see, correct or delete the data we hold about you, and object to us processing it. An email to contact@francaisedulogiciel.fr is enough, and we answer within a month.',
            'If our answer does not satisfy you, you can take the matter to the French data protection authority, the Commission nationale de l’informatique et des libertés (CNIL), at 3 place de Fontenoy, 75007 Paris.',
          ],
        },
      ],
    },
  },

  /**
   * The chrome around the location pages, whose copy lives in
   * content/locations/. French-only today, like the articles.
   */
  locations: {
    also: 'We also work',
    /** {place} is the location's `inPlace` form. */
    link: 'Custom software {place}',
    index: {
      metaTitle: 'Custom software in Alsace and the Paris region',
      title: 'Where we work.',
      description:
        'Custom software development in Strasbourg, Alsace, Paris and the Île-de-France region. Remote anywhere in France, on site in these regions.',
      intro:
        'We are based in Strasbourg and work remotely with clients across France. In these regions we also come to you, to scope a project or present an audit.',
    },
  },

  landing: {
    factsTitle: 'In short',
    facts: {
      who: { label: 'Who', value: '{company}, a software studio based in {city}.' },
      subscription: {
        label: 'Subscription',
        value: '{price} per month before VAT. Unlimited requests, handled one at a time, no commitment.',
      },
      project: {
        label: 'Fixed-price business tool',
        value: 'From {price} before VAT. One process from end to end, firm price in writing before we start.',
      },
      audit: { label: 'Audit of what you run', value: 'From {price} before VAT.' },
      code: { label: 'The code', value: 'Yours, in a repository in your name, documentation included.' },
    },
    faqTitle: 'Frequently asked questions',
  },

  /** Chrome around the industry pages of content/sectors/, same regime. */
  sectors: {
    also: 'See also',
    /** {sector} is the sector's `forSector` form. */
    link: 'Software {sector}',
    index: {
      metaTitle: 'Custom business software, industry by industry',
      title: 'Custom business software.',
      description:
        'Custom business software for construction, manufacturing, wholesale, training, accounting and law firms, and real estate. Code and documentation handed over.',
      intro:
        'The trades we build for most often. Yours is not listed? The method is the same: we start from the way you work.',
    },
  },

  /** Chrome around the comparison pages of content/comparisons/. French-only
      today, like the industry pages. */
  comparisons: {
    also: 'Compare also',
    index: {
      metaTitle: 'Agency, freelancer, consultancy or hire: compare with the subscription',
      title: 'Compare.',
      description:
        'The development subscription set against a web agency, a freelancer, a day-rate consultancy and a hire: price, lead time, commitment, ownership of the code.',
      intro:
        'There are other ways to get software built. We know them, and some will suit you better than we do. Here is when.',
    },
  },

  /**
   * The chrome around the articles. The articles themselves live in
   * content/articles/ and exist only in the language they were written in;
   * these strings wait for the first English article.
   */
  articles: {
    metaTitle: 'Articles',
    metaDescription:
      'Our writing on custom software, inherited systems and digital sovereignty.',
    title: 'Articles.',
    intro:
      'What we learn building software its users own: custom development, inherited systems, digital sovereignty.',
    /** {date} is replaced by the article's own date, already localised. */
    published: 'Published on {date}',
    updated: 'Updated on {date}',
    /** {name} is the author's name. */
    by: 'By {name}',
    read: 'Read the article',
    all: 'All articles',
    feed: 'RSS feed',
  },

  /**
   * The markdown rendering of the site, served to clients that ask for
   * text/markdown. Only the wrapper around the page's own copy lives here;
   * the body is the same catalogue entries the HTML renders.
   */
  markdown: {
    seeAlso: 'See also',
    /** {language} is replaced by the other language's own name. */
    otherLanguage: 'This page in {language}',
    home: 'Home',
    allPages: 'Every page',
    notFoundTitle: 'Page not found',
    notFoundIntro:
      'No page lives at this address. Here are the pages of the site, along with the sitemap and the instructions written for agents.',
  },

  footer: {
    tagline: 'Your company’s development team.',
    madeIn: 'Made in France',
    flag: 'French flag',
    columns: [
      {
        key: 'offre',
        title: 'What we do',
        links: [
          { label: 'The subscription', href: anchorPath('home', 'en', ANCHORS.offer) },
          { label: 'Custom development', href: path('conseil', 'en') },
          { label: 'Audits and inherited systems', href: path('audit', 'en') },
          { label: 'Method', href: path('methode', 'en') },
          { label: 'Questions', href: anchorPath('home', 'en', ANCHORS.questions) },
        ],
      },
      {
        key: 'entreprise',
        title: 'The company',
        links: [
          { label: 'Principles', href: path('convictions', 'en') },
          { label: 'Digital sovereignty', href: path('souverainete', 'en') },
          { label: 'Tensel, our hosting', href: TENSEL_URL },
        ],
      },
      {
        key: 'contact',
        title: 'Contact',
        links: [
          { label: 'Book a call', href: path('contact', 'en') },
          { label: 'contact@francaisedulogiciel.fr', href: 'mailto:contact@francaisedulogiciel.fr' },
        ],
      },
    ],
    byRegion: 'By region',
    byTrade: 'By trade',
    byAlternative: 'Compare',
    /** {year} is replaced at render time. */
    copyright: '© {year} La Française du Logiciel. All rights reserved.',
    legal: 'Legal notice',
    privacy: 'Privacy',
    legalLabel: 'Legal information',
  },
} as const
