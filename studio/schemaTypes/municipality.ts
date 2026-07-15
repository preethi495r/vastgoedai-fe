import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'municipality',
  title: 'Gemeente',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'SEO' },
    { name: 'settings', title: 'Instellingen' },
  ],
  fields: [
    // === BASIC INFO ===
    defineField({
      name: 'name',
      title: 'Gemeente Naam',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      group: 'content',
      options: {
        source: 'name',
        slugify: (input) =>
          input.toLowerCase().replace(/\s+/g, '-').slice(0, 96),
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'province',
      title: 'Provincie',
      type: 'reference',
      to: [{ type: 'province' }],
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),

    // === HERO SECTION ===
    defineField({
      name: 'heroImage',
      title: 'Hero Afbeelding',
      type: 'image',
      group: 'content',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Alt Tekst',
          type: 'string',
          validation: (Rule) => Rule.required(),
        },
      ],
    }),
    defineField({
      name: 'heroTitle',
      title: 'Hero Titel',
      type: 'string',
      group: 'content',
      description: 'Optioneel. Standaard: "Bouwvergunning [Gemeente Naam]"',
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Hero Subtitel',
      type: 'text',
      group: 'content',
      rows: 2,
    }),

    // === MAIN CONTENT ===
    defineField({
      name: 'introduction',
      title: 'Introductie',
      type: 'text',
      group: 'content',
      rows: 4,
      description: 'Korte introductie over bouwen in deze gemeente',
      validation: (Rule) => Rule.required().min(100).max(500),
    }),
    defineField({
      name: 'content',
      title: 'Pagina Inhoud',
      type: 'blockContent',
      group: 'content',
    }),

    // === HIGHLIGHTS ===
    defineField({
      name: 'highlights',
      title: 'Belangrijke Punten',
      type: 'array',
      group: 'content',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', type: 'string', title: 'Titel' },
            { name: 'description', type: 'text', title: 'Beschrijving' },
            {
              name: 'icon',
              type: 'string',
              title: 'Icon',
              options: {
                list: [
                  { title: 'Gebouw', value: 'building' },
                  { title: 'Document', value: 'document' },
                  { title: 'Vinkje', value: 'check' },
                  { title: 'Waarschuwing', value: 'warning' },
                  { title: 'Info', value: 'info' },
                  { title: 'Euro', value: 'euro' },
                  { title: 'Klok', value: 'clock' },
                ],
              },
            },
          ],
        },
      ],
      validation: (Rule) => Rule.max(6),
    }),

    // === RELATED CONTENT ===
    defineField({
      name: 'popularPermitTypes',
      title: 'Populaire Vergunning Types',
      type: 'array',
      group: 'content',
      of: [{ type: 'reference', to: [{ type: 'permitType' }] }],
      description: 'Meest gevraagde vergunningen in deze gemeente',
      validation: (Rule) => Rule.max(6),
    }),
    defineField({
      name: 'relatedArticles',
      title: 'Gerelateerde Kennisbank Artikelen',
      type: 'array',
      group: 'content',
      of: [{ type: 'reference', to: [{ type: 'knowledgeArticle' }] }],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: 'faqs',
      title: 'Veelgestelde Vragen',
      type: 'array',
      group: 'content',
      of: [{ type: 'reference', to: [{ type: 'faqItem' }] }],
      description: 'Selecteer relevante FAQ items voor deze gemeente',
    }),

    // === MUNICIPALITY INFO ===
    defineField({
      name: 'population',
      title: 'Inwoners',
      type: 'number',
      group: 'settings',
    }),
    defineField({
      name: 'area',
      title: 'Oppervlakte (km²)',
      type: 'number',
      group: 'settings',
    }),
    defineField({
      name: 'municipalityWebsite',
      title: 'Gemeente Website',
      type: 'url',
      group: 'settings',
    }),
    defineField({
      name: 'permitPortalUrl',
      title: 'Omgevingsloket URL',
      type: 'url',
      group: 'settings',
      description: 'Link naar het omgevingsloket van deze gemeente',
    }),

    // === SEO ===
    defineField({
      name: 'seoTitle',
      title: 'SEO Titel',
      type: 'string',
      group: 'seo',
      description: 'Standaard: "Bouwvergunning [Naam] | vastgoedai"',
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO Beschrijving',
      type: 'text',
      group: 'seo',
      rows: 3,
      description: 'Meta description voor zoekmachines (max 160 tekens)',
      validation: (Rule) => Rule.max(160),
    }),
    defineField({
      name: 'seoKeywords',
      title: 'SEO Keywords',
      type: 'array',
      group: 'seo',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),

    // === SETTINGS ===
    defineField({
      name: 'isPublished',
      title: 'Gepubliceerd',
      type: 'boolean',
      group: 'settings',
      initialValue: false,
      description: 'Alleen gepubliceerde gemeentes worden getoond op de website',
    }),
    defineField({
      name: 'priority',
      title: 'Prioriteit',
      type: 'number',
      group: 'settings',
      initialValue: 50,
      description: '1-100. Hogere waarde = hoger in lijsten',
      validation: (Rule) => Rule.min(1).max(100),
    }),
  ],

  // Preview configuration for Studio
  preview: {
    select: {
      title: 'name',
      province: 'province.name',
      media: 'heroImage',
      published: 'isPublished',
    },
    prepare({ title, province, media, published }) {
      return {
        title: title,
        subtitle: `${province || 'Geen provincie'} ${published ? '✓' : '○'}`,
        media: media,
      }
    },
  },

  // Ordering in Studio
  orderings: [
    {
      title: 'Naam A-Z',
      name: 'nameAsc',
      by: [{ field: 'name', direction: 'asc' }],
    },
    {
      title: 'Prioriteit',
      name: 'priorityDesc',
      by: [{ field: 'priority', direction: 'desc' }],
    },
    {
      title: 'Provincie',
      name: 'province',
      by: [{ field: 'province.name', direction: 'asc' }],
    },
  ],
})
