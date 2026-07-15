// apps/marketing/src/lib/i18n.ts
// i18n configuration for the marketing site

import { getTranslations, interpolate, type Locale } from '@repo/config'

// For now, hardcode Dutch. Later, get from URL segment or user preference
const currentLocale: Locale = 'nl'

// Get translations for current locale
export const t = getTranslations(currentLocale)

// Re-export interpolate for dynamic text
export { interpolate }

// Export current locale for reference
export const locale = currentLocale
