import { useState, useEffect, type JSX } from 'react'
import { useSearchParams } from 'react-router-dom'
import { HiViewGrid, HiUser, HiCreditCard, HiDocumentText, HiCog, HiChevronDown } from 'react-icons/hi'
import { Container, Section } from '@/components/common'
import { BuyCreditsModal } from '@/components/payment'
import {
  DashboardSidebar,
  OverviewSection,
  ProfileSection,
  BillingSection,
  PaymentHistorySection,
  SettingsSection,
} from '@/components/dashboard'
import { usePayment } from '@/hooks'
import { t } from '@/lib/i18n'

const sectionComponents: Record<string, () => JSX.Element> = {
  overview: OverviewSection,
  profile: ProfileSection,
  billing: BillingSection,
  history: PaymentHistorySection,
  settings: SettingsSection,
}

const accordionSections = [
  { id: 'overview', icon: HiViewGrid, label: t.dashboard.sections.overview, Component: OverviewSection },
  { id: 'profile', icon: HiUser, label: t.dashboard.sections.profile, Component: ProfileSection },
  { id: 'billing', icon: HiCreditCard, label: t.dashboard.sections.billing, Component: BillingSection },
  { id: 'history', icon: HiDocumentText, label: t.dashboard.sections.history, Component: PaymentHistorySection },
  { id: 'settings', icon: HiCog, label: t.dashboard.sections.settings, Component: SettingsSection },
]

export function Dashboard() {
  const [searchParams] = useSearchParams()
  const activeSection = searchParams.get('section') || 'overview'
  const { buyCreditsModal, closeBuyCredits, openBuyCredits } = usePayment()
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  // Auto-open buy credits modal when ?buyCredits=true is in the URL
  useEffect(() => {
    if (searchParams.get('buyCredits') === 'true') {
      openBuyCredits({ returnTo: '/dashboard?section=billing' })
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const SectionComponent = sectionComponents[activeSection] || OverviewSection

  const toggleSection = (id: string) => {
    setExpandedSection((prev) => (prev === id ? null : id))
  }

  return (
    <Section background="default" className="min-h-[calc(100vh-200px)]">
      <Container size="large">
        <h1 className="font-heading text-h2 font-normal text-foreground mb-4 md:mb-6">
          {t.dashboard.title}
        </h1>

        {/* Desktop: sidebar + content */}
        <div className="hidden md:flex md:gap-8">
          <DashboardSidebar activeSection={activeSection} />
          <div className="flex-1 min-w-0">
            <SectionComponent />
          </div>
        </div>

        {/* Mobile: accordion */}
        <div className="md:hidden space-y-2">
          {accordionSections.map((section) => {
            const isExpanded = expandedSection === section.id
            const Icon = section.icon

            return (
              <div key={section.id} className="border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleSection(section.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors ${
                    isExpanded
                      ? 'bg-accent-blue/5 text-accent-blue'
                      : 'bg-background-white text-foreground hover:bg-background-alt'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="text-sm font-medium">{section.label}</span>
                  </div>
                  <HiChevronDown
                    className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isExpanded && (
                  <div className="px-4 py-4 border-t border-border">
                    <section.Component />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Container>

      <BuyCreditsModal
        isOpen={buyCreditsModal.isOpen}
        onClose={closeBuyCredits}
        returnTo={buyCreditsModal.returnTo}
      />
    </Section>
  )
}
