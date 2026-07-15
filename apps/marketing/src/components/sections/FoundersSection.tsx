import Image from 'next/image'
import { Container, Section } from '@repo/ui'
import { t } from '@/lib/i18n'

const founderImages: Record<string, string> = {
  'Michel Smits': '/founders/michel-smits.jpg',
  'Sreeram Ramesh': '/founders/sreeram-ramesh.jpg',
}

export function FoundersSection() {
  const { founders } = t.about
  const [before, after] = founders.heading.split(founders.headingEmphasis)
  const foundersList = [founders.michel, founders.sreeram]

  return (
    <Section>
      <Container size="large">
        <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[2.5px] text-foreground-muted">
          {founders.sectionTag}
          <span className="block h-px w-10 bg-border" />
        </p>
        <h2 className="mb-5 font-heading text-h2 font-semibold leading-tight text-foreground">
          {before}
          <em className="italic text-accent-orange">{founders.headingEmphasis}</em>
          {after}
        </h2>
        <p className="max-w-xl text-lg text-foreground-secondary">
          {founders.subtitle}
        </p>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          {foundersList.map((founder) => (
            <div key={founder.name} className="border-t-2 border-accent-orange pt-8">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-foreground">
                    {founder.name}
                  </h3>
                  <p className="text-sm font-medium uppercase tracking-wide text-accent-orange">
                    {founder.role}
                  </p>
                </div>
                {founderImages[founder.name] && (
                  <Image
                    src={founderImages[founder.name]}
                    alt={founder.name}
                    width={160}
                    height={160}
                    className="rounded-full object-cover object-top w-40 h-40 ring-2 ring-border shrink-0"
                  />
                )}
              </div>
              <blockquote className="mb-5 border-l-[3px] border-border pl-5 font-heading text-lg italic leading-relaxed text-foreground">
                &ldquo;{founder.quote}&rdquo;
              </blockquote>
              <p className="text-[15px] leading-relaxed text-foreground-secondary">
                {founder.bodyFirst}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-foreground-secondary">
                {founder.bodySecond}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
