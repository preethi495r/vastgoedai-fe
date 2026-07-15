import { Metadata } from 'next'
import Image from 'next/image'
import { HiOutlinePencilAlt, HiCheck, HiCollection, HiShieldCheck, HiClipboardCheck } from 'react-icons/hi'
import { Container, Section, Button } from '@repo/ui'
import { Header, Footer } from '@/components/layout'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t } from '@/lib/i18n'

export const metadata: Metadata = {
  title: t.audiences.architects.title,
  description: t.audiences.architects.subtitle,
  alternates: {
    canonical: urls.voorArchitecten(),
  },
  openGraph: {
    title: `${t.audiences.architects.title} | ${site.name}`,
    description: t.audiences.architects.subtitle,
    url: urls.voorArchitecten(),
    siteName: site.name,
    locale: 'nl_NL',
    type: 'website',
    images: defaultOgImage,
  },
}

const ruimtelijkeKaders = [
  'Bouwvlak en bebouwingspercentage',
  'Maximale nok- en goothoogtes',
  'Afstanden tot erfgrenzen',
  'Gebruiksfuncties en bestemmingen',
]

const bouwtechnischeEisen = [
  'Daglicht- en ventilatie-eisen',
  'Minimale plafondhoogtes',
  'Brandveiligheidseisen',
  'Toegankelijkheidsnormen',
  'Constructieve randvoorwaarden',
]

const solutions = [
  {
    icon: HiCollection,
    title: 'Bestemmingsplan + Bouwbesluit gecombineerd',
    description: 'Geen twee aparte zoektochten meer. Je krijgt één rapport met zowel de ruimtelijke kaders als de bouwtechnische eisen.',
  },
  {
    icon: HiShieldCheck,
    title: 'Ontwerp met zekerheid',
    description: 'Je weet vooraf wat het bestemmingsplan toestaat én waar het Bouwbesluit grenzen stelt. Je eerste schets is direct toetsbaar.',
  },
  {
    icon: HiClipboardCheck,
    title: 'Onderbouwing voor je klant en de gemeente',
    description: 'Laat in één oogopslag zien waarom je ontwerpkeuzes maakt. Helder onderbouwd met de exacte regelgeving.',
  },
]

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: `${site.name} voor Architecten`,
  description: t.audiences.architects.subtitle,
  url: urls.voorArchitecten(),
  provider: {
    '@type': 'Organization',
    name: site.name,
    url: site.url,
  },
  areaServed: {
    '@type': 'Country',
    name: 'Netherlands',
  },
  audience: {
    '@type': 'Audience',
    audienceType: 'Architecten',
  },
}

export default function VoorArchitectenPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: t.audiences.architects.title, url: urls.voorArchitecten() }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <Header />
      <main className="pt-[72px]">
        {/* Hero Section */}
        <Section className="bg-gradient-to-b from-accent-light-gray to-background !pt-12 md:!pt-20">
          <Container size="medium">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent-orange/10 px-4 py-2 text-accent-orange">
                  <HiOutlinePencilAlt className="h-5 w-5" />
                  <span className="text-sm font-medium">{t.audiences.architects.title}</span>
                </div>
                <h1 className="mb-4 font-heading text-h1 font-bold text-foreground">
                  Bestemmingsplan én Bouwbesluit in één overzicht
                </h1>
                <p className="text-lg text-foreground-secondary">
                  {t.audiences.architects.subtitle}
                </p>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-full max-w-sm overflow-hidden rounded-2xl relative aspect-[3/2]">
                  <Image
                    src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&h=400&fit=crop"
                    alt="Architect"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* Problem Section */}
        <Section className="!py-4 md:!py-6">
          <Container size="medium">
            <div className="mx-auto max-w-3xl rounded-2xl border border-red-200 bg-red-50 p-6 md:p-8">
              <h2 className="mb-4 font-heading text-xl font-semibold text-foreground">
                Het probleem dat je herkent als architect
              </h2>
              <p className="mb-3 text-foreground-secondary leading-relaxed">
                Elk project begint met dezelfde zoektocht: wat zegt het bestemmingsplan? En wat eist het Bouwbesluit? <span className="font-medium text-foreground">Twee verschillende bronnen, verspreid over meerdere documenten.</span> Tegen de tijd dat je alles hebt uitgezocht, ben je uren verder.
              </p>
              <p className="text-foreground-secondary leading-relaxed">
                En dan nog het risico dat je iets over het hoofd ziet.
              </p>
            </div>
          </Container>
        </Section>

        {/* Solution Section */}
        <Section className="!py-4 md:!py-6">
          <Container size="medium">
            <h2 className="mb-8 text-center font-heading text-h2 font-semibold text-foreground">
              Wat {site.name} voor jou doet
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {solutions.map((solution, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-border bg-background-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent-orange/10">
                    <solution.icon className="h-6 w-6 text-accent-orange" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {solution.title}
                  </h3>
                  <p className="text-sm text-foreground-secondary">
                    {solution.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Benefits Section */}
        <Section className="bg-accent-light-gray !py-4 md:!py-6">
          <Container size="medium">
            <h2 className="mb-8 text-center font-heading text-h2 font-semibold text-foreground">
              Wat je krijgt
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {/* Ruimtelijke Kaders */}
              <div className="rounded-xl border border-border bg-background-white p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                    <HiCollection className="h-5 w-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-foreground">
                    Ruimtelijke kaders
                  </h3>
                </div>
                <p className="mb-4 text-sm text-foreground-secondary">Bestemmingsplan/Omgevingsplan</p>
                <ul className="space-y-2">
                  {ruimtelijkeKaders.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-accent-orange">
                        <HiCheck className="h-2.5 w-2.5 text-white" />
                      </div>
                      <span className="text-sm text-foreground-secondary">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bouwtechnische Eisen */}
              <div className="rounded-xl border border-border bg-background-white p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                    <HiShieldCheck className="h-5 w-5 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-foreground">
                    Bouwtechnische eisen
                  </h3>
                </div>
                <p className="mb-4 text-sm text-foreground-secondary">Bouwbesluit</p>
                <ul className="space-y-2">
                  {bouwtechnischeEisen.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-accent-orange">
                        <HiCheck className="h-2.5 w-2.5 text-white" />
                      </div>
                      <span className="text-sm text-foreground-secondary">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </Section>

        {/* CTA Section */}
        <Section className="bg-accent-orange !py-8 md:!py-12">
          <Container size="medium">
            <div className="text-center">
              <Button
                variant="secondary"
                size="large"
                href={urls.signup()}
                className="!bg-white !text-accent-orange !border-white"
              >
                Probeer het op je volgende project →
              </Button>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
