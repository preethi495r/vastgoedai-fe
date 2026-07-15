// packages/config/src/i18n/en.ts
// English translations (placeholder for future)

import type { Translations } from './nl'

export const en: Translations = {
  // Common UI elements
  common: {
    login: 'Login',
    signup: 'Sign up',
    logout: 'Logout',
    getStarted: 'Get started',
    learnMore: 'Learn more',
    contact: 'Contact',
    pricing: 'Pricing',
    blog: 'Blog',
    about: 'About',
    backToHome: 'Back to home',
    tryAgain: 'Try again',
    loading: 'Loading...',
    search: 'Search',
    close: 'Close',
    menu: 'Menu',
    submit: 'Submit',
    cancel: 'Cancel',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    yes: 'Yes',
    no: 'No',
    or: 'or',
    and: 'and',
  },

  // Navigation
  nav: {
    home: 'Home',
    products: 'Product',
    forRealtors: 'For Realtors',
    forArchitects: 'For Architects',
    forHomeowners: 'For Homeowners',
    features: 'Features',
    demo: 'Demo',
  },

  // Home page
  home: {
    hero: {
      title: 'Everything changes when possibilities are clear',
      subtitle: 'Get direct insight into the Omgevingswet, zoning plans, spatial plans, and local regulations for your address.',
      cta: 'Get started',
      secondaryCta: 'Watch demo',
    },
    benefits: {
      surtitle: 'How vastgoedai helps',
      title: 'Our benefits',
      subtitle: 'With the vastgoedai report you quickly gain insight and clarity in zoning plans, village passports, building regulations and municipal rules. Save time, costs and make decisions with confidence.',
      items: [
        {
          title: 'Faster decisions',
          description: '',
        },
        {
          title: 'Cost-saving',
          description: '',
        },
        {
          title: 'Always up-to-date',
          description: '',
        },
      ],
    },
    howItWorks: {
      title: 'See immediately what is possible with your home',
      subtitle: 'How does it work?',
      steps: [
        {
          title: 'You search for a home',
          description: '',
        },
        {
          title: 'Our AI checks all rules',
          description: '',
        },
        {
          title: 'You receive a report',
          description: '',
        },
      ],
      resultLabel: 'AI Zoning plan report',
    },
    testimonials: {
      surtitle: 'Case studies',
      title: 'Case studies',
      subtitle: 'Results of the vastgoedai report for housing projects.',
    },
    faq: {
      surtitle: 'FAQ',
      title: 'FAQ',
      subtitle: 'Frequently asked questions about our Quick Scan',
    },
    cta: {
      surtitle: 'Get started',
      title: 'Want to decide faster with certainty and current data?',
      subtitle: 'Try the report today — custom pricing',
      button: 'Get started',
    },
    stats: {
      municipalities: 'Municipalities',
      checksCompleted: 'Checks completed',
      timeSaved: 'Time saved',
      satisfaction: 'Customer satisfaction',
    },
    videoBubble: {
      label: 'Click here to know what we offer',
      closeLabel: 'Close video',
    },
  },

  // Pricing page
  pricing: {
    title: 'Pricing',
    marketComparisonBanner: 'Compare with market prices — a preliminary investigation (from quick scan to extensive) at a local consultancy costs €300 – €3,500 per province. With us: from €69',
    marketComparisonBannerEmphasis: 'With us: from €69',
    marketComparisonBannerLink: 'View market prices by province',
    description: 'View the prices and subscriptions of vastgoedai. Flexible options for individuals, realtors and real estate professionals.',
    monthly: 'Monthly',
    yearly: 'Yearly',
    perMonth: 'per month',
    perYear: 'per year',
    mostPopular: 'Most Popular',
    getStarted: 'Get started',
    startNow: 'Start now',
    getFree: 'Get started free',
    contactSales: 'Contact Sales',
    features: 'Included',
    compareFeatures: 'Compare all features',
    moneyBackGuarantee: '14-day money-back guarantee',
    contactQuestion: 'Questions about our pricing?',
    contactText: 'Contact us for personal advice or a demo.',
    creditPacksTitle: 'Credit packs',
    creditPacksSubtitle: 'Would you rather work without a subscription? Buy credit packs and only pay when you use them.',
    perCredit: 'per credit',
    savings: '{amount}% off',
    plans: {
      payAsYouGo: {
        name: 'Pay-as-you-go',
        description: 'For trying us once, or a one-off property check',
        price: '€0',
        period: 'pay per report',
        features: [
          { text: 'Pay per detailed report — starts from €69', included: true },
          { text: 'Detailed reports stay in your account forever', included: true },
          { text: 'No ongoing chat access', included: false },
          { text: 'No discounts on credit packs', included: false },
        ],
      },
      starter: {
        name: 'Starter',
        description: 'For homeowners and buyers exploring 1–2 projects',
        price: '€69',
        period: 'per month',
        vatNote: 'excl. VAT',
        credits: '90 credits per month',
        features: [
          { text: 'Detailed reports (from 69 credits)', included: true },
          { text: 'Unlimited chat access (4 credits per question)', included: true },
          { text: 'Buy extra credits at a discount', included: true },
          { text: 'Unused credits roll over', included: true },
          { text: 'Cancel anytime', included: true },
        ],
      },
      professional: {
        name: 'Professional',
        description: 'For realtors, architects, and active investors',
        price: '€179',
        period: 'per month',
        vatNote: 'excl. VAT',
        highlight: '3× the credits of Starter — better value per credit',
        credits: '275 credits per month',
        features: [
          { text: 'Detailed reports (from 69 credits)', included: true },
          { text: 'Unlimited chat access (4 credits per question)', included: true },
          { text: 'Buy extra credits at a discount', included: true },
          { text: 'Unused credits roll over', included: true },
          { text: 'Early access to new features', included: true },
          { text: 'Priority support', included: true },
          { text: 'Cancel anytime', included: true },
        ],
      },
      business: {
        name: 'Business',
        description: 'For agencies and firms working at scale',
        price: '€329',
        period: 'per month',
        vatNote: 'excl. VAT',
        highlight: '2× the credits of Professional — best value per credit',
        credits: '550 credits per month',
        features: [
          { text: 'Detailed reports (from 69 credits)', included: true },
          { text: 'Unlimited chat access (4 credits per question)', included: true },
          { text: 'Buy extra credits at a discount', included: true },
          { text: 'Unused credits roll over', included: true },
          { text: 'Early access to new features', included: true },
          { text: 'Priority support', included: true },
          { text: 'Dedicated account contact', included: true },
          { text: 'Cancel anytime', included: true },
        ],
      },
    },
    comparisonTable: {
      title: 'Compare all features',
      columnHeaders: ['Feature', 'Pay-as-you-go', 'Starter', 'Professional', 'Business'],
      rows: [
        { label: 'Credits per month', values: ['0', '90', '275', '550'] },
        { label: 'Chat access', values: ['—', '✓', '✓', '✓'] },
        { label: 'Credits roll over', values: ['—', '✓', '✓', '✓'] },
        { label: 'Extra credits at a discount', values: ['—', '✓', '✓', '✓'] },
        { label: 'Early access to new features', values: ['—', '—', '✓', '✓'] },
        { label: 'Priority support', values: ['—', '—', '✓', '✓'] },
        { label: 'Dedicated account contact', values: ['—', '—', '—', '✓'] },
      ],
    },
    creditPacks: {
      small: {
        name: '10 Credits',
        price: '€10.00',
        perCredit: '€1.00',
      },
      medium: {
        name: '50 Credits',
        price: '€45.00',
        perCredit: '€0.90',
        savings: '10',
      },
      large: {
        name: '100 Credits',
        price: '€85.00',
        perCredit: '€0.85',
        savings: '15',
      },
    },
  },

  // Audience pages
  audiences: {
    realtors: {
      title: 'For Realtors',
      subtitle: 'Give your clients immediate clarity about building possibilities. No more hours searching through zoning plans – our report analyzes it for you.',
      cta: 'Try it with your next listing',
      benefits: [
        {
          title: 'Stand out',
          description: 'Offer extra value to your clients with instant insights',
        },
        {
          title: 'Save time',
          description: 'No more manual research on zoning plans',
        },
        {
          title: 'Build trust',
          description: 'Show that you are an expert in every aspect',
        },
      ],
    },
    architects: {
      title: 'For Architects',
      subtitle: 'All spatial and building technical frameworks immediately clear. From maximum heights to daylight calculations – so your design is feasible from sketch one.',
      cta: 'Try it on your next project',
      benefits: [
        {
          title: 'Prevent revisions',
          description: 'Know immediately what is and is not possible at a location',
        },
        {
          title: 'Design more efficiently',
          description: 'Start every project with the right constraints',
        },
        {
          title: 'Happy clients',
          description: 'Deliver projects on time and within budget',
        },
      ],
    },
    homeowners: {
      title: 'For Homeowners',
      subtitle: 'Extending, adding a dormer, splitting or renovating? Discover within minutes what is allowed at your address – without having to wade through complicated zoning plans yourself.',
      cta: 'View the possibilities for my address',
      benefits: [
        {
          title: 'Clarity upfront',
          description: 'Know what is possible before spending money',
        },
        {
          title: 'Save costs',
          description: 'Avoid expensive surprises at the municipality',
        },
        {
          title: 'Easy to use',
          description: 'No technical knowledge required',
        },
      ],
    },
  },

  // Products page
  products: {
    title: 'Products',
    description:
      'Discover how vastgoedai works — from address input to full report. AI-powered analysis of zoning plans, building codes and local regulations.',
    hero: {
      label: 'Products',
      heading: 'One platform for all your questions about building possibilities',
      headingEmphasis: 'building possibilities',
      subtitle:
        'Enter an address, select your renovation or ask a question — and receive insight within minutes based on official regulations.',
      videoCta: 'Watch video',
      sampleCta: 'View sample report',
    },
    offering: {
      sectionTag: 'What you get',
      heading: 'Two ways to gain insight',
      headingEmphasis: 'insight',
      rapport: {
        title: 'Report',
        description:
          'One complete report per renovation type that bundles all rules, dimensions and possibilities in one clear document.',
        highlights: [
          'All regulations in one document',
          'PDF download to share',
          'Step-by-step plan and success probability',
          'Source references to official sources',
        ],
        idealFor: 'Ideal for: a complete picture before you start.',
        pricingHint: 'Price per report',
      },
      chat: {
        title: 'Chat',
        description:
          'Ask a targeted question and get a direct answer about your specific situation — without a full report.',
        highlights: [
          'Direct answer to your question',
          'Follow-up questions possible',
          'Source references to official sources',
        ],
        idealFor: 'Ideal for: a quick check or a specific answer.',
        pricingHint: 'Price per conversation',
      },
    },
    pipeline: {
      sectionTag: 'How it works',
      heading: 'From address to insight',
      headingEmphasis: 'insight',
      steps: {
        address: {
          label: 'Step 1',
          title: 'Enter your address and request',
          body: 'Enter your postcode, house number and your wish. We do the rest.',
        },
        rapportFork: {
          title: 'Select your renovation type',
          body: 'Choose from 9 renovation types for a structured report.',
        },
        chatFork: {
          title: 'Ask your question',
          body: 'Ask anything about rules, possibilities or permits.',
        },
        bag: {
          label: 'Step 2',
          title: 'Retrieve building information',
          body: 'Your address is enriched with build year, area and housing type from the BAG.',
        },
        sources: {
          label: 'Step 3',
          title: 'Retrieve regulations',
          body: 'We query 6+ official government sources simultaneously.',
        },
        analysis: {
          label: 'Step 4',
          title: 'AI analysis',
          body: 'Our AI analyses all regulations specific to your address and situation.',
        },
        outputRapport: {
          title: 'Full report',
          body: 'With PDF download, success probability, step-by-step plan and source references.',
        },
        outputChat: {
          title: 'Direct answer',
          body: 'With source references and the ability to ask follow-up questions.',
        },
      },
      mockup: {
        addressLabel: 'Address',
        chatPlaceholder: 'Can I install a dormer...',
        analysisStatus: 'Analysing...',
        analysisQuote:
          'Based on the zoning plan, a rear extension of up to 4 meters depth is permitted...',
        pdfBadge: 'PDF',
      },
    },
    sources: {
      sectionTag: 'Our sources',
      heading: 'Directly connected to official government sources',
      headingEmphasis: 'government sources',
      subtitle:
        'Every statement in your report is traceable to the original source.',
      citationLabel: 'Example source reference:',
      citationSource: 'Zoning Plan Centre | Art. 4.2.1',
      citationQuote:
        'The maximum gutter height is 6 meters and the maximum ridge height is 10 meters.',
      items: [
        { name: 'Kadaster', description: 'Land registry and parcel boundaries' },
        { name: 'PDOK', description: 'Maps and geodata' },
        {
          name: 'Omgevingsloket',
          description: 'Municipal planning portal',
        },
        { name: 'BAG', description: 'Addresses and buildings' },
        { name: 'Overheid.nl', description: 'Laws and regulations' },
        {
          name: 'Ruimtelijkeplannen',
          description: 'Zoning plans',
        },
      ],
    },
    rapport: {
      sectionTag: 'Report',
      heading: 'Everything at a glance',
      headingEmphasis: 'glance',
      subtitle:
        'A complete report per renovation type with source references, success probability and a step-by-step plan.',
      annotations: ['Success probability', 'Dimensions', 'Step-by-step plan', 'Source reference'],
      featuresHeading: 'What is included in each report:',
      features: [
        {
          title: 'What is and isn\'t allowed',
          description:
            'Clear explanation of the rules that apply to your address.',
        },
        {
          title: 'Maximum dimensions',
          description: 'Heights, depths, distances to property boundaries.',
        },
        {
          title: 'Permit required or exempt',
          description: 'Immediate clarity on permit requirements.',
        },
        {
          title: 'Building code requirements',
          description:
            'Technical requirements: daylight, ventilation, construction.',
        },
        {
          title: 'Success probability',
          description:
            'Assessment of the feasibility of your plans.',
        },
        {
          title: 'Step-by-step plan',
          description: 'Concrete next steps for your situation.',
        },
      ],
      downloadCta: 'Download sample report',
    },
    chat: {
      sectionTag: 'Chat',
      heading: 'Ask your question, get a direct answer',
      headingEmphasis: 'direct answer',
      subtitle:
        'An AI assistant that knows the regulations and answers in your context.',
      questionsLabel: 'Example questions:',
      questions: [
        'Can I install a roof dormer?',
        'What are the maximum dimensions for an extension?',
        'Can I split my house?',
        'Do I need a permit?',
      ],
      features: [
        {
          title: 'Follow-up questions',
          description:
            'Ask follow-up questions about your specific situation.',
        },
        {
          title: 'Conversations saved',
          description:
            'Your conversation history is saved and always accessible.',
        },
        {
          title: 'Source references',
          description:
            'Every answer includes references to the official source.',
        },
      ],
      mockup: {
        headerTitle: 'vastgoedai Chat',
        userMessage: 'Can I install a roof dormer?',
        aiResponse:
          'Based on the zoning plan for your address, a roof dormer on the rear side is permit-exempt, provided the height does not exceed 1.5 meters above the gutter line and the dormer is placed at least 0.5 meters from the roof edge.',
        citationLabel: 'Zoning Plan Art. 4.2',
        userFollowUp: 'What if I also want to extend?',
        inputPlaceholder: 'Type your question...',
      },
    },
    renovationTypes: {
      heading: '9 analyses, one platform',
      headingEmphasis: 'one platform',
      types: [
        { title: 'Extension', description: 'Rear and side extensions' },
        { title: 'Roof dormer', description: 'Roof windows and dormers' },
        {
          title: 'Outbuilding',
          description: 'Shed, garage or garden house',
        },
        {
          title: 'Swimming pool',
          description: 'Pool or jacuzzi in the garden',
        },
        {
          title: 'Basement',
          description: 'Basement construction and renovation',
        },
        {
          title: 'Energy subsidy',
          description: 'Insulation and sustainable upgrades',
        },
        { title: 'Sunroom', description: 'Glass extension' },
        {
          title: 'Care facility',
          description: 'Care home conversion',
        },
        {
          title: 'House splitting',
          description: 'Dividing into multiple units',
        },
      ],
    },
    comparison: {
      sectionTag: 'The difference',
      heading: 'Without vastgoedai vs. with vastgoedai',
      headingEmphasis: 'with vastgoedai',
      withoutLabel: 'Without',
      withLabel: 'With vastgoedai',
      rows: [
        {
          without: '4-6 weeks waiting',
          withvastgoedai: 'Within minutes',
        },
        {
          without: '€1,500 - €3,000+',
          withvastgoedai: 'Fraction of the cost',
        },
        {
          without: 'Call consultancy, wait for appointment',
          withvastgoedai: 'Enter address, receive report',
        },
        {
          without: 'No source references',
          withvastgoedai: 'Every rule traceable',
        },
        {
          without: 'One renovation type at a time',
          withvastgoedai: '9 analyses at once',
        },
        {
          without: 'Static PDF report',
          withvastgoedai: 'Interactive + chat',
        },
      ],
    },
    coverage: {
      number: '342',
      label: 'municipalities',
      subtitle:
        '100% of the Netherlands. Zoning plan + Building code + Local regulations.',
    },
    audience: {
      sectionTag: 'For whom?',
      heading: 'One report, three perspectives',
      headingEmphasis: 'three perspectives',
      subtitle:
        'The same data, tailored to your role. Each report emphasises what is relevant to you.',
      tabs: [
        {
          key: 'huiseigenaren',
          label: 'Homeowners',
          subtitle: 'Understandable language, no jargon.',
          highlights: [
            { title: 'Can I do this? Yes or no, immediately clear' },
            {
              title:
                'Step-by-step plan: what do I need to arrange and in what order?',
            },
            { title: 'Cost estimate and timeline' },
          ],
          frameTitles: ['Summary', 'Step-by-step plan'],
          linkText: 'More information →',
        },
        {
          key: 'makelaars',
          label: 'Realtors',
          subtitle: 'Professional report to share with buyers.',
          highlights: [
            {
              title:
                'PDF report ready to share at a viewing',
            },
            {
              title:
                'Building possibilities per address as a selling point',
            },
            { title: 'Multiple renovation types in one overview' },
          ],
          frameTitles: ['Property potential', 'Renovation overview'],
          linkText: 'More information →',
        },
        {
          key: 'architecten',
          label: 'Architects',
          subtitle: 'Technical frameworks from sketch one.',
          highlights: [
            {
              title:
                'Zoning plan + Building code in one overview',
            },
            {
              title:
                'Maximum heights, building lines, building percentages',
            },
            { title: 'Daylight, ventilation and construction requirements' },
          ],
          frameTitles: ['Dimensions', 'Building code'],
          linkText: 'More information →',
        },
      ],
    },
    cta: {
      heading: 'Discover what is possible at your address',
      headingEmphasis: 'your address',
      subtitle:
        'Enter your address and receive insight into building possibilities within minutes.',
      button: 'Start your check',
    },
  },

  // About page
  about: {
    title: 'About us',
    description:
      'Learn more about vastgoedai — the team behind the AI-driven real estate analysis for the Dutch real estate market.',
    hero: {
      label: 'About vastgoedai',
      heading: 'We make the rules understandable for everyone',
      headingEmphasis: 'rules',
      body: 'Whether it concerns building, splitting, extending or any other construction project, the applicable rules and regulations are scattered across different municipalities and sources. We believe everyone has the right to fast, clear information and insight into the possibilities, without having to wait for weeks.',
    },
    founders: {
      sectionTag: 'The founders',
      heading: 'Two experiences, one frustration',
      headingEmphasis: 'frustration',
      subtitle:
        'vastgoedai was not born from a whiteboard session. It started with real problems, at real addresses.',
      michel: {
        name: 'Michel Smits',
        role: 'Co-Founder',
        quote:
          'I experienced firsthand how much time it takes to split a plot. It was completely unclear what the next step in the process was.',
        bodyFirst:
          'Weeks spent on the phone with a consultancy to navigate zoning plans. What is the next step. And then the question: what subsidies are actually possible? Nowhere was it clearly described.',
        bodySecond:
          'That chaos made it clear that something fundamentally had to improve.',
      },
      sreeram: {
        name: 'Sreeram Ramesh',
        role: 'Co-Founder',
        quote:
          'As a real estate investor, I wanted direct and clear insight into the zoning of a property, without high costs, in order to make the right decisions quickly.',
        bodyFirst:
          'What functions are allowed at an address? Can it be split? Is a permitted extension possible? Questions every investor needs to answer quickly, but that typically lead to endless questions and unclear answers.',
        bodySecond:
          'The information existed, but was accessible to no one.',
      },
    },
    origin: {
      sectionTag: 'How it started',
      heading: 'From idea to platform in one evening',
      headingEmphasis: 'one evening',
      timeline: [
        {
          dateLabel: 'Evening one',
          dateSubtitle: 'AI Salon Amsterdam, 2025',
          title: 'The idea gets validated',
          body: 'The idea for vastgoedai emerged during a conversation at AI Salon Amsterdam. That same evening, the idea was tested with several realtors and homeowners to gauge whether the problem actually existed. Their reaction was immediate: this is exactly what the market is missing.',
          advisors: [
            { name: 'Danny Pellegrom', company: 'Beste Prijs Makelaar' },
          ],
        },
        {
          dateLabel: 'Day two',
          dateSubtitle: 'The next day',
          title: 'An architect joins',
          body: 'The next day, architects from our network were brought in. They added the professional perspective: how does an architect look at zoning plans and what does a client really need before the design begins? And how many hours of work does this save per project?',
          advisors: [{ name: 'Sylvia Hop', company: 'Architect' }],
        },
        {
          dateLabel: 'Weeks later',
          dateSubtitle: 'Market validation',
          title: 'The construction and real estate sector confirms the need',
          body: 'A few weeks after MVP development began, more realtors, draftsmen and construction firms joined the validation. Their perspective confirmed what Michel and Sreeram already suspected: both the buying party and the executing party run into the same regulations.',
          advisors: [{ name: 'Danish', company: 'M&D Real Estate' }],
        },
        {
          dateLabel: 'Months later',
          dateSubtitle: 'After much work',
          title: 'vastgoedai works',
          body: 'After months of building, testing and refining, dozens of interviews with homeowners, renovators and professionals, vastgoedai works. With reports that make clear what is possible at an address: a step-by-step plan, the chances of success for a renovation, and the rules that apply to your municipality with the corresponding subsidies.',
          advisors: [] as { name: string; company: string }[],
        },
      ],
    },
    milestones: [
      {
        title: 'Available on Funda',
        body: 'Our reports are available for properties on Funda. This way we help home buyers understand what is possible with a property even before the viewing, so they can look directly into the future. Including our subsidies and financing benefits, which can sometimes amount to as much as €150,000.00 per address.',
      },
      {
        title: 'All 342 municipalities',
        body: 'Through bestemmingsplan.com we provide insight into the rules of all 342 Dutch municipalities. Search by address, view the current zoning plan and understand the possibilities.',
      },
      {
        title: 'Tested with professionals',
        body: 'We ran dozens of interviews and tests with architects, renovators and owners to make the reports as clear as possible — with a concrete step-by-step plan and realistic success rates.',
      },
    ],
    mission: {
      eyebrow: 'Our mission',
      statement:
        'The Netherlands is ready for fast insight into zoning plans, building possibilities, subsidies and financing benefits.',
      statementEmphasis: 'fast insight',
      body: 'We believe everyone has the right to clear insights into rules and regulations. That is why we are building a platform for homeowners, real estate investors and professionals in the construction sector — so that regulation is no longer an obstacle, but a starting point.',
      cta: 'See what is possible at your address',
    },
  },

  // Contact page
  contact: {
    title: 'Contact',
    subtitle: 'Have questions about our services or want to learn more about what we can do for you? Feel free to get in touch.',
    subtitleEmphasis: 'get in touch',
    description: 'Contact vastgoedai. We are happy to help you with questions about our real estate analysis services.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    email: 'info@vastgoedai.com',
    phone: '+31 6 40765306',
    reachOutText: 'Our team is ready to help you. Whether it\'s a question about our reports, pricing, or a demo, we\'d love to hear from you.',
    officeHours: 'Availability',
    officeHoursText: 'Monday to Friday, 09:00 – 17:00 hrs',
    responseTime: 'Response time',
    responseTimeText: 'We aim to respond to your message within 24 hours.',
    form: {
      heading: 'Send us a message',
      name: 'Name',
      namePlaceholder: 'First and last name',
      email: 'Email address',
      emailPlaceholder: 'name@email.com',
      phone: 'Phone number',
      phonePlaceholder: '+31 6 12345678',
      inquiryType: 'Inquiry type',
      inquiryPlaceholder: 'Select an option',
      inquiryOptions: {
        particulier: 'Homeowner',
        makelaar: 'Realtor',
        architect: 'Architect',
        ontwikkelaar: 'Developer',
        anders: 'Other',
      },
      message: 'Message',
      messagePlaceholder: 'Tell us how we can help you...',
      submit: 'Send message',
      submitting: 'Sending...',
      successHeading: 'Message sent!',
      successText: 'Thank you for your message. We will get back to you as soon as possible, usually within 24 hours.',
      errorText: 'Something went wrong while sending. Please try again or contact us via email.',
      retry: 'Try again',
      required: 'Required field',
      invalidEmail: 'Please enter a valid email address',
    },
  },

  // Error pages
  errors: {
    notFound: {
      title: '404',
      heading: 'Page not found',
      message: 'The page you are looking for does not exist or has been moved.',
    },
    serverError: {
      title: 'Oops!',
      heading: 'Something went wrong',
      message: 'We are working to fix this.',
    },
    unauthorized: {
      title: 'No access',
      heading: 'You do not have access to this page',
      message: 'Log in to continue.',
    },
    rateLimited: 'Too many requests. Please try again in a minute.',
  },

  // Footer
  footer: {
    description: 'AI-powered permit check for the Dutch real estate market.',
    newsletter: {
      title: 'Stay informed',
      placeholder: 'Your email address',
      button: 'Subscribe',
      success: 'Thank you for subscribing!',
    },
    links: {
      product: 'Product',
      company: 'Company',
      legal: 'Legal',
      support: 'Support',
    },
    privacy: 'Privacy policy',
    terms: 'Terms of service',
    cookies: 'Cookie policy',
    copyright: '© {year} vastgoedai. All rights reserved.',
  },

  // Municipality pages
  municipality: {
    title: 'Building permit {name}',
    metaTitle: 'Building permit {name} | Zoning check',
    intro: 'Everything about building permits in {name}',
    permits: 'Available permits',
    regulations: 'Local regulations',
    statistics: 'Statistics',
    popularProjects: 'Popular projects in {name}',
    cta: 'Check your building plans in {name}',
    backToProvince: 'Back to {province}',
  },

  // Permit pages
  permit: {
    title: '{type} permit',
    metaTitle: 'Apply for {type} permit | Bestemmingsplan',
    requirements: 'Requirements',
    process: 'Application process',
    costs: 'Costs',
    duration: 'Processing time',
    documents: 'Required documents',
    tips: 'Tips for your application',
    cta: 'Start your {type} application',
    relatedPermits: 'Related permits',
  },

  // Province listing page (/kosten-vooronderzoek-bestemmingsplan)
  provincesListing: {
    title: 'Price comparison',
    metaDescription: 'Real estate data per province in the Netherlands. View regional prices, local advisory firms and market statistics for zoning plan research.',
    subtitle: 'Local advisory firms vs vastgoedai',
    subtitleEmphasis: 'vastgoedai',
    pricingBandwidth: 'What do you pay as a private individual?',
    quickscanLabel: 'Quick scan zoning plan / environmental plan (basic)',
    quickscanNote: '2 weeks delivery time - with us 24 hours.',
    extendedResearchLabel: 'Extended research (incl. policy documents / village passport)',
    externalResearchLabel: 'External research (noise, environment, traffic, nitrogen)',
    hourlyRateLabel: 'Hourly rate advisor / planner',
    pricingMethodsTitle: 'How prices are often offered',
    localExamplesTitle: 'Local examples in {name}',
    vastgoedaiIntroBlock: 'With vastgoedai: from € 69.00 within 14 min, for all of Noord-Holland. Compare with the market prices below.',
    vastgoedaiIntroBlockEmphasis: '€ 69.00 within 14 min',
  },

  // Province detail pages (/kosten-vooronderzoek-bestemmingsplan/[slug])
  province: {
    title: 'Building permits in {name}',
    metaTitle: 'Building permits {name} | All municipalities',
    intro: 'Find information about building permits in all municipalities of {name}',
    municipalities: 'Municipalities in {name}',
    viewAll: 'View all municipalities',
  },

  // Knowledge base
  knowledge: {
    title: 'Knowledge base',
    subtitle: 'Everything you need to know about building permits',
    search: 'Search the knowledge base',
    categories: 'Categories',
    popularArticles: 'Popular articles',
    relatedArticles: 'Related articles',
    lastUpdated: 'Last updated: {date}',
    readTime: '{minutes} min read',
  },

  // Chat/App
  chat: {
    title: 'Permit check',
    welcome: 'Welcome to the permit check',
    placeholder: 'Ask your question about building permits...',
    send: 'Send',
    thinking: 'Thinking...',
    newChat: 'New chat',
    history: 'Chat history',
    clearHistory: 'Clear history',
    addressPrompt: 'What is the address of your project?',
    planPrompt: 'What do you want to build or renovate?',
    citations: {
      viewSource: 'View source',
      more: '+{count} more',
      sourcesHeading: 'Sources',
    },
    feedback: {
      copied: 'Copied!',
      copy: 'Copy',
      helpful: 'Helpful',
      notHelpful: 'Not helpful',
      addComment: 'Add comment',
      commentPlaceholder: 'Add feedback...',
      submit: 'Submit',
      submitted: 'Feedback submitted',
      error: 'Not saved',
    },
    categoryTray: {
      label: 'Report categories',
      header: 'Quick scan report',
    },
    input: {
      sendMessage: 'Send message',
      helperDesktop: 'Enter to send, Shift+Enter for a new line',
      helperMobile: 'Tap to send',
      placeholderFollowUp: 'Ask a follow-up question or select a category for a new report...',
      placeholderWithCategories: 'Add extra questions or information... (optional)',
      placeholderDefault: 'Ask your question about your property...',
      placeholderNoAddress: 'Enter an address first to get started',
    },
    sidebar: {
      chatOptions: 'Chat options',
      openSidebar: 'Open sidebar',
      minimizeSidebar: 'Minimize sidebar',
      closeMenu: 'Close menu',
      noChats: 'No previous chats',
      star: 'Star',
      rename: 'Rename',
      delete: 'Delete',
    },
    artifact: {
      copy: 'Copy',
      copyMarkdown: 'Copy Markdown',
      copyHtml: 'Copy HTML',
      download: 'Download',
      downloadPdf: 'Download as PDF',
      close: 'Close',
      loading: 'Loading...',
      generating: 'Report is being generated...',
      report: 'REPORT',
      generatingShort: 'Generating...',
      clickToView: 'Click to view report',
    },
    dataSources: {
      options: 'Options',
      label: 'Data sources',
    },
    openMenu: 'Open menu',
    reportSelector: {
      heading: 'How can I help you?',
      addressLabel: 'Address',
      addressPlaceholder: 'Start typing…',
      addressNoResults: 'No results found',
      addressLoading: 'Searching addresses…',
      addressError: 'Failed to fetch address. Please try again.',
      addressClear: 'Clear address',
      helperText: 'Enter an address and ask your question or select a category for a report',
    },
    profile: {
      menu: 'Profile menu',
      iAmA: 'I am a',
      logout: 'Log out',
      defaultUser: 'User',
      personas: {
        realestate: {
          label: 'Homeowner & real estate',
          subtitle: 'owners, realtors, appraisers, portfolio managers',
        },
        construction: {
          label: 'Construction & permits',
          subtitle: 'architects, draftsmen, contractors, advisors',
        },
      },
    },
    map: {
      googleMaps: 'Google Maps',
      map: 'Map',
      cadastral: 'Cadastral',
    },
    streamErrors: {
      generic: 'Something went wrong. Please try again.',
      unauthorized: 'Your session has expired. Please log in again to continue.',
      notAuthenticated: 'You are not signed in.',
      chatRequiresSubscription: 'Chat is only available with a subscription.',
      insufficientCredits: 'You don\u2019t have enough credits for this request.',
      rateLimited: 'Too many requests. Please try again shortly.',
      invalidInput: 'Invalid input. Please check the address and categories.',
      internalError: 'Something went wrong on our side.',
      networkError: 'Connection error. Please check your internet connection.',
      streamDisconnected: 'The connection dropped before the report was finished.',
      emptyResponse: 'No response received from the server.',
      reportNotRecovered: 'The report wasn\u2019t completed because the connection was lost. Your credits have been refunded \u2014 send the request again.',
    },
    errorActions: {
      retry: 'Try again',
      retryIn: 'Retry in {seconds}s',
      retrying: 'Retrying\u2026',
      loginAgain: 'Log in again',
      viewSubscriptions: 'View subscriptions',
      buyCredits: 'Buy credits',
      buyReport: 'Buy report',
    },
    property: {
      heading: 'Property details',
      livingArea: 'Living area',
      footprintArea: 'Building footprint',
      parcelArea: 'Parcel area',
      buildYear: 'Build year',
      buildYearWithAge: '{year} ({age} years)',
      propertyType: 'Property type',
      usagePurpose: 'Usage purpose',
      status: 'Status',
      buildingCount: 'Number of buildings',
      residenceUnits: 'Residence units',
      floors: 'Floors (estimated)',
      wozValue: 'WOZ value',
      wozReferenceDate: 'WOZ reference date',
      estimatedValue: 'Estimated value',
      estimatedPricePerM2: 'Estimated price per m²',
      monument: 'Monument',
      nationalMonument: 'National monument',
      municipalMonument: 'Municipal monument',
      protectedTownscape: 'Protected townscape',
      unesco: 'UNESCO',
      monumentNumber: 'Monument number',
      monumentType: 'Monument type',
      monumentProtectionDate: 'Protection date',
      monumentRegisterLink: 'View in monument register',
      coordinatesRd: 'Coordinates (RD)',
      pdokViewer: 'PDOK Viewer',
      bag3dViewer: '3D BAG Viewer',
    },
    errors: {
      unexpected: 'An unexpected error occurred.',
      oops: 'Oops!',
      somethingWrong: 'Something went wrong.',
      tryAgain: 'Try again',
      backToHome: 'Back to home',
      couldNotLoad: 'We could not load this section. Try refreshing the page.',
      refreshPage: 'Refresh page',
    },
  },

  // Dashboard
  dashboard: {
    title: 'Dashboard',
    welcome: 'Welcome back, {name}',
    recentChecks: 'Recent checks',
    savedReports: 'Saved reports',
    subscription: 'Subscription',
    settings: 'Settings',
    noChecks: 'You have not performed any checks yet',
    startCheck: 'Start a new check',
    sections: {
      overview: 'Overview',
      profile: 'Profile',
      billing: 'Billing',
      history: 'Payment History',
      settings: 'Settings',
    },
    overview: {
      creditsBalance: 'Credits',
      subscriptionCredits: '{amount} subscription',
      purchasedCredits: '{amount} purchased',
      currentPlan: 'Current Plan',
      upgrade: 'Upgrade',
      manage: 'Manage',
      quickActions: 'Quick Actions',
      startChat: 'Start a Chat',
      accountSummary: 'Account',
      memberSince: 'Member since',
    },
    profile: {
      name: 'Name',
      email: 'Email',
      persona: 'I am a',
      authProvider: 'Login method',
      memberSince: 'Member since',
      save: 'Save',
      saving: 'Saving...',
      saved: 'Saved',
      deleteAccount: 'Delete Account',
      deleteAccountDescription: 'This feature is coming soon.',
    },
    billing: {
      currentPlan: 'Current Plan',
      payAsYouGo: 'Pay-as-you-go',
      payAsYouGoDescription: 'Buy credits as you need them',
      viewPlans: 'View Plans',
      cancelSubscription: 'Cancel Subscription',
      cancelConfirm: 'Are you sure you want to cancel your subscription?',
      cancelledUntil: 'Active until {date}',
      reactivate: 'Reactivate',
      creditsBalance: 'Credits',
      purchasedNeverExpire: 'Purchased credits never expire',
      autoReplenish: 'Auto-replenish',
      autoReplenishDescription: 'Automatically buy credits when your balance is low',
      threshold: 'Threshold',
      creditPack: 'Credit pack',
      firstPurchaseRequired: 'Make your first purchase to enable auto-replenish',
      renewal: 'Renewal',
      creditsPerMonth: '{amount} credits per month',
      active: 'Active',
      cancelled: 'Cancelled',
      pastDue: 'Past due',
      expired: 'Expired',
      settingsSaved: 'Settings saved',
    },
    paymentHistory: {
      payments: 'Payments',
      invoices: 'Invoices',
      date: 'Date',
      type: 'Type',
      amount: 'Amount',
      credits: 'Credits',
      status: 'Status',
      invoiceNumber: 'Invoice #',
      description: 'Description',
      subtotal: 'Subtotal',
      tax: 'Tax',
      total: 'Total',
      noPayments: 'No payments yet',
      noInvoices: 'No invoices yet',
      loadMore: 'Load more',
      creditPack: 'Credit Pack',
      completed: 'Completed',
      pending: 'Pending',
      failed: 'Failed',
      refunded: 'Refunded',
      issued: 'Issued',
      voided: 'Voided',
    },
    settingsPage: {
      title: 'Settings',
      comingSoon: 'More settings coming soon',
      language: 'Language preference',
      notifications: 'Notifications',
    },
  },

  // Payment
  payment: {
    buyCredits: 'Buy Credits',
    credits: 'Credits',
    credit: 'credit',
    perCredit: 'per credit',
    buy: 'Buy',
    buying: 'Processing...',
    close: 'Close',
    chooseCredits: 'Choose a credit pack',
    chooseCreditsDescription: 'Credits never expire. Use them for chat questions and reports.',
    bonus: 'bonus',
    errorLoadingPacks: 'Could not load credit packs',
    errorCheckout: 'Could not start checkout. Please try again.',
    redirecting: 'Redirecting to payment page...',
    plans: 'Plans',
    choosePlan: 'Choose a plan',
    choosePlanDescription: 'Save with a monthly subscription and receive credits every month.',
    currentPlan: 'Current plan',
    subscribe: 'Subscribe',
    subscribing: 'Processing...',
    perMonth: 'per month',
    creditsPerMonth: '{amount} credits per month',
    yearlyDiscount: '{percent}% discount with yearly',
    errorLoadingPlans: 'Could not load plans',
    payAsYouGo: 'Pay-as-you-go',
    creditPacks: 'Credit packs',
    subscriptions: 'Monthly subscriptions',
    reportCost: 'This report costs {amount} credits',
    insufficientCredits: 'You need {needed} credits, but you have {available}',
    cr: 'cr',
    exBtw: 'excl. VAT',
    inclBtw: 'incl. VAT',
    success: {
      title: 'Payment successful!',
      processing: 'Processing your payment...',
      creditsAdded: '{amount} credits added to your account',
      planActivated: '{plan} plan activated — {credits} credits per month',
      redirecting: 'Redirecting in {seconds} seconds...',
      goNow: 'Go now',
      goToDashboard: 'Go to Dashboard',
      failed: 'Payment failed',
      failedDescription: 'Something went wrong with your payment.',
      tryAgain: 'Try again',
      takingLong: 'Taking longer than expected. Check your dashboard.',
    },
    cancel: {
      title: 'Payment cancelled',
      description: 'No charges were made to your account.',
      tryAgain: 'Try again',
      goToDashboard: 'Go to Dashboard',
    },
    reportCheckout: {
      title: 'Selected reports',
      subtotal: 'Subtotal',
      discount: '{percent}% discount ({count} reports)',
      netSubtotal: 'Subtotal excl. VAT',
      btw: 'VAT {percent}%',
      total: 'Total',
      pay: 'Pay €{amount}',
      cancel: 'Cancel',
      stripeRedirect: 'You will be redirected to Stripe.',
      autoGenerate: 'After payment your report will be generated automatically.',
      errorStart: 'Payment could not be started. Try again.',
    },
    chatRequiresSubscription: 'Chat requires a subscription',
  },

  // Auth
  auth: {
    login: {
      title: 'Login',
      subtitle: 'Log in to your account',
      email: 'Email address',
      password: 'Password',
      rememberMe: 'Remember me',
      forgotPassword: 'Forgot password?',
      submit: 'Login',
      submitting: 'Logging in...',
      noAccount: 'No account yet?',
      signupLink: 'Register now',
      orContinueWith: 'Or continue with',
      googleSignIn: 'Sign in with Google',
      welcomeBack: 'Welcome back',
      emailPlaceholder: 'you@email.com',
      passwordPlaceholder: 'Enter your password',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
    },
    signup: {
      title: 'Register',
      subtitle: 'Create a new account',
      name: 'Full name',
      namePlaceholder: 'John Doe',
      email: 'Email address',
      emailPlaceholder: 'you@email.com',
      password: 'Password',
      passwordPlaceholder: 'Choose a password',
      confirmPassword: 'Confirm password',
      terms: 'I agree to the {terms} and {privacy}',
      termsLink: 'terms of service',
      privacyLink: 'privacy policy',
      submit: 'Register',
      submitting: 'Registering...',
      hasAccount: 'Already have an account?',
      loginLink: 'Log in',
      heading: 'Start your journey',
      googleSignUp: 'Sign up with Google',
    },
    forgotPassword: {
      title: 'Forgot password',
      subtitle: 'Enter your email address to reset your password',
      email: 'Email address',
      emailPlaceholder: 'you@email.com',
      submit: 'Send reset link',
      submitting: 'Sending...',
      success: 'If this email address is known to us, you will receive a reset link.',
      backToLogin: 'Back to login',
    },
    resetPassword: {
      title: 'Set new password',
      password: 'New password',
      passwordPlaceholder: 'At least 8 characters',
      confirmPassword: 'Confirm password',
      confirmPasswordPlaceholder: 'Repeat password',
      submit: 'Save password',
      submitting: 'Saving...',
      success: 'Your password has been changed. You can now log in.',
    },
    errors: {
      invalidCredentials: 'Invalid credentials',
      emailExists: 'This email address is already in use',
      weakPassword: 'Password is too weak',
      passwordMismatch: 'Passwords do not match',
      passwordMinLength: 'Password must be at least 8 characters',
      invalidEmail: 'Please enter a valid email address',
      generic: 'Something went wrong. Please try again.',
      invalidResetLink: 'The reset link is invalid or expired.',
      newRequest: 'Submit a new request',
    },
    verification: {
      title: 'Verify email',
      verifying: 'Verifying your email address...',
      success: 'Email address verified',
      successDescription: 'Your email has been successfully verified. You can now use all vastgoedai features.',
      error: 'Verification failed',
      errorDescription: 'The verification link is invalid or expired.',
      noToken: 'Invalid link',
      noTokenDescription: 'No verification token found. Please check that you used the full link from the email.',
      serverError: 'Something went wrong. Please try again later.',
      goToLogin: 'Go to login',
      goToChat: 'Go to chat',
      resend: 'Resend verification email',
      resending: 'Sending...',
      resent: 'New verification email sent! Check your inbox.',
      alreadyVerified: 'Your email is already verified.',
      pendingTitle: 'Verify your email address',
      pendingDescription: 'We sent a verification email to {email}. The link is valid for 24 hours.',
      loginToResend: 'Log in to request a new verification email',
    },
  },

  // Legal pages
  legal: {
    privacy: {
      title: 'Privacy Policy',
      description: 'How vastgoedai handles your personal data and privacy.',
      lastUpdated: 'Last updated: {date}',
      sections: {
        intro: {
          title: 'Introduction',
          content: 'vastgoedai B.V. ("vastgoedai", "we", "us") respects your privacy and processes personal data in accordance with the General Data Protection Regulation (GDPR). This privacy policy describes what data we collect, why we process it and what rights you have.',
        },
        dataCollected: {
          title: 'What data do we collect?',
          account: 'Account data: name, email address and password upon registration.',
          usage: 'Usage data: chat questions, report requests, addresses you enter and generated reports.',
          technical: 'Technical data: IP address, browser type, device information and cookies.',
          payment: 'Payment data: transaction data is processed by our payment provider. We do not store credit card details.',
        },
        purpose: {
          title: 'What do we use your data for?',
          service: 'Providing our services, including AI-powered permit checks and reports.',
          account: 'Creating and managing your account.',
          payment: 'Processing payments and tracking your credit balance.',
          improvement: 'Improving our services and AI models.',
          communication: 'Communicating about your account, changes to our services or important notifications.',
        },
        legalBasis: {
          title: 'Legal basis',
          contract: 'Performance of the contract: providing the services you requested.',
          consent: 'Consent: for sending marketing communications.',
          legitimate: 'Legitimate interest: improving our services and preventing fraud.',
        },
        ai: {
          title: 'AI processing',
          content: 'We use artificial intelligence to answer your questions and generate reports. Your input (addresses, questions) is processed by AI services to generate results. The generated reports are informational and do not constitute legal advice.',
        },
        thirdParties: {
          title: 'Third parties',
          content: 'We share your data with the following processors:',
          hosting: 'Hosting providers for data storage.',
          payment: 'Payment providers for processing transactions.',
          ai: 'AI service providers for generating reports.',
          email: 'Email services for account-related communications.',
        },
        retention: {
          title: 'Retention periods',
          content: 'We do not retain your data longer than necessary. Account data is retained as long as your account is active. After account deletion, data is removed within 30 days, unless legal retention obligations apply.',
        },
        rights: {
          title: 'Your rights',
          content: 'Under the GDPR, you have the following rights:',
          access: 'Right to access your personal data.',
          rectification: 'Right to rectification of inaccurate data.',
          erasure: 'Right to erasure of your data.',
          portability: 'Right to data portability.',
          objection: 'Right to object to processing.',
          complaint: 'You can file a complaint with the Dutch Data Protection Authority (autoriteitpersoonsgegevens.nl).',
        },
        cookies: {
          title: 'Cookies',
          content: 'We use cookies and similar technologies. See our Cookie Policy for more information.',
        },
        contact: {
          title: 'Contact',
          content: 'For questions about this privacy policy, please contact us via our contact form or by email.',
        },
      },
    },
    terms: {
      title: 'Terms of Service',
      description: 'The terms for using the services of vastgoedai.',
      lastUpdated: 'Last updated: {date}',
      sections: {
        intro: {
          title: 'Introduction',
          content: 'These terms of service apply to the use of the website and services of vastgoedai B.V. ("vastgoedai"). By using our services, you agree to these terms.',
        },
        services: {
          title: 'Our services',
          content: 'vastgoedai offers AI-powered permit checks and zoning plan reports. Our services are informational in nature and do not constitute legal, architectural or other professional advice.',
        },
        accounts: {
          title: 'Account',
          content: 'To use our services, you must create an account. You are responsible for keeping your login credentials confidential and for all activities under your account.',
        },
        credits: {
          title: 'Credits and payment',
          content: 'Our services operate on a credit system. Credits can be purchased through our website. Purchased credits do not expire. Prices include VAT unless otherwise stated.',
        },
        intellectualProperty: {
          title: 'Intellectual property',
          content: 'All content on the website, including text, images, logos and software, is the property of vastgoedai B.V. or its licensors. Generated reports may be used by you for personal purposes.',
        },
        liability: {
          title: 'Liability',
          content: 'vastgoedai accepts no liability for decisions made based on our generated reports. Our reports are indicative and do not replace a formal permit application or professional advice. Always consult your municipality or a professional for definitive information.',
        },
        termination: {
          title: 'Termination',
          content: 'You can delete your account at any time via your account settings. We reserve the right to suspend or terminate accounts in case of violation of these terms.',
        },
        changes: {
          title: 'Changes',
          content: 'We reserve the right to modify these terms. Changes will be announced via the website. Continued use of our services after modification constitutes acceptance.',
        },
        law: {
          title: 'Applicable law',
          content: 'These terms are governed by Dutch law. Disputes will be submitted to the competent court in the Netherlands.',
        },
      },
    },
    cookies: {
      title: 'Cookie Policy',
      description: 'How vastgoedai uses cookies and similar technologies.',
      lastUpdated: 'Last updated: {date}',
      sections: {
        intro: {
          title: 'What are cookies?',
          content: 'Cookies are small text files stored on your device when you visit our website. We use cookies and similar technologies (such as localStorage) to operate and improve our services.',
        },
        functional: {
          title: 'Functional cookies',
          content: 'These cookies are necessary for the website to function. They include:',
          auth: 'Authentication cookies: to keep you logged in.',
          preferences: 'Preference settings: such as your selected persona and language preference.',
          session: 'Session cookies: for tracking your chat conversations and report requests.',
        },
        analytical: {
          title: 'Analytical cookies',
          content: 'We may use analytical cookies to understand how visitors use our website. This data helps us improve the user experience.',
        },
        thirdParty: {
          title: 'Third-party cookies',
          content: 'Our payment provider and map services may set their own cookies. We refer to the privacy policies of these parties for more information.',
        },
        manage: {
          title: 'Managing cookies',
          content: 'You can manage or delete cookies via your browser settings. Disabling functional cookies may affect the operation of the website.',
        },
      },
    },
    disclaimer: {
      title: 'Disclaimer',
      description: 'Important information about the limitations of vastgoedai services.',
      lastUpdated: 'Last updated: {date}',
      sections: {
        intro: {
          title: 'General',
          content: 'The information on this website and in reports generated by vastgoedai has been compiled with the greatest care. Nevertheless, we cannot guarantee that this information is complete, accurate or up to date.',
        },
        ai: {
          title: 'AI-generated content',
          content: 'vastgoedai uses artificial intelligence to generate permit checks and reports. The results are indicative and based on available public data and regulations. AI models may make errors or contain outdated information.',
        },
        noAdvice: {
          title: 'No professional advice',
          content: 'The information and reports from vastgoedai do not constitute legal, architectural or other professional advice. For definitive information about permits, always contact your municipality or a qualified professional.',
        },
        noGuarantee: {
          title: 'No guarantee of permit approval',
          content: 'A positive result in a vastgoedai report does not guarantee that a permit will be granted. The final decision on permit approval lies with the competent authority (municipality).',
        },
        liability: {
          title: 'Liability',
          content: 'vastgoedai B.V. is not liable for damages arising from the use of the website, the services or the generated reports. This applies to direct, indirect, incidental and consequential damages.',
        },
        externalLinks: {
          title: 'External links',
          content: 'Our website may contain links to external websites. We are not responsible for the content or privacy policy of these websites.',
        },
      },
    },
  },

  // Blog
  blog: {
    title: 'Blog',
    subtitle: 'News and insights about building permits',
    readMore: 'Read more',
    publishedOn: 'Published on {date}',
    author: 'By {name}',
    categories: 'Categories',
    tags: 'Tags',
    relatedPosts: 'Related articles',
    share: 'Share this article',
    backToBlog: 'Back to blog',
  },
  cookieBanner: {
    description: 'We use analytical cookies (Google Analytics and Microsoft Clarity) to improve our website. Functional cookies are always active.',
    acceptAll: 'Accept all cookies',
    declineAll: 'Functional only',
    cookiePolicy: 'Cookie policy',
    settings: 'Cookie settings',
  },

  persona: {
    title: 'Who are you?',
    subtitle: 'Select your profile so we can tailor answers to you.',
    realestate: {
      label: 'Homeowner & real estate',
      subtitle: 'owners, realtors, appraisers, portfolio managers',
    },
    construction: {
      label: 'Construction & permits',
      subtitle: 'architects, draftsmen, contractors, advisors',
    },
    error: 'Something went wrong. Please try again.',
  },

  onboarding: {
    dashboard: {
      title: 'Welcome! Here\'s how to use vastgoedai',
      body: 'Enter an address, select what you want to build, and send your question. We give an instant answer based on the zoning plan and building regulations.',
      cta: 'Start a chat',
      dismiss: 'Got it',
    },
    chat: {
      step1: {
        title: 'Enter your address',
        body: 'Type your address and select it from the suggestions.',
      },
      step2: {
        title: 'Choose what you want to build',
        body: 'Select one or more categories from the grid.',
      },
      step3: {
        title: 'Send your question',
        body: 'Optionally add context and click the orange button or press Enter.',
      },
      skip: 'Skip',
    },
  },
}
