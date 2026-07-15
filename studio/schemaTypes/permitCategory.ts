import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'permitCategory',
  title: 'Vergunning Categorie',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title' },
    }),
    defineField({
      name: 'description',
      title: 'Beschrijving',
      type: 'text',
    }),
  ],

  preview: {
    select: {
      title: 'title',
    },
  },
})
