'use client'

interface StatusBadgeProps {
  status: string
}

const statusConfig: Record<string, { color: string; bg: string; dot: string }> = {
  'Actif': { color: 'text-green-400', bg: 'bg-green-400/10', dot: 'bg-green-400' },
  'En pause': { color: 'text-amber-400', bg: 'bg-amber-400/10', dot: 'bg-amber-400' },
  'Terminé': { color: 'text-gray-400', bg: 'bg-gray-400/10', dot: 'bg-gray-400' },
  'À faire': { color: 'text-gray-400', bg: 'bg-gray-400/10', dot: 'bg-gray-400' },
  'En cours': { color: 'text-blue-400', bg: 'bg-blue-400/10', dot: 'bg-blue-400' },
  'En ligne': { color: 'text-green-400', bg: 'bg-green-400/10', dot: 'bg-green-400' },
  'Occupé': { color: 'text-amber-400', bg: 'bg-amber-400/10', dot: 'bg-amber-400' },
  'Absent': { color: 'text-gray-400', bg: 'bg-gray-400/10', dot: 'bg-gray-400' },
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status] || { color: 'text-gray-400', bg: 'bg-gray-400/10', dot: 'bg-gray-400' }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color} ${config.bg}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {status}
    </span>
  )
}
