import { t } from '@/lib/i18n'
import { formatEuroCents } from '@/utils/currency'

interface PriceWithBtwCaptionProps {
  /** Net (ex-BTW) amount in cents. May be undefined during the brief
   *  backend deploy gap; the caption renders nothing in that case. */
  exclCents: number | undefined
  /** Gross (inc-BTW) amount in cents. */
  inclCents: number | undefined
}

/**
 * Small caption rendered under the prominent price on subscription plan
 * cards and credit-pack cards. Phase 4 (Stripe Tax integration): the
 * prominent price displays the net (ex-BTW) amount that comes from
 * `*_cents` fields, since Stripe Prices are now `tax_behavior=exclusive`.
 * This caption tells the customer what they will actually be charged
 * including BTW. Stripe Tax recomputes the rate at checkout based on
 * the customer's billing country, so the inc-BTW shown here is the
 * NL-rate display amount, not a guarantee.
 */
export function PriceWithBtwCaption({ exclCents, inclCents }: PriceWithBtwCaptionProps) {
  if (exclCents === undefined || inclCents === undefined) return null

  return (
    <p className="text-xs text-foreground-muted">
      {t.payment.exBtw} · {formatEuroCents(inclCents)} {t.payment.inclBtw}
    </p>
  )
}
