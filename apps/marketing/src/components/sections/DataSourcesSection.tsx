import Image from 'next/image'
import { Container, Section } from '@repo/ui'
import { dataSourceCarouselData } from '@/data/logos'

export function DataSourcesSection() {
  // Duplicate logos for seamless infinite scroll
  const duplicatedLogos = [
    ...dataSourceCarouselData.logos,
    ...dataSourceCarouselData.logos,
    ...dataSourceCarouselData.logos,
    ...dataSourceCarouselData.logos,
  ]

  return (
    <Section background="alt" className="relative !pt-6 !pb-12">
      <Container>
        {/* Section Heading */}
        <p className="text-center font-semibold text-base md:text-lg text-foreground-muted mb-6">
          Onze gegevensbronnen
        </p>

        {/* Logo Carousel */}
        <div className="overflow-hidden relative">
          {/* Left fade */}
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background-alt to-transparent z-10 pointer-events-none" />
          {/* Right fade */}
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background-alt to-transparent z-10 pointer-events-none" />

          <div className="animate-scroll flex items-center gap-12 md:gap-16">
            {duplicatedLogos.map((logo, index) => (
              <div
                key={`${logo.name}-${index}`}
                className="flex-shrink-0"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={112}
                  height={48}
                  className="h-10 w-auto max-w-24 md:max-w-28 object-contain md:h-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
