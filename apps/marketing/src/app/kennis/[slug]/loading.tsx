import { Container, Section } from '@repo/ui'
import { Header, Footer } from '@/components/layout'

export default function KnowledgeArticleLoading() {
  return (
    <>
      <Header />
      <main className="pt-[72px]">
        <Section className="bg-gradient-to-b from-accent-light-gray to-background !pb-0 !pt-8 md:!pt-12">
          <Container size="medium">
            <div className="mb-6 h-4 w-32 animate-pulse rounded bg-gray-200" />
            <div className="mb-4 h-6 w-24 animate-pulse rounded bg-gray-200" />
            <div className="mb-6 space-y-3">
              <div className="h-10 w-full animate-pulse rounded bg-gray-200" />
              <div className="h-10 w-3/4 animate-pulse rounded bg-gray-200" />
            </div>
            <div className="mb-8 flex gap-4">
              <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />
            </div>
          </Container>
        </Section>

        <Section className="!py-0">
          <Container size="medium">
            <div className="aspect-video w-full animate-pulse rounded-xl bg-gray-200" />
          </Container>
        </Section>

        <Section className="!py-8 md:!py-12">
          <Container size="small">
            <div className="space-y-4">
              <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-4/5 animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200" />
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
