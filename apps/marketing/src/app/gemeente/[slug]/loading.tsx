import { Container, Section } from '@repo/ui'
import { Header, Footer } from '@/components/layout'

export default function MunicipalityLoading() {
  return (
    <>
      <Header />
      <main className="pt-[72px]">
        {/* Hero Section Skeleton */}
        <Section className="bg-gradient-to-b from-accent-light-gray to-background !pb-0 !pt-8 md:!pt-12">
          <Container size="medium">
            {/* Back link skeleton */}
            <div className="mb-6 h-4 w-32 animate-pulse rounded bg-gray-200" />

            {/* Title skeleton */}
            <div className="mb-4 space-y-3">
              <div className="h-10 w-full animate-pulse rounded bg-gray-200" />
              <div className="h-10 w-2/3 animate-pulse rounded bg-gray-200" />
            </div>

            {/* Meta info skeleton */}
            <div className="mb-8 flex gap-6">
              <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />
            </div>
          </Container>
        </Section>

        {/* Image Skeleton */}
        <Section className="!py-0">
          <Container size="medium">
            <div className="aspect-video w-full animate-pulse rounded-xl bg-gray-200" />
          </Container>
        </Section>

        {/* Content Skeleton */}
        <Section className="!py-8 md:!py-12">
          <Container size="small">
            <div className="space-y-4">
              <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-4/5 animate-pulse rounded bg-gray-200" />
            </div>
          </Container>
        </Section>

        {/* Highlights Skeleton */}
        <Section className="bg-accent-light-gray !py-8 md:!py-12">
          <Container size="medium">
            <div className="mb-8 flex justify-center">
              <div className="h-8 w-64 animate-pulse rounded bg-gray-200" />
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-lg bg-background-white p-6 shadow-sm">
                  <div className="mb-2 h-6 w-32 animate-pulse rounded bg-gray-200" />
                  <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
                  <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-gray-200" />
                </div>
              ))}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
