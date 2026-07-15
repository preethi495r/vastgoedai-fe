// packages/config/src/i18n/nl.ts
// Dutch translations (default language)

export const nl = {
  // Common UI elements
  common: {
    login: 'Login',
    signup: 'Registreren',
    logout: 'Uitloggen',
    getStarted: 'Beginnen',
    learnMore: 'Meer informatie',
    contact: 'Contact',
    pricing: 'Prijzen',
    blog: 'Blog',
    about: 'Over ons',
    backToHome: 'Terug naar home',
    tryAgain: 'Probeer opnieuw',
    loading: 'Laden...',
    search: 'Zoeken',
    close: 'Sluiten',
    menu: 'Menu',
    submit: 'Verzenden',
    cancel: 'Annuleren',
    save: 'Opslaan',
    edit: 'Bewerken',
    delete: 'Verwijderen',
    yes: 'Ja',
    no: 'Nee',
    or: 'of',
    and: 'en',
  },

  // Navigation
  nav: {
    home: 'Home',
    products: 'Product',
    forRealtors: 'Voor Makelaars',
    forArchitects: 'Voor Architecten',
    forHomeowners: 'Voor Huiseigenaren',
    features: 'Functies',
    demo: 'Demo',
  },

  // Home page
  home: {
    hero: {
      title: 'Alles verandert wanneer mogelijkheden duidelijk zijn',
      subtitle: 'Krijg direct inzicht in de Omgevingswet, bestemmingsplannen, ruimtelijke plannen en lokale voorschriften voor uw adres.',
      cta: 'Beginnen',
      secondaryCta: 'Bekijk demo',
    },
    benefits: {
      surtitle: 'Hoe vastgoedai helpt',
      title: 'Onze voordelen',
      subtitle: 'Met het vastgoedai rapport krijg je snel inzicht en duidelijkheid in bestemmingsplannen, dorpspaspoorten, het bouwbesluit en gemeentelijke regels. Zo bespaar je tijd, kosten en neem je beslissingen met vertrouwen.',
      items: [
        {
          title: 'Sneller beslissen',
          description: '',
        },
        {
          title: 'Kostenbesparend',
          description: '',
        },
        {
          title: 'Altijd actueel',
          description: '',
        },
      ],
    },
    howItWorks: {
      title: 'Zie direct wat er mogelijk is met je woning',
      subtitle: 'Hoe werkt het?',
      steps: [
        {
          title: 'Je zoekt een woning',
          description: '',
        },
        {
          title: 'Onze AI checkt alle regels',
          description: '',
        },
        {
          title: 'Je ontvangt een rapport',
          description: '',
        },
      ],
      resultLabel: 'AI Bestemmingsplan rapport',
    },
    testimonials: {
      surtitle: 'Praktijkvoorbeelden',
      title: 'Praktijkvoorbeelden',
      subtitle: 'Resultaten van het vastgoedai rapport bij woningprojecten.',
    },
    faq: {
      surtitle: 'FAQ',
      title: 'FAQ',
      subtitle: 'Veelgestelde vragen over onze Quick Scan',
    },
    cta: {
      surtitle: 'Beginnen',
      title: 'Wil jij sneller beslissen met zekerheid en actuele data?',
      subtitle: 'Probeer het rapport vandaag nog — prijzen op maat',
      button: 'Beginnen',
    },
    stats: {
      municipalities: 'Gemeenten',
      checksCompleted: 'Checks uitgevoerd',
      timeSaved: 'Tijd bespaard',
      satisfaction: 'Klanttevredenheid',
    },
    videoBubble: {
      label: 'Klik hier om te weten wat wij bieden',
      closeLabel: 'Sluit video',
    },
  },

  // Pricing page
  pricing: {
    title: 'Prijzen',
    marketComparisonBanner: 'Vergelijk met marktprijzen — een vooronderzoek (quickscan tot uitgebreid) bij een lokaal adviesbureau kost € 300 – € 3.500 per provincie. Bij ons: vanaf € 69',
    marketComparisonBannerEmphasis: 'Bij ons: vanaf € 69',
    marketComparisonBannerLink: 'Bekijk de marktprijzen per provincie',
    description: 'Bekijk de prijzen en abonnementen van vastgoedai. Flexibele opties voor particulieren, makelaars en vastgoedprofessionals.',
    monthly: 'Maandelijks',
    yearly: 'Jaarlijks',
    perMonth: 'per maand',
    perYear: 'per jaar',
    mostPopular: 'Meest Populair',
    getStarted: 'Beginnen',
    startNow: 'Start nu',
    getFree: 'Gratis beginnen',
    contactSales: 'Neem Contact Op',
    features: 'Inclusief',
    compareFeatures: 'Vergelijk alle functies',
    moneyBackGuarantee: '14 dagen geld-terug-garantie',
    contactQuestion: 'Vragen over onze prijzen?',
    contactText: 'Neem contact met ons op voor een persoonlijk advies of een demo.',
    creditPacksTitle: 'Losse credits',
    creditPacksSubtitle: 'Werk je liever zonder abonnement? Koop losse credits en betaal alleen wanneer je ze gebruikt.',
    perCredit: 'per credit',
    savings: '{amount}% korting',
    plans: {
      payAsYouGo: {
        name: 'Pay-as-you-go',
        description: 'Voor wie ons wil proberen, of een eenmalige check',
        price: '€0',
        period: 'betaal per rapport',
        features: [
          { text: 'Betaal per gedetailleerd rapport — vanaf €69', included: true },
          { text: 'Gedetailleerde rapporten blijven voor altijd in je account', included: true },
          { text: 'Geen doorlopende chat-toegang', included: false },
          { text: 'Geen kortingen op losse credits', included: false },
        ],
      },
      starter: {
        name: 'Starter',
        description: 'Voor huiseigenaren en kopers die 1–2 projecten verkennen',
        price: '€69',
        period: 'per maand',
        vatNote: 'excl. BTW',
        credits: '90 credits per maand',
        features: [
          { text: 'Gedetailleerde rapporten (vanaf 69 credits)', included: true },
          { text: 'Onbeperkte chat-toegang (4 credits per vraag)', included: true },
          { text: 'Koop extra credits met korting', included: true },
          { text: 'Ongebruikte credits rollen door', included: true },
          { text: 'Op elk moment opzegbaar', included: true },
        ],
      },
      professional: {
        name: 'Professional',
        description: 'Voor makelaars, architecten en actieve investeerders',
        price: '€179',
        period: 'per maand',
        vatNote: 'excl. BTW',
        highlight: '3× de credits van Starter — betere waarde per credit',
        credits: '275 credits per maand',
        features: [
          { text: 'Gedetailleerde rapporten (vanaf 69 credits)', included: true },
          { text: 'Onbeperkte chat-toegang (4 credits per vraag)', included: true },
          { text: 'Koop extra credits met korting', included: true },
          { text: 'Ongebruikte credits rollen door', included: true },
          { text: 'Vroege toegang tot nieuwe features', included: true },
          { text: 'Prioriteits-support', included: true },
          { text: 'Op elk moment opzegbaar', included: true },
        ],
      },
      business: {
        name: 'Business',
        description: 'Voor bureaus en bedrijven die op schaal werken',
        price: '€329',
        period: 'per maand',
        vatNote: 'excl. BTW',
        highlight: '2× de credits van Professional — beste waarde per credit',
        credits: '550 credits per maand',
        features: [
          { text: 'Gedetailleerde rapporten (vanaf 69 credits)', included: true },
          { text: 'Onbeperkte chat-toegang (4 credits per vraag)', included: true },
          { text: 'Koop extra credits met korting', included: true },
          { text: 'Ongebruikte credits rollen door', included: true },
          { text: 'Vroege toegang tot nieuwe features', included: true },
          { text: 'Prioriteits-support', included: true },
          { text: 'Toegewijd accountcontact', included: true },
          { text: 'Op elk moment opzegbaar', included: true },
        ],
      },
    },
    comparisonTable: {
      title: 'Vergelijk alle features',
      columnHeaders: ['Feature', 'Pay-as-you-go', 'Starter', 'Professional', 'Business'],
      rows: [
        { label: 'Credits per maand', values: ['0', '90', '275', '550'] },
        { label: 'Chat-toegang', values: ['—', '✓', '✓', '✓'] },
        { label: 'Credits rollen door', values: ['—', '✓', '✓', '✓'] },
        { label: 'Extra credits met korting', values: ['—', '✓', '✓', '✓'] },
        { label: 'Vroege toegang tot nieuwe features', values: ['—', '—', '✓', '✓'] },
        { label: 'Prioriteits-support', values: ['—', '—', '✓', '✓'] },
        { label: 'Toegewijd accountcontact', values: ['—', '—', '—', '✓'] },
      ],
    },
    creditPacks: {
      small: {
        name: '10 Credits',
        price: '€10,00',
        perCredit: '€1,00',
      },
      medium: {
        name: '50 Credits',
        price: '€45,00',
        perCredit: '€0,90',
        savings: '10',
      },
      large: {
        name: '100 Credits',
        price: '€85,00',
        perCredit: '€0,85',
        savings: '15',
      },
    },
  },

  // Audience pages
  audiences: {
    realtors: {
      title: 'Voor Makelaars',
      subtitle: 'Geef je klanten direct duidelijkheid over bouwmogelijkheden. Geen urenlang speuren in bestemmingsplannen – ons rapport analyseert het voor je.',
      cta: 'Probeer het met je volgende listing',
      benefits: [
        {
          title: 'Onderscheid uzelf',
          description: 'Bied extra waarde aan uw klanten met directe inzichten',
        },
        {
          title: 'Bespaar tijd',
          description: 'Geen handmatig uitzoekwerk meer bij bestemmingsplannen',
        },
        {
          title: 'Vergroot vertrouwen',
          description: 'Laat zien dat u expert bent op elk vlak',
        },
      ],
    },
    architects: {
      title: 'Voor Architecten',
      subtitle: 'Alle ruimtelijke én bouwtechnische kaders direct helder. Van maximale hoogtes tot daglichtberekeningen – zodat je ontwerp vanaf schets één haalbaar is.',
      cta: 'Probeer het op je volgende project',
      benefits: [
        {
          title: 'Voorkom revisies',
          description: 'Weet direct wat wel en niet kan op een locatie',
        },
        {
          title: 'Efficiënter ontwerpen',
          description: 'Begin elk project met de juiste randvoorwaarden',
        },
        {
          title: 'Tevreden opdrachtgevers',
          description: 'Lever projecten op tijd en binnen budget',
        },
      ],
    },
    homeowners: {
      title: 'Voor Huiseigenaren',
      subtitle: 'Uitbouwen, dakkapel plaatsen, splitsen of verbouwen? Ontdek binnen minuten wat er mag op jouw adres – zonder zelf door ingewikkelde bestemmingsplannen te worstelen.',
      cta: 'Bekijk de mogelijkheden voor mijn adres',
      benefits: [
        {
          title: 'Duidelijkheid vooraf',
          description: 'Weet wat mogelijk is voordat u geld uitgeeft',
        },
        {
          title: 'Bespaar kosten',
          description: 'Voorkom dure verrassingen bij de gemeente',
        },
        {
          title: 'Eenvoudig te gebruiken',
          description: 'Geen technische kennis nodig',
        },
      ],
    },
  },

  // Products page
  products: {
    title: 'Producten',
    description:
      'Ontdek hoe vastgoedai werkt — van adresinvoer tot volledig rapport. AI-gestuurde analyse van bestemmingsplannen, bouwbesluiten en lokale regelgeving.',
    hero: {
      label: 'Producten',
      heading: 'Eén platform voor al je vragen over bouwmogelijkheden',
      headingEmphasis: 'bouwmogelijkheden',
      subtitle:
        'Voer een adres in, selecteer je verbouwing of stel een vraag — en ontvang binnen minuten inzicht op basis van officiële regelgeving.',
      videoCta: 'Bekijk video',
      sampleCta: 'Bekijk voorbeeld rapport',
    },
    offering: {
      sectionTag: 'Wat je krijgt',
      heading: 'Twee manieren om inzicht te krijgen',
      headingEmphasis: 'inzicht',
      rapport: {
        title: 'Rapport',
        description:
          'Eén compleet rapport per verbouwtype dat alle regels, afmetingen en mogelijkheden bundelt in één overzichtelijk document.',
        highlights: [
          'Alle regelgeving in één document',
          'PDF download om te delen',
          'Stappenplan en slagingskans',
          'Bronvermeldingen naar officiële bronnen',
        ],
        idealFor: 'Ideaal voor: een volledig beeld voordat je begint.',
        pricingHint: 'Prijs per rapport',
      },
      chat: {
        title: 'Chat',
        description:
          'Stel een gerichte vraag en krijg direct antwoord over jouw specifieke situatie — zonder een volledig rapport.',
        highlights: [
          'Direct antwoord op je vraag',
          'Vervolgvragen mogelijk',
          'Bronvermeldingen naar officiële bronnen',
        ],
        idealFor: 'Ideaal voor: een snelle check of een specifiek antwoord.',
        pricingHint: 'Prijs per gesprek',
      },
    },
    pipeline: {
      sectionTag: 'Hoe het werkt',
      heading: 'Van adres naar inzicht',
      headingEmphasis: 'inzicht',
      steps: {
        address: {
          label: 'Stap 1',
          title: 'Voer uw adres en verzoek in',
          body: 'Voer uw postcode, huisnummer en uw wens in. Wij doen de rest.',
        },
        rapportFork: {
          title: 'Selecteer je verbouwtype',
          body: 'Kies uit 9 renovatietypes voor een gestructureerd rapport.',
        },
        chatFork: {
          title: 'Stel je vraag',
          body: 'Vraag wat je wilt weten over regels, mogelijkheden of vergunningen.',
        },
        bag: {
          label: 'Stap 2',
          title: 'Gebouwinformatie ophalen',
          body: 'Je adres wordt verrijkt met bouwjaar, oppervlakte en woningtype uit de BAG.',
        },
        sources: {
          label: 'Stap 3',
          title: 'Regelgeving ophalen',
          body: 'We raadplegen 6+ officiële overheidsbronnen tegelijkertijd.',
        },
        analysis: {
          label: 'Stap 4',
          title: 'AI-analyse',
          body: 'Onze AI analyseert alle regelgeving specifiek voor jouw adres en situatie.',
        },
        outputRapport: {
          title: 'Volledig rapport',
          body: 'Met PDF download, slagingskansen, stappenplan en bronvermeldingen.',
        },
        outputChat: {
          title: 'Direct antwoord',
          body: 'Met bronvermeldingen en de mogelijkheid om vervolgvragen te stellen.',
        },
      },
      mockup: {
        addressLabel: 'Adres',
        chatPlaceholder: 'Mag ik een dakkapel...',
        analysisStatus: 'Analyseren...',
        analysisQuote:
          'Op basis van het bestemmingsplan is een uitbouw tot 4 meter diepte toegestaan...',
        pdfBadge: 'PDF',
      },
    },
    sources: {
      sectionTag: 'Onze bronnen',
      heading: 'Direct verbonden met officiële overheidsbronnen',
      headingEmphasis: 'overheidsbronnen',
      subtitle:
        'Elke uitspraak in je rapport is traceerbaar naar de originele bron.',
      citationLabel: 'Voorbeeld bronvermelding:',
      citationSource: 'Bestemmingsplan Centrum | Art. 4.2.1',
      citationQuote:
        'De maximale goothoogte bedraagt 6 meter en de maximale nokhoogte 10 meter.',
      items: [
        { name: 'Kadaster', description: 'Grondregistratie en perceelgrenzen' },
        { name: 'PDOK', description: 'Kaarten en geodata' },
        {
          name: 'Omgevingsloket',
          description: 'Gemeentelijk planportaal',
        },
        { name: 'BAG', description: 'Adressen en gebouwen' },
        { name: 'Overheid.nl', description: 'Wet- en regelgeving' },
        {
          name: 'Ruimtelijkeplannen',
          description: 'Bestemmingsplannen',
        },
      ],
    },
    rapport: {
      sectionTag: 'Rapport',
      heading: 'Alles op een rij',
      headingEmphasis: 'rij',
      subtitle:
        'Een volledig rapport per verbouwtype met bronvermeldingen, slagingskansen en een stappenplan.',
      annotations: ['Slagingskans', 'Afmetingen', 'Stappenplan', 'Bronvermelding'],
      featuresHeading: 'Wat zit er in elk rapport:',
      features: [
        {
          title: 'Wat mag en wat niet',
          description:
            'Heldere uitleg over de regels die gelden voor jouw adres.',
        },
        {
          title: 'Maximale afmetingen',
          description: 'Hoogtes, dieptes, afstanden tot de erfgrens.',
        },
        {
          title: 'Vergunning nodig of vrij',
          description: 'Direct duidelijkheid over vergunningsplicht.',
        },
        {
          title: 'Bouwbesluit eisen',
          description:
            'Technische vereisten: daglicht, ventilatie, constructie.',
        },
        {
          title: 'Slagingskans',
          description:
            'Inschatting van de haalbaarheid van je plannen.',
        },
        {
          title: 'Stappenplan',
          description: 'Concrete vervolgstappen voor jouw situatie.',
        },
      ],
      downloadCta: 'Download voorbeeld rapport',
    },
    chat: {
      sectionTag: 'Chat',
      heading: 'Stel je vraag, krijg direct antwoord',
      headingEmphasis: 'direct antwoord',
      subtitle:
        'Een AI-assistent die de regelgeving kent en in jouw context antwoordt.',
      questionsLabel: 'Voorbeeldvragen:',
      questions: [
        'Mag ik een dakkapel plaatsen?',
        'Wat zijn de maximale afmetingen voor een uitbouw?',
        'Kan ik mijn woning splitsen?',
        'Heb ik een vergunning nodig?',
      ],
      features: [
        {
          title: 'Vervolgvragen',
          description:
            'Stel vervolgvragen over je specifieke situatie.',
        },
        {
          title: 'Gesprekken bewaard',
          description:
            'Je gesprekshistorie blijft bewaard en is altijd terug te vinden.',
        },
        {
          title: 'Bronvermeldingen',
          description:
            'Elk antwoord bevat verwijzingen naar de officiële bron.',
        },
      ],
      mockup: {
        headerTitle: 'vastgoedai Chat',
        userMessage: 'Mag ik een dakkapel plaatsen?',
        aiResponse:
          'Op basis van het bestemmingsplan voor uw adres is een dakkapel aan de achterzijde vergunningsvrij, mits de hoogte niet meer dan 1,5 meter boven de dakvoet bedraagt en de dakkapel minimaal 0,5 meter van de dakrand geplaatst wordt.',
        citationLabel: 'Bestemmingsplan Art. 4.2',
        userFollowUp: 'En als ik ook wil uitbouwen?',
        inputPlaceholder: 'Typ je vraag...',
      },
    },
    renovationTypes: {
      heading: '9 analyses, één platform',
      headingEmphasis: 'één platform',
      types: [
        { title: 'Uitbouw', description: 'Achter- en zijaanbouw' },
        { title: 'Dakkapel', description: 'Dakraam en dakopbouw' },
        {
          title: 'Bijgebouw',
          description: 'Schuur, garage of tuinhuis',
        },
        {
          title: 'Zwembad',
          description: 'Zwembad of jacuzzi in de tuin',
        },
        {
          title: 'Kelder',
          description: 'Kelderbouw en -verbouwing',
        },
        {
          title: 'Energiesubsidie',
          description: 'Isolatie en duurzame upgrades',
        },
        { title: 'Serre', description: 'Glazen aanbouw' },
        {
          title: 'Verzorginghuis',
          description: 'Zorgwoning conversie',
        },
        {
          title: 'Woning splitsen',
          description: 'Opdelen in meerdere eenheden',
        },
      ],
    },
    comparison: {
      sectionTag: 'Het verschil',
      heading: 'Zonder vastgoedai vs. met vastgoedai',
      headingEmphasis: 'met vastgoedai',
      withoutLabel: 'Zonder',
      withLabel: 'Met vastgoedai',
      rows: [
        {
          without: '4-6 weken wachten',
          withvastgoedai: 'Binnen minuten',
        },
        {
          without: '€1.500 - €3.000+',
          withvastgoedai: 'Fractie van de kosten',
        },
        {
          without: 'Bel adviesbureau, wacht op afspraak',
          withvastgoedai: 'Voer adres in, ontvang rapport',
        },
        {
          without: 'Geen bronvermelding',
          withvastgoedai: 'Elke regel traceerbaar',
        },
        {
          without: 'Eén renovatietype per keer',
          withvastgoedai: '9 analyses tegelijk',
        },
        {
          without: 'Statisch PDF rapport',
          withvastgoedai: 'Interactief + chat',
        },
      ],
    },
    coverage: {
      number: '342',
      label: 'gemeenten',
      subtitle:
        '100% van Nederland. Bestemmingsplan + Bouwbesluit + Lokale regelgeving.',
    },
    audience: {
      sectionTag: 'Voor wie?',
      heading: 'Één rapport, drie perspectieven',
      headingEmphasis: 'drie perspectieven',
      subtitle:
        'Dezelfde data, afgestemd op jouw rol. Elk rapport benadrukt wat voor jou relevant is.',
      tabs: [
        {
          key: 'huiseigenaren',
          label: 'Huiseigenaren',
          subtitle: 'Begrijpelijke taal, geen jargon.',
          highlights: [
            { title: 'Mag ik dit doen? Ja of nee, direct duidelijk' },
            {
              title:
                'Stappenplan: wat moet ik regelen en in welke volgorde?',
            },
            { title: 'Kosteninschatting en tijdlijn' },
          ],
          frameTitles: ['Samenvatting', 'Stappenplan'],
          linkText: 'Meer informatie →',
        },
        {
          key: 'makelaars',
          label: 'Makelaars',
          subtitle: 'Professioneel rapport om te delen met kopers.',
          highlights: [
            {
              title:
                'PDF-rapport klaar om te delen bij een bezichtiging',
            },
            {
              title:
                'Bouwmogelijkheden per adres als verkoopargument',
            },
            { title: 'Meerdere renovatietypes in één overzicht' },
          ],
          frameTitles: ['Woningpotentieel', 'Renovatie-overzicht'],
          linkText: 'Meer informatie →',
        },
        {
          key: 'architecten',
          label: 'Architecten',
          subtitle: 'Technische kaders vanaf schets één.',
          highlights: [
            {
              title:
                'Bestemmingsplan + Bouwbesluit in één overzicht',
            },
            {
              title:
                'Maximale hoogtes, rooilijnen, bebouwingspercentages',
            },
            { title: 'Daglicht, ventilatie en constructie-eisen' },
          ],
          frameTitles: ['Afmetingen', 'Bouwbesluit'],
          linkText: 'Meer informatie →',
        },
      ],
    },
    cta: {
      heading: 'Ontdek wat mogelijk is op jouw adres',
      headingEmphasis: 'jouw adres',
      subtitle:
        'Voer je adres in en ontvang binnen minuten inzicht in de bouwmogelijkheden.',
      button: 'Start je check',
    },
  },

  // About page
  about: {
    title: 'Over ons',
    description:
      'Leer meer over vastgoedai — het team achter de AI-gedreven vastgoedanalyse voor de Nederlandse vastgoedmarkt.',
    hero: {
      label: 'Over vastgoedai',
      heading: 'Wij maken de regels toegankelijk en begrijpelijk voor iedereen.',
      headingEmphasis: 'regels',
      body: 'Of het nu gaat om bouwen, splitsen, uitbreiden of welk ander bouwproject dan ook, zijn de aangewezen regels en voorschriften verspreid over verschillende gemeenten en bronnen. Wij vinden dat iedereen recht heeft op snelle, duidelijke informatie en inzicht in de mogelijkheden, zonder wekenlang te hoeven wachten.',
    },
    founders: {
      sectionTag: 'De oprichters',
      heading: 'Twee ervaringen, één frustratie',
      headingEmphasis: 'frustratie',
      subtitle:
        'vastgoedai is niet geboren uit een whiteboard-sessie. Het begon met échte problemen, bij echte adressen.',
      michel: {
        name: 'Michel Smits',
        role: 'Co-Founder',
        quote:
          'Ik heb zelf meegemaakt hoeveel tijd het kost om een perceel te splitsen. Het was totaal niet overzichtelijk wat de volgende stap in het proces was.',
        bodyFirst:
          'Weken doorgebracht aan de telefoon met een adviesbureau om door bestemmingsplannen heen te navigeren. Wat is de volgende stap. En dan de vraag: welke subsidies zijn er eigenlijk mogelijk? Nergens stond het helder beschreven.',
        bodySecond:
          'Die chaos maakte duidelijk dat er iets fundamenteel beter moest.',
      },
      sreeram: {
        name: 'Sreeram Ramesh',
        role: 'Co-Founder',
        quote:
          'Als vastgoedinvesteerder wilde ik direct en helder inzicht in de bestemming van een pand, zonder hoge kosten, om snel de juiste beslissingen te kunnen nemen.',
        bodyFirst:
          'Welke functies zijn toegestaan op een adres? Mag er gesplitst worden? Is uitbouw met vergunning mogelijk? Vragen die elke investeerder snel moet kunnen beantwoorden, maar die standaard leiden tot eindeloze vragen en onduidelijke antwoorden.',
        bodySecond:
          'De informatie bestond, maar was voor niemand toegankelijk.',
      },
    },
    origin: {
      sectionTag: 'Hoe het begon',
      heading: 'Van idee naar platform in één avond',
      headingEmphasis: 'één avond',
      timeline: [
        {
          dateLabel: 'Avond één',
          dateSubtitle: 'AI Salon Amsterdam, 2025',
          title: 'Het idee wordt gevalideerd',
          body: 'Het idee voor vastgoedai ontstond tijdens een gesprek bij AI Salon Amsterdam. Diezelfde avond werd het idee getoetst bij verschillende makelaars en huiseigenaren om te peilen of het probleem daadwerkelijk bestond. Hun reactie was direct: dit is precies wat de markt mist.',
          advisors: [
            { name: 'Danny Pellegrom', company: 'Beste Prijs Makelaar' },
          ],
        },
        {
          dateLabel: 'Dag twee',
          dateSubtitle: 'De dag erna',
          title: 'Een architect sluit aan',
          body: 'De volgende dag werden de architecten uit ons netwerk erbij gehaald. Zij brachten het professionele perspectief in: hoe kijkt een architect naar bestemmingsplannen en wat heeft een opdrachtgever nu echt nodig voordat het ontwerp begint? En hoeveel uur werk bespaart dit per project?',
          advisors: [{ name: 'Sylvia Hop', company: 'Architect' }],
        },
        {
          dateLabel: 'Weken later',
          dateSubtitle: 'Validatie uit de markt',
          title: 'De bouw- en makelaarssector bevestigt de behoefte',
          body: 'Enkele weken na de start van de MVP-ontwikkeling sloten meer makelaars, tekenaars en bouwbedrijven zich aan voor de validatie. Hun perspectief bevestigde wat Michel en Sreeram al vermoedden: zowel de kopende partij als de uitvoerende partij lopen tegen dezelfde regelgeving aan.',
          advisors: [{ name: 'Danish', company: 'M&D Real Estate' }],
        },
        {
          dateLabel: 'Maanden later',
          dateSubtitle: 'Na veel werk',
          title: 'vastgoedai werkt',
          body: 'Na maanden van bouwen, testen en verfijnen, tientallen interviews met huiseigenaren, verbouwers en professionals werkt vastgoedai. Met rapporten die inzichtelijk maken wat er mogelijk is op een adres: een stappenplan, de slagingskansen van een verbouwing, en de regels die gelden voor jouw gemeente met de bijbehorende subsidies.',
          advisors: [] as { name: string; company: string }[],
        },
      ],
    },
    milestones: [
      {
        title: 'Beschikbaar op Funda',
        body: 'Onze rapporten zijn beschikbaar voor woningen op Funda. Zo helpen we huizenkopers al vóór de bezichtiging begrijpen wat er met een woning mogelijk is en zo kan men direct in de toekomst kijken. Ook met onze subsidies en financieringsvoordelen die soms wel €150.000,00 per adres zijn.',
      },
      {
        title: 'Alle 342 gemeenten',
        body: 'Via bestemmingsplan.com geven we inzicht in de regels van alle 342 Nederlandse gemeenten. Zoek op adres, bekijk het geldende bestemmingsplan en begrijp de mogelijkheden.',
      },
      {
        title: 'Getest met professionals',
        body: 'We hebben tientallen interviews en tests gedraaid met architecten, verbouwers en eigenaren om de rapporten zo helder mogelijk te maken — met een concreet stappenplan en realistische slagingskansen.',
      },
    ],
    mission: {
      eyebrow: 'Onze missie',
      statement:
        'Nederland is klaar voor snel inzicht in bestemmingsplannen, bouwmogelijkheden, subsidies en financieringsvoordelen.',
      statementEmphasis: 'snel inzicht',
      body: 'Wij geloven dat iedereen recht heeft op heldere inzichten in regels en voorschriften. Daarom bouwen wij een platform voor huiseigenaren, vastgoedinvesteerders en professionals in de bouwsector zodat regelgeving niet langer een hindernis is, maar een vertrekpunt.',
      cta: 'Bekijk wat mogelijk is op jouw adres',
    },
  },

  // Contact page
  contact: {
    title: 'Contact',
    subtitle: 'Heb je vragen over onze diensten of wil je meer weten over wat wij voor je kunnen betekenen? Neem gerust contact met ons op.',
    subtitleEmphasis: 'contact',
    description: 'Neem contact op met vastgoedai. We helpen je graag met vragen over onze vastgoedanalyse diensten.',
    emailLabel: 'E-mail',
    phoneLabel: 'Telefoon',
    email: 'info@vastgoedai.com',
    phone: '+31 6 40765306',
    reachOutText: 'Ons team staat klaar om je te helpen. Of het nu gaat om een vraag over onze rapporten, prijzen of een demo, wij horen graag van je.',
    officeHours: 'Bereikbaarheid',
    officeHoursText: 'Maandag t/m vrijdag, 09:00 – 17:00 uur',
    responseTime: 'Reactietijd',
    responseTimeText: 'Wij streven ernaar binnen 24 uur te reageren op je bericht.',
    form: {
      heading: 'Stuur ons een bericht',
      name: 'Naam',
      namePlaceholder: 'Voor en achternaam',
      email: 'E-mailadres',
      emailPlaceholder: 'naam@email.nl',
      phone: 'Telefoonnummer',
      phonePlaceholder: '+31 6 12345678',
      inquiryType: 'Type aanvraag',
      inquiryPlaceholder: 'Selecteer een optie',
      inquiryOptions: {
        particulier: 'Particulier',
        makelaar: 'Makelaar',
        architect: 'Architect',
        ontwikkelaar: 'Ontwikkelaar',
        anders: 'Anders',
      },
      message: 'Bericht',
      messagePlaceholder: 'Vertel ons hoe we u kunnen helpen...',
      submit: 'Verstuur bericht',
      submitting: 'Bezig met versturen...',
      successHeading: 'Bericht verzonden!',
      successText: 'Bedankt voor uw bericht. We nemen zo snel mogelijk contact met u op, meestal binnen 24 uur.',
      errorText: 'Er is iets misgegaan bij het versturen. Probeer het opnieuw of neem contact op via e-mail.',
      retry: 'Opnieuw proberen',
      required: 'Verplicht veld',
      invalidEmail: 'Voer een geldig e-mailadres in',
    },
  },

  // Error pages
  errors: {
    notFound: {
      title: '404',
      heading: 'Pagina niet gevonden',
      message: 'De pagina die je zoekt bestaat niet of is verplaatst.',
    },
    serverError: {
      title: 'Oeps!',
      heading: 'Er is iets misgegaan',
      message: 'We werken eraan om dit op te lossen.',
    },
    unauthorized: {
      title: 'Geen toegang',
      heading: 'U heeft geen toegang tot deze pagina',
      message: 'Log in om verder te gaan.',
    },
    rateLimited: 'Te veel verzoeken. Probeer het over een minuut opnieuw.',
  },

  // Footer
  footer: {
    description: 'AI-gestuurde vergunningscheck voor de Nederlandse vastgoedmarkt.',
    newsletter: {
      title: 'Blijf op de hoogte',
      placeholder: 'Uw e-mailadres',
      button: 'Aanmelden',
      success: 'Bedankt voor uw aanmelding!',
    },
    links: {
      product: 'Product',
      company: 'Bedrijf',
      legal: 'Juridisch',
      support: 'Ondersteuning',
    },
    privacy: 'Privacybeleid',
    terms: 'Algemene voorwaarden',
    cookies: 'Cookiebeleid',
    copyright: '© {year} vastgoedai. Alle rechten voorbehouden.',
  },

  // Municipality pages
  municipality: {
    title: 'Bouwvergunning {name}',
    metaTitle: 'Bouwvergunning {name} | Bestemmingsplan check',
    intro: 'Alles over bouwvergunningen in {name}',
    permits: 'Beschikbare vergunningen',
    regulations: 'Lokale regelgeving',
    statistics: 'Statistieken',
    popularProjects: 'Populaire projecten in {name}',
    cta: 'Check uw bouwplannen in {name}',
    backToProvince: 'Terug naar {province}',
  },

  // Permit pages
  permit: {
    title: '{type} vergunning',
    metaTitle: '{type} vergunning aanvragen | Bestemmingsplan',
    requirements: 'Vereisten',
    process: 'Aanvraagproces',
    costs: 'Kosten',
    duration: 'Doorlooptijd',
    documents: 'Benodigde documenten',
    tips: 'Tips voor uw aanvraag',
    cta: 'Start uw {type} aanvraag',
    relatedPermits: 'Gerelateerde vergunningen',
  },

  // Province listing page (/kosten-vooronderzoek-bestemmingsplan)
  provincesListing: {
    title: 'Prijsvergelijking',
    metaDescription: 'Vastgoeddata per provincie in Nederland. Bekijk regionale prijzen, lokale adviesbureaus en marktstatistieken voor bestemmingsplan onderzoek.',
    subtitle: 'Lokale adviesbureaus vs vastgoedai',
    subtitleEmphasis: 'vastgoedai',
    pricingBandwidth: 'Wat betaal je als particulier?',
    quickscanLabel: 'Quickscan bestemmingsplan / omgevingsplan (basis)',
    quickscanNote: '2 weken levertijd - met ons 24 uur.',
    extendedResearchLabel: 'Uitgebreid onderzoek (incl. beleidsstukken / dorpspaspoort)',
    externalResearchLabel: 'Externe onderzoeken (geluid, milieu, verkeer, stikstof)',
    hourlyRateLabel: 'Uurtarief adviseur / planoloog',
    pricingMethodsTitle: 'Hoe prijzen vaak worden aangeboden',
    localExamplesTitle: 'Lokale voorbeelden in {name}',
    vastgoedaiIntroBlock: 'Met vastgoedai: vanaf € 69,00 binnen 14 min, voor heel Noord-Holland. Vergelijk met de marktprijzen hieronder.',
    vastgoedaiIntroBlockEmphasis: '€ 69,00 binnen 14 min',
  },

  // Province detail pages (/kosten-vooronderzoek-bestemmingsplan/[slug])
  province: {
    title: 'Bouwvergunningen in {name}',
    metaTitle: 'Bouwvergunningen {name} | Alle gemeenten',
    intro: 'Vind informatie over bouwvergunningen in alle gemeenten van {name}',
    municipalities: 'Gemeenten in {name}',
    viewAll: 'Bekijk alle gemeenten',
  },

  // Knowledge base
  knowledge: {
    title: 'Kennisbank',
    subtitle: 'Alles wat u moet weten over bouwvergunningen',
    search: 'Zoek in de kennisbank',
    categories: 'Categorieën',
    popularArticles: 'Populaire artikelen',
    relatedArticles: 'Gerelateerde artikelen',
    lastUpdated: 'Laatst bijgewerkt: {date}',
    readTime: '{minutes} min leestijd',
  },

  // Chat/App
  chat: {
    title: 'Vergunningscheck',
    welcome: 'Welkom bij de vergunningscheck',
    placeholder: 'Stel uw vraag over bouwvergunningen...',
    send: 'Verstuur',
    thinking: 'Even denken...',
    newChat: 'Nieuwe chat',
    history: 'Chatgeschiedenis',
    clearHistory: 'Geschiedenis wissen',
    addressPrompt: 'Wat is het adres van uw project?',
    planPrompt: 'Wat wilt u bouwen of verbouwen?',
    citations: {
      viewSource: 'Bron bekijken',
      more: '+{count} meer',
      sourcesHeading: 'Bronnen',
    },
    feedback: {
      copied: 'Gekopieerd!',
      copy: 'Kopiëren',
      helpful: 'Nuttig',
      notHelpful: 'Niet nuttig',
      addComment: 'Opmerking toevoegen',
      commentPlaceholder: 'Feedback toevoegen...',
      submit: 'Verstuur',
      submitted: 'Feedback verzonden',
      error: 'Niet opgeslagen',
    },
    categoryTray: {
      label: 'Rapport categorieën',
      header: 'Quick scan rapport',
    },
    input: {
      sendMessage: 'Verstuur bericht',
      helperDesktop: 'Enter om te versturen, Shift+Enter voor nieuwe regel',
      helperMobile: 'Tap om te versturen',
      placeholderFollowUp: 'Stel een vervolgvraag of selecteer een categorie voor een nieuw rapport...',
      placeholderWithCategories: 'Voeg extra vragen of informatie toe... (optioneel)',
      placeholderDefault: 'Stel je vraag over je woning...',
      placeholderNoAddress: 'Voer eerst een adres in om te beginnen',
    },
    sidebar: {
      chatOptions: 'Chat opties',
      openSidebar: 'Open zijbalk',
      minimizeSidebar: 'Minimaliseer zijbalk',
      closeMenu: 'Sluit menu',
      noChats: 'Geen eerdere chats',
      star: 'Ster',
      rename: 'Hernoemen',
      delete: 'Verwijderen',
    },
    artifact: {
      copy: 'Kopieer',
      copyMarkdown: 'Kopieer Markdown',
      copyHtml: 'Kopieer HTML',
      download: 'Download',
      downloadPdf: 'Download als PDF',
      close: 'Sluiten',
      loading: 'Laden...',
      generating: 'Rapport wordt gegenereerd...',
      report: 'RAPPORT',
      generatingShort: 'Genereren...',
      clickToView: 'Klik om rapport te bekijken',
    },
    dataSources: {
      options: 'Opties',
      label: 'Databronnen',
    },
    openMenu: 'Open menu',
    reportSelector: {
      heading: 'Waar kan ik je mee helpen?',
      addressLabel: 'Adres',
      addressPlaceholder: 'Begin met typen…',
      addressNoResults: 'Geen resultaten gevonden',
      addressLoading: 'Adressen zoeken…',
      addressError: 'Adres ophalen mislukt. Probeer het opnieuw.',
      addressClear: 'Adres wissen',
      helperText: 'Voer een adres in en stel je vraag of selecteer een categorie voor een rapport',
    },
    profile: {
      menu: 'Profiel menu',
      iAmA: 'Ik ben een',
      logout: 'Uitloggen',
      defaultUser: 'Gebruiker',
      personas: {
        realestate: {
          label: 'Huiseigenaar & vastgoed',
          subtitle: 'eigenaars, makelaars, taxateurs, vastgoedbeheer',
        },
        construction: {
          label: 'Bouw & vergunningen',
          subtitle: 'architecten, tekenaars, aannemers, adviseurs',
        },
      },
    },
    map: {
      googleMaps: 'Google Maps',
      map: 'Kaart',
      cadastral: 'Kadastraal',
    },
    streamErrors: {
      generic: 'Er is iets misgegaan. Probeer het opnieuw.',
      unauthorized: 'Je sessie is verlopen. Log opnieuw in om door te gaan.',
      notAuthenticated: 'Je bent niet ingelogd.',
      chatRequiresSubscription: 'Chat is alleen beschikbaar met een abonnement.',
      insufficientCredits: 'Je hebt onvoldoende credits voor dit verzoek.',
      rateLimited: 'Te veel verzoeken. Probeer het zo opnieuw.',
      invalidInput: 'De invoer is ongeldig. Controleer adres en categorieën.',
      internalError: 'Er is een fout opgetreden aan onze kant.',
      networkError: 'Verbindingsfout. Controleer je internetverbinding.',
      streamDisconnected: 'De verbinding is verbroken voordat het rapport klaar was.',
      emptyResponse: 'Geen antwoord ontvangen van de server.',
      reportNotRecovered: 'Het rapport is niet voltooid omdat de verbinding werd verbroken. Je credits zijn teruggegeven — verstuur het verzoek opnieuw.',
    },
    errorActions: {
      retry: 'Opnieuw proberen',
      retryIn: 'Opnieuw over {seconds}s',
      retrying: 'Bezig met opnieuw proberen…',
      loginAgain: 'Opnieuw inloggen',
      viewSubscriptions: 'Bekijk abonnementen',
      buyCredits: 'Credits kopen',
      buyReport: 'Rapport kopen',
    },
    property: {
      heading: 'Woninggegevens',
      livingArea: 'Woonoppervlak',
      footprintArea: 'Pandoppervlakte',
      parcelArea: 'Perceeloppervlakte',
      buildYear: 'Bouwjaar',
      buildYearWithAge: '{year} ({age} jaar)',
      propertyType: 'Woningtype',
      usagePurpose: 'Gebruiksdoel',
      status: 'Status',
      buildingCount: 'Aantal panden',
      residenceUnits: 'Aantal verblijfsobjecten',
      floors: 'Verdiepingen (geschat)',
      wozValue: 'WOZ-waarde',
      wozReferenceDate: 'WOZ-peildatum',
      estimatedValue: 'Geschatte waarde',
      estimatedPricePerM2: 'Geschatte prijs per m²',
      monument: 'Monument',
      nationalMonument: 'Rijksmonument',
      municipalMonument: 'Gemeentelijk monument',
      protectedTownscape: 'Beschermd dorpsgezicht',
      unesco: 'UNESCO',
      monumentNumber: 'Monumentnummer',
      monumentType: 'Monumenttype',
      monumentProtectionDate: 'Beschermingsdatum',
      monumentRegisterLink: 'Bekijk in monumentenregister',
      coordinatesRd: 'Coördinaten (RD)',
      pdokViewer: 'PDOK Viewer',
      bag3dViewer: '3D BAG Viewer',
    },
    errors: {
      unexpected: 'Er is een onverwachte fout opgetreden.',
      oops: 'Oeps!',
      somethingWrong: 'Er is iets misgegaan.',
      tryAgain: 'Probeer opnieuw',
      backToHome: 'Terug naar home',
      couldNotLoad: 'We konden deze sectie niet laden. Probeer de pagina te vernieuwen.',
      refreshPage: 'Pagina vernieuwen',
    },
  },

  // Dashboard
  dashboard: {
    title: 'Dashboard',
    welcome: 'Welkom terug, {name}',
    recentChecks: 'Recente checks',
    savedReports: 'Opgeslagen rapporten',
    subscription: 'Abonnement',
    settings: 'Instellingen',
    noChecks: 'U heeft nog geen checks uitgevoerd',
    startCheck: 'Start een nieuwe check',
    sections: {
      overview: 'Overzicht',
      profile: 'Profiel',
      billing: 'Facturering',
      history: 'Betalingsgeschiedenis',
      settings: 'Instellingen',
    },
    overview: {
      creditsBalance: 'Credits',
      subscriptionCredits: '{amount} abonnement',
      purchasedCredits: '{amount} gekocht',
      currentPlan: 'Huidig abonnement',
      upgrade: 'Upgraden',
      manage: 'Beheren',
      quickActions: 'Snelle acties',
      startChat: 'Start een chat',
      accountSummary: 'Account',
      memberSince: 'Lid sinds',
    },
    profile: {
      name: 'Naam',
      email: 'E-mail',
      persona: 'Ik ben een',
      authProvider: 'Inlogmethode',
      memberSince: 'Lid sinds',
      save: 'Opslaan',
      saving: 'Opslaan...',
      saved: 'Opgeslagen',
      deleteAccount: 'Account verwijderen',
      deleteAccountDescription: 'Deze functie is binnenkort beschikbaar.',
    },
    billing: {
      currentPlan: 'Huidig abonnement',
      payAsYouGo: 'Pay-as-you-go',
      payAsYouGoDescription: 'Koop credits wanneer je ze nodig hebt',
      viewPlans: 'Bekijk abonnementen',
      cancelSubscription: 'Abonnement opzeggen',
      cancelConfirm: 'Weet je zeker dat je je abonnement wilt opzeggen?',
      cancelledUntil: 'Actief tot {date}',
      reactivate: 'Heractiveren',
      creditsBalance: 'Credits',
      purchasedNeverExpire: 'Gekochte credits verlopen nooit',
      autoReplenish: 'Automatisch aanvullen',
      autoReplenishDescription: 'Automatisch credits kopen wanneer je saldo laag is',
      threshold: 'Drempel',
      creditPack: 'Creditpakket',
      firstPurchaseRequired: 'Doe eerst een aankoop om automatisch aanvullen in te schakelen',
      renewal: 'Verlenging',
      creditsPerMonth: '{amount} credits per maand',
      active: 'Actief',
      cancelled: 'Opgezegd',
      pastDue: 'Achterstallig',
      expired: 'Verlopen',
      settingsSaved: 'Instellingen opgeslagen',
    },
    paymentHistory: {
      payments: 'Betalingen',
      invoices: 'Facturen',
      date: 'Datum',
      type: 'Type',
      amount: 'Bedrag',
      credits: 'Credits',
      status: 'Status',
      invoiceNumber: 'Factuurnummer',
      description: 'Omschrijving',
      subtotal: 'Subtotaal',
      tax: 'BTW',
      total: 'Totaal',
      noPayments: 'Nog geen betalingen',
      noInvoices: 'Nog geen facturen',
      loadMore: 'Meer laden',
      creditPack: 'Creditpakket',
      completed: 'Voltooid',
      pending: 'In behandeling',
      failed: 'Mislukt',
      refunded: 'Terugbetaald',
      issued: 'Uitgegeven',
      voided: 'Ongeldig',
    },
    settingsPage: {
      title: 'Instellingen',
      comingSoon: 'Meer instellingen komen binnenkort',
      language: 'Taalvoorkeur',
      notifications: 'Meldingen',
    },
  },

  // Payment
  payment: {
    buyCredits: 'Credits kopen',
    credits: 'Credits',
    credit: 'credit',
    perCredit: 'per credit',
    buy: 'Kopen',
    buying: 'Bezig...',
    close: 'Sluiten',
    chooseCredits: 'Kies een creditpakket',
    chooseCreditsDescription: 'Credits verlopen nooit. Gebruik ze voor chatvragen en rapporten.',
    bonus: 'bonus',
    errorLoadingPacks: 'Kon creditpakketten niet laden',
    errorCheckout: 'Kon de betaling niet starten. Probeer het opnieuw.',
    redirecting: 'Je wordt doorgestuurd naar de betaalpagina...',
    plans: 'Abonnementen',
    choosePlan: 'Kies een abonnement',
    choosePlanDescription: 'Bespaar met een maandelijks abonnement en ontvang elke maand credits.',
    currentPlan: 'Huidig abonnement',
    subscribe: 'Abonneren',
    subscribing: 'Bezig...',
    perMonth: 'per maand',
    creditsPerMonth: '{amount} credits per maand',
    yearlyDiscount: '{percent}% korting bij jaarlijks',
    errorLoadingPlans: 'Kon abonnementen niet laden',
    payAsYouGo: 'Pay-as-you-go',
    creditPacks: 'Creditpakketten',
    subscriptions: 'Maandabonnementen',
    reportCost: 'Dit rapport kost {amount} credits',
    insufficientCredits: 'Je hebt {needed} credits nodig, maar je hebt er {available}',
    cr: 'cr',
    exBtw: 'excl. BTW',
    inclBtw: 'incl. BTW',
    success: {
      title: 'Betaling geslaagd!',
      processing: 'Je betaling wordt verwerkt...',
      creditsAdded: '{amount} credits toegevoegd aan je account',
      planActivated: '{plan} abonnement geactiveerd — {credits} credits per maand',
      redirecting: 'Je wordt doorgestuurd over {seconds} seconden...',
      goNow: 'Ga nu',
      goToDashboard: 'Ga naar Dashboard',
      failed: 'Betaling mislukt',
      failedDescription: 'Er is iets misgegaan met je betaling.',
      tryAgain: 'Probeer opnieuw',
      takingLong: 'Dit duurt langer dan verwacht. Controleer je dashboard.',
    },
    cancel: {
      title: 'Betaling geannuleerd',
      description: 'Er zijn geen kosten in rekening gebracht.',
      tryAgain: 'Opnieuw proberen',
      goToDashboard: 'Ga naar Dashboard',
    },
    reportCheckout: {
      title: 'Geselecteerde rapporten',
      subtotal: 'Subtotaal',
      discount: '{percent}% korting ({count} rapporten)',
      netSubtotal: 'Subtotaal excl. BTW',
      btw: 'BTW {percent}%',
      total: 'Totaal',
      pay: 'Betaal €{amount}',
      cancel: 'Annuleren',
      stripeRedirect: 'Je wordt doorgestuurd naar Stripe.',
      autoGenerate: 'Na betaling wordt je rapport automatisch gegenereerd.',
      errorStart: 'Betaling kon niet worden gestart. Probeer het opnieuw.',
    },
    chatRequiresSubscription: 'Chat is beschikbaar met een abonnement',
  },

  // Auth
  auth: {
    login: {
      title: 'Inloggen',
      subtitle: 'Log in op uw account',
      email: 'E-mailadres',
      password: 'Wachtwoord',
      rememberMe: 'Onthoud mij',
      forgotPassword: 'Wachtwoord vergeten?',
      submit: 'Inloggen',
      submitting: 'Bezig met inloggen...',
      noAccount: 'Nog geen account?',
      signupLink: 'Registreer nu',
      orContinueWith: 'Of ga verder met',
      googleSignIn: 'Inloggen met Google',
      welcomeBack: 'Welkom terug',
      emailPlaceholder: 'jouw@email.nl',
      passwordPlaceholder: 'Voer je wachtwoord in',
      showPassword: 'Wachtwoord tonen',
      hidePassword: 'Wachtwoord verbergen',
    },
    signup: {
      title: 'Registreren',
      subtitle: 'Maak een nieuw account aan',
      name: 'Volledige naam',
      namePlaceholder: 'Jan Jansen',
      email: 'E-mailadres',
      emailPlaceholder: 'jouw@email.nl',
      password: 'Wachtwoord',
      passwordPlaceholder: 'Kies een wachtwoord',
      confirmPassword: 'Bevestig wachtwoord',
      terms: 'Ik ga akkoord met de {terms} en het {privacy}',
      termsLink: 'algemene voorwaarden',
      privacyLink: 'privacybeleid',
      submit: 'Registreer',
      submitting: 'Bezig met registreren...',
      hasAccount: 'Heb je al een account?',
      loginLink: 'Inloggen',
      heading: 'Begin je reis',
      googleSignUp: 'Registreer met Google',
    },
    forgotPassword: {
      title: 'Wachtwoord vergeten',
      subtitle: 'Voer uw e-mailadres in om uw wachtwoord te resetten',
      email: 'E-mailadres',
      emailPlaceholder: 'jouw@email.nl',
      submit: 'Verstuur resetlink',
      submitting: 'Verzenden...',
      success: 'Als dit e-mailadres bij ons bekend is, ontvangt u een resetlink.',
      backToLogin: 'Terug naar inloggen',
    },
    resetPassword: {
      title: 'Nieuw wachtwoord instellen',
      password: 'Nieuw wachtwoord',
      passwordPlaceholder: 'Minimaal 8 tekens',
      confirmPassword: 'Bevestig wachtwoord',
      confirmPasswordPlaceholder: 'Herhaal wachtwoord',
      submit: 'Wachtwoord opslaan',
      submitting: 'Opslaan...',
      success: 'Uw wachtwoord is gewijzigd. U kunt nu inloggen.',
    },
    errors: {
      invalidCredentials: 'Ongeldige inloggegevens',
      emailExists: 'Dit e-mailadres is al in gebruik',
      weakPassword: 'Wachtwoord is te zwak',
      passwordMismatch: 'Wachtwoorden komen niet overeen',
      passwordMinLength: 'Wachtwoord moet minimaal 8 tekens bevatten',
      invalidEmail: 'Voer een geldig e-mailadres in',
      generic: 'Er is iets misgegaan. Probeer het opnieuw.',
      invalidResetLink: 'De resetlink is ongeldig of verlopen.',
      newRequest: 'Nieuw verzoek indienen',
    },
    verification: {
      title: 'E-mail verifiëren',
      verifying: 'Uw e-mailadres wordt geverifieerd...',
      success: 'E-mailadres bevestigd',
      successDescription: 'Uw e-mailadres is succesvol bevestigd. U kunt nu alle functies van vastgoedai gebruiken.',
      error: 'Verificatie mislukt',
      errorDescription: 'De verificatielink is ongeldig of verlopen.',
      noToken: 'Ongeldige link',
      noTokenDescription: 'Geen verificatietoken gevonden. Controleer of u de volledige link uit de e-mail heeft gebruikt.',
      serverError: 'Er is iets misgegaan. Probeer het later opnieuw.',
      goToLogin: 'Ga naar inloggen',
      goToChat: 'Ga naar chat',
      resend: 'Verificatiemail opnieuw verzenden',
      resending: 'Verzenden...',
      resent: 'Nieuwe verificatie-e-mail verzonden! Controleer uw inbox.',
      alreadyVerified: 'Uw e-mailadres is al bevestigd.',
      pendingTitle: 'Verifieer uw e-mailadres',
      pendingDescription: 'We hebben een verificatie-e-mail gestuurd naar {email}. De link is 24 uur geldig.',
      loginToResend: 'Log in om een nieuwe verificatie-e-mail aan te vragen',
    },
  },

  // Legal pages
  legal: {
    privacy: {
      title: 'Privacybeleid',
      description: 'Hoe vastgoedai omgaat met uw persoonsgegevens en privacy.',
      lastUpdated: 'Laatst bijgewerkt: {date}',
      sections: {
        intro: {
          title: 'Inleiding',
          content: 'vastgoedai B.V. ("vastgoedai", "wij", "ons") respecteert uw privacy en verwerkt persoonsgegevens in overeenstemming met de Algemene Verordening Gegevensbescherming (AVG/GDPR). Dit privacybeleid beschrijft welke gegevens wij verzamelen, waarom wij deze verwerken en welke rechten u heeft.',
        },
        dataCollected: {
          title: 'Welke gegevens verzamelen wij?',
          account: 'Accountgegevens: naam, e-mailadres en wachtwoord bij registratie.',
          usage: 'Gebruiksgegevens: chatvragen, rapport-aanvragen, adresgegevens die u invoert en gegenereerde rapporten.',
          technical: 'Technische gegevens: IP-adres, browsertype, apparaatinformatie en cookies.',
          payment: 'Betalingsgegevens: transactiegegevens worden verwerkt door onze betalingsprovider. Wij slaan geen creditcardgegevens op.',
        },
        purpose: {
          title: 'Waarvoor gebruiken wij uw gegevens?',
          service: 'Het leveren van onze diensten, waaronder AI-gestuurde vergunningschecks en rapportages.',
          account: 'Het aanmaken en beheren van uw account.',
          payment: 'Het verwerken van betalingen en het bijhouden van uw creditsaldo.',
          improvement: 'Het verbeteren van onze diensten en AI-modellen.',
          communication: 'Het communiceren over uw account, wijzigingen in onze diensten of belangrijke meldingen.',
        },
        legalBasis: {
          title: 'Rechtsgrond',
          contract: 'Uitvoering van de overeenkomst: het leveren van de door u gevraagde diensten.',
          consent: 'Toestemming: voor het verzenden van marketingcommunicatie.',
          legitimate: 'Gerechtvaardigd belang: het verbeteren van onze diensten en het voorkomen van fraude.',
        },
        ai: {
          title: 'AI-verwerking',
          content: 'Wij gebruiken kunstmatige intelligentie om uw vragen te beantwoorden en rapporten te genereren. Uw invoer (adresgegevens, vragen) wordt verwerkt door AI-diensten om resultaten te genereren. De gegenereerde rapporten zijn informatief en vormen geen juridisch advies.',
        },
        thirdParties: {
          title: 'Derde partijen',
          content: 'Wij delen uw gegevens met de volgende verwerkers:',
          hosting: 'Hostingproviders voor het opslaan van gegevens.',
          payment: 'Betalingsproviders voor het verwerken van transacties.',
          ai: 'AI-dienstverleners voor het genereren van rapporten.',
          email: 'E-maildiensten voor accountgerelateerde communicatie.',
        },
        retention: {
          title: 'Bewaartermijnen',
          content: 'Wij bewaren uw gegevens niet langer dan noodzakelijk. Accountgegevens worden bewaard zolang uw account actief is. Na verwijdering van uw account worden gegevens binnen 30 dagen verwijderd, tenzij wettelijke bewaarplichten van toepassing zijn.',
        },
        rights: {
          title: 'Uw rechten',
          content: 'Op grond van de AVG heeft u de volgende rechten:',
          access: 'Recht op inzage in uw persoonsgegevens.',
          rectification: 'Recht op rectificatie van onjuiste gegevens.',
          erasure: 'Recht op verwijdering van uw gegevens.',
          portability: 'Recht op overdraagbaarheid van uw gegevens.',
          objection: 'Recht om bezwaar te maken tegen de verwerking.',
          complaint: 'U kunt een klacht indienen bij de Autoriteit Persoonsgegevens (autoriteitpersoonsgegevens.nl).',
        },
        cookies: {
          title: 'Cookies',
          content: 'Wij gebruiken cookies en vergelijkbare technologieën. Zie ons Cookiebeleid voor meer informatie.',
        },
        contact: {
          title: 'Contact',
          content: 'Voor vragen over dit privacybeleid kunt u contact met ons opnemen via ons contactformulier of per e-mail.',
        },
      },
    },
    terms: {
      title: 'Algemene voorwaarden',
      description: 'De voorwaarden voor het gebruik van de diensten van vastgoedai.',
      lastUpdated: 'Laatst bijgewerkt: {date}',
      sections: {
        intro: {
          title: 'Inleiding',
          content: 'Deze algemene voorwaarden zijn van toepassing op het gebruik van de website en diensten van vastgoedai B.V. ("vastgoedai"). Door gebruik te maken van onze diensten gaat u akkoord met deze voorwaarden.',
        },
        services: {
          title: 'Onze diensten',
          content: 'vastgoedai biedt AI-gestuurde vergunningschecks en rapportages over bestemmingsplannen. Onze diensten zijn informatief van aard en vormen geen juridisch, bouwkundig of ander professioneel advies.',
        },
        accounts: {
          title: 'Account',
          content: 'Om gebruik te maken van onze diensten dient u een account aan te maken. U bent verantwoordelijk voor het vertrouwelijk houden van uw inloggegevens en voor alle activiteiten onder uw account.',
        },
        credits: {
          title: 'Credits en betaling',
          content: 'Onze diensten werken op basis van een creditsysteem. Credits kunnen worden aangeschaft via onze website. Gekochte credits verlopen niet. Prijzen zijn inclusief BTW, tenzij anders vermeld.',
        },
        intellectualProperty: {
          title: 'Intellectueel eigendom',
          content: 'Alle inhoud op de website, inclusief teksten, afbeeldingen, logo\'s en software, is eigendom van vastgoedai B.V. of haar licentiegevers. Gegenereerde rapporten mogen door u worden gebruikt voor persoonlijke doeleinden.',
        },
        liability: {
          title: 'Aansprakelijkheid',
          content: 'vastgoedai aanvaardt geen aansprakelijkheid voor beslissingen die worden genomen op basis van de door ons gegenereerde rapporten. Onze rapporten zijn indicatief en vervangen geen formele vergunningsaanvraag of professioneel advies. Raadpleeg altijd uw gemeente of een professional voor definitieve informatie.',
        },
        termination: {
          title: 'Beëindiging',
          content: 'U kunt uw account op elk moment verwijderen via uw accountinstellingen. Wij behouden ons het recht voor om accounts op te schorten of te beëindigen bij schending van deze voorwaarden.',
        },
        changes: {
          title: 'Wijzigingen',
          content: 'Wij behouden ons het recht voor om deze voorwaarden te wijzigen. Wijzigingen worden via de website bekendgemaakt. Voortgezet gebruik van onze diensten na wijziging geldt als acceptatie.',
        },
        law: {
          title: 'Toepasselijk recht',
          content: 'Op deze voorwaarden is Nederlands recht van toepassing. Geschillen worden voorgelegd aan de bevoegde rechter in Nederland.',
        },
      },
    },
    cookies: {
      title: 'Cookiebeleid',
      description: 'Hoe vastgoedai cookies en vergelijkbare technologieën gebruikt.',
      lastUpdated: 'Laatst bijgewerkt: {date}',
      sections: {
        intro: {
          title: 'Wat zijn cookies?',
          content: 'Cookies zijn kleine tekstbestanden die op uw apparaat worden opgeslagen wanneer u onze website bezoekt. Wij gebruiken cookies en vergelijkbare technologieën (zoals localStorage) om onze diensten te laten functioneren en te verbeteren.',
        },
        functional: {
          title: 'Functionele cookies',
          content: 'Deze cookies zijn noodzakelijk voor het functioneren van de website. Hieronder vallen:',
          auth: 'Authenticatiecookies: om u ingelogd te houden.',
          preferences: 'Voorkeursinstellingen: zoals uw geselecteerde persona en taalvoorkeur.',
          session: 'Sessiecookies: voor het bijhouden van uw chatgesprekken en rapport-aanvragen.',
        },
        analytical: {
          title: 'Analytische cookies',
          content: 'Wij kunnen analytische cookies gebruiken om te begrijpen hoe bezoekers onze website gebruiken. Deze gegevens helpen ons om de gebruikerservaring te verbeteren.',
        },
        thirdParty: {
          title: 'Cookies van derden',
          content: 'Onze betalingsprovider en eventuele kaartdiensten kunnen eigen cookies plaatsen. Wij verwijzen naar het privacybeleid van deze partijen voor meer informatie.',
        },
        manage: {
          title: 'Cookies beheren',
          content: 'U kunt cookies beheren of verwijderen via uw browserinstellingen. Het uitschakelen van functionele cookies kan de werking van de website beïnvloeden.',
        },
      },
    },
    disclaimer: {
      title: 'Disclaimer',
      description: 'Belangrijke informatie over de beperkingen van de diensten van vastgoedai.',
      lastUpdated: 'Laatst bijgewerkt: {date}',
      sections: {
        intro: {
          title: 'Algemeen',
          content: 'De informatie op deze website en in de door vastgoedai gegenereerde rapporten is met de grootste zorg samengesteld. Desondanks kunnen wij niet garanderen dat deze informatie volledig, juist of actueel is.',
        },
        ai: {
          title: 'AI-gegenereerde inhoud',
          content: 'vastgoedai maakt gebruik van kunstmatige intelligentie om vergunningschecks en rapportages te genereren. De resultaten zijn indicatief en gebaseerd op beschikbare openbare gegevens en regelgeving. AI-modellen kunnen fouten maken of verouderde informatie bevatten.',
        },
        noAdvice: {
          title: 'Geen professioneel advies',
          content: 'De informatie en rapporten van vastgoedai vormen geen juridisch, bouwkundig of ander professioneel advies. Neem voor definitieve informatie over vergunningen altijd contact op met uw gemeente of een gekwalificeerde professional.',
        },
        noGuarantee: {
          title: 'Geen garantie op vergunningverlening',
          content: 'Een positief resultaat in een vastgoedai-rapport garandeert niet dat een vergunning wordt verleend. De uiteindelijke beslissing over vergunningverlening ligt bij de bevoegde autoriteit (gemeente).',
        },
        liability: {
          title: 'Aansprakelijkheid',
          content: 'vastgoedai B.V. is niet aansprakelijk voor schade die voortvloeit uit het gebruik van de website, de diensten of de gegenereerde rapporten. Dit geldt voor directe, indirecte, incidentele en gevolgschade.',
        },
        externalLinks: {
          title: 'Externe links',
          content: 'Onze website kan links bevatten naar externe websites. Wij zijn niet verantwoordelijk voor de inhoud of het privacybeleid van deze websites.',
        },
      },
    },
  },

  // Blog
  blog: {
    title: 'Blog',
    subtitle: 'Nieuws en inzichten over bouwvergunningen',
    readMore: 'Lees meer',
    publishedOn: 'Gepubliceerd op {date}',
    author: 'Door {name}',
    categories: 'Categorieën',
    tags: 'Tags',
    relatedPosts: 'Gerelateerde artikelen',
    share: 'Deel dit artikel',
    backToBlog: 'Terug naar blog',
  },
  cookieBanner: {
    description: 'We gebruiken analytische cookies (Google Analytics en Microsoft Clarity) om onze website te verbeteren. Functionele cookies zijn altijd actief.',
    acceptAll: 'Accepteer alle cookies',
    declineAll: 'Alleen functioneel',
    cookiePolicy: 'Cookiebeleid',
    settings: 'Cookie-instellingen',
  },

  persona: {
    title: 'Wie ben jij?',
    subtitle: 'Selecteer je profiel zodat we de antwoorden op jou kunnen afstemmen.',
    realestate: {
      label: 'Huiseigenaar & vastgoed',
      subtitle: 'eigenaars, makelaars, taxateurs, vastgoedbeheer',
    },
    construction: {
      label: 'Bouw & vergunningen',
      subtitle: 'architecten, tekenaars, aannemers, adviseurs',
    },
    error: 'Er ging iets mis. Probeer het opnieuw.',
  },

  onboarding: {
    dashboard: {
      title: 'Welkom! Zo gebruik je vastgoedai',
      body: 'Voer een adres in, selecteer wat je wilt bouwen en stuur je vraag. We geven direct antwoord op basis van het bestemmingsplan en de Omgevingswet.',
      cta: 'Start een chat',
      dismiss: 'Begrepen',
    },
    chat: {
      step1: {
        title: 'Voer je adres in',
        body: 'Typ je adres en selecteer het uit de suggesties.',
      },
      step2: {
        title: 'Kies wat je wilt bouwen',
        body: 'Selecteer een of meerdere categorieën uit het raster.',
      },
      step3: {
        title: 'Verstuur je vraag',
        body: 'Voeg optioneel context toe en klik op de oranje knop of druk op Enter.',
      },
      skip: 'Overslaan',
    },
  },
}

export type Translations = typeof nl
