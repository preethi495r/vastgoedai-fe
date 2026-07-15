import type { Metadata } from 'next'
import { Header, Footer } from '@/components/layout'
import { Container, Section } from '@repo/ui'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t, interpolate } from '@/lib/i18n'

const LAST_UPDATED = '2026-04-01'

export const metadata: Metadata = {
  title: t.legal.privacy.title,
  description: t.legal.privacy.description,
  alternates: {
    canonical: urls.privacy(),
  },
  openGraph: {
    title: `${t.legal.privacy.title} | ${site.name}`,
    description: t.legal.privacy.description,
    url: urls.privacy(),
    siteName: site.name,
    locale: 'nl_NL',
    type: 'website',
    images: defaultOgImage,
  },
}

export default function PrivacyPage() {
  const s = t.legal.privacy.sections

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: t.legal.privacy.title, url: urls.privacy() }]} />
      <Header />
      <main className="pt-[72px]">
        <Section>
          <Container size="small">
            <h1 className="font-heading text-3xl font-bold text-foreground mb-2">
              {t.legal.privacy.title}
            </h1>
            <p className="text-sm text-foreground-muted mb-8">
              {interpolate(t.legal.privacy.lastUpdated, { date: LAST_UPDATED })}
            </p>

            <div className="prose prose-lg max-w-none space-y-8">
              <LegalSection title={s.intro.title}>
                <p>{s.intro.content}</p>
              </LegalSection>

              <LegalSection title={s.dataCollected.title}>
                <ul>
                  <li>{s.dataCollected.account}</li>
                  <li>{s.dataCollected.usage}</li>
                  <li>{s.dataCollected.technical}</li>
                  <li>{s.dataCollected.payment}</li>
                </ul>
              </LegalSection>

              <LegalSection title={s.purpose.title}>
                <ul>
                  <li>{s.purpose.service}</li>
                  <li>{s.purpose.account}</li>
                  <li>{s.purpose.payment}</li>
                  <li>{s.purpose.improvement}</li>
                  <li>{s.purpose.communication}</li>
                </ul>
              </LegalSection>

              <LegalSection title={s.legalBasis.title}>
                <ul>
                  <li>{s.legalBasis.contract}</li>
                  <li>{s.legalBasis.consent}</li>
                  <li>{s.legalBasis.legitimate}</li>
                </ul>
              </LegalSection>

              <LegalSection title={s.ai.title}>
                <p>{s.ai.content}</p>
              </LegalSection>

              <LegalSection title={s.thirdParties.title}>
                <p>{s.thirdParties.content}</p>
                <ul>
                  <li>{s.thirdParties.hosting}</li>
                  <li>{s.thirdParties.payment}</li>
                  <li>{s.thirdParties.ai}</li>
                  <li>{s.thirdParties.email}</li>
                </ul>
              </LegalSection>

              <LegalSection title={s.retention.title}>
                <p>{s.retention.content}</p>
              </LegalSection>

              <LegalSection title={s.rights.title}>
                <p>{s.rights.content}</p>
                <ul>
                  <li>{s.rights.access}</li>
                  <li>{s.rights.rectification}</li>
                  <li>{s.rights.erasure}</li>
                  <li>{s.rights.portability}</li>
                  <li>{s.rights.objection}</li>
                </ul>
                <p>{s.rights.complaint}</p>
              </LegalSection>

              <LegalSection title={s.cookies.title}>
                <p>{s.cookies.content}</p>
              </LegalSection>

              <LegalSection title={s.contact.title}>
                <p>{s.contact.content}</p>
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
