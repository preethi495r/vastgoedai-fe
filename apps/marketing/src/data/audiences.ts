// apps/marketing/src/data/audiences.ts
// Audience tabs section data

export const audienceTabsData = [
  {
    id: 'makelaar',
    label: 'Voor makelaar',
    icon: 'office',
    title: 'Weet binnen 10 minuten wat er mogelijk is met een pand',
    description:
      'Geef je klanten direct duidelijkheid over bouwmogelijkheden. Geen urenlang speuren in bestemmingsplannen – ons rapport analyseert het voor je.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop',
    link: '/voor-makelaars',
  },
  {
    id: 'architect',
    label: 'Voor architect',
    icon: 'pencil',
    title: 'Bestemmingsplan én Bouwbesluit in één overzicht',
    description:
      'Alle ruimtelijke én bouwtechnische kaders direct helder. Van maximale hoogtes tot daglichtberekeningen – zodat je ontwerp vanaf schets één haalbaar is.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&h=400&fit=crop',
    link: '/voor-architecten',
  },
  {
    id: 'huiseigenaar',
    label: 'Voor huiseigenaar',
    icon: 'home',
    title: 'Weet wat je mag verbouwen aan je huis',
    description:
      'Uitbouwen, dakkapel plaatsen, splitsen of verbouwen? Ontdek binnen minuten wat er mag op jouw adres – zonder zelf door ingewikkelde bestemmingsplannen te worstelen.',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600&h=400&fit=crop',
    link: '/voor-huiseigenaren',
  },
] as const

export type AudienceTabId = typeof audienceTabsData[number]['id']
