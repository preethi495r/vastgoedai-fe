import { Container, Section } from '@repo/ui'
import { Header, Footer } from '@/components/layout'

export default function ProvinceLoading() {
  return (
    <>
      <Header />
      <main className="pt-[72px]">
        <Section className="bg-gradient-to-b from-accent-light-gray to-background !pb-0 !pt-8 md:!pt-12">
          <Container size="medium">
            <div className="mb-6 h-4 w-32 animate-pulse rounded bg-gray-200" />
            <div className="mb-4 h-10 w-2/3 animate-pulse rounded bg-gray-200" />
            <div className="mb-6 h-4 w-full animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
          </Container>
        </Section>

        <Section className="!py-0">
          <Container size="medium">
            <div className="aspect-video w-full animate-pulse rounded-xl bg-gray-200" />
          </Container>
        </Section>

        <Section className="bg-accent-light-gray !py-8 md:!py-12">
          <Container size="large">
            <div className="mb-8 flex justify-center">
              <div className="h-8 w-64 animate-pulse rounded bg-gray-200" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="rounded-lg bg-white p-4 shadow-sm">
                  <div className="mb-2 h-6 w-32 animate-pulse rounded bg-gray-200" />
                  <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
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
