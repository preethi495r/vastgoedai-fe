import { Container, Section } from '@repo/ui'
import { HiChat, HiCollection, HiDocumentText, HiArrowRight } from 'react-icons/hi'
import { t } from '@/lib/i18n'

const featureIcons = [HiChat, HiCollection, HiDocumentText]

export function ChatShowcaseSection() {
  const { sectionTag, heading, headingEmphasis, subtitle, questionsLabel, questions, features, mockup } =
    t.products.chat
  const [before, after] = heading.split(headingEmphasis)

  return (
    <Section background="light-gray">
      <Container size="large">
        <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[2.5px] text-foreground-muted">
          {sectionTag}
          <span className="block h-px w-10 bg-border" />
        </p>
        <h2 className="mb-5 font-heading text-h2 font-semibold leading-tight text-foreground">
          {before}
          <em className="italic text-accent-orange">{headingEmphasis}</em>
          {after}
        </h2>
        <p className="mb-12 max-w-2xl text-foreground-secondary">{subtitle}</p>

        {/* Split layout: questions left, chat mockup right */}
        <div className="grid items-start gap-12 lg:grid-cols-[2fr_3fr]">
          {/* Left: question chips */}
          <div>
            <p className="mb-4 text-sm font-medium text-foreground-muted">
              {questionsLabel}
            </p>
            <div className="flex flex-col gap-3">
              {questions.map((q, i) => (
                <div
                  key={i}
                  className="rounded-full border bg-background-white px-4 py-2.5 text-sm text-foreground"
                >
                  {q}
                </div>
              ))}
            </div>
          </div>

          {/* Right: coded chat mockup */}
          <div className="overflow-hidden rounded-xl border bg-background-white shadow-lg">
            {/* Header */}
            <div className="flex items-center gap-2 border-b bg-background-alt px-4 py-3">
              <div className="h-2 w-2 rounded-full bg-accent-orange" />
              <span className="text-sm font-medium text-foreground">
                {mockup.headerTitle}
              </span>
            </div>

            {/* Messages */}
            <div className="space-y-4 p-4">
              {/* User message */}
              <div className="ml-auto max-w-[80%] rounded-lg bg-background-alt px-4 py-3 text-sm text-foreground">
                {mockup.userMessage}
              </div>

              {/* AI response */}
              <div className="flex gap-3">
                <div className="mt-1 h-6 w-6 shrink-0 rounded-full bg-accent-orange" />
                <div>
                  <div className="rounded-lg bg-background px-4 py-3 text-sm leading-relaxed text-foreground-secondary">
                    {mockup.aiResponse}
                  </div>
                  <span className="mt-1.5 inline-block rounded-full bg-accent-orange/10 px-2.5 py-0.5 text-xs text-accent-orange">
                    📄 {mockup.citationLabel}
                  </span>
                </div>
              </div>

              {/* User follow-up (partially visible) */}
              <div className="ml-auto max-w-[80%] rounded-lg bg-background-alt px-4 py-3 text-sm text-foreground">
                {mockup.userFollowUp}
              </div>
            </div>

            {/* Input bar */}
            <div className="flex items-center gap-2 border-t px-4 py-3">
              <div className="flex-1 rounded-lg border bg-background px-3 py-2 text-sm text-foreground-muted">
                {mockup.inputPlaceholder}
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-orange">
                <HiArrowRight className="h-4 w-4 text-foreground-light" />
              </div>
            </div>
          </div>
        </div>

        {/* Feature cards */}
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = featureIcons[index]
            return (
              <div key={index} className="rounded-lg border bg-background-white p-6">
                {Icon && <Icon className="mb-3 h-5 w-5 text-accent-orange" />}
                <h4 className="mb-1 font-semibold text-foreground">
                  {feature.title}
                </h4>
                <p className="text-sm text-foreground-secondary">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
