import { Metadata } from 'next'
import { Container, Section } from '@repo/ui'
import { Header, Footer } from '@/components/layout'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t } from '@/lib/i18n'
import { HiMail, HiPhone, HiClock, HiChat } from 'react-icons/hi'

export const metadata: Metadata = {
  title: t.contact.title,
  description: t.contact.description,
  alternates: {
    canonical: urls.contact(),
  },
  openGraph: {
    title: `${t.contact.title} | ${site.name}`,
    description: t.contact.description,
    url: urls.contact(),
    siteName: site.name,
    locale: 'nl_NL',
    type: 'website',
    images: defaultOgImage,
  },
}

const contactJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: `${t.contact.title} | ${site.name}`,
  url: urls.contact(),
  mainEntity: {
    '@type': 'Organization',
    name: site.name,
    url: site.url,
    contactPoint: {
      '@type': 'ContactPoint',
      email: t.contact.email,
      telephone: t.contact.phone,
      contactType: 'customer service',
      availableLanguage: 'Dutch',
    },
  },
}

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: t.contact.title, url: urls.contact() }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <Header />
      <main className="pt-[72px]">
        {/* Hero */}
        <Section background="alt">
          <Container size="large">
            <h1 className="mx-auto max-w-2xl text-center font-heading text-h1 font-semibold leading-tight text-foreground">
              {t.contact.subtitle.split(t.contact.subtitleEmphasis)[0]}
              <em className="italic text-accent-orange">{t.contact.subtitleEmphasis}</em>
              {t.contact.subtitle.split(t.contact.subtitleEmphasis)[1]}
            </h1>
          </Container>
        </Section>

        {/* Contact Cards */}
        <Section background="alt" className="!pt-0">
          <Container size="medium">
            <div className="grid gap-8 md:grid-cols-2">
              {/* Email Card */}
              <a
                href={`mailto:${t.contact.email}`}
                className="flex flex-col items-center rounded-xl border border-border bg-background-dark p-8 text-center transition-shadow hover:shadow-lg"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-foreground-light/10">
                  <HiMail className="h-7 w-7 text-foreground-light" />
                </div>
                <h2 className="mb-2 text-xl font-semibold text-foreground-light">
                  {t.contact.emailLabel}
                </h2>
                <p className="text-lg text-foreground-light/70">
                  {t.contact.email}
                </p>
              </a>

              {/* Phone Card */}
              <a
                href={`tel:${t.contact.phone.replace(/\s/g, '')}`}
                className="flex flex-col items-center rounded-xl border border-border bg-background-dark p-8 text-center transition-shadow hover:shadow-lg"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-foreground-light/10">
                  <HiPhone className="h-7 w-7 text-foreground-light" />
                </div>
                <h2 className="mb-2 text-xl font-semibold text-foreground-light">
                  {t.contact.phoneLabel}
                </h2>
                <p className="text-lg text-foreground-light/70">
                  {t.contact.phone}
                </p>
              </a>
            </div>
          </Container>
        </Section>

        {/* Additional Info */}
        <Section background="default" className="!pt-12">
          <Container size="medium">
            <div className="mb-10 text-center">
              <p className="mx-auto max-w-2xl text-foreground-secondary">
                {t.contact.reachOutText}
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {/* Office Hours */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-foreground/5">
                  <HiClock className="h-5 w-5 text-foreground" />
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-foreground">
                    {t.contact.officeHours}
                  </h3>
                  <p className="text-sm text-foreground-secondary">
                    {t.contact.officeHoursText}
                  </p>
                </div>
              </div>

              {/* Response Time */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-foreground/5">
                  <HiChat className="h-5 w-5 text-foreground" />
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-foreground">
                    {t.contact.responseTime}
                  </h3>
                  <p className="text-sm text-foreground-secondary">
                    {t.contact.responseTimeText}
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
