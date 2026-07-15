import type { ReactNode } from 'react'

interface ChatAreaProps {
  children: ReactNode
}

/**
 * Center panel wrapper for chat messages and input
 */
export function ChatArea({ children }: ChatAreaProps) {
  return (
    <div className="flex flex-col h-full bg-background">
      {/* Main content area */}
      <div className="flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  )
}
