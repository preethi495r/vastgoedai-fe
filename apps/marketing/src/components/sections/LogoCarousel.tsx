import Image from 'next/image'
import { Container, Section } from '@repo/ui'
import { logoCarouselData } from '@/data/logos'

export function LogoCarousel() {
  return (
    <Section className="relative !bg-accent-light-gray !pt-6 !pb-12">
      <Container>
        {/* Section Heading */}
        <p className="text-center font-semibold text-base md:text-lg text-foreground-muted mb-6">
          Vertrouwd door marktleiders
        </p>

        {/* Static Logo Grid */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {logoCarouselData.logos.map((logo) => (
            <div key={logo.name}>
              <Image
                src={logo.src}
                alt={logo.alt}
                width={100}
                height={40}
                className="h-8 w-auto object-contain md:h-10"
              />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
