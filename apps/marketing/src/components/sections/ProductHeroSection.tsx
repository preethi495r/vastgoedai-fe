import Link from 'next/link'
import { Container, Section, Button } from '@repo/ui'
import { t } from '@/lib/i18n'

export function ProductHeroSection() {
  const { heading, headingEmphasis, subtitle, videoCta, sampleCta } =
    t.products.hero
  const [before, after] = heading.split(headingEmphasis)

  return (
    <Section background="alt">
      <Container size="medium">
        <div className="text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[2.5px] text-foreground-muted">
            {t.products.hero.label}
          </p>
          <h1 className="mx-auto mb-6 max-w-3xl font-heading text-h1 font-semibold leading-tight text-foreground md:text-4xl">
            {before}
            <em className="italic text-accent-orange">{headingEmphasis}</em>
            {after}
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-foreground-secondary">
            {subtitle}
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button
              variant="primary"
              size="large"
              href="/contact"
              LinkComponent={Link}
            >
              {videoCta}
            </Button>
            <Button
              variant="outline"
              size="large"
              href="/contact"
              LinkComponent={Link}
            >
              {sampleCta}
            </Button>
          </div>

          {/* Video / screenshot placeholder */}
          <div className="mx-auto mt-12 flex aspect-video max-w-4xl items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-border bg-accent-light-gray">
            <span className="text-sm text-foreground-muted">
              Product video / screenshot placeholder
            </span>
          </div>
        </div>
      </Container>
    </Section>
  )
}
