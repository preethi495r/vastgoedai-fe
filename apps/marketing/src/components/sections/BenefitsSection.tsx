import Image from 'next/image'
import { HiHome } from 'react-icons/hi'
import { Container, Section } from '@repo/ui'
import { benefitsData } from '@/data/benefits'

export function BenefitsSection() {
  return (
    <Section background="light-gray">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column - Content */}
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-wider text-foreground-secondary">
              {benefitsData.surtitle}
            </p>
            <h2 className="mb-4 font-heading text-h2 font-normal italic text-foreground">
              {benefitsData.headline}
            </h2>
            <p className="mb-4 text-foreground-secondary">
              {benefitsData.description}
            </p>
            {benefitsData.additionalInfo && (
              <p className="mb-8 text-foreground-secondary">
                {benefitsData.additionalInfo}
              </p>
            )}

            {/* Divider */}
            <div className="mb-8 h-px bg-border" />

            {/* Benefits List */}
            <div className="space-y-6">
              {benefitsData.benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent-light-gray">
                    <HiHome className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    {benefit.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="flex items-center justify-center lg:justify-end">
            <Image
              src="/assets/images/report-generation.jpg"
              alt="AI Report Generation"
              width={600}
              height={400}
              className="h-full w-full rounded-lg object-cover shadow-lg"
            />
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-center text-lg text-foreground-secondary">
          {benefitsData.stats.map((stat, index) => (
            <span key={index} className="flex items-center gap-2">
              <span className="text-xl font-semibold text-foreground">{stat.value}</span>
              <span>{stat.label}</span>
              {index < benefitsData.stats.length - 1 && (
                <span className="ml-4 text-foreground-muted">•</span>
              )}
            </span>
          ))}
        </div>
      </Container>
    </Section>
  )
}
