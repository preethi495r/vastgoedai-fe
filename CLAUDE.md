# CLAUDE.md — Project Rules & Standards

## Project Overview

**Bestemmingsplan** — AI-powered zoning plan / permit check for the Dutch real estate market.
This is a **pnpm monorepo** orchestrated by **Turborepo**.

## Monorepo Structure

```
apps/
  marketing/   → Next.js 16 (App Router, Turbopack) — public marketing site
  chat/        → Vite 7 + React 19 + React Router DOM 7 — chat/app SPA
studio/        → Sanity Studio — CMS admin (has its own node_modules)
packages/
  config/      → Shared site config, i18n, Tailwind theme (@repo/config)
  types/       → Shared TypeScript types (@repo/types)
  ui/          → Shared UI components (@repo/ui)
```

Workspace packages are referenced as `@repo/config`, `@repo/types`, `@repo/ui` using `workspace:*`.

## TypeScript

- **Strict mode is on everywhere.** Never disable it.
- Chat app has additional strictness: `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, `noUncheckedSideEffectImports`, `verbatimModuleSyntax`, `erasableSyntaxOnly`.
- All packages use `"type": "module"` (ESM).
- Path alias: `@/*` maps to `./src/*` in both apps.

## Component Conventions

- **Functional components only.** No class components.
- **Named exports** for all components (`export function MyComponent()`).
- **Default exports only** for Next.js page/layout files (`export default function Page()`).
- Props are typed with TypeScript interfaces. For shared components, types live in a separate `types.ts` file. For app-local components, interfaces can be defined in the same file.
- Components use **string concatenation** for combining Tailwind classes (`${baseStyles} ${variantStyles}`), not `clsx`/`cn` utilities.

## Translations / i18n

**Critical: All user-facing text must come from the translation system.** Never hardcode UI strings directly in components.

- **This includes:** button labels, headings, placeholders, `aria-label`, `title` attributes, error messages, loading states, helper text, validation messages, and any text visible or read by screen readers.
- **Common violations to watch for:** `aria-label="Dutch text"`, `placeholder="Dutch text"`, `title="Dutch text"`, inline ternaries like `isLoading ? 'Bezig...' : 'Submit'`. All of these must use `t.*` keys.
- Translations live in `packages/config/src/i18n/` with two files: `nl.ts` (Dutch, primary) and `en.ts` (English).
- The `Translations` type is derived from `nl.ts` (`typeof nl`). Both files must have the exact same structure.
- **When adding or changing any text, update both `nl.ts` and `en.ts`.**
- In components, import translations via: `import { t } from '@/lib/i18n'` then use `t.section.key`.
- For dynamic values, use `interpolate()` with `{placeholder}` syntax:
  ```ts
  import { t, interpolate } from '@/lib/i18n'
  interpolate(t.municipality.title, { name: 'Amsterdam' })
  ```
- Translation keys are organized by domain: `common`, `nav`, `home`, `pricing`, `audiences`, `about`, `contact`, `errors`, `footer`, `municipality`, `permit`, `province`, `provincesListing`, `knowledge`, `chat`, `dashboard`, `auth`, `blog`.
- Default locale is `nl`. Fallback is always Dutch.

## Styling (Tailwind CSS v4)

- This project uses **Tailwind v4** with the `@theme` directive in CSS — **there is no `tailwind.config.js`**.
- Design tokens (colors, fonts, font sizes) are defined in `@theme {}` blocks inside:
  - `packages/config/src/tailwind/theme.css` (shared base)
  - `apps/marketing/src/app/globals.css`
  - `apps/chat/src/index.css`
- The `@source` directive in CSS tells Tailwind which files to scan for classes.
- **Semantic color names**: use `background`, `foreground`, `background-dark`, `accent-blue`, `border`, etc. instead of raw hex values.
- **Fonts**: Playfair Display (headings, `font-heading`) and Inter (body, `font-body`).
  - Marketing app loads fonts via `next/font/google`.
  - Chat app loads fonts via `@fontsource` imports.
- Use the shared `<Section>` and `<Container>` components from `@repo/ui` for page layout.
  - `<Section background="light-gray">` — wraps page sections with padding and background.
  - `<Container size="large">` — constrains content width with responsive horizontal padding.

## Shared UI Package (@repo/ui)

Components are **framework-agnostic**. The `Button` component accepts an optional `LinkComponent` prop:
- In Next.js: pass `Link` from `next/link`.
- In React Router: pass `Link` from `react-router-dom`.
- If not provided, falls back to `<a>` tag.

Exported components: `Button`, `Container`, `Section`, `Loading`, `PageLoading`.

## Site Configuration

- Shared site config is created via `createSiteConfig()` and `createUrlHelpers()` from `@repo/config`.
- Each app has a local `src/lib/site.ts` (or `src/config/site.ts`) that initializes these with its own env vars.
- Use `urls.pricing()`, `urls.blog(slug)`, `urls.gemeente(slug)`, etc. for generating internal URLs — do not hardcode URL paths.
- Marketing routes use Dutch slugs: `/prijzen`, `/gemeente/[slug]`, `/provincie/[slug]`, `/vergunning/[type]`, `/voor-makelaars`, `/kennis/[slug]`.

## CMS (Sanity)

- **Sanity** is used as the headless CMS, queried with **GROQ**.
- Client setup:
  - Marketing: `apps/marketing/src/lib/sanity.ts` — conditionally created (checks if `NEXT_PUBLIC_SANITY_PROJECT_ID` is set).
  - Chat: `apps/chat/src/services/sanityClient.ts` — uses `import.meta.env.VITE_SANITY_PROJECT_ID`.
- GROQ queries are defined in `apps/marketing/src/lib/queries.ts` and `apps/marketing/src/lib/blog.ts`.
- Always guard Sanity calls with `if (!isSanityConfigured || !sanityClient)` and return fallback data (empty arrays, `null`) when Sanity is not configured.
- Images: use `urlFor(source)` helper from the Sanity setup files. Allowed image domains: `cdn.sanity.io`, `images.unsplash.com`.
- Rich text: render with `<PortableText>` from `@portabletext/react`.

## Next.js (Marketing App) Patterns

- **App Router** with file-based routing.
- Pages are **async Server Components** — data is fetched with `await` directly in the component.
- Use `generateStaticParams()` for static generation of dynamic routes.
- Use `generateMetadata()` for per-page SEO metadata.
- Pages include `<Header />` and `<Footer />` from `@/components/layout`.
- Section components live in `@/components/sections/`.
- Static data files live in `@/data/`.
- SEO: always provide `metadata` export with `title`, `description`, `alternates.canonical`, and `openGraph`.

## Vite / Chat App Patterns

- Uses React Router DOM v7 for routing.
- Pages live in `src/pages/`.
- Components organized by domain: `src/components/chat/`, `src/components/common/`, `src/components/layout/`.
- Auth via `src/contexts/AuthContext`.
- Services in `src/services/`.

## Environment Variables

- Marketing (Next.js): prefix with `NEXT_PUBLIC_` for client-side access.
- Chat (Vite): prefix with `VITE_` for client-side access.
- Key variables: `*_SANITY_PROJECT_ID`, `*_SANITY_DATASET`, `*_SITE_NAME`, `*_SITE_URL`, `*_APP_URL`.
- Never commit `.env.local` or `.env` files. Use `.env.example` as reference.

## Testing

- Chat app uses **Vitest** + **@testing-library/react** + **jsdom**.
- Custom render wrapper in `src/test/test-utils.tsx` provides `BrowserRouter` context.
- Import test utilities from `@/test/test-utils` instead of directly from `@testing-library/react`.
- Vitest globals are enabled — no need to import `describe`, `it`, `expect`.

## Linting

- ESLint 9 flat config in each app.
- Marketing: `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`.
- Chat: `@eslint/js` recommended + `typescript-eslint` recommended + `react-hooks` + `react-refresh`.
- Studio: `@sanity/eslint-config-studio`.

## Icons

- Use `react-icons` (specifically `react-icons/hi` — Heroicons).

## Git

- Do not add `Co-Authored-By` lines to commit messages.

## Commands

```bash
pnpm dev              # Run all apps in dev mode
pnpm dev:marketing    # Run only marketing site
pnpm dev:chat         # Run only chat app
pnpm build            # Build all
pnpm lint             # Lint all
pnpm test             # Test all
```
