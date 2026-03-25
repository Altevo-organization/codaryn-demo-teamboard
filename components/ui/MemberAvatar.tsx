'use client'

import { memberColors } from '@/lib/data'

interface MemberAvatarProps {
  memberId: string
  initials: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showStatus?: boolean
  status?: 'En ligne' | 'Occupé' | 'Absent'
}

const sizeClasses = {
  sm: 'w-6 h-6 text-[10px]',
  md: 'w-8 h-8 text-xs',
  lg: 'w-10 h-10 text-sm',
  xl: 'w-16 h-16 text-xl',
}

const statusColors = {
  'En ligne': 'bg-green-400',
  'Occupé': 'bg-amber-400',
  'Absent': 'bg-gray-500',
}

const statusDotSizes = {
  sm: 'w-1.5 h-1.5',
  md: 'w-2 h-2',
  lg: 'w-2.5 h-2.5',
  xl: 'w-3.5 h-3.5',
}

export default function MemberAvatar({ memberId, initials, size = 'md', showStatus = false, status }: MemberAvatarProps) {
  const color = memberColors[memberId] || '#4F7CFF'

  return (
    <div className="relative inline-flex flex-shrink-0">
      <div
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-semibold text-white flex-shrink-0`}
        style={{ backgroundColor: color + '33', border: `1.5px solid ${color}66`, color }}
      >
        {initials}
      </div>
      {showStatus && status && (
        <span
          className={`absolute bottom-0 right-0 ${statusDotSizes[size]} rounded-full border-2 border-[#0B0B0C] ${statusColors[status]}`}
        />
      )}
    </div>
  )
}
