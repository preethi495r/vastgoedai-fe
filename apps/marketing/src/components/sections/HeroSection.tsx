import Link from 'next/link'
import { Container, Section, Button } from '@repo/ui'
import { heroData } from '@/data/hero'
import { urls } from '@/lib/site'

export function HeroSection() {
  return (
    <Section background="alt" className="relative overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 lg:gap-8 items-center pt-0 md:pt-10">
          {/* Text Content - Left */}
          <div className="flex flex-col items-start">
            {/* Headline */}
            <h1 className="mb-6 font-heading text-4xl md:text-5xl lg:text-5xl font-medium text-foreground text-balance leading-tight">
              {heroData.headline}{' '}
              {heroData.highlightedText && (
                <span className={heroData.highlightColor}>
                  {heroData.highlightedText}
                </span>
              )}
            </h1>

            {/* Subheadline */}
            <p className="mb-10 text-base md:text-lg text-foreground-muted text-balance leading-relaxed">
              {heroData.subheadline}
            </p>

            {/* CTA Button */}
            <Button
              variant="primary"
              size="small"
              href={urls.signup()}
              LinkComponent={Link}
            >
              {heroData.ctaButton.label}
            </Button>
          </div>

          {/* Hero Video - Right */}
          <div className="w-full rounded-xl overflow-hidden shadow-2xl ring-1 ring-black/[0.08]">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto block"
            >
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </Container>
    </Section>
  )
}
