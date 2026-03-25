'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, FolderKanban, Users, Activity } from 'lucide-react'
import { team } from '@/lib/data'

const navItems = [
  { href: '/board', label: 'Board', icon: LayoutDashboard },
  { href: '/projets', label: 'Projets', icon: FolderKanban },
  { href: '/membres', label: 'Membres', icon: Users },
  { href: '/activite', label: 'Activité', icon: Activity },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden md:flex flex-col w-60 flex-shrink-0 bg-[#0B0B0C] border-r border-white/[0.06] h-screen sticky top-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#4F7CFF]/20 flex items-center justify-center">
            <LayoutDashboard className="w-4 h-4 text-[#4F7CFF]" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">TeamBoard</p>
            <p className="text-[10px] text-white/40">by Codaryn</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(item => {
          const Icon = item.icon
          const isActive = pathname === item.href || (item.href !== '/board' && pathname.startsWith(item.href))

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-[#4F7CFF]/15 text-[#4F7CFF]'
                  : 'text-white/50 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {item.label}
              {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#4F7CFF]" />}
            </Link>
          )
        })}
      </nav>

      {/* Team footer */}
      <div className="px-4 py-4 border-t border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F7CFF]/30 to-[#8b5cf6]/30 flex items-center justify-center">
            <span className="text-xs font-bold text-white">EO</span>
          </div>
          <div>
            <p className="text-xs font-semibold text-white">{team.name}</p>
            <p className="text-[10px] text-white/40">{team.memberCount} membres</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
