import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'faqItem',
  title: 'FAQ Item',
  type: 'document',
  fields: [
    defineField({
      name: 'question',
      title: 'Vraag',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'answer',
      title: 'Antwoord',
      type: 'blockContent',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'categories',
      title: 'Categorieën',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Algemeen', value: 'general' },
          { title: 'Vergunningen', value: 'permits' },
          { title: 'Kosten', value: 'costs' },
          { title: 'Proces', value: 'process' },
          { title: 'Technisch', value: 'technical' },
        ],
      },
    }),
    defineField({
      name: 'relatedPermitTypes',
      title: 'Gerelateerde Vergunning Types',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'permitType' }] }],
    }),
  ],

  preview: {
    select: {
      title: 'question',
    },
  },
})
