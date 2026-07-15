import Link from 'next/link'
import { Container, Section, Button } from '@repo/ui'
import { ctaData } from '@/data/cta'
import { urls } from '@/lib/site'

export function CTASection() {
  return (
    <Section>
      <Container size="medium">
        <div className="text-center">
          <h2 className="mb-8 font-heading text-h2 font-normal italic text-foreground md:text-h1">
            {ctaData.headline}
          </h2>
          <Button
            variant="primary"
            size="large"
            href={urls.signup()}
            LinkComponent={Link}
          >
            {ctaData.ctaButton.label}
          </Button>
        </div>
      </Container>
    </Section>
  )
}
