import { Container, Section } from '@repo/ui'
import { t } from '@/lib/i18n'
import {
  HiHome,
  HiViewBoards,
  HiOfficeBuilding,
  HiSparkles,
  HiCube,
  HiLightBulb,
  HiSun,
  HiHeart,
  HiScissors,
} from 'react-icons/hi'

const renovationIcons = [
  HiHome,
  HiViewBoards,
  HiOfficeBuilding,
  HiSparkles,
  HiCube,
  HiLightBulb,
  HiSun,
  HiHeart,
  HiScissors,
]

export function RenovationTypesSection() {
  const { heading, headingEmphasis, types } = t.products.renovationTypes
  const [before, after] = heading.split(headingEmphasis)

  return (
    <Section>
      <Container size="large">
        <h2 className="mb-12 text-center font-heading text-h2 font-semibold text-foreground">
          {before}
          <em className="italic text-accent-orange">{headingEmphasis}</em>
          {after}
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {types.map((type, index) => {
            const Icon = renovationIcons[index]
            return (
              <div
                key={index}
                className="rounded-lg border bg-background-white p-8 text-center transition-all hover:border-accent-orange hover:shadow-sm"
              >
                {Icon && (
                  <Icon className="mx-auto mb-4 h-8 w-8 text-accent-orange" />
                )}
                <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                  {type.title}
                </h3>
                <p className="text-sm text-foreground-secondary">
                  {type.description}
                </p>
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
