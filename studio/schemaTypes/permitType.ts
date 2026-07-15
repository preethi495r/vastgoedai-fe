import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'permitType',
  title: 'Vergunning Type',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'rules', title: 'Regels' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // === BASIC INFO ===
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required(),
      description: 'Bijv. "Dakkapel", "Aanbouw", "Zonnepanelen"',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      options: { source: 'title' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Categorie',
      type: 'reference',
      group: 'content',
      to: [{ type: 'permitCategory' }],
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      group: 'content',
      options: {
        list: [
          { title: 'Dakkapel', value: 'dormer' },
          { title: 'Uitbouw', value: 'extension' },
          { title: 'Zonnepaneel', value: 'solar' },
          { title: 'Kozijn', value: 'window' },
          { title: 'Schutting', value: 'fence' },
          { title: 'Garage', value: 'garage' },
          { title: 'Schuur', value: 'shed' },
          { title: 'Dak', value: 'roof' },
          { title: 'Tuin', value: 'garden' },
          { title: 'Algemeen', value: 'general' },
        ],
      },
    }),

    // === HERO ===
    defineField({
      name: 'heroImage',
      title: 'Hero Afbeelding',
      type: 'image',
      group: 'content',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          title: 'Alt Tekst',
          type: 'string',
        },
      ],
    }),
    defineField({
      name: 'shortDescription',
      title: 'Korte Beschrijving',
      type: 'text',
      group: 'content',
      rows: 2,
      validation: (Rule) => Rule.required().max(200),
      description: 'Wordt getoond in overzichten en cards',
    }),

    // === MAIN CONTENT ===
    defineField({
      name: 'introduction',
      title: 'Introductie',
      type: 'text',
      group: 'content',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'content',
      title: 'Uitgebreide Inhoud',
      type: 'blockContent',
      group: 'content',
    }),

    // === RULES & REGULATIONS ===
    defineField({
      name: 'generalRules',
      title: 'Algemene Regels',
      type: 'array',
      group: 'rules',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'rule', type: 'string', title: 'Regel' },
            { name: 'explanation', type: 'text', title: 'Toelichting' },
          ],
        },
      ],
      description: 'Algemene landelijke regels voor dit type verbouwing',
    }),
    defineField({
      name: 'exemptions',
      title: 'Vergunningvrije Situaties',
      type: 'array',
      group: 'rules',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'situation', type: 'string', title: 'Situatie' },
            { name: 'conditions', type: 'text', title: 'Voorwaarden' },
          ],
        },
      ],
      description: 'Wanneer is er GEEN vergunning nodig?',
    }),
    defineField({
      name: 'requirements',
      title: 'Vergunningplichtig Wanneer',
      type: 'array',
      group: 'rules',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'situation', type: 'string', title: 'Situatie' },
            { name: 'explanation', type: 'text', title: 'Toelichting' },
          ],
        },
      ],
      description: 'Wanneer is WEL een vergunning nodig?',
    }),
    defineField({
      name: 'dimensions',
      title: 'Maatvoering',
      type: 'object',
      group: 'rules',
      fields: [
        { name: 'maxHeight', type: 'string', title: 'Max Hoogte' },
        { name: 'maxWidth', type: 'string', title: 'Max Breedte' },
        { name: 'maxDepth', type: 'string', title: 'Max Diepte' },
        { name: 'maxArea', type: 'string', title: 'Max Oppervlakte' },
        { name: 'notes', type: 'text', title: 'Opmerkingen' },
      ],
    }),

    // === PROCESS ===
    defineField({
      name: 'processSteps',
      title: 'Stappenplan',
      type: 'array',
      group: 'content',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'step', type: 'number', title: 'Stap' },
            { name: 'title', type: 'string', title: 'Titel' },
            { name: 'description', type: 'text', title: 'Beschrijving' },
          ],
        },
      ],
    }),
    defineField({
      name: 'estimatedDuration',
      title: 'Geschatte Doorlooptijd',
      type: 'string',
      group: 'content',
      description: 'Bijv. "6-8 weken"',
    }),
    defineField({
      name: 'estimatedCost',
      title: 'Geschatte Kosten',
      type: 'string',
      group: 'content',
      description: 'Bijv. "€500 - €1.500"',
    }),

    // === RELATED ===
    defineField({
      name: 'relatedPermitTypes',
      title: 'Gerelateerde Vergunning Types',
      type: 'array',
      group: 'content',
      of: [{ type: 'reference', to: [{ type: 'permitType' }] }],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: 'faqs',
      title: 'Veelgestelde Vragen',
      type: 'array',
      group: 'content',
      of: [{ type: 'reference', to: [{ type: 'faqItem' }] }],
    }),

    // === SEO ===
    defineField({
      name: 'seoTitle',
      title: 'SEO Titel',
      type: 'string',
      group: 'seo',
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO Beschrijving',
      type: 'text',
      group: 'seo',
      rows: 3,
      validation: (Rule) => Rule.max(160),
    }),
  ],

  preview: {
    select: {
      title: 'title',
      subtitle: 'shortDescription',
      media: 'heroImage',
    },
  },
})
