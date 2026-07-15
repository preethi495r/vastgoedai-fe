import { Container, Section } from '@repo/ui'
import { t } from '@/lib/i18n'

export function AboutHeroSection() {
  const { heading, headingEmphasis, body } = t.about.hero
  const [before, after] = heading.split(headingEmphasis)

  return (
    <Section background="alt">
      <Container size="large">
        <h1 className="mb-7 max-w-2xl font-heading text-h1 font-semibold leading-tight text-foreground">
          {before}
          <em className="italic text-accent-orange">{headingEmphasis}</em>
          {after}
        </h1>
        <p className="max-w-lg text-lg leading-relaxed text-foreground-secondary">
          {body}
        </p>
      </Container>
    </Section>
  )
}
