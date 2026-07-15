import { useState, useEffect } from 'react'
import { t } from '@/lib/i18n'
import { getPaymentHistory, getInvoices } from '@/services'
import type { Payment, Invoice } from '@/types'

export function PaymentHistorySection() {
  const [activeTab, setActiveTab] = useState<'payments' | 'invoices'>('payments')

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-1 border-b border-border mb-6">
        <button
          onClick={() => setActiveTab('payments')}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'payments'
              ? 'border-accent-blue text-accent-blue'
              : 'border-transparent text-foreground-muted hover:text-foreground'
          }`}
        >
          {t.dashboard.paymentHistory.payments}
        </button>
        <button
          onClick={() => setActiveTab('invoices')}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'invoices'
              ? 'border-accent-blue text-accent-blue'
              : 'border-transparent text-foreground-muted hover:text-foreground'
          }`}
        >
          {t.dashboard.paymentHistory.invoices}
        </button>
      </div>

      {activeTab === 'payments' ? <PaymentsTab /> : <InvoicesTab />}
    </div>
  )
}

function PaymentsTab() {
  const [payments, setPayments] = useState<Payment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    let cancelled = false

    getPaymentHistory(page)
      .then((response) => {
        if (cancelled) return
        if (response.success && response.data) {
          setPayments((prev) => page === 1 ? response.data.payments : [...prev, ...response.data.payments])
          setTotal(response.data.total)
        }
      })
      .catch(() => {})
      .finally(() => { if (!cancelled) setIsLoading(false) })

    return () => { cancelled = true }
  }, [page])

  if (isLoading && page === 1) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-6 h-6 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (payments.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-foreground-muted">{t.dashboard.paymentHistory.noPayments}</p>
      </div>
    )
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[500px]">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-3 text-xs font-medium text-foreground-muted">{t.dashboard.paymentHistory.date}</th>
              <th className="text-left py-2 px-3 text-xs font-medium text-foreground-muted">{t.dashboard.paymentHistory.type}</th>
              <th className="text-left py-2 px-3 text-xs font-medium text-foreground-muted">{t.dashboard.paymentHistory.amount}</th>
              <th className="text-left py-2 px-3 text-xs font-medium text-foreground-muted">{t.dashboard.paymentHistory.credits}</th>
              <th className="text-left py-2 px-3 text-xs font-medium text-foreground-muted">{t.dashboard.paymentHistory.status}</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id} className="border-b border-border">
                <td className="py-2.5 px-3 text-foreground">
                  {new Date(payment.created_at).toLocaleDateString('nl-NL')}
                </td>
                <td className="py-2.5 px-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    payment.type === 'subscription'
                      ? 'bg-accent-blue/10 text-accent-blue'
                      : 'bg-background-alt text-foreground-secondary'
                  }`}>
                    {payment.type === 'subscription' ? t.dashboard.subscription : t.dashboard.paymentHistory.creditPack}
                  </span>
                </td>
                <td className="py-2.5 px-3 text-foreground">{payment.amount}</td>
                <td className="py-2.5 px-3 text-foreground">{payment.credits_purchased}</td>
                <td className="py-2.5 px-3">
                  <PaymentStatusBadge status={payment.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {payments.length < total && (
        <div className="text-center mt-4">
          <button
            onClick={() => setPage((p) => p + 1)}
            className="px-4 py-2 text-sm font-medium text-accent-blue hover:underline"
          >
            {t.dashboard.paymentHistory.loadMore}
          </button>
        </div>
      )}
    </div>
  )
}

function InvoicesTab() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    let cancelled = false

    getInvoices(page)
      .then((response) => {
        if (cancelled) return
        if (response.success && response.data) {
          setInvoices((prev) => page === 1 ? response.data.invoices : [...prev, ...response.data.invoices])
          setTotal(response.data.total)
        }
      })
      .catch(() => {})
      .finally(() => { if (!cancelled) setIsLoading(false) })

    return () => { cancelled = true }
  }, [page])

  if (isLoading && page === 1) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-6 h-6 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (invoices.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-foreground-muted">{t.dashboard.paymentHistory.noInvoices}</p>
      </div>
    )
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[500px]">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-3 text-xs font-medium text-foreground-muted">{t.dashboard.paymentHistory.invoiceNumber}</th>
              <th className="text-left py-2 px-3 text-xs font-medium text-foreground-muted">{t.dashboard.paymentHistory.date}</th>
              <th className="text-left py-2 px-3 text-xs font-medium text-foreground-muted">{t.dashboard.paymentHistory.description}</th>
              <th className="text-left py-2 px-3 text-xs font-medium text-foreground-muted">{t.dashboard.paymentHistory.subtotal}</th>
              <th className="text-left py-2 px-3 text-xs font-medium text-foreground-muted">{t.dashboard.paymentHistory.tax}</th>
              <th className="text-left py-2 px-3 text-xs font-medium text-foreground-muted">{t.dashboard.paymentHistory.total}</th>
              <th className="text-left py-2 px-3 text-xs font-medium text-foreground-muted">{t.dashboard.paymentHistory.status}</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="border-b border-border">
                <td className="py-2.5 px-3 text-foreground font-medium">{invoice.invoice_number}</td>
                <td className="py-2.5 px-3 text-foreground">
                  {invoice.issued_at ? new Date(invoice.issued_at).toLocaleDateString('nl-NL') : '-'}
                </td>
                <td className="py-2.5 px-3 text-foreground">{invoice.description}</td>
                <td className="py-2.5 px-3 text-foreground">{invoice.subtotal}</td>
                <td className="py-2.5 px-3 text-foreground">{invoice.tax}</td>
                <td className="py-2.5 px-3 text-foreground font-medium">{invoice.total}</td>
                <td className="py-2.5 px-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    invoice.status === 'issued'
                      ? 'bg-green-50 text-green-700'
                      : 'bg-background-alt text-foreground-muted'
                  }`}>
                    {invoice.status === 'issued' ? t.dashboard.paymentHistory.issued : t.dashboard.paymentHistory.voided}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {invoices.length < total && (
        <div className="text-center mt-4">
          <button
            onClick={() => setPage((p) => p + 1)}
            className="px-4 py-2 text-sm font-medium text-accent-blue hover:underline"
          >
            {t.dashboard.paymentHistory.loadMore}
          </button>
        </div>
      )}
    </div>
  )
}

function PaymentStatusBadge({ status }: { status: Payment['status'] }) {
  const config = {
    completed: { label: t.dashboard.paymentHistory.completed, classes: 'bg-green-50 text-green-700' },
    pending: { label: t.dashboard.paymentHistory.pending, classes: 'bg-amber-50 text-amber-700' },
    failed: { label: t.dashboard.paymentHistory.failed, classes: 'bg-red-50 text-red-700' },
    refunded: { label: t.dashboard.paymentHistory.refunded, classes: 'bg-background-alt text-foreground-muted' },
  }

  const { label, classes } = config[status]

  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${classes}`}>
      {label}
    </span>
  )
}
