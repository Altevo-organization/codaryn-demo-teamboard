'use client'

import { usePathname } from 'next/navigation'
import { Bell } from 'lucide-react'
import MemberAvatar from '@/components/ui/MemberAvatar'

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/board': { title: 'Board', subtitle: 'Vue Kanban de toutes les tâches' },
  '/projets': { title: 'Projets', subtitle: '3 projets actifs en cours' },
  '/membres': { title: 'Membres', subtitle: 'Équipe Orbit · 4 personnes' },
  '/activite': { title: 'Activité', subtitle: 'Flux des actions récentes' },
}

export default function Header() {
  const pathname = usePathname()

  const baseKey = '/' + pathname.split('/')[1]
  const pageInfo = pageTitles[baseKey] || { title: 'TeamBoard', subtitle: 'Équipe Orbit' }

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-white/[0.06] bg-[#0B0B0C]/80 backdrop-blur-sm sticky top-0 z-10">
      <div>
        <h1 className="text-base font-semibold text-white">{pageInfo.title}</h1>
        <p className="text-xs text-white/40">{pageInfo.subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="relative w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.06] transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#4F7CFF]" />
        </button>
        <MemberAvatar memberId="m4" initials="SL" size="md" showStatus status="Absent" />
      </div>
    </header>
  )
}
