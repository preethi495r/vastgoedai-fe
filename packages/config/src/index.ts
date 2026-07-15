// packages/config/src/index.ts
// Main entry point for @repo/config package

// Site configuration
export {
  createSiteConfig,
  createUrlHelpers,
  type SiteConfig,
} from './site'

// i18n
export {
  getTranslations,
  interpolate,
  isValidLocale,
  t,
  nl,
  en,
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  type Translations,
  type Locale,
} from './i18n'
