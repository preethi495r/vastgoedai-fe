import { Metadata } from 'next'
import Image from 'next/image'
import { HiOutlineOfficeBuilding, HiCheck, HiLightningBolt, HiDocumentText, HiTrendingUp } from 'react-icons/hi'
import { Container, Section, Button } from '@repo/ui'
import { Header, Footer } from '@/components/layout'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t } from '@/lib/i18n'

export const metadata: Metadata = {
  title: t.audiences.realtors.title,
  description: t.audiences.realtors.subtitle,
  alternates: {
    canonical: urls.voorMakelaars(),
  },
  openGraph: {
    title: `${t.audiences.realtors.title} | ${site.name}`,
    description: t.audiences.realtors.subtitle,
    url: urls.voorMakelaars(),
    siteName: site.name,
    locale: 'nl_NL',
    type: 'website',
    images: defaultOgImage,
  },
}

const benefits = [
  'Maximale bouw- en goothoogtes',
  'Uitbouwmogelijkheden en erfgrenzen',
  'Vergunningsvrije opties',
  'Splitsingsmogelijkheden',
  'Relevante bestemmingsplanregels in begrijpelijke taal',
]

const solutions = [
  {
    icon: HiLightningBolt,
    title: 'Instant analyse per adres',
    description: 'Voer een adres in en ontvang binnen minuten een compleet overzicht van alle bouwmogelijkheden en beperkingen.',
  },
  {
    icon: HiDocumentText,
    title: 'Professioneel rapport voor je klant',
    description: 'Deel een overzichtelijk PDF-rapport als extra service bij je bezichtigingen. Jouw klant weet precies waar hij aan toe is.',
  },
  {
    icon: HiTrendingUp,
    title: 'Onderscheid je van de concurrent',
    description: 'Terwijl anderen zeggen "dat moet u zelf uitzoeken", lever jij direct antwoorden. Dat onthoudt een koper.',
  },
]

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: `${site.name} voor Makelaars`,
  description: t.audiences.realtors.subtitle,
  url: urls.voorMakelaars(),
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
    audienceType: 'Makelaars',
  },
}

export default function VoorMakelaarsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: t.audiences.realtors.title, url: urls.voorMakelaars() }]} />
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
                  <HiOutlineOfficeBuilding className="h-5 w-5" />
                  <span className="text-sm font-medium">{t.audiences.realtors.title}</span>
                </div>
                <h1 className="mb-4 font-heading text-h1 font-bold text-foreground">
                  Weet binnen 10 minuten wat er mogelijk is met een pand
                </h1>
                <p className="text-lg text-foreground-secondary">
                  {t.audiences.realtors.subtitle}
                </p>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-full max-w-sm overflow-hidden rounded-2xl relative aspect-[3/2]">
                  <Image
                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop"
                    alt="Makelaar"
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
                Het probleem dat je herkent
              </h2>
              <p className="text-foreground-secondary leading-relaxed">
                Kopers vragen steeds vaker: <span className="font-medium text-foreground">&quot;Kan ik hier uitbouwen?&quot;</span>, <span className="font-medium text-foreground">&quot;Mag er een dakkapel op?&quot;</span>, <span className="font-medium text-foreground">&quot;Is splitsing mogelijk?&quot;</span> Je wilt ze helpen, maar bestemmingsplannen doorworstelen kost tijd die je niet hebt.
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
            <div className="text-center">
              <h2 className="mb-6 font-heading text-h2 font-semibold text-foreground">
                Wat je krijgt
              </h2>
              <ul className="inline-flex flex-col items-start space-y-3">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-accent-orange">
                      <HiCheck className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-foreground-secondary">{benefit}</span>
                  </li>
                ))}
              </ul>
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
                Probeer het met je volgende listing →
              </Button>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
