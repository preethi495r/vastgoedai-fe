import { Metadata } from 'next'
import Image from 'next/image'
import { HiOutlineHome, HiCheck, HiClock, HiShieldCheck, HiDocumentText } from 'react-icons/hi'
import { Container, Section, Button } from '@repo/ui'
import { Header, Footer } from '@/components/layout'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { site, urls } from '@/lib/site'
import { defaultOgImage } from '@/lib/seo'
import { t } from '@/lib/i18n'

export const metadata: Metadata = {
  title: t.audiences.homeowners.title,
  description: t.audiences.homeowners.subtitle,
  alternates: {
    canonical: urls.voorHuiseigenaren(),
  },
  openGraph: {
    title: `${t.audiences.homeowners.title} | ${site.name}`,
    description: t.audiences.homeowners.subtitle,
    url: urls.voorHuiseigenaren(),
    siteName: site.name,
    locale: 'nl_NL',
    type: 'website',
    images: defaultOgImage,
  },
}

const benefits = [
  'Hoeveel je mag uitbouwen (en hoeveel niet)',
  'Maximale hoogtes voor aanbouw, dakkapel of extra verdieping',
  'Wat vergunningsvrij mag en waarvoor je moet aanvragen',
  'Of splitsen of verkameren een optie is',
  'Eisen voor daglicht, ventilatie en plafondhoogte',
  'Afstand tot de erfgrens en je buren',
]

const solutions = [
  {
    icon: HiClock,
    title: 'Duidelijkheid in minuten',
    description: 'Vul je adres in en je krijgt direct een helder overzicht van wat er mag en niet mag op jouw perceel. Geen juridisch jargon – gewoon begrijpelijke taal.',
  },
  {
    icon: HiShieldCheck,
    title: 'Voorkom dure fouten',
    description: 'Niets zo zuur als een aannemer die al begonnen is, en dan een handhavingsbrief op de mat. Met vastgoedai weet je vooraf waar je aan toe bent.',
  },
  {
    icon: HiDocumentText,
    title: 'Alles op één plek',
    description: 'Bestemmingsplan, Bouwbesluit, vergunningsvrije opties – wij zoeken het uit en vatten het samen in één overzichtelijk rapport.',
  },
]

const steps = [
  {
    number: '1',
    title: 'Vul je adres in',
    description: 'meer hebben we niet nodig',
  },
  {
    number: '2',
    title: 'Onze AI analyseert',
    description: 'bestemmingsplan, omgevingsplan én Bouwbesluit',
  },
  {
    number: '3',
    title: 'Ontvang je rapport',
    description: 'helder, compleet, en in gewone mensentaal',
  },
]

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: `${site.name} voor Huiseigenaren`,
  description: t.audiences.homeowners.subtitle,
  url: urls.voorHuiseigenaren(),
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
    audienceType: 'Huiseigenaren',
  },
}

export default function VoorHuiseigenarenPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: t.audiences.homeowners.title, url: urls.voorHuiseigenaren() }]} />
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
                  <HiOutlineHome className="h-5 w-5" />
                  <span className="text-sm font-medium">{t.audiences.homeowners.title}</span>
                </div>
                <h1 className="mb-4 font-heading text-h1 font-bold text-foreground">
                  Weet wat je mag verbouwen aan je huis
                </h1>
                <p className="text-lg text-foreground-secondary">
                  {t.audiences.homeowners.subtitle}
                </p>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-full max-w-sm overflow-hidden rounded-2xl relative aspect-[3/2]">
                  <Image
                    src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600&h=400&fit=crop"
                    alt="Huiseigenaar"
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
                Je herkent dit vast
              </h2>
              <p className="mb-3 text-foreground-secondary leading-relaxed">
                Je hebt plannen met je huis. Misschien een uitbouw, een extra verdieping, of je wilt de zolder verbouwen tot slaapkamer. Maar dan begint het puzzelen:
              </p>
              <p className="mb-3 rounded-lg bg-white/60 p-3 text-foreground italic">
                &quot;Mag dit eigenlijk wel? Heb ik een vergunning nodig? Wat staat er in het bestemmingsplan?&quot;
              </p>
              <p className="text-foreground-secondary leading-relaxed">
                Je googelt, belandt op ruimtelijkeplannen.nl, en staart naar kaarten en juridische teksten die nergens op slaan. Je belt de gemeente, maar krijgt geen duidelijk antwoord.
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
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <h2 className="mb-6 font-heading text-h2 font-semibold text-foreground">
                  Wat je krijgt
                </h2>
                <ul className="space-y-3">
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
              {/* How it Works */}
              <div className="rounded-xl border border-border bg-background-white p-6 shadow-sm">
                <h3 className="mb-6 text-lg font-semibold text-foreground">Zo werkt het</h3>
                <div className="space-y-4">
                  {steps.map((step) => (
                    <div key={step.number} className="flex items-start gap-4">
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent-orange text-sm font-bold text-white">
                        {step.number}
                      </div>
                      <div className="pt-1">
                        <h4 className="font-semibold text-foreground">
                          {step.title}
                        </h4>
                        <p className="text-sm text-foreground-secondary">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* CTA Section */}
        <Section className="bg-accent-orange !py-8 md:!py-12">
          <Container size="medium">
            <div className="text-center">
              <h2 className="mb-4 font-heading text-h2 font-semibold text-white">
                Ontdek wat jij mag bouwen
              </h2>
              <Button
                variant="secondary"
                size="large"
                href={urls.signup()}
                className="!bg-white !text-accent-orange !border-white"
              >
                Bekijk de mogelijkheden voor mijn adres →
              </Button>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
