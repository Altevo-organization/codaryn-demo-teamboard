'use client'

import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import AppShell from '@/components/layout/AppShell'
import MemberAvatar from '@/components/ui/MemberAvatar'
import StatusBadge from '@/components/ui/StatusBadge'
import PriorityBadge from '@/components/ui/PriorityBadge'
import { members, tasks, activities } from '@/lib/data'
import { ArrowLeft, Mail, CheckCircle2, ListTodo, MessageSquare, Paperclip, Calendar } from 'lucide-react'

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
}
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

export default function MemberDetailPage() {
  const { id } = useParams<{ id: string }>()
  const member = members.find(m => m.id === id)

  if (!member) {
    return (
      <AppShell>
        <div className="p-6 text-center text-[#8B93A0]">Membre introuvable.</div>
      </AppShell>
    )
  }

  const memberTasks = tasks.filter(t => t.assigneeId === member.id)
  const activeTasks = memberTasks.filter(t => t.status !== 'Terminé')
  const doneTasks = memberTasks.filter(t => t.status === 'Terminé')
  const memberActivities = activities.filter(a => a.memberId === member.id)

  return (
    <AppShell>
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        {/* Back */}
        <Link href="/membres" className="flex items-center gap-1.5 text-xs text-[#8B93A0] hover:text-[#F0F2F5] transition-colors font-medium">
          <ArrowLeft size={13} /> Retour aux membres
        </Link>

        {/* Profile header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-[#0F1115] border border-white/[0.06] rounded-2xl p-6"
        >
          <div className="flex items-start gap-5">
            <MemberAvatar memberId={member.id} initials={member.initials} size="xl" showStatus status={member.status} />
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-xl font-bold text-[#F0F2F5]">{member.name}</h1>
                <StatusBadge status={member.status} />
              </div>
              <p className="text-sm text-[#8B93A0]">{member.role}</p>
              <div className="flex items-center gap-1.5 mt-2">
                <Mail size={12} className="text-[#555E6B]" />
                <span className="text-xs text-[#555E6B]">{member.email}</span>
              </div>
            </div>
            {/* Stats */}
            <div className="flex gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-[#F0F2F5]">{activeTasks.length}</p>
                <p className="text-[10px] text-[#555E6B] uppercase tracking-wide mt-0.5">Actives</p>
              </div>
              <div className="w-px bg-white/[0.06]" />
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-400">{member.completedTasks}</p>
                <p className="text-[10px] text-[#555E6B] uppercase tracking-wide mt-0.5">Terminées</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Active tasks */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-semibold text-[#F0F2F5] flex items-center gap-2">
              <ListTodo size={15} className="text-[#4F7CFF]" />
              Tâches en cours
            </h2>
            <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-2">
              {activeTasks.length === 0 ? (
                <p className="text-sm text-[#555E6B] italic">Aucune tâche active.</p>
              ) : activeTasks.map(task => (
                <motion.div key={task.id} variants={item}
                  className="bg-[#0F1115] border border-white/[0.06] rounded-xl p-4 hover:border-white/[0.1] transition-all">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#F0F2F5] truncate">{task.title}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-medium text-white/70"
                          style={{ backgroundColor: task.projectColor + '22', color: task.projectColor }}>
                          {task.projectName}
                        </span>
                        <PriorityBadge priority={task.priority} />
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <div className="flex items-center gap-1 text-[11px] text-[#555E6B]">
                        <Calendar size={10} /> {task.dueDate}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-[#555E6B]">
                        <span className="flex items-center gap-0.5"><MessageSquare size={10} /> {task.comments}</span>
                        <span className="flex items-center gap-0.5"><Paperclip size={10} /> {task.attachments}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {doneTasks.length > 0 && (
              <>
                <h2 className="text-sm font-semibold text-[#F0F2F5] flex items-center gap-2 pt-2">
                  <CheckCircle2 size={15} className="text-emerald-400" />
                  Terminées
                </h2>
                <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-2">
                  {doneTasks.map(task => (
                    <motion.div key={task.id} variants={item}
                      className="bg-[#0F1115] border border-white/[0.04] rounded-xl p-4 opacity-60">
                      <p className="text-sm text-[#8B93A0] line-through">{task.title}</p>
                      <span className="inline-block mt-1.5 px-2 py-0.5 rounded-md text-[10px] font-medium"
                        style={{ backgroundColor: task.projectColor + '22', color: task.projectColor }}>
                        {task.projectName}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              </>
            )}
          </div>

          {/* Activity */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-[#F0F2F5]">Activité récente</h2>
            <div className="space-y-3">
              {memberActivities.length === 0 ? (
                <p className="text-sm text-[#555E6B] italic">Aucune activité récente.</p>
              ) : memberActivities.map(act => (
                <div key={act.id} className="flex gap-3">
                  <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                    act.type === 'task_done' ? 'bg-emerald-400' :
                    act.type === 'comment' ? 'bg-[#4F7CFF]' :
                    'bg-amber-400'
                  }`} />
                  <div className="min-w-0">
                    <p className="text-xs text-[#8B93A0] leading-relaxed">
                      {act.action} <span className="text-[#F0F2F5] font-medium">{act.target}</span>
                    </p>
                    <p className="text-[10px] text-[#555E6B] mt-0.5">{act.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
