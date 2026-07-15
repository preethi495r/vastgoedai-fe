import { Container, Section } from '@repo/ui'
import { t } from '@/lib/i18n'
import {
  HiMap,
  HiGlobe,
  HiOfficeBuilding,
  HiHome,
  HiLibrary,
  HiDocumentText,
} from 'react-icons/hi'

const sourceIcons = [HiMap, HiGlobe, HiOfficeBuilding, HiHome, HiLibrary, HiDocumentText]

export function ProductSourcesSection() {
  const { sectionTag, heading, headingEmphasis, subtitle, items, citationLabel, citationSource, citationQuote } =
    t.products.sources
  const [before, after] = heading.split(headingEmphasis)

  return (
    <Section background="light-gray">
      <Container size="large">
        <div className="text-center">
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[2.5px] text-foreground-muted">
            {sectionTag}
            <span className="block h-px w-10 bg-border" />
          </p>
          <h2 className="mb-5 font-heading text-h2 font-semibold leading-tight text-foreground">
            {before}
            <em className="italic text-accent-orange">{headingEmphasis}</em>
            {after}
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-foreground-secondary">
            {subtitle}
          </p>
        </div>

        {/* Source cards grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((source, index) => {
            const Icon = sourceIcons[index]
            return (
              <div
                key={index}
                className="rounded-lg border bg-background-white p-6 text-center"
              >
                {Icon && (
                  <Icon className="mx-auto mb-3 h-8 w-8 text-accent-orange" />
                )}
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {source.name}
                </h3>
                <p className="mt-1 text-sm text-foreground-secondary">
                  {source.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Citation example */}
        <div className="mx-auto mt-12 max-w-2xl rounded-lg border bg-background-white p-6">
          <p className="mb-3 text-sm text-foreground-muted">{citationLabel}</p>
          <div className="border-l-4 border-accent-orange pl-4">
            <p className="text-sm font-medium text-foreground">
              {citationSource}
            </p>
            <p className="mt-1 italic text-foreground-secondary">
              &ldquo;{citationQuote}&rdquo;
            </p>
          </div>
        </div>
      </Container>
    </Section>
  )
}
