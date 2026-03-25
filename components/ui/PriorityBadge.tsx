'use client'

import type { Priority } from '@/lib/data'

interface PriorityBadgeProps {
  priority: Priority
  showDot?: boolean
  showLabel?: boolean
}

const priorityConfig: Record<Priority, { color: string; dot: string; bg: string }> = {
  'Critique': { color: 'text-red-400', dot: 'bg-red-400', bg: 'bg-red-400/10' },
  'Haute': { color: 'text-amber-400', dot: 'bg-amber-400', bg: 'bg-amber-400/10' },
  'Normale': { color: 'text-blue-400', dot: 'bg-blue-400', bg: 'bg-blue-400/10' },
  'Basse': { color: 'text-gray-400', dot: 'bg-gray-400', bg: 'bg-gray-400/10' },
}

export default function PriorityBadge({ priority, showDot = true, showLabel = true }: PriorityBadgeProps) {
  const config = priorityConfig[priority]

  if (showDot && !showLabel) {
    return (
      <span className={`w-2 h-2 rounded-full flex-shrink-0 ${config.dot}`} title={priority} />
    )
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${config.color} ${config.bg}`}>
      {showDot && <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />}
      {showLabel && priority}
    </span>
  )
}
