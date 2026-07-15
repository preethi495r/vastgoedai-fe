// packages/config/src/i18n/index.ts

import { nl, type Translations } from './nl'
import { en } from './en'

export type { Translations }
export type Locale = 'nl' | 'en'

const translations: Record<Locale, Translations> = {
  nl,
  en,
}

// Default locale
export const DEFAULT_LOCALE: Locale = 'nl'
export const SUPPORTED_LOCALES: Locale[] = ['nl', 'en']

/**
 * Get translations for a specific locale.
 * Falls back to Dutch if locale not found.
 */
export function getTranslations(locale: Locale = DEFAULT_LOCALE): Translations {
  return translations[locale] || translations[DEFAULT_LOCALE]
}

/**
 * Simple text interpolation for dynamic values.
 * Usage: interpolate('Hello {name}', { name: 'World' }) => 'Hello World'
 */
export function interpolate(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? `{${key}}`))
}

/**
 * Check if a locale is supported
 */
export function isValidLocale(locale: string): locale is Locale {
  return SUPPORTED_LOCALES.includes(locale as Locale)
}

// Export default Dutch translations for simple usage
// Usage: import { t } from '@repo/config/i18n'
export const t = nl

// Re-export individual translations for direct access if needed
export { nl, en }
