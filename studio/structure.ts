import type { StructureBuilder } from 'sanity/structure'

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      // Landing Pages
      S.listItem()
        .title('Landing Pages')
        .schemaType('landingPage')
        .child(
          S.documentTypeList('landingPage')
            .title('Landing Pages')
        ),

      S.divider(),

      // Locations
      S.listItem()
        .title('Locaties')
        .child(
          S.list()
            .title('Locaties')
            .items([
              S.listItem()
                .title('Provincies')
                .schemaType('province')
                .child(
                  S.documentTypeList('province')
                    .title('Provincies')
                ),
              S.listItem()
                .title('Gemeentes')
                .schemaType('municipality')
                .child(
                  S.documentTypeList('municipality')
                    .title('Gemeentes')
                    .defaultOrdering([{ field: 'name', direction: 'asc' }])
                ),
            ])
        ),

      // Permit Types
      S.listItem()
        .title('Vergunning Types')
        .child(
          S.list()
            .title('Vergunningen')
            .items([
              S.listItem()
                .title('Alle Types')
                .schemaType('permitType')
                .child(
                  S.documentTypeList('permitType')
                    .title('Vergunning Types')
                ),
              S.listItem()
                .title('Categorieën')
                .schemaType('permitCategory')
                .child(
                  S.documentTypeList('permitCategory')
                    .title('Categorieën')
                ),
            ])
        ),

      // Knowledge Base
      S.listItem()
        .title('Kennisbank')
        .child(
          S.list()
            .title('Kennisbank')
            .items([
              S.listItem()
                .title('Artikelen')
                .schemaType('knowledgeArticle')
                .child(
                  S.documentTypeList('knowledgeArticle')
                    .title('Artikelen')
                ),
              S.listItem()
                .title('Categorieën')
                .schemaType('knowledgeCategory')
                .child(
                  S.documentTypeList('knowledgeCategory')
                    .title('Categorieën')
                ),
            ])
        ),

      S.divider(),

      // Blog
      S.listItem()
        .title('Blog')
        .child(
          S.list()
            .title('Blog')
            .items([
              S.listItem()
                .title('Posts')
                .schemaType('post')
                .child(
                  S.documentTypeList('post')
                    .title('Blog Posts')
                ),
              S.listItem()
                .title('Auteurs')
                .schemaType('author')
                .child(
                  S.documentTypeList('author')
                    .title('Auteurs')
                ),
              S.listItem()
                .title('Categorieën')
                .schemaType('category')
                .child(
                  S.documentTypeList('category')
                    .title('Categorieën')
                ),
            ])
        ),

      S.divider(),

      // Reusable Content
      S.listItem()
        .title('Herbruikbare Content')
        .child(
          S.list()
            .title('Herbruikbaar')
            .items([
              S.listItem()
                .title('FAQ Items')
                .schemaType('faqItem')
                .child(
                  S.documentTypeList('faqItem')
                    .title('FAQ Items')
                ),
              S.listItem()
                .title('Testimonials')
                .schemaType('testimonial')
                .child(
                  S.documentTypeList('testimonial')
                    .title('Testimonials')
                ),
            ])
        ),
    ])
