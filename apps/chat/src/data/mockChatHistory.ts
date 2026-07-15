import type { ChatHistoryGroup, ChatHistoryItem } from '@/types/chat'

// Helper to generate dates
const today = new Date()
const yesterday = new Date(today)
yesterday.setDate(yesterday.getDate() - 1)
const threeDaysAgo = new Date(today)
threeDaysAgo.setDate(threeDaysAgo.getDate() - 3)
const weekAgo = new Date(today)
weekAgo.setDate(weekAgo.getDate() - 7)
const twoWeeksAgo = new Date(today)
twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14)

// Sample chat history items
export const mockChatHistoryItems: ChatHistoryItem[] = [
  {
    id: 'chat_1',
    title: 'Amsterdam Centrum Analyse',
    preview: 'Rapport voor woning aan Prinsengracht...',
    createdAt: today.toISOString(),
    updatedAt: today.toISOString(),
  },
  {
    id: 'chat_2',
    title: 'Rotterdam Zuid Vergelijking',
    preview: 'Vergelijking van woningen in Rotterdam Zuid...',
    createdAt: today.toISOString(),
    updatedAt: today.toISOString(),
  },
  {
    id: 'chat_3',
    title: 'Utrecht Marktanalyse',
    preview: 'Markttrends in de regio Utrecht...',
    createdAt: yesterday.toISOString(),
    updatedAt: yesterday.toISOString(),
  },
  {
    id: 'chat_4',
    title: 'Den Haag Investering',
    preview: 'Investeringsmogelijkheden in Den Haag...',
    createdAt: threeDaysAgo.toISOString(),
    updatedAt: threeDaysAgo.toISOString(),
  },
  {
    id: 'chat_5',
    title: 'Haarlem Woningwaarde',
    preview: 'Waardebepaling voor woning in Haarlem...',
    createdAt: weekAgo.toISOString(),
    updatedAt: weekAgo.toISOString(),
  },
  {
    id: 'chat_6',
    title: 'Eindhoven Nieuwbouw',
    preview: 'Analyse van nieuwbouwprojecten...',
    createdAt: twoWeeksAgo.toISOString(),
    updatedAt: twoWeeksAgo.toISOString(),
  },
]

// Group chat history by date
export function groupChatHistory(items: ChatHistoryItem[]): ChatHistoryGroup[] {
  const now = new Date()
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterdayStart = new Date(todayStart)
  yesterdayStart.setDate(yesterdayStart.getDate() - 1)
  const weekAgoStart = new Date(todayStart)
  weekAgoStart.setDate(weekAgoStart.getDate() - 7)
  const monthAgoStart = new Date(todayStart)
  monthAgoStart.setDate(monthAgoStart.getDate() - 30)

  const groups: ChatHistoryGroup[] = [
    { label: 'Vandaag', items: [] },
    { label: 'Gisteren', items: [] },
    { label: 'Afgelopen 7 dagen', items: [] },
    { label: 'Afgelopen 30 dagen', items: [] },
    { label: 'Ouder', items: [] },
  ]

  items.forEach((item) => {
    const itemDate = new Date(item.updatedAt)

    if (itemDate >= todayStart) {
      groups[0].items.push(item)
    } else if (itemDate >= yesterdayStart) {
      groups[1].items.push(item)
    } else if (itemDate >= weekAgoStart) {
      groups[2].items.push(item)
    } else if (itemDate >= monthAgoStart) {
      groups[3].items.push(item)
    } else {
      groups[4].items.push(item)
    }
  })

  // Filter out empty groups
  return groups.filter((group) => group.items.length > 0)
}

// Pre-grouped mock data for easy use
export const mockChatHistoryGrouped: ChatHistoryGroup[] = groupChatHistory(mockChatHistoryItems)
