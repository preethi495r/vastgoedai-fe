import {
  createContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react'

interface PaymentModalState {
  isOpen: boolean
  returnTo?: string
}

interface PaymentContextValue {
  buyCreditsModal: PaymentModalState
  openBuyCredits: (options?: { returnTo?: string }) => void
  closeBuyCredits: () => void
}

export const PaymentContext = createContext<PaymentContextValue | undefined>(undefined)

interface PaymentProviderProps {
  children: ReactNode
}

export function PaymentProvider({ children }: PaymentProviderProps) {
  const [buyCreditsModal, setBuyCreditsModal] = useState<PaymentModalState>({
    isOpen: false,
  })

  const openBuyCredits = useCallback((options?: { returnTo?: string }) => {
    setBuyCreditsModal({
      isOpen: true,
      returnTo: options?.returnTo,
    })
  }, [])

  const closeBuyCredits = useCallback(() => {
    setBuyCreditsModal({ isOpen: false })
  }, [])

  const value: PaymentContextValue = {
    buyCreditsModal,
    openBuyCredits,
    closeBuyCredits,
  }

  return (
    <PaymentContext.Provider value={value}>
      {children}
    </PaymentContext.Provider>
  )
}
