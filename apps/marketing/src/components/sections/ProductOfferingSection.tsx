import Link from 'next/link'
import { Container, Section } from '@repo/ui'
import { HiDocumentText, HiChat, HiCheck } from 'react-icons/hi'
import { t } from '@/lib/i18n'
import { urls } from '@/lib/site'

export function ProductOfferingSection() {
  const { sectionTag, heading, headingEmphasis, rapport, chat } =
    t.products.offering
  const [before, after] = heading.split(headingEmphasis)

  const cards = [
    { icon: HiDocumentText, ...rapport },
    { icon: HiChat, ...chat },
  ]

  return (
    <Section background="light-gray">
      <Container size="large">
        <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[2.5px] text-foreground-muted">
          {sectionTag}
          <span className="block h-px w-10 bg-border" />
        </p>
        <h2 className="mb-12 font-heading text-h2 font-semibold leading-tight text-foreground">
          {before}
          <em className="italic text-accent-orange">{headingEmphasis}</em>
          {after}
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.title}
                className="rounded-xl border bg-background-white p-8"
              >
                <Icon className="mb-4 h-8 w-8 text-accent-orange" />
                <h3 className="mb-3 font-heading text-xl font-semibold text-foreground">
                  {card.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-foreground-secondary">
                  {card.description}
                </p>

                <div className="my-6 h-px bg-border" />

                <div className="space-y-3">
                  {card.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <HiCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-orange" />
                      <span className="text-sm font-medium text-foreground">
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-sm italic text-foreground-muted">
                  {card.idealFor}
                </p>

                <Link
                  href={urls.pricing()}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent-orange"
                >
                  {card.pricingHint} →
                </Link>
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
