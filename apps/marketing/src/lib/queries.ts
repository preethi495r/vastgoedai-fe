/**
 * Sanity GROQ Queries
 *
 * All queries for fetching content from Sanity CMS.
 * Uses the existing sanityClient from ./sanity.ts
 */

import { sanityClient, isSanityConfigured } from './sanity'
import type { PortableTextBlock } from '@portabletext/types'

// ============ MUNICIPALITIES ============

export interface Municipality {
  _id: string
  name: string
  slug: string
  heroImage?: {
    url: string
    alt?: string
  }
  heroTitle?: string
  heroSubtitle?: string
  introduction: string
  content?: PortableTextBlock[]
  highlights?: Array<{
    title: string
    description: string
    icon?: string
  }>
  population?: number
  area?: number
  municipalityWebsite?: string
  permitPortalUrl?: string
  province?: {
    name: string
    slug: string
  }
  popularPermitTypes?: Array<{
    title: string
    slug: string
    shortDescription: string
    icon?: string
  }>
  relatedArticles?: Array<{
    title: string
    slug: string
    excerpt: string
    heroImage?: { url: string }
  }>
  faqs?: Array<{
    question: string
    answer: PortableTextBlock[]
  }>
  seoTitle?: string
  seoDescription?: string
  seoKeywords?: string[]
}

const municipalitiesQuery = `*[_type == "municipality" && isPublished == true] | order(priority desc, name asc) {
  _id,
  name,
  "slug": slug.current,
  "heroImage": heroImage{ "url": asset->url, alt },
  introduction,
  "province": province->{ name, "slug": slug.current }
}`

const municipalityBySlugQuery = `*[_type == "municipality" && slug.current == $slug][0] {
  _id,
  name,
  "slug": slug.current,
  heroTitle,
  heroSubtitle,
  "heroImage": heroImage{ "url": asset->url, alt },
  introduction,
  content,
  highlights,
  population,
  area,
  municipalityWebsite,
  permitPortalUrl,
  "province": province->{ name, "slug": slug.current },
  "popularPermitTypes": popularPermitTypes[]->{
    title,
    "slug": slug.current,
    shortDescription,
    icon
  },
  "relatedArticles": relatedArticles[]->{
    title,
    "slug": slug.current,
    excerpt,
    "heroImage": heroImage{ "url": asset->url }
  },
  "faqs": faqs[]->{ question, answer },
  seoTitle,
  seoDescription,
  seoKeywords
}`

const municipalitySlugsQuery = `*[_type == "municipality" && isPublished == true]{ "slug": slug.current }`

export async function fetchMunicipalities(): Promise<Municipality[]> {
  if (!isSanityConfigured || !sanityClient) return []
  return sanityClient.fetch(municipalitiesQuery)
}

export async function fetchMunicipalityBySlug(slug: string): Promise<Municipality | null> {
  if (!isSanityConfigured || !sanityClient) return null
  return sanityClient.fetch(municipalityBySlugQuery, { slug })
}

export async function fetchMunicipalitySlugs(): Promise<{ slug: string }[]> {
  if (!isSanityConfigured || !sanityClient) return []
  return sanityClient.fetch(municipalitySlugsQuery)
}

// ============ PROVINCES ============

export interface Province {
  _id: string
  name: string
  slug: string
  description?: string
  heroImage?: { url: string }
  content?: PortableTextBlock[]
  seoTitle?: string
  seoDescription?: string
  municipalities?: Municipality[]
  municipalityCount?: number
}

const provincesQuery = `*[_type == "province"] | order(name asc) {
  _id,
  name,
  "slug": slug.current,
  description,
  "heroImage": heroImage{ "url": asset->url },
  "municipalityCount": count(*[_type == "municipality" && province._ref == ^._id && isPublished == true])
}`

const provinceBySlugQuery = `*[_type == "province" && slug.current == $slug][0] {
  _id,
  name,
  "slug": slug.current,
  description,
  "heroImage": heroImage{ "url": asset->url },
  content,
  seoTitle,
  seoDescription,
  "municipalities": *[_type == "municipality" && province._ref == ^._id && isPublished == true] | order(priority desc, name asc) {
    name,
    "slug": slug.current,
    introduction,
    "heroImage": heroImage{ "url": asset->url }
  }
}`

const provinceSlugsQuery = `*[_type == "province"]{ "slug": slug.current }`

export async function fetchProvinces(): Promise<Province[]> {
  if (!isSanityConfigured || !sanityClient) return []
  return sanityClient.fetch(provincesQuery)
}

export async function fetchProvinceBySlug(slug: string): Promise<Province | null> {
  if (!isSanityConfigured || !sanityClient) return null
  return sanityClient.fetch(provinceBySlugQuery, { slug })
}

export async function fetchProvinceSlugs(): Promise<{ slug: string }[]> {
  if (!isSanityConfigured || !sanityClient) return []
  return sanityClient.fetch(provinceSlugsQuery)
}

// ============ PERMIT TYPES ============

export interface PermitType {
  _id: string
  title: string
  slug: string
  shortDescription: string
  icon?: string
  heroImage?: { url: string; alt?: string }
  introduction?: string
  content?: PortableTextBlock[]
  generalRules?: Array<{ rule: string; explanation?: string }>
  exemptions?: Array<{ situation: string; conditions?: string }>
  requirements?: Array<{ situation: string; explanation?: string }>
  dimensions?: {
    maxHeight?: string
    maxWidth?: string
    maxDepth?: string
    maxArea?: string
    notes?: string
  }
  processSteps?: Array<{ step: number; title: string; description?: string }>
  estimatedDuration?: string
  estimatedCost?: string
  category?: { title: string; slug: string }
  relatedPermitTypes?: Array<{
    title: string
    slug: string
    shortDescription: string
    icon?: string
  }>
  faqs?: Array<{ question: string; answer: PortableTextBlock[] }>
  seoTitle?: string
  seoDescription?: string
}

const permitTypesQuery = `*[_type == "permitType"] | order(title asc) {
  _id,
  title,
  "slug": slug.current,
  shortDescription,
  icon,
  "heroImage": heroImage{ "url": asset->url, alt },
  "category": category->{ title, "slug": slug.current }
}`

const permitTypeBySlugQuery = `*[_type == "permitType" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  shortDescription,
  icon,
  "heroImage": heroImage{ "url": asset->url, alt },
  introduction,
  content,
  generalRules,
  exemptions,
  requirements,
  dimensions,
  processSteps,
  estimatedDuration,
  estimatedCost,
  "category": category->{ title, "slug": slug.current },
  "relatedPermitTypes": relatedPermitTypes[]->{
    title,
    "slug": slug.current,
    shortDescription,
    icon
  },
  "faqs": faqs[]->{ question, answer },
  seoTitle,
  seoDescription
}`

const permitTypeSlugsQuery = `*[_type == "permitType"]{ "slug": slug.current }`

export async function fetchPermitTypes(): Promise<PermitType[]> {
  if (!isSanityConfigured || !sanityClient) return []
  return sanityClient.fetch(permitTypesQuery)
}

export async function fetchPermitTypeBySlug(slug: string): Promise<PermitType | null> {
  if (!isSanityConfigured || !sanityClient) return null
  return sanityClient.fetch(permitTypeBySlugQuery, { slug })
}

export async function fetchPermitTypeSlugs(): Promise<{ slug: string }[]> {
  if (!isSanityConfigured || !sanityClient) return []
  return sanityClient.fetch(permitTypeSlugsQuery)
}

// ============ KNOWLEDGE ARTICLES ============

export interface KnowledgeArticle {
  _id: string
  title: string
  slug: string
  excerpt: string
  heroImage?: { url: string }
  content?: PortableTextBlock[]
  tableOfContents?: boolean
  publishedAt?: string
  updatedAt?: string
  category?: { title: string; slug: string }
  author?: { name: string; image?: { url: string } }
  relatedMunicipalities?: Array<{ name: string; slug: string }>
  relatedPermitTypes?: Array<{ title: string; slug: string }>
  relatedArticles?: Array<{ title: string; slug: string; excerpt: string; heroImage?: { url: string } }>
  seoTitle?: string
  seoDescription?: string
}

const knowledgeArticlesQuery = `*[_type == "knowledgeArticle"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  "heroImage": heroImage{ "url": asset->url },
  publishedAt,
  "category": category->{ title, "slug": slug.current },
  "author": author->{ name, "image": image{ "url": asset->url } }
}`

const knowledgeArticleBySlugQuery = `*[_type == "knowledgeArticle" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  "heroImage": heroImage{ "url": asset->url },
  content,
  tableOfContents,
  publishedAt,
  updatedAt,
  "category": category->{ title, "slug": slug.current },
  "author": author->{ name, "image": image{ "url": asset->url } },
  "relatedMunicipalities": relatedMunicipalities[]->{ name, "slug": slug.current },
  "relatedPermitTypes": relatedPermitTypes[]->{ title, "slug": slug.current },
  "relatedArticles": relatedArticles[]->{
    title,
    "slug": slug.current,
    excerpt,
    "heroImage": heroImage{ "url": asset->url }
  },
  seoTitle,
  seoDescription
}`

const knowledgeArticleSlugsQuery = `*[_type == "knowledgeArticle"]{ "slug": slug.current }`

export async function fetchKnowledgeArticles(): Promise<KnowledgeArticle[]> {
  if (!isSanityConfigured || !sanityClient) return []
  return sanityClient.fetch(knowledgeArticlesQuery)
}

export async function fetchKnowledgeArticleBySlug(slug: string): Promise<KnowledgeArticle | null> {
  if (!isSanityConfigured || !sanityClient) return null
  return sanityClient.fetch(knowledgeArticleBySlugQuery, { slug })
}

export async function fetchKnowledgeArticleSlugs(): Promise<{ slug: string }[]> {
  if (!isSanityConfigured || !sanityClient) return []
  return sanityClient.fetch(knowledgeArticleSlugsQuery)
}

// ============ TESTIMONIALS ============

export interface Testimonial {
  _id: string
  quote: string
  author: string
  role?: string
  company?: string
  image?: { url: string }
  rating?: number
  userType?: string
}

const featuredTestimonialsQuery = `*[_type == "testimonial" && featured == true] {
  _id,
  quote,
  author,
  role,
  company,
  "image": image{ "url": asset->url },
  rating,
  userType
}`

export async function fetchFeaturedTestimonials(): Promise<Testimonial[]> {
  if (!isSanityConfigured || !sanityClient) return []
  return sanityClient.fetch(featuredTestimonialsQuery)
}

// ============ LANDING PAGES ============

export interface LandingPage {
  _id: string
  title: string
  slug: string
  sections: PortableTextBlock[]
  seoTitle?: string
  seoDescription?: string
}

const landingPageBySlugQuery = `*[_type == "landingPage" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  sections[]{
    _type,
    _type == "heroSection" => {
      title,
      subtitle,
      "backgroundImage": backgroundImage{ "url": asset->url },
      ctaText,
      ctaLink
    },
    _type == "featuresSection" => {
      title,
      subtitle,
      features
    },
    _type == "testimonialsSection" => {
      title,
      "testimonials": testimonials[]->{
        quote,
        author,
        role,
        company,
        "image": image{ "url": asset->url },
        rating
      }
    },
    _type == "faqSection" => {
      title,
      "faqs": faqs[]->{ question, answer }
    },
    _type == "ctaSection" => {
      title,
      description,
      ctaText,
      ctaLink,
      variant
    },
    _type == "richTextSection" => {
      title,
      content
    }
  },
  seoTitle,
  seoDescription
}`

export async function fetchLandingPageBySlug(slug: string): Promise<LandingPage | null> {
  if (!isSanityConfigured || !sanityClient) return null
  return sanityClient.fetch(landingPageBySlugQuery, { slug })
}
