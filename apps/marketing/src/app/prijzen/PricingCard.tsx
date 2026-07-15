import Link from 'next/link'
import { HiCheck, HiX } from 'react-icons/hi'
import { t } from '@/lib/i18n'
import type { PricingPlan } from './types'

export function PricingCard({ plan }: { plan: PricingPlan }) {
  return (
    <div
      className={`relative flex flex-col rounded-xl border bg-background-dark p-8 ${
        plan.popular ? 'border-border shadow-lg' : 'border-border'
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="whitespace-nowrap rounded-full bg-accent-orange px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-foreground-light">
            {t.pricing.mostPopular}
          </span>
        </div>
      )}

      <div>
        <h3 className="text-xl font-semibold text-foreground-light">{plan.name}</h3>
        <p className="mt-2 text-sm text-foreground-light/70">{plan.description}</p>
      </div>

      <div className="mt-6">
        <span className="text-4xl font-normal text-foreground-light">{plan.price}</span>
        <span className="ml-2 text-foreground-light/70">{plan.period}</span>
        <p className="mt-1 text-xs text-foreground-light/50">{plan.vatNote || '\u00A0'}</p>
      </div>

      <div className="mt-8">
        <Link
          href={plan.href}
          className={`flex w-full items-center justify-center rounded-full px-6 py-3 font-medium transition-all ${
            plan.popular
              ? 'bg-[#ff9b20] text-white hover:scale-105'
              : 'border border-foreground-light text-foreground-light hover:bg-foreground-light hover:text-foreground'
          }`}
        >
          {plan.ctaLabel}
        </Link>
      </div>

      <ul className="mt-8 space-y-3">
        {plan.credits && (
          <li className="flex items-start gap-3">
            <HiCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-foreground-light" />
            <span className="text-sm font-medium text-foreground-light">{plan.credits}</span>
          </li>
        )}
        {plan.highlight && (
          <li className="flex items-start gap-3">
            <HiCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent-orange" />
            <span className="text-sm font-semibold text-accent-orange">{plan.highlight}</span>
          </li>
        )}
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            {feature.included ? (
              <HiCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-foreground-light" />
            ) : (
              <HiX className="mt-0.5 h-5 w-5 flex-shrink-0 text-foreground-light/40" />
            )}
            <span className="text-sm text-foreground-light/70">{feature.text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
