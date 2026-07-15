import Link from 'next/link'
import { Container } from '@repo/ui'
import { t } from '@/lib/i18n'
import { urls } from '@/lib/site'

export function MissionSection() {
  const { mission } = t.about
  const [before, after] = mission.statement.split(mission.statementEmphasis)

  return (
    <section className="bg-foreground py-12 md:py-16 lg:py-20">
      <Container size="small">
        <div className="text-center">
          <p className="mb-7 text-xs font-medium uppercase tracking-[2.5px] text-foreground-light/45">
            {mission.eyebrow}
          </p>
          <h2 className="mb-7 font-heading text-h2 font-semibold leading-snug text-foreground-light">
            {before}
            <em className="italic text-accent-orange">{mission.statementEmphasis}</em>
            {after}
          </h2>
          <p className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-foreground-light/60">
            {mission.body}
          </p>
          <Link
            href={urls.signup()}
            className="inline-block rounded-lg bg-accent-orange px-8 py-3.5 text-[15px] font-medium text-foreground-light transition-transform hover:-translate-y-0.5 hover:shadow-lg"
          >
            {mission.cta}
          </Link>
        </div>
      </Container>
    </section>
  )
}
