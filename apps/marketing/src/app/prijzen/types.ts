export interface Feature {
  text: string
  included: boolean
}

export interface PricingPlan {
  name: string
  description: string
  price: string
  period: string
  highlight?: string
  credits?: string
  vatNote?: string
  features: readonly Feature[]
  popular?: boolean
  href: string
  ctaLabel: string
}
