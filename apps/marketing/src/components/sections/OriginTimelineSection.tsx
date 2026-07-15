import { Container, Section } from '@repo/ui'
import { t } from '@/lib/i18n'

export function OriginTimelineSection() {
  const { origin } = t.about
  const [before, after] = origin.heading.split(origin.headingEmphasis)

  return (
    <Section background="dark">
      <Container size="large">
        <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[2.5px] text-foreground-light/35">
          {origin.sectionTag}
          <span className="block h-px w-10 bg-foreground-light/10" />
        </p>
        <h2 className="mb-5 font-heading text-h2 font-semibold leading-tight text-foreground-light/70">
          {before}
          <em className="italic text-accent-orange">{origin.headingEmphasis}</em>
          {after}
        </h2>

        <div className="relative mt-16 border-l border-foreground-light/10">
          {origin.timeline.map((item, index) => (
            <div
              key={index}
              className={`relative grid gap-3 pl-6 md:grid-cols-[200px_1fr] md:gap-10 md:pl-0 ${
                index < origin.timeline.length - 1 ? 'pb-14' : ''
              }`}
            >
              <div className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-accent-orange" />

              <div className="pt-0.5 md:pl-6">
                <strong className="block text-[15px] font-medium text-foreground-light/70">
                  {item.dateLabel}
                </strong>
                <span className="text-[13px] text-foreground-light/35">
                  {item.dateSubtitle}
                </span>
              </div>

              <div>
                <h3 className="mb-2.5 font-heading text-xl font-semibold text-foreground-light">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-foreground-light/55">
                  {item.body}
                </p>
                {item.advisors.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.advisors.map((advisor) => (
                      <span
                        key={advisor.name}
                        className="rounded-full border border-foreground-light/10 bg-foreground-light/5 px-3.5 py-1 text-[13px] text-foreground-light/65"
                      >
                        <span className="font-medium text-accent-orange">
                          {advisor.name}
                        </span>
                        {' — '}
                        {advisor.company}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
