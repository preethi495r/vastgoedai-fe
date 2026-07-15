import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'knowledgeArticle',
  title: 'Kennisbank Artikel',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'relations', title: 'Relaties' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required(),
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
      to: [{ type: 'knowledgeCategory' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Samenvatting',
      type: 'text',
      group: 'content',
      rows: 3,
      validation: (Rule) => Rule.required().max(300),
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Afbeelding',
      type: 'image',
      group: 'content',
      options: { hotspot: true },
    }),
    defineField({
      name: 'content',
      title: 'Artikel Inhoud',
      type: 'blockContent',
      group: 'content',
    }),
    defineField({
      name: 'tableOfContents',
      title: 'Inhoudsopgave Tonen',
      type: 'boolean',
      group: 'content',
      initialValue: true,
    }),

    // Relations
    defineField({
      name: 'relatedMunicipalities',
      title: 'Gerelateerde Gemeentes',
      type: 'array',
      group: 'relations',
      of: [{ type: 'reference', to: [{ type: 'municipality' }] }],
    }),
    defineField({
      name: 'relatedPermitTypes',
      title: 'Gerelateerde Vergunning Types',
      type: 'array',
      group: 'relations',
      of: [{ type: 'reference', to: [{ type: 'permitType' }] }],
    }),
    defineField({
      name: 'relatedArticles',
      title: 'Gerelateerde Artikelen',
      type: 'array',
      group: 'relations',
      of: [{ type: 'reference', to: [{ type: 'knowledgeArticle' }] }],
    }),

    // SEO
    defineField({
      name: 'seoTitle',
      title: 'SEO Titel',
      type: 'string',
      group: 'seo',
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO Beschrijving',
      type: 'text',
      group: 'seo',
      rows: 3,
    }),

    // Meta
    defineField({
      name: 'author',
      title: 'Auteur',
      type: 'reference',
      group: 'content',
      to: [{ type: 'author' }],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publicatiedatum',
      type: 'datetime',
      group: 'content',
    }),
    defineField({
      name: 'updatedAt',
      title: 'Laatst Bijgewerkt',
      type: 'datetime',
      group: 'content',
    }),
  ],

  preview: {
    select: {
      title: 'title',
      category: 'category.title',
      media: 'heroImage',
    },
    prepare({ title, category, media }) {
      return {
        title,
        subtitle: category,
        media,
      }
    },
  },
})
