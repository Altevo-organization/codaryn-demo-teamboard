'use client'

interface ProgressBarProps {
  value: number
  color?: string
  showLabel?: boolean
  height?: 'sm' | 'md'
}

export default function ProgressBar({ value, color = '#4F7CFF', showLabel = false, height = 'sm' }: ProgressBarProps) {
  const heightClass = height === 'sm' ? 'h-1.5' : 'h-2'

  return (
    <div className="flex items-center gap-2 w-full">
      <div className={`flex-1 ${heightClass} bg-white/[0.06] rounded-full overflow-hidden`}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${Math.min(100, Math.max(0, value))}%`, backgroundColor: color }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-white/50 font-medium w-8 text-right">{value}%</span>
      )}
    </div>
  )
}
