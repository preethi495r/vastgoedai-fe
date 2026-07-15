import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { HiPlus, HiX, HiChevronLeft, HiChevronRight, HiDotsHorizontal, HiStar, HiPencil, HiTrash } from 'react-icons/hi'
import { t } from '@/lib/i18n'
import type { ChatHistoryGroup, ChatHistoryItem } from '@/types/chat'
import { ProfileMenu } from './ProfileMenu'

interface ChatSidebarProps {
  chatHistory: ChatHistoryGroup[]
  onNewChat: () => void
  onClose: () => void
  onSelectConversation: (conversationId: string) => void
  activeConversationId?: string | null
  isMinimized: boolean
  onToggleMinimized: () => void
}

/**
 * Three-dot menu for chat items (Star, Rename, Delete)
 */
function ChatItemMenu({ onClose }: { chat: ChatHistoryItem; onClose: () => void }) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [onClose])

  const menuItems = [
    { icon: HiStar, label: t.chat.sidebar.star, onClick: () => { /* TODO */ onClose() } },
    { icon: HiPencil, label: t.chat.sidebar.rename, onClick: () => { /* TODO */ onClose() } },
    { icon: HiTrash, label: t.chat.sidebar.delete, danger: true, onClick: () => { /* TODO */ onClose() } },
  ]

  return (
    <div
      ref={menuRef}
      className="absolute right-0 top-full mt-1 w-44 bg-white rounded-xl shadow-[0_2px_12px_rgba(0,0,0,0.12)] z-50 px-1.5 py-2"
    >
      {menuItems.map((item) => (
        <div key={item.label}>
          {item.danger && (
            <div className="mx-2 my-1 border-t border-border" />
          )}
          <button
            onClick={(e) => { e.stopPropagation(); item.onClick() }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors cursor-pointer
              ${item.danger
                ? 'text-red-500 hover:bg-red-50'
                : 'text-foreground hover:bg-gray-100'}`}
          >
            <item.icon className="w-[18px] h-[18px]" />
            {item.label}
          </button>
        </div>
      ))}
    </div>
  )
}

/**
 * Individual chat item with hover-reveal three-dot menu
 */
function ChatItem({ chat, isActive, onSelect }: { chat: ChatHistoryItem; isActive: boolean; onSelect: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className={`relative group rounded-lg hover:bg-background-white/50 transition-colors
      ${isActive ? 'bg-foreground/10 border-l-2 border-primary' : ''}`}>
      <button
        onClick={onSelect}
        className="w-full px-4 py-3 text-left"
      >
        <div className="text-sm font-medium text-foreground truncate group-hover:pr-6">
          {chat.title}
        </div>
        {chat.preview && (
          <div className="text-xs text-foreground-muted truncate mt-0.5 group-hover:pr-6">
            {chat.preview}
          </div>
        )}
      </button>

      {/* Three-dot button — visible on hover or when menu is open */}
      <button
        onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen) }}
        className={`absolute right-2 top-1/2 -translate-y-1/2 p-1 text-foreground-muted hover:text-foreground transition-all
          ${menuOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
        aria-label={t.chat.sidebar.chatOptions}
      >
        <HiDotsHorizontal className="w-4 h-4" />
      </button>

      {menuOpen && (
        <ChatItemMenu chat={chat} onClose={() => setMenuOpen(false)} />
      )}
    </div>
  )
}

/**
 * Tooltip component for icon buttons
 */
function Tooltip({ text, children }: { text: string; children: React.ReactNode }) {
  return (
    <div className="relative group">
      {children}
      <div className="absolute left-full ml-2 px-2 py-1 bg-foreground text-background text-xs rounded
                      opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
        {text}
      </div>
    </div>
  )
}

/**
 * Left sidebar with New Chat button and chat history
 * Supports minimized state on desktop
 */
export function ChatSidebar({
  chatHistory,
  onNewChat,
  onClose,
  onSelectConversation,
  activeConversationId,
  isMinimized,
  onToggleMinimized,
}: ChatSidebarProps) {
  // Minimized view (desktop only) - icons stacked vertically
  if (isMinimized) {
    return (
      <div className="flex flex-col h-full items-center py-4">
        <div className="flex flex-col items-center gap-4">
          {/* Toggle button to expand */}
          <Tooltip text={t.chat.sidebar.openSidebar}>
            <button
              onClick={onToggleMinimized}
              className="p-2 rounded-lg text-foreground-secondary hover:text-foreground hover:bg-background-white transition-colors"
              aria-label={t.chat.sidebar.openSidebar}
            >
              <HiChevronRight className="w-5 h-5" />
            </button>
          </Tooltip>

          {/* New chat button */}
          <Tooltip text={t.chat.newChat}>
            <button
              onClick={onNewChat}
              className="p-2 rounded-lg bg-[#ff9b20] text-white hover:scale-110 transition-transform"
              aria-label={t.chat.newChat}
            >
              <HiPlus className="w-5 h-5" />
            </button>
          </Tooltip>
        </div>

        {/* Profile button at bottom */}
        <div className="mt-auto">
          <ProfileMenu isMinimized />
        </div>
      </div>
    )
  }

  // Expanded view
  return (
    <div className="flex flex-col h-full">
      {/* Header with logo/title and toggle */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <Link
          to="/dashboard"
          className="hover:opacity-80 transition-opacity"
        >
          <img
            src="/assets/images/logos/vastgoedai-logo-short.svg"
            alt="vastgoedai"
            className="h-10 w-auto"
          />
        </Link>

        <div className="flex items-center gap-1">
          {/* Minimize button - desktop only */}
          <button
            onClick={onToggleMinimized}
            className="p-2 text-foreground-secondary hover:text-foreground hidden md:block"
            aria-label={t.chat.sidebar.minimizeSidebar}
            title={t.chat.sidebar.minimizeSidebar}
          >
            <HiChevronLeft className="w-5 h-5" />
          </button>

          {/* Close button - mobile only */}
          <button
            onClick={onClose}
            className="p-2 text-foreground-secondary hover:text-foreground md:hidden"
            aria-label={t.chat.sidebar.closeMenu}
          >
            <HiX className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* New chat button */}
      <div className="p-4">
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#ff9b20] text-white rounded-full
                     hover:scale-105 transition-transform duration-200 text-sm font-medium"
        >
          <HiPlus className="w-4 h-4" />
          <span>{t.chat.newChat}</span>
        </button>
      </div>

      {/* Chat history list */}
      <div className="flex-1 overflow-y-auto py-2">
        {chatHistory.length === 0 ? (
          <div className="px-4 py-8 text-center text-foreground-muted text-sm">
            {t.chat.sidebar.noChats}
          </div>
        ) : (
          chatHistory.map((group) => (
            <div key={group.label} className="mb-4">
              {/* Group label */}
              <div className="px-4 py-2 text-xs font-medium text-foreground-muted uppercase tracking-wider">
                {group.label}
              </div>

              {/* Chat items - clickable */}
              {group.items.map((chat) => (
                <ChatItem
                  key={chat.id}
                  chat={chat}
                  isActive={activeConversationId === chat.id}
                  onSelect={() => onSelectConversation(chat.id)}
                />
              ))}
            </div>
          ))
        )}
      </div>

      {/* Profile section at bottom */}
      <div className="border-t border-border p-3">
        <ProfileMenu />
      </div>
    </div>
  )
}
