import type { Metadata } from 'next'
import { Header, Footer } from '@/components/layout'
import { Container, Section } from '@repo/ui'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t, interpolate } from '@/lib/i18n'

const LAST_UPDATED = '2026-04-01'

export const metadata: Metadata = {
  title: t.legal.cookies.title,
  description: t.legal.cookies.description,
  alternates: {
    canonical: urls.cookies(),
  },
  openGraph: {
    title: `${t.legal.cookies.title} | ${site.name}`,
    description: t.legal.cookies.description,
    url: urls.cookies(),
    siteName: site.name,
    locale: 'nl_NL',
    type: 'website',
    images: defaultOgImage,
  },
}

export default function CookiePolicyPage() {
  const s = t.legal.cookies.sections

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: t.legal.cookies.title, url: urls.cookies() }]} />
      <Header />
      <main className="pt-[72px]">
        <Section>
          <Container size="small">
            <h1 className="font-heading text-3xl font-bold text-foreground mb-2">
              {t.legal.cookies.title}
            </h1>
            <p className="text-sm text-foreground-muted mb-8">
              {interpolate(t.legal.cookies.lastUpdated, { date: LAST_UPDATED })}
            </p>

            <div className="prose prose-lg max-w-none space-y-8">
              <LegalSection title={s.intro.title}>
                <p>{s.intro.content}</p>
              </LegalSection>

              <LegalSection title={s.functional.title}>
                <p>{s.functional.content}</p>
                <ul>
                  <li>{s.functional.auth}</li>
                  <li>{s.functional.preferences}</li>
                  <li>{s.functional.session}</li>
                </ul>
              </LegalSection>

              <LegalSection title={s.analytical.title}>
                <p>{s.analytical.content}</p>
              </LegalSection>

              <LegalSection title={s.thirdParty.title}>
                <p>{s.thirdParty.content}</p>
              </LegalSection>

              <LegalSection title={s.manage.title}>
                <p>{s.manage.content}</p>
              </LegalSection>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}

function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-heading text-xl font-semibold text-foreground mb-3">{title}</h2>
      <div className="text-foreground-secondary leading-relaxed space-y-3">{children}</div>
    </section>
  )
}
