import type { Metadata } from 'next'
import { Header, Footer } from '@/components/layout'
import { Container, Section } from '@repo/ui'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t, interpolate } from '@/lib/i18n'

const LAST_UPDATED = '2026-04-01'

export const metadata: Metadata = {
  title: t.legal.disclaimer.title,
  description: t.legal.disclaimer.description,
  alternates: {
    canonical: urls.disclaimer(),
  },
  openGraph: {
    title: `${t.legal.disclaimer.title} | ${site.name}`,
    description: t.legal.disclaimer.description,
    url: urls.disclaimer(),
    siteName: site.name,
    locale: 'nl_NL',
    type: 'website',
    images: defaultOgImage,
  },
}

export default function DisclaimerPage() {
  const s = t.legal.disclaimer.sections

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: t.legal.disclaimer.title, url: urls.disclaimer() }]} />
      <Header />
      <main className="pt-[72px]">
        <Section>
          <Container size="small">
            <h1 className="font-heading text-3xl font-bold text-foreground mb-2">
              {t.legal.disclaimer.title}
            </h1>
            <p className="text-sm text-foreground-muted mb-8">
              {interpolate(t.legal.disclaimer.lastUpdated, { date: LAST_UPDATED })}
            </p>

            <div className="prose prose-lg max-w-none space-y-8">
              <LegalSection title={s.intro.title}>
                <p>{s.intro.content}</p>
              </LegalSection>

              <LegalSection title={s.ai.title}>
                <p>{s.ai.content}</p>
              </LegalSection>

              <LegalSection title={s.noAdvice.title}>
                <p>{s.noAdvice.content}</p>
              </LegalSection>

              <LegalSection title={s.noGuarantee.title}>
                <p>{s.noGuarantee.content}</p>
              </LegalSection>

              <LegalSection title={s.liability.title}>
                <p>{s.liability.content}</p>
              </LegalSection>

              <LegalSection title={s.externalLinks.title}>
                <p>{s.externalLinks.content}</p>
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
