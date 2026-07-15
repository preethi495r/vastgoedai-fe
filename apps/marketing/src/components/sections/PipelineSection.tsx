'use client'

import { useEffect, useRef, useState } from 'react'
import { Container, Section } from '@repo/ui'
import { HiLocationMarker, HiDocumentText, HiChat } from 'react-icons/hi'
import { t } from '@/lib/i18n'

function useScrollReveal(threshold = 0.3) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, isVisible }
}

function PipelineStep({
  label,
  title,
  body,
  visual,
  position,
  index,
}: {
  label: string
  title: string
  body: string
  visual: React.ReactNode
  position: 'left' | 'right'
  index: number
}) {
  const { ref, isVisible } = useScrollReveal()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 150}ms` }}
      className={`relative pb-16 pl-12 md:pl-0 transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      {/* Dot on line */}
      <div className="absolute left-[13px] top-1 h-[9px] w-[9px] rounded-full bg-accent-orange md:left-1/2 md:-translate-x-[4px]" />

      {/* Content */}
      <div className="grid gap-6 md:grid-cols-2 md:gap-12 md:px-12">
        <div className={position === 'right' ? 'md:order-2' : ''}>
          <span className="text-xs font-medium uppercase tracking-widest text-accent-orange">
            {label}
          </span>
          <h3 className="mt-2 font-heading text-xl font-semibold text-foreground">
            {title}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-foreground-secondary">
            {body}
          </p>
        </div>
        <div className={`flex items-start ${position === 'right' ? 'md:order-1 md:justify-end' : 'md:justify-start'}`}>
          {visual}
        </div>
      </div>
    </div>
  )
}

function PipelineFork({
  leftTitle,
  leftBody,
  leftVisual,
  rightTitle,
  rightBody,
  rightVisual,
  index,
}: {
  leftTitle: string
  leftBody: string
  leftVisual: React.ReactNode
  rightTitle: string
  rightBody: string
  rightVisual: React.ReactNode
  index: number
}) {
  const { ref, isVisible } = useScrollReveal()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 150}ms` }}
      className={`relative pb-16 pl-12 md:pl-0 transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      {/* Dot on line */}
      <div className="absolute left-[13px] top-1 h-[9px] w-[9px] rounded-full bg-accent-orange md:left-1/2 md:-translate-x-[4px]" />

      {/* Two cards with OR divider */}
      <div className="relative grid gap-4 md:grid-cols-2 md:gap-6 md:px-12">
        <div className="rounded-xl border border-t-2 border-border border-t-accent-orange bg-background-white p-6">
          <div className="mb-4">{leftVisual}</div>
          <h3 className="font-heading text-lg font-semibold text-foreground">
            {leftTitle}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
            {leftBody}
          </p>
        </div>

        {/* OR divider — desktop: centered between cards, mobile: between stacked cards */}
        <div className="flex items-center justify-center md:absolute md:left-1/2 md:top-1/2 md:z-10 md:-translate-x-1/2 md:-translate-y-1/2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border bg-background-white text-xs font-semibold uppercase text-foreground-muted shadow-sm">
            {t.common.or}
          </span>
        </div>

        <div className="rounded-xl border border-t-2 border-border border-t-accent-orange bg-background-white p-6">
          <div className="mb-4">{rightVisual}</div>
          <h3 className="font-heading text-lg font-semibold text-foreground">
            {rightTitle}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
            {rightBody}
          </p>
        </div>
      </div>
    </div>
  )
}

// Mini visual mockups (static JSX, no images)
function AddressInputMockup() {
  const { mockup } = t.products.pipeline
  return (
    <div className="w-full max-w-xs rounded-lg border bg-background-white p-4 shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <HiLocationMarker className="h-4 w-4 text-accent-orange" />
        <span className="text-xs font-medium text-foreground-muted">{mockup.addressLabel}</span>
      </div>
      <div className="flex gap-2">
        <div className="flex-1 rounded border bg-background px-3 py-2 text-sm text-foreground">
          1012 AB
        </div>
        <div className="w-16 rounded border bg-background px-3 py-2 text-sm text-foreground">
          42
        </div>
      </div>
    </div>
  )
}

function PictogramGridMockup() {
  return (
    <div className="grid grid-cols-3 gap-1.5">
      {[...Array(9)].map((_, i) => (
        <div
          key={i}
          className={`h-8 w-8 rounded ${i === 0 ? 'bg-accent-orange' : 'bg-border'}`}
        />
      ))}
    </div>
  )
}

function ChatInputMockup() {
  return (
    <div className="w-full rounded-lg border bg-background px-3 py-2 text-sm italic text-foreground-muted">
      {t.products.pipeline.mockup.chatPlaceholder}
    </div>
  )
}

function PropertyCardMockup() {
  return (
    <div className="w-full max-w-xs rounded-lg border bg-background-white p-4 shadow-sm">
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-foreground-muted">Bouwjaar</span>
          <span className="font-medium text-foreground">1923</span>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground-muted">Oppervlakte</span>
          <span className="font-medium text-foreground">124 m²</span>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground-muted">Type</span>
          <span className="font-medium text-foreground">Tussenwoning</span>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground-muted">Functie</span>
          <span className="font-medium text-foreground">Woonfunctie</span>
        </div>
      </div>
    </div>
  )
}

function SourceBadgesMockup() {
  return (
    <div className="flex flex-wrap gap-2">
      {t.products.sources.items.map((s) => (
        <span
          key={s.name}
          className="rounded-full border bg-background-white px-3 py-1 text-xs font-medium text-foreground-secondary"
        >
          {s.name}
        </span>
      ))}
    </div>
  )
}

function AnalysisMockup() {
  const { mockup } = t.products.pipeline
  return (
    <div className="w-full max-w-xs rounded-lg border bg-background-white p-4 shadow-sm">
      <div className="mb-2 flex items-center gap-2 text-xs font-medium text-accent-orange">
        <span className="inline-block h-3 w-3 rounded-full bg-accent-orange/20" />
        {mockup.analysisStatus}
      </div>
      <p className="text-sm italic text-foreground-secondary">
        &ldquo;{mockup.analysisQuote}&rdquo;
      </p>
    </div>
  )
}

function ReportOutputMockup() {
  return (
    <div className="flex items-center gap-3">
      <HiDocumentText className="h-8 w-8 text-accent-orange" />
      <div className="rounded bg-accent-orange/10 px-2 py-0.5 text-xs font-medium text-accent-orange">
        {t.products.pipeline.mockup.pdfBadge}
      </div>
    </div>
  )
}

function ChatOutputMockup() {
  return (
    <div className="flex items-center gap-3">
      <HiChat className="h-8 w-8 text-accent-orange" />
      <span className="rounded-full bg-accent-orange/10 px-2 py-0.5 text-xs text-accent-orange">
        📄 Art. 4.2
      </span>
    </div>
  )
}

export function PipelineSection() {
  const { sectionTag, heading, headingEmphasis, steps } = t.products.pipeline
  const [before, after] = heading.split(headingEmphasis)

  return (
    <Section>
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

        {/* Pipeline */}
        <div className="relative mt-16">
          {/* Vertical connecting line */}
          <div className="absolute left-[17px] top-0 bottom-0 w-px bg-border md:left-1/2 md:-translate-x-px" />

          {/* Step 0: Address */}
          <PipelineStep
            label={steps.address.label}
            title={steps.address.title}
            body={steps.address.body}
            visual={<AddressInputMockup />}
            position="left"
            index={0}
          />

          {/* Fork 1: Mode selection */}
          <PipelineFork
            leftTitle={steps.rapportFork.title}
            leftBody={steps.rapportFork.body}
            leftVisual={<PictogramGridMockup />}
            rightTitle={steps.chatFork.title}
            rightBody={steps.chatFork.body}
            rightVisual={<ChatInputMockup />}
            index={1}
          />

          {/* Step 2: BAG */}
          <PipelineStep
            label={steps.bag.label}
            title={steps.bag.title}
            body={steps.bag.body}
            visual={<PropertyCardMockup />}
            position="right"
            index={2}
          />

          {/* Step 3: Sources */}
          <PipelineStep
            label={steps.sources.label}
            title={steps.sources.title}
            body={steps.sources.body}
            visual={<SourceBadgesMockup />}
            position="left"
            index={3}
          />

          {/* Step 4: Analysis */}
          <PipelineStep
            label={steps.analysis.label}
            title={steps.analysis.title}
            body={steps.analysis.body}
            visual={<AnalysisMockup />}
            position="right"
            index={4}
          />

          {/* Fork 2: Output */}
          <PipelineFork
            leftTitle={steps.outputRapport.title}
            leftBody={steps.outputRapport.body}
            leftVisual={<ReportOutputMockup />}
            rightTitle={steps.outputChat.title}
            rightBody={steps.outputChat.body}
            rightVisual={<ChatOutputMockup />}
            index={5}
          />
        </div>
      </Container>
    </Section>
  )
}
