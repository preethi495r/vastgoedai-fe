'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Container, Section } from '@repo/ui'
import { HiCheck, HiHome, HiOfficeBuilding, HiPencilAlt } from 'react-icons/hi'
import { t } from '@/lib/i18n'
import { urls } from '@/lib/site'

const audienceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  huiseigenaren: HiHome,
  makelaars: HiOfficeBuilding,
  architecten: HiPencilAlt,
}

const audienceLinks: Record<string, string> = {
  huiseigenaren: urls.voorHuiseigenaren(),
  makelaars: urls.voorMakelaars(),
  architecten: urls.voorArchitecten(),
}

function AppFrameMockup({
  title,
  children,
  className = '',
}: {
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`overflow-hidden rounded-xl border shadow-lg ${className}`}>
      <div className="flex items-center gap-2 border-b bg-background-alt px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-foreground-muted/30" />
        <span className="h-2 w-2 rounded-full bg-foreground-muted/30" />
        <span className="h-2 w-2 rounded-full bg-foreground-muted/30" />
        <span className="ml-2 text-xs font-medium text-foreground-muted">
          {title}
        </span>
      </div>
      {children}
    </div>
  )
}

export function AudienceShowcaseSection() {
  const { sectionTag, heading, headingEmphasis, subtitle, tabs } =
    t.products.audience
  const [before, after] = heading.split(headingEmphasis)
  const [activeTab, setActiveTab] = useState(tabs[0].key)
  const activeContent =
    tabs.find((tab) => tab.key === activeTab) || tabs[0]
  const Icon = audienceIcons[activeTab]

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
        <p className="mb-10 max-w-2xl text-foreground-secondary">
          {subtitle}
        </p>

        {/* Tab bar */}
        <div className="flex gap-1 overflow-x-auto border-b border-border">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`shrink-0 px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? 'border-b-2 border-accent-orange text-foreground'
                  : 'text-foreground-muted hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[2fr_3fr]">
          {/* Left: highlights */}
          <div>
            {Icon && <Icon className="mb-3 h-8 w-8 text-accent-orange" />}
            <p className="mb-6 text-foreground-secondary">
              {activeContent.subtitle}
            </p>
            <div className="space-y-3">
              {activeContent.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-3">
                  <HiCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-orange" />
                  <span className="text-sm font-medium text-foreground">
                    {h.title}
                  </span>
                </div>
              ))}
            </div>
            <Link
              href={audienceLinks[activeTab] || '/'}
              className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent-orange"
            >
              {activeContent.linkText}
            </Link>
          </div>

          {/* Right: 2 overlapping app frames */}
          <div className="relative">
            <AppFrameMockup title={activeContent.frameTitles[0]}>
              <div className="flex h-48 items-center justify-center bg-accent-light-gray">
                <span className="text-sm text-foreground-muted">
                  Screenshot: {activeContent.frameTitles[0]}
                </span>
              </div>
            </AppFrameMockup>

            <AppFrameMockup
              title={activeContent.frameTitles[1]}
              className="relative z-10 ml-4 mt-[-24px] shadow-xl md:ml-6"
            >
              <div className="flex h-48 items-center justify-center bg-accent-light-gray">
                <span className="text-sm text-foreground-muted">
                  Screenshot: {activeContent.frameTitles[1]}
                </span>
              </div>
            </AppFrameMockup>
          </div>
        </div>
      </Container>
    </Section>
  )
}
