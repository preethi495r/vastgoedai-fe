import Link from 'next/link'
import { Container, Section, Button } from '@repo/ui'
import { HiCheck } from 'react-icons/hi'
import { t } from '@/lib/i18n'

export function RapportShowcaseSection() {
  const { sectionTag, heading, headingEmphasis, subtitle, featuresHeading, features, downloadCta } =
    t.products.rapport
  const [before, after] = heading.split(headingEmphasis)

  return (
    <Section>
      <Container size="large">
        <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[2.5px] text-foreground-muted">
          {sectionTag}
          <span className="block h-px w-10 bg-border" />
        </p>
        <h2 className="mb-5 font-heading text-h2 font-semibold leading-tight text-foreground">
          {before}
          <em className="italic text-accent-orange">{headingEmphasis}</em>
          {after}
        </h2>
        <p className="mb-12 max-w-2xl text-foreground-secondary">{subtitle}</p>

        {/* Scrolling report showcase */}
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-xl border shadow-lg h-[400px] md:h-[500px]">
          {/* Top gradient fade */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-background-white to-transparent" />

          {/* Scrolling placeholder content */}
          <div className="report-scroll w-full bg-background-white p-8" style={{ height: '3000px' }}>
            {/* Simulated report sections */}
            <div className="mb-8">
              <div className="mb-4 h-7 w-64 rounded bg-foreground/10" />
              <div className="mb-3 h-3 w-full rounded bg-foreground/5" />
              <div className="mb-3 h-3 w-11/12 rounded bg-foreground/5" />
              <div className="mb-3 h-3 w-4/5 rounded bg-foreground/5" />
              <div className="h-3 w-3/4 rounded bg-foreground/5" />
            </div>
            <div className="mb-8 h-px bg-border" />
            <div className="mb-8">
              <div className="mb-4 h-6 w-48 rounded bg-foreground/10" />
              <div className="mb-3 h-3 w-full rounded bg-foreground/5" />
              <div className="mb-3 h-3 w-10/12 rounded bg-foreground/5" />
              <div className="mb-3 h-3 w-full rounded bg-foreground/5" />
              <div className="h-3 w-2/3 rounded bg-foreground/5" />
            </div>
            <div className="mb-8">
              <div className="mb-4 h-6 w-56 rounded bg-foreground/10" />
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg border p-4">
                  <div className="mb-2 h-3 w-24 rounded bg-accent-orange/20" />
                  <div className="h-5 w-16 rounded bg-foreground/10" />
                </div>
                <div className="rounded-lg border p-4">
                  <div className="mb-2 h-3 w-24 rounded bg-accent-orange/20" />
                  <div className="h-5 w-16 rounded bg-foreground/10" />
                </div>
                <div className="rounded-lg border p-4">
                  <div className="mb-2 h-3 w-24 rounded bg-accent-orange/20" />
                  <div className="h-5 w-16 rounded bg-foreground/10" />
                </div>
                <div className="rounded-lg border p-4">
                  <div className="mb-2 h-3 w-24 rounded bg-accent-orange/20" />
                  <div className="h-5 w-16 rounded bg-foreground/10" />
                </div>
              </div>
            </div>
            <div className="mb-8 h-px bg-border" />
            <div className="mb-8">
              <div className="mb-4 h-6 w-44 rounded bg-foreground/10" />
              <div className="mb-3 h-3 w-full rounded bg-foreground/5" />
              <div className="mb-3 h-3 w-11/12 rounded bg-foreground/5" />
              <div className="mb-3 h-3 w-4/5 rounded bg-foreground/5" />
              <div className="mb-3 h-3 w-full rounded bg-foreground/5" />
              <div className="h-3 w-5/6 rounded bg-foreground/5" />
            </div>
            <div className="mb-8">
              <div className="mb-4 h-6 w-52 rounded bg-foreground/10" />
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-orange/20 text-xs font-medium text-accent-orange">
                      {i}
                    </div>
                    <div className="h-3 w-full rounded bg-foreground/5" />
                  </div>
                ))}
              </div>
            </div>
            <div className="mb-8 h-px bg-border" />
            <div className="mb-8">
              <div className="mb-4 h-6 w-40 rounded bg-foreground/10" />
              <div className="mb-3 h-3 w-full rounded bg-foreground/5" />
              <div className="mb-3 h-3 w-3/4 rounded bg-foreground/5" />
              <div className="mb-3 h-3 w-5/6 rounded bg-foreground/5" />
            </div>
            <div>
              <div className="mb-4 h-6 w-36 rounded bg-foreground/10" />
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-2 rounded bg-accent-light-gray px-3 py-2">
                    <div className="h-3 w-3 rounded bg-accent-orange/30" />
                    <div className="h-3 w-full rounded bg-foreground/5" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom gradient fade */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-background-white to-transparent" />

          {/* Annotation badges */}
          {t.products.rapport.annotations.map((label, index) => {
            const positions = [
              'right-4 top-8',
              'left-4 top-1/3',
              'right-4 bottom-20',
              'left-4 bottom-20',
            ]
            return (
              <div
                key={index}
                className={`absolute z-20 rounded-lg border bg-background-white px-3 py-1.5 text-xs font-medium text-foreground shadow-md ${positions[index]}`}
              >
                {label}
              </div>
            )
          })}
        </div>

        {/* Feature grid */}
        <h3 className="mb-8 mt-16 font-heading text-xl font-semibold text-foreground">
          {featuresHeading}
        </h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="rounded-lg border bg-background-white p-6">
              <HiCheck className="mb-3 h-5 w-5 text-accent-orange" />
              <h4 className="mb-1 font-semibold text-foreground">
                {feature.title}
              </h4>
              <p className="text-sm text-foreground-secondary">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Download CTA */}
        <div className="mt-8 text-center">
          <Button
            variant="outline"
            size="medium"
            href="/contact"
            LinkComponent={Link}
          >
            {downloadCta}
          </Button>
        </div>
      </Container>
    </Section>
  )
}
