'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import AppShell from '@/components/layout/AppShell'
import MemberAvatar from '@/components/ui/MemberAvatar'
import StatusBadge from '@/components/ui/StatusBadge'
import { members, tasks } from '@/lib/data'
import { Mail, CheckCircle2, ListTodo } from 'lucide-react'

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
}
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
}

export default function MembresPage() {
  return (
    <AppShell>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#F0F2F5]">Membres</h1>
            <p className="text-sm text-[#8B93A0] mt-0.5">{members.length} membres dans l&apos;équipe</p>
          </div>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4"
        >
          {members.map((member) => {
            const activeTasks = tasks.filter(t => t.assigneeId === member.id && t.status !== 'Terminé')
            return (
              <motion.div key={member.id} variants={item}>
                <Link href={`/membres/${member.id}`}>
                  <div className="bg-[#0F1115] border border-white/[0.06] rounded-2xl p-5 hover:border-white/[0.12] hover:bg-[#13161c] transition-all cursor-pointer group">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <MemberAvatar memberId={member.id} initials={member.initials} size="lg" showStatus status={member.status} />
                        <div>
                          <p className="text-sm font-semibold text-[#F0F2F5] group-hover:text-white transition-colors">{member.name}</p>
                          <p className="text-xs text-[#8B93A0]">{member.role}</p>
                        </div>
                      </div>
                      <StatusBadge status={member.status} />
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-1.5 mb-4">
                      <Mail size={12} className="text-[#555E6B]" />
                      <span className="text-xs text-[#555E6B]">{member.email}</span>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/[0.06]">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-amber-500/10 flex items-center justify-center">
                          <ListTodo size={13} className="text-amber-400" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#F0F2F5]">{activeTasks.length}</p>
                          <p className="text-[10px] text-[#555E6B]">Tâches actives</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                          <CheckCircle2 size={13} className="text-emerald-400" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#F0F2F5]">{member.completedTasks}</p>
                          <p className="text-[10px] text-[#555E6B]">Terminées</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </AppShell>
  )
}
