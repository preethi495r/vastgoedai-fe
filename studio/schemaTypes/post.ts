import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'post',
  title: 'Blog Post',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'meta', title: 'Metadata' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // === BASIC INFO ===
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required().max(70).error('Titel is verplicht en mag maximaal 70 karakters zijn'),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      description: 'URL-vriendelijke versie van de titel (bv. mijn-blog-post)',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required().error('Slug is verplicht'),
    }),
    defineField({
      name: 'excerpt',
      title: 'Samenvatting',
      type: 'text',
      group: 'content',
      rows: 3,
      description: 'Korte samenvatting voor de blog listing en social media (max 200 karakters)',
      validation: (rule) =>
        rule
          .required()
          .max(200)
          .error('Samenvatting is verplicht en mag maximaal 200 karakters zijn'),
    }),

    // === CONTENT ===
    defineField({
      name: 'mainImage',
      title: 'Hoofdafbeelding',
      type: 'image',
      group: 'content',
      description: 'Aanbevolen formaat: 1200x630 pixels',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alt tekst',
          description: 'Beschrijving van de afbeelding voor toegankelijkheid en SEO',
          validation: (rule) => rule.required().error('Alt tekst is verplicht voor toegankelijkheid'),
        },
      ],
    }),
    defineField({
      name: 'body',
      title: 'Inhoud',
      type: 'blockContent',
      group: 'content',
    }),

    // === CTA (NEW) ===
    defineField({
      name: 'ctaText',
      title: 'CTA Knop Tekst',
      type: 'string',
      group: 'content',
      description: 'Bijv. "Check je vergunning", "Start je analyse"',
    }),
    defineField({
      name: 'ctaUrl',
      title: 'CTA URL',
      type: 'url',
      group: 'content',
      description: 'Waar de CTA knop naartoe linkt',
    }),

    // === METADATA ===
    defineField({
      name: 'author',
      title: 'Auteur',
      type: 'reference',
      group: 'meta',
      to: {type: 'author'},
      validation: (rule) => rule.required().error('Auteur is verplicht'),
    }),
    defineField({
      name: 'categories',
      title: 'Categorieën',
      type: 'array',
      group: 'meta',
      of: [{type: 'reference', to: {type: 'category'}}],
      validation: (rule) => rule.min(1).error('Selecteer minimaal één categorie'),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publicatiedatum',
      type: 'datetime',
      group: 'meta',
      description: 'Datum en tijd waarop de post gepubliceerd wordt',
      validation: (rule) => rule.required().error('Publicatiedatum is verplicht'),
    }),
    // === MUNICIPALITY REFERENCE (NEW) ===
    defineField({
      name: 'municipality',
      title: 'Gerelateerde Gemeente',
      type: 'reference',
      group: 'meta',
      to: [{ type: 'municipality' }],
      description: 'Link naar relevante gemeente pagina (voor lokale SEO)',
    }),

    // === SEO (NEW) ===
    defineField({
      name: 'seoTitle',
      title: 'SEO Titel',
      type: 'string',
      group: 'seo',
      validation: (rule) => rule.max(60),
      description: 'Titel voor Google zoekresultaten (max 60 tekens)',
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta Beschrijving',
      type: 'text',
      group: 'seo',
      rows: 3,
      validation: (rule) => rule.max(160),
      description: 'Beschrijving voor Google zoekresultaten (max 160 tekens)',
    }),
    defineField({
      name: 'focusKeyword',
      title: 'Focus Keyword',
      type: 'string',
      group: 'seo',
      description: 'Hoofd keyword waar je op wilt ranken',
    }),
  ],

  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      media: 'mainImage',
      date: 'publishedAt',
    },
    prepare({ title, author, media, date }) {
      return {
        title,
        subtitle: `${author || 'Geen auteur'} • ${date ? new Date(date).toLocaleDateString('nl-NL') : 'Geen datum'}`,
        media,
      }
    },
  },

  orderings: [
    {
      title: 'Publicatiedatum (nieuwste eerst)',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
    {
      title: 'Titel A-Z',
      name: 'titleAsc',
      by: [{ field: 'title', direction: 'asc' }],
    },
  ],
})
