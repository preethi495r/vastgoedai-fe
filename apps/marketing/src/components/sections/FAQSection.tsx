'use client'

import { useState } from 'react'
import { HiChevronDown } from 'react-icons/hi'
import { Container, Section } from '@repo/ui'
import { faqData } from '@/data/faq'

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <Section background="light-gray">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column - Header */}
          <div>
            <h2 className="mb-4 font-heading text-h1 font-bold text-foreground">
              {faqData.headline}
            </h2>
            <p className="text-foreground-secondary">{faqData.description}</p>
          </div>

          {/* Right Column - FAQ Items */}
          <div className="space-y-4">
            {faqData.items.map((item, index) => {
              const isOpen = openIndex === index
              return (
                <div key={index} className="border-b border-border">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="flex w-full items-center justify-between py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="pr-4 font-heading font-bold text-foreground">
                      {item.question}
                    </span>
                    <HiChevronDown
                      className={`h-5 w-5 shrink-0 text-foreground-secondary transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-4 text-foreground-secondary">{item.answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Container>
    </Section>
  )
}
