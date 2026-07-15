// packages/types/src/index.ts
// Main entry point for @repo/types package
// Shared TypeScript types will be exported from here

// Common types
export interface User {
  id: string
  email: string
  name: string
  createdAt: string
  subscription?: SubscriptionTier
}

export type SubscriptionTier = 'free' | 'premium' | 'enterprise'

export interface ApiResponse<T> {
  data?: T
  error?: ApiError
  success: boolean
}

export interface ApiError {
  code: string
  message: string
  details?: Record<string, unknown>
}

// Sanity types
export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  alt?: string
}

export interface SanitySlug {
  _type: 'slug'
  current: string
}

// Blog types
export interface BlogPost {
  _id: string
  title: string
  slug: SanitySlug
  excerpt?: string
  body: unknown[] // Portable Text
  mainImage?: SanityImage
  author?: Author
  categories?: Category[]
  publishedAt: string
  _createdAt: string
  _updatedAt: string
}

export interface Author {
  _id: string
  name: string
  slug: SanitySlug
  bio?: string
  image?: SanityImage
}

export interface Category {
  _id: string
  title: string
  slug: SanitySlug
  description?: string
}

// Municipality types (for SEO pages)
export interface Municipality {
  _id: string
  name: string
  slug: SanitySlug
  province: Province
  introduction?: string
  heroImage?: SanityImage
  seoTitle?: string
  seoDescription?: string
  population?: number
  permitTypes?: PermitType[]
}

export interface Province {
  _id: string
  name: string
  slug: SanitySlug
  municipalities?: Municipality[]
}

export interface PermitType {
  _id: string
  name: string
  slug: SanitySlug
  description?: string
  requirements?: string[]
  costs?: string
  duration?: string
}

// Knowledge base types
export interface KnowledgeArticle {
  _id: string
  title: string
  slug: SanitySlug
  excerpt?: string
  body: unknown[] // Portable Text
  category?: KnowledgeCategory
  relatedArticles?: KnowledgeArticle[]
  publishedAt: string
  _updatedAt: string
}

export interface KnowledgeCategory {
  _id: string
  title: string
  slug: SanitySlug
  description?: string
}
