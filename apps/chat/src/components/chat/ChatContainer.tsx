import type { ReactNode } from 'react'
import { HiMenuAlt2 } from 'react-icons/hi'
import { t } from '@/lib/i18n'

interface ChatContainerProps {
  sidebar: ReactNode
  chatArea: ReactNode
  artifactPanel: ReactNode
  isSidebarOpen: boolean
  isSidebarMinimized: boolean
  isArtifactPanelOpen: boolean
  artifactPanelWidth?: number
  onCloseSidebar?: () => void
  onOpenSidebar?: () => void
}

/**
 * Main 3-panel layout container for the chat interface
 * Handles responsive layout: sidebar | chat | artifact panel
 */
const DEFAULT_ARTIFACT_WIDTH = 500

export function ChatContainer({
  sidebar,
  chatArea,
  artifactPanel,
  isSidebarOpen,
  isSidebarMinimized,
  isArtifactPanelOpen,
  artifactPanelWidth = DEFAULT_ARTIFACT_WIDTH,
  onCloseSidebar,
  onOpenSidebar,
}: ChatContainerProps) {
  // Sidebar width: minimized = 64px, expanded = 256px (w-64)
  const sidebarWidth = isSidebarMinimized ? 'w-16' : 'w-64'

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Floating button for mobile when sidebar is closed */}
      {!isSidebarOpen && (
        <button
          onClick={onOpenSidebar}
          className="fixed top-4 left-4 z-20 p-2 rounded-lg bg-background-alt border border-border
                     text-foreground-secondary hover:text-foreground shadow-md md:hidden"
          aria-label={t.chat.openMenu}
        >
          <HiMenuAlt2 className="w-5 h-5" />
        </button>
      )}

      {/* Sidebar overlay backdrop - Mobile only, click to close */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 md:hidden"
          onClick={onCloseSidebar}
          aria-hidden="true"
        />
      )}

      {/* Sidebar - Desktop: always in flow, Mobile: overlay */}
      <div
        className={`
          fixed inset-y-0 left-0 z-30 ${sidebarWidth} transform bg-background-alt border-r border-border
          transition-all duration-300 ease-in-out
          md:relative md:translate-x-0 md:z-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          h-screen
        `}
      >
        {sidebar}
      </div>

      {/* Main chat area - flexible width */}
      <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
        {chatArea}
      </div>

      {/* Artifact panel - Desktop: side panel, Mobile: full overlay */}
      <div
        className={`
          fixed inset-0 z-40 bg-background
          md:relative md:inset-auto md:z-0 md:border-l md:border-border
          transform transition-transform duration-300 ease-in-out
          ${isArtifactPanelOpen
            ? 'translate-x-0'
            : 'translate-x-full md:translate-x-0 md:hidden'
          }
          h-screen md:h-full md:overflow-visible
          artifact-panel-width
        `}
        style={{ '--artifact-width': `${artifactPanelWidth}px` } as React.CSSProperties}
      >
        {artifactPanel}
      </div>
    </div>
  )
}
