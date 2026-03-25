'use client'

import { motion } from 'framer-motion'
import AppShell from '@/components/layout/AppShell'
import MemberAvatar from '@/components/ui/MemberAvatar'
import { activities } from '@/lib/data'
import { CheckCircle2, Plus, MessageSquare, UserPlus, FolderPlus } from 'lucide-react'

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
}
const item = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { duration: 0.3 } },
}

const typeIcon = (type: string) => {
  switch (type) {
    case 'task_done': return <CheckCircle2 size={14} className="text-emerald-400" />
    case 'task_created': return <Plus size={14} className="text-[#4F7CFF]" />
    case 'comment': return <MessageSquare size={14} className="text-amber-400" />
    case 'member_joined': return <UserPlus size={14} className="text-violet-400" />
    case 'project_created': return <FolderPlus size={14} className="text-rose-400" />
    default: return <Plus size={14} className="text-[#8B93A0]" />
  }
}

const typeColor = (type: string) => {
  switch (type) {
    case 'task_done': return 'bg-emerald-500/10'
    case 'task_created': return 'bg-[#4F7CFF]/10'
    case 'comment': return 'bg-amber-500/10'
    case 'member_joined': return 'bg-violet-500/10'
    case 'project_created': return 'bg-rose-500/10'
    default: return 'bg-white/[0.06]'
  }
}

// Group activities by time period
const groups = [
  { label: "Aujourd'hui", items: activities.filter(a => a.time.startsWith('Il y a')) },
  { label: 'Hier', items: activities.filter(a => a.time.startsWith('Hier')) },
  { label: '22 mars', items: activities.filter(a => a.time === '22 mars') },
]

export default function ActivitePage() {
  return (
    <AppShell>
      <div className="p-6 max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-xl font-bold text-[#F0F2F5]">Activité</h1>
          <p className="text-sm text-[#8B93A0] mt-0.5">Toutes les actions récentes de l&apos;équipe</p>
        </div>

        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-8">
          {groups.filter(g => g.items.length > 0).map((group) => (
            <div key={group.label}>
              <p className="text-[11px] font-semibold text-[#555E6B] uppercase tracking-widest mb-4">{group.label}</p>
              <div className="space-y-3">
                {group.items.map((act) => (
                  <motion.div key={act.id} variants={item}
                    className="flex items-start gap-4 bg-[#0F1115] border border-white/[0.06] rounded-xl p-4 hover:border-white/[0.1] transition-all">
                    {/* Type icon */}
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${typeColor(act.type)}`}>
                      {typeIcon(act.type)}
                    </div>
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <MemberAvatar memberId={act.memberId} initials={act.memberInitials} size="sm" />
                        <span className="text-sm text-[#F0F2F5] font-medium">{act.memberName}</span>
                        <span className="text-sm text-[#8B93A0]">{act.action}</span>
                        <span className="text-sm text-[#F0F2F5] font-semibold">&ldquo;{act.target}&rdquo;</span>
                      </div>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#4F7CFF]/10 text-[#4F7CFF]">
                          {act.projectName}
                        </span>
                        <span className="text-[11px] text-[#555E6B]">{act.time}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </AppShell>
  )
}
