/**
 * Format an integer-cents amount as a euro string, e.g. 6900 → "€69.00".
 *
 * Uses English-style decimal separator (`.`) to stay consistent with the
 * payment surfaces that already display backend-formatted strings like
 * "€69.00". A separate locale-migration to Dutch decimals (`€69,00`) is
 * tracked outside this Phase 4 work.
 */
export function formatEuroCents(cents: number): string {
  return `€${(cents / 100).toFixed(2)}`
}
