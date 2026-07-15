import type { Metadata } from 'next'
import { Header, Footer } from '@/components/layout'
import { Container, Section } from '@repo/ui'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t, interpolate } from '@/lib/i18n'

const LAST_UPDATED = '2026-04-01'

export const metadata: Metadata = {
  title: t.legal.terms.title,
  description: t.legal.terms.description,
  alternates: {
    canonical: urls.terms(),
  },
  openGraph: {
    title: `${t.legal.terms.title} | ${site.name}`,
    description: t.legal.terms.description,
    url: urls.terms(),
    siteName: site.name,
    locale: 'nl_NL',
    type: 'website',
    images: defaultOgImage,
  },
}

export default function TermsPage() {
  const s = t.legal.terms.sections

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: t.legal.terms.title, url: urls.terms() }]} />
      <Header />
      <main className="pt-[72px]">
        <Section>
          <Container size="small">
            <h1 className="font-heading text-3xl font-bold text-foreground mb-2">
              {t.legal.terms.title}
            </h1>
            <p className="text-sm text-foreground-muted mb-8">
              {interpolate(t.legal.terms.lastUpdated, { date: LAST_UPDATED })}
            </p>

            <div className="prose prose-lg max-w-none space-y-8">
              <LegalSection title={s.intro.title}>
                <p>{s.intro.content}</p>
              </LegalSection>

              <LegalSection title={s.services.title}>
                <p>{s.services.content}</p>
              </LegalSection>

              <LegalSection title={s.accounts.title}>
                <p>{s.accounts.content}</p>
              </LegalSection>

              <LegalSection title={s.credits.title}>
                <p>{s.credits.content}</p>
              </LegalSection>

              <LegalSection title={s.intellectualProperty.title}>
                <p>{s.intellectualProperty.content}</p>
              </LegalSection>

              <LegalSection title={s.liability.title}>
                <p>{s.liability.content}</p>
              </LegalSection>

              <LegalSection title={s.termination.title}>
                <p>{s.termination.content}</p>
              </LegalSection>

              <LegalSection title={s.changes.title}>
                <p>{s.changes.content}</p>
              </LegalSection>

              <LegalSection title={s.law.title}>
                <p>{s.law.content}</p>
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
