'use client'

import { useState } from 'react'
import Link from 'next/link'
import { HiCheck, HiChevronDown, HiX } from 'react-icons/hi'
import type { PricingPlan } from './types'

export function PricingAccordion({ plans }: { plans: PricingPlan[] }) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  const toggle = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index))
  }

  return (
    <div className="space-y-2">
      {plans.map((plan, index) => {
        const isExpanded = expandedIndex === index

        return (
          <div
            key={plan.name}
            className="overflow-hidden rounded-xl border border-border"
          >
            <button
              onClick={() => toggle(index)}
              className="flex w-full items-center justify-between bg-background-dark px-5 py-4 text-left"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-semibold text-foreground-light">{plan.name}</span>
                  {plan.popular && (
                    <span className="rounded-full bg-accent-orange px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-foreground-light">
                      Populair
                    </span>
                  )}
                </div>
                <div className="mt-0.5 text-sm">
                  <span className="font-medium text-foreground-light">{plan.price}</span>
                  <span className="ml-1 text-foreground-light/70">{plan.period}</span>
                </div>
                <div className="mt-0.5 text-xs text-foreground-light/50">{plan.vatNote || '\u00A0'}</div>
              </div>
              <HiChevronDown
                className={`h-5 w-5 flex-shrink-0 text-foreground-light/70 transition-transform duration-200 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isExpanded && (
              <div className="border-t border-border/20 bg-background-dark px-5 pb-5 pt-4">
                <p className="mb-4 text-sm text-foreground-light/70">{plan.description}</p>

                <Link
                  href={plan.href}
                  className={`mb-5 flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all ${
                    plan.popular
                      ? 'bg-[#ff9b20] text-white hover:scale-105'
                      : 'border border-foreground-light text-foreground-light hover:bg-foreground-light hover:text-foreground'
                  }`}
                >
                  {plan.ctaLabel}
                </Link>

                <ul className="space-y-2.5">
                  {plan.credits && (
                    <li className="flex items-start gap-2.5">
                      <HiCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-foreground-light" />
                      <span className="text-sm font-medium text-foreground-light">{plan.credits}</span>
                    </li>
                  )}
                  {plan.highlight && (
                    <li className="flex items-start gap-2.5">
                      <HiCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-orange" />
                      <span className="text-sm font-semibold text-accent-orange">{plan.highlight}</span>
                    </li>
                  )}
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      {feature.included ? (
                        <HiCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-foreground-light" />
                      ) : (
                        <HiX className="mt-0.5 h-4 w-4 flex-shrink-0 text-foreground-light/40" />
                      )}
                      <span className="text-sm text-foreground-light/70">{feature.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
