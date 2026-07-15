import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Naam',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Functie/Rol',
      type: 'string',
      description: 'Bijv. "Architect", "Huiseigenaar", "Makelaar"',
    }),
    defineField({
      name: 'company',
      title: 'Bedrijf',
      type: 'string',
    }),
    defineField({
      name: 'image',
      title: 'Foto',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'rating',
      title: 'Rating',
      type: 'number',
      validation: (Rule) => Rule.min(1).max(5),
    }),
    defineField({
      name: 'featured',
      title: 'Uitgelicht',
      type: 'boolean',
      initialValue: false,
      description: 'Toon op homepage',
    }),
    defineField({
      name: 'userType',
      title: 'Type Gebruiker',
      type: 'string',
      options: {
        list: [
          { title: 'Huiseigenaar', value: 'homeowner' },
          { title: 'Makelaar', value: 'realtor' },
          { title: 'Architect', value: 'architect' },
          { title: 'Aannemer', value: 'contractor' },
          { title: 'Anders', value: 'other' },
        ],
      },
    }),
  ],

  preview: {
    select: {
      title: 'author',
      subtitle: 'role',
      media: 'image',
    },
  },
})
