// Existing schemas
import blockContent from './blockContent'
import category from './category'
import post from './post'
import author from './author'

// New document types
import municipality from './municipality'
import province from './province'
import permitType from './permitType'
import knowledgeArticle from './knowledgeArticle'
import knowledgeCategory from './knowledgeCategory'
import permitCategory from './permitCategory'
import faqItem from './faqItem'
import testimonial from './testimonial'
import landingPage from './landingPage'

export const schemaTypes = [
  // Documents
  post,
  author,
  municipality,
  province,
  permitType,
  knowledgeArticle,
  faqItem,
  testimonial,
  landingPage,

  // Taxonomies
  category,
  knowledgeCategory,
  permitCategory,

  // Objects
  blockContent,
]
