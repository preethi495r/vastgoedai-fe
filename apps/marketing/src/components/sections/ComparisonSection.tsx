import { Container, Section } from '@repo/ui'
import { HiCheck } from 'react-icons/hi'
import { t } from '@/lib/i18n'

export function ComparisonSection() {
  const { sectionTag, heading, headingEmphasis, withoutLabel, withLabel, rows } =
    t.products.comparison
  const [before, after] = heading.split(headingEmphasis)

  return (
    <Section background="dark">
      <Container size="medium">
        <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[2.5px] text-foreground-light/35">
          {sectionTag}
          <span className="block h-px w-10 bg-foreground-light/10" />
        </p>
        <h2 className="mb-12 font-heading text-h2 font-semibold leading-tight text-foreground-light">
          {before}
          <em className="italic text-accent-orange">{headingEmphasis}</em>
          {after}
        </h2>

        <div>
          {/* Headers */}
          <div className="grid grid-cols-2 gap-4 border-b border-foreground-light/10 pb-4">
            <span className="text-sm font-medium text-foreground-light/50">
              {withoutLabel}
            </span>
            <span className="text-sm font-medium text-accent-orange">
              {withLabel}
            </span>
          </div>

          {/* Rows */}
          {rows.map((row, index) => (
            <div
              key={index}
              className="grid grid-cols-2 gap-4 border-b border-foreground-light/10 py-4"
            >
              <span className="text-[15px] text-foreground-light/40">
                {row.without}
              </span>
              <span className="flex items-center gap-2 text-[15px] text-foreground-light">
                <HiCheck className="h-4 w-4 shrink-0 text-accent-orange" />
                {row.withvastgoedai}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
