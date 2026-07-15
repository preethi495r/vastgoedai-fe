import { Container, Section } from '@repo/ui'
import { testimonialsData } from '@/data/testimonials'

export function TestimonialsSection() {
  return (
    <Section>
      <Container>
        {/* Header */}
        <div className="mb-12 md:text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-foreground-secondary">
            {testimonialsData.surtitle}
          </p>
          <h2 className="mb-4 font-heading text-h1 font-normal italic text-foreground">
            {testimonialsData.headline}
          </h2>
          <p className="text-foreground-secondary">
            {testimonialsData.subheadline}
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid gap-6 md:grid-cols-3">
          {testimonialsData.testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-lg bg-background-white p-6 shadow-sm"
            >
              {/* Type */}
              <h3 className="mb-4 font-heading text-xl font-bold text-foreground">
                {testimonial.type}
              </h3>

              {/* Quote */}
              <p className="italic text-foreground-secondary">
                {testimonial.quote}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
