import { defineType, defineField, defineArrayMember } from 'sanity'

export default defineType({
  name: 'landingPage',
  title: 'Landing Page',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Pagina Titel (intern)',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      group: 'content',
      options: { source: 'title' },
      validation: (Rule) => Rule.required(),
    }),

    // Flexible page builder
    defineField({
      name: 'sections',
      title: 'Pagina Secties',
      type: 'array',
      group: 'content',
      of: [
        // Hero Section
        defineArrayMember({
          type: 'object',
          name: 'heroSection',
          title: 'Hero Sectie',
          fields: [
            { name: 'title', type: 'string', title: 'Titel' },
            { name: 'subtitle', type: 'text', title: 'Subtitel' },
            { name: 'backgroundImage', type: 'image', title: 'Achtergrond' },
            { name: 'ctaText', type: 'string', title: 'CTA Tekst' },
            { name: 'ctaLink', type: 'string', title: 'CTA Link' },
          ],
          preview: {
            select: { title: 'title' },
            prepare: ({ title }) => ({ title: `Hero: ${title}` }),
          },
        }),

        // Features Section
        defineArrayMember({
          type: 'object',
          name: 'featuresSection',
          title: 'Features Sectie',
          fields: [
            { name: 'title', type: 'string', title: 'Sectie Titel' },
            { name: 'subtitle', type: 'text', title: 'Subtitel' },
            {
              name: 'features',
              type: 'array',
              title: 'Features',
              of: [
                {
                  type: 'object',
                  fields: [
                    { name: 'title', type: 'string', title: 'Titel' },
                    { name: 'description', type: 'text', title: 'Beschrijving' },
                    { name: 'icon', type: 'string', title: 'Icon' },
                  ],
                },
              ],
            },
          ],
          preview: {
            select: { title: 'title' },
            prepare: ({ title }) => ({ title: `Features: ${title}` }),
          },
        }),

        // Testimonials Section
        defineArrayMember({
          type: 'object',
          name: 'testimonialsSection',
          title: 'Testimonials Sectie',
          fields: [
            { name: 'title', type: 'string', title: 'Sectie Titel' },
            {
              name: 'testimonials',
              type: 'array',
              title: 'Testimonials',
              of: [{ type: 'reference', to: [{ type: 'testimonial' }] }],
            },
          ],
          preview: {
            prepare: () => ({ title: 'Testimonials Sectie' }),
          },
        }),

        // FAQ Section
        defineArrayMember({
          type: 'object',
          name: 'faqSection',
          title: 'FAQ Sectie',
          fields: [
            { name: 'title', type: 'string', title: 'Sectie Titel' },
            {
              name: 'faqs',
              type: 'array',
              title: 'FAQ Items',
              of: [{ type: 'reference', to: [{ type: 'faqItem' }] }],
            },
          ],
          preview: {
            prepare: () => ({ title: 'FAQ Sectie' }),
          },
        }),

        // CTA Section
        defineArrayMember({
          type: 'object',
          name: 'ctaSection',
          title: 'CTA Sectie',
          fields: [
            { name: 'title', type: 'string', title: 'Titel' },
            { name: 'description', type: 'text', title: 'Beschrijving' },
            { name: 'ctaText', type: 'string', title: 'Button Tekst' },
            { name: 'ctaLink', type: 'string', title: 'Button Link' },
            {
              name: 'variant',
              type: 'string',
              title: 'Stijl',
              options: {
                list: [
                  { title: 'Light', value: 'light' },
                  { title: 'Dark', value: 'dark' },
                  { title: 'Accent', value: 'accent' },
                ],
              },
            },
          ],
          preview: {
            select: { title: 'title' },
            prepare: ({ title }) => ({ title: `CTA: ${title}` }),
          },
        }),

        // Rich Text Section
        defineArrayMember({
          type: 'object',
          name: 'richTextSection',
          title: 'Tekst Sectie',
          fields: [
            { name: 'title', type: 'string', title: 'Sectie Titel' },
            { name: 'content', type: 'blockContent', title: 'Inhoud' },
          ],
          preview: {
            select: { title: 'title' },
            prepare: ({ title }) => ({ title: `Tekst: ${title}` }),
          },
        }),
      ],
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
  ],

  preview: {
    select: {
      title: 'title',
      slug: 'slug.current',
    },
    prepare({ title, slug }) {
      return {
        title,
        subtitle: `/${slug}`,
      }
    },
  },
})
