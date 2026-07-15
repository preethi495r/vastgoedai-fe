import { HiCheck } from 'react-icons/hi'
import { t } from '@/lib/i18n'

export function PricingComparisonTable() {
  const { title, columnHeaders, rows } = t.pricing.comparisonTable

  return (
    <div className="mx-auto mt-20 hidden max-w-6xl md:block">
      <h2 className="mb-8 text-center font-heading text-2xl font-semibold text-foreground">
        {title}
      </h2>
      <div className="overflow-hidden rounded-xl border border-border">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-border bg-accent-light-gray">
              {columnHeaders.map((header, index) => (
                <th
                  key={index}
                  className={`px-4 py-3 text-sm font-semibold text-foreground ${
                    index === 0 ? 'text-left' : 'text-center'
                  }`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-b border-border last:border-b-0">
                <td className="px-4 py-3 text-sm font-medium text-foreground">
                  {row.label}
                </td>
                {row.values.map((value, colIndex) => (
                  <td
                    key={colIndex}
                    className="px-4 py-3 text-center text-sm text-foreground-secondary"
                  >
                    {value === '✓' ? (
                      <HiCheck className="mx-auto h-5 w-5 text-foreground" />
                    ) : (
                      value
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
