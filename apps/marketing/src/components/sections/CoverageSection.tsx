import { Container, Section } from '@repo/ui'
import { t } from '@/lib/i18n'

export function CoverageSection() {
  return (
    <Section background="alt">
      <Container size="small">
        <div className="text-center">
          <p className="font-heading text-7xl font-bold text-accent-orange md:text-8xl">
            {t.products.coverage.number}
          </p>
          <h2 className="mt-2 font-heading text-h2 font-semibold text-foreground">
            {t.products.coverage.label}
          </h2>
          <p className="mt-4 text-foreground-secondary">
            {t.products.coverage.subtitle}
          </p>
        </div>
      </Container>
    </Section>
  )
}
