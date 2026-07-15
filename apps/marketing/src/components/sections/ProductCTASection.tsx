import Link from 'next/link'
import { Container, Button } from '@repo/ui'
import { t } from '@/lib/i18n'

export function ProductCTASection() {
  const { heading, headingEmphasis, subtitle, button } = t.products.cta
  const [before, after] = heading.split(headingEmphasis)

  return (
    <section className="bg-foreground py-12 md:py-16 lg:py-20">
      <Container size="small">
        <div className="text-center">
          <h2 className="mb-5 font-heading text-h2 font-semibold leading-snug text-foreground-light">
            {before}
            <em className="italic text-accent-orange">{headingEmphasis}</em>
            {after}
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-foreground-light/60">
            {subtitle}
          </p>
          <Button
            variant="primary"
            size="large"
            href="/contact"
            LinkComponent={Link}
          >
            {button}
          </Button>
        </div>
      </Container>
    </section>
  )
}
