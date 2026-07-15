import { Container, Section } from '@repo/ui'
import { t } from '@/lib/i18n'
import { HiHome, HiLocationMarker, HiCheckCircle } from 'react-icons/hi'

const milestoneIcons = [HiHome, HiLocationMarker, HiCheckCircle]

export function MilestonesSection() {
  return (
    <Section background="alt">
      <Container size="large">
        <div className="grid gap-6 md:grid-cols-3">
          {t.about.milestones.map((milestone, index) => {
            const Icon = milestoneIcons[index]
            return (
              <div key={index} className="rounded-lg bg-background-white p-6">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-orange">
                  {Icon && <Icon className="h-5 w-5 text-foreground-light" />}
                </div>
                <h3 className="mb-2.5 font-heading text-xl font-semibold text-foreground">
                  {milestone.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground-secondary">
                  {milestone.body}
                </p>
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
